// Regenerates the 1200×630 share images from data/impact/review-2026.json.
// Run locally after editing the cards, with Traditional Chinese fonts installed:
//   node scripts/tools/impact-review-images.mjs
import {
  cards,
  ordered,
  imagePath,
  palette,
  tone,
} from '../../src/utils/impact/review.mjs';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
const escape = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
// Measure real rendered width so long titles wrap and long focus words shrink.
async function measure(text, size) {
  if (!text.trim()) return 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="${size * 2}"><text x="10" y="${size * 1.4}" font-family="sans-serif" font-weight="bold" font-size="${size}">${escape(text)}</text></svg>`;
  const { info } = await sharp(Buffer.from(svg))
    .trim()
    .toBuffer({ resolveWithObject: true });
  return info.width;
}
const units = (text) =>
  /[\u2e80-\u9fff]/.test(text) ? [...text] : text.split(/(?<= )/);
// One line if it fits; otherwise two lines broken where they are most even.
async function fitTitle(text, max = 1060) {
  for (const size of [64, 56])
    if ((await measure(text, size)) <= max) return { size, lines: [text] };
  const u = units(text);
  for (const size of [60, 52, 46]) {
    let best;
    for (let k = 1; k < u.length; k++) {
      const lines = [u.slice(0, k).join('').trim(), u.slice(k).join('').trim()];
      const w = await Promise.all(lines.map((l) => measure(l, size)));
      if (Math.max(...w) <= max && (!best || Math.max(...w) < best.w))
        best = { w: Math.max(...w), lines };
    }
    if (best) return { size, lines: best.lines };
  }
  throw new Error('title too long for share image: ' + text);
}
// The focus word shrinks until it fits one line and clears the title.
async function fitFocus(text, room, max = 1060) {
  for (const size of [235, 200, 166, 130, 100])
    if (size * 0.74 <= room && (await measure(text, size)) <= max) return size;
  throw new Error('focus too long for share image: ' + text);
}
for (const en of [false, true])
  for (const [i, card] of cards.entries()) {
    const target = 'public' + imagePath(card.id, en);
    await mkdir(dirname(target), { recursive: true });
    const lang = en ? 'en' : 'zh';
    const caption = card[lang].title;
    const { bg, fg } = palette[tone(card, i)];
    const pad = (n) => String(n).padStart(2, '0');
    const title = await fitTitle(caption);
    const lastLine = 236 + (title.lines.length - 1) * title.size * 1.25;
    const baseline = 572;
    const focusSize = await fitFocus(
      card.focus[lang],
      baseline - lastLine - 70,
    );
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${bg}"/>
    <g font-family="sans-serif" font-weight="bold" fill="${fg}">
    <text x="70" y="92" font-size="34">Taiwan.md　/　2026 ${en ? 'IN REVIEW' : '年度回顧'}</text>
    <text x="1120" y="92" text-anchor="end" font-size="34">${pad(ordered.indexOf(card) + 1)} / ${pad(cards.length)}</text>
    <rect x="70" y="132" width="1060" height="2"/>
    ${title.lines.map((l, n) => `<text x="70" y="${236 + n * title.size * 1.25}" font-size="${title.size}">${escape(l)}</text>`).join('')}
    <text x="60" y="${baseline}" font-size="${focusSize}">${escape(card.focus[lang])}</text>
    </g></svg>`;
    const { width, height } = await sharp(Buffer.from(svg))
      .png()
      .toFile(target);
    console.log(target, width, height);
  }
