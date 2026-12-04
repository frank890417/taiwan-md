/**
 * 語言碼貼兩次（/frfr/people/x）整族的 301 規則。
 *
 * 逐條名單只補得到已經進 404 排行榜的網址（2026-12-02 單日 4,667 次，進榜的
 * 50 條合計不到兩百次），所以用 `_redirects` 的結尾萬用字元整族接住。
 * 2026-10-13 試過同一個寫法後撤掉，因為當時的 GitHub Pages 不讀 `_redirects`；
 * 2026-11-29 起正式站在 Cloudflare，會讀。
 *
 * 只能寫進 public/_redirects。config/redirects-generated.json 會交給 Astro 當
 * 路由設定，`*` 在那裡不是萬用字元。
 * Cloudflare 對含萬用字元的規則上限是 100 條，一個語言一條。
 */
export function dupLangSplatRules(langCodes) {
  return langCodes.map((code) => `/${code}${code}/* /${code}/:splat 301`);
}
