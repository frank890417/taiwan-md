/**
 * shard.mjs — 嵌入式模組的分片規則（建置端與瀏覽器共用同一支）。
 *
 * scripts/core/build-embed-data.mjs 用它決定每筆資料寫進哪一片，
 * /embed/term/ 殼頁用它算出要抓哪一片。兩端只要有一邊改了，另一邊就抓不到，
 * 所以規則只住這裡（tests/embed-shard.test.mjs 鎖住）。
 *
 * 設計：reports/design-embed-modules-2026-12-02.md §5.2
 */
import { CATEGORY_FOLDERS } from '../../config/categories.mjs';

/** 用語卡分幾片。改這個數字等於所有分片重排，建置會重生，不需要遷移。 */
export const TERM_SHARDS = 32;

/** FNV-1a 32-bit，對 UTF-16 code unit 計算（兩端都是 JS 字串，結果一致）。 */
export function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** 詞條 id → 分片檔名（不含副檔名），例如 '07'。 */
export function termShard(id) {
  return String(fnv1a(String(id).normalize('NFC')) % TERM_SHARDS).padStart(
    2,
    '0',
  );
}

/**
 * 大分類再切幾片：2026-12-02 實測 hi／people 一片 500KB、hi／society 185KB，
 * 切完每片都在 100KB 內（gzip 後約三分之一）。沒列的分類一片。
 * 改這張表只會讓分片重排，建置重生即可。
 */
export const CARD_SPLIT = {
  people: 8,
  society: 2,
  culture: 2,
  geography: 2,
  economy: 2,
  history: 2,
  food: 2,
};

/** 文章 → 分片檔名（不含副檔名），例如 'people-3'、'art'。slug 用解碼後的 NFC 字串。 */
export function cardShard(category, slug) {
  const n = CARD_SPLIT[category] || 1;
  if (n === 1) return category;
  return `${category}-${fnv1a(String(slug).normalize('NFC')) % n}`;
}

/** 文章小卡涵蓋的分類＝全部 14 類（單一真相在 src/config/categories.mjs）。 */
export const CARD_CATEGORIES = CATEGORY_FOLDERS;
