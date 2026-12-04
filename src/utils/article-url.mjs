/**
 * article-url.mjs — 文章網址的單一寫法。
 *
 * 2026-12-02 盤點量到約 22 處各自拼文章網址，編碼與結尾斜線各不相同
 * （reports/design-embed-modules-2026-12-02.md §九）。新程式一律用這裡；
 * 舊的分批遷移。純 JS：node、Astro、瀏覽器都能用。
 */

/**
 * 讀者看的網址：slug percent-encode、結尾帶斜線、zh-TW 沒有語言前綴。
 * articleHref('en', 'people', 'lin-yu-chia') → '/en/people/lin-yu-chia/'
 */
export function articleHref(lang, category, slug) {
  const enc = encodeURIComponent(slug);
  return lang === 'zh-TW'
    ? `/${category}/${enc}/`
    : `/${lang}/${category}/${enc}/`;
}

/**
 * 內部對照用的 key（content-dates.json 等）：slug 不編碼、結尾帶斜線。
 * articleKey('zh-TW', 'art', '台灣國樂') → '/art/台灣國樂/'
 */
export function articleKey(lang, category, slug) {
  return lang === 'zh-TW'
    ? `/${category}/${slug}/`
    : `/${lang}/${category}/${slug}/`;
}
