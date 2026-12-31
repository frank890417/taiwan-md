/**
 * tw-voices — 「他們這樣說」真人原話。body：每行一個 voice id（src/data/travel/scenes.json 的 voices[].id）。
 *
 * 一欄一人：（可選的一行「談什麼」）、引語（宋體大字）、姓名、一行身分，
 * 再一行「引自 Taiwan.md〈文章名〉，原始出處見該文腳註」連到那篇文章（en 頁連英文譯文，找不到退回中文）。
 * 引號是全頁唯一用九重葛色的地方（樣式在 src/styles/travel/voices.css）。
 * 字全部來自 scenes.json；sourceClause／footnote／checked 是查核用的，不顯示。
 */
import { tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';
import { SCENES_DATA, articleRef } from './tw-scenes';

const widget: TravelWidget = {
  kind: 'tw-voices',
  render(body, ctx) {
    const byId = new Map((SCENES_DATA.voices ?? []).map((v) => [v.id, v]));
    const [open, close] = ctx.zh ? ['「', '」'] : ['“', '”'];
    const items: string[] = [];
    for (const raw of body.split('\n')) {
      const id = raw.trim();
      if (!id || id.startsWith('#')) continue;
      const v = byId.get(id);
      if (!v) continue;
      const quote = ctx.pick(v.quote);
      const name = ctx.pick(v.name);
      if (!quote || !name) continue;
      const role = ctx.pick(v.role);
      const about = ctx.pick(v.context);
      const ref = articleRef(v.article, ctx.lang);
      let src = '';
      if (ref) {
        const a = `<a class="tv-voice-link" href="${esc(ref.href)}"${ref.full !== ref.title ? ` title="${esc(ref.full)}"` : ''}>${esc(ref.title)}</a>`;
        src = ctx.zh
          ? `<span class="tv-voice-src">引自 Taiwan.md〈${a}〉，原始出處見該文腳註</span>`
          : `<span class="tv-voice-src">${tx('From the Taiwan.md article {a}; the original source is in its footnotes.', ctx.lang, '引自 Taiwan.md〈{a}〉，原始出處見該文腳註').replace('{a}', a)}</span>`;
      }
      items.push(
        `<li class="tv-voice" data-voice="${esc(v.id)}"><figure class="tv-voice-fig">` +
          (about ? `<p class="tv-voice-about">${esc(about)}</p>` : '') +
          `<blockquote class="tv-voice-q"><p>` +
          `<span class="tv-voice-mark" aria-hidden="true">${open}</span>${esc(quote)}<span class="tv-voice-mark tv-voice-mark--end" aria-hidden="true">${close}</span>` +
          `</p></blockquote>` +
          `<figcaption class="tv-voice-who">` +
          `<span class="tv-voice-name">${esc(name)}</span>` +
          (role ? `<span class="tv-voice-role">${esc(role)}</span>` : '') +
          src +
          `</figcaption>` +
          `</figure></li>`,
      );
    }
    return items.length
      ? `<div class="tv-voices-wrap"><ul class="tv-voices" role="list">${items.join('')}</ul></div>`
      : '';
  },
};
export default widget;
