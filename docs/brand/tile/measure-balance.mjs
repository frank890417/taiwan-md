// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚的重心檢查：母題有沒有偏一邊。
// 由來：2026-12-04 16:4x 哲宇看出月琴那片「畫的歪歪的（偏一邊）」，量出來母題重心在磚心左邊 7.3。
// 做法：同一片磚各渲染一次「有母題」與「母題換成空白」，兩張相減得到母題的範圍，算面積重心。
// 單位：磚心為 0、磚寬 100；x 正值偏右、y 正值偏下。門檻：|x| 與 |y| 都在 2 以內（DRAWING.md §四）。
// 用法：node docs/brand/tile/measure-balance.mjs [slug,slug] [--v2]
// 需要：主工作目錄的 node_modules 裡有 playwright 與 sharp（跟 bake.mjs 一樣往上找）。
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { DEFS_PAGE } from './build-r6.mjs';
import { recolor, glaze } from './lib/v3-palette.mjs';
import { MOTIFS, MOTIFS_V2 } from './lib/motifs.mjs';
import { CATEGORY_ORDER, categoryTile } from './lib/category-tiles.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.resolve(HERE, '../../../package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');

const args = process.argv.slice(2);
const set = args.includes('--v2') ? MOTIFS_V2 : MOTIFS;
const slugs = (
  args.find((a) => !a.startsWith('--')) || CATEGORY_ORDER.join(',')
).split(',');
const blank = Object.fromEntries(
  Object.keys(MOTIFS).map((k) => [k, { draw: () => '' }]),
);
const N = 400;
const LIMIT = 2;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: N, height: N } });
const shot = async (svg) => {
  await p.setContent(
    `<html><body style="margin:0">${DEFS_PAGE}<div id="t">${svg}</div>` +
      `<style>#t svg{display:block;width:${N}px;height:${N}px}</style></body></html>`,
  );
  const buf = await p.locator('#t').screenshot();
  return (
    await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  ).data;
};

let bad = 0;
for (const s of slugs) {
  if (!set[s]) continue;
  const a = await shot(
    recolor(categoryTile(s, 'page', { motifs: blank }), glaze),
  );
  const m = await shot(
    recolor(categoryTile(s, 'page', { motifs: set }), glaze),
  );
  let n = 0,
    sx = 0,
    sy = 0;
  for (let i = 0, k = 0; k < N * N; k++, i += 3) {
    const d =
      Math.abs(m[i] - a[i]) +
      Math.abs(m[i + 1] - a[i + 1]) +
      Math.abs(m[i + 2] - a[i + 2]);
    if (d > 24) {
      n++;
      sx += k % N;
      sy += (k / N) | 0;
    }
  }
  const u = (v) => +((v / N) * 100 - 50).toFixed(1);
  const [cx, cy] = n ? [u(sx / n), u(sy / n)] : [0, 0];
  const ok = Math.abs(cx) <= LIMIT && Math.abs(cy) <= LIMIT;
  if (!ok) bad++;
  console.log(
    `${ok ? '✓' : '✗'} ${s.padEnd(11)} 重心 (${cx}, ${cy})　母題佔磚面 ${((n / (N * N)) * 100).toFixed(1)}%` +
      (ok
        ? ''
        : `　${Math.abs(cx) > LIMIT ? (cx < 0 ? '偏左' : '偏右') : ''}${Math.abs(cy) > LIMIT ? (cy < 0 ? '偏上' : '偏下') : ''}`),
  );
}
await b.close();
process.exit(bad ? 1 : 0);
