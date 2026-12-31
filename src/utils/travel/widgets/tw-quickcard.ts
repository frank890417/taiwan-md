/**
 * tw-quickcard — 可列印的速查卡。每列：
 *   標籤 | 事實 id
 * 連續同標籤的列合併成一格（例：緊急電話列出 110、119、112、165）。內容一律是事實短句。
 * 「列印／存成 PDF」按鈕呼叫 window.print()；@media print 時整頁只印這張卡（樣式在 styles/travel/quickcard.css）。
 * 沒有 JS 時按鈕不顯示，卡片照樣完整。
 */
import { txTree } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

const S = {
  zh: { title: '速查卡', print: '列印／存成 PDF', date: '事實核對日' },
  en: {
    title: 'Quick card',
    print: 'Print / save as PDF',
    date: 'Facts verified',
  },
};

/** 已渲染的行內 HTML：只在文字節點裡把數字包成 .tv-num（標籤與 &...; 實體原樣放過）。 */
function monoNumbers(html: string): string {
  return html
    .split(/(<[^>]*>|&#?[a-zA-Z0-9]+;)/)
    .map((part, i) =>
      i % 2 === 1
        ? part
        : part.replace(
            /\d[\d,.:：\-–~／/]*\d|\d/g,
            (m) => `<span class="tv-num">${m}</span>`,
          ),
    )
    .join('');
}

const widget: TravelWidget = {
  kind: 'tw-quickcard',
  render(body, ctx) {
    const s = ctx.zh ? S.zh : txTree(S.en, ctx.lang, S.zh);
    const groups: Array<{ label: string; ids: string[] }> = [];
    for (const [label, id] of rows(body)) {
      if (!label || !id || !ctx.isRenderable(ctx.byId[id])) continue;
      const last = groups[groups.length - 1];
      if (last && last.label === label) last.ids.push(id);
      else groups.push({ label, ids: [id] });
    }
    if (!groups.length) return '';
    let oldest = '';
    const dl = groups
      .map((g) => {
        for (const id of g.ids) {
          const v = ctx.byId[id].verifiedAt ?? '';
          if (v && (!oldest || v < oldest)) oldest = v;
        }
        return (
          `<div class="tv-quick-row"><dt>${esc(g.label)}</dt>` +
          `<dd>${g.ids.map((id) => `<span class="tv-quick-item">${monoNumbers(ctx.inline(id, 'fact'))}</span>`).join('')}</dd></div>`
        );
      })
      .join('');
    return (
      `<section class="tv-quick"><header class="tv-quick-head"><h3 class="tv-quick-title">${esc(s.title)}</h3>` +
      `<button type="button" class="tv-print" hidden>${esc(s.print)}</button></header>` +
      `<dl class="tv-quick-list">${dl}</dl>` +
      `<p class="tv-quick-foot">taiwan.md/travel/ · ${esc(s.date)} ${esc(oldest)}</p></section>`
    );
  },
  clientScript: `(function(){var b=document.querySelectorAll('.tv-print');for(var i=0;i<b.length;i++){b[i].hidden=false;b[i].addEventListener('click',function(){window.print();});}})();`,
};
export default widget;
