// taiwanmd-publisher — 孢子發佈器。介面與部署見 README.md。
//
//   POST /plan                        檢查內容，回雜湊與問題清單，不碰平台
//   POST /publish                     {content, confirm}，回工作編號，背景處理
//   GET  /jobs/:id                    狀態、貼文網址、錯誤
//   PUT  /media/:name                 收圖存 R2，回公開網址
//   GET  /status                      各平台開關、權杖健康、待處理的工作
//   以下要管理鑰匙：
//   PUT|DELETE /admin/tokens/:platform      存／刪平台權杖（只進不出）
//   POST       /admin/tokens/:platform/check  重新確認帳號
//   GET        /admin/keys                  呼叫鑰匙清單（只有名字）
//   PUT|DELETE /admin/keys/:name            新增／作廢呼叫鑰匙
//   POST       /admin/jobs/:id/resolve      人看過之後，回報實際結果

import { PLATFORMS, digestEqual, json, randomHex, sha256Hex } from './lib.js';
import { MAX_IMAGE_BYTES, buildPlan, sniffImage } from './content.js';

export { Publisher } from './publisher.js';

const MAX_JSON_BYTES = 256 * 1024;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** 呼叫 Durable Object，回 [狀態碼, 內容]。 */
async function ask(env, op, body = {}) {
  const stub = env.PUBLISHER.get(env.PUBLISHER.idFromName('main'));
  const res = await stub.fetch(`https://publisher/${op}`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return [res.status, await res.json()];
}
const relay = async (env, op, body) => {
  const [status, out] = await ask(env, op, body);
  return json(out, status);
};

/** 這個請求是誰。回 {name, admin}，認不得回 null。 */
async function identify(request, env) {
  const m = /^Bearer (\S{20,512})$/.exec(
    request.headers.get('authorization') || '',
  );
  if (!m) return null;
  // 先各自雜湊成一樣長再比，比對時間不透露內容或長度。
  const digest = await sha256Hex(m[1]);
  if (
    String(env.ADMIN_KEY || '').length >= 32 &&
    digestEqual(digest, await sha256Hex(env.ADMIN_KEY))
  )
    return { name: 'admin', admin: true };
  const [, { name }] = await ask(env, 'auth', { digest });
  return name ? { name, admin: false } : null;
}

/** 讀 body，超過上限就停，不先整包收下來。 */
async function readBody(request, max) {
  const tooBig = () => new HttpError(413, `超過 ${max} 位元組`);
  if (Number(request.headers.get('content-length') || 0) > max) throw tooBig();
  const chunks = [];
  let size = 0;
  if (request.body)
    for await (const c of request.body) {
      size += c.byteLength;
      if (size > max) throw tooBig();
      chunks.push(c);
    }
  const out = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.byteLength;
  }
  return out;
}

async function readJson(request) {
  const bytes = await readBody(request, MAX_JSON_BYTES);
  try {
    const v = JSON.parse(
      new TextDecoder('utf-8', { fatal: true }).decode(bytes),
    );
    if (v && typeof v === 'object' && !Array.isArray(v)) return v;
  } catch {
    // 不把原文放進錯誤訊息
  }
  throw new HttpError(400, '不是合法的 JSON 物件');
}

// ───────── 圖庫 ─────────

const mediaBase = (env) => String(env.MEDIA_BASE_URL || '').replace(/\/+$/, '');

/** 只認自己圖庫的網址。外部網址確認過後還能被換圖，所以不收。 */
async function lookupMedia(env, url) {
  const base = mediaBase(env);
  if (!base || !url.startsWith(`${base}/`)) return null;
  const key = url.slice(base.length + 1);
  if (!/^[a-z0-9]+\.(jpg|png)$/.test(key)) return null;
  const obj = await env.MEDIA.head(key);
  const m = obj?.customMetadata;
  if (!m?.sha256) return null;
  return {
    key,
    sha256: m.sha256,
    format: m.format,
    width: Number(m.width),
    height: Number(m.height),
    bytes: obj.size,
  };
}

async function putMedia(request, env, name, who) {
  const base = mediaBase(env);
  if (!base) throw new HttpError(503, 'MEDIA_BASE_URL 還沒設，不能收圖');
  const bytes = await readBody(request, MAX_IMAGE_BYTES);
  const info = sniffImage(bytes);
  if (!info || !info.width || !info.height)
    throw new HttpError(415, '只收 JPEG 或 PNG');
  const sha256 = await sha256Hex(bytes);
  const stem =
    name
      .replace(/%[0-9a-f]{2}/gi, '') // 中文檔名在網址裡是 %E5…，整段拿掉
      .replace(/\.[^.]*$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 40) || 'img';
  const key = `${stem}${randomHex(16)}.${info.format === 'png' ? 'png' : 'jpg'}`;
  await env.MEDIA.put(key, bytes, {
    httpMetadata: {
      contentType: `image/${info.format}`,
      cacheControl: 'public, max-age=31536000, immutable',
    },
    customMetadata: {
      sha256,
      format: info.format,
      width: String(info.width),
      height: String(info.height),
      by: who.name,
    },
  });
  console.log(
    JSON.stringify({ event: 'media', actor: who.name, bytes: bytes.length }),
  );
  return json(
    { url: `${base}/${key}`, sha256, bytes: bytes.length, ...info },
    201,
  );
}

// ───────── 路由 ─────────

async function admin(request, env, method, [area, name, action]) {
  if (area === 'tokens' && PLATFORMS.includes(name)) {
    if (!action && method === 'PUT')
      return relay(env, 'put_token', {
        platform: name,
        token: await readJson(request),
      });
    if (!action && method === 'DELETE')
      return relay(env, 'delete_token', { platform: name });
    if (action === 'check' && method === 'POST')
      return relay(env, 'check_token', { platform: name });
  }
  if (area === 'keys' && !name && method === 'GET')
    return relay(env, 'list_keys');
  if (area === 'keys' && name && !action) {
    // admin、system 留給稽核紀錄用
    if (!/^[a-z0-9-]{2,40}$/.test(name) || ['admin', 'system'].includes(name))
      throw new HttpError(400, '鑰匙名字只能用小寫英數字與連字號，2–40 字');
    if (method === 'PUT') {
      const { sha256 } = await readJson(request);
      return relay(env, 'add_key', { name, sha256 });
    }
    if (method === 'DELETE') return relay(env, 'revoke_key', { name });
  }
  if (area === 'jobs' && name && action === 'resolve' && method === 'POST') {
    const { outcome, url } = await readJson(request);
    return relay(env, 'resolve', { id: name, outcome, url });
  }
  throw new HttpError(404, '沒有這個端點');
}

async function route(request, env) {
  const who = await identify(request, env);
  if (!who) throw new HttpError(401, '鑰匙不對');

  const { method } = request;
  const path = new URL(request.url).pathname.split('/').slice(1);
  const [top, arg] = path;

  if (top === 'admin') {
    if (!who.admin) throw new HttpError(403, '這裡要管理鑰匙');
    if (path.length > 4) throw new HttpError(404, '沒有這個端點');
    return admin(request, env, method, path.slice(1));
  }
  if (path.length === 1 && top === 'status' && method === 'GET')
    return relay(env, 'status');
  if (path.length === 2 && top === 'jobs' && arg && method === 'GET')
    return relay(env, 'job', { id: arg });

  // 管理鑰匙不能發文：兩種權力分開，掉了一把不會兩樣都丟。
  const writes = ['plan', 'publish', 'media'].includes(top);
  if (writes && who.admin)
    throw new HttpError(403, '管理鑰匙不能發文，請用一般鑰匙');

  const lookup = (url) => lookupMedia(env, url);
  if (path.length === 1 && top === 'plan' && method === 'POST') {
    const { content: _internal, ...plan } = await buildPlan(
      await readJson(request),
      lookup,
    );
    return json(plan, plan.ok ? 200 : 422);
  }
  if (path.length === 1 && top === 'publish' && method === 'POST') {
    const body = await readJson(request);
    const plan = await buildPlan(body.content, lookup);
    if (!plan.ok)
      return json({ error: '內容有問題', problems: plan.problems }, 422);
    if (!digestEqual(body.confirm, plan.hash))
      return json(
        { error: 'confirm 跟內容的雜湊不符，先跑 /plan 看過全文再發' },
        409,
      );
    return relay(env, 'enqueue', {
      content: plan.content,
      hash: plan.hash,
      warnings: plan.warnings,
      key: who.name,
    });
  }
  if (path.length === 2 && top === 'media' && arg && method === 'PUT')
    return putMedia(request, env, arg, who);

  throw new HttpError(404, '沒有這個端點');
}

export default {
  async fetch(request, env) {
    try {
      return await route(request, env);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status);
      // 只記錯誤種類，訊息可能帶著請求內容
      console.log(JSON.stringify({ event: 'error', name: e?.name || 'Error' }));
      return json({ error: '內部錯誤' }, 500);
    }
  },
};
