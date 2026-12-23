// 測試用的假儲存、假 R2、假平台。平台 API 全部是假的，不會連到外面。
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import worker, { Publisher } from '../src/index.js';

export const AGENT = 'agentkeyagentkeyagentkeyagentkey01';
export const ADMIN = 'adminkeyadminkeyadminkeyadminkey01';
export const BASE = 'https://media.test';
export const sha256 = (s) => createHash('sha256').update(s).digest('hex');

/** Durable Object 的儲存：真的 SQLite，加上 alarm。實例死掉後仍然留著。 */
export class FakeStorage {
  db = new DatabaseSync(':memory:');
  alarmAt = null;
  sql = {
    exec: (q, ...params) => {
      const ddl = /^\s*CREATE/.test(q);
      if (ddl) this.db.exec(q);
      const rows = ddl ? [] : this.db.prepare(q).all(...params);
      return { toArray: () => rows };
    },
  };
  async getAlarm() {
    return this.alarmAt;
  }
  async setAlarm(t) {
    this.alarmAt = Number(t);
  }
  async deleteAlarm() {
    this.alarmAt = null;
  }
  async sync() {}
}

class FakeR2 {
  map = new Map();
  async put(key, bytes, opts) {
    this.map.set(key, { bytes: new Uint8Array(bytes), ...opts });
  }
  async head(key) {
    const o = this.map.get(key);
    return o
      ? { size: o.bytes.length, customMetadata: o.customMetadata }
      : null;
  }
  async get(key) {
    const o = this.map.get(key);
    return o ? { arrayBuffer: async () => o.bytes.slice().buffer } : null;
  }
}

export function png(w, h, salt = 0) {
  const b = new Uint8Array(64);
  b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const v = new DataView(b.buffer);
  v.setUint32(16, w);
  v.setUint32(20, h);
  b[40] = salt;
  return b;
}
export const jpeg = (w, h, salt = 0) =>
  // prettier-ignore
  new Uint8Array([
    0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, salt,
    0xff, 0xc0, 0, 11, 8, h >> 8, h & 255, w >> 8, w & 255, 1, 1, 0x11, 0,
    0xff, 0xd9,
  ]);

export const reply = (data, status = 200) => Response.json(data, { status });
export const metaError = (message, code = 100, status = 400, extra = {}) =>
  reply({ error: { message, code, ...extra } }, status);

/**
 * 三個平台的假實作，照官方文件的行為：
 *   Threads 同一個 creation_id 重送會拿回原本那則；
 *   Instagram 與 X 重送就多發一則（最壞情況）。
 * hook(call, effect) 可以攔下任何一次呼叫；effect() 是「平台真的執行了」。
 */
export class FakePlatforms {
  calls = [];
  posts = { threads: [], instagram: [], x: [] };
  containers = new Map();
  uploads = new Map();
  account = {
    threads: 'taiwandotmd',
    instagram: 'taiwandotmd',
    x: 'taiwandotmd',
  };
  metaTokens = {
    threads: 'threads-access-token-000000',
    instagram: 'instagram-access-token-000000',
  };
  xRefresh = 'x-refresh-token-000000';
  xAccess = null;
  issued = [this.metaTokens.threads, this.metaTokens.instagram, this.xRefresh];
  n = 1000;
  hook = null;

  id() {
    return String(++this.n);
  }
  named(re) {
    return this.calls.filter((c) => re.test(c.name));
  }

  fetch = async (url, init = {}) => {
    const u = new URL(url);
    const method = init.method || 'GET';
    let body = init.body;
    if (typeof body === 'string')
      body = body.startsWith('{')
        ? JSON.parse(body)
        : Object.fromEntries(new URLSearchParams(body));
    const call = {
      n: this.calls.length,
      name: `${method} ${u.host}${u.pathname}`,
      url: String(url),
      q: Object.fromEntries(u.searchParams),
      body,
      headers: init.headers || {},
      at: Date.now(),
    };
    this.calls.push(call);
    let result;
    const effect = () => (result ??= this.handle(u, method, call));
    if (this.hook) {
      const r = await this.hook(call, effect);
      if (r) return r;
    }
    return effect();
  };

  handle(u, method, call) {
    if (u.host === 'graph.threads.com')
      return this.meta('threads', u, method, call);
    if (u.host === 'graph.instagram.com')
      return this.meta('instagram', u, method, call);
    if (u.host === 'api.x.com') return this.x(u, method, call);
    throw new Error(`測試不該連到 ${u.host}`);
  }

  meta(p, u, method, { q, body }) {
    const token = method === 'POST' ? body.access_token : q.access_token;
    if (token !== this.metaTokens[p])
      return metaError('Invalid OAuth access token', 190);
    if (u.pathname === '/refresh_access_token') {
      const t = `${p}-access-token-${this.id()}00`;
      this.issued.push(t);
      this.metaTokens[p] = t;
      return reply({
        access_token: t,
        token_type: 'bearer',
        expires_in: 5183944,
      });
    }
    const ig = p === 'instagram';
    const path = u.pathname.replace(/^\/v[\d.]+/, '');
    const text = ig ? 'caption' : 'text';
    const root = ig ? '/77' : '/me';
    const createPath = `${root}/${ig ? 'media' : 'threads'}`;
    const publishPath = `${root}/${ig ? 'media_publish' : 'threads_publish'}`;
    if (path === '/me')
      return ig
        ? reply({ data: [{ user_id: '77', username: this.account[p] }] })
        : reply({ id: '66', username: this.account[p] });
    if (method === 'POST' && path === createPath) {
      const id = this.id();
      this.containers.set(id, { ...body, status: 'FINISHED' });
      return reply({ id });
    }
    if (method === 'POST' && path === publishPath) {
      const c = this.containers.get(body.creation_id);
      if (!c) return metaError('container not found');
      if (!ig && c.post) return reply({ id: c.post });
      const id = this.id();
      c.post = id;
      c.status = 'PUBLISHED';
      this.posts[p].unshift({
        id,
        [text]: c[text],
        permalink: ig
          ? `https://www.instagram.com/p/${id}/`
          : `https://www.threads.com/@taiwandotmd/post/${id}`,
        timestamp: new Date(Date.now()).toISOString().replace('.000Z', '+0000'),
        container: c,
      });
      return reply({ id });
    }
    if (path === createPath)
      return reply({
        data: this.posts[p]
          .filter((x) => !x.container.reply_to_id)
          .map(({ container: _c, ...x }) => x),
      });
    const id = path.slice(1);
    const c = this.containers.get(id);
    if (c) return reply({ id, [ig ? 'status_code' : 'status']: c.status });
    const post = this.posts[p].find((x) => x.id === id);
    if (post)
      return reply({ id, permalink: post.permalink, [text]: post[text] });
    return metaError('not found');
  }

  x(u, method, { body, headers, q }) {
    if (u.pathname === '/2/oauth2/token') {
      if (body.refresh_token !== this.xRefresh)
        return reply(
          { error: 'invalid_grant', error_description: 'token was invalid' },
          400,
        );
      this.xRefresh = `x-refresh-token-${this.id()}00`;
      this.xAccess = `x-access-token-${this.id()}00`;
      this.issued.push(this.xRefresh, this.xAccess);
      return reply({
        access_token: this.xAccess,
        refresh_token: this.xRefresh,
        expires_in: 7200,
        token_type: 'bearer',
      });
    }
    if (headers.authorization !== `Bearer ${this.xAccess}`)
      return reply({ title: 'Unauthorized', detail: 'Unauthorized' }, 401);
    if (u.pathname === '/2/users/me')
      return reply({ data: { id: '88', username: this.account.x } });
    if (u.pathname === '/2/media/upload') {
      const id = this.id();
      this.uploads.set(id, {
        category: body.get('media_category'),
        size: body.get('media').size,
      });
      return reply({ data: { id } });
    }
    if (u.pathname === '/2/media/metadata') {
      this.uploads.get(body.id).alt = body.metadata.alt_text.text;
      return reply({ data: { id: body.id } });
    }
    if (u.pathname === '/2/tweets' && method === 'POST') {
      const id = this.id();
      // 平台會把網址與網域換成 t.co、跳脫 &；長文只在 note_post 給全文。
      const full = body.text
        .replace(/&/g, '&amp;')
        .replace(/https?:\/\/[!-~]+|Taiwan\.md/g, 'https://t.co/abc123');
      const long = full.length > 280;
      this.posts.x.unshift({
        id,
        text: long ? `${full.slice(0, 270)}…` : full,
        ...(long ? { note_post: { text: full } } : {}),
        created_at: new Date(Date.now()).toISOString(),
        media: body.media,
      });
      return reply({ data: { id, text: body.text } }, 201);
    }
    if (u.pathname === '/2/users/88/tweets')
      return reply({
        data: this.posts.x.filter(
          (p) => Date.parse(p.created_at) >= Date.parse(q.start_time),
        ),
      });
    const post = this.posts.x.find((p) => u.pathname === `/2/tweets/${p.id}`);
    return post
      ? reply({ data: post })
      : reply({ title: 'Not Found', detail: 'nope' }, 404);
  }
}

/** 整套環境：假時鐘、假平台、攔下的日誌。用 scenario() 包起來會自動還原。 */
export async function setup({
  enabled = ['threads', 'instagram', 'x'],
  tokens = true,
} = {}) {
  const storage = new FakeStorage();
  const platforms = new FakePlatforms();
  const logs = [];
  const responses = [];
  const original = { fetch: globalThis.fetch, now: Date.now, log: console.log };
  let clock = Date.parse('2027-01-05T00:00:00Z');
  Date.now = () => clock;
  globalThis.fetch = platforms.fetch;
  console.log = (...a) => logs.push(a.join(' '));

  const env = {
    ADMIN_KEY: ADMIN,
    TOKEN_KEY: Buffer.alloc(32, 7).toString('base64'),
    X_CLIENT_ID: 'client-id',
    X_CLIENT_SECRET: 'x-client-secret-value',
    MEDIA_BASE_URL: BASE,
    MEDIA: new FakeR2(),
    ...Object.fromEntries(
      enabled.map((p) => [`${p.toUpperCase()}_ENABLED`, 'true']),
    ),
  };
  const h = {
    env,
    storage,
    platforms,
    logs,
    responses,
    close() {
      globalThis.fetch = original.fetch;
      Date.now = original.now;
      console.log = original.log;
    },
    advance: (ms) => (clock += ms),
    rows: (q, ...p) => storage.db.prepare(q).all(...p),
    /** 模擬實例死掉重生：記憶體沒了，儲存還在。 */
    reboot() {
      h.instance = new Publisher({ storage }, env);
    },
    async api(method, path, body, key = AGENT) {
      const res = await worker.fetch(
        new Request(`https://p.test${path}`, {
          method,
          headers: key ? { authorization: `Bearer ${key}` } : {},
          body:
            body === undefined || body instanceof Uint8Array
              ? body
              : JSON.stringify(body),
        }),
        env,
      );
      const text = await res.text();
      responses.push(text);
      return { status: res.status, body: JSON.parse(text) };
    },
    async upload(bytes, name = 'spore.png') {
      const r = await h.api('PUT', `/media/${name}`, bytes);
      return r.body.url;
    },
    /** plan → publish，回工作（或錯誤）內容。 */
    async publish(content) {
      const plan = await h.api('POST', '/plan', content);
      if (!plan.body.ok) throw new Error(plan.body.problems.join('；'));
      const confirm = plan.body.hash;
      const r = await h.api('POST', '/publish', { content, confirm });
      return { status: r.status, ...r.body };
    },
    /** 一直跑 alarm，跑到沒有進行中的工作與待確認的權杖。回傳跑了幾次。 */
    async drain(max = 400) {
      for (let i = 0; i < max; i++) {
        const busy =
          h.rows(
            "SELECT 1 FROM jobs WHERE status IN ('queued','running','posted')",
          ).length +
          h.rows('SELECT 1 FROM tokens WHERE check_at IS NOT NULL').length;
        if (!busy) return i;
        await h.fire();
      }
      throw new Error('工作一直沒有結束');
    },
    async fire() {
      if (storage.alarmAt === null) throw new Error('有工作卻沒有排 alarm');
      clock = Math.max(clock, storage.alarmAt);
      storage.alarmAt = null;
      let crash;
      const crashed = new Promise((r) => (crash = r));
      /** 在 hook 裡 return h.crash()：這個實例永遠等不到結果，由新實例接手。 */
      h.crash = () => {
        crash('crashed');
        return new Promise(() => {});
      };
      if ((await Promise.race([h.instance.alarm(), crashed])) === 'crashed')
        h.reboot();
    },
    job: async (id) => (await h.api('GET', `/jobs/${id}`)).body.job,
  };
  env.PUBLISHER = {
    idFromName: (n) => n,
    get: () => ({
      fetch: (url, init) => h.instance.fetch(new Request(url, init)),
    }),
  };
  h.reboot();

  await h.api(
    'PUT',
    '/admin/keys/test-agent',
    { sha256: sha256(AGENT) },
    ADMIN,
  );
  if (tokens) {
    for (const p of ['threads', 'instagram'])
      await h.api(
        'PUT',
        `/admin/tokens/${p}`,
        { access_token: platforms.metaTokens[p], expires_in: 5_000_000 },
        ADMIN,
      );
    await h.api(
      'PUT',
      '/admin/tokens/x',
      { refresh_token: platforms.xRefresh },
      ADMIN,
    );
    await h.drain();
    platforms.calls.length = 0;
  }
  return h;
}

/** 權杖與鑰匙不得出現在任何回應、日誌，或資料庫的任何欄位（密文除外，密文裡本來就看不到）。 */
export function leakCheck(h) {
  const places = {
    回應: h.responses,
    日誌: h.logs,
    資料庫: ['jobs', 'events', 'tokens', 'api_keys'].map((t) =>
      JSON.stringify(h.rows(`SELECT * FROM ${t}`)),
    ),
  };
  const secrets = [
    ...h.platforms.issued,
    AGENT,
    ADMIN,
    h.env.TOKEN_KEY,
    h.env.X_CLIENT_SECRET,
  ];
  for (const [where, texts] of Object.entries(places))
    for (const s of secrets)
      if (texts.some((t) => t.includes(s) || t.includes(encodeURIComponent(s))))
        throw new Error(`${where}裡出現機密：${s.slice(0, 12)}…`);
}

/** 測試外殼：保證還原全域變數，而且每個案例最後都檢查權杖有沒有外洩。 */
export const scenario =
  (opts, fn = opts) =>
  async () => {
    const h = await setup(typeof opts === 'function' ? {} : opts);
    try {
      await fn(h);
      leakCheck(h);
    } finally {
      h.close();
    }
  };
