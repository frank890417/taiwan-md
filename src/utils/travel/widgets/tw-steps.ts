/**
 * tw-steps — 步驟流程。body：
 *   step | 事實 id
 *   side | 事實 id | 旁邊小標
 * 所有步驟合成一個外框面板：每步一列（大號 Mono 編號在 inline-start、句子在右），列間 1 px 細線。
 * 每步只印事實的整句 claim，第一組數字放大。side 是不在流程上的旁支（例：店內現場退稅），
 * 併成面板最後一列，淡底、保留小標。
 * 容器夠寬（steps.css，≥720px）時步驟橫排成一列、編號在上；旁支仍是最後一整列。<ol> 帶 --tv-steps-n（步驟數）給欄數用。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows, emphasizeNumber } from '../widget-utils';

const widget: TravelWidget = {
  kind: 'tw-steps',
  render(body, ctx) {
    const steps: string[] = [];
    const sides: string[] = [];
    let n = 0;
    for (const [kind, id, label] of rows(body)) {
      const f = ctx.byId[id];
      if (!ctx.isRenderable(f)) continue;
      ctx.use(id);
      const claim = ctx.pick(f.claim);
      const src = ctx.pick(f.sourceName);
      const ref = `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup>`;
      const stale = `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span>`;
      if (kind === 'step') {
        n += 1;
        steps.push(
          `<li class="tv-step" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
            `<span class="tv-step-n" aria-hidden="true">${n}</span>` +
            `<span class="tv-step-body"><span class="tv-step-text">${emphasizeNumber(claim)}${ref}</span>` +
            `${stale}</span></li>`,
        );
      } else if (kind === 'side') {
        sides.push(
          `<li class="tv-step tv-step-side" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
            `<span class="tv-step-side-h">${esc(label ?? '')}</span>` +
            `<span class="tv-step-side-text">${emphasizeNumber(claim)}${ref}</span>` +
            `${stale}</li>`,
        );
      }
    }
    if (!steps.length) return '';
    return `<div class="tv-flow"><ol class="tv-steps" style="--tv-steps-n:${steps.length}">${steps.join('')}${sides.join('')}</ol></div>`;
  },
};
export default widget;
