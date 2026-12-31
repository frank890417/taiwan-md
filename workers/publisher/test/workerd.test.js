// 在真的 workerd（Cloudflare 的執行環境）裡跑一次完整流程。
// 對外連線全部攔到假平台，不會連到外面；沒有登入、也不需要 Cloudflare 帳號。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import {
  Miniflare,
  Response as MfResponse,
  convertV4MiniflareOptions,
} from 'miniflare';
import { ADMIN, AGENT, BASE, FakePlatforms, png, sha256 } from './fakes.js';

const src = new URL('../src/', import.meta.url);
const files = readdirSync(src).sort((a) => (a === 'index.js' ? -1 : 1));

test(
  'workerd：SQLite、alarm、R2、FormData 都跑得動',
  { timeout: 40_000 },
  async () => {
    const platforms = new FakePlatforms();
    const mf = new Miniflare(
      convertV4MiniflareOptions({
        modules: files.map((f) => ({
          type: 'ESModule',
          path: f,
          contents: readFileSync(new URL(f, src), 'utf8'),
        })),
        compatibilityDate: '2026-10-01',
        bindings: {
          ADMIN_KEY: ADMIN,
          TOKEN_KEY: Buffer.alloc(32, 7).toString('base64'),
          X_CLIENT_ID: 'client-id',
          MEDIA_BASE_URL: BASE,
          X_ENABLED: 'true',
        },
        r2Buckets: ['MEDIA'],
        durableObjects: {
          PUBLISHER: { className: 'Publisher', useSQLite: true },
        },
        // miniflare 的 Request 換成 Node 的，交給假平台
        outboundService: async (req) => {
          const multipart = /multipart/.test(
            req.headers.get('content-type') || '',
          );
          const res = await platforms.fetch(req.url, {
            method: req.method,
            headers: { authorization: req.headers.get('authorization') },
            body:
              req.method === 'GET'
                ? undefined
                : multipart
                  ? await req.formData()
                  : await req.text(),
          });
          return new MfResponse(await res.text(), { status: res.status });
        },
      }),
    );
    try {
      const api = async (method, path, body, key = AGENT) => {
        const res = await mf.dispatchFetch(`https://p.test${path}`, {
          method,
          headers: { authorization: `Bearer ${key}` },
          body:
            body && (body instanceof Uint8Array ? body : JSON.stringify(body)),
        });
        return res.json();
      };
      await api(
        'PUT',
        '/admin/keys/linux-box',
        { sha256: sha256(AGENT) },
        ADMIN,
      );
      await api(
        'PUT',
        '/admin/tokens/x',
        { refresh_token: platforms.xRefresh },
        ADMIN,
      );
      const { url } = await api('PUT', '/media/spore.png', png(1080, 1080));
      const content = {
        platform: 'x',
        text: '在 workerd 裡跑一次完整流程',
        images: [{ url, alt: '圖' }],
      };
      const plan = await api('POST', '/plan', content);
      assert.deepEqual(plan.problems, []);
      const { job } = await api('POST', '/publish', {
        content,
        confirm: plan.hash,
      });
      let now = job;
      for (
        let i = 0;
        i < 100 && !['done', 'failed', 'needs_check'].includes(now.status);
        i++
      ) {
        await new Promise((r) => setTimeout(r, 200));
        now = (await api('GET', `/jobs/${job.id}`)).job;
      }
      assert.equal(now.status, 'done', JSON.stringify(now));
      assert.equal(platforms.posts.x.length, 1);
      assert.equal([...platforms.uploads.values()][0].size, 64);
      const status = await api('GET', '/status');
      assert.equal(status.platforms.x.token.account_ok, true);
      assert.ok(!JSON.stringify(status).includes(platforms.xRefresh));
    } finally {
      await mf.dispose();
    }
  },
);
