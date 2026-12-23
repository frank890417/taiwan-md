// Durable Object：工作佇列、已發紀錄、權杖、呼叫鑰匙。整個服務只有一個實例。
//
// 兩條規則撐起整個設計：
//   1. 對平台的呼叫（發文、換權杖）只在 alarm() 裡發生。平台保證同一時間只有一個 alarm()
//      在跑，所以發佈一次一件，X 的一次性 refresh token 也不會被兩邊同時用掉。
//      HTTP 這邊只讀寫自己的資料庫，而且不改正在跑的工作。
//   2. 每次 alarm 只走一步，走完就存檔。任何一步中斷，重跑同一步都安全。

import {
  EXPECTED_ACCOUNT,
  PLATFORMS,
  call,
  digestEqual,
  isEnabled,
  json,
  randomHex,
  safePostUrl,
  scrub,
  seal,
  sha256Hex,
  unseal,
} from './lib.js';
import * as meta from './meta.js';
import * as x from './x.js';
import { stop, wait } from './steps.js';

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

const FLOWS = {
  threads: { first: 'dupcheck', steps: meta.threadsSteps },
  instagram: { first: 'dupcheck', steps: meta.instagramSteps },
  x: { first: 'upload', steps: x.steps },
};

// queued 排隊／running 進行中／posted 主貼已發，還在核對或補自回覆
const ACTIVE = `('queued','running','posted')`;
// 這些狀態代表「這段文字已經發了，或可能發了」
const HOLDING = `('queued','running','posted','done','reply_failed','needs_check')`;

const BACKOFF = [15, 30, 60, 120, 240, 300].map((s) => s * 1000);
const DEFAULT_TRIES = 6;
// 比一次 alarm 可能花的時間長；程式半途死掉時，靠它把工作接起來。
const WATCHDOG = 4 * MIN;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS jobs (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  id TEXT NOT NULL UNIQUE,
  platform TEXT NOT NULL,
  hash TEXT NOT NULL,
  text_hash TEXT NOT NULL,
  key_name TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT NOT NULL,
  step TEXT NOT NULL,
  tries INTEGER NOT NULL DEFAULT 0,
  next_at INTEGER NOT NULL,
  data TEXT NOT NULL,
  post_id TEXT,
  permalink TEXT,
  error TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  published_at INTEGER,
  UNIQUE (platform, hash)
);
CREATE TABLE IF NOT EXISTS events (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  at INTEGER NOT NULL,
  actor TEXT NOT NULL,
  event TEXT NOT NULL,
  job_id TEXT,
  detail TEXT
);
CREATE TABLE IF NOT EXISTS tokens (
  platform TEXT PRIMARY KEY,
  grant_id TEXT NOT NULL,
  sealed TEXT NOT NULL,
  expires_at INTEGER,
  refreshed_at INTEGER,
  next_refresh_at INTEGER,
  failures INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  needs_reauth INTEGER NOT NULL DEFAULT 0,
  account TEXT,
  account_id TEXT,
  check_at INTEGER,
  check_tries INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS api_keys (
  name TEXT PRIMARY KEY,
  hash TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  revoked_at INTEGER
);`;

const iso = (ms) => (ms ? new Date(ms).toISOString() : null);

export class Publisher {
  constructor(state, env) {
    this.storage = state.storage;
    this.env = env;
    this.secrets = new Set(
      [env.ADMIN_KEY, env.TOKEN_KEY, env.X_CLIENT_SECRET].filter(Boolean),
    );
    this.storage.sql.exec(SCHEMA);
  }

  rows(query, ...params) {
    return this.storage.sql.exec(query, ...params).toArray();
  }
  scrub(text) {
    return scrub(text, this.secrets);
  }

  /** 稽核紀錄＋日誌。只記編號、步驟與遮蔽過的說明，不記貼文內容。 */
  event(actor, event, job = null, detail = null) {
    const safe = detail === null ? null : this.scrub(detail);
    this.rows(
      'INSERT INTO events (at, actor, event, job_id, detail) VALUES (?,?,?,?,?)',
      Date.now(),
      actor,
      event,
      job?.id ?? null,
      safe,
    );
    console.log(
      JSON.stringify({
        event,
        actor,
        job: job?.id,
        platform: job?.platform,
        step: job?.step,
        detail: safe ?? undefined,
      }),
    );
  }

  // ═════════ HTTP（只給同一個 Worker 的 index.js 呼叫） ═════════

  async fetch(request) {
    const op = new URL(request.url).pathname.slice(1);
    const body = await request.json();
    if (!Object.hasOwn(Publisher.OPS, op)) return json({ error: op }, 404);
    const [status, out] = await Publisher.OPS[op].call(this, body);
    // 平常 alarm 不會不見；萬一不見了，任何一個請求都會把它補回來。
    if ((await this.storage.getAlarm()) === null) await this.schedule();
    return json(out, status);
  }

  static OPS = {
    /** 用鑰匙的 SHA-256 查名字。每一把都比完，不提早結束。 */
    async auth({ digest }) {
      let name = null;
      for (const k of this.rows(
        'SELECT name, hash FROM api_keys WHERE revoked_at IS NULL',
      ))
        if (digestEqual(k.hash, digest)) name = k.name;
      return [200, { name }];
    },

    async enqueue({ content, hash, warnings, key }) {
      const { platform } = content;
      // 只忽略空白。網址不同就算不同的貼文，所以不能用 normalizeText（它會拿掉 X 的網址）。
      const textHash = await sha256Hex(
        content.text.normalize('NFC').replace(/\s+/gu, ''),
      );
      // ↓ 從這裡到寫入都沒有 await，不會跟別的請求交錯
      const now = Date.now();
      const [old] = this.rows(
        'SELECT * FROM jobs WHERE platform = ? AND hash = ?',
        platform,
        hash,
      ).map(hydrate);

      if (old && !['failed', 'released', 'reply_failed'].includes(old.status))
        return [200, { duplicate: true, job: view(old) }];

      if (!isEnabled(this.env, platform))
        return [403, { error: `${platform} 目前關閉` }];
      if (
        !this.rows('SELECT 1 FROM tokens WHERE platform = ?', platform).length
      )
        return [409, { error: `${platform} 還沒存權杖` }];

      if (old?.status === 'reply_failed') {
        // 主貼已經在了，只補自回覆。
        old.status = 'posted';
        old.step = 'reply_container';
        old.data.grant = null;
        if (old.data.reply) old.data.reply.rebuilds = 0;
        this.requeue(old, now);
        this.event(key, 'resume_reply', old);
        await this.schedule();
        return [202, { resumed: 'reply', job: view(old) }];
      }

      const [same] = this.rows(
        `SELECT * FROM jobs WHERE platform = ? AND text_hash = ? AND hash <> ?
         AND status IN ${HOLDING} LIMIT 1`,
        platform,
        textHash,
        hash,
      ).map(hydrate);
      if (same)
        return [
          409,
          {
            error: '同一段文字已經有另一件工作，只是圖或其他設定不同',
            job: view(same),
          },
        ];

      let job = old;
      if (old) {
        // 上一輪確定沒發出去（或人已確認撤下），從頭再來。
        old.status = 'queued';
        old.step = FLOWS[platform].first;
        old.data = { warnings };
        old.key_name = key;
        old.post_id = old.permalink = old.published_at = null;
        // 圖可能重傳過，網址以這次的為準。
        this.rows(
          'UPDATE jobs SET content = ? WHERE id = ?',
          JSON.stringify(content),
          old.id,
        );
        this.requeue(old, now);
      } else {
        const id = crypto.randomUUID();
        this.rows(
          `INSERT INTO jobs (id, platform, hash, text_hash, key_name, content,
             status, step, next_at, data, created_at, updated_at)
           VALUES (?,?,?,?,?,?,'queued',?,?,?,?,?)`,
          id,
          platform,
          hash,
          textHash,
          key,
          JSON.stringify(content),
          FLOWS[platform].first,
          now,
          JSON.stringify({ warnings }),
          now,
          now,
        );
        job = this.job(id);
      }
      this.event(key, old ? 'retry' : 'accepted', job);
      await this.schedule();
      return [202, { job: view(job) }];
    },

    async job({ id }) {
      const job = this.job(id);
      return job ? [200, { job: view(job) }] : [404, { error: '沒有這件工作' }];
    },

    async status() {
      const tokens = Object.fromEntries(
        // 明列欄位，密文不進來。
        this.rows(
          `SELECT platform, expires_at, refreshed_at, next_refresh_at, failures,
             last_error, needs_reauth, account, check_at FROM tokens`,
        ).map((t) => [t.platform, t]),
      );
      const platforms = {};
      for (const p of PLATFORMS) {
        const t = tokens[p];
        platforms[p] = {
          enabled: isEnabled(this.env, p),
          token: t
            ? {
                account: t.account,
                account_ok: t.account ? sameAccount(t.account) : null,
                checking: t.check_at !== null,
                expires_at: iso(t.expires_at),
                refreshed_at: iso(t.refreshed_at),
                next_refresh_at: iso(t.next_refresh_at),
                refresh_failures: t.failures,
                needs_reauth: t.needs_reauth === 1,
                last_error: t.last_error,
              }
            : null,
        };
      }
      const list = (where) =>
        this.rows(
          `SELECT id, platform, status, step, error FROM jobs WHERE ${where} ORDER BY seq LIMIT 20`,
        );
      return [
        200,
        {
          platforms,
          active: list(`status IN ${ACTIVE}`),
          needs_attention: list(`status IN ('needs_check','reply_failed')`),
        },
      ];
    },

    // ───── 以下只有管理鑰匙進得來（index.js 把關） ─────

    async put_token({ platform, token }) {
      const isX = platform === 'x';
      const allowed = [
        'access_token',
        'expires_in',
        ...(isX ? ['refresh_token'] : []),
      ];
      // 錯誤訊息只講欄位，不回放內容。
      if (
        !token ||
        typeof token !== 'object' ||
        Object.keys(token).some((k) => !allowed.includes(k))
      )
        return [400, { error: `只收這些欄位：${allowed.join('、')}` }];
      const good = (v) => typeof v === 'string' && /^\S{10,4096}$/.test(v);
      const need = isX ? 'refresh_token' : 'access_token';
      if (
        !good(token[need]) ||
        (token.access_token !== undefined && !good(token.access_token))
      )
        return [400, { error: `${need} 缺漏或格式不對` }];
      const ttl = token.expires_in;
      if (ttl !== undefined && !(Number.isFinite(ttl) && ttl > 0))
        return [400, { error: 'expires_in 要是秒數' }];
      this.remember(token);
      const sealed = await seal(this.env, platform, {
        access_token: token.access_token || null,
        refresh_token: token.refresh_token || null,
      });
      const now = Date.now();
      // Meta 的權杖滿 24 小時才能換。不知道何時到期就隔天先換一次，換完就知道了。
      const wait = isX
        ? 30 * DAY
        : ttl && ttl * 1000 > 8 * DAY
          ? 7 * DAY
          : 25 * HOUR;
      this.rows(
        `INSERT OR REPLACE INTO tokens
           (platform, grant_id, sealed, expires_at, next_refresh_at, check_at)
         VALUES (?,?,?,?,?,?)`,
        platform,
        randomHex(8),
        sealed,
        ttl ? now + ttl * 1000 : null,
        now + wait,
        now,
      );
      this.event('admin', 'token_stored', null, platform);
      await this.storage.sync();
      await this.schedule();
      return [
        200,
        { ok: true, platform, note: '已存好，正在確認帳號，看 /status' },
      ];
    },

    async delete_token({ platform }) {
      this.rows('DELETE FROM tokens WHERE platform = ?', platform);
      this.event('admin', 'token_deleted', null, platform);
      return [200, { ok: true }];
    },

    async check_token({ platform }) {
      const hit = this.rows(
        'UPDATE tokens SET check_at = ?, check_tries = 0 WHERE platform = ? RETURNING platform',
        Date.now(),
        platform,
      );
      if (!hit.length) return [404, { error: '還沒存權杖' }];
      await this.schedule();
      return [202, { ok: true, note: '正在確認，看 /status' }];
    },

    async list_keys() {
      return [
        200,
        {
          keys: this.rows(
            'SELECT name, created_at, revoked_at FROM api_keys ORDER BY created_at',
          ).map((k) => ({
            name: k.name,
            created_at: iso(k.created_at),
            revoked_at: iso(k.revoked_at),
          })),
        },
      ];
    },

    async add_key({ name, sha256 }) {
      if (typeof sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(sha256))
        return [400, { error: 'sha256 要是 64 個小寫十六進位字元' }];
      if (
        this.rows(
          'SELECT 1 FROM api_keys WHERE name = ? OR hash = ?',
          name,
          sha256,
        ).length
      )
        return [409, { error: '名字或鑰匙用過了；作廢過的也不能重用，換一個' }];
      this.rows(
        'INSERT INTO api_keys (name, hash, created_at) VALUES (?,?,?)',
        name,
        sha256,
        Date.now(),
      );
      this.event('admin', 'key_added', null, name);
      return [201, { ok: true, name }];
    },

    async revoke_key({ name }) {
      const hit = this.rows(
        'UPDATE api_keys SET revoked_at = ? WHERE name = ? AND revoked_at IS NULL RETURNING name',
        Date.now(),
        name,
      );
      if (!hit.length) return [404, { error: '沒有這把有效的鑰匙' }];
      this.event('admin', 'key_revoked', null, name);
      return [200, { ok: true, name }];
    },

    /** 人看過帳號之後，告訴發佈器實際結果。這是 needs_check 唯一的出口。 */
    async resolve({ id, outcome, url }) {
      const job = this.job(id);
      if (!job) return [404, { error: '沒有這件工作' }];
      if (outcome === 'published') {
        if (job.status !== 'needs_check')
          return [409, { error: `狀態是 ${job.status}，不用確認` }];
        const link = safePostUrl(job.platform, url);
        if (!link) return [400, { error: 'url 要是該平台的貼文網址' }];
        job.permalink = link;
        job.published_at = job.data.first_sent || Date.now();
        job.status = 'done';
        job.error = null;
        if (job.content.reply)
          this.ctx(job).warn(job, '自回覆沒有發，要的話請手動補');
      } else if (outcome === 'not_published') {
        if (!['needs_check', 'done', 'reply_failed'].includes(job.status))
          return [409, { error: `狀態是 ${job.status}，不能放行` }];
        job.status = 'released';
        job.error = null;
      } else return [400, { error: 'outcome 要是 published 或 not_published' }];
      this.save(job);
      this.event('admin', `resolved_${outcome}`, job);
      return [200, { job: view(job) }];
    },
  };

  // ═════════ 工作 ═════════

  job(id) {
    return this.rows('SELECT * FROM jobs WHERE id = ?', id).map(hydrate)[0];
  }

  save(job) {
    job.updated_at = Date.now();
    this.rows(
      `UPDATE jobs SET key_name=?, status=?, step=?, tries=?, next_at=?, data=?,
         post_id=?, permalink=?, error=?, updated_at=?, published_at=? WHERE id=?`,
      job.key_name,
      job.status,
      job.step,
      job.tries,
      job.next_at,
      JSON.stringify(job.data),
      job.post_id,
      job.permalink,
      job.error,
      job.updated_at,
      job.published_at,
      job.id,
    );
  }

  requeue(job, now) {
    job.tries = 0;
    job.next_at = now;
    job.error = null;
    this.save(job);
  }

  activeJob() {
    return this.rows(
      `SELECT * FROM jobs WHERE status IN ${ACTIVE} ORDER BY seq LIMIT 1`,
    ).map(hydrate)[0];
  }

  async schedule() {
    const times = this.rows(
      `SELECT next_at AS t FROM (SELECT next_at FROM jobs WHERE status IN ${ACTIVE} ORDER BY seq LIMIT 1)
       UNION ALL SELECT check_at FROM tokens WHERE check_at IS NOT NULL
       UNION ALL SELECT next_refresh_at FROM tokens WHERE next_refresh_at IS NOT NULL`,
    ).map((r) => r.t);
    if (times.length)
      await this.storage.setAlarm(Math.max(Date.now(), Math.min(...times)));
    else await this.storage.deleteAlarm();
  }

  async alarm() {
    await this.storage.setAlarm(Date.now() + WATCHDOG);
    try {
      await this.tick();
    } catch (e) {
      // 不讓例外往外丟：自動重試只有 6 次，用完就再也不會醒。次數由 tries 控制。
      this.event('system', 'tick_error', null, e?.message || String(e));
    }
    await this.schedule();
  }

  async tick() {
    const now = Date.now();
    const job = this.activeJob();
    if (job && job.next_at <= now) return this.advance(job);
    const [t] = this.rows(
      `SELECT * FROM tokens WHERE check_at <= ? OR next_refresh_at <= ?
       ORDER BY check_at IS NULL LIMIT 1`,
      now,
      now,
    );
    if (t) return this.maintain(t);
  }

  /** 走一步，存檔，排下一步。 */
  async advance(job) {
    const steps = FLOWS[job.platform].steps;
    const step = steps[job.step];
    const max = step.max ?? DEFAULT_TRIES;
    // 先記「試了幾次」再動手，連半途死掉也算，才不會無限重來。
    job.tries += 1;
    job.next_at = Date.now() + BACKOFF[Math.min(job.tries, BACKOFF.length) - 1];
    if (job.status === 'queued') job.status = 'running';
    this.save(job);

    const c = this.ctx(job);
    let r;
    if (job.tries > max) r = wait(job.error || '這一步反覆中斷');
    else
      try {
        r = (await this.gate(job, c)) || (await step.run(job, c));
      } catch (e) {
        r = wait(`程式出錯：${e?.message || e}`);
      }

    if (r.do === 'wait') {
      job.error = this.scrub(r.message);
      if (job.tries < max) {
        if (r.delay !== undefined) job.next_at = Date.now() + r.delay;
        this.save(job);
        this.event('system', 'wait', job, r.message);
        return;
      }
      r = step.exhausted?.(job, job.error, c) || stop(r.message);
    }

    if (r.do === 'posted') {
      // 先把「發出去了」記下來，核對是下一步的事。
      job.status = 'posted';
      job.post_id = r.id;
      job.permalink = r.url;
      job.published_at = Date.now();
      if (r.warning) c.warn(job, r.warning);
      r = { do: 'go', step: 'readback', delay: 3000 };
      this.move(job, r);
      this.event('system', 'posted', job, job.permalink || job.post_id);
    } else if (r.do === 'go') {
      this.move(job, r);
    } else {
      this.finish(job, r, c);
    }
  }

  move(job, r) {
    job.step = r.step;
    job.tries = 0;
    job.error = null;
    job.next_at = Date.now() + r.delay;
    this.save(job);
  }

  finish(job, r, c) {
    const d = job.data;
    if (r.do === 'done') {
      job.status = 'done';
      job.error = null;
    } else {
      job.error = this.scrub(r.message);
      if (job.status === 'posted') {
        if (job.step.startsWith('reply')) job.status = 'reply_failed';
        else if (job.content.reply) {
          job.status = 'reply_failed';
          job.error = `主貼已發，自回覆還沒發：${job.error}`;
        } else {
          c.warn(job, job.error);
          job.status = 'done';
          job.error = null;
        }
      } else
        job.status =
          d.sent || d.uncertain || d.known_published ? 'needs_check' : 'failed';
    }
    this.save(job);
    this.event('system', job.status, job, job.error);
  }

  /** 給步驟用的工具。 */
  ctx({ platform }) {
    const c = {
      access: null,
      accountId: null,
      now: () => Date.now(),
      scrub: (t) => this.scrub(t),
      media: (key) => this.env.MEDIA.get(key),
      warn: (job, message) => {
        const w = (job.data.warnings ||= []);
        const safe = this.scrub(message);
        if (!w.includes(safe)) w.push(safe);
      },
      call: async (url, init, opts) => {
        const r = await call(url, init, opts);
        if (r.message) r.message = this.scrub(r.message);
        if (r.auth) this.rejectedToken(platform, r.message);
        return r;
      },
    };
    // 送出前要確定紀錄已經落地。
    c.save = async () => {
      this.save(c.job);
      await this.storage.sync();
    };
    return c;
  }

  /**
   * 每一步之前的關卡：平台有開、權杖能用、帳號是 @taiwandotmd。
   * 過關回 null；沒過回步驟結果。
   */
  async gate(job, c) {
    const { platform, data: d } = job;
    c.job = job;
    if (!isEnabled(this.env, platform)) {
      if (job.status === 'posted') {
        if (job.step.startsWith('reply')) return stop(`${platform} 已關閉`);
      } else if (!d.sent && !d.uncertain) return stop(`${platform} 已關閉`);
      else if (job.step === 'publish')
        // 可能已經發了：不再送，只查。
        return { do: 'go', step: 'locate', delay: 0 };
    }
    const row = this.token(platform);
    if (!row) return stop(`${platform} 沒有權杖`);
    const bad = await this.useToken(row, c);
    if (bad) return bad;
    if (d.grant !== row.grant_id || !row.account_id) {
      // 這件工作還沒確認過這支權杖（剛開始、權杖被換過、或補自回覆時）。
      const v = await this.verify(row, c);
      if (v) return v;
      d.grant = row.grant_id;
    }
    c.accountId = row.account_id;
    return null;
  }

  // ═════════ 權杖 ═════════

  token(platform) {
    return this.rows('SELECT * FROM tokens WHERE platform = ?', platform)[0];
  }

  remember(t) {
    for (const v of [t?.access_token, t?.refresh_token])
      if (v) this.secrets.add(v);
  }

  /** 解開權杖放進 c.access；X 快到期就先換新。 */
  async useToken(row, c) {
    if (row.needs_reauth && row.platform === 'x')
      return stop(`權杖失效，要重新授權：${row.last_error}`);
    let t;
    try {
      t = await unseal(this.env, row.platform, row.sealed);
    } catch (e) {
      return stop(e.message);
    }
    this.remember(t);
    if (
      row.platform === 'x' &&
      !(t.access_token && row.expires_at > Date.now() + 10 * MIN)
    ) {
      const r = await this.refresh(row, t, c);
      if (r.fail) return r.fail;
      t = r.token;
    }
    c.access = t.access_token;
    return null;
  }

  /** 帳號對不對。過關回 null，並把帳號記進 row。 */
  async verify(row, c) {
    const who =
      row.platform === 'x'
        ? await x.whoami(c)
        : await meta.whoami(row.platform, c);
    if (who.kind !== 'ok') {
      const m = `確認帳號失敗：${who.message}`;
      return who.kind === 'rejected' && !who.retry && row.platform !== 'x'
        ? stop(m)
        : wait(m);
    }
    const account = this.scrub(who.username) || '（空白）';
    const okId = /^\d{1,30}$/.test(who.id);
    this.rows(
      'UPDATE tokens SET account = ?, account_id = ? WHERE platform = ? AND grant_id = ?',
      account,
      okId ? who.id : null,
      row.platform,
      row.grant_id,
    );
    if (!sameAccount(who.username))
      return stop(`權杖屬於 @${account}，不是 @${EXPECTED_ACCOUNT}，停止`);
    if (!okId) return wait('平台沒有回帳號編號');
    row.account = account;
    row.account_id = who.id;
    return null;
  }

  /** 平台說權杖不對。X 下一步會先換新；Meta 只能記下來等人看。 */
  rejectedToken(platform, message) {
    this.rows(
      platform === 'x'
        ? 'UPDATE tokens SET last_error = ?, expires_at = 0 WHERE platform = ?'
        : 'UPDATE tokens SET last_error = ?, needs_reauth = 1 WHERE platform = ?',
      message,
      platform,
    );
  }

  /**
   * 換新權杖。成功回 {token}，失敗回 {fail}。
   * 新的一定先存好、確定落地，才交給呼叫端使用；X 的舊 refresh token 這時已經作廢。
   */
  async refresh(row, t, c) {
    const isX = row.platform === 'x';
    const r = isX
      ? await call(...x.refreshRequest(this.env, t.refresh_token))
      : await call(meta.refreshRequest(row.platform, t.access_token));
    const now = Date.now();

    if (r.kind === 'ok' && typeof r.data.access_token === 'string') {
      const token = {
        access_token: r.data.access_token,
        refresh_token: isX ? r.data.refresh_token || t.refresh_token : null,
      };
      this.remember(token);
      const sealed = await seal(this.env, row.platform, token);
      const ttl = Number(r.data.expires_in);
      const expires = ttl > 0 ? now + ttl * 1000 : null;
      const hit = this.rows(
        `UPDATE tokens SET sealed=?, expires_at=?, refreshed_at=?, next_refresh_at=?,
           failures=0, last_error=NULL, needs_reauth=0
         WHERE platform=? AND grant_id=? RETURNING platform`,
        sealed,
        expires,
        now,
        now + (isX ? 30 : 7) * DAY,
        row.platform,
        row.grant_id,
      );
      await this.storage.sync();
      // 換的途中哲宇存了新的權杖：以他存的為準，這支丟掉。
      if (!hit.length) return { fail: wait('權杖剛被換掉，用新的重來', 1) };
      this.event('system', 'token_refreshed', null, row.platform);
      return { token };
    }

    const message = this.scrub(r.message || '回應裡沒有新權杖');
    // X 明確拒絕（不是額度問題）＝這支 refresh token 已經不能用了。
    const dead = r.kind === 'rejected' && !r.retry && (isX || r.auth);
    const failures = row.failures + 1;
    this.rows(
      `UPDATE tokens SET failures=?, last_error=?, needs_reauth=MAX(needs_reauth, ?), next_refresh_at=?
       WHERE platform=? AND grant_id=?`,
      failures,
      `換新失敗：${message}`,
      dead ? 1 : 0,
      dead && isX ? null : now + Math.min(HOUR * 2 ** (failures - 1), DAY),
      row.platform,
      row.grant_id,
    );
    this.event(
      'system',
      'token_refresh_failed',
      null,
      `${row.platform}：${message}`,
    );
    const m = `換新權杖失敗：${message}`;
    return { fail: dead ? stop(m) : wait(m) };
  }

  /** 沒有工作要做時：確認帳號、定期換新。 */
  async maintain(row) {
    const c = this.ctx(row);
    const now = Date.now();
    if (row.check_at !== null && row.check_at <= now) {
      const tries = row.check_tries + 1;
      // 先排好下一次；結果出來再決定要不要取消。
      this.rows(
        'UPDATE tokens SET check_at=?, check_tries=? WHERE platform=? AND grant_id=?',
        tries >= 5 ? null : now + BACKOFF[tries],
        tries,
        row.platform,
        row.grant_id,
      );
      const bad = (await this.useToken(row, c)) || (await this.verify(row, c));
      if (!bad || bad.do === 'stop')
        this.rows(
          `UPDATE tokens SET check_at=NULL, last_error=?, needs_reauth=CASE WHEN ? THEN 0 ELSE needs_reauth END
           WHERE platform=? AND grant_id=?`,
          bad ? this.scrub(bad.message) : null,
          bad ? 0 : 1,
          row.platform,
          row.grant_id,
        );
      else
        this.rows(
          'UPDATE tokens SET last_error=? WHERE platform=? AND grant_id=?',
          this.scrub(bad.message),
          row.platform,
          row.grant_id,
        );
      this.event(
        'system',
        bad ? 'token_check_failed' : 'token_ok',
        null,
        `${row.platform}${bad ? `：${bad.message}` : ''}`,
      );
      return;
    }
    let t;
    try {
      t = await unseal(this.env, row.platform, row.sealed);
    } catch (e) {
      this.rows(
        'UPDATE tokens SET last_error=?, failures=failures+1, next_refresh_at=? WHERE platform=?',
        this.scrub(e.message),
        now + DAY,
        row.platform,
      );
      return;
    }
    this.remember(t);
    await this.refresh(row, t, c);
  }
}

const sameAccount = (name) =>
  String(name || '').toLowerCase() === EXPECTED_ACCOUNT;

const hydrate = (row) => ({
  ...row,
  content: JSON.parse(row.content),
  data: JSON.parse(row.data),
});

const view = (j) => ({
  id: j.id,
  platform: j.platform,
  status: j.status,
  step: ['queued', 'running', 'posted'].includes(j.status) ? j.step : null,
  hash: j.hash,
  url: j.permalink,
  reply_url: j.data.reply?.permalink || null,
  error: j.error,
  warnings: j.data.warnings || [],
  key: j.key_name,
  created_at: iso(j.created_at),
  updated_at: iso(j.updated_at),
  published_at: iso(j.published_at),
});
