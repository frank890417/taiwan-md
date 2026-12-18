/**
 * 同一頁裡第幾個小工具的編號，給 label 的 for 與 input 的 id 配對用。
 *
 * 編號記在 Astro.locals（每一頁各自一份），所以同一頁每次建置都拿到同樣的 id。
 * 以前的兩種寫法都會讓「同一個 commit 建兩次，HTML 不一樣」：
 *   - Math.random()：每次建置都不同；
 *   - 模組層計數器：值取決於這個行程先建了哪些頁。
 * 產物不穩定就沒辦法逐位元組驗證「只重建有變的頁」
 * （reports/incremental-build-2026-12-19.md）。
 */
export function pageUid(astro: { locals: object }, prefix: string): string {
  const locals = astro.locals as { __twmdUid?: number };
  locals.__twmdUid = (locals.__twmdUid ?? 0) + 1;
  return `${prefix}${locals.__twmdUid}`;
}
