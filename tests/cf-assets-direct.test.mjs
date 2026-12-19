/**
 * cf-assets-direct.test.mjs — 不經 wrangler 直接部署到 Cloudflare 的契約
 *（跑：node --test tests/cf-assets-direct.test.mjs）
 *
 * 用本機替身伺服器扮演 Cloudflare API，守三件事：送出去的請求格式跟 wrangler 一樣、
 * 任何一步出錯都不會建立版本、憑證不會出現在錯誤訊息裡。
 */
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  contentTypeFor,
  deployDirect,
} from '../scripts/ci/lib/cf-assets-direct.mjs';

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'cf-direct-'));
  writeFileSync(join(dir, 'index.html'), '<h1>首頁</h1>');
  writeFileSync(join(dir, '404.html'), '<h1>404</h1>');
  mkdirSync(join(dir, 'img'));
  writeFileSync(join(dir, 'img', 'a.webp'), Buffer.from([1, 2, 3, 4]));
  writeFileSync(join(dir, 'noext'), 'x');
  writeFileSync(
    join(dir, '_headers'),
    '/*\n  Cache-Control: public, max-age=0, must-revalidate\n',
  );
  writeFileSync(join(dir, '_redirects'), '/old /new 301\n');
  return dir;
}

/** 替身：plan(manifest) 回傳要傳的批次；failUploads＝前幾次上傳回 503。 */
async function stub({
  plan,
  failUploads = 0,
  putStatus = 200,
  noFinalJwt = false,
}) {
  const seen = { session: null, uploads: [], put: null, auth: [] };
  let uploadedHashes = new Set();
  let wanted = new Set();
  let fails = failUploads;
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks);
    const json = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    seen.auth.push(req.headers.authorization);
    if (req.method === 'POST' && req.url.endsWith('/assets-upload-session')) {
      const { manifest } = JSON.parse(raw.toString());
      seen.session = { url: req.url, manifest };
      const buckets = plan(manifest);
      wanted = new Set(buckets.flat());
      return json(200, {
        success: true,
        result: { jwt: 'SESSION-JWT', buckets },
      });
    }
    if (
      req.method === 'POST' &&
      req.url.includes('/workers/assets/upload?base64=true')
    ) {
      if (fails > 0) {
        fails--;
        return json(503, { success: false, errors: [{ code: 7003 }] });
      }
      const form = await new Response(raw, {
        headers: { 'content-type': req.headers['content-type'] },
      }).formData();
      const parts = [];
      for (const [name, file] of form.entries()) {
        parts.push({
          name,
          type: file.type,
          filename: file.name,
          text: await file.text(),
        });
        uploadedHashes.add(name);
      }
      seen.uploads.push(parts);
      const done = [...wanted].every((h) => uploadedHashes.has(h));
      return done && !noFinalJwt
        ? json(201, { success: true, result: { jwt: 'COMPLETION-JWT' } })
        : json(202, { success: true, result: {} });
    }
    if (req.method === 'PUT') {
      const form = await new Response(raw, {
        headers: { 'content-type': req.headers['content-type'] },
      }).formData();
      seen.put = {
        url: req.url,
        keys: [...form.keys()],
        metadata: JSON.parse(form.get('metadata')),
      };
      return putStatus === 200
        ? json(200, { success: true, result: { id: 'x' } })
        : json(putStatus, { success: false, errors: [{ code: 10021 }] });
    }
    json(404, { success: false, errors: [{ code: 1 }] });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return {
    seen,
    base: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((r) => server.close(r)),
  };
}

const opts = (dir, base, extra = {}) => ({
  dist: dir,
  name: 'my-worker',
  accountId: 'acct',
  token: 'API-TOKEN-SECRET',
  apiBase: base,
  assetConfig: {
    html_handling: 'auto-trailing-slash',
    not_found_handling: '404-page',
  },
  compatibilityDate: '2026-11-01',
  ...extra,
});

test('Content-Type 跟 wrangler 一樣：text/* 補 charset，認不得的回 null', () => {
  assert.equal(contentTypeFor('/a/index.html'), 'text/html; charset=utf-8');
  assert.equal(contentTypeFor('a.md'), 'text/markdown; charset=utf-8');
  assert.equal(contentTypeFor('a.json'), 'application/json');
  assert.equal(contentTypeFor('a.webp'), 'image/webp');
  assert.equal(contentTypeFor('a.ico'), 'image/vnd.microsoft.icon');
  assert.equal(contentTypeFor('noext'), null);
  assert.equal(contentTypeFor('a.mcpb'), null);
});

test('完整流程：只傳 Cloudflare 要的檔，多批同時傳，最後帶完成憑證建立版本', async () => {
  const dir = fixture();
  const s = await stub({
    plan: (m) => [
      [m['/index.html'].hash],
      [m['/img/a.webp'].hash, m['/noext'].hash],
    ],
  });
  try {
    const r = await deployDirect(opts(dir, s.base, { concurrency: 4 }));
    assert.equal(r.uploaded, 3);
    assert.deepEqual(Object.keys(s.seen.session.manifest).sort(), [
      '/404.html',
      '/img/a.webp',
      '/index.html',
      '/noext',
    ]);
    assert.equal(
      s.seen.session.url,
      '/accounts/acct/workers/scripts/my-worker/assets-upload-session',
    );
    const parts = s.seen.uploads.flat();
    assert.equal(parts.length, 3);
    const m = s.seen.session.manifest;
    const html = parts.find((p) => p.name === m['/index.html'].hash);
    assert.equal(html.type, 'text/html; charset=utf-8');
    assert.equal(Buffer.from(html.text, 'base64').toString(), '<h1>首頁</h1>');
    assert.equal(html.filename, html.name);
    assert.equal(
      parts.find((p) => p.name === m['/noext'].hash).type,
      'application/null',
    );
    assert.equal(
      Buffer.from(
        parts.find((p) => p.name === m['/img/a.webp'].hash).text,
        'base64',
      ).length,
      4,
    );
    // 工作階段與建立版本用 API 權杖，上傳用工作階段憑證
    assert.equal(s.seen.auth[0], 'Bearer API-TOKEN-SECRET');
    assert.ok(
      s.seen.auth.slice(1, -1).every((a) => a === 'Bearer SESSION-JWT'),
    );
    assert.equal(s.seen.auth.at(-1), 'Bearer API-TOKEN-SECRET');
    assert.equal(
      s.seen.put.url,
      '/accounts/acct/workers/scripts/my-worker?excludeScript=true&bindings_inherit=strict',
    );
    assert.deepEqual(s.seen.put.keys, ['metadata']);
    assert.deepEqual(s.seen.put.metadata, {
      assets: {
        jwt: 'COMPLETION-JWT',
        config: {
          html_handling: 'auto-trailing-slash',
          not_found_handling: '404-page',
          _redirects: '/old /new 301\n',
          _headers: '/*\n  Cache-Control: public, max-age=0, must-revalidate\n',
        },
      },
      compatibility_date: '2026-11-01',
    });
  } finally {
    await s.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('沒有檔要傳時，直接用工作階段回的憑證建立版本', async () => {
  const dir = fixture();
  const s = await stub({ plan: () => [] });
  try {
    const r = await deployDirect(opts(dir, s.base));
    assert.equal(r.uploaded, 0);
    assert.equal(s.seen.uploads.length, 0);
    assert.equal(s.seen.put.metadata.assets.jwt, 'SESSION-JWT');
  } finally {
    await s.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('上傳遇到 503 會重試，成功後照常建立版本', async () => {
  const dir = fixture();
  const s = await stub({
    plan: (m) => [[m['/index.html'].hash]],
    failUploads: 2,
  });
  try {
    const r = await deployDirect(opts(dir, s.base));
    assert.equal(r.uploaded, 1);
    assert.equal(s.seen.put.metadata.assets.jwt, 'COMPLETION-JWT');
  } finally {
    await s.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('傳完卻沒拿到完成憑證：報錯，而且不建立版本', async () => {
  const dir = fixture();
  const s = await stub({
    plan: (m) => [[m['/index.html'].hash]],
    noFinalJwt: true,
  });
  try {
    await assert.rejects(() => deployDirect(opts(dir, s.base)), /完成憑證/);
    assert.equal(s.seen.put, null);
  } finally {
    await s.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('建立版本被拒：錯誤訊息有狀態碼與錯誤碼，沒有權杖', async () => {
  const dir = fixture();
  const s = await stub({ plan: () => [], putStatus: 400 });
  try {
    await assert.rejects(
      () => deployDirect(opts(dir, s.base)),
      (e) => {
        assert.match(e.message, /建立版本：HTTP 400，錯誤碼 10021/);
        assert.doesNotMatch(
          e.message,
          /API-TOKEN-SECRET|SESSION-JWT|127\.0\.0\.1/,
        );
        return true;
      },
    );
  } finally {
    await s.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('deploy:false 只傳檔，不送建立版本的請求', async () => {
  const dir = fixture();
  const s = await stub({ plan: (m) => [[m['/index.html'].hash]] });
  try {
    const r = await deployDirect(opts(dir, s.base, { deploy: false }));
    assert.equal(r.uploaded, 1);
    assert.equal(s.seen.put, null);
  } finally {
    await s.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('Cloudflare 不回應時會逾時丟錯（呼叫端才有機會改回 wrangler），而且不建立版本', async () => {
  const dir = fixture();
  const hang = http.createServer(() => {});
  await new Promise((r) => hang.listen(0, '127.0.0.1', r));
  try {
    const t = Date.now();
    await assert.rejects(
      () =>
        deployDirect(
          opts(dir, `http://127.0.0.1:${hang.address().port}`, {
            requestTimeoutMs: 300,
          }),
        ),
      /開上傳工作階段：0\.3 秒沒有回應/,
    );
    assert.ok(Date.now() - t < 20_000);
  } finally {
    hang.closeAllConnections();
    await new Promise((r) => hang.close(r));
    rmSync(dir, { recursive: true, force: true });
  }
});
