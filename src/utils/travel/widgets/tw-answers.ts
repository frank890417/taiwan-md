/**
 * tw-answers — 一列一張大字答案卡。
 *   圖示名 | 事實 id | 小標
 * 圖示名寫 - 表示不放圖示；同一組裡重複出現的圖示只留第一次（同一圖示不當兩種東西）。
 * 大字＝事實 short（沒有 short 用 claim）；小標是人寫的 2–6 字標籤。不可渲染的 id 整列略過。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

/** 先在原字串上切段，數字段與非數字段各自跳脫，再把數字段包成 .tv-num（等寬字、不斷行）。 */
const NUM_RE = /\d[\d,.:：\-–~／/]*\d|\d/g;
function wrapNumbers(text: string): string {
  let out = '';
  let last = 0;
  for (const m of text.matchAll(NUM_RE)) {
    const i = m.index ?? 0;
    out +=
      esc(text.slice(last, i)) + `<span class="tv-num">${esc(m[0])}</span>`;
    last = i + m[0].length;
  }
  return out + esc(text.slice(last));
}

const widget: TravelWidget = {
  kind: 'tw-answers',
  render(body, ctx) {
    const items: string[] = [];
    const seen = new Set<string>();
    for (const [icon, id, label] of rows(body)) {
      const f = ctx.byId[id];
      if (!ctx.isRenderable(f)) continue;
      ctx.use(id);
      const text = ctx.pick(f.short) || ctx.pick(f.claim);
      const src = ctx.pick(f.sourceName);
      const showIc = !!icon && icon !== '-' && !seen.has(icon);
      if (showIc) seen.add(icon);
      items.push(
        `<li class="tv-answer" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
          `<span class="tv-answer-label">${showIc ? `<span class="tv-answer-ic">${ctx.icon(icon)}</span>` : ''}${esc(label ?? '')}</span>` +
          `<span class="tv-answer-big">${wrapNumbers(text)}` +
          `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup></span>` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span>` +
          `</li>`,
      );
    }
    return items.length ? `<ul class="tv-answers">${items.join('')}</ul>` : '';
  },
};
export default widget;
