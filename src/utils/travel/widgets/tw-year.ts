/**
 * tw-year — 一年十二個月一覽（主角圖）。body 不用寫東西（可留空）。
 * 臺北測站 1991–2020 月平均（最高／最低氣溫、雨量、雨日）＋全台侵臺颱風逐月次數（1911–2025，不是臺北）
 * ＋梅雨／颱風季帶（取自事實 id 的 short）＋2027 節日小標記（取自事實的 dates 欄）。
 * 只呈現資料，不推導最佳月份。數字全部看得見（沒有 JS 也完整）。
 * 季節帶（2026-12 T5b）：色條只是條，字放在條上方的紙上（.tv-y-bdl），寬度＝該季的月數（--span），
 * 可以換行，不再被欄寬截斷。版面一律一個月一欄；窄螢幕整張圖橫向捲動、左邊標籤欄固定（year.css）。
 */
import {
  fmtDateFor,
  monthShort,
  pickLoc,
  tx,
  txTree,
} from '../../../i18n/overlay.ts';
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
    names: [['春節', 'Lunar New Year']],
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
    names: [['端午節', 'Dragon Boat']],
  },
  {
    id: 'when-to-go.holidays-2027.mid-autumn',
    names: [['中秋節', 'Mid-Autumn']],
  },
  {
    id: 'when-to-go.holidays-2027.national-day',
    names: [['國慶日', 'National Day']],
  },
];
const BANDS = [
  { id: 'when-to-go.plum-rain.season', cls: 'plum' },
  { id: 'when-to-go.typhoon.season', cls: 'ty' },
];

const S = {
  zh: {
    cols: [
      '季節帶',
      '臺北平均最高／最低 °C',
      '臺北雨量 mm／雨日',
      '侵臺颱風 個',
      '2027 主要節日',
    ],
    mo: (i: number) => `${i + 1} 月`,
    unitDay: '日',
    nl: '未列',
    note: '氣溫、雨量為臺北測站 1991–2020 平均；颱風為全台侵臺次數、1911–2025 累計，不是臺北；1–3 月官方表未列。',
    cap: (a: number, b: number, m: number) =>
      `侵臺颱風集中在 ${a} 到 ${b} 月，${m} 月最多`,
    tot: (_n: number) => '1911–2025 逐月累計',
    src: '來源：中央氣象署',
  },
  en: {
    cols: [
      'Season',
      'Taipei mean high / low °C',
      'Taipei rain mm / days',
      'Typhoons hitting Taiwan',
      'Major 2027 holidays',
    ],
    mo: (i: number) => MO_EN[i],
    unitDay: 'd',
    nl: 'not listed',
    note: 'Temperature and rain: Taipei station, 1991–2020 averages. Typhoons: storms hitting Taiwan, 1911–2025 totals, not Taipei; January–March are not listed in the official table.',
    cap: (a: number, b: number, m: number) =>
      `Typhoons that hit Taiwan cluster from ${MO_EN[a - 1]} to ${MO_EN[b - 1]}, with the most in ${MO_EN[m - 1]}`,
    tot: (_n: number) => 'Monthly totals, 1911–2025',
    src: 'Source: Central Weather Administration',
  },
};

const md = (iso: string, lang: string) =>
  fmtDateFor(iso, lang, { month: 'short', day: 'numeric' });

/** 中文以外的文案：英文原句走譯文疊層，月份名交給 Intl。 */
function yearCopy(lang: string): typeof S.en {
  if (lang === 'en') return S.en;
  return {
    ...txTree(S.en, lang, S.zh),
    mo: (i) => monthShort(i, lang),
    cap: (a, b, m) =>
      tx(
        'Typhoons that hit Taiwan cluster from {a} to {b}, with the most in {m}',
        lang,
        '侵臺颱風集中在 {a} 到 {b}，{m}最多',
      )
        .replace('{a}', monthShort(a - 1, lang))
        .replace('{b}', monthShort(b - 1, lang))
        .replace('{m}', monthShort(m - 1, lang)),
    tot: () => tx('Monthly totals, 1911–2025', lang, '1911–2025 逐月累計'),
  };
}

const widget: TravelWidget = {
  kind: 'tw-year',
  render(_body, ctx) {
    const s = ctx.zh ? S.zh : yearCopy(ctx.lang);
    const cl = ctx.climate;
    const st = cl?.normals?.stations?.find((x: any) => x.id === 'taipei');
    const tyRaw: Array<number | null> | undefined = cl?.typhoons?.months;
    const ty: number[] | undefined = tyRaw?.map((v) => v ?? 0);
    if (!st || !ty || ty.length !== 12) return '';
    const hi: number[] = st.series.meantxmax;
    const lo: number[] = st.series.meantxmin;
    const pr: number[] = st.series.precp;
    const pd: number[] = st.series.precpday;
    const tMin = Math.floor(Math.min(...lo)) - 1;
    const tMax = Math.ceil(Math.max(...hi)) + 1;
    const pMax = Math.max(...pr);
    const yMax = Math.max(...ty);
    const pct = (v: number, a: number, b: number) =>
      (((v - a) / (b - a)) * 100).toFixed(1);

    // 季節帶：月份區間從事實 short 的數字讀
    const bandAt: Array<{
      cls: string;
      label: string;
      first: boolean;
      span: number;
    } | null> = Array(12).fill(null);
    for (const b of BANDS) {
      const f = ctx.byId[b.id];
      if (!ctx.isRenderable(f)) continue;
      const zhShort =
        typeof f.short === 'string' ? f.short : ((f.short as any)?.zh ?? '');
      const m = /(\d+)\s*至\s*(\d+)\s*月/.exec(zhShort);
      if (!m) continue;
      ctx.use(b.id);
      for (let k = +m[1]; k <= +m[2]; k++)
        bandAt[k - 1] = {
          cls: b.cls,
          label: ctx.pick(f.short),
          first: k === +m[1],
          span: +m[2] - +m[1] + 1,
        };
    }

    // 節日：dates 欄 → 月份
    const hol: string[][] = Array.from({ length: 12 }, () => []);
    for (const h of HOL) {
      const f: any = ctx.byId[h.id];
      if (!ctx.isRenderable(f) || !Array.isArray(f.dates)) continue;
      ctx.use(h.id);
      const ds0: string[] = f.dates;
      if (h.range && ds0.length > 1) {
        const a = ds0[0].split('-').map(Number);
        const z = ds0[ds0.length - 1].split('-').map(Number);
        const same = a[1] === z[1];
        const nm0 = pickLoc({ zh: h.names[0][0], en: h.names[0][1] }, ctx.lang);
        const dt0 = ctx.zh
          ? `${a[1]}/${a[2]}–${same ? '' : z[1] + '/'}${z[2]}`
          : ctx.lang === 'en'
            ? `${MO_EN[a[1] - 1]} ${a[2]}–${same ? '' : MO_EN[z[1] - 1] + ' '}${z[2]}`
            : `${md(ds0[0], ctx.lang)}–${md(ds0[ds0.length - 1], ctx.lang)}`;
        hol[a[1] - 1].push(
          `<span class="tv-y-hol">${esc(nm0)} <b>${esc(dt0)}</b></span>`,
        );
        continue;
      }
      (f.dates as string[]).forEach((d, i) => {
        const [, mm, dd] = d.split('-').map(Number);
        const nm = h.names[Math.min(i, h.names.length - 1)];
        const name = pickLoc({ zh: nm[0], en: nm[1] }, ctx.lang);
        const dt = ctx.zh
          ? `${mm}/${dd}`
          : ctx.lang === 'en'
            ? `${MO_EN[mm - 1]} ${dd}`
            : md(d, ctx.lang);
        hol[mm - 1].push(
          `<span class="tv-y-hol">${esc(name)} <b>${esc(dt)}</b></span>`,
        );
      });
    }

    ctx.useSource({
      url: cl.normals.sourceUrl,
      name: cl.normals.sourceName,
      verifiedAt: cl.normals.verifiedAt,
      cadence: cl.normals.cadence,
    });
    ctx.useSource({
      url: cl.typhoons.sourceUrl,
      name: cl.typhoons.sourceName,
      verifiedAt: cl.typhoons.verifiedAt,
      cadence: cl.typhoons.cadence,
    });

    const order = ty.map((v, i) => [v, i + 1]).sort((a, b) => b[0] - a[0]);
    const top3 = order.slice(0, 3).map((x) => x[1]);
    const cap = s.cap(Math.min(...top3), Math.max(...top3), order[0][1]);

    const labels =
      `<li class="tv-y-labels" aria-hidden="true"><span class="tv-y-l0"></span>` +
      s.cols
        .map((c, i) => `<span class="tv-y-l tv-y-l${i + 1}">${esc(c)}</span>`)
        .join('') +
      `</li>`;
    const items: string[] = [];
    for (let i = 0; i < 12; i++) {
      const b = bandAt[i];
      items.push(
        `<li class="tv-y-m">` +
          `<span class="tv-y-mo">${esc(s.mo(i))}</span>` +
          `<span class="tv-y-c tv-y-band">${b ? `${b.first ? `<span class="tv-y-bdl" style="--span:${b.span}">${esc(b.label)}</span>` : ''}<span class="tv-y-bd tv-bd-${b.cls}${b.first ? ' is-first' : ''}" title="${esc(b.label)}"></span>` : ''}</span>` +
          `<span class="tv-y-c tv-y-temp"><span class="tv-y-track"><span class="tv-y-bar tv-y-barT" style="--a:${pct(lo[i], tMin, tMax)};--b:${pct(hi[i], tMin, tMax)}"></span></span>` +
          `<span class="tv-y-n"><b>${hi[i]}</b><i>${lo[i]}</i></span></span>` +
          `<span class="tv-y-c tv-y-rain"><span class="tv-y-track"><span class="tv-y-bar tv-y-barR" style="--b:${pct(pr[i], 0, pMax)}"></span></span>` +
          `<span class="tv-y-n"><b>${pr[i]}</b><i>${pd[i]} ${esc(s.unitDay)}</i></span></span>` +
          `<span class="tv-y-c tv-y-ty"><span class="tv-y-track"><span class="tv-y-bar tv-y-barY" style="--b:${pct(ty[i], 0, yMax)}"></span></span>` +
          `<span class="tv-y-n">${tyRaw![i] == null ? `<i class="tv-y-nl">${esc(s.nl)}</i>` : `<b>${ty[i]}</b>`}</span></span>` +
          `<span class="tv-y-c tv-y-hols">${hol[i].join('')}</span>` +
          `</li>`,
      );
    }
    return (
      `<figure class="tv-year"><figcaption class="tv-year-cap"><strong>${esc(cap)}</strong>` +
      `<span>${esc(s.tot(cl.typhoons.total))}</span></figcaption>` +
      `<ol class="tv-y-grid">${labels}${items.join('')}</ol>` +
      `<p class="tv-year-note">${esc(s.note)}</p></figure>`
    );
  },
};
export default widget;
