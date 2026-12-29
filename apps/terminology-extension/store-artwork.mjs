import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

// 圖示＝Taiwan.md App 的台灣花磚；宣傳圖＝同一套花磚牆加上一組真的用語。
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

async function promo(width, height, layout) {
  const words = JSON.parse(await readFile('store/promo-words.json', 'utf8'));
  const { wall, cell, from, to, name, skip = 0 } = layout;
  const put = (word, { x, y, size }, fill) =>
    `<path transform="translate(${x} ${y}) scale(${size / 1000})" fill="${fill}" d="${words[word].path}"/>`;
  const span = (word, { size }) => (words[word].width * size) / 1000;
  const ground = await sharp(await readFile(render + 'hero-wall.webp'))
    .resize(width, height, { fit: 'cover', position: 'left' })
    .toBuffer();
  const cols = Math.ceil((width - wall) / cell);
  const rows = Math.ceil(height / cell);
  const side = await sharp(await readFile(render + 'panel-1600.webp'))
    .extract({
      left: 400 * skip,
      top: 0,
      width: 400 * cols,
      height: 400 * rows,
    })
    .resize(cell * cols, cell * rows)
    .extract({ left: 0, top: 0, width: width - wall, height })
    .toBuffer();
  await sharp(ground)
    .composite([
      {
        input: svg(
          width,
          height,
          `<rect width="${width}" height="${height}" fill="#0c2c25" opacity=".55"/>`,
        ),
      },
      { input: side, left: wall, top: 0 },
      {
        input: svg(
          width,
          height,
          put('from', from, '#c9d6cc') +
            `<rect x="${from.x}" y="${from.y + from.size * 1.08}" width="${span('from', from)}" height="${Math.max(3, from.size * 0.07)}" fill="#e9b551"/>` +
            put('to', to, '#fffdf6') +
            (name ? put('name', name, '#e9b551') : ''),
        ),
      },
    ])
    .removeAlpha()
    .png()
    .toFile(`store/promo-${width}x${height}.png`);
}

export async function storeArtwork() {
  await writeFile('store/icon-chrome-128.png', await icon(128));
  await writeFile('store/logo-edge-300.png', await tile(300, 48));
  await promo(440, 280, {
    wall: 300,
    cell: 140,
    skip: 1,
    from: { x: 30, y: 52, size: 40 },
    to: { x: 27, y: 128, size: 80 },
  });
  await promo(1400, 560, {
    wall: 840,
    cell: 280,
    from: { x: 92, y: 96, size: 84 },
    to: { x: 84, y: 222, size: 208 },
    name: { x: 92, y: 462, size: 34 },
  });

  return Object.fromEntries(
    await Promise.all(
      [16, 32, 48, 128].map(async (size) => [
        `icons/${size}.png`,
        await icon(size),
      ]),
    ),
  );
}
