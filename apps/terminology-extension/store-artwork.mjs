import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

// Two underlined lines and the project's existing tile border, in its reading palette.
const mark = `<rect x="16" y="16" width="96" height="96" rx="19" fill="#1a3c34"/>
  <path d="M38 39h52M38 53h37M38 73h52M38 87h30" stroke="#fffdf6" stroke-width="6" stroke-linecap="round"/>
  <path d="M38 59h37" stroke="#e9b551" stroke-width="3" stroke-linecap="round"/>
  <path d="M38 94h30" stroke="#75cead" stroke-width="3" stroke-linecap="round"/>`;

async function icon(size, storeLogo = false) {
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="${storeLogo ? '8 8 112 112' : '0 0 128 128'}">${mark}</svg>`,
  );
  return sharp(svg).resize(size, size).png().toBuffer();
}

export async function storeArtwork() {
  await writeFile('store/icon-chrome-128.png', await icon(128));
  await writeFile('store/logo-edge-300.png', await icon(300, true));
  const tiles = await readFile('../../public/images/footer-tiles.webp');

  for (const [width, height] of [
    [440, 280],
    [1400, 560],
  ]) {
    const stripe = Math.round(height * 0.15);
    const zoom = height / 280;
    const left = (width - 364 * zoom) / 2;
    const panel =
      Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <g transform="translate(${left} ${46 * zoom}) scale(${zoom})">
        <rect width="364" height="148" rx="22" fill="#fffdf6"/>
        <g transform="translate(12 10)">${mark}</g>
        <rect x="144" y="32" width="106" height="9" rx="4.5" fill="#647e70"/>
        <rect x="144" y="59" width="174" height="13" rx="6.5" fill="#1a3c34"/>
        <rect x="144" y="82" width="128" height="11" rx="5.5" fill="#b17b1b"/>
        <rect x="144" y="105" width="153" height="11" rx="5.5" fill="#388069"/>
      </g>
    </svg>`);
    const border = await sharp(tiles)
      .resize(width, stripe, { fit: 'cover' })
      .png()
      .toBuffer();
    await sharp({
      create: { width, height, channels: 3, background: '#1a3c34' },
    })
      .composite([
        { input: panel, top: 0, left: 0 },
        { input: border, top: height - stripe, left: 0 },
      ])
      .removeAlpha()
      .png()
      .toFile(`store/promo-${width}x${height}.png`);
  }

  return Object.fromEntries(
    await Promise.all(
      [16, 32, 48, 128].map(async (size) => [
        `icons/${size}.png`,
        await icon(size),
      ]),
    ),
  );
}
