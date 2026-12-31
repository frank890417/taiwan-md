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

/** 腳註區開頭那一塊（總覽一行＋可展開的分級說明）。 */
export function citationSummaryHtml(
  entry: CitationEntry,
  t: T,
  lang: string,
): string {
  // 中日文用全形標點，其他語言用半形
  const cjk = lang === 'zh-TW' || lang === 'ja';
  const colon = cjk ? '：' : ': ';
  const dot = cjk ? '・' : ' · ';
  const [open, close] = cjk ? ['（', '）'] : [' (', ')'];
  const sep = cjk ? '｜' : ' | ';
  const [h, m, l, u = 0] = entry.g;
  const total = h + m + l + u;
  const grade = (cls: string, label: string, n: number) =>
    `<span class="cite-grade cite-grade-${cls}">${esc(label)} ${n}</span>`;
  return (
    `<div class="citation-summary" data-citation-score="${entry.s}">` +
    `<p class="citation-summary-line">` +
    `<span class="citation-summary-label">${esc(t('citation.label'))}</span> ` +
    `${esc(t('citation.count').replace('{n}', String(total)))}${colon}` +
    `${grade('h', t('citation.high'), h)}${dot}${grade('m', t('citation.mid'), m)}${dot}${grade('l', t('citation.low'), l)}` +
    (u ? `${dot}${grade('u', t('citation.unrated'), u)}` : '') +
    `<span class="citation-summary-sep" aria-hidden="true">${sep}</span>` +
    `${esc(t('citation.score'))} <strong class="citation-summary-score">${Math.round(entry.s)}</strong>` +
    `<span class="citation-summary-pct">${open}${esc(t('citation.percentile').replace('{p}', String(entry.p)))}${close}</span>` +
    `</p>` +
    `<details class="citation-summary-how"><summary>${esc(t('citation.how'))}</summary>` +
    `<p>${esc(t('citation.legend'))}</p>` +
    `<p>${esc(t('citation.caveat'))} <a href="${SOURCES_RULES_URL}" target="_blank" rel="noopener noreferrer">${esc(t('citation.rules'))}</a></p>` +
    `</details></div>`
  );
}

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
    (m) => `${m}${citationSummaryHtml(entry, t, lang)}`,
  );
  if (withTags) {
    const label = {
      h: t('citation.high'),
      m: t('citation.mid'),
      l: t('citation.low'),
      u: t('citation.unrated'),
    };
    const title = esc(t('citation.tag'));
    out = out.replace(/<li id="fn-([^"]+)">/g, (m, raw) => {
      let key = raw;
      try {
        key = decodeURIComponent(raw);
      } catch {}
      const g = entry.fn[key];
      if (!g || g === 's') return m;
      return `${m}<span class="cite-tag cite-grade-${g}" title="${title}">${esc(label[g])}</span>`;
    });
  }
  return out;
}
