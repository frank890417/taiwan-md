/**
 * share-url.ts — 分享與複製出去的網址（build 時算，只在 .astro frontmatter 用）。
 *
 * ── 為什麼有這支 ──────────────────────────────────────────────────────────
 * 中文文章的網址帶中文（`/culture/原住民神話/`）。多數社群平台的自動連結只認
 * ASCII：X 的 twitter-text、Threads 都在第一個中文字斷開，後半段變純文字，
 * 卡片退回分類頁（2026-12-10 哲宇轉來的 X 截圖就是這樣）。
 *
 * 2026-12-10 以前，文章側欄與文末的 X／FB／LINE 按鈕把「未編碼的中文網址」只做一次
 * encodeURIComponent 塞進 `url=` 參數。平台解碼一次，拿到的正是原始中文網址，
 * 等於我們自己的分享鈕在替讀者做斷掉的連結；網址也少了結尾斜線，多吃一次 307。
 *
 * ── 輸出規則 ──────────────────────────────────────────────────────────────
 * 1. 中文文章有英文別名（config/article-aliases.json，append-only、凍住不改）時，
 *    分享網址用別名：`https://taiwan.md/culture/taiwan-indigenous-mythology/`。
 *    全 ASCII、看得懂、在每個平台都會整段變成連結。別名頁本身帶該文的 OG／Twitter
 *    卡片欄位，og:url 指回中文 canonical（src/pages/[category]/[slug].astro）。
 * 2. 其他情況（譯文、沒有別名的文章、本來就是 ASCII 的網址）用 canonical：
 *    跟 SEO.astro 的 og:url／canonical 逐字相同（percent-encoded、補結尾斜線）。
 *
 * PREFER_ALIAS 是「預設輸出別名還是編碼網址」的開關，待哲宇決定
 * （reports/share-copy-ux-2026-12-10.md §要哲宇決定的事）。改成 false 就全站退回編碼網址。
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CATEGORY_FOLDERS } from '../config/categories.mjs';
import { recordDep, recordJsonKey, untracked } from './build-deps.ts';

export const SITE_URL = 'https://taiwan.md';
export const PREFER_ALIAS = true;

const ASCII_ONLY = /^[\x20-\x7E]*$/;
// 別名要能原樣貼進貼文：只收網址安全字元。登記檔裡有兩條帶空白的舊別名
// （music/Taiwan Folk Music and Songs 等），貼出去會在空白處斷，遇到就退回編碼網址。
const URL_SAFE_SLUG = /^[A-Za-z0-9._~-]+$/;

/**
 * 路徑或絕對網址 → 跟 canonical 同一種寫法的絕對網址。
 * 先解碼再編碼一次：傳原始中文或已編碼的都得到同一個結果，不會出現 %25E5 這種雙重編碼。
 */
export function canonicalUrl(pathOrUrl: string): string {
  let p = pathOrUrl;
  if (/^https?:\/\//.test(p)) p = new URL(p).pathname;
  let decoded = p;
  try {
    decoded = decodeURI(p);
  } catch {
    /* 含不合法的 % 序列就照原樣編碼 */
  }
  if (!decoded.startsWith('/')) decoded = `/${decoded}`;
  if (!decoded.endsWith('/')) decoded = `${decoded}/`;
  return SITE_URL + encodeURI(decoded);
}

// 中文文章「<Folder>/<中文檔名>」→ 別名 key「<category-slug>/<alias-slug>」。
// module scope 快取：.astro frontmatter 每頁重跑，快取放這裡才不會每頁重讀檔。
let _aliasByTarget: Map<string, string> | null = null;

function aliasByTarget(): Map<string, string> {
  if (_aliasByTarget) return _aliasByTarget;
  // 建快取時讀到的檔記到群組，不記在第一個觸發的那一頁（src/utils/build-deps.ts）。
  _aliasByTarget = untracked('share-url:article-aliases', buildAliasMap);
  return _aliasByTarget;
}

function buildAliasMap(): Map<string, string> {
  const map = new Map<string, string>();
  try {
    const registry: Record<string, string> = JSON.parse(
      readFileSync(
        resolve(process.cwd(), 'config/article-aliases.json'),
        'utf-8',
      ),
    );
    const folders = CATEGORY_FOLDERS as Record<string, string>;
    for (const [key, target] of Object.entries(registry)) {
      const slashAt = key.indexOf('/');
      if (slashAt < 0) continue;
      const catSlug = key.slice(0, slashAt);
      const aliasSlug = key.slice(slashAt + 1);
      const folder = folders[catSlug];
      // 跟 [slug].astro 發別名頁的條件對齊：分類要認得、別名不能撞到另一篇真實文章。
      if (!folder || !URL_SAFE_SLUG.test(aliasSlug)) continue;
      const collidesWith = `${folder}/${aliasSlug}`;
      if (
        collidesWith !== target &&
        existsSync(resolve(process.cwd(), 'knowledge', `${collidesWith}.md`))
      ) {
        continue;
      }
      if (!map.has(target)) map.set(target, key);
    }
  } catch {
    // 登記檔讀不到就全部退回 canonical，不擋 build（fork 剛 clone 時常見）。
  }
  return map;
}

/**
 * 文章頁的分享網址。
 * @param lang     頁面語言（zh-TW 是不帶前綴的預設語言）
 * @param category 分類 slug（culture、people⋯）
 * @param slug     路由上的 slug（中文文章是中文檔名，譯文是英文 slug）
 */
export function articleShareUrl(
  lang: string,
  category: string,
  slug: string,
): string {
  const prefix = lang === 'zh-TW' ? '' : `/${lang}`;
  const canonical = canonicalUrl(`${prefix}/${category}/${slug}/`);
  if (lang !== 'zh-TW' || !PREFER_ALIAS || ASCII_ONLY.test(slug)) {
    return canonical;
  }
  const folder = (CATEGORY_FOLDERS as Record<string, string>)[category];
  if (!folder) return canonical;
  const alias = aliasByTarget().get(`${folder}/${slug.normalize('NFC')}`);
  // 頁面輸入帳：查到就記那一筆；沒查到，整份登記檔有變（補了別名）都可能改答案。
  if (alias) recordJsonKey('config/article-aliases.json', alias);
  else recordDep('config/article-aliases.json');
  return alias ? `${SITE_URL}/${alias}/` : canonical;
}

// ── 用語頁 ──────────────────────────────────────────────────────────────────
// 詞條 id → 別名 key「terminology/<alias-slug>」。登記檔 config/terminology-aliases.json，
// 產生器 scripts/core/generate-terminology-aliases.mjs（同樣只增不改）。
let _termAliasById: Map<string, string> | null = null;

function termAliasById(): Map<string, string> {
  if (_termAliasById) return _termAliasById;
  _termAliasById = untracked('share-url:terminology-aliases', () => {
    const map = new Map<string, string>();
    try {
      const registry: Record<string, string> = JSON.parse(
        readFileSync(
          resolve(process.cwd(), 'config/terminology-aliases.json'),
          'utf-8',
        ),
      );
      for (const [key, id] of Object.entries(registry)) {
        const slug = key.slice('terminology/'.length);
        if (!key.startsWith('terminology/') || !URL_SAFE_SLUG.test(slug)) {
          continue;
        }
        if (!map.has(id)) map.set(id, key);
      }
    } catch {
      // 登記檔讀不到就退回 canonical，不擋 build。
    }
    return map;
  });
  return _termAliasById;
}

/** 用語頁的分享網址：中文詞條有英文別名就送別名，其餘送編碼後的 canonical。 */
export function termShareUrl(id: string): string {
  const canonical = canonicalUrl(`/terminology/${id}/`);
  if (!PREFER_ALIAS || ASCII_ONLY.test(id)) return canonical;
  const alias = termAliasById().get(id);
  if (alias) recordJsonKey('config/terminology-aliases.json', alias);
  else recordDep('config/terminology-aliases.json');
  return alias ? `${SITE_URL}/${alias}/` : canonical;
}
