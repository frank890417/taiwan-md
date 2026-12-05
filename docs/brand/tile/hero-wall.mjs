// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
//
// 首頁主視覺的花磚牆成品圖（2026-12-05）
//   12/05 13:08 哲宇：「有可能渲染漸層深色的花磚嗎～（每塊越來越深(? 但都是以現在那個漸層色去做規劃」
//   13:38 看完三個方向選了「沉進夜色」：「漸層的那個我覺得可以！」
//   牆是 bake.mjs 燒的 hero-deep.webp（20×8，每排的釉色對準首頁漸層在那個高度的顏色，lib/family-wall.mjs 的 deepWall）。
//   這支把它做成首頁用的圖：最下面一排完整，往上每排只留一截透明度，上面兩排整排拿掉（反正看不到）。
//   透明度的分界切在磚縫上（照透明度量出牆的上下緣，八等分），所以是一片一片、一排一排地淡進漸層。
//
// 用法：node docs/brand/tile/hero-wall.mjs
//   輸出四張，都從牆的正中間往兩邊裁（首頁背景置中靠底、高度撐滿，螢幕越寬看到越多欄）：
//     hero-wall-s.webp   1320 寬：螢幕寬不到 480px
//     hero-wall-m.webp   2160 寬：480–767px
//     hero-wall.webp     4300 寬：768–1920px
//     hero-wall-xl.webp  整面：1921px 以上
//   （分界跟著 Tailwind 4 的 max-[480px]、max-[768px]：寫的是「小於」，不含等於）
//   寬度怎麼算：每排 334 像素，首頁一排在桌機 152px、手機 124px 高，
//   所以桌機一個 CSS 像素對 2.2 個檔案像素、手機 2.7 個；各檔寬度＝該級距最寬的螢幕 × 這個倍數。
//   這張在首屏，可能是最大內容繪製（LCP）的那個元素，所以分級載入，品質 76（1:1 跟 84 並排看不出差）。
//   牆重燒之後重跑一次即可，同一張來源會得到同一張輸出。
//   首頁怎麼用：src/components/home/HeroSection.astro（.hero-wall）。改了 ROWS_FROM 或 ALPHA，那邊的 5.94 排高要跟著改。
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(import.meta.url)('sharp');
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../..',
);
const R = path.join(root, 'public/brand/tile/render');
const src = path.join(R, 'hero-deep.webp');
// 每一排（由上到下，第 0–7 排）留多少：最下面一排完整，往上每排淡一截，上面兩排是 0
const ALPHA = [0, 0, 0.03, 0.07, 0.13, 0.24, 0.45, 1];
const ROWS_FROM = ALPHA.findIndex((a) => a > 0); // 2：上面全透明的排不輸出
const INSET = 18; // 左右與下緣往內收，避開牆邊的斜邊與陰影（同 cover-crop）
const CUTS = [
  ['hero-wall-s', 1320],
  ['hero-wall-m', 2160],
  ['hero-wall', 4300],
  ['hero-wall-xl', 0],
]; // 0＝整面

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
const opaqueRow = (y) => {
  let n = 0;
  for (let x = 0; x < W; x++) if (data[(y * W + x) * C + 3] >= 250) n++;
  return n > W / 2;
};
const opaqueCol = (x) => {
  let n = 0;
  for (let y = 0; y < H; y++) if (data[(y * W + x) * C + 3] >= 250) n++;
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
const rowH = (bottom - top + 1) / ALPHA.length;
const grid = (k) => Math.round(top + k * rowH); // 第 k 排的上緣（磚縫）

const box = {
  left: left + INSET,
  top: grid(ROWS_FROM),
  width: right - left + 1 - 2 * INSET,
  height: bottom - INSET + 1 - grid(ROWS_FROM),
};
const out = Buffer.alloc(box.width * box.height * 4);
for (let y = 0; y < box.height; y++) {
  const sy = box.top + y;
  const k = Math.min(ALPHA.length - 1, Math.floor((sy - top) / rowH));
  const a = ALPHA[k];
  for (let x = 0; x < box.width; x++) {
    const s = (sy * W + box.left + x) * C,
      d = (y * box.width + x) * 4;
    out[d] = data[s];
    out[d + 1] = data[s + 1];
    out[d + 2] = data[s + 2];
    out[d + 3] = Math.round(data[s + 3] * a);
  }
}
const img = () =>
  sharp(out, { raw: { width: box.width, height: box.height, channels: 4 } });
const enc = { quality: 76, alphaQuality: 80, effort: 6 };
const made = [];
for (const [name, w] of CUTS) {
  const cw = w ? Math.min(w, box.width) : box.width;
  const f = path.join(R, `${name}.webp`);
  const info = await img()
    .extract({
      left: Math.round((box.width - cw) / 2),
      top: 0,
      width: cw,
      height: box.height,
    })
    .webp(enc)
    .toFile(f);
  made.push(
    `${name}.webp ${cw}×${box.height} ${Math.round(info.size / 1024)}KB`,
  );
}
console.log(
  `牆 ${left}–${right} × ${top}–${bottom}，每排 ${rowH.toFixed(1)} px；輸出第 ${ROWS_FROM}–7 排`,
  box,
  `（${(box.height / rowH).toFixed(2)} 排高）`,
);
console.log(made.join('\n'));
