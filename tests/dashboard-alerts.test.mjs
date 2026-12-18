// generate-dashboard-alerts.mjs 的黑箱測試（2026-12-19）
//
// 產生器所有路徑都相對 cwd，所以每個測試在暫存目錄裡跑它：放哪些來源檔、
// 哪些 python 量測工具（用小 stub 吐固定 JSON），就決定哪些檢查量得到。
// 不讀也不寫 repo 裡的 public/api/*。
//
// 守兩件事：
//   1. 每項檢查都在 checks 裡有一筆 ok／alert／unchecked；量不到的帶人話理由，
//      summary 數的是檢查項目；既有 count／alerts 的結構不變。
//   2. routine 沉默死亡那句的下次排程，排程時間剛過時不再寫「還有 -0 小時」。
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const GENERATOR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../scripts/core/generate-dashboard-alerts.mjs',
);
const ALERT_KEYS = [
  'firstSeen',
  'id',
  'message',
  'owner',
  'severity',
  'source',
];
const CHECK_IDS = [
  'organ-scores',
  'immune-status',
  'cf-404-rate',
  '404-monitor',
  'unknowns-exp-due',
  'lessons-inbox',
  'memory-index',
  'inbox-ghosts',
  'vitals-freshness',
  'spore-harvest',
  'routine-liveness',
  'observer-presence',
  'probe-freshness',
  'data-hub',
  'travel-facts',
  'outbound-channel',
];

function sandbox() {
  const dir = mkdtempSync(join(tmpdir(), 'dash-alerts-'));
  mkdirSync(join(dir, 'public/api'), { recursive: true });
  return dir;
}

function writeJson(dir, rel, data) {
  mkdirSync(dirname(join(dir, rel)), { recursive: true });
  writeFileSync(join(dir, rel), JSON.stringify(data));
}

// python 量測工具的替身：把同名 .json 原樣印出
function stubTool(dir, name, payload) {
  writeJson(dir, `scripts/tools/${name}.json`, payload);
  writeFileSync(
    join(dir, `scripts/tools/${name}.py`),
    'import pathlib, sys\n' +
      "sys.stdout.write(pathlib.Path(__file__).with_suffix('.json').read_text())\n",
  );
}

function runGenerator(dir) {
  const r = spawnSync(process.execPath, [GENERATOR], {
    cwd: dir,
    encoding: 'utf8',
    timeout: 60_000,
  });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(
    readFileSync(join(dir, 'public/api/dashboard-alerts.json'), 'utf8'),
  );
}

function assertShape(out) {
  assert.equal(out.count, out.alerts.length);
  for (const a of out.alerts) {
    assert.deepEqual(Object.keys(a).sort(), ALERT_KEYS, a.id);
    assert.ok(['red', 'yellow'].includes(a.severity), a.id);
  }
  assert.deepEqual(
    out.checks.map((c) => c.id),
    CHECK_IDS,
  );
  for (const c of out.checks) {
    assert.ok(['ok', 'alert', 'unchecked'].includes(c.status), c.id);
    assert.equal(typeof c.source, 'string', c.id);
    if (c.status === 'unchecked') {
      assert.equal(typeof c.reason, 'string', c.id);
      assert.ok(c.reason.length > 0, c.id);
    }
  }
  const tally = { ok: 0, alert: 0, unchecked: 0 };
  for (const c of out.checks) tally[c.status] += 1;
  assert.deepEqual(out.summary, tally);
}

test('來源全缺：每項檢查都報 unchecked 帶理由，不再看起來像沒事', () => {
  const dir = sandbox();
  try {
    const out = runGenerator(dir);
    assertShape(out);
    const byId = Object.fromEntries(out.checks.map((c) => [c.id, c]));
    // 器官檔缺失本來就發紅燈（既有行為），所以這一項是 alert
    assert.equal(byId['organ-scores'].status, 'alert');
    assert.deepEqual(
      out.alerts.map((a) => a.id),
      ['organism-missing'],
    );
    for (const id of CHECK_IDS.filter((i) => i !== 'organ-scores')) {
      assert.equal(byId[id].status, 'unchecked', id);
    }
    assert.match(byId['lessons-inbox'].reason, /來源檔不存在/);
    assert.match(byId['probe-freshness'].reason, /不存在/);
    assert.match(byId['routine-liveness'].reason, /跑不起來/);
    assert.deepEqual(out.summary, { ok: 0, alert: 1, unchecked: 15 });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('欄位讀不到也算 unchecked：凍結的 cloudflare24h、沒有 status 的 harvestStatus', () => {
  const dir = sandbox();
  try {
    writeJson(dir, 'public/api/dashboard-analytics.json', {
      cloudflare24h: { label: 'Last 24 hours (GMT+8)', traffic: {} },
      cloudflare7d: { fourOhFourRate: 0.2 },
    });
    writeJson(dir, 'public/api/dashboard-spores.json', {
      harvestStatus: [{ n: 1, harvestCount: 0 }],
    });
    stubTool(dir, 'outbound-channel-check', {
      channels: [{ channel: 'cf-relay', status: 'no-key' }],
    });
    const out = runGenerator(dir);
    assertShape(out);
    const byId = Object.fromEntries(out.checks.map((c) => [c.id, c]));
    assert.equal(byId['cf-404-rate'].status, 'unchecked');
    assert.match(byId['cf-404-rate'].reason, /cloudflare7d\.fourOhFourRate/);
    assert.equal(byId['spore-harvest'].status, 'unchecked');
    assert.match(byId['spore-harvest'].reason, /沒有 status 欄位/);
    assert.equal(byId['outbound-channel'].status, 'unchecked');
    assert.match(byId['outbound-channel'].reason, /沒有這把憑證/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('下次排程：時間已過寫「已過排程時間」，不出現負數或 -0', () => {
  const dir = sandbox();
  const now = Date.now();
  const iso = (deltaMs) => new Date(now + deltaMs).toISOString();
  const H = 3_600_000;
  const dead = (taskId, nextRunAt, untilNextHours) => ({
    taskId,
    status: 'silent-death',
    firedAt: iso(-24 * H),
    ageHours: 24,
    nextRunAt,
    untilNextHours,
    // 上游工具在這種時間點真的會印出這句（2026-12-19 dashboard 基線）
    nextRunPhrase: '下次排程 12-19 00:30（台北），還有 -0 小時',
  });
  try {
    stubTool(dir, 'routine-liveness-check', {
      results: [
        dead('just-passed', iso(-2 * 60_000), -0.0),
        dead('long-passed', iso(-3 * H), -3),
        dead('soon', iso(20 * 60_000), 0.3),
        dead('later', iso(5 * H), 5),
        dead('days', iso(72 * H), 72),
        dead('unknown', null, null),
      ],
    });
    const out = runGenerator(dir);
    assertShape(out);
    const msg = Object.fromEntries(
      out.alerts
        .filter((a) => a.id.startsWith('routine-silent-'))
        .map((a) => [a.id.replace('routine-silent-', ''), a.message]),
    );
    assert.equal(Object.keys(msg).length, 6);
    for (const [id, m] of Object.entries(msg)) {
      // 只看「；」後面那半句（前半有 ISO 日期的連字號）；上游 stub 的
      // nextRunPhrase 故意放了「還有 -0 小時」，產生器不准再轉發它
      const phrase = m.split('；').at(-1);
      assert.doesNotMatch(
        phrase,
        /還有\s*-|-\s*\d+(\.\d+)?\s*(小時|天)/,
        `${id}: ${phrase}`,
      );
    }
    assert.match(msg['just-passed'], /已過排程時間不到 1 小時/);
    assert.match(msg['long-passed'], /已過排程時間 3 小時/);
    assert.match(msg.soon, /不到 1 小時後/);
    assert.match(msg.later, /還有 5 小時/);
    assert.match(msg.days, /還有 3\.0 天/);
    assert.match(msg.unknown, /不知道/);
    const liveness = out.checks.find((c) => c.id === 'routine-liveness');
    assert.equal(liveness.status, 'alert');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
