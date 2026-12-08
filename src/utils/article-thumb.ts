/**
 * article-thumb.ts — 文章卡的小縮圖與封面備援（build 時查 public/ 底下的檔案在不在）。
 *
 * 從兩份現成的寫法抽出來：
 *   - src/components/home/hall-data.ts 的 thumbOf（首頁書頁延伸閱讀）
 *   - src/components/travel/TravelProse.astro 的 rowThumbOf 與 tileHeroOf（旅遊手冊清單列、主打大卡）
 * 規則照抄，沒有改。那兩處之後可以換過來用這支，這次（/timeline 改版）先不動它們。
 *
 * 縮圖路徑規則跟 scripts/tools/article-thumbs.mjs 的 thumbPathOf 一樣，三邊要一起改：
 *   /article-images/<分類>/<檔名>.<點陣副檔名> → /article-images/_thumbs/<分類>/<檔名>.webp（160 px）
 * 分類花磚：public/brand/tile/render/cat-<分類小寫>-256.webp（256）、cat-<分類小寫>.webp（512）、
 * cat-<分類小寫>@2x.webp（1024）。
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const RASTER = /\.(webp|jpe?g|png|avif|gif)$/i;

const publicHas = (p: string) =>
  existsSync(resolve(process.cwd(), 'public', p.replace(/^\//, '')));

const tilePath = (category: string, suffix: string) =>
  `/brand/tile/render/cat-${category.toLowerCase()}${suffix}.webp`;

/**
 * 文章列與頭像的小方縮圖：封面是 /article-images/ 底下的點陣圖、而且 160 px 縮圖版真的存在，
 * 就用縮圖；否則用分類花磚 256 版（存在才給）；都沒有回 { isTile: false }（不畫圖）。
 * 封面放在 /images/ 底下的舊圖、外部網址、SVG 都沒有縮圖版，走花磚。
 */
export function rowThumbOf(
  image: string | undefined,
  category: string,
): { src?: string; isTile: boolean } {
  const img = image || '';
  if (img.startsWith('/article-images/') && RASTER.test(img)) {
    const thumb = img
      .replace(/^\/article-images\//, '/article-images/_thumbs/')
      .replace(RASTER, '.webp');
    if (publicHas(thumb)) return { src: thumb, isTile: false };
  }
  const tile = tilePath(category, '-256');
  return publicHas(tile) ? { src: tile, isTile: true } : { isTile: false };
}

/**
 * 大卡封面：有封面就用封面；沒有就用分類花磚 512 版（存在才給）；都沒有回 { isTile: false }
 * （ArticleCard 會退回分類色漸層加圖示）。空字串當作沒有封面。
 */
export function coverOrTile(
  image: string | undefined,
  category: string,
): { src?: string; isTile: boolean } {
  if (image) return { src: image, isTile: false };
  const tile = tilePath(category, '');
  return publicHas(tile) ? { src: tile, isTile: true } : { isTile: false };
}
