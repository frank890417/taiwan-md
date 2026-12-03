#!/usr/bin/env node
// 建置 Taiwan.md 介紹簡報，輸出到 ../public/deck/（網址 https://taiwan.md/deck/）。
//
// 為什麼要後處理：
// open-slide 用 history 路由（BrowserRouter），簡報實際網址是 /deck/s/taiwan-md/?p=N。
// Cloudflare 靜態站沒有「找不到就回 index.html」的設定，在第 N 頁重新整理會 404，
// 所以把同一份 index.html 複製到每個路由的資料夾裡。/deck/ 本身是一頁轉址，帶著 ?p= 轉進簡報。
//
// 用法：cd deck && npm install && npm run build
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readDeck, toMarkdown, toNoscript } from './deck-text.mjs';

const DECK = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '..',
);
const OUT = path.resolve(DECK, '../public/deck');
const SLIDE_ID = 'taiwan-md';
const BASE = '/deck/';
const TITLE = 'Taiwan.md 介紹簡報';
const DESC =
  '一份可以直接拿去講的 Taiwan.md 簡報：為什麼需要它、文章怎麼寫成、它怎麼自己長大、多語主權與嵌入功能。數字即時讀取 taiwan.md 公開資料。';
const fail = (m) => {
  console.error(`❌ ${m}`);
  process.exit(1);
};

// 先從網站同步識別系統色票與流量歷史快照（見 scripts/sync-from-site.mjs）
execFileSync('node', [path.join(DECK, 'scripts/sync-from-site.mjs')], {
  stdio: 'inherit',
});

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'twmd-deck-'));
execFileSync('npx', ['--no-install', 'open-slide', 'build', '--out-dir', tmp], {
  cwd: DECK,
  stdio: ['ignore', 'ignore', 'inherit'],
});
const appHtml = path.join(tmp, 'index.html');
if (!fs.existsSync(appHtml)) fail('open-slide build 沒有產出 index.html');

// 頁首資訊：語言、標題、描述、分享卡、網站圖示
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const head = [
  `<meta name="description" content="${esc(DESC)}" />`,
  `<meta property="og:title" content="${esc(TITLE)}" />`,
  `<meta property="og:description" content="${esc(DESC)}" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:url" content="https://taiwan.md${BASE}" />`,
  `<meta property="og:image" content="https://taiwan.md/images/taiwan-social.jpg" />`,
  `<link rel="canonical" href="https://taiwan.md${BASE}" />`,
].join('\n    ');
let html = fs.readFileSync(appHtml, 'utf8');
for (const [from, to] of [
  ['<html lang="en">', '<html lang="zh-Hant-TW">'],
  [
    '<title>open-slide</title>',
    `<title>${TITLE}｜Taiwan.md</title>\n    ${head}`,
  ],
]) {
  if (!html.includes(from))
    fail(`index.html 找不到「${from}」，open-slide 版本可能改了模板`);
  html = html.replace(from, to);
}
// favicon 跟網站一樣（src/layouts/Layout.astro）：png＋ico＋apple-touch-icon（2026-12-03 哲宇：favicon 要跟 taiwan.md 相同）
html = html.replace(/<link rel="icon"[^>]*>\n\s*/g, '');
html = html.replace(
  '<meta charset="UTF-8" />',
  '<meta charset="UTF-8" />\n    <link rel="icon" type="image/png" href="/favicon.png" />\n    <link rel="icon" type="image/x-icon" href="/favicon.ico" />\n    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
);

// 文字版：簡報內容全靠 JavaScript 畫出來，AI 爬蟲與搜尋引擎多半讀不到。
// 從原稿讀出每頁標題、畫面文字、講稿，輸出 /deck/outline.md，也塞進播放頁的 <noscript>。
const OUTLINE = 'outline.md';
const slideUrl = `https://taiwan.md${BASE}s/${SLIDE_ID}/`;
const deckText = readDeck(path.join(DECK, 'slides', SLIDE_ID, 'index.tsx'));
const today = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Taipei',
}).format(new Date());
const vitals = JSON.parse(
  fs.readFileSync(
    path.resolve(DECK, '../public/api/dashboard-vitals.json'),
    'utf8',
  ),
);
const textIntro = [
  `這是 Taiwan.md 介紹簡報（https://taiwan.md${BASE}）的文字版：每一頁的標題、畫面上的文字和講稿，給搜尋引擎、AI，以及不方便看投影片的人。`,
  `簡報播放時，數字即時讀取 taiwan.md 的公開資料；下面每頁裡的數字是寫在原稿裡的快照。建置這份文字版時（${today}）的實際數字：${vitals.totalArticles.toLocaleString('en-US')} 篇文章、${Object.keys(vitals.languageCoverage).length} 種語言、${vitals.contributors} 位貢獻者。最新數字見 https://taiwan.md/api/dashboard-vitals.json。`,
  `內容授權 CC BY-SA 4.0。`,
];
const textOpts = {
  title: `${TITLE}（文字版）`,
  intro: textIntro,
  slideUrl,
  notesLabel: '講稿：',
  mdUrl: `${BASE}${OUTLINE}`,
  mdLabel: '文字版（Markdown）',
};
const outlineMd = toMarkdown(deckText, textOpts);
const noscript = toNoscript(deckText, textOpts);
html = html.replace(
  '</title>',
  `</title>\n    <link rel="alternate" type="text/markdown" href="${BASE}${OUTLINE}" title="${esc(TITLE)}（文字版）" />`,
);

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(tmp, OUT, { recursive: true });
fs.rmSync(tmp, { recursive: true, force: true });
for (const f of fs.readdirSync(path.join(OUT, 'assets'))) {
  if (/^favicon-/.test(f)) fs.rmSync(path.join(OUT, 'assets', f));
}

// 每個路由一份 index.html：播放、講者模式、嵌入（文字版只放播放頁）
if (!html.includes('</body>')) fail('index.html 找不到 </body>');
for (const route of [
  `s/${SLIDE_ID}`,
  `s/${SLIDE_ID}/presenter`,
  `s/${SLIDE_ID}/embed`,
]) {
  fs.mkdirSync(path.join(OUT, route), { recursive: true });
  const page =
    route === `s/${SLIDE_ID}`
      ? html.replace('</body>', `${noscript}\n  </body>`)
      : html;
  fs.writeFileSync(path.join(OUT, route, 'index.html'), page);
}
fs.writeFileSync(path.join(OUT, OUTLINE), outlineMd);

// /deck/ 本身：轉進簡報，保留 ?p= 與 #
const target = `${BASE}s/${SLIDE_ID}/`;
fs.writeFileSync(
  path.join(OUT, 'index.html'),
  `<!doctype html>
<html lang="zh-Hant-TW">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${TITLE}｜Taiwan.md</title>
    ${head}
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
  </head>
  <body>
    <p><a href="${target}">打開 Taiwan.md 介紹簡報</a> · <a href="${BASE}${OUTLINE}">文字版</a></p>
  </body>
</html>
`,
);

// 防呆：產物裡要有簡報本體；不准有指向本機的網址
const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(p);
  }
};
walk(OUT);
const js = files
  .filter((f) => /\.(js|html|css)$/.test(f))
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n');
if (!js.includes('Taiwan.md')) fail('產物裡找不到簡報內容');
if (/https?:\/\/(localhost|127\.0\.0\.1)[:/]/.test(js))
  fail('產物裡有 localhost 網址');
const mb = files.reduce((n, f) => n + fs.statSync(f).size, 0) / 1048576;
console.log(
  `✅ public/deck/：${files.length} 個檔，${mb.toFixed(1)} MB → https://taiwan.md${BASE}`,
);
