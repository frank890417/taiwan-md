/**
 * tw-tips — 在地人小抄。每列兩種寫法之一：
 *   標籤 | 事實 id
 *   標籤 | /站內文章路徑 | 連結文字
 * 標籤 ≤ 6 字。內容只能是事實（印完整一句 claim，帶出處小圖示）或站內文章連結，不接受自由文字。
 */
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

const widget: TravelWidget = {
  kind: 'tw-tips',
  render(body, ctx) {
    const items: string[] = [];
    for (const r of rows(body)) {
      const [label, target, linkText] = r;
      if (!label || !target) continue;
      if (target.startsWith('/')) {
        if (!linkText) continue;
        items.push(
          `<li class="tv-tip tv-tip-link"><b class="tv-tip-label">${esc(label)}</b>` +
            `<a class="tv-tip-body" href="${esc(target)}">${esc(linkText)}</a></li>`,
        );
        continue;
      }
      const f = ctx.byId[target];
      if (!ctx.isRenderable(f)) continue;
      items.push(
        `<li class="tv-tip"><b class="tv-tip-label">${esc(label)}</b>` +
          `<span class="tv-tip-body">${ctx.inline(target, 'claim')}</span></li>`,
      );
    }
    return items.length ? `<ul class="tv-tips">${items.join('')}</ul>` : '';
  },
};
export default widget;
