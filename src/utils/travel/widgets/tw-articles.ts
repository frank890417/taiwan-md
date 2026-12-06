/**
 * tw-articles — 旅遊手冊的文章區塊（設計報告 §18.10；介面契約第 5 節）。
 *
 * md 寫法：
 *
 *   ```tw-articles
 *   rail
 *   Food/台灣滷肉飯
 *   Food/牛肉麵 | 可選的一句覆蓋摘要
 *   ```
 *
 * 第一行是形式：feature（主打大卡）、rail（四卡一排）、list（清單列）。之後每行一篇，
 * 寫相對 knowledge/ 的中文路徑，不帶 .md；`| …` 覆蓋卡片摘要。行內小卡另用既有的 ```tw-article。
 *
 * 分工跟 tw-article 一樣：這裡是純字串層（renderTravelHtml 同步呼叫，拿不到別篇文章的
 * frontmatter），只吐一個帶資料屬性的佔位，裡面每篇先放一條真的站內連結，給沒走 Astro
 * 後處理的消費端看。src/components/travel/TravelProse.astro 用下面的 splitArticleBlocks
 * 把佔位切出來，查文章、換成共用的 <ArticleCard>。卡片樣式只有 ArticleCard.astro 一份。
 *
 * 佔位的屬性值把 { } 也轉成實體：renderTravelHtml 在 widget 之後才換 {{fact:id}}，
 * 不轉的話覆蓋摘要裡的大括號會被換成 HTML，把屬性提早收掉。
 *
 * 不在這裡判斷文章存不存在（純字串層讀不到 knowledge/）；找不到的篇由 TravelProse
 * 略過並在建置時 console.warn。
 */
import type { TravelWidget } from '../render-core';
import { CATEGORY_FOLDERS } from '../../../config/categories.mjs';

export const ARTICLES_FORMS = ['feature', 'rail', 'list'] as const;
export type ArticlesForm = (typeof ARTICLES_FORMS)[number];

export interface ArticlesSlot {
  /** 分類代碼（小寫，例 food） */
  cat: string;
  /** zh 文章檔名（不帶 .md） */
  slug: string;
  /** 作者覆蓋的一句摘要（已還原成純文字） */
  note?: string;
}

export interface ArticlesBlock {
  form: ArticlesForm;
  slots: ArticlesSlot[];
}

export type ArticlesPart =
  | { kind: 'html'; html: string }
  | { kind: 'block'; block: ArticlesBlock };

// 資料夾名（Food）→ 分類代碼（food）；寫小寫代碼也認
const FOLDER_TO_CAT: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_FOLDERS as Record<string, string>).flatMap(
    ([cat, folder]) => [
      [folder.toLowerCase(), cat],
      [cat, cat],
    ],
  ),
);

function attr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

function unattr(s: string): string {
  return s
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}')
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

/** 一行 → 篇；路徑不成形（不是「分類/檔名」兩段）回 null。 */
function parseSlot(line: string): ArticlesSlot | null {
  const [rawPath = '', ...rest] = line.split('|');
  const path = rawPath
    .trim()
    .replace(/^\/+/, '')
    .replace(/^knowledge\//, '')
    .replace(/\.md$/, '')
    .replace(/\/+$/, '');
  const seg = path.split('/');
  if (seg.length !== 2 || !seg[0] || !seg[1]) return null;
  const folder = seg[0].toLowerCase();
  const cat = FOLDER_TO_CAT[folder] ?? folder;
  const note = rest.join('|').trim();
  return { cat, slug: seg[1].trim(), ...(note ? { note } : {}) };
}

/** 區塊內文 → 形式與篇目。第一行不是已知形式時當 rail，那一行若像路徑就當第一篇。 */
export function parseArticlesBody(body: string): ArticlesBlock {
  const lines = body
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
  let form: ArticlesForm = 'rail';
  const head = (lines[0] ?? '').toLowerCase();
  if ((ARTICLES_FORMS as readonly string[]).includes(head)) {
    form = head as ArticlesForm;
    lines.shift();
  } else if (lines.length) {
    console.warn(
      `[tw-articles] 第一行「${lines[0]}」不是 feature／rail／list，當 rail 處理`,
    );
  }
  const slots: ArticlesSlot[] = [];
  for (const ln of lines) {
    const s = parseSlot(ln);
    if (s) slots.push(s);
    else console.warn(`[tw-articles] 看不懂的路徑「${ln}」，略過`);
  }
  return { form, slots };
}

function placeholder(block: ArticlesBlock): string {
  const items = block.slots
    .map(
      (s) =>
        `<li class="tw-articles-slot" data-tw-cat="${attr(s.cat)}" data-tw-slug="${attr(s.slug)}"` +
        (s.note ? ` data-tw-note="${attr(s.note)}"` : '') +
        `><a href="/${attr(s.cat)}/${attr(encodeURIComponent(s.slug))}">${attr(s.slug)}</a></li>`,
    )
    .join('');
  return `<div class="tw-articles" data-tw-form="${block.form}"><ul class="tw-articles-slots">${items}</ul></div>`;
}

// 佔位的形狀是上面 placeholder() 固定吐的，用「一到多個完整 slot」精準比對（同 article-embeds.ts）
const BLOCK_RE =
  /<div class="tw-articles" data-tw-form="(feature|rail|list)"><ul class="tw-articles-slots">((?:<li class="tw-articles-slot"[^>]*><a [^>]*>[^<]*<\/a><\/li>)+)<\/ul><\/div>/g;
const SLOT_RE =
  /<li class="tw-articles-slot" data-tw-cat="([^"]*)" data-tw-slug="([^"]*)"(?: data-tw-note="([^"]*)")?><a [^>]*>[^<]*<\/a><\/li>/g;

/** 渲染後的 HTML → 字串段與文章區塊交錯的陣列。沒有區塊時回傳單一字串段。 */
export function splitArticleBlocks(html: string): ArticlesPart[] {
  if (!html.includes('class="tw-articles"')) return [{ kind: 'html', html }];
  const parts: ArticlesPart[] = [];
  let last = 0;
  for (const m of html.matchAll(BLOCK_RE)) {
    const before = html.slice(last, m.index);
    if (before) parts.push({ kind: 'html', html: before });
    last = m.index! + m[0].length;
    const slots: ArticlesSlot[] = [];
    for (const sm of m[2].matchAll(SLOT_RE)) {
      const note = sm[3] ? unattr(sm[3]) : '';
      slots.push({
        cat: unattr(sm[1]),
        slug: unattr(sm[2]),
        ...(note ? { note } : {}),
      });
    }
    parts.push({
      kind: 'block',
      block: { form: m[1] as ArticlesForm, slots },
    });
  }
  const tail = html.slice(last);
  if (tail) parts.push({ kind: 'html', html: tail });
  return parts;
}

const widget: TravelWidget = {
  kind: 'tw-articles',
  render(body) {
    const block = parseArticlesBody(body);
    return block.slots.length ? placeholder(block) : '';
  },
};
export default widget;
