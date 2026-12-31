/**
 * tw-cols — 並排的規則欄（可以帶／要申報／不能帶這類）。body：
 *   # 欄標題 | 色調 | 圖示名
 *   事實 id
 *   事實 id
 *   # 下一欄 …
 * 整組畫成一個外框面板，欄與欄之間 1px 細線分隔（桌機並排、手機上下）；欄頭只有文字。
 * 只有色調 no 的欄用警示色＋禁止圖示＋文字；ok／warn／neutral 一律墨色、不加圖示（圖示名欄位保留但不使用）。
 * 每個事實渲染成一條規則列（無 meta）。
 * 欄標題由人寫，歸欄要跟該條 claim 的字面一致。一欄裡沒有任何可渲染事實就整欄略過。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';

const TONES = new Set(['ok', 'warn', 'no', 'neutral']);

const widget: TravelWidget = {
  kind: 'tw-cols',
  render(body, ctx) {
    const cols: Array<{
      title: string;
      tone: string;
      icon: string;
      ids: string[];
    }> = [];
    for (const raw of body.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('#')) {
        const [title, tone, icon] = line
          .replace(/^#\s*/, '')
          .split('|')
          .map((x) => x.trim());
        cols.push({
          title: title ?? '',
          tone: TONES.has(tone) ? tone : 'neutral',
          icon: icon ?? '',
          ids: [],
        });
      } else if (cols.length) cols[cols.length - 1].ids.push(line);
    }
    const out: string[] = [];
    for (const c of cols) {
      const lis: string[] = [];
      for (const id of c.ids) {
        const f = ctx.byId[id];
        if (!ctx.isRenderable(f)) continue;
        ctx.use(id);
        const src = ctx.pick(f.sourceName);
        lis.push(
          `<li class="tv-rule" data-fact-id="${esc(id)}" ${ctx.staleAttrs(f)}>` +
            `<span class="tv-rule-dot" aria-hidden="true"></span>` +
            `<span class="tv-rule-text">${esc(ctx.pick(f.claim))}` +
            `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup></span>` +
            `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span></li>`,
        );
      }
      if (!lis.length) continue;
      const ic =
        c.tone === 'no'
          ? `<span class="tv-col-ic">${ctx.icon('ban')}</span>`
          : '';
      out.push(
        `<section class="tv-col tv-tone-${c.tone}"><h3 class="tv-col-h">` +
          `${ic}${esc(c.title)}</h3>` +
          `<ul class="tv-rules">${lis.join('')}</ul></section>`,
      );
    }
    return out.length
      ? `<div class="tv-cols" data-n="${out.length}">${out.join('')}</div>`
      : '';
  },
};
export default widget;
