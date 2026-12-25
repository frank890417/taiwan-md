/**
 * tw-power — 電壓大字卡＋兩孔、三孔插座示意（inline SVG）。body：一行事實 id。
 * 大字＝事實 short；整句放在下面。插座圖只是示意，孔位不是規格圖。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

const TWO =
  '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="14" fill="none" stroke="currentColor" stroke-width="3"/><rect x="19" y="22" width="5" height="16" rx="2" fill="currentColor"/><rect x="40" y="22" width="5" height="16" rx="2" fill="currentColor"/></svg>';
const THREE =
  '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="14" fill="none" stroke="currentColor" stroke-width="3"/><rect x="16" y="19" width="5" height="14" rx="2" fill="currentColor"/><rect x="43" y="19" width="5" height="14" rx="2" fill="currentColor"/><circle cx="32" cy="42" r="3.2" fill="currentColor"/></svg>';

const widget: TravelWidget = {
  kind: 'tw-power',
  render(body, ctx) {
    const id = rows(body)[0]?.[0];
    const f = id ? ctx.byId[id] : undefined;
    if (!ctx.isRenderable(f)) return '';
    ctx.use(id);
    const short = ctx.pick(f.short) || ctx.pick(f.claim);
    const src = ctx.pick(f.sourceName);
    const l2 = ctx.zh
      ? '二孔（示意）'
      : tx('Two-pin (illustration)', ctx.lang, '二孔（示意）');
    const l3 = ctx.zh
      ? '三孔（示意）'
      : tx('Three-pin (illustration)', ctx.lang, '三孔（示意）');
    return (
      `<figure class="tv-power" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
      `<div class="tv-power-main"><span class="tv-power-ic">${ctx.icon('plug')}</span>` +
      `<span class="tv-power-big">${esc(short)}` +
      `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup></span></div>` +
      `<div class="tv-sockets"><span class="tv-socket">${TWO}<b>${l2}</b></span><span class="tv-socket">${THREE}<b>${l3}</b></span></div>` +
      `<figcaption class="tv-power-sub">${esc(ctx.pick(f.claim))}</figcaption>` +
      `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span></figure>`
    );
  },
};
export default widget;
