#!/usr/bin/env node
// 建置 Taiwan.md 介紹簡報，輸出到 ../public/deck/（網址 https://taiwan.md/deck/）。
//
// 兩種語言：
// - 繁中原稿 slides/taiwan-md/index.tsx（唯一來源）
// - 英文版 slides/taiwan-md-en/index.tsx：建置時由 scripts/i18n.mjs 依 i18n/en.json 產生（gitignored，不要手改）
//
// 為什麼要後處理：
// open-slide 用 history 路由（BrowserRouter），簡報實際網址是 /deck/s/<id>/?p=N。
// Cloudflare 靜態站沒有「找不到就回 index.html」的設定，在第 N 頁重新整理會 404，
// 所以把同一份 index.html 複製到每個路由的資料夾裡。/deck/、/deck/en/ 是轉址頁，帶著 ?p= 轉進簡報。
//
// 用法：cd deck && npm install && npm run build
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readDeck, toMarkdown, toNoscript } from './deck-text.mjs';
import { generate } from './i18n.mjs';

const DECK = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '..',
);
const OUT = path.resolve(DECK, '../public/deck');
const SOURCE_ID = 'taiwan-md';
const BASE = '/deck/';
const fail = (m) => {
  console.error(`❌ ${m}`);
  process.exit(1);
};

const today = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Taipei',
}).format(new Date());
const vitals = JSON.parse(
  fs.readFileSync(
    path.resolve(DECK, '../public/api/dashboard-vitals.json'),
    'utf8',
  ),
);
const nArticles = vitals.totalArticles.toLocaleString('en-US');
const nLangs = Object.keys(vitals.languageCoverage).length;

// 每種語言：投影片 id、網址、頁首資訊、文字版
const DECKS = [
  {
    id: SOURCE_ID,
    htmlLang: 'zh-Hant-TW',
    sep: '｜', // <title> 裡跟網站名之間的分隔
    entry: BASE, // /deck/
    outline: 'outline.md',
    title: 'Taiwan.md 介紹簡報',
    desc: '一份可以直接拿去講的 Taiwan.md 簡報：為什麼需要它、文章怎麼寫成、它怎麼自己長大、多語主權與嵌入功能。數字即時讀取 taiwan.md 公開資料。',
    open: '打開 Taiwan.md 介紹簡報',
    textTitle: 'Taiwan.md 介紹簡報（文字版）',
    textLink: '文字版',
    mdLabel: '文字版（Markdown）',
    notesLabel: '講稿：',
    intro: (url) => [
      `這是 Taiwan.md 介紹簡報（${url}）的文字版：每一頁的標題、畫面上的文字和講稿，給搜尋引擎、AI，以及不方便看投影片的人。`,
      `簡報播放時，數字即時讀取 taiwan.md 的公開資料；下面每頁裡的數字是寫在原稿裡的快照。建置這份文字版時（${today}）的實際數字：${nArticles} 篇文章、${nLangs} 種語言、${vitals.contributors} 位貢獻者。最新數字見 https://taiwan.md/api/dashboard-vitals.json。`,
      `英文版：https://taiwan.md${BASE}en/ 。內容授權 CC BY-SA 4.0。`,
    ],
  },
  {
    id: `${SOURCE_ID}-en`,
    lang: 'en',
    htmlLang: 'en',
    sep: ' | ',
    entry: `${BASE}en/`,
    outline: 'outline.en.md',
    title: 'Taiwan.md — introduction deck',
    desc: 'A ready-to-present deck about Taiwan.md: why it exists, how an article is written, how it grows by itself, multilingual sovereignty and embeds. Numbers are read live from taiwan.md open data.',
    open: 'Open the Taiwan.md introduction deck',
    textTitle: 'Taiwan.md — introduction deck (text version)',
    textLink: 'Text version',
    mdLabel: 'Text version (Markdown)',
    notesLabel: 'Speaker notes: ',
    intro: (url) => [
      `This is the text version of the Taiwan.md introduction deck (${url}): every slide's title, on-screen text and speaker notes, for search engines, AI, and anyone who would rather read than watch slides.`,
      `When the deck is played, its numbers are read live from taiwan.md's open data; the numbers below are the snapshots written in the source. At build time (${today}) the live figures were: ${nArticles} articles, ${nLangs} languages, ${vitals.contributors} contributors. Latest: https://taiwan.md/api/dashboard-vitals.json.`,
      `Translated from the Traditional Chinese original (https://taiwan.md${BASE}). Content licensed CC BY-SA 4.0.`,
    ],
  },
];

// 先從網站同步識別系統色票與流量歷史快照（見 scripts/sync-from-site.mjs）
execFileSync('node', [path.join(DECK, 'scripts/sync-from-site.mjs')], {
  stdio: 'inherit',
});

// 產生其他語言版的原稿（缺翻譯的句子保留中文，列出來）
for (const d of DECKS.filter((x) => x.lang)) {
  const cssFile = path.join(DECK, 'i18n', `${d.lang}.css`);
  const { missing, problems } = generate({
    deckDir: DECK,
    slideId: SOURCE_ID,
    lang: d.lang,
    cssExtra: fs.existsSync(cssFile) ? fs.readFileSync(cssFile, 'utf8') : '',
  });
  const bad = problems.filter((p) => !p.startsWith('（'));
  if (bad.length)
    fail(
      `${d.lang} 譯文有 ${bad.length} 句標籤對不上：\n  ${bad.join('\n  ')}`,
    );
  if (missing.length) {
    console.warn(
      `⚠️  ${d.lang}：${missing.length} 句沒有翻譯，先顯示中文。跑 node scripts/i18n.mjs extract ${d.lang} 看清單。`,
    );
  } else console.log(`✓ ${d.lang} 版原稿已產生（全部有翻譯）`);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'twmd-deck-'));
execFileSync('npx', ['--no-install', 'open-slide', 'build', '--out-dir', tmp], {
  cwd: DECK,
  stdio: ['ignore', 'ignore', 'inherit'],
});
const appHtml = path.join(tmp, 'index.html');
if (!fs.existsSync(appHtml)) fail('open-slide build 沒有產出 index.html');
const baseHtml = fs.readFileSync(appHtml, 'utf8');

const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
// favicon 跟網站一樣（src/layouts/Layout.astro）：png＋ico＋apple-touch-icon（2026-12-03 哲宇：favicon 要跟 taiwan.md 相同）
const ICONS =
  '<link rel="icon" type="image/png" href="/favicon.png" />\n    <link rel="icon" type="image/x-icon" href="/favicon.ico" />\n    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />';

// 頁首資訊：語言、標題、描述、分享卡、另一種語言、文字版
const headFor = (d) =>
  [
    `<meta name="description" content="${esc(d.desc)}" />`,
    `<meta property="og:title" content="${esc(d.title)}" />`,
    `<meta property="og:description" content="${esc(d.desc)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="https://taiwan.md${d.entry}" />`,
    `<meta property="og:image" content="https://taiwan.md/images/taiwan-social.jpg" />`,
    `<link rel="canonical" href="https://taiwan.md${d.entry}" />`,
    ...DECKS.map(
      (x) =>
        `<link rel="alternate" hreflang="${x.htmlLang}" href="https://taiwan.md${x.entry}" />`,
    ),
    `<link rel="alternate" type="text/markdown" href="${BASE}${d.outline}" title="${esc(d.textTitle)}" />`,
  ].join('\n    ');

const htmlFor = (d) => {
  let html = baseHtml;
  for (const [from, to] of [
    ['<html lang="en">', `<html lang="${d.htmlLang}">`],
    [
      '<title>open-slide</title>',
      `<title>${esc(d.title)}${d.sep}Taiwan.md</title>\n    ${headFor(d)}`,
    ],
  ]) {
    if (!html.includes(from))
      fail(`index.html 找不到「${from}」，open-slide 版本可能改了模板`);
    html = html.replace(from, to);
  }
  html = html.replace(/<link rel="icon"[^>]*>\n\s*/g, '');
  html = html.replace(
    '<meta charset="UTF-8" />',
    `<meta charset="UTF-8" />\n    ${ICONS}`,
  );
  if (!html.includes('</body>')) fail('index.html 找不到 </body>');
  return html;
};

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(tmp, OUT, { recursive: true });
fs.rmSync(tmp, { recursive: true, force: true });
for (const f of fs.readdirSync(path.join(OUT, 'assets'))) {
  if (/^favicon-/.test(f)) fs.rmSync(path.join(OUT, 'assets', f));
}

for (const d of DECKS) {
  const html = htmlFor(d);
  const slideUrl = `https://taiwan.md${BASE}s/${d.id}/`;
  // 文字版：簡報內容全靠 JavaScript 畫出來，AI 爬蟲與搜尋引擎多半讀不到。
  // 從原稿讀出每頁標題、畫面文字、講稿，輸出 /deck/outline*.md，也塞進播放頁的 <noscript>。
  const text = readDeck(path.join(DECK, 'slides', d.id, 'index.tsx'), d.lang);
  const opts = {
    title: d.textTitle,
    intro: d.intro(`https://taiwan.md${d.entry}`),
    slideUrl,
    notesLabel: d.notesLabel,
    mdUrl: `${BASE}${d.outline}`,
    mdLabel: d.mdLabel,
  };
  fs.writeFileSync(path.join(OUT, d.outline), toMarkdown(text, opts));
  const noscript = toNoscript(text, opts);

  // 每個路由一份 index.html：播放、講者模式、嵌入（文字版只放播放頁）
  for (const route of [`s/${d.id}`, `s/${d.id}/presenter`, `s/${d.id}/embed`]) {
    fs.mkdirSync(path.join(OUT, route), { recursive: true });
    const page =
      route === `s/${d.id}`
        ? html.replace('</body>', `${noscript}\n  </body>`)
        : html;
    fs.writeFileSync(path.join(OUT, route, 'index.html'), page);
  }

  // 入口（/deck/、/deck/en/）：轉進簡報，保留 ?p= 與 #
  const target = `${BASE}s/${d.id}/`;
  const entryDir = path.join(OUT, d.entry.slice(BASE.length));
  fs.mkdirSync(entryDir, { recursive: true });
  fs.writeFileSync(
    path.join(entryDir, 'index.html'),
    `<!doctype html>
<html lang="${d.htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(d.title)}${d.sep}Taiwan.md</title>
    ${headFor(d)}
    ${ICONS}
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
  </head>
  <body>
    <p><a href="${target}">${esc(d.open)}</a> · <a href="${BASE}${d.outline}">${esc(d.textLink)}</a></p>
  </body>
</html>
`,
  );
}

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
  `✅ public/deck/：${files.length} 個檔，${mb.toFixed(1)} MB → ${DECKS.map((d) => `https://taiwan.md${d.entry}`).join('、')}`,
);
