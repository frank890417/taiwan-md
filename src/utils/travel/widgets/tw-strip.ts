/**
 * tw-strip — 花磚收邊列：一排一片高的花磚，滿內容區寬。區塊內容可空（寫了也不讀）：
 *
 *   ```tw-strip
 *   ```
 *
 * 做法比照頁尾 Footer.astro 的 .footer-tiles：同一張 /images/footer-tiles.webp 橫向重複，
 * 高度一片（樣式在 src/styles/travel/strip.css）。純裝飾，aria-hidden。
 * §18.7：全頁只在三處用（封面下、「他們這樣說」之後、「出事了」之前），多了會吵；放幾處由散文決定。
 */
import type { TravelWidget } from '../render-core';

const widget: TravelWidget = {
  kind: 'tw-strip',
  render() {
    return `<div class="tv-strip" aria-hidden="true"></div>`;
  },
};
export default widget;
