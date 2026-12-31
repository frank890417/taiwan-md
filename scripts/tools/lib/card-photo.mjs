// 孢子圖的照片：授權判斷、署名、裁切、花磚牆。方圖與 IG 輪播共用。
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { BRAND_DIR, dataUri } from './card-brand.mjs';

const REPO = resolve(BRAND_DIR, '..', '..');

// 孢子發文圖會裁切、加署名再發到社群，只收授權允許改作的照片。
// 這組規則原本放在文章分享圖產生器，2026-12-30 文章分享圖改成有封面就用之後搬來這裡，判斷一字未改。
const OPEN_LICENSE =
  /CC[ -]?BY(?!.*ND)|CC0|public domain|公有領域|公眾領域|OGDL|開放宣告|開放授權|^attribution/i;
/** 照片能不能裁進孢子發文圖。看不出授權的一律不用。 */
export const photoAllowed = (license) => {
  const s = String(license ?? '').trim();
  return OPEN_LICENSE.test(s) && !/fair use|合理使用|-ND|確認中/i.test(s);
};

/**
 * 文章主圖能不能放上發文圖。回傳 { src } 或 { why }（不能用的理由）。
 * 授權欄空著時看署名欄有沒有寫明（例：「…，荷蘭國家檔案館，CC0」）。
 */
export function usablePhoto(d) {
  if (!d.image?.startsWith?.('/')) return { why: '文章沒有主圖' };
  const license = d.imageLicense || d.imageCredit || '';
  if (!photoAllowed(license))
    return { why: `照片授權不允許改作或沒寫清楚（${license || '空白'}）` };
  const free = /CC0|public domain|公有領域|公眾領域/i.test(license);
  if (!d.imageCredit && !free) return { why: '照片要標示作者但署名欄空著' };
  return { src: `${REPO}/public${d.image}` };
}

/** 圖上的署名行。CC BY 要求註明有沒有改過；發文圖一定會裁。 */
export function creditLine(d) {
  const c = String(d.imageCredit || '').trim();
  const l = String(d.imageLicense || '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .trim();
  const license = l && !c.includes(l) ? `${c ? '，' : ''}${l}` : '';
  return `圖：${c}${license}${/BY/.test(c + l) ? '，經裁切' : ''}`;
}

/** 轉正後的原圖尺寸。 */
export async function photoSize(path) {
  const { width, height, orientation = 1 } = await sharp(path).metadata();
  return orientation > 4 ? { w: height, h: width } : { w: width, h: height };
}

/**
 * 裁成 w×h（輸出兩倍像素），回傳 data URI。
 * focus「50,30」是裁切中心的百分比；沒給就讓 sharp 找細節最多的地方。
 */
export async function photoUri(path, w, h, focus) {
  let img = sharp(path).rotate().flatten({ background: '#ffffff' });
  if (focus) {
    const [fx, fy] = String(focus).split(',').map(Number);
    const size = await photoSize(path);
    const k = Math.max(w / size.w, h / size.h);
    const width = Math.min(size.w, Math.round(w / k));
    const height = Math.min(size.h, Math.round(h / k));
    const at = (total, part, pct) =>
      Math.round(
        Math.min(total - part, Math.max(0, (total * pct) / 100 - part / 2)),
      );
    // 先落成轉正的像素再裁，EXIF 有旋轉的照片座標才對
    img = sharp(await img.toBuffer()).extract({
      left: at(size.w, width, fx),
      top: at(size.h, height, fy),
      width,
      height,
    });
  }
  const buf = await img
    .resize(w * 2, h * 2, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 90 })
    .toBuffer();
  return dataUri(buf, 'image/jpeg');
}

/** 花磚牆，寬 1080 放六片磚（一片 180）。h 取 180 的倍數才不會切斷磚。 */
export const WALL_TILE = 180;
export async function wallUri(h) {
  const px = 240; // 原圖 4800×1920，一片磚 240
  const buf = await sharp(join(BRAND_DIR, 'tile/render/wall-4800.webp'))
    .extract({
      left: px * 4,
      top: px * 2,
      width: px * 6,
      height: Math.round((h / WALL_TILE) * px),
    })
    .jpeg({ quality: 88 })
    .toBuffer();
  return dataUri(buf, 'image/jpeg');
}
