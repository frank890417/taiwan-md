// 鑰匙、權杖、圖庫。
import test from 'node:test';
import assert from 'node:assert/strict';
import { unseal } from '../src/lib.js';
import {
  ADMIN,
  AGENT,
  BASE,
  metaError,
  png,
  reply,
  scenario,
  sha256,
} from './fakes.js';

const HOUR = 3_600_000;
const tweet = { platform: 'x', text: '一則夠長的測試貼文內容' };
const stored = async (h, p) =>
  unseal(
    h.env,
    p,
    h.rows('SELECT sealed FROM tokens WHERE platform = ?', p)[0].sealed,
  );

test(
  '沒鑰匙、錯的鑰匙、作廢的鑰匙都進不來；作廢一把不影響另一把',
  scenario(async (h) => {
    const other = 'otherkeyotherkeyotherkeyotherkey01';
    await h.api('PUT', '/admin/keys/other', { sha256: sha256(other) }, ADMIN);
    const code = async (key) =>
      (await h.api('GET', '/status', undefined, key)).status;
    assert.deepEqual(
      await Promise.all([
        code(null),
        code('x'.repeat(34)),
        code(AGENT),
        code(other),
      ]),
      [401, 401, 200, 200],
    );
    await h.api('DELETE', '/admin/keys/test-agent', undefined, ADMIN);
    assert.deepEqual([await code(AGENT), await code(other)], [401, 200]);
    const reuse = await h.api(
      'PUT',
      '/admin/keys/test-agent',
      { sha256: sha256('z'.repeat(40)) },
      ADMIN,
    );
    assert.equal(reuse.status, 409);
  }),
);

test(
  '沒設 ADMIN_KEY（或太短）時，管理端點一律進不去',
  scenario(async (h) => {
    for (const k of [undefined, '', 'short-admin-key-20chars']) {
      h.env.ADMIN_KEY = k;
      assert.equal(
        (await h.api('GET', '/admin/keys', undefined, k || 'x'.repeat(40)))
          .status,
        401,
      );
    }
  }),
);

test(
  '一般鑰匙不能寫、刪、確認、讀權杖，也不能管鑰匙；管理鑰匙不能發文',
  scenario(async (h) => {
    const before = h.rows('SELECT * FROM tokens');
    for (const [m, p, b] of [
      [
        'PUT',
        '/admin/tokens/threads',
        { access_token: 'a-different-token-value' },
      ],
      ['DELETE', '/admin/tokens/threads'],
      ['POST', '/admin/tokens/x/check'],
      ['GET', '/admin/tokens/threads'],
      ['GET', '/admin/keys'],
      ['PUT', '/admin/keys/sneaky', { sha256: 'a'.repeat(64) }],
    ])
      assert.equal((await h.api(m, p, b)).status, 403, `${m} ${p}`);
    assert.deepEqual(h.rows('SELECT * FROM tokens'), before);
    // 管理鑰匙也讀不出權杖：沒有這個端點
    assert.equal(
      (await h.api('GET', '/admin/tokens/threads', undefined, ADMIN)).status,
      404,
    );
    assert.equal((await h.api('POST', '/publish', {}, ADMIN)).status, 403);
  }),
);

test(
  '權杖存進去是密文，換了主金鑰就解不開；格式錯誤時不回放內容',
  scenario(async (h) => {
    assert.equal(
      (await stored(h, 'threads')).access_token,
      h.platforms.metaTokens.threads,
    );
    await assert.rejects(
      unseal(
        { TOKEN_KEY: Buffer.alloc(32, 8).toString('base64') },
        'threads',
        h.rows("SELECT sealed FROM tokens WHERE platform='threads'")[0].sealed,
      ),
    );
    const r = await h.api(
      'PUT',
      '/admin/tokens/threads',
      { acess_token: 'typo-secret-value-123456' },
      ADMIN,
    );
    assert.equal(r.status, 400);
    assert.ok(!h.responses.join().includes('typo-secret'));
  }),
);

test('平台把權杖吐在錯誤訊息、例外帶著完整網址，都不會外洩', async () => {
  for (const mode of ['echo', 'throw', 'partial'])
    await scenario(async (h) => {
      h.platforms.hook = (c) => {
        const t = h.platforms.metaTokens.threads;
        if (mode === 'throw')
          throw new TypeError(
            `fetch failed: ${c.url} ${encodeURIComponent(t)}`,
          );
        return metaError(
          mode === 'echo' ? `Bad token ${t}` : `${'x'.repeat(285)} ${t}`,
          100,
        );
      };
      const r = await h.publish({ platform: 'threads', text: '測試外洩' });
      await h.api('POST', '/admin/tokens/threads/check', undefined, ADMIN);
      await h.drain();
      assert.equal((await h.job(r.job.id)).status, 'failed');
      await h.api('GET', '/status');
      const all = [
        ...h.responses,
        ...h.logs,
        JSON.stringify(h.rows('SELECT * FROM events')),
      ].join();
      assert.ok(!all.includes('threads-access'), '連半截都不能有');
    })(); // scenario 結尾會再掃一次
});

test(
  '平台說權杖無效（代碼 190）又把權杖吐出來：/status 看得到錯誤、看不到權杖',
  scenario(async (h) => {
    h.platforms.hook = () =>
      metaError(`Error validating ${h.platforms.metaTokens.threads}`, 190);
    const r = await h.publish({ platform: 'threads', text: '權杖無效' });
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'failed');
    const { token } = (await h.api('GET', '/status')).body.platforms.threads;
    assert.equal(token.needs_reauth, true);
    assert.match(token.last_error, /Error validating \[已遮蔽\]/);
  }), // scenario 結尾會掃所有回應、日誌與資料庫
);

test(
  'X 換新：新的 refresh token 先存好才使用',
  scenario(async (h) => {
    h.advance(3 * HOUR);
    const old = h.platforms.xRefresh;
    const seen = [];
    h.platforms.hook = async (c) => {
      if (/api\.x\.com/.test(c.name) && !/oauth2/.test(c.name))
        seen.push(
          (await stored(h, 'x')).refresh_token === h.platforms.xRefresh,
        );
      return null;
    };
    const r = await h.publish(tweet);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'done');
    assert.notEqual(h.platforms.xRefresh, old);
    assert.ok(seen.length >= 2 && seen.every(Boolean));
    assert.match(
      h.platforms.named(/oauth2/)[0].headers.authorization,
      /^Basic /,
    );
  }),
);

test(
  'X 換新時實例死掉、新權杖沒存到：停下來，狀態看得到要重新授權',
  scenario(async (h) => {
    h.advance(3 * HOUR);
    let used = false;
    h.platforms.hook = (c, effect) => {
      if (used || !/oauth2/.test(c.name)) return null;
      used = true;
      effect();
      return h.crash();
    };
    const r = await h.publish(tweet);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'failed');
    assert.equal(h.platforms.posts.x.length, 0);
    const t = (await h.api('GET', '/status')).body.platforms.x.token;
    assert.equal(t.needs_reauth, true);
    assert.match(t.last_error, /換新失敗/);
  }),
);

test(
  'X 發文時權杖剛好失效：換新後再發，只有一則',
  scenario(async (h) => {
    let used = false;
    h.platforms.hook = (c) => {
      if (used || !/POST .*\/2\/tweets/.test(c.name)) return null;
      used = true;
      return reply({ title: 'Unauthorized', detail: 'Unauthorized' }, 401);
    };
    const r = await h.publish(tweet);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'done');
    assert.equal(h.platforms.posts.x.length, 1);
  }),
);

test(
  'Threads 與 Instagram 每週換新；沒有任何請求進來也會自己跑',
  scenario(async (h) => {
    const start = Date.now();
    while (h.platforms.named(/refresh_access_token/).length < 4) await h.fire();
    const at = h.platforms
      .named(/graph\.threads\.com\/refresh/)
      .map((c) => (c.at - start) / HOUR);
    assert.ok(
      at[0] > 24 * 6 && at[0] <= 24 * 7 && Math.round(at[1] - at[0]) === 24 * 7,
      String(at),
    );
    assert.equal(
      (await stored(h, 'threads')).access_token,
      h.platforms.metaTokens.threads,
    );
  }),
);

test(
  '換新失敗：狀態看得到，之後繼續試，成功就清掉',
  scenario(async (h) => {
    h.platforms.hook = (c) =>
      /threads.*refresh/.test(c.name) ? reply({}, 500) : null;
    while (h.platforms.named(/threads.*refresh/).length < 2) await h.fire();
    let t = (await h.api('GET', '/status')).body.platforms.threads.token;
    assert.equal(t.refresh_failures, 2);
    assert.match(t.last_error, /換新失敗/);
    h.platforms.hook = null;
    while (h.platforms.named(/threads.*refresh/).length < 3) await h.fire();
    t = (await h.api('GET', '/status')).body.platforms.threads.token;
    assert.deepEqual([t.refresh_failures, t.last_error], [0, null]);
  }),
);

test(
  '換新途中存了新權杖：以新存的為準',
  scenario({ tokens: false }, async (h) => {
    const put = (t) =>
      h.api('PUT', '/admin/tokens/threads', { access_token: t }, ADMIN);
    await put(h.platforms.metaTokens.threads);
    await h.drain();
    const fresh = 'threads-brand-new-token-1';
    h.platforms.issued.push(fresh);
    h.platforms.hook = async (c, effect) => {
      if (!/refresh/.test(c.name)) return null;
      h.platforms.hook = null;
      const r = effect();
      await put(fresh);
      return r;
    };
    while (h.platforms.hook) await h.fire();
    assert.equal((await stored(h, 'threads')).access_token, fresh);
  }),
);

test(
  '圖庫：只收 JPEG／PNG、有大小上限、檔名只有英數字加亂碼',
  scenario(async (h) => {
    const a = await h.api('PUT', '/media/國安-Fund_01.png', png(1080, 1080));
    assert.equal(a.status, 201);
    assert.match(a.body.url, new RegExp(`^${BASE}/fund01[0-9a-f]{32}\\.png$`));
    const b = await h.api('PUT', '/media/x.png', png(1080, 1080));
    assert.notEqual(a.body.url, b.body.url);
    assert.equal(
      (await h.api('PUT', '/media/x.png', new TextEncoder().encode('<svg/>')))
        .status,
      415,
    );
    assert.equal(
      (await h.api('PUT', '/media/x.png', new Uint8Array(8 * 1048576 + 1)))
        .status,
      413,
    );
    const outside = await h.api('POST', '/plan', {
      platform: 'threads',
      text: 'x',
      images: [{ url: 'https://elsewhere.test/a.png' }],
    });
    assert.equal(outside.status, 422);
  }),
);

test(
  '/plan 不碰平台、不建工作',
  scenario(async (h) => {
    const r = await h.api('POST', '/plan', tweet);
    assert.equal(r.status, 200);
    assert.equal(r.body.summary.text, tweet.text);
    assert.equal(h.platforms.calls.length, 0);
    assert.equal(h.rows('SELECT * FROM jobs').length, 0);
  }),
);
