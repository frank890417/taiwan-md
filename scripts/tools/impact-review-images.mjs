// Run locally after editing the cards, with Traditional Chinese fonts installed.
import { cards, imagePath } from '../../src/utils/impact/review.mjs';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
const escape = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const en of [false, true])
  for (const [i, card] of cards.entries()) {
    const target = 'public' + imagePath(card.id, en);
    await mkdir(dirname(target), { recursive: true });
    const caption = card[en ? 'en' : 'zh'][0];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${['#064d45', '#f5dfad', '#19395c', '#9b382c'][i % 4]}"/>
    <g font-family="sans-serif" font-weight="bold" fill="${i % 4 === 1 ? '#442921' : '#f8f5e8'}">
    <text x="70" y="92" font-size="34">Taiwan.md　/　2026 ${en ? 'IN REVIEW' : '年度回顧'}</text>
    <text x="1120" y="92" text-anchor="end" font-size="34">0${i + 1} / 0${cards.length}</text>
    <rect x="70" y="132" width="1060" height="2"/>
    <text x="70" y="266" font-size="64">${escape(caption)}</text>
    <text x="60" y="507" font-size="${card.focus.length > 5 ? 166 : 235}">${escape(card.focus)}</text>
    </g></svg>`;
    const { width, height } = await sharp(Buffer.from(svg))
      .png()
      .toFile(target);
    console.log(target, width, height);
  }
