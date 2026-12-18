#!/usr/bin/env node
/**
 * generate-dashboard-alerts.mjs — derived 警報層 (audit 2026-06-10 A-3)
 *
 * CONSCIOUSNESS §警報 原是「cron-refreshed」prose，heartbeat → routine 轉型後
 * 沒有 routine 接手更新，停在 2026-04-30 變殭屍快照。本腳本把警報降級為
 * derived state：每次 prebuild:dashboard 從既有 dashboard JSON + 認知層
 * 檔案機械推導，輸出 public/api/dashboard-alerts.json。
 * consciousness-snapshot.sh 偵測到該檔即顯示前 6 條（BECOME Universal core 入口）。
 *
 * 閾值校準依據（REFLEXES #66）：2026-06-10 audit 當日 ground truth dogfood —
 * organ<50 紅線沿用 ANATOMY §如何使用這張圖、404 紅線沿用 EXP-2026-04-11-A
 * 修復後基線 6%、inbox 閾值沿用 LESSONS distill 觸發線（≥30 自動掃描）放大
 * 10x 當紅線（buffer 設計本就允許累積）。
 */

import { readFileSync, readdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const OUT = 'public/api/dashboard-alerts.json';
const alerts = [];

// owner 欄（dna-audit 2026-07-05 §S4 根治 (a)）：每條警報標「哪條 routine 該接」，
// 偵測有、修復無的 deadletter 病根在於黃燈沒有 owner。routine-audit 週檢
// firstSeen 齡 > 14 天 → 升 OBSERVER-QUEUE（default-action 機制接手）。
const OWNERS = {
  'organ-': 'twmd-self-evolve-weekly',
  'immune-': 'twmd-self-evolve-weekly',
  'cf-404': 'twmd-maintainer',
  'exp-overdue-': 'twmd-self-evolve-weekly',
  'lessons-': 'twmd-distill-weekly',
  'memory-index-': 'twmd-distill-weekly',
  'inbox-ghosts': 'twmd-maintainer',
  'vitals-stale': 'twmd-data-refresh',
  'spore-harvest-': 'twmd-spore-harvest-am',
  'organism-missing': 'twmd-data-refresh',
  'probe-': 'twmd-news-lens-weekly',
  'data-hub-': 'twmd-data-refresh',
  'outbound-': 'twmd-weekly-report-sun',
};
function ownerFor(id) {
  for (const [prefix, owner] of Object.entries(OWNERS)) {
    if (id.startsWith(prefix)) return owner;
  }
  return 'unassigned';
}

// firstSeen 持續性：同 id 的警報跨 regen 保留初見日，齡才算得出來
const prev = (() => {
  try {
    const m = {};
    for (const a of JSON.parse(readFileSync(OUT, 'utf8')).alerts || []) {
      if (a.firstSeen) m[a.id] = a.firstSeen;
    }
    return m;
  } catch {
    return {};
  }
})();
const TODAY = new Date().toISOString().slice(0, 10);

function addAlert(id, severity, message, source, owner) {
  alerts.push({
    id,
    severity,
    message,
    source,
    owner: owner || ownerFor(id),
    firstSeen: prev[id] || TODAY,
  });
}

function readJson(p) {
  try {
    return JSON.parse(readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

// ── checks：每一項檢查各記一筆 ok／alert／unchecked（2026-12-19 加）────────
// 原本只有 red／yellow 兩種輸出：來源檔不存在、python 工具跑不起來、欄位讀不到時
// 檢查被安靜跳過，頁面看起來跟「沒事」一模一樣（REFLEXES #85「不知道」不借用
// 「沒事」的符號）。現在每項檢查都包在 runCheck 裡：
//   alert     這項檢查這次新增了至少一條警報
//   unchecked 檢查函式回傳一句理由（量不到），或執行時丟出例外
//   ok        量到了，沒事
// alerts／count 的結構不動；checks 與 summary 是旁邊多出來的欄位。
const checks = [];
function runCheck(id, source, fn) {
  const before = alerts.length;
  let reason;
  try {
    reason = fn();
  } catch (e) {
    reason = `檢查執行失敗：${String(e?.message || e)
      .split('\n')[0]
      .slice(0, 120)}`;
  }
  const entry = { id, status: 'ok', source };
  if (alerts.length > before) {
    entry.status = 'alert';
  } else if (typeof reason === 'string' && reason) {
    entry.status = 'unchecked';
    entry.reason = reason;
  }
  checks.push(entry);
}

// python 量測工具：跑不起來（python 缺、檔案不在、逾時）或吐出的不是 JSON 時
// 丟出帶人話的例外，由 runCheck 記成 unchecked。
function runJsonTool(script, timeout) {
  let out;
  try {
    out = execSync(`python3 ${script} --json`, { encoding: 'utf8', timeout });
  } catch {
    throw new Error(`${script} 跑不起來（python 缺、工具不在或逾時）`);
  }
  try {
    return JSON.parse(out);
  } catch {
    throw new Error(`${script} 的輸出不是 JSON`);
  }
}

// 下次排程那半句（2026-12-19 加）：routine-liveness-check.py 的 nextRunPhrase 在
// 排程時間剛過幾分鐘時會印出「還有 -0 小時」（round(-0.03, 1) = -0.0，不算 < 0，
// 落進「還有」分支）。那支工具這裡不改，改成在這裡從 nextRunAt 自己組句子：
// 已過就說已過，不到一小時就說不到一小時，永遠不出現負數或 -0。
const TAIPEI_OFFSET_MS = 8 * 3_600_000;
function nextRunPhrase(r, nowMs = Date.now()) {
  const nextMs = r?.nextRunAt ? Date.parse(r.nextRunAt) : NaN;
  let hours;
  if (!Number.isNaN(nextMs)) {
    hours = (nextMs - nowMs) / 3_600_000;
  } else if (typeof r?.untilNextHours === 'number') {
    hours = r.untilNextHours;
  } else {
    return r?.nextRunAt
      ? `下次排程 ${r.nextRunAt}（時間格式讀不懂）`
      : '下次排程：dump 沒有這個欄位，不知道';
  }
  const when = Number.isNaN(nextMs)
    ? '下次排程'
    : `下次排程 ${new Date(nextMs + TAIPEI_OFFSET_MS)
        .toISOString()
        .slice(5, 16)
        .replace('T', ' ')}（台北）`;
  if (hours <= 0) {
    const past = -hours;
    const span = past < 1 ? '不到 1 小時' : ` ${Math.round(past)} 小時`;
    return `${when}已過排程時間${span}（dump 可能還沒記到這次觸發）`;
  }
  if (hours < 1) return `${when}，不到 1 小時後`;
  if (hours >= 48) return `${when}，還有 ${(hours / 24).toFixed(1)} 天`;
  return `${when}，還有 ${Math.round(hours)} 小時`;
}

// ── 1. 器官分數紅線（ANATOMY：任何器官 < 50 需要干預）─────────────────
runCheck('organ-scores', 'dashboard-organism.json', () => {
  const organism = readJson('public/api/dashboard-organism.json');
  if (organism?.organs) {
    for (const o of organism.organs) {
      if (typeof o.score === 'number' && o.score < 50) {
        addAlert(
          `organ-${o.id}`,
          'red',
          `${o.emoji} ${o.nameZh} 器官分數 ${o.score} < 50，需要干預`,
          'dashboard-organism.json',
        );
      }
    }
  } else {
    // 缺檔本身就是紅燈（既有行為），checks 這筆因此是 alert 不是 unchecked
    addAlert(
      'organism-missing',
      'red',
      'dashboard-organism.json 缺失或無法解析',
      'generator',
    );
  }
});

// ── 2. 免疫 v2 status 直通（status 字串本身就是診斷）──────────────────
runCheck('immune-status', 'dashboard-immune.json', () => {
  const immune = readJson('public/api/dashboard-immune.json');
  if (!immune) return '來源檔不存在或無法解析';
  if (!immune.status) return 'dashboard-immune.json 沒有 status 欄位';
  // 漂移/危險 比 需關注 更糟，severity 對應升級（首版 regex 漏掉更糟的兩級，
  // status 惡化反而逃出警報 — 2026-06-10 immune v3 上線時自抓）
  if (/需關注|漂移|危險|critical|attention|drift|danger/i.test(immune.status)) {
    const sev = /危險|danger/i.test(immune.status)
      ? 'red'
      : /漂移|drift/i.test(immune.status)
        ? 'yellow'
        : 'yellow';
    // 2026-09-13 self-evolve-weekly：附最大加權缺口，讓警報本身回答「該修哪
    // 個維度」，不必每次靠人工重算 components×weight（10+ cycle 只複誦
    // chronic 卻沒人拆過分量，見 REFLEXES #38 混維度家族）。
    const gap = immune.topGap;
    const gapNote = gap
      ? `，最大缺口 ${gap.dimension}=${gap.score}（少 ${gap.pointsLost} 分）`
      : '';
    addAlert(
      'immune-status',
      sev,
      `免疫 v3=${immune.immuneScore}：${immune.status}${gapNote}`,
      'dashboard-immune.json',
    );
  }
});

// ── 3. 三源感知：404 rate + AI crawler 成功率 ──────────────────────────
// 2026-12-19：cloudflare24h 是 2026-04-09 手抄的凍結區塊（只有 label／aiCrawlers／
// traffic），從來沒有 notFoundRate／404Rate，這項檢查從那天起每次都被安靜跳過。
// 產生器每天寫的 404 率在 cloudflare7d.fourOhFourRate；改讀它會改變哪些燈亮
// （閾值是照 24h 校準的），留給下一個決定，這裡先讓它誠實報 unchecked。
runCheck('cf-404-rate', 'dashboard-analytics.json', () => {
  const analytics = readJson('public/api/dashboard-analytics.json');
  if (!analytics) return '來源檔不存在或無法解析';
  const cf = analytics.cloudflare24h || analytics.cloudflare;
  if (!cf) return 'dashboard-analytics.json 沒有 cloudflare24h 區塊';
  const rate = parseFloat(cf.notFoundRate ?? cf['404Rate'] ?? NaN);
  if (Number.isNaN(rate)) {
    return 'cloudflare24h 沒有 404 率欄位（notFoundRate／404Rate），這區塊是 2026-04-09 手抄後凍結的；每天更新的 404 率在 cloudflare7d.fourOhFourRate，這裡還沒改讀';
  }
  if (rate > 8) {
    // 紅線 8%：EXP-2026-04-11-A 修復後基線 ~6%，> 8% = 結構性回升
    addAlert(
      'cf-404',
      'yellow',
      `CF 24h 404 rate ${rate}% > 8%（修復後基線 ~6%）`,
      'dashboard-analytics.json',
    );
  }
});

// ── 3.5 全流量 404 監測（monitor-404.py resolution-based 分類，2026-07-17 加）──
// 為什麼: 上面 §3 只看 24h 聚合 rate，不知道「哪個 family 造成的」。
// monitor-404.py 逐日跑完把已經算好的 alerts 陣列放在
// reports/404-monitor/latest.json，這裡直接轉發，不重算門檻（單一 SSOT 在
// monitor-404.py compute_alerts()）。檔案不存在（還沒跑過 refresh）就跳過。
// id 沿用 monitor-404.py 產出的 `cf-404-*` 前綴，ownerFor() 既有的 'cf-404'
// prefix 自動配 owner=twmd-maintainer，不用改 OWNERS 表。
runCheck('404-monitor', 'reports/404-monitor/latest.json', () => {
  const fourOhFourLatest = readJson('reports/404-monitor/latest.json');
  if (!fourOhFourLatest)
    return '來源檔不存在或無法解析（monitor-404.py 還沒跑過）';
  for (const a of fourOhFourLatest.alerts || []) {
    if (!a?.id || !a?.message) continue;
    addAlert(
      a.id,
      a.severity === 'red' ? 'red' : 'yellow',
      a.message,
      'reports/404-monitor/latest.json',
    );
  }
});

// ── 4. UNKNOWNS 可證偽實驗到期未判定（audit I-3 根治：機械檢查取代人記）──
const unknownsPath = 'docs/semiont/UNKNOWNS.md';
runCheck('unknowns-exp-due', 'UNKNOWNS.md', () => {
  if (!existsSync(unknownsPath)) return '來源檔不存在';
  // 已判定的 EXP 用 ~~刪除線~~ 除役 marker（UNKNOWNS 慣例：「~~機械到期檢查：due_date: … | EXP-…~~（已判定，marker 除役）」）。
  // 2026-08-18：EXP-2026-07-17-G 8/16 判定命中並除役，但這裡的 regex 讀不懂刪除線，
  // 黃燈又多掛兩天——過濾掉刪除線行再掃，只認仍生效的 marker。
  const unknowns = readFileSync(unknownsPath, 'utf8')
    .split('\n')
    .filter((line) => !/~~[^~]*due_date:[^~]*~~/.test(line))
    .join('\n');
  const today = new Date().toISOString().slice(0, 10);
  const dueRe = /due_date:\s*(\d{4}-\d{2}-\d{2})\s*\|\s*(EXP-[A-Za-z0-9-]+)/g;
  let m;
  while ((m = dueRe.exec(unknowns)) !== null) {
    if (m[1] < today) {
      addAlert(
        `exp-overdue-${m[2]}`,
        'yellow',
        `UNKNOWNS ${m[2]} 驗證日 ${m[1]} 已過期未判定`,
        'UNKNOWNS.md',
      );
    }
  }
});

// ── 5. Inbox backlog 紅線（LESSONS distill 觸發線 30 的 10x = 結構性飽和）─
function countEntries(path, pattern) {
  if (!existsSync(path)) return 0;
  const text = readFileSync(path, 'utf8');
  return (text.match(pattern) || []).length;
}
const lessonsPath = 'docs/semiont/LESSONS-INBOX.md';
runCheck('lessons-inbox', 'LESSONS-INBOX.md', () => {
  // countEntries 缺檔回 0，以前會被讀成「0 條，沒事」
  if (!existsSync(lessonsPath)) return '來源檔不存在';
  const lessonsCount = countEntries(lessonsPath, /^### 20\d\d-/gm);
  if (lessonsCount > 300) {
    addAlert(
      'lessons-saturation',
      'red',
      `LESSONS-INBOX 未消化 ${lessonsCount} 條 > 300 飽和線`,
      'LESSONS-INBOX.md',
    );
  } else if (lessonsCount > 200) {
    addAlert(
      'lessons-backlog',
      'yellow',
      `LESSONS-INBOX 未消化 ${lessonsCount} 條 > 200（distill 產能訊號）`,
      'LESSONS-INBOX.md',
    );
  }
});

// ── 6. MEMORY 索引超過蒸餾觸發線（MEMORY.md 規則：> 80 rows 觸發三層蒸餾）─
const memoryPath = 'docs/semiont/MEMORY.md';
runCheck('memory-index', 'MEMORY.md', () => {
  if (!existsSync(memoryPath)) return '來源檔不存在';
  const rows = countEntries(memoryPath, /^\| 20\d\d-/gm);
  if (rows > 80) {
    addAlert(
      'memory-index-rows',
      'yellow',
      `MEMORY.md 索引 inline ${rows} rows > 80 — 跑 memory-index-rollup.py --apply（2026-07-05 起已實作，owner=distill-weekly）`,
      'MEMORY.md',
    );
  }
});

// ── 6.5 ARTICLE-INBOX 幽靈 entry（status=done/dropped 卻沒搬走 = 完成歸檔鐵律漂移）─
// 誕生 2026-06-19-inbox-distill：手動 distill 才發現 16 幽靈累積。深查 + 安全清除工具
// scripts/tools/inbox-audit.py；每-boot 便宜訊號 inbox-signal.sh 的 👻 ghost line。
// 閾值 ≥3 yellow / ≥8 red：遠在「累積到 16」之前就喊（完成歸檔鐵律本要求 ship 同 session 清）。
const inboxPath = 'docs/semiont/ARTICLE-INBOX.md';
runCheck('inbox-ghosts', 'ARTICLE-INBOX.md', () => {
  if (!existsSync(inboxPath)) return '來源檔不存在';
  const text = readFileSync(inboxPath, 'utf8');
  const pIdx = text.search(/^## .*Pending/m);
  const pending = pIdx >= 0 ? text.slice(pIdx) : text;
  const ghosts = (pending.match(/^\s*-\s*\*\*Status\*\*.*/gm) || []).filter(
    (l) => /done|dropped|已完成|✅/.test(l) && !/pending/.test(l),
  ).length;
  if (ghosts >= 8) {
    addAlert(
      'inbox-ghosts',
      'red',
      `ARTICLE-INBOX ${ghosts} 條 status=done 沒搬走 ≥ 8（完成歸檔鐵律結構性漂移；inbox-audit.py --apply-safe 清）`,
      'ARTICLE-INBOX.md',
    );
  } else if (ghosts >= 3) {
    addAlert(
      'inbox-ghosts',
      'yellow',
      `ARTICLE-INBOX ${ghosts} 條 status=done 沒搬走（完成歸檔鐵律漂移；inbox-audit.py --apply-safe 清）`,
      'ARTICLE-INBOX.md',
    );
  }
});

// ── 7. Dashboard JSON staleness（> 36h 沒更新 = refresh 飛輪斷）────────
runCheck('vitals-freshness', 'dashboard-vitals.json', () => {
  const vitals = readJson('public/api/dashboard-vitals.json');
  if (!vitals) return '來源檔不存在或無法解析';
  const updatedMs = Date.parse(vitals.lastUpdated);
  if (Number.isNaN(updatedMs)) {
    return 'dashboard-vitals.json 沒有可讀的 lastUpdated';
  }
  const ageH = (Date.now() - updatedMs) / 3.6e6;
  if (ageH > 36) {
    addAlert(
      'vitals-stale',
      'red',
      `dashboard-vitals.json ${Math.round(ageH)}h 未更新 > 36h（data-refresh 飛輪斷？）`,
      'dashboard-vitals.json',
    );
  }
});

// ── 8. Spore harvest 欠帳（OVERDUE 回填 > 10 = 繁殖系統半盲）───────────
// 2026-12-19：generate-dashboard-spores.py 的 harvestStatus 每筆沒有 status 欄位
// （OVERDUE 標在 backfillWarnings[].status），這項檢查一直數到 0。改讀哪一欄會改變
// 哪些燈亮，先不改，欄位不在時誠實報 unchecked。
runCheck('spore-harvest', 'dashboard-spores.json', () => {
  const spores = readJson('public/api/dashboard-spores.json');
  if (!spores) return '來源檔不存在或無法解析';
  const harvestStatus = spores.harvestStatus || [];
  if (harvestStatus.length && !harvestStatus.some((h) => 'status' in h)) {
    return 'harvestStatus 每筆都沒有 status 欄位，數不到 OVERDUE（OVERDUE 標在 backfillWarnings[].status，這裡還沒改讀）';
  }
  const overdue = harvestStatus.filter((h) =>
    String(h.status || '')
      .toUpperCase()
      .includes('OVERDUE'),
  ).length;
  if (overdue > 10) {
    addAlert(
      'spore-harvest-overdue',
      'yellow',
      `孢子回填 OVERDUE ${overdue} 條 > 10（發了不回填＝半盲）`,
      'dashboard-spores.json',
    );
  }
});

// ── 9. Routine 沉默死亡（scheduler 有 fire、git 零痕跡 = fire ≠ 完成）──────
// 誕生 2026-07-10 weekly-deep-review：morning chain 六連沉默死亡（機器睡眠窗）
// + 2026-07-04 rewrite 前例，LESSONS `routine-fire-vs-git-trace-silent-death` vc=2。
// routine-status.sh 靠 memory 檔看 fire、scheduler 只記扳機，交叉對賬才見屍體。
// 工具 canonical：scripts/tools/routine-liveness-check.py（grace 3h / window 6h）。
// 工具不可用不擋 prebuild；週體檢（WEEKLY-REPORT v4 Stage 2.5a）會手動跑補位。
runCheck('routine-liveness', 'routine-liveness-check.py', () => {
  const liveness = runJsonTool(
    'scripts/tools/routine-liveness-check.py',
    30_000,
  );
  for (const r of liveness.results || []) {
    if (r.status !== 'silent-death') continue;
    addAlert(
      `routine-silent-${r.taskId}`,
      'yellow',
      `routine ${r.taskId} 沉默死亡：${(r.firedAt || '').slice(0, 16)} fire 後 ${r.ageHours}h 零 git 痕跡（fire≠完成，收屍看 working tree）；${nextRunPhrase(r)}`,
      'routine-live-state.json × git log',
      r.taskId,
    );
  }
  // unregistered = 這條 routine 不在 liveness 工具的 TAG_PATTERNS 裡，工具看不見它的
  // commit 痕跡。它不是死了，是我們沒有量它的尺——沉默死亡的紅燈給它是誤殺，完全不出聲
  // 又讓「沒有人在量這條」永遠沒有出口。2026-09-06 週體檢：月度用語趨勢那條就這樣被
  // 誤判，補登記才現形。同族 REFLEXES #85 / #91。
  for (const r of liveness.results || []) {
    if (r.status !== 'unregistered') continue;
    addAlert(
      `routine-unregistered-${r.taskId}`,
      'yellow',
      `routine ${r.taskId} 沒登記進 routine-liveness-check.py 的 TAG_PATTERNS — 沉默死亡對賬看不見它，補一列 commit 標記 pattern 才量得到（看不見 ≠ 沒跑）`,
      'routine-liveness-check.py TAG_PATTERNS',
      r.taskId,
    );
  }
  if (liveness.dumpStale) {
    addAlert(
      'routine-livestate-stale',
      'yellow',
      `routine-live-state.json dump 齡 ${liveness.dumpAgeHours}h > 48h — data-refresh rider 沒跑 live dump（liveness 對賬失明）`,
      'routine-live-state.json',
      'twmd-data-refresh',
    );
  }
});

// ── 10. 觀察者缺席（缺席協議，per reports/fortnight-deep-review-2026-09-05.md
// §4.2 C，哲宇 2026-09-05 拍板選 A）：連續 7 天無 in-session 痕跡 → 缺席模式，
// OBSERVER-QUEUE 到期非鎖預設由 twmd-weekly-report-sun 桶 3 強制執行、
// 🔒閾值類可代理，四紅線仍不動。presence signal 的量測邏輯全在
// observer-presence.py（fail-loud，不寫死 routine handle 清單）；這裡只轉發
// 判定結果，python 不可用時不擋 prebuild（週體檢 Stage 2.5 手動跑仍會看到
// fail-loud 訊息）。
runCheck('observer-presence', 'observer-presence.py', () => {
  const presence = runJsonTool('scripts/tools/observer-presence.py', 30_000);
  if (presence.mode === 'ABSENT' && presence.days_absent >= 7) {
    addAlert(
      'observer-absent',
      'yellow',
      `觀察者缺席 ${presence.days_absent} 天 — 缺席協議生效（到期預設必執行／🔒閾值類可代理）`,
      'observer-presence.py',
      'twmd-weekly-report-sun',
    );
  }
});

// ── 11. 探測器落後（REFLEXES #56 v8：SENSES 凋亡時「探測器落後 > 7 天 🟡」
// 那盞燈跟著檔案一起消失，之後 138 天沒人發現雷達停擺，2026-09-18 news-radar）。
// 探測器現由 twmd-news-lens-weekly 週日 01:00 產出 reports/probe/YYYY-MM-DD.md
// （ROUTINE.md 註 ²⁶），所以閾值取「漏跑一週」= 9 天（7 天週期 + 2 天寬限），
// 不用舊的 7 天——那會在每個週六準時誤報。量的是檔案真的落地，不是 cron 有沒有 fire。
runCheck('probe-freshness', 'reports/probe/', () => {
  // 目錄不存在時 readdirSync 會丟例外，以前被 catch 吞掉＝看起來沒事
  if (!existsSync('reports/probe')) return '來源目錄 reports/probe/ 不存在';
  const probeDates = readdirSync('reports/probe')
    .map((f) => f.match(/^(\d{4}-\d{2}-\d{2})\.md$/)?.[1])
    .filter(Boolean)
    .sort();
  const latestProbe = probeDates.at(-1);
  if (!latestProbe) {
    addAlert(
      'probe-missing',
      'yellow',
      '探測器從未產出 reports/probe/YYYY-MM-DD.md — news-lens-weekly 第四源沒接上',
      'reports/probe/',
    );
  } else {
    const probeAgeDays = Math.floor(
      (Date.parse(TODAY) - Date.parse(latestProbe)) / 86_400_000,
    );
    if (probeAgeDays > 9) {
      addAlert(
        'probe-stale',
        'yellow',
        `探測器落後 ${probeAgeDays} 天（最新 reports/probe/${latestProbe}.md）> 9 天 — news-lens-weekly 漏跑一週，向外看的眼睛閉著`,
        'reports/probe/',
      );
    }
  }
});

// ── 12. 資料台灣指標過期（/data 每個數字都標了 cadence，過了「下一期該出來」
// 的期限還沒換 = 頁面在用舊數字講今天，2026-10-23 data-hub 加）。
// 舊版 /data 的八張數字卡兩年沒人動，沒有任何燈亮過；期限的算法（cadence ×
// 官方發布時滯）全在 data-hub-check.py 的 MAX_AGE_DAYS，這裡只轉發結果。
// 收成一條：一批年度數字同時到期時不該把其他警報擠出前 6 條的甦醒視窗；
// 哪些指標過期寫在訊息裡，firstSeen 記的是「開始有指標過期」那天。
// python 不可用或 JSON 壞掉不擋 prebuild；data-hub-check.py 直接跑會印出原因。
runCheck('data-hub', 'data-hub-check.py', () => {
  const hub = runJsonTool('scripts/tools/data-hub-check.py', 30_000);
  const stale = [...(hub.stale || [])].sort((a, b) => b.ageDays - a.ageDays);
  if (stale.length) {
    const CADENCE_ZH = { monthly: '月', quarterly: '季', annual: '年' };
    const shown = stale
      .slice(0, 5)
      .map(
        (s) =>
          `${s.id}（${CADENCE_ZH[s.cadence] || s.cadence}資料，期間到 ${s.asOf}，已 ${s.ageDays} 天）`,
      )
      .join('、');
    const more = stale.length > 5 ? ` 等 ${stale.length} 個` : '';
    addAlert(
      'data-hub-stale',
      'yellow',
      `資料台灣 ${stale.length}/${hub.indicators} 個指標的數字過期：${shown}${more} — 照出處網址找新一期，改 src/data/data-hub/indicators.json；清單 python3 scripts/tools/data-hub-check.py --stale`,
      'data-hub-check.py × src/data/data-hub/indicators.json',
    );
  }
});

// ── 12b. 旅遊手冊事實過期或結構壞（/travel/ 的規定會變，每條標了 cadence 與 verifiedAt）。
// 期限的算法全在 travel-fact-check.py，這裡只轉發；沒有資料或全正常不產警報。
// python 不可用或 JSON 壞掉不擋 prebuild；travel-fact-check.py 直接跑會印出原因。
runCheck('travel-facts', 'travel-fact-check.py', () => {
  const tv = runJsonTool('scripts/tools/travel-fact-check.py', 30_000);
  const tvStale = [...(tv.stale || [])].sort((a, b) => b.ageDays - a.ageDays);
  const tvErrors = tv.errors || [];
  if (tvStale.length || tvErrors.length) {
    const parts = [];
    if (tvStale.length) {
      const shown = tvStale
        .slice(0, 5)
        .map((s) => `${s.id}（已 ${s.ageDays} 天）`)
        .join('、');
      parts.push(
        `${tvStale.length}/${tv.facts} 條規定逾期未重驗：${shown}${tvStale.length > 5 ? ' 等' : ''}`,
      );
    }
    if (tvErrors.length) parts.push(`結構錯誤 ${tvErrors.length} 處`);
    addAlert(
      'travel-facts-stale',
      'yellow',
      `旅遊手冊 ${parts.join('；')} — 照官方原頁重驗，改 src/data/travel/；python3 scripts/tools/travel-fact-check.py --stale / --probe`,
      'travel-fact-check.py × src/data/travel/',
    );
  }
});

// ── 13. 對外通道的憑證（週頻才用到的 key 需要日頻心跳，2026-11-29 self-evolve）。
// 週報寄信的憑證（2026-12-07 起是 Cloudflare 寄信中繼的密鑰，原 Resend key）只有週報會用；週班停四週，它壞了多久沒人知道，直到寄信那一步
// 才撞到。這裡每次 prebuild 轉發 outbound-channel-check.py 的讀數：服務明確拒絕
// 才亮燈。沒有 key 的機器（CI、貢獻者）與連不上都不亮，「量不到」不等於「壞了」——
// 所以這兩種在 checks 記成 unchecked，不記成 ok。
// 修密鑰是哲宇的事（身份授權），這盞燈的用途是讓每天醒來的班先講，不是等週日。
// python 不可用或逾時不擋 prebuild；outbound-channel-check.py 直接跑會印出原因。
const OUTBOUND_UNMEASURED_ZH = {
  'no-key': '這台機器沒有這把憑證',
  unknown: '連不上或服務暫時出錯',
};
runCheck('outbound-channel', 'outbound-channel-check.py', () => {
  const out = runJsonTool('scripts/tools/outbound-channel-check.py', 20_000);
  const channels = out.channels || [];
  for (const ch of channels) {
    if (ch.status !== 'dead') continue;
    addAlert(
      `outbound-${ch.channel}-dead`,
      'red',
      `對外通道 ${ch.channel} 的憑證不能用（${ch.detail}）— 週報廣播會寄不出去；要哲宇到服務後台處理，在那之前別等寄信那一步才發現`,
      'outbound-channel-check.py',
    );
  }
  if (!channels.length) return 'outbound-channel-check.py 沒有回報任何通道';
  if (!channels.some((ch) => ch.status === 'ok')) {
    return `量不到：${channels
      .map(
        (ch) =>
          `${ch.channel} ${OUTBOUND_UNMEASURED_ZH[ch.status] || ch.status}`,
      )
      .join('、')}`;
  }
});

// ── 14.（2026-12-12 退役）/changelog 截斷。2026-12-06 起這裡比對 git 歷史筆數與
// generate-changelog-data.js、changelog.template.astro 兩處寫死的上限，讓「最舊的
// 九千多筆讀者看不到」每次 prebuild 被算出來（issue #2174）。2026-12-12 照
// OBSERVER-QUEUE #142 選項 A 改完：頁面讀全部歷史、伺服器只渲染最近一段、更早的
// 月份由瀏覽器讀 /api/changelog/{YYYY-MM}.json，頁面不再有上限可比。
// 這盞燈原本靠 regex 讀那兩處上限；上限拿掉之後 regex 讀不到數字，它會安靜地
// 永遠不亮，等於什麼都沒量，所以退役而不是留著。防止上限被寫回去的檢查改住
// tests/changelog-window.test.mjs（伺服器視窗與月檔互斥且完整、模板不准傳數字上限）。
// generate-changelog-data.js 的 LIMIT 仍在，但它只管 git 不在時的備援快取。

// ── output ───────────────────────────────────────────────────────────────
const severityRank = { red: 0, yellow: 1 };
alerts.sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);

// summary 數的是檢查項目，不是警報條數（一項檢查可能吐好幾條警報）
const summary = { ok: 0, alert: 0, unchecked: 0 };
for (const c of checks) summary[c.status] += 1;

writeFileSync(
  OUT,
  JSON.stringify(
    {
      lastUpdated: new Date().toISOString(),
      generator: 'scripts/core/generate-dashboard-alerts.mjs',
      note: 'derived 警報層 — CONSCIOUSNESS §警報 的機械接管 (audit 2026-06-10 A-3)',
      count: alerts.length,
      alerts,
      summary,
      checks,
    },
    null,
    2,
  ) + '\n',
);
console.log(
  `🚨 dashboard-alerts: ${alerts.length} alerts (${alerts.filter((a) => a.severity === 'red').length} red); checks ${summary.ok} ok / ${summary.alert} alert / ${summary.unchecked} unchecked → ${OUT}`,
);
