// 紙紋：Paper001（ambientCG，CC0）的顏色貼圖明暗 × 法線貼圖打左上光，輸出灰階、平均約 0.96 的 multiply 圖。
// 用法：node docs/brand/paper/grain.mjs <解壓後的 Paper001_1K-JPG 資料夾> public/brand/paper/paper-grain.webp [強度，預設 2.4] [濃淡，預設 0.7]
// 濃淡：每一點離白色的距離乘上這個倍數。1＝第一版；20:3x 哲宇「背景的紙材質淡30%」→ 0.7。
// 來源與授權：README.md（同資料夾）。2026-12-04 首頁四展廳那段換紙的材質時做的。
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const [dir, out, gain = '2.4', fade = '0.7'] = process.argv.slice(2);
const G = +gain,
  F = +fade;
const c = await sharp(`${dir}/Paper001_1K-JPG_Color.jpg`)
  .greyscale()
  .raw()
  .toBuffer({ resolveWithObject: true });
const n = await sharp(`${dir}/Paper001_1K-JPG_NormalGL.jpg`)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = c.info,
  N = W * H;
const L = [-0.45, 0.45, 0.77],
  ln = Math.hypot(...L);
const lum = new Float32Array(N),
  sh = new Float32Array(N);
let ml = 0,
  ms = 0;
for (let i = 0; i < N; i++) {
  lum[i] = c.data[i] / 255;
  ml += lum[i];
  const nx = n.data[i * 3] / 127.5 - 1,
    ny = n.data[i * 3 + 1] / 127.5 - 1,
    nz = n.data[i * 3 + 2] / 127.5 - 1;
  sh[i] = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / ln);
  ms += sh[i];
}
ml /= N;
ms /= N;
const o = Buffer.alloc(N);
let sum = 0,
  sq = 0;
for (let i = 0; i < N; i++) {
  const g = (lum[i] / ml) * (0.55 + 0.45 * (sh[i] / ms)); // 纖維的明暗＋紙面起伏
  const v0 = Math.min(1, Math.max(0, 0.965 + G * 0.5 * (g - 1)));
  const v = 1 - F * (1 - v0); // 淡一點：離白色的距離縮成 F 倍
  o[i] = Math.round(v * 255);
  sum += v;
  sq += v * v;
}
const mean = sum / N;
console.log(
  'mean',
  mean.toFixed(3),
  'sd',
  Math.sqrt(sq / N - mean * mean).toFixed(4),
);
await sharp(o, { raw: { width: W, height: H, channels: 1 } })
  .webp({ quality: 82 })
  .toFile(out);
