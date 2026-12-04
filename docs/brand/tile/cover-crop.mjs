// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
//
// 首頁展廳封面用的牆（2026-12-04）
//   wall-2400.webp 是 /brand 手冊上那張 20×8 大牆，四周留一圈透明邊給陰影。
//   拿來當封面底圖時，那圈透明邊會變成牆上方一條空白（20:14 哲宇：「這邊上面有奇怪的padding」）。
//   這支照透明度找出牆本身的範圍，再往內收幾像素避開邊上的陰影與斜邊，存成 wall-cover.webp。
//
// 用法：node docs/brand/tile/cover-crop.mjs [來源] [輸出] [內縮像素，預設 6]
//   預設來源 public/brand/tile/render/wall-2400.webp → public/brand/tile/render/wall-cover.webp
//   大牆重燒之後重跑一次即可，同一張來源會得到同一張輸出。
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(import.meta.url)('sharp');
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../..',
);
const src =
  process.argv[2] ?? path.join(root, 'public/brand/tile/render/wall-2400.webp');
const out =
  process.argv[3] ??
  path.join(root, 'public/brand/tile/render/wall-cover.webp');
const inset = Number(process.argv[4] ?? 6);

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
const alpha = (x, y) => data[(y * W + x) * C + 3];
// 一整列（行）超過一半是不透明的，才算進牆裡；陰影是半透明的，不會被算進去
const opaqueRow = (y) => {
  let n = 0;
  for (let x = 0; x < W; x++) if (alpha(x, y) >= 250) n++;
  return n > W / 2;
};
const opaqueCol = (x) => {
  let n = 0;
  for (let y = 0; y < H; y++) if (alpha(x, y) >= 250) n++;
  return n > H / 2;
};
let top = 0,
  bottom = H - 1,
  left = 0,
  right = W - 1;
while (!opaqueRow(top)) top++;
while (!opaqueRow(bottom)) bottom--;
while (!opaqueCol(left)) left++;
while (!opaqueCol(right)) right--;

const box = {
  left: left + inset,
  top: top + inset,
  width: right - left + 1 - 2 * inset,
  height: bottom - top + 1 - 2 * inset,
};
await sharp(src)
  .extract(box)
  .flatten({ background: '#f7f5f0' })
  .webp({ quality: 86 })
  .toFile(out);
console.log(`${path.relative(root, src)} → ${path.relative(root, out)}`, box);
