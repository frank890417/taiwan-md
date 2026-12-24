/**
 * tw-prices — 並排價格卡。每列：
 *   圖示名 | 事實 id | 卡片標題
 * 只印整句 claim，句子裡的每個 NT$ 金額用 Mono 加粗；short 是同一個票價再講一次，不印（2026-12-22）。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

const widget: TravelWidget = {
  kind: 'tw-prices',
  render(body, ctx) {
    const items: string[] = [];
    for (const [icon, id, title] of rows(body)) {
      const f = ctx.byId[id];
      if (!ctx.isRenderable(f)) continue;
      ctx.use(id);
      const claim = ctx.pick(f.claim);
      const src = ctx.pick(f.sourceName);
      items.push(
        `<li class="tv-price" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
          `<span class="tv-price-title"><span class="tv-answer-ic">${ctx.icon(icon)}</span>${esc(title ?? '')}</span>` +
          `<span class="tv-price-text">${esc(claim).replace(/NT\$[\d,]*\d/g, (n) => `<span class="tv-num">${n}</span>`)}</span>` +
          `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup>` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span></li>`,
      );
    }
    return items.length ? `<ul class="tv-prices">${items.join('')}</ul>` : '';
  },
};
export default widget;
