/**
 * categories.mjs — 文章分類的單一真相：URL 小寫 slug → knowledge/ 資料夾名。
 *
 * 為什麼要有這份：2026-12-02 全庫盤點量到同一張表約 48 份，已經分成五種版本
 * （有沒有 about、有沒有 politics、多一個 Resources、甚至寫成 Economics），
 * 每次新增分類都要猜要改哪幾處。從這份開始收斂：新程式一律 import 這裡，
 * 舊的照 reports/design-embed-modules-2026-12-02.md §九 分批遷移。
 * 某處刻意不要 about 或 politics，就從這份過濾（CONTENT_CATEGORIES 等），不另寫一份。
 *
 * 分類的顯示名、顏色、圖示仍住 src/utils/categoryConfig.ts（要 i18n）；這裡只放
 * 「slug ↔ 資料夾」這個 build 腳本與 Astro 都需要、又不需要翻譯的對照。
 * 純 JS：node 腳本、Astro、瀏覽器端都能 import。
 */

/**
 * 全部 14 個分類，順序即站上慣用順序（about 在最前）。
 * 型別刻意放寬成 string 索引：呼叫端多半拿網址或資料夾字串來查，查不到就退回原值。
 * @type {Readonly<Record<string, string>>}
 */
export const CATEGORY_FOLDERS = Object.freeze({
  about: 'About',
  history: 'History',
  geography: 'Geography',
  culture: 'Culture',
  food: 'Food',
  art: 'Art',
  music: 'Music',
  technology: 'Technology',
  nature: 'Nature',
  people: 'People',
  society: 'Society',
  economy: 'Economy',
  lifestyle: 'Lifestyle',
  politics: 'Politics',
});

/**
 * 內容分類：不含 about（關於 Taiwan.md 自己的頁面，不進「最新」「隨機」這類內容清單）。
 * @type {Readonly<Record<string, string>>}
 */
export const CONTENT_CATEGORY_FOLDERS = Object.freeze(
  Object.fromEntries(
    Object.entries(CATEGORY_FOLDERS).filter(([slug]) => slug !== 'about'),
  ),
);

/**
 * 照指定順序取出分類表，給「走訪順序會進輸出」的地方用（例如搜尋索引的文件編號）。
 * 順序由呼叫端決定，但清單必須剛好涵蓋共用表（扣掉 exclude）：少一類或多一類都直接丟錯，
 * 新增分類時建置會當場叫，不會像舊抄本一樣靜默漏掉。
 * @param {readonly string[]} order
 * @param {{ exclude?: readonly string[] }} [opts]
 * @returns {Record<string, string>}
 */
export function categoryFoldersInOrder(order, { exclude = [] } = {}) {
  const expected = Object.keys(CATEGORY_FOLDERS).filter(
    (slug) => !exclude.includes(slug),
  );
  const missing = expected.filter((slug) => !order.includes(slug));
  const extra = order.filter((slug) => !expected.includes(slug));
  if (missing.length || extra.length || order.length !== expected.length) {
    throw new Error(
      `categoryFoldersInOrder: 順序清單跟 src/config/categories.mjs 對不上（缺 ${missing.join(',') || '無'}；多 ${extra.join(',') || '無'}）`,
    );
  }
  return Object.fromEntries(
    order.map((slug) => [slug, CATEGORY_FOLDERS[slug]]),
  );
}

/**
 * 資料夾名 → slug（'People' → 'people'）。
 * @type {Readonly<Record<string, string>>}
 */
export const FOLDER_TO_CATEGORY = Object.freeze(
  Object.fromEntries(
    Object.entries(CATEGORY_FOLDERS).map(([slug, folder]) => [folder, slug]),
  ),
);
