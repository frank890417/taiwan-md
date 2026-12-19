// cf-assets-direct.mjs — 不經 wrangler，直接把靜態資產部署到 Cloudflare Workers。
//
// 做的事跟 `wrangler deploy` 對純靜態資產的 Worker 做的一樣，三步
//（Cloudflare 文件 workers/static-assets/direct-upload；請求格式照 wrangler 4.169）：
//   1. 算清單（平行，見 cf-asset-manifest.mjs），POST assets-upload-session
//      → Cloudflare 回「哪些指紋它還沒有」，分成幾批
//   2. 每批一個請求上傳（多批同時傳），最後拿到完成憑證
//   3. PUT workers/scripts/<name>，metadata 只帶資產憑證與設定 → 新版本生效
// 跟 wrangler 的差別只有速度：指紋用多個執行緒算、上傳的同時連線數可調。
// 不處理路由、自訂網域、workers.dev 開關：那些是 Worker 上的獨立設定，
// 第一次建立與之後要改的時候仍然用 wrangler。
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import mime from 'mime';
import { buildAssetManifest } from './cf-asset-manifest.mjs';

const API = 'https://api.cloudflare.com/client/v4';

/** 跟 wrangler 的 getContentType 相同：text/* 補上 charset=utf-8，認不得的回 null。 */
export function contentTypeFor(filepath) {
  let type = mime.getType(filepath);
  if (type && type.startsWith('text/') && !type.includes('charset')) {
    type = `${type}; charset=utf-8`;
  }
  return type;
}

function readOrUndefined(p) {
  try {
    return readFileSync(p, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return undefined;
    throw e;
  }
}

class ApiError extends Error {
  constructor(what, status, codes, retryAfterMs) {
    super(`${what}：HTTP ${status}${codes ? `，錯誤碼 ${codes}` : ''}`);
    this.status = status;
    this.retryAfterMs = retryAfterMs;
  }
}

/** 打一次 API；非 2xx 或 success:false 丟 ApiError（訊息不含網址與憑證）。 */
async function call(what, url, init, timeoutMs = 60_000) {
  // 一定要有逾時：連線掛住不丟錯的話，呼叫端等不到失敗，就不會改回 wrangler
  const res = await fetch(url, {
    ...init,
    signal: AbortSignal.timeout(timeoutMs),
  }).catch((e) => {
    throw new Error(
      `${what}：${e.name === 'TimeoutError' ? `${timeoutMs / 1000} 秒沒有回應` : '連線失敗'}`,
    );
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.success) {
    const codes = (body?.errors ?? []).map((e) => e.code).join(',');
    const ra = Number(res.headers.get('retry-after'));
    throw new ApiError(
      what,
      res.status,
      codes,
      Number.isFinite(ra) && ra > 0 ? ra * 1000 : undefined,
    );
  }
  return { status: res.status, result: body.result };
}

/** 429、5xx、連線失敗才重試；4xx 是請求本身有問題，重試沒有用。 */
async function withRetry(fn, { attempts = 4, baseMs = 1000 } = {}) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (e) {
      const retriable =
        !(e instanceof ApiError) || e.status === 429 || e.status >= 500;
      if (!retriable || i >= attempts) throw e;
      const wait = e.retryAfterMs ?? baseMs * 2 ** (i - 1);
      await new Promise((r) => setTimeout(r, Math.min(wait, 30_000)));
    }
  }
}

/**
 * @param {object} o
 * @param {string} o.dist 資產資料夾（絕對路徑）
 * @param {string} o.name Worker 名稱
 * @param {string} o.accountId
 * @param {string} o.token API 權杖
 * @param {{ html_handling?: string, not_found_handling?: string }} o.assetConfig
 * @param {string} o.compatibilityDate
 * @param {number} [o.concurrency] 同時上傳幾批（wrangler 固定 3）
 * @param {boolean} [o.deploy] false＝只傳檔、不建立版本
 * @param {(msg: string) => void} [o.log]
 * @param {string} [o.apiBase] 測試用
 * @param {number} [o.requestTimeoutMs] 單一請求逾時（預設：對清單與建立版本 60 秒、上傳 120 秒）
 */
export async function deployDirect(o) {
  const log = o.log ?? (() => {});
  const api = o.apiBase ?? API;
  const acct = `${api}/accounts/${o.accountId}`;
  const concurrency = Math.max(1, o.concurrency ?? 6);
  const timings = {};
  const lap = async (key, fn) => {
    const t = Date.now();
    try {
      return await fn();
    } finally {
      timings[key] = (Date.now() - t) / 1000;
    }
  };

  const m = await lap('hash', () => buildAssetManifest(o.dist));
  log(
    `算指紋 ${timings.hash.toFixed(1)} 秒（${m.files} 檔、${(m.bytes / 2 ** 30).toFixed(2)} GB、${m.jobs} 個 worker）`,
  );

  const session = await lap('session', () =>
    withRetry(() =>
      call(
        '開上傳工作階段',
        `${acct}/workers/scripts/${o.name}/assets-upload-session`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${o.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ manifest: m.manifest }),
        },
        o.requestTimeoutMs,
      ),
    ),
  );
  const buckets = session.result?.buckets ?? [];
  const need = buckets.reduce((n, b) => n + b.length, 0);
  let completionJwt = need === 0 ? session.result?.jwt : undefined;
  if (!session.result?.jwt) throw new Error('開上傳工作階段沒有拿到憑證');

  const byHash = new Map();
  for (const [key, v] of Object.entries(m.manifest)) {
    if (!byHash.has(v.hash)) byHash.set(v.hash, { key, size: v.size });
  }
  let uploadBytes = 0;
  for (const h of buckets.flat()) {
    const e = byHash.get(h);
    if (!e) throw new Error('Cloudflare 要了一個清單裡沒有的指紋');
    uploadBytes += e.size;
  }
  log(
    `對清單 ${timings.session.toFixed(1)} 秒：要傳 ${need} 個檔（${buckets.length} 批、${(uploadBytes / 2 ** 20).toFixed(1)} MB）`,
  );

  if (need > 0) {
    await lap('upload', async () => {
      let next = 0;
      const worker = async () => {
        while (next < buckets.length) {
          const bucket = buckets[next++];
          const r = await withRetry(async () => {
            const form = new FormData();
            for (const hash of bucket) {
              const abs = join(o.dist, byHash.get(hash).key);
              form.append(
                hash,
                new File([(await readFile(abs)).toString('base64')], hash, {
                  type: contentTypeFor(abs) ?? 'application/null',
                }),
                hash,
              );
            }
            return call(
              '上傳一批資產',
              `${acct}/workers/assets/upload?base64=true`,
              {
                method: 'POST',
                headers: { Authorization: `Bearer ${session.result.jwt}` },
                body: form,
              },
              o.requestTimeoutMs ?? 120_000,
            );
          });
          if (r.result?.jwt) completionJwt = r.result.jwt;
        }
      };
      await Promise.all(
        Array.from({ length: Math.min(concurrency, buckets.length) }, worker),
      );
    });
    log(
      `上傳 ${timings.upload.toFixed(1)} 秒（同時 ${Math.min(concurrency, buckets.length)} 批）`,
    );
  }
  if (!completionJwt) {
    throw new Error('全部傳完卻沒有拿到完成憑證，不建立版本');
  }

  if (o.deploy !== false) {
    const metadata = {
      assets: {
        jwt: completionJwt,
        config: {
          html_handling: o.assetConfig?.html_handling,
          not_found_handling: o.assetConfig?.not_found_handling,
          _redirects: readOrUndefined(join(o.dist, '_redirects')),
          _headers: readOrUndefined(join(o.dist, '_headers')),
        },
      },
      compatibility_date: o.compatibilityDate,
    };
    const res = await lap('deploy', () =>
      // 建立版本不自動重試：萬一第一次其實成功了，重送會白白多一個版本
      (async () => {
        const form = new FormData();
        form.set('metadata', JSON.stringify(metadata));
        return call(
          '建立版本',
          `${acct}/workers/scripts/${o.name}?excludeScript=true&bindings_inherit=strict`,
          {
            method: 'PUT',
            headers: { Authorization: `Bearer ${o.token}` },
            body: form,
          },
          o.requestTimeoutMs,
        );
      })(),
    );
    log(`建立版本並生效 ${timings.deploy.toFixed(1)} 秒`);
    return {
      timings,
      files: m.files,
      uploaded: need,
      uploadBytes,
      manifest: m.manifest,
      result: res.result,
    };
  }
  return {
    timings,
    files: m.files,
    uploaded: need,
    uploadBytes,
    manifest: m.manifest,
    completionJwt,
  };
}
