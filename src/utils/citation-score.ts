/**
 * 專業引用分：文章頁腳註區上方那一行（B 案，哲宇 2026-12-30 選 A、B 兩個都要）。
 *
 * 資料：src/data/citation-scores.json，由 `npm run prebuild:citation`
 *（scripts/tools/citation-score.py --site-out）從 knowledge/ 中文文章算出，gitignored。
 * 分級規則的 SSOT 是根目錄 SOURCES.md §四；設計在
 * reports/design-professional-citation-score-2026-12-30.md。
 *
 * 讀檔用 fs（不 static import）：沒跑 prebuild 的 `astro dev` 讀不到檔就不顯示，不報錯。
 * 這裡只組 HTML 字串，插進 renderArticleHtml 產出的 `<section class="footnotes">` 開頭；
 * 中文頁另外在每條腳註前加一個等級小標（譯文頁的腳註編號不保證跟中文一致，只放總覽那一行）。
 */
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { untracked } from './build-deps.ts';
import {
  CITE_GRADES,
  citeGradeHtml,
  citeMixBarHtml,
  type CiteGrade,
} from '../components/cite-grade/cite-grade.ts';

export type CitationEntry = {
  /** 專業引用分（0–100，一位小數） */
  s: number;
  /** 計入的來源筆數（去重、扣同單位上限、不含本站） */
  n: number;
  /**
   * 高／中／低／未列 筆數（去重後、不含本站）。第四格＝SOURCES.md §四 4.2 表上沒有的網域，
   * 顯示「未分級」、權重照低算；2026-12-31 前產的檔只有三格，讀成 0。
   */
  g: [number, number, number] | [number, number, number, number];
  /** 全站分位：本站分數低於這篇的文章占比（整數 %） */
  p: number;
  /** 腳註 label → 等級（h／m／l／u＝未列，顯示「未分級」／s＝本站） */
  fn: Record<string, 'h' | 'm' | 'l' | 'u' | 's'>;
};

let _cache: Record<string, CitationEntry> | null = null;

function loadAll(): Record<string, CitationEntry> {
  if (_cache) return _cache;
  // 整檔不記到第一個觸發載入的頁：文章模板逐筆記自己那一篇（recordJsonKey）
  _cache = untracked(
    'citation-scores',
    () => {
      try {
        const raw = readFileSync(
          resolve(process.cwd(), 'src/data/citation-scores.json'),
          'utf-8',
        );
        return (
          (JSON.parse(raw) as { articles?: Record<string, CitationEntry> })
            .articles || {}
        );
      } catch {
        return {};
      }
    },
    { silentFileReads: true },
  );
  return _cache!;
}

/**
 * 這次建置有沒有讀到分數檔。沒跑 prebuild 的 `astro dev` 讀不到，右側資訊欄就整欄不放，
 * 不把每一篇都標成「尚未計分」。
 */
export function hasCitationData(): boolean {
  return Object.keys(loadAll()).length > 0;
}

/** key ＝ `{knowledge 資料夾}/{檔名不含 .md}`，例：`Art/魔法阿媽`。 */
export function getCitationEntry(key: string): CitationEntry | undefined {
  return loadAll()[key.normalize('NFC')];
}

const esc = (v: unknown) =>
  String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const SOURCES_RULES_URL =
  'https://github.com/frank890417/taiwan-md/blob/main/SOURCES.md#%E5%9B%9B%E4%BF%A1%E4%BB%BB%E7%AD%89%E7%B4%9A%E8%88%87%E6%AC%8A%E9%87%8D';

type T = (key: string) => string;

/**
 * 腳註區開頭的統計框：專業引用分當主視覺數字，旁邊是高／中／低／未分級的比例條與筆數，
 * 「分級怎麼看」展開後每級一列（等級標＋一句定義），計算規則與但書放最後的小字。
 * 等級標一律用 components/cite-grade 的共用元件；規範在 /brand/#sources。
 */
/** 四格筆數、要畫的等級、比例條的 aria 文字（統計框與右側資訊欄共用）。 */
function gradeMix(entry: CitationEntry, t: T, lang: string) {
  const cjk = lang === 'zh-TW' || lang === 'ja';
  const [h, m, l, u = 0] = entry.g;
  const count: Record<CiteGrade, number> = { h, m, l, u };
  const label = gradeLabels(t);
  // 未分級是 2026-12-31 才有的第四格：這篇沒有未分級來源就不佔位置
  const shown = CITE_GRADES.filter((g) => g !== 'u' || u > 0);
  const aria = shown
    .map((g) => `${label[g]} ${count[g]}`)
    .join(cjk ? '、' : ', ');
  return { cjk, count, total: h + m + l + u, label, shown, aria };
}

/**
 * 右側資訊欄「專業引用分」那一欄：分數（墨色，不分色）與同一條比例條。
 * 沒有分數（零條可計分腳註，資料檔裡沒有這篇）回 undefined，由資訊欄放空狀態。
 */
export function citationSidebarData(
  entry: CitationEntry | undefined,
  t: T,
  lang: string,
): { score: number; barHtml: string; aria: string } | undefined {
  if (!entry || !entry.n) return undefined;
  const { count, aria, shown } = gradeMix(entry, t, lang);
  return {
    score: Math.round(entry.s),
    barHtml: citeMixBarHtml(count, aria, shown),
    aria,
  };
}

/** 文章頁統計框的錨點，右側資訊欄的分數連到這裡。 */
export const CITATION_SUMMARY_ID = 'citation-summary';

export function citationSummaryHtml(
  entry: CitationEntry,
  t: T,
  lang: string,
  id = '',
): string {
  // 中日文用全形標點，其他語言用半形
  const { cjk, count, total, label, shown, aria } = gradeMix(entry, t, lang);
  const [open, close] = cjk ? ['（', '）'] : [' (', ')'];
  const counts = shown
    .map((g) => citeGradeHtml(g, label[g], { chip: false, count: count[g] }))
    .join('');
  const legend = CITE_GRADES.map(
    (g) =>
      `${citeGradeHtml(g, label[g])}<span class="cs-def">${esc(t(`citation.def.${g}`))}</span>`,
  ).join('');
  return (
    `<div class="citation-summary"${id ? ` id="${esc(id)}"` : ''} data-citation-score="${entry.s}">` +
    `<div class="cs-head">` +
    `<div class="cs-score">` +
    `<span class="cs-score-label">${esc(t('citation.score'))}</span>` +
    `<span class="cs-score-num"><span class="citation-summary-score">${Math.round(entry.s)}</span><span class="cs-score-max">/100</span></span>` +
    `<span class="cs-score-pct">${esc(t('citation.percentile').replace('{p}', String(entry.p)))}</span>` +
    `</div>` +
    `<div class="cs-mix">` +
    `<span class="cs-mix-label">${esc(t('citation.label'))}${open}${esc(t('citation.count').replace('{n}', String(total)))}${close}</span>` +
    citeMixBarHtml(count, aria, shown) +
    `<div class="cs-counts">${counts}</div>` +
    `</div>` +
    `</div>` +
    `<details class="citation-summary-how"><summary>${esc(t('citation.how'))}</summary>` +
    `<div class="cs-legend">${legend}</div>` +
    `<span class="cs-fine">${esc(t('citation.counting'))}</span>` +
    `<span class="cs-fine">${esc(t('citation.caveat'))} <a href="${SOURCES_RULES_URL}" target="_blank" rel="noopener noreferrer">${esc(t('citation.rules'))}</a></span>` +
    `</details></div>`
  );
}

const gradeLabels = (t: T): Record<CiteGrade, string> => ({
  h: t('citation.high'),
  m: t('citation.mid'),
  l: t('citation.low'),
  u: t('citation.unrated'),
});

/**
 * 把總覽塞進腳註區開頭；withTags 時在每條 `<li id="fn-{label}">` 開頭加等級小標。
 * 沒有腳註區（或這篇沒分數）就原樣回傳。
 */
export function injectCitation(
  html: string,
  entry: CitationEntry | undefined,
  t: T,
  lang: string,
  withTags: boolean,
): string {
  if (!entry || !entry.n || !html.includes('<section class="footnotes"'))
    return html;
  let out = html.replace(
    /(<section class="footnotes"[^>]*>)/,
    (m) => `${m}${citationSummaryHtml(entry, t, lang, CITATION_SUMMARY_ID)}`,
  );
  if (withTags) {
    const label = gradeLabels(t);
    const title = t('citation.tag');
    // 小標用共用元件渲染在 li 裡：hover 卡複製 li 時會整顆搬到卡片頂端（FootnoteCard.astro）
    out = out.replace(/<li id="fn-([^"]+)">/g, (m, raw) => {
      let key = raw;
      try {
        key = decodeURIComponent(raw);
      } catch {}
      const g = entry.fn[key];
      if (!g || g === 's') return m;
      return `${m}${citeGradeHtml(g, label[g], { title, className: 'cite-tag' })}`;
    });
  }
  return out;
}
