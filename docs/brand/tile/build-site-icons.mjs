// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
//
// 全站圖示換成花磚標誌（12/04 21:4x 哲宇：「左上角小logo跟favicon都可以順便換一換了」）。
// 照識別手冊〈應用・App 與分頁〉：分頁用 16 px 凍結版、32 平塗、64 以上渲染版；App 圖示整片就是磚。
//   public/favicon.svg              16 凍結版，淺色系統用淺色預設、深色系統用深色預設（svg 裡的 prefers-color-scheme）
//   public/favicon.ico              16（凍結版）、32 與 48（平塗版），淺色預設
//   public/apple-touch-icon*.png    渲染版 mark-light-1024 縮到各尺寸，不透明
// 不動 public/favicon.png：OG 圖產生器（scripts/core/generate-og-images.mjs）讀它，換了會讓全站分享圖重產，另案處理。
// 上游：build-brand-v3.mjs 產的 public/brand/tile/taiwanmd-tile-{16,32}{,-dark}.svg 與 bake 出的 render/mark-light-1024.png。
// 用法：node docs/brand/tile/build-site-icons.mjs（需要 python3 + Pillow 寫 ico）
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const require = createRequire(import.meta.url);
const sharp = require('sharp'); // worktree 往上找得到主工作目錄的 node_modules（同 bake.mjs）
const PUB = path.join(ROOT, 'public');
const TILE = path.join(PUB, 'brand/tile');

// ── favicon.svg：兩個預設疊在一起，依系統深淺切換 ──
const inner = (f) =>
  fs
    .readFileSync(path.join(TILE, f), 'utf8')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');
const svg =
  '<svg viewBox="0 0 100 100" width="16" height="16" xmlns="http://www.w3.org/2000/svg">' +
  '<style>.d{display:none}@media (prefers-color-scheme: dark){.l{display:none}.d{display:inline}}</style>' +
  `<g class="l">${inner('taiwanmd-tile-16.svg')}</g>` +
  `<g class="d">${inner('taiwanmd-tile-16-dark.svg')}</g>` +
  '</svg>\n';
fs.writeFileSync(path.join(PUB, 'favicon.svg'), svg);

// ── favicon.ico：16 用凍結版，32、48 用平塗版 ──
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'twmd-ico-'));
const raster = async (f, px, out) =>
  sharp(path.join(TILE, f), { density: 72 * Math.max(1, (px / 16) * 4) })
    .resize(px, px)
    .png()
    .toFile(path.join(tmp, out));
await raster('taiwanmd-tile-16.svg', 16, 'i16.png');
await raster('taiwanmd-tile-32.svg', 32, 'i32.png');
await raster('taiwanmd-tile-32.svg', 48, 'i48.png');
execFileSync('python3', [
  '-c',
  `from PIL import Image
a=[Image.open(r'${tmp}/i%d.png'%s).convert('RGBA') for s in (48,32,16)]
a[0].save(r'${path.join(PUB, 'favicon.ico')}', format='ICO', sizes=[(48,48),(32,32),(16,16)], append_images=a[1:])`,
]);

// ── apple-touch-icon：渲染版縮到各尺寸，不透明 ──
const SRC = path.join(TILE, 'render/mark-light-1024.png');
const touch = fs
  .readdirSync(PUB)
  .filter((f) => /^apple-touch-icon.*\.png$/.test(f));
for (const f of touch) {
  const m = f.match(/(\d+)x\1/);
  const px = m ? +m[1] : 256; // 沒標尺寸的兩個沿用原本的 256
  await sharp(SRC)
    .resize(px, px, { kernel: 'lanczos3' })
    .flatten({ background: '#134d41' })
    .png()
    .toFile(path.join(PUB, f));
}
console.log(
  `favicon.svg、favicon.ico（16/32/48）、apple-touch-icon ${touch.length} 張`,
);
