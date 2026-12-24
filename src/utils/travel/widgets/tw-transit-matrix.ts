/**
 * tw-transit-matrix — 「哪張卡、哪種付法能搭什麼」對照表。每列：
 *   系統名 | 信用卡感應格 | 儲值卡格 | 其他格
 * 格子三種寫法：
 *   事實 id            → ✓ 加事實短句（沒有短句退整句）加出處小圖示
 *   事實 id~短標       → 該事實沒有 short 時，用人寫的短標顯示（整句放在 title）
 *   link:https://…     → 「看官方頁」連到該系統官網
 * 沒給或事實不可渲染的格子一律是「看官方頁」連結（有 link）或空白橫線，不打勾也不打叉。
 * 語意 <table>；窄螢幕 CSS 把每列改成卡片堆疊（data-label 帶欄名）。
 */
import { txTree } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';

const S = {
  zh: {
    cap: '各系統能用的付法',
    sys: '系統',
    cols: ['信用卡感應', '儲值卡', '其他'],
    see: '看官方頁',
  },
  en: {
    cap: 'What each system accepts',
    sys: 'System',
    cols: ['Contactless credit card', 'Stored-value card', 'Other'],
    see: 'See official page',
  },
};

const widget: TravelWidget = {
  kind: 'tw-transit-matrix',
  render(body, ctx) {
    const s = ctx.zh ? S.zh : txTree(S.en, ctx.lang, S.zh);
    const trs: string[] = [];
    for (const r of rows(body)) {
      const [name, ...cells] = r;
      if (!name) continue;
      const tds = [0, 1, 2].map((i) => {
        const raw = cells[i] ?? '';
        const label = esc(s.cols[i]);
        let inner = '<span class="tv-mx-none" aria-hidden="true">–</span>';
        let cls = 'is-empty';
        if (raw.startsWith('link:')) {
          inner = `<a class="tv-mx-see" href="${esc(raw.slice(5))}" target="_blank" rel="noopener">${esc(s.see)}</a>`;
          cls = 'is-link';
        } else if (raw) {
          const [id, short] = raw.split('~');
          const f = ctx.byId[id];
          if (ctx.isRenderable(f)) {
            ctx.use(id);
            const text = ctx.pick(f.short) || short || ctx.pick(f.claim);
            const src = ctx.pick(f.sourceName);
            inner =
              `<span class="tv-mx-ok" aria-hidden="true">${ctx.icon('check')}</span>` +
              `<span class="tv-mx-txt" title="${esc(ctx.pick(f.claim))}">${esc(text)}` +
              `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup></span>`;
            cls = 'is-fact';
          }
        }
        return `<td class="tv-mx-cell ${cls}" data-label="${label}">${inner}</td>`;
      });
      trs.push(`<tr><th scope="row">${esc(name)}</th>${tds.join('')}</tr>`);
    }
    if (!trs.length) return '';
    const head = s.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
    return (
      `<div class="tv-mx-wrap"><table class="tv-mx"><caption>${esc(s.cap)}</caption>` +
      `<thead><tr><th scope="col">${esc(s.sys)}</th>${head}</tr></thead>` +
      `<tbody>${trs.join('')}</tbody></table></div>`
    );
  },
};
export default widget;
