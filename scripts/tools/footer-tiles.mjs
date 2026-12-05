#!/usr/bin/env node
/**
 * footer-tiles.mjs — 從展廳封面那面花磚牆裁一排，給全站頁尾上緣用。
 *
 * 2026-12-04 花磚識別 v3（首頁方案第 5 節；哲宇 20:29「footer 頁底有一條花磚蠻美的」）。
 * 頁尾每一頁都載，不能載 534 KB 的整面牆，所以裁一排、縮到高 176px 另存一張小圖。
 *
 * 用法：
 *   node scripts/tools/footer-tiles.mjs            # 預設第 4 排（index 3）
 *   node scripts/tools/footer-tiles.mjs --row 5    # 換一排（0–7）
 *
 * 來源：public/brand/tile/render/wall-cover.webp（花磚線烘焙產線的輸出，20×8 片，
 *       docs/brand/tile/cover-crop.mjs 裁掉透明邊）。大牆重燒後重跑一次。
 * 輸出：public/images/footer-tiles.webp（Footer.astro 的 .footer-tiles 讀這張）。
 *       另從 wall-cover@2x.webp 裁同一排、高 352px 存 footer-tiles@2x.webp，給 1680px 以上的 Retina
 *       （12/05 哲宇：「首頁有用到花磚的地方看起來解析度不夠」；磚邊長 5.2vw，1920 寬時 176px 只有 1.76 倍）。
 *       放在 public/brand/ 以外，是因為那個目錄由花磚線的烘焙產線管；要搬進
 *       public/brand/tile/render/，只改這裡的 OUT 與 Footer.astro 的 url 兩處。
 *
 * 預設第 4 排：那一排沒有台灣島的標誌磚，不會有裁到一半的島搶走注意力（看圖挑的）。
 * 右端與左端的角花對不起來，所以頁尾不讓它重複（CSS 的磚邊長讓二十片永遠比視窗寬）。
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const sharp = createRequire(resolve(ROOT, 'package.json'))('sharp');

const SRC = resolve(ROOT, 'public/brand/tile/render/wall-cover.webp');
const OUT = resolve(ROOT, 'public/images/footer-tiles.webp');
const SRC2X = resolve(ROOT, 'public/brand/tile/render/wall-cover@2x.webp');
const OUT2X = resolve(ROOT, 'public/images/footer-tiles@2x.webp');
const ROWS = 8;
const HEIGHT = 176;

const rowArg = process.argv.indexOf('--row');
const row = rowArg > -1 ? Number(process.argv[rowArg + 1]) : 3;
if (!Number.isInteger(row) || row < 0 || row >= ROWS) {
  console.error(`--row 要是 0–${ROWS - 1} 的整數`);
  process.exit(1);
}

async function cut(src, out, outHeight) {
  const { width: W, height: H } = await sharp(src).metadata();
  const top = Math.round((row * H) / ROWS);
  const height = Math.round(((row + 1) * H) / ROWS) - top;
  await sharp(src)
    .extract({ left: 0, top, width: W, height })
    .resize({ height: outHeight })
    .webp({ quality: 82 })
    .toFile(out);
  const meta = await sharp(out).metadata();
  console.log(
    `footer-tiles: 第 ${row + 1} 排（${W}×${H} 的 y=${top}..${top + height}）→ ${out.replace(ROOT + '/', '')} ${meta.width}×${meta.height}`,
  );
}
await cut(SRC, OUT, HEIGHT);
await cut(SRC2X, OUT2X, HEIGHT * 2);
