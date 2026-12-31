/**
 * tw-checklist — 能掃讀的「可以／要申報／不行」清單。body：
 *   # 組標題（可選，只作用到下一個組標題之前）
 *   狀態 | 事實 id
 * 狀態：free 免稅／limit 有限量／declare 要申報／no 不能帶／fine 罰則／info 須知。
 * 整組一個外框面板；每列是原生 <details>：summary 只有「狀態標籤（圖示＋文字）＋事實的 short（第一組數字放大）」，
 * 展開才是完整 claim（帶出處 ↗）。預設收合、不靠 JS，內容仍在 HTML 裡。
 * 狀態一律圖示＋文字，顏色只是輔助。沒有 short 的事實退回整句 claim。
 */
import { tx, pickLoc } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { emphasizeNumber } from '../widget-utils';

const STATES: Record<string, { zh: string; en: string; icon: string }> = {
  free: { zh: '免稅', en: 'Duty-free', icon: 'check' },
  limit: { zh: '有限量', en: 'Limited', icon: 'scroll' },
  declare: { zh: '要申報', en: 'Declare', icon: 'alert' },
  no: { zh: '不能帶', en: 'Not allowed', icon: 'ban' },
  fine: { zh: '罰則', en: 'Penalty', icon: 'info' },
  info: { zh: '須知', en: 'Note', icon: 'info' },
};

const widget: TravelWidget = {
  kind: 'tw-checklist',
  render(body, ctx) {
    const parts: string[] = [];
    let pendingHead = '';
    let n = 0;
    for (const raw of body.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('#')) {
        pendingHead = line.replace(/^#\s*/, '').trim();
        continue;
      }
      const [stateKey, id] = line.split('|').map((x) => x.trim());
      const st = STATES[stateKey];
      const f = ctx.byId[id];
      if (!st || !ctx.isRenderable(f)) continue;
      ctx.use(id);
      if (pendingHead) {
        parts.push(`<li class="tv-ck-group">${esc(pendingHead)}</li>`);
        pendingHead = '';
      }
      const short = ctx.pick(f.short) || ctx.pick(f.claim);
      const label = pickLoc(st, ctx.lang);
      n += 1;
      parts.push(
        `<li class="tv-ck-item"><details class="tv-ck tv-ck-${stateKey}" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
          `<summary class="tv-ck-sum">` +
          `<span class="tv-ck-state"><span class="tv-ck-ic" aria-hidden="true">${ctx.icon(st.icon)}</span>${esc(label)}</span>` +
          `<span class="tv-ck-short">${emphasizeNumber(short)}</span>` +
          `<span class="tv-ck-chev" aria-hidden="true">${ctx.icon('chevron-down')}</span>` +
          `</summary>` +
          `<div class="tv-ck-claim">${ctx.inline(id, 'claim')}` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span></div>` +
          `</details></li>`,
      );
    }
    return n ? `<ul class="tv-checklist">${parts.join('')}</ul>` : '';
  },
};
export default widget;
