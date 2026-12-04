// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚向量總覽（2026-12-04）：13 片大圖、卡片實際尺寸、拼成一面小牆驗角花、旁邊放牆的近拍對照。
// 哲宇 15:57：「先把首頁的十三大主題，每個主題各燒一塊方形的花磚給他們。」
// 用法：node docs/brand/tile/r7/build-categories.mjs → docs/brand/tile/r7/categories.html（5297 埠可開）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFS_PAGE } from '../build-r6.mjs';
import { recolor, glaze } from '../lib/v3-palette.mjs';
import { MOTIFS } from '../lib/motifs.mjs';
import {
  CATEGORY_ORDER,
  CATEGORY_NAMES,
  CATEGORY_GLAZE,
  categoryTile,
  categoryWall,
} from '../lib/category-tiles.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const GLAZE_NAME = {
  xiangsi: '相思',
  zhuan: '紅磚',
  lanque: '藍鵲',
  butter: '奶油黃',
  jiu: '九重葛',
  kulian: '苦楝',
};
const g = (svg) => recolor(svg, glaze);
const closeUri =
  'data:image/webp;base64,' +
  fs
    .readFileSync(path.join(ROOT, 'public/brand/tile/render/wall-close.webp'))
    .toString('base64');

const big = CATEGORY_ORDER.map(
  (s) =>
    `<figure><div class="t">${g(categoryTile(s))}</div><figcaption><b>${CATEGORY_NAMES[s]}</b> ${MOTIFS[s].name}<span>${GLAZE_NAME[CATEGORY_GLAZE[s]]}釉</span></figcaption></figure>`,
).join('');
const small = (bg) =>
  `<div class="sm" style="background:${bg}">${CATEGORY_ORDER.map((s) => `<div class="t96">${g(categoryTile(s))}</div>`).join('')}</div>`;
const GRID = [
  ['history', 'geography', 'culture', 'food', 'art'],
  ['music', 'technology', 'nature', 'people', 'society'],
  ['economy', 'lifestyle', 'politics', null, null],
];
const wall = g(categoryWall(GRID));

const html = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>主題磚：13 片向量總覽</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f6f3ec;color:#1d2b2a;font:15px/1.6 -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1320px;margin:0 auto;padding:40px 32px 80px}
h1{font-size:26px;margin:0 0 6px}h2{font-size:18px;margin:48px 0 10px}
.lede{color:#4a5a58;max-width:62em;margin:0}
.big{display:grid;grid-template-columns:repeat(5,1fr);gap:22px}
figure{margin:0}.t svg{display:block;width:100%;height:auto}
figcaption{margin-top:6px;font-size:14px}figcaption span{float:right;color:#7a8684;font-size:12px}
.sm{display:flex;flex-wrap:wrap;gap:18px;padding:22px;border-radius:10px;margin-top:10px}
.t96{width:96px;height:96px}.t96 svg{display:block;width:96px;height:96px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}
.pair img,.pair .w svg{display:block;width:100%;height:auto;border-radius:6px}
.meta{margin-top:48px;color:#7a8684;font-size:12px}
</style></head><body>${DEFS_PAGE}<main>
<h1>主題磚：13 片向量總覽</h1>
<p class="lede">向量預覽（還沒上 three.js 釉面）。磚心放那一類的母題，四角都是圓瓣角花，釉暫定照報告的六個釉族草案。下面依序是：大圖、卡片上的實際大小（96 px）、拼成一面小牆、牆的近拍對照。</p>
<h2>大圖</h2><div class="big">${big}</div>
<h2>卡片實際大小 96 px（淺、深）</h2>${small('#ffffff')}${small('#14201f')}
<h2>拼成一面：四角的花拼成整朵</h2>
<div class="pair"><div class="w">${wall}</div><figure><img src="${closeUri}" alt=""><figcaption>對照：20×8 牆的近拍（渲染）</figcaption></figure></div>
<p class="meta">Taiwan.md 識別 v3 · 主題磚試作 · 2026-12-04 · 產生器 docs/brand/tile/r7/build-categories.mjs；母題 lib/motifs.mjs；規則 lib/category-tiles.mjs</p>
</main></body></html>
`;
fs.writeFileSync(path.join(HERE, 'categories.html'), html);
console.log(
  '寫好 r7/categories.html，' + (html.length / 1024).toFixed(0) + ' KB',
);
