/**
 * 來源等級元件（高／中／低／未分級）：全站只有這一份標記。
 *
 * 規範寫在 /brand/ 的「來源等級與專業引用分」一章（src/templates/brand.template.astro #sources），
 * 色值的 SSOT 是旁邊的 cite-grade.css；這裡的 CITE_GRADE_COLORS 只給 /brand/ 印色票用，
 * tests/cite-grade.test.mjs 會比對兩邊一致。
 *
 * 用到的地方（改這支之前三處都要看）：
 * 1. 文章頁參考資料清單：每條腳註開頭的等級小標（src/utils/citation-score.ts injectCitation）
 * 2. 文章頁參考資料上方的統計框（src/utils/citation-score.ts citationSummaryHtml）
 * 3. 腳註 hover 卡（src/components/FootnoteCard.astro）：卡片從腳註 li 複製內容，
 *    用 CITE_GRADE_SELECTOR 把小標整顆搬到卡片頂端，不讓它跟來源標題黏成「低PBS…」。
 *
 * 三重辨識，不只靠顏色：
 * - 顏色：同一個綠色系由深到淺（高最深），色盲模擬下兩兩仍分得開；
 * - 符號：三格長條，實心格數＝3／2／1，未分級三格都是空框；
 * - 文字：每顆小標都帶等級名稱，文字一律用墨色，對比過 WCAG AA。
 *
 * 樣式在 cite-grade.css，由用到的 .astro 自己 import（這支也給 node 測試直接載入，不能 import CSS）。
 *
 * 誕生 2026-12-31（哲宇要一套高中低＋專業引用分的色碼、符號、文字，寫進 /brand/）。
 */
export type CiteGrade = 'h' | 'm' | 'l' | 'u';

/** 由高到低的順序；未分級排最後。 */
export const CITE_GRADES: readonly CiteGrade[] = ['h', 'm', 'l', 'u'];

/** 每一級亮幾格（共三格）。 */
export const CITE_GRADE_BARS: Record<CiteGrade, number> = {
  h: 3,
  m: 2,
  l: 1,
  u: 0,
};

/** 色票（淺色／深色模式）。改色要同時改 cite-grade.css，測試會擋不一致。 */
export const CITE_GRADE_COLORS = {
  light: {
    h: '#00463a',
    m: '#1f8571',
    l: '#a3b1af',
    u: '#7f8d8c',
    track: '#dce3e1',
  },
  dark: {
    h: '#a6e6d9',
    m: '#3ea592',
    l: '#56696d',
    u: '#8d9d9e',
    track: '#26383e',
  },
} as const;

/** hover 卡用這個選擇器從複製的腳註裡找出等級小標。 */
export const CITE_GRADE_SELECTOR = '.cg';

const esc = (v: unknown) =>
  String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** 三格長條（純裝飾，aria-hidden；意思由旁邊的文字承擔）。 */
export function citeGradeGlyph(g: CiteGrade): string {
  const on = CITE_GRADE_BARS[g];
  const bars = [4, 7.5, 11]
    .map(
      (h, i) =>
        `<rect class="${i < on ? 'cg-on' : 'cg-off'}" x="${0.5 + i * 4.5}" y="${11.5 - h}" width="3" height="${h}" rx="0.6"/>`,
    )
    .join('');
  return `<svg class="cg-glyph" viewBox="0 0 13 12" width="13" height="12" aria-hidden="true" focusable="false">${bars}</svg>`;
}

export type CiteGradeOptions = {
  /** 外框小標（腳註清單、hover 卡用）；false＝只有符號＋文字，給統計框的計數用 */
  chip?: boolean;
  /** 跟在標籤後面的數字（統計框的筆數） */
  count?: number;
  /** 滑過時的說明（例：「來源等級」） */
  title?: string;
  /** 額外的 class（例：腳註清單沿用的 cite-tag） */
  className?: string;
};

/** 一顆等級標：符號＋文字（＋數字）。回傳 HTML 字串，Markdown 產出與 .astro 都能用。 */
export function citeGradeHtml(
  g: CiteGrade,
  label: string,
  opts: CiteGradeOptions = {},
): string {
  const cls = [
    'cg',
    `cg-${g}`,
    opts.chip === false ? '' : 'cg-chip',
    opts.className || '',
  ]
    .filter(Boolean)
    .join(' ');
  const title = opts.title ? ` title="${esc(opts.title)}"` : '';
  const n =
    opts.count === undefined
      ? ''
      : `<span class="cg-n">${esc(opts.count)}</span>`;
  return `<span class="${cls}"${title}>${citeGradeGlyph(g)}<span class="cg-label">${esc(label)}</span>${n}</span>`;
}
