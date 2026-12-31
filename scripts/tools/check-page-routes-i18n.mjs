#!/usr/bin/env node
/**
 * check-page-routes-i18n.mjs — 每一個中文頁面都要有其他十二語的同一頁。
 *
 * 防的事：有人在 src/pages/ 加了 foo.astro，忘了加 src/pages/{lang}/foo.astro。
 * 不會報錯，只是讀者切語言時被送回首頁或停在中文頁（2026-12-24 盤點時有十頁這樣）。
 *
 * 只看檔案在不在，不用建置，幾毫秒跑完。內容翻了沒由 page-i18n.mjs check 管。
 *
 *   node scripts/tools/check-page-routes-i18n.mjs
 *
 * 真的只該有中文的頁面，寫進下面的 ZH_ONLY 並附理由；理由不成立的項目（那一頁已經有
 * 其他語言，或檔案不見了）也會被擋，名單才不會越養越長。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES } from '../../src/config/languages.mjs';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const PAGES = path.join(ROOT, 'src/pages');
// 分階段開放中的語言：只開部分頁面（泰文清單在 src/config/thai-pages.ts），
// 2026-12-28 放行 Beta。頁面補齊後把它從這裡拿掉。
const PARTIAL = new Set(['th']);
const LANGS = LANGUAGES.filter(
  (l) => l.enabled && l.code !== 'zh-TW' && !PARTIAL.has(l.code),
).map((l) => l.code);

/** 前綴（以 / 結尾）或整個檔名 → 為什麼只有中文。 */
const ZH_ONLY = {
  '404.astro': '主機只認根目錄的 404.html；頁面在瀏覽器裡依網址換語言',
  'feedback-uxtest.astro': '測試用頁面，不對外',
  'impact/': '年度影響力報告只出中英版，包含歷年報告與分享卡頁',
  'civil-defense.astro':
    '民防頁目前只出中英版（選單與資源頁入口也只給中英讀者）；開其他語言時拿掉本條',
  'resilience.astro':
    '國防韌性專題的十五篇目前只有中英完整版，總頁只出中英（選單入口也只給中英讀者）；各篇有其他語言譯文後再開',
  'corrections.astro':
    '公開更正紀錄目前只有中文資料（src/data/corrections.json），其他語言連結退回中文頁；開其他語言時拿掉本條',
  'embed/card.astro': '嵌入卡外框，內容依嵌入參數的語言載入',
  'embed/stat.astro': '嵌入卡外框，網址參數決定中文或英文',
  'embed/term.astro': '台灣用語卡，內容就是華語用語',
  'terminology/': '用語頁：台灣華語用語本身，總覽頁另有各語言版',
  'lifetree/[slug].astro': '人物分支樹的內文是中文文章的延伸，總覽頁有各語言版',
  'semiont/anatomy.astro': '認知層原始文件，每日變動，其他語言轉到中文版',
  'semiont/consciousness.astro': '同上',
  'semiont/diary/': '同上（日記原文）',
  'semiont/dna.astro': '同上',
  'semiont/heartbeat.astro': '同上',
  'semiont/longings.astro': '同上',
  'semiont/manifesto.astro': '同上',
  'semiont/unknowns.astro': '同上',
  'semiont/newsroom.astro': '內部編輯台，資料每天換，只有中文',
  'semiont/newsroom/': '同上',
  'semiont/weekly/': '週報原文，只有中文',
};

const walk = (dir, rel = '') =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory()
        ? walk(path.join(dir, e.name), `${rel}${e.name}/`)
        : e.name.endsWith('.astro')
          ? [`${rel}${e.name}`]
          : [],
    );

const files = walk(PAGES);
/** foo.astro 與 foo/index.astro 是同一頁。 */
const route = (f) =>
  f.replace(/(^|\/)index\.astro$/, '$1').replace(/\.astro$/, '/');
const have = Object.fromEntries(
  LANGS.map((l) => [
    l,
    new Set(
      files
        .filter((f) => f.startsWith(`${l}/`))
        .map((f) => route(f.slice(l.length + 1))),
    ),
  ]),
);
const zh = files.filter((f) => {
  const top = f.split('/')[0];
  return !LANGS.includes(top) && !PARTIAL.has(top);
});

const used = new Set();
const exempt = (f) => {
  const k = Object.keys(ZH_ONLY).find((x) =>
    x.endsWith('/') ? f.startsWith(x) : f === x,
  );
  if (k) used.add(k);
  return k;
};

let errors = 0;
let checked = 0;
for (const f of zh) {
  const missing = LANGS.filter((l) => !have[l].has(route(f)));
  if (exempt(f)) {
    if (!missing.length && !f.startsWith('terminology/')) {
      errors++;
      console.log(`❌ ${f} 十二語都有了，請從 ZH_ONLY 名單拿掉`);
    }
    continue;
  }
  checked++;
  if (missing.length) {
    errors++;
    console.log(`❌ ${f} 缺 ${missing.join('、')}`);
  }
}
for (const k of Object.keys(ZH_ONLY))
  if (!used.has(k)) {
    errors++;
    console.log(`❌ ZH_ONLY 名單裡的 ${k} 已經沒有對應的頁面，請拿掉`);
  }

if (errors) {
  console.log(
    `\n補法：把 src/pages/en/ 的同名檔複製到 src/pages/{lang}/（薄殼，只引入同一個模板）。
模板還只有中文時，用 src/components/LocalizeSlot.astro 包起來，再補譯文：
scripts/tools/page-i18n.mjs（用法見檔頭）。`,
  );
  process.exit(1);
}
console.log(`✅ ${checked} 個頁面都有 ${LANGS.length} 語的同一頁`);
