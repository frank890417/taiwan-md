/**
 * tw-airport-line — 機場捷運直達車停靠站的站點線（桌機橫向、手機直向）。
 * 站點與出處讀 transit.json 的 airportMrtExpress（factId、timesFactId）；body 不用寫。
 * 站與站之間等距畫，不代表實際距離；中間沒畫出來的站不停靠這件事由事實句說明。
 */
import { pickLoc } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';

const widget: TravelWidget = {
  kind: 'tw-airport-line',
  render(_body, ctx) {
    const t = ctx.transit?.airportMrtExpress;
    if (!t?.stations?.length) return '';
    const stopsFact = ctx.byId[t.factId];
    const timesFact = ctx.byId[t.timesFactId];
    if (!ctx.isRenderable(stopsFact)) return '';
    ctx.use(t.factId);
    const li = (t.stations as Array<{ code: string; zh: string; en: string }>)
      .map((s) => {
        const name = pickLoc(s, ctx.lang);
        const term = /航廈|Terminal/.test(name);
        return (
          `<li class="tv-stn${term ? ' is-term' : ''}">` +
          `<span class="tv-stn-dot" aria-hidden="true"></span>` +
          `<span class="tv-stn-code">${esc(s.code)}</span>` +
          `<span class="tv-stn-name">${esc(name)}</span></li>`
        );
      })
      .join('');
    const note = ctx.isRenderable(timesFact)
      ? `<p class="tv-line-note">${ctx.inline(t.timesFactId, 'claim')}</p>`
      : '';
    const cap = ctx.pick({
      zh: '桃園機場捷運直達車停靠站',
      en: 'Taoyuan Airport MRT express stops',
    });
    return (
      `<figure class="tv-line"><figcaption class="tv-line-cap">${esc(cap)}</figcaption>` +
      `<ol class="tv-stns">${li}</ol>${note}` +
      `<p class="tv-line-note tv-line-stops">${ctx.inline(t.factId, 'claim')}</p></figure>`
    );
  },
};
export default widget;
