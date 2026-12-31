/**
 * tw-dial — 撥號卡。每列：
 *   圖示名 | 事實 id | 號碼 | 短標籤（可省略）
 * 整張卡是 <a href="tel:號碼">：號碼特大，下面一行短標籤。短標籤只是導覽，內容必須照該事實 claim 已有的用途寫（2–8 字）。
 * 完整 claim 放在 title；沒寫短標籤的列退回顯示 claim 小字。
 * 號碼必須逐字出現在該事實目前語言的 claim 裡，不在就不渲染那張（避免寫錯號碼被當成事實）。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

const widget: TravelWidget = {
  kind: 'tw-dial',
  render(body, ctx) {
    const items: string[] = [];
    for (const [icon, id, num, label] of rows(body)) {
      const f = ctx.byId[id];
      if (!ctx.isRenderable(f) || !num) continue;
      const claim = ctx.pick(f.claim);
      if (!claim.includes(num)) continue;
      ctx.use(id);
      const tel = num.replace(/[^\d+]/g, '');
      const src = ctx.pick(f.sourceName);
      const aria = label
        ? `${ctx.zh ? '撥打' : tx('Call', ctx.lang, '撥打')} ${num}${ctx.zh ? '：' : ': '}${label}`
        : `${ctx.zh ? '撥打' : tx('Call', ctx.lang, '撥打')} ${num}`;
      const second = label
        ? `<span class="tv-dial-label">${esc(label)}</span>`
        : `<span class="tv-dial-txt">${esc(claim)}</span>`;
      items.push(
        `<li class="tv-dial${num.length > 6 ? ' tv-dial-long' : ''}" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
          `<a class="tv-dial-a" href="tel:${esc(tel)}" title="${esc(claim)}" aria-label="${esc(aria)}">` +
          `<span class="tv-dial-ic">${ctx.icon(icon)}</span>` +
          `<span class="tv-dial-num">${esc(num)}</span>${second}</a>` +
          `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup>` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span>` +
          `</li>`,
      );
    }
    return items.length ? `<ul class="tv-dials">${items.join('')}</ul>` : '';
  },
};
export default widget;
