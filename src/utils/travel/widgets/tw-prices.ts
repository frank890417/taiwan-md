/**
 * tw-prices — 並排價格卡。每列：
 *   圖示名 | 事實 id | 卡片標題
 * 大字＝事實 short（沒有 short 用整句）；整句放在大字下面當細節。
 */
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
      const short = ctx.pick(f.short);
      const claim = ctx.pick(f.claim);
      const src = ctx.pick(f.sourceName);
      items.push(
        `<li class="tv-price" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
          `<span class="tv-price-title"><span class="tv-answer-ic">${ctx.icon(icon)}</span>${esc(title ?? '')}</span>` +
          `<span class="tv-price-big">${esc(short || claim)}</span>` +
          (short ? `<span class="tv-price-sub">${esc(claim)}</span>` : '') +
          `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup>` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : 'May have changed'}</span></li>`,
      );
    }
    return items.length ? `<ul class="tv-prices">${items.join('')}</ul>` : '';
  },
};
export default widget;
