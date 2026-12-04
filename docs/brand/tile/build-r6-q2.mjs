// 花磚識別 R6：島怎麼切，四種填法並排（12/04）
// 他 12/04 11:57：「中間那片有但是中間那片配色沒有很好看 還有中間台灣切花磚的位置怪怪的 看起來不像花磚切割」
// 這一頁只換島的填法，其他固定：釉組＝淺色預設的青釉、角花＝玫瑰、有葉。配色是下一題，這頁不動。
// 用法：node docs/brand/tile/build-r6-q2.mjs  →  docs/brand/tile/r6/q2-cuts.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { logoTile, DEFS_PAGE } from './build-r6.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = { pal: 'qing', corner: 'rose', leaves: true };
const CUTS = [
  {
    fill: '兩色',
    name: '兩色',
    note: '現在兩套預設用的。外圈一色、裡面一塊照中央山脈（900 公尺以上）的形狀，線沿著山走，不橫切過島。',
  },
  {
    fill: '鱗',
    name: '鱗瓣',
    note: '你手繪的第一種。沿島的中線一排一排往下疊的拱，線從島的一邊切到另一邊。',
  },
  {
    fill: '脈',
    name: '葉脈',
    note: '你手繪的第二種。一條彎的中脈順著島走，側脈左右交錯切到島邊。',
  },
  {
    fill: '裂',
    name: '冰裂',
    note: '你手繪的第三種。像釉面開片，島裡隨機分成大小不一的格子。',
  },
];

const figs = CUTS.map(
  (c) =>
    `<figure>${logoTile({ ...BASE, fill: c.fill })}<figcaption><b>${c.name}</b>${c.note}</figcaption></figure>`,
).join('\n');

const html = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taiwan.md 花磚識別 R6：島怎麼切（12/04）</title>
<link rel="icon" href="favicon.svg">
<style>
body{margin:0;background:#f4f1ea;color:#1d2a2c;font:16px/1.7 -apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1240px;margin:0 auto;padding:48px 32px 80px}
h1{font-size:26px;margin:0 0 8px}
.one{max-width:820px;margin:0 0 6px;color:#3b4a4c}
.ref{display:flex;gap:24px;align-items:center;margin:28px 0 36px}
.ref img{width:300px;background:#fff;border-radius:6px}
.ref p{margin:0;max-width:520px;color:#3b4a4c}
.row{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
figure{margin:0}
svg.tile,.tile{display:block;width:100%;height:auto}.tile{border-radius:3%;box-shadow:0 1px 0 rgba(0,0,0,.1),0 12px 28px -18px rgba(10,30,34,.45)}
figcaption{margin-top:14px;font-size:14px;color:#3b4a4c}
figcaption b{display:block;font-size:16px;color:#1d2a2c;margin-bottom:2px}
.meta{margin-top:48px;font-size:13px;color:#6b7678}
</style></head><body>
<svg width="0" height="0" style="position:absolute">${DEFS_PAGE}</svg>
<main>
<h1>島怎麼切：四種填法並排</h1>
<p class="one">你在 12/04 說中間那片「台灣切花磚的位置怪怪的，看起來不像花磚切割」。中間那片是「兩色」的填法，兩套預設也是。這一頁只換島的填法，其他都固定：釉組用淺色預設的青釉，角花是玫瑰，有葉。配色是另一題，這頁沒動。</p>
<div class="ref"><img src="../references/04-cheyu-sketch-island-cuts.webp" alt="哲宇 11/10 手繪的三種島的切法"><p>你 11/10 畫的三種切法（左起鱗瓣、葉脈、冰裂），那時說「台灣本島的花磚切法不一定要照高度，也可以用類似這樣 變成彩色的交錯」。</p></div>
<div class="row" id="cuts">
${figs}
</div>
<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 島的切法 · 2026-12-04 · 產生器 docs/brand/tile/build-r6-q2.mjs，圖樣來自 build-r6.mjs 的 logoTile，跟牆上、可變主視覺同一份。</p>
</main></body></html>
`;
fs.writeFileSync(path.join(HERE, 'r6/q2-cuts.html'), html);
console.log(`ok q2-cuts.html ${(html.length / 1024).toFixed(0)} KB`);
