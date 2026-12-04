// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別 R6：配色重配（12/04）
// 他 12:1x「然後這版配色我沒有很喜歡要再配過」「可以看下這系列的配色」（附兩張實物照，台灣花磚博物館的框裱牆）
// 12:18「我想要是 台灣與日本時期的花磚 不要西洋的」；12:35 島的切法選「4目前最適合」＝冰裂（三色）
// 這一頁只換顏色：冰裂、角花和葉的形狀、凸線都不動。
// 照片只拿來看顏色之間的關係（暖色偏光、木框反光，不取 HEX）；每個顏色都是既有 token 的深淺（tone＝同色相換明度、彩度）。
// 不改 build-r6.mjs 的 PALS／PAL：牆、three.js 貼圖都還讀那一份，這裡的釉組只在這頁。
// 用法：node docs/brand/tile/build-r6-q3.mjs  →  docs/brand/tile/r6/q3-glaze.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './lib/tile-core.mjs';
import { logoTile, DEFS_PAGE, PAL } from './build-r6.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const { tone, mix, CREAM, BUTTER, QING, LANQUE, KULIAN, JIUCHONG } = K;

// 照片看到的關係 → 從 token 調
const WARM = mix(CREAM, BUTTER, 0.14); // 釉白偏暖一點（釉白、奶油黃兩個既有色混）
const ROSE = {
  petal: tone(JIUCHONG, 0.64, 0.78), // 玫瑰：九重葛降一點彩度，胭脂粉，不是糖果粉
  petal2: tone(JIUCHONG, 0.44, 0.92), // 花心外圈：深一階
  core: BUTTER,
};
const BOTTLE = tone(QING, 0.38, 0.62); // 瓶綠：青釉往深、彩度收，像積釉的綠
const LEAF_MID = tone(QING, 0.62, 0.72); // 葉：中間調的綠
const LEAF_DARK = tone(QING, 0.47, 0.72); // 淺底上的葉：深綠

const set = (o) => ({
  island: [WARM, BUTTER],
  line: WARM,
  ...ROSE,
  ...o,
  cells: [WARM, BUTTER, ROSE.petal, WARM], // 島格：暖釉白、奶油黃、玫瑰（跟 4 冰裂同三色，只換色值）
});

const SETS = [
  {
    id: 'now',
    n: '0',
    name: '青釉（現在的，對照）',
    pal: PAL.qing,
    note: '你說不喜歡的那一版：底是亮的青綠，角花和島格是糖果粉，葉是薄荷綠。',
    from: [],
  },
  {
    id: 'a',
    n: 'A',
    name: '瓶綠，只換顏色',
    pal: set({ ground: BOTTLE, leaf: LEAF_MID }),
    note: '擺法完全不變，顏色換成照片裡的那一家：底深一點、彩度收一點；玫瑰改胭脂粉；釉白偏暖；葉改中間調的綠。',
    from: [
      ['底', BOTTLE, '青釉調深'],
      ['玫瑰', ROSE.petal, '九重葛'],
      ['葉', LEAF_MID, '青釉'],
      ['釉白', WARM, '釉白＋一點奶油黃'],
    ],
  },
  {
    id: 'b',
    n: 'B',
    name: '瓶綠，角花跟底同一家',
    pal: {
      ...set({ ground: BOTTLE, leaf: LEAF_MID }),
      petal: tone(QING, 0.55, 0.55),
      petal2: tone(QING, 0.46, 0.6),
    },
    note: '跟 A 同一組顏色，只把四角的花改成底的綠（淺一階、深一階）。照片裡很多磚是這樣：角落是底的延伸，粉紅只留在中間。',
    from: [
      ['角花', tone(QING, 0.55, 0.55), '青釉'],
      ['角花心', tone(QING, 0.46, 0.6), '青釉'],
    ],
  },
];
const SWAP = [
  {
    id: 'c',
    n: 'C',
    name: '鈷藍',
    pal: set({ ground: tone(LANQUE, 0.42, 0.85), leaf: tone(QING, 0.66, 0.5) }),
    note: '藍鵲調深當底，其他照 A。',
    from: [['底', tone(LANQUE, 0.42, 0.85), '藍鵲']],
  },
  {
    id: 'd',
    n: 'D',
    name: '土耳其藍',
    pal: set({ ground: tone(QING, 0.7, 0.9), leaf: LEAF_DARK }),
    note: '青釉提亮當底，葉改深綠，其他照 A。照片裡的土耳其藍更藍、更亮；青釉往上提只到這裡，要更像得多一個新色，這要你決定。',
    from: [
      ['底', tone(QING, 0.7, 0.9), '青釉提亮'],
      ['葉', LEAF_DARK, '青釉'],
    ],
  },
  {
    id: 'e',
    n: 'E',
    name: '淡紫',
    pal: set({ ground: tone(KULIAN, 0.74, 0.45), leaf: LEAF_DARK }),
    note: '苦楝提亮當底，葉改深綠，其他照 A。',
    from: [
      ['底', tone(KULIAN, 0.74, 0.45), '苦楝提亮'],
      ['葉', LEAF_DARK, '青釉'],
    ],
  },
];

const tile = (p) =>
  logoTile({ pal: p, corner: 'rose', fill: '裂', leaves: true });
const chips = (from) =>
  from.length
    ? `<ul class="chips">${from.map(([k, c, t]) => `<li><i style="background:${c}"></i><b>${k}</b> ${c}<span>${t}</span></li>`).join('')}</ul>`
    : '';
const fig = (s) =>
  `<figure id="glaze-${s.id}">${tile(s.pal)}<div class="small"><span class="s64">${tile(s.pal)}</span><span class="s32">${tile(s.pal)}</span><i>64・32</i></div><figcaption><b><em>${s.n}</em>${s.name}</b>${s.note}</figcaption>${chips(s.from)}</figure>`;

const html = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taiwan.md 花磚識別 R6：配色重配（12/04）</title>
<link rel="icon" href="favicon.svg">
<style>
body{margin:0;background:#f4f1ea;color:#1d2a2c;font:16px/1.7 -apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1240px;margin:0 auto;padding:48px 32px 80px}
h1{font-size:26px;margin:0 0 8px}
h2{font-size:22px;margin:56px 0 6px;padding-top:28px;border-top:1px solid #d9d3c6}
.one{max-width:820px;margin:0 0 6px;color:#3b4a4c}
ul.found{max-width:860px;margin:8px 0 6px;padding-left:1.2em;color:#3b4a4c}
ul.found li{margin:2px 0}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:36px;margin-top:20px}
figure{margin:0}
svg.tile,.tile{display:block;width:100%;height:auto}.tile{border-radius:3%;box-shadow:0 1px 0 rgba(0,0,0,.1),0 12px 28px -18px rgba(10,30,34,.45)}
.small{display:flex;align-items:flex-end;gap:12px;margin-top:12px}
.small span{display:block}.small .s64{width:64px}.small .s32{width:32px}
.small .tile{box-shadow:none}
.small i{font-style:normal;font-size:12px;color:#6b7678}
figcaption{margin-top:12px;font-size:14px;color:#3b4a4c}
figcaption b{display:block;font-size:16px;color:#1d2a2c;margin-bottom:2px}
figcaption em{font-style:normal;display:inline-block;min-width:1.6em;color:#005a4b}
ul.chips{list-style:none;margin:10px 0 0;padding:10px 0 0;border-top:1px dashed #d9d3c6;font-size:12.5px;color:#3b4a4c}
ul.chips li{display:flex;align-items:center;gap:8px;margin:3px 0;font-variant-numeric:tabular-nums}
ul.chips i{width:18px;height:18px;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);flex:none}
ul.chips b{min-width:3em;color:#1d2a2c}
ul.chips span{color:#6b7678}
.meta{margin-top:48px;font-size:13px;color:#6b7678}
</style></head><body>
<svg width="0" height="0" style="position:absolute">${DEFS_PAGE}</svg>
<main>
<h1>配色重配</h1>
<p class="one">你說「這版配色我沒有很喜歡要再配過」，給了兩張花磚展示牆的照片。島的切法照你 12:35 選的 4 冰裂。這一頁只換顏色：冰裂、角花和葉的形狀、凸線都沒動。</p>
<p class="one">照片有暖色偏光和木框反光，所以我只看顏色之間的關係，沒有從照片取色。看到的：</p>
<ul class="found">
<li>綠底是深的、彩度低的綠，有積釉的深淺，不是亮的青綠。</li>
<li>玫瑰是胭脂粉到深紅，不是糖果粉。</li>
<li>釉白偏暖。葉多半是中間調或深的綠。</li>
<li>很多磚的四角是底色的延伸（同一家的深淺），粉紅只在中間。</li>
<li>同一款圖樣會換底色：綠、鈷藍、土耳其藍、淡紫。</li>
</ul>
<p class="one">每個顏色都是既有 token 的深淺，色票下面寫了從哪一個調出來。</p>

<h2>綠底：先拆開「顏色」和「擺法」</h2>
<p class="one">A 只換顏色，B 再把四角的花改成底的綠。兩片的顏色一樣，差在粉紅擺在哪裡。</p>
<div class="row" id="green">
${SETS.map(fig).join('\n')}
</div>

<h2>同一個模子換釉</h2>
<p class="one">照片裡同一款磚會換底色。這三片都照 A 的配法，只換底（淺底那兩片葉子改深綠）。</p>
<div class="row" id="swap">
${SWAP.map(fig).join('\n')}
</div>

<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 配色重配 · 2026-12-04 · 產生器 docs/brand/tile/build-r6-q3.mjs；圖樣是 build-r6.mjs 的 logoTile（冰裂、玫瑰角花、有葉），釉組只在這一頁，還沒換進可變主視覺、牆和兩套預設。新調的顏色還沒跑 tokens-audit，定案前會跑。</p>
</main></body></html>
`;
fs.writeFileSync(path.join(HERE, 'r6/q3-glaze.html'), html);
console.log(
  'ok q3-glaze.html',
  [...SETS, ...SWAP]
    .map((s) => `${s.n}:${s.pal.ground}/${s.pal.petal}/${s.pal.leaf}`)
    .join(' '),
);
