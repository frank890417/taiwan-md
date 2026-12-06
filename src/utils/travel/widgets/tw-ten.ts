/**
 * tw-ten — 行前十件事。body 每行：
 *   標籤 | 事實 id | 錨點
 * 標籤是兩到四字的名詞（散文 md 裡寫，zh／en 各一份）；錨點是頁內段落 id（entry、getting-around…），可省略。
 *
 * 每列是原生 <details>（照 tw-checklist）：summary 放一片 48 px 小磚、編號（Mono，放在磚旁的紙上）、
 * 標籤與事實的 short（第一組數字放大）；展開才是完整 claim（帶出處 ↗）與「看細節」連到 #錨點。
 * 預設收合、不靠 JS，內容仍在 HTML 裡。不可渲染的事實整列不畫，編號照實際畫出的列連續編。
 * 小磚十片輪流用現成的分類磚（順序寫死在 TILES），只當裝飾（alt 空）。
 */
import { esc, type TravelWidget } from '../render-core';
import { emphasizeNumber } from '../widget-utils';

/** 十列輪流用的分類磚：相鄰兩列（含兩欄並排的同一列）底釉不同色。 */
const TILES = [
  'cat-people',
  'cat-history',
  'cat-technology',
  'cat-geography',
  'cat-art',
  'cat-economy',
  'cat-nature',
  'cat-society',
  'cat-music',
  'cat-lifestyle',
];
const TILE_DIR = '/brand/tile/render';
const ANCHOR_RE = /^[a-z0-9][a-z0-9-]*$/;

const widget: TravelWidget = {
  kind: 'tw-ten',
  render(body, ctx) {
    const items: string[] = [];
    for (const raw of body.split('\n')) {
      const line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      const [label, id, anchor] = line.split('|').map((x) => x.trim());
      if (!label || !id) continue;
      const f = ctx.byId[id];
      if (!ctx.isRenderable(f)) continue;
      ctx.use(id);
      const short = ctx.pick(f.short) || ctx.pick(f.claim);
      const n = items.length + 1;
      const tile = TILES[(n - 1) % TILES.length];
      const more =
        anchor && ANCHOR_RE.test(anchor)
          ? `<a class="tv-ten-more" href="#${esc(anchor)}">${ctx.zh ? '看細節' : 'Details'}<span class="tv-ten-more-ic" aria-hidden="true">${ctx.icon('arrow-down')}</span></a>`
          : '';
      items.push(
        `<li class="tv-ten-item"><details class="tv-ten-d" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
          `<summary class="tv-ten-sum">` +
          `<img class="tv-ten-tile" src="${TILE_DIR}/${tile}-256.webp" width="48" height="48" alt="" loading="lazy" decoding="async">` +
          `<span class="tv-ten-no">${String(n).padStart(2, '0')}</span>` +
          `<span class="tv-ten-txt"><span class="tv-ten-label">${esc(label)}</span>` +
          `<span class="tv-ten-short">${emphasizeNumber(short)}</span></span>` +
          `<span class="tv-ten-chev" aria-hidden="true">${ctx.icon('chevron-down')}</span>` +
          `</summary>` +
          `<div class="tv-ten-body"><p class="tv-ten-claim">${ctx.inline(id, 'claim')}` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : 'May have changed'}</span></p>` +
          more +
          `</div></details></li>`,
      );
    }
    if (!items.length) return '';
    const rows = Math.ceil(items.length / 2);
    return `<div class="tv-ten-wrap"><ol class="tv-ten" role="list" style="--tv-ten-rows:${rows}">${items.join('')}</ol></div>`;
  },
};
export default widget;
