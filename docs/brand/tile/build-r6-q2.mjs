// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別 R6：島怎麼切（12/04）
// 第一輪 11:57 他：「中間那片有但是中間那片配色沒有很好看 還有中間台灣切花磚的位置怪怪的 看起來不像花磚切割」
//   → 四種填法並排（1 兩色、2 鱗瓣、3 葉脈、4 冰裂）
// 第二輪 12:05「4>3>2 有好點，但是你可以想更多種」→ 12:13「要研究花磚的手法啦」→ 12:18「我想要是 台灣與日本時期的花磚 不要西洋的」
//   → 只留對得上台灣或日治時期實物磚的切法（5–9），每片旁邊擺那片實物磚
// 每一片只換島的切法，其他固定：釉組＝淺色預設的青釉、角花＝玫瑰、有葉、凸線。配色是下一輪，這頁不動。
// 唯一例外是 5「冰裂一色」：格子跟 4 一樣，只把三個撞色換成同一個色系的三階，用來分開「格子」和「撞色」兩個問題。
// 每片下面放 64、32 px（同一個 SVG 縮小，不另畫），因為這條線是從小 logo 開始的。
// 用法：node docs/brand/tile/build-r6-q2.mjs  →  docs/brand/tile/r6/q2-cuts.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { logoTile, DEFS_PAGE, CUTS, PAL } from './build-r6.mjs';
import * as C2 from './lib/tile-cuts2.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = { pal: 'qing', corner: 'rose', leaves: true };

// 第二輪的切法掛進 CUTS（不進 FILLS：可變主視覺、牆都不受影響）
Object.assign(CUTS, {
  對角: C2.cutDiagX(),
  同心菱: C2.cutConcDiamonds(),
  菱格: C2.cutDiamonds(),
  同心環: C2.cutRings(),
});

// 5 冰裂一色：同一組青釉，只換島裡的格子色。三階都從青釉的葉色（#84cfbc）往釉白混出來，不加新色
const mix = (a, b, t) => {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return (
    '#' +
    x
      .map((v, i) =>
        Math.round(v + (y[i] - v) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
const Q = PAL.qing;
const MONO = [mix(Q.leaf, Q.line, 0.78), mix(Q.leaf, Q.line, 0.42), Q.leaf];
const QING_MONO = { ...Q, cells: [MONO[0], MONO[1], MONO[2], MONO[0]] };

const ROUND1 = [
  {
    n: 1,
    fill: '兩色',
    name: '兩色',
    note: '現在兩套預設用的。外圈一色、裡面一塊照中央山脈（900 公尺以上）的形狀，線沿著山走，不橫切過島。',
  },
  {
    n: 2,
    fill: '鱗',
    name: '鱗瓣',
    note: '你手繪的第一種。沿島的中線一排一排往下疊的拱，線從島的一邊切到另一邊。',
  },
  {
    n: 3,
    fill: '脈',
    name: '葉脈',
    note: '你手繪的第二種。一條彎的中脈順著島走，側脈左右交錯切到島邊。',
  },
  {
    n: 4,
    fill: '裂',
    name: '冰裂',
    note: '你手繪的第三種。像釉面開片，島裡隨機分成大小不一的格子。',
  },
];
const REF = '../references/tw/';
const TWO_A = [
  {
    ...ROUND1[3],
    name: '冰裂（你排第一，放著對照）',
    note: '這種切法我沒找到對得上的台灣或日治時期實物磚。',
  },
  {
    n: 5,
    fill: '裂',
    pal: QING_MONO,
    name: '冰裂一色',
    note: '格子跟 4 一模一樣，只把釉白、奶油黃、粉三個撞色換成同一個青綠的三階（從葉子的顏色往釉白調）。',
  },
];
const TWO_B = [
  {
    n: 6,
    fill: '對角',
    name: '對角',
    note: '磚的兩條對角線把島切成四塊，南北兩端一色、中段一色。',
    ref: 'chiayi-diag-x',
    real: '兩條對角線把整片磚切成四個三角，深綠和釉白交錯。',
  },
  {
    n: 7,
    fill: '同心菱',
    name: '同心菱',
    note: '以磚心為中心一圈一圈的菱形，島像是從一片同心菱的磚上切下來的。',
    ref: 'chiayi-conc-diamond',
    real: '土耳其藍底上一層一層的菱形框，中心一朵小花。',
  },
  {
    n: 8,
    fill: '菱格',
    name: '菱格',
    note: '45 度的格子，菱形一格一格，三色輪流。',
    ref: 'chiayi-lattice',
    real: '綠色的帶 45 度交叉成格子，中間一個菱形窗。',
  },
  {
    n: 9,
    fill: '同心環',
    name: '同心環',
    note: '以磚心為圓心一圈一圈的環，中心釉白。',
    ref: 'chiayi-rings',
    real: '同心的圓環加八角，中心一朵小花。',
  },
];

const tile = (c) => logoTile({ ...BASE, pal: c.pal || BASE.pal, fill: c.fill });
const fig = (c) =>
  `<figure id="cut-${c.n}${c.pal ? 'm' : ''}">${tile(c)}<div class="small"><span class="s64">${tile(c)}</span><span class="s32">${tile(c)}</span><i>64・32</i></div><figcaption><b><em>${c.n}</em>${c.name}</b>${c.note}</figcaption>${
    c.ref
      ? `<div class="real"><img src="${REF}${c.ref}.webp" alt="嘉義台灣花磚博物館的實物磚：${c.real}" width="96" height="96"><p><b>實物</b>${c.real}</p></div>`
      : ''
  }</figure>`;

const html = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taiwan.md 花磚識別 R6：島怎麼切（12/04）</title>
<link rel="icon" href="favicon.svg">
<style>
body{margin:0;background:#f4f1ea;color:#1d2a2c;font:16px/1.7 -apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1240px;margin:0 auto;padding:48px 32px 80px}
h1{font-size:26px;margin:0 0 8px}
h2{font-size:22px;margin:56px 0 6px;padding-top:28px;border-top:1px solid #d9d3c6}
h3{font-size:17px;margin:36px 0 2px}
.one{max-width:820px;margin:0 0 6px;color:#3b4a4c}
ul.found{max-width:860px;margin:8px 0 6px;padding-left:1.2em;color:#3b4a4c}
ul.found li{margin:2px 0}
.rank{display:inline-block;margin-top:10px;padding:6px 12px;background:#fff;border-radius:6px;font-size:15px}
.ref{display:flex;gap:24px;align-items:center;margin:28px 0 36px}
.ref img{width:300px;background:#fff;border-radius:6px}
.ref p{margin:0;max-width:520px;color:#3b4a4c}
.row{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;margin-top:16px}
figure{margin:0}
svg.tile,.tile{display:block;width:100%;height:auto}.tile{border-radius:3%;box-shadow:0 1px 0 rgba(0,0,0,.1),0 12px 28px -18px rgba(10,30,34,.45)}
.small{display:flex;align-items:flex-end;gap:12px;margin-top:12px}
.small span{display:block}.small .s64{width:64px}.small .s32{width:32px}
.small .tile{box-shadow:none}
.small i{font-style:normal;font-size:12px;color:#6b7678}
figcaption{margin-top:12px;font-size:14px;color:#3b4a4c}
figcaption b{display:block;font-size:16px;color:#1d2a2c;margin-bottom:2px}
figcaption em{font-style:normal;display:inline-block;min-width:1.6em;color:#005a4b}
.real{display:flex;gap:12px;align-items:flex-start;margin-top:12px;padding-top:12px;border-top:1px dashed #d9d3c6}
.real img{width:96px;height:96px;border-radius:2px;flex:none}
.real p{margin:0;font-size:13px;line-height:1.6;color:#3b4a4c}
.real p b{display:block;font-size:13px;color:#1d2a2c}
.held{max-width:820px;margin:24px 0 0;font-size:14px;color:#6b7678}
.meta{margin-top:48px;font-size:13px;color:#6b7678}
.meta a{color:inherit}
</style></head><body>
<svg width="0" height="0" style="position:absolute">${DEFS_PAGE}</svg>
<main>
<h1>島怎麼切</h1>
<p class="one">你在 12/04 說中間那片「台灣切花磚的位置怪怪的，看起來不像花磚切割」。中間那片是「兩色」的填法，兩套預設也是。這一頁每片只換島的切法，其他都固定：釉組用淺色預設的青釉，角花是玫瑰，有葉。配色下一輪重配，這頁沒動。每片下面是同一個圖縮成 64、32 px。</p>
<div class="ref"><img src="../references/04-cheyu-sketch-island-cuts.webp" alt="哲宇 11/10 手繪的三種島的切法"><p>你 11/10 畫的三種切法（左起鱗瓣、葉脈、冰裂），那時說「台灣本島的花磚切法不一定要照高度，也可以用類似這樣 變成彩色的交錯」。</p></div>

<h2>第一輪：四種（12/04 11:57）</h2>
<div class="row" id="cuts">
${ROUND1.map(fig).join('\n')}
</div>
<p class="rank">你 12:05 的排序：「4&gt;3&gt;2 有好點，但是你可以想更多種」，1 兩色最後。</p>

<h2>第二輪：照台灣與日本時期花磚的做法切（12/04）</h2>
<p class="one">你說「要研究花磚的手法啦」，範圍只要台灣與日本時期的。查到、看到的：</p>
<ul class="found">
<li>那時候的花磚有兩種做法。一種是模具壓出起伏，釉在凹處積得深、凸處薄，同一塊顏色自己有深淺，不用線隔。另一種是用凸起的線畫出輪廓、把不同的釉隔開，每一格平塗一色。淡陶（台灣有找到實物的日本磚廠之一）的工廠遺址採集到的磚裡，用凸線的兩件都是幾何紋。（深井明比古 2025，立命館）</li>
<li>嘉義台灣花磚博物館牆上的幾何磚，線都照磚自己的對稱畫，以磚心為中心：對角線、一圈一圈的菱形和圓、45 度的格子。</li>
<li>花（牡丹、玫瑰）是照花瓣和葉子自己的形狀分色。我沒看到用格子把主花切開的磚。</li>
</ul>
<p class="one">我們的島有凸線、每格平塗，屬於第二種做法。所以這一輪的線改成照磚的對稱畫，每一種旁邊擺一片對得上的實物磚。</p>

<h3>先拆開一件事：是格子的問題，還是撞色的問題</h3>
<div class="row" id="cuts2a">
${TWO_A.map(fig).join('\n')}
</div>

<h3>從實物磚來的四種</h3>
<p class="one">線都以磚心為中心，島像是從一片完整的幾何花磚上切下來的。格子色跟 4 一樣是釉白、奶油黃、粉。</p>
<div class="row" id="cuts2b">
${TWO_B.map(fig).join('\n')}
</div>
<p class="held">另外六種是我研究前自己想的（大冰裂、一節一節、八瓣的米字、十字切過磚面、人字、從玉山放射），找不到對得上的台灣或日本時期實物磚，這一輪沒放。</p>

<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 島的切法 · 2026-12-04 · 產生器 docs/brand/tile/build-r6-q2.mjs；1–4 的圖樣來自 build-r6.mjs 的 logoTile，跟牆上、可變主視覺同一份；6–9 的切法在 lib/tile-cuts2.mjs，還沒進可變主視覺。<br>實物磚照片：<a href="https://commons.wikimedia.org/wiki/File:Interior_of_the_Museum_of_Old_Taiwan_Tiles-02.2024-10-14.jpg">Interior of the Museum of Old Taiwan Tiles-02</a>（嘉義台灣花磚博物館，攝影：阿道，<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>），裁切放大，沒有調色。</p>
</main></body></html>
`;
fs.writeFileSync(path.join(HERE, 'r6/q2-cuts.html'), html);
console.log(
  `ok q2-cuts.html ${(html.length / 1024).toFixed(0)} KB · 冰裂一色`,
  MONO,
);
