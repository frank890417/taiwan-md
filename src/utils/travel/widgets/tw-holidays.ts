/**
 * tw-holidays — 2027 節日時間軸。日期取自事實的 dates 欄，連假畫成區間。
 * 上方一條 12 個月的軸（標記位置＝日期），下方依日期排序的清單。
 */
import { fmtDateFor, pickLoc, tx } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';

const MO_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const HOL: Array<{
  id: string;
  names: Array<[string, string]>;
  range?: boolean;
}> = [
  {
    id: 'when-to-go.holidays-2027.lunar-new-year',
    names: [['春節連假', 'Lunar New Year break']],
    range: true,
  },
  {
    id: 'when-to-go.holidays-2027.peace-memorial',
    names: [['和平紀念日', 'Peace Memorial Day']],
  },
  {
    id: 'when-to-go.holidays-2027.children-tomb',
    names: [
      ['兒童節', "Children's Day"],
      ['清明節', 'Tomb-Sweeping Day'],
    ],
  },
  {
    id: 'when-to-go.holidays-2027.dragon-boat',
    names: [['端午節', 'Dragon Boat Festival']],
  },
  {
    id: 'when-to-go.holidays-2027.mid-autumn',
    names: [['中秋節', 'Mid-Autumn Festival']],
  },
  {
    id: 'when-to-go.holidays-2027.national-day',
    names: [['國慶日', 'National Day']],
  },
];
const doy = (d: string) => {
  const [y, m, dd] = d.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(y, 0, 1)) / 86400000);
};

const widget: TravelWidget = {
  kind: 'tw-holidays',
  render(_body, ctx) {
    type Ev = { name: string; from: string; to: string; id: string };
    const evs: Ev[] = [];
    for (const h of HOL) {
      const f: any = ctx.byId[h.id];
      if (!ctx.isRenderable(f) || !Array.isArray(f.dates) || !f.dates.length)
        continue;
      ctx.use(h.id);
      const ds: string[] = f.dates;
      if (h.range) {
        evs.push({
          name: pickLoc({ zh: h.names[0][0], en: h.names[0][1] }, ctx.lang),
          from: ds[0],
          to: ds[ds.length - 1],
          id: h.id,
        });
      } else {
        ds.forEach((d, i) => {
          const nm = h.names[Math.min(i, h.names.length - 1)];
          evs.push({
            name: pickLoc({ zh: nm[0], en: nm[1] }, ctx.lang),
            from: d,
            to: d,
            id: h.id,
          });
        });
      }
    }
    if (!evs.length) return '';
    evs.sort((a, b) => (a.from < b.from ? -1 : 1));
    const fmt = (d: string) => {
      const [, m, dd] = d.split('-').map(Number);
      return ctx.zh
        ? `${m}/${dd}`
        : ctx.lang === 'en'
          ? `${MO_EN[m - 1]} ${dd}`
          : fmtDateFor(d, ctx.lang, { month: 'short', day: 'numeric' });
    };
    const days = (e: Ev) => doy(e.to) - doy(e.from) + 1;
    const ticks = evs
      .map((e, i) => {
        const l = (doy(e.from) / 365) * 100;
        const w = Math.max((days(e) / 365) * 100, 0.9);
        return `<span class="tv-h-tick${days(e) > 1 ? ' is-range' : ''}" style="--l:${l.toFixed(2)}%;--w:${w.toFixed(2)}%" title="${esc(e.name)}"><em>${i + 1}</em></span>`;
      })
      .join('');
    const months = Array.from(
      { length: 12 },
      (_, i) => `<span>${ctx.lang === 'en' ? MO_EN[i][0] : i + 1}</span>`,
    ).join('');
    const li = evs
      .map((e, i) => {
        const f = ctx.byId[e.id];
        const src = ctx.pick(f.sourceName);
        const date =
          days(e) > 1 ? `${fmt(e.from)} – ${fmt(e.to)}` : fmt(e.from);
        const n =
          days(e) > 1
            ? `<span class="tv-h-days">${days(e)} ${ctx.zh ? '天' : tx('days', ctx.lang, '天')}</span>`
            : '';
        return (
          `<li class="tv-h-item" data-fact-id="${esc(e.id)}" ${ctx.staleAttrs(f)}><span class="tv-h-n">${i + 1}</span>` +
          `<span class="tv-h-name">${esc(e.name)}</span><span class="tv-h-date">${esc(date)}</span>${n}` +
          `<sup class="tv-ref"><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup>` +
          `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span></li>`
        );
      })
      .join('');
    return (
      `<div class="tv-hol"><div class="tv-h-axis" aria-hidden="true"><div class="tv-h-months">${months}</div>` +
      `<div class="tv-h-line">${ticks}</div></div><ol class="tv-h-list">${li}</ol></div>`
    );
  },
};
export default widget;
