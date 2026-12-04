// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第二輪對照頁（2026-12-04）：上一版、這一版（向量）、這一版（烘好的）、實物磚，四欄並排。
// 哲宇 16:20：「類別花磚要更好看 你去參考花磚怎麼畫這些圖形再做／圖現在看起來像是三歲小孩不像是傳統藝術家」
// 用法：node docs/brand/tile/r7/build-craft.mjs → r7/craft.html（5297 埠可開）。烘好的那欄讀 public/brand/tile/render/。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFS_PAGE } from '../build-r6.mjs';
import { recolor, glaze } from '../lib/v3-palette.mjs';
import { MOTIFS, MOTIFS_V2 } from '../lib/motifs.mjs';
import {
  CATEGORY_NAMES,
  categoryTile,
  categoryWall,
} from '../lib/category-tiles.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const g = (svg) => recolor(svg, glaze);
const uri = (p, type) =>
  fs.existsSync(p)
    ? `data:${type};base64,` + fs.readFileSync(p).toString('base64')
    : '';
const baked = (s) =>
  uri(path.join(ROOT, `public/brand/tile/render/cat-${s}.webp`), 'image/webp');
const ref = (f) => uri(path.join(HERE, '../references/tw', f), 'image/webp');

const ROWS = [
  {
    s: 'food',
    ref: 'chiayi-fruit-pineapple.webp',
    note: '實物：鳳梨、桃、香蕉疊在一起，桃從胭脂暈到淡綠，鳳梨每格一筆亮釉',
  },
  {
    s: 'nature',
    ref: 'chiayi-peony.webp',
    note: '實物：花瓣從邊緣的白暈進粉紅，葉子有鋸齒、一半深一半淺',
  },
  {
    s: 'music',
    ref: 'chiayi-fruit-basket.webp',
    note: '實物：器物（籃子）有編織紋，緞帶打結、尾巴飄出去，旁邊配一朵花',
  },
];

const row = ({ s, ref: r, note }) => `
<section class="row">
  <h2>${CATEGORY_NAMES[s]}<span>上一版：${MOTIFS_V2[s].name}　→　這一版：${MOTIFS[s].name}</span></h2>
  <div class="cols">
    <figure><div class="t">${g(categoryTile(s, 'page', { motifs: MOTIFS_V2 }))}</div><figcaption>上一版（向量）</figcaption></figure>
    <figure><div class="t">${g(categoryTile(s))}</div><figcaption>這一版（向量）</figcaption></figure>
    <figure>${baked(s) ? `<img src="${baked(s)}" alt="">` : '<div class="t empty">還沒烘</div>'}<figcaption>這一版（烘好的釉面）</figcaption></figure>
    <figure><img src="${ref(r)}" alt=""><figcaption>${note}</figcaption></figure>
  </div>
</section>`;

const small = ROWS.map(
  ({ s }) => `<div class="t96">${g(categoryTile(s))}</div>`,
).join('');
const wall = g(categoryWall([['food', 'nature', 'music']]));

const html = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>主題磚第二輪：照實物花磚的畫法重畫</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f6f3ec;color:#1d2b2a;font:15px/1.6 -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1320px;margin:0 auto;padding:40px 32px 80px}
h1{font-size:26px;margin:0 0 6px}
h2{font-size:20px;margin:40px 0 10px}h2 span{font-size:13px;font-weight:400;color:#7a8684;margin-left:14px}
.lede{color:#4a5a58;max-width:62em;margin:0}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-items:start}
figure{margin:0}.t svg,figure img{display:block;width:100%;height:auto;aspect-ratio:1}
figure img{border-radius:2px}
.empty{aspect-ratio:1;display:grid;place-items:center;background:#e9e3d6;color:#7a8684}
figcaption{margin-top:6px;font-size:13px;color:#4a5a58}
.sm{display:flex;gap:18px;padding:22px;border-radius:10px;margin-top:10px;background:#fff}
.t96{width:96px;height:96px}.t96 svg{display:block;width:96px;height:96px}
.w{max-width:640px}.w svg{display:block;width:100%;height:auto}
.meta{margin-top:48px;color:#7a8684;font-size:12px}
</style></head><body>${DEFS_PAGE}<main>
<h1>主題磚第二輪：照實物花磚的畫法重畫</h1>
<p class="lede">先做三片（美食、自然、音樂）。四角的花、四邊的花苞、釉色都沒動，只換磚心的畫法：形體疊在一起、形體裡有漸層、葉子一半深一半淺有鋸齒、凸線分輪廓與細部兩種粗細。每列最右邊是實物磚（日治時期台灣市場的花磚，照片出處見 references/tw/README.md）。</p>
${ROWS.map(row).join('')}
<h2>卡片上的大小（96 px）</h2><div class="sm">${small}</div>
<h2>三片拼在一起</h2><div class="w">${wall}</div>
<p class="meta">Taiwan.md 識別 v3 · 主題磚第二輪 · 2026-12-04 · 產生器 docs/brand/tile/r7/build-craft.mjs；筆劃 lib/ornament.mjs；母題 lib/motifs-craft.mjs</p>
</main></body></html>
`;
fs.writeFileSync(path.join(HERE, 'craft.html'), html);
console.log('寫好 r7/craft.html，' + (html.length / 1024).toFixed(0) + ' KB');
