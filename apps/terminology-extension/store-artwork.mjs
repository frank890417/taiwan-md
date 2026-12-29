import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

// 圖示＝Taiwan.md App 的台灣花磚；宣傳圖＝用語頁的 og 預覽圖。
const render = '../../public/brand/tile/render/';
const svg = (w, h, body) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`,
  );

async function tile(size, radius) {
  return sharp(await readFile(render + 'mark-light-1024.png'))
    .resize(size, size, { kernel: 'lanczos3' })
    .ensureAlpha()
    .composite([
      {
        input: svg(
          size,
          size,
          `<rect width="${size}" height="${size}" rx="${radius}"/>`,
        ),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();
}

// 商店的 128 圖示四周留 16px 透明邊；工具列尺寸滿版，才看得清楚。
async function icon(size) {
  if (size !== 128) return tile(size, Math.round(size * 0.16));
  return sharp(await tile(96, 16))
    .extend({
      top: 16,
      bottom: 16,
      left: 16,
      right: 16,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
}

// 用語頁 og 預覽圖的裁切：文字與標誌都在框內，不另外加東西。
async function promo(width, height, crop) {
  await sharp(await readFile('store/og-terminology.png'))
    .extract(crop)
    .resize(width, height, { kernel: 'lanczos3' })
    .flatten({ background: '#122a24' })
    .png()
    .toFile(`store/promo-${width}x${height}.png`);
}

export async function storeArtwork() {
  await writeFile('store/icon-chrome-128.png', await icon(128));
  await writeFile('store/logo-edge-300.png', await tile(300, 48));
  await promo(440, 280, { left: 105, top: 0, width: 990, height: 630 });
  await promo(1400, 560, { left: 0, top: 36, width: 1200, height: 480 });

  return Object.fromEntries(
    await Promise.all(
      [16, 32, 48, 128].map(async (size) => [
        `icons/${size}.png`,
        await icon(size),
      ]),
    ),
  );
}
