#!/usr/bin/env node
// 從網站同步兩樣東西進簡報（npm run build 會先跑這支；手動跑：node scripts/sync-from-site.mjs）
//
// 1. 識別系統色票：src/data/brand/identity.json → slides/taiwan-md/identity.gen.ts
//    簡報是獨立的 open-slide 專案，不會載入網站的 tokens.css，所以色票要自己帶一份。
//    夜色帶（不論淺深模式底都是深色的面）不在 identity.json 裡，取自 src/styles/tokens.css 的
//    --surface-band-night（淺色模式、深色模式各一個值）。
// 2. 流量歷史快照：public/api/dashboard-analytics-history.json → slides/taiwan-md/analytics-history.snapshot.json
//    GA、Search Console 兩頁的圖表播放時會讀即時資料；讀不到（離線播放）時畫這份快照。
//
// 兩個產物都不要手改。
import fs from 'node:fs';
import path from 'node:path';

const DECK = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '..',
);
const ROOT = path.resolve(DECK, '..');
const SLIDE = path.join(DECK, 'slides/taiwan-md');

const fail = (m) => {
  console.error(`❌ sync-from-site：${m}`);
  process.exit(1);
};
const writeIfChanged = (file, body, label) => {
  const prev = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  if (prev === body) return console.log(`✓ ${label} 已是最新`);
  fs.writeFileSync(file, body);
  console.log(`✅ ${label} 已更新`);
};

// ── 1. 識別系統色票 ──
const id = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/brand/identity.json'), 'utf8'),
);
const t = id.tokens;
if (!t?.modes?.light?.tokens || !t?.modes?.dark?.tokens)
  fail('identity.json 找不到 tokens.modes.light／dark');
if (!t.categorical?.light || !t.categorical?.dark)
  fail('identity.json 找不到 tokens.categorical');
const tokensCss = fs.readFileSync(
  path.join(ROOT, 'src/styles/tokens.css'),
  'utf8',
);
const night = [
  ...tokensCss.matchAll(/--surface-band-night:\s*(#[0-9a-fA-F]{6})/g),
].map((m) => m[1].toLowerCase());
if (night.length < 2)
  fail('tokens.css 找不到淺色、深色兩個 --surface-band-night');
const identity = {
  version: t.version,
  light: t.modes.light.tokens,
  dark: t.modes.dark.tokens,
  categorical: {
    light: t.categorical.light,
    dark: t.categorical.dark,
    names: t.categorical_names,
  },
  night: { light: night[0], dark: night[1] },
};
writeIfChanged(
  path.join(SLIDE, 'identity.gen.ts'),
  `// 由 deck/scripts/sync-from-site.mjs 產生，不要手改。來源：src/data/brand/identity.json（識別系統 v${t.version}）
// 與 src/styles/tokens.css 的 --surface-band-night。
export const IDENTITY = ${JSON.stringify(identity, null, 2)} as const;
`,
  `identity.gen.ts（識別系統 v${t.version}）`,
);

// ── 2. 流量歷史快照 ──
const histFile = path.join(ROOT, 'public/api/dashboard-analytics-history.json');
if (!fs.existsSync(histFile))
  fail(
    '找不到 public/api/dashboard-analytics-history.json（scripts/tools/fetch-analytics-history.py 產生）',
  );
const h = JSON.parse(fs.readFileSync(histFile, 'utf8'));
if (!h.ga?.daily?.length || !h.searchConsole?.daily?.length)
  fail('dashboard-analytics-history.json 缺 ga／searchConsole 的 daily');
const slim = {
  snapshot: true,
  generatedAt: h.generatedAt,
  ga: {
    totals: h.ga.totals,
    daily: h.ga.daily.map((d) => ({
      date: d.date,
      activeUsers: d.activeUsers,
      screenPageViews: d.screenPageViews,
    })),
  },
  searchConsole: {
    totals: h.searchConsole.totals,
    daily: h.searchConsole.daily.map((d) => ({
      date: d.date,
      clicks: d.clicks,
      impressions: d.impressions,
      position: d.position,
    })),
  },
};
writeIfChanged(
  path.join(SLIDE, 'analytics-history.snapshot.json'),
  `${JSON.stringify(slim)}\n`,
  `analytics-history.snapshot.json（資料到 ${h.ga.daily.at(-1).date}）`,
);
