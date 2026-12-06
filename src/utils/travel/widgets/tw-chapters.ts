/**
 * tw-chapters — 首頁四章入口卡（照片、章號、章名、一句說明）。
 *   章 key（後面可選地接事實 id，會多印一份關鍵答案清單；首頁現在只寫章 key，避免跟別處重複）
 * 章的名稱、連結、說明、章色、圖示、照片由模板（ctx.chapters）提供。key 不在 ctx.chapters 的列略過。
 */
import { esc, type TravelWidget } from '../render-core';
import { rows } from '../widget-utils';
import { getChapterMeta } from '../chapters';

const widget: TravelWidget = {
  kind: 'tw-chapters',
  render(body, ctx) {
    const cards: string[] = [];
    for (const [key, ...ids] of rows(body)) {
      const ch = ctx.chapters.find((c) => c.c === key);
      if (!ch) continue;
      const keys = ids
        .filter((id) => ctx.isRenderable(ctx.byId[id]))
        .map((id) => `<li>${ctx.inline(id, 'fact')}</li>`)
        .join('');
      const media = ch.photo
        ? `<img class="tv-chapt-img" src="${esc(ch.photo.src)}" alt="" width="800" height="450" loading="lazy" decoding="async">`
        : '';
      const no = getChapterMeta(key).no;
      cards.push(
        `<li class="tv-chapt ${esc(ch.color)}">` +
          `<a class="tv-chapt-link" href="${esc(ch.href)}">` +
          `<span class="tv-chapt-media">${media}</span>` +
          `<span class="tv-chapt-head">` +
          (no ? `<span class="tv-chapt-no">${esc(no)}</span>` : '') +
          `<span class="tv-chapt-ic">${ctx.icon(ch.icon)}</span>` +
          `<span class="tv-chapt-title">${esc(ch.title)}</span></span>` +
          `<span class="tv-chapt-blurb">${esc(ch.blurb)}</span></a>` +
          (keys ? `<ul class="tv-chapt-keys">${keys}</ul>` : '') +
          `</li>`,
      );
    }
    return cards.length ? `<ul class="tv-chapts">${cards.join('')}</ul>` : '';
  },
};
export default widget;
