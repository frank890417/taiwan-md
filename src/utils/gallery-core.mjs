/**
 * gallery-core.mjs — 圖庫頁（/gallery）收哪些圖。
 *
 * 圖庫把文章封面集中展示，離開了原文脈絡，所以合理使用的圖不能進來。判定採
 * 「寫得明確才收」：授權文字要整句對上下面的清單，看不懂的一律排除，不猜。
 * （孢子發文圖用的 photoAllowed（scripts/tools/lib/card-photo.mjs）是「含有開放授權字樣就行」，比這裡寬，兩者不要合併；文章分享圖不看授權。）
 *
 * 授權資料只認中文原文的 frontmatter：約三成譯文還沒帶上這幾欄。
 *
 * 純 .mjs：Astro 頁面、報告工具（scripts/tools/gallery-report.mjs）與測試共用。
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CONTENT_CATEGORY_FOLDERS } from '../config/categories.mjs';
import { safeMatter } from './article-summary-core.mjs';

/** 排除原因（報告用）。 */
export const EXCLUDE_REASONS = Object.freeze({
  'no-image': '沒有封面圖',
  'missing-fields': '授權欄位不完整（作者、授權、出處缺一）',
  'fair-use': '合理使用或授權還在確認',
  unclear: '授權寫得不明確（沒有版本、只寫 Attribution、要看原頁）',
  restricted: '授權限制商用或改作（NC／ND）',
  'file-missing': '圖檔不在站內',
  conflict: '同一張圖在別篇被標成不能收的授權',
});

const FAIR_USE =
  /fair[\s-]*use|fair[\s-]*dealing|合理使用|editorial commentary|確認中|all rights reserved|版權所有|著作權所有/i;

/**
 * 授權文字 → 圖庫顯示用的授權，或排除原因。
 * kind：cc／pd／gov。label 是 null 時由頁面依語言取字（公有領域、政府開放資料）。
 * @param {unknown} raw
 * @returns {{ok: true, kind: 'cc'|'pd'|'gov', label: string|null, url: string|null} | {ok: false, reason: string}}
 */
export function classifyLicense(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return { ok: false, reason: 'missing-fields' };
  if (FAIR_USE.test(s)) return { ok: false, reason: 'fair-use' };
  if (/\b(?:NC|ND)\b|非商業|禁止改作/i.test(s))
    return { ok: false, reason: 'restricted' };

  const cc = s.match(/^CC[ -]BY(-SA)?[ -](\d\.\d)(?: (TW))?$/i);
  if (cc) {
    const by = cc[1] ? 'by-sa' : 'by';
    const tw = cc[3] ? ' TW' : '';
    return {
      ok: true,
      kind: 'cc',
      label: `CC ${by.toUpperCase()} ${cc[2]}${tw}`,
      url: `https://creativecommons.org/licenses/${by}/${cc[2]}/${tw ? 'tw/' : ''}`,
    };
  }
  if (/^CC0(?: 1\.0)?(?: (?:Public Domain|公有領域))?$/i.test(s))
    return {
      ok: true,
      kind: 'cc',
      label: 'CC0 1.0',
      url: 'https://creativecommons.org/publicdomain/zero/1.0/',
    };
  // 括號裡只收已知的補充說明，不然「Public domain（美國境內）」這種但書會被放過
  if (
    /^(?:公有領域 \(Public domain\)|(?:Public domain|公有領域|公眾領域)(?:\s*[（(](?:NASA|PD-[\w-]+)[）)])?)$/i.test(
      s,
    )
  )
    return { ok: true, kind: 'pd', label: null, url: null };
  // 「依原來源頁授權」等於沒寫是哪一種
  if (/依原來源頁/.test(s)) return { ok: false, reason: 'unclear' };
  if (/\bOGDL\b/i.test(s))
    return {
      ok: true,
      kind: 'gov',
      label: null,
      url: 'https://data.gov.tw/license',
    };
  if (/政府(?:網站)?資料開放宣告|政府開放授權/.test(s))
    return { ok: true, kind: 'gov', label: null, url: null };
  return { ok: false, reason: 'unclear' };
}

/**
 * @typedef {{key: string, category: string, slug: string, title: string,
 *   image: string, imageAlt: string, credit: string, license: string, source: string}} GallerySource
 * @typedef {GallerySource & {kind: 'cc'|'pd'|'gov', licenseLabel: string|null, licenseUrl: string|null}} GalleryItem
 */

/**
 * 逐篇判定。fileExists 由呼叫端給，測試不必碰檔案。
 * @param {GallerySource[]} sources
 * @param {(image: string) => boolean} fileExists
 * @returns {{items: GalleryItem[], excluded: (GallerySource & {reason: string})[]}}
 */
export function selectGallery(sources, fileExists) {
  /** @type {GalleryItem[]} */
  const passed = [];
  const excluded = [];
  const blocked = new Set();
  for (const s of sources) {
    const lic = classifyLicense(s.license);
    let reason = '';
    if (!s.image) reason = 'no-image';
    // 合理使用先判：有人把它寫在作者欄，不能因為授權欄寫了 CC 就放行
    else if (FAIR_USE.test(`${s.credit} ${s.license}`)) reason = 'fair-use';
    else if (!s.credit || !s.license || !/^https?:\/\/\S/.test(s.source))
      reason = 'missing-fields';
    else if (!lic.ok) reason = lic.reason;
    else if (!s.image.startsWith('/') || !fileExists(s.image))
      reason = 'file-missing';
    if (reason) {
      excluded.push({ ...s, reason });
      // 欄位沒填完只是漏寫；明確標成不能收的圖，換一篇文章也不能收
      if (['fair-use', 'restricted'].includes(reason)) blocked.add(s.image);
    } else if (lic.ok) {
      passed.push({
        ...s,
        kind: lic.kind,
        licenseLabel: lic.label,
        licenseUrl: lic.url,
      });
    }
  }
  const items = [];
  for (const p of passed) {
    if (blocked.has(p.image)) excluded.push({ ...p, reason: 'conflict' });
    else items.push(p);
  }
  return { items, excluded };
}

/**
 * 同一張圖被幾篇文章共用時只留第一篇（挑完語言再去重，才不會留到沒有譯文的那篇）。
 * @template {{image: string}} T
 * @param {T[]} items
 * @returns {T[]}
 */
export function dedupeByImage(items) {
  const seen = new Set();
  return items.filter((i) => !seen.has(i.image) && seen.add(i.image));
}

/** 讀 13 個主題的中文原文。key 跟譯文的 translatedFrom 同寫法（'Food/珍珠奶茶.md'）。 */
export function loadGallerySources(root = process.cwd()) {
  const str = (v) => (v == null ? '' : String(v).trim());
  /** @type {GallerySource[]} */
  const out = [];
  for (const [category, folder] of Object.entries(CONTENT_CATEGORY_FOLDERS)) {
    const dir = join(root, 'knowledge', folder);
    for (const file of readdirSync(dir).sort()) {
      if (!file.endsWith('.md') || file.startsWith('_')) continue;
      const { data } = safeMatter(readFileSync(join(dir, file), 'utf8'));
      const slug = file.slice(0, -3);
      out.push({
        key: `${folder}/${file}`.normalize('NFC'),
        category,
        slug,
        title: str(data.title) || slug,
        image: str(data.image),
        imageAlt: str(data.imageAlt),
        credit: str(data.imageCredit),
        license: str(data.imageLicense),
        source: str(data.imageSource),
      });
    }
  }
  return out;
}

export function loadGallery(root = process.cwd()) {
  return selectGallery(loadGallerySources(root), (image) =>
    existsSync(join(root, 'public', image)),
  );
}

/** 收了幾張、排除幾張與原因。 */
export function summarizeGallery({ items, excluded }) {
  const unique = dedupeByImage(items).length;
  const by = {};
  for (const e of excluded) by[e.reason] = (by[e.reason] || 0) + 1;
  const lines = [
    `[gallery] ${items.length + excluded.length} 篇文章：收 ${unique} 張（${items.length} 篇，共用同圖的 ${items.length - unique} 篇不重複列），排除 ${excluded.length} 篇`,
  ];
  for (const [reason, label] of Object.entries(EXCLUDE_REASONS))
    if (by[reason]) lines.push(`[gallery]   ${by[reason]} 篇：${label}`);
  return lines.join('\n');
}
