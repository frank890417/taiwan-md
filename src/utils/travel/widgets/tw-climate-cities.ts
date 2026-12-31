/**
 * tw-climate-cities — 月份 × 城市熱圖表：平均氣溫、平均降水量（氣象署 1991–2020）。
 * 色深＝數值（各表自己的最小到最大），格子裡印數字。兩張表都預設可見。
 */
import { monthShort, pickLoc } from '../../../i18n/overlay.ts';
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

const widget: TravelWidget = {
  kind: 'tw-climate-cities',
  render(_body, ctx) {
    const cl = ctx.climate;
    const sts: any[] = cl?.normals?.stations ?? [];
    if (!sts.length) return '';
    ctx.useSource({
      url: cl.normals.sourceUrl,
      name: cl.normals.sourceName,
      verifiedAt: cl.normals.verifiedAt,
      cadence: cl.normals.cadence,
    });
    const table = (key: 'tx' | 'precp', cls: string) => {
      const all: number[] = sts.flatMap((x) => x.series[key]);
      const mn = Math.min(...all);
      const mx = Math.max(...all);
      const it = cl.normals.items[key];
      const cap = `${pickLoc(it, ctx.lang)} ${it.unit} · ${cl.normals.period}`;
      const head = sts
        .map((x) => `<th scope="col">${esc(ctx.pick(x.name))}</th>`)
        .join('');
      let body = '';
      for (let i = 0; i < 12; i++) {
        body +=
          `<tr><th scope="row">${ctx.zh ? `${i + 1} 月` : ctx.lang === 'en' ? MO_EN[i] : monthShort(i, ctx.lang)}</th>` +
          sts
            .map((x) => {
              const v: number = x.series[key][i];
              const st5 =
                1 + Math.min(4, Math.floor(((v - mn) / (mx - mn)) * 5));
              return `<td data-s="${st5}">${v}</td>`;
            })
            .join('') +
          `</tr>`;
      }
      return (
        `<table class="tv-cc tv-cc-${cls}"><caption>${esc(cap)}</caption>` +
        `<thead><tr><td></td>${head}</tr></thead><tbody>${body}</tbody></table>`
      );
    };
    return `<div class="tv-ccs">${table('tx', 'temp')}${table('precp', 'rain')}</div>`;
  },
};
export default widget;
