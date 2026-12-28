// 圖檔名與增量建置讀的 manifest 鍵共用同一個名字。
export const termOgKey = (lang, id) =>
  (lang === 'en' ? 'en--' : '') + (id ?? '_overview');
