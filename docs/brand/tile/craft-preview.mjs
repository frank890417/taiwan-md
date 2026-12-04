// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 單片母題的草稿預覽：把 lib/craft/<slug>.mjs 畫成一片主題磚，跟第一輪並排出一張 PNG，順便量重心。
// 給分頭畫母題時用：每個人只寫自己的 lib/craft/<slug>.mjs，不動共用檔、不跑 build-brand-v3／bake。
// 用法：node docs/brand/tile/craft-preview.mjs <slug> <輸出.png>
//   草稿檔：export default { name: '母題名', draw: () => svg字串 }（座標：磚心原點、磚寬 100、y 向下）
// 輸出：左＝第一輪（向量）、中＝草稿（向量，600 px）、右上＝草稿 96 px、右下＝三片拼（左右是美食與音樂）。
// 終端機印出重心（門檻 ±2）、母題佔磚面比例（第二輪三片在 24–32%）。
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEFS_PAGE } from './build-r6.mjs';
import { recolor, glaze } from './lib/v3-palette.mjs';
import { MOTIFS, MOTIFS_V2 } from './lib/motifs.mjs';
import { categoryTile, categoryWall } from './lib/category-tiles.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.resolve(HERE, '../../../package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');

const [slug, out] = process.argv.slice(2);
if (!slug || !out) {
  console.error(
    '用法：node docs/brand/tile/craft-preview.mjs <slug> <輸出.png>',
  );
  process.exit(2);
}
const file = path.join(HERE, 'lib/craft', `${slug}.mjs`);
const draft = (await import(pathToFileURL(file).href + `?t=${Date.now()}`))
  .default;
const set = { ...MOTIFS, [slug]: draft };
// 拼牆那格（categoryWall 讀 MOTIFS）也要用草稿；只在這支程式的記憶體裡換，不寫檔
MOTIFS[slug] = draft;
const blank = Object.fromEntries(
  Object.keys(MOTIFS).map((k) => [k, { draw: () => '' }]),
);
const g = (s) => recolor(s, glaze);

const tile = (motifs) => g(categoryTile(slug, 'page', { motifs }));
const html = `<html><body style="margin:0;background:#f6f3ec;font:13px -apple-system,'PingFang TC',sans-serif;color:#4a5a58">${DEFS_PAGE}
<div id="sheet" style="display:grid;grid-template-columns:420px 600px 300px;gap:20px;padding:20px;align-items:start">
  <figure style="margin:0"><div style="width:420px">${tile(MOTIFS_V2)}</div><figcaption>第一輪（${MOTIFS_V2[slug]?.name ?? '—'}）</figcaption></figure>
  <figure style="margin:0"><div style="width:600px">${tile(set)}</div><figcaption>草稿（${draft.name}）</figcaption></figure>
  <div><div style="width:96px;height:96px;background:#fff;padding:12px">${tile(set)}</div><p>96 px</p>
  <div style="width:300px;margin-top:20px">${g(categoryWall([['food', slug, 'music']]))}</div><p>跟美食、音樂拼在一起</p></div>
</div><style>svg{display:block;width:100%;height:auto}</style></body></html>`;

const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1400, height: 800 },
  deviceScaleFactor: 1,
});
await p.setContent(html);
await p.locator('#sheet').screenshot({ path: out });

// 重心
const N = 400;
const shot = async (svg) => {
  await p.setViewportSize({ width: N, height: N });
  await p.setContent(
    `<html><body style="margin:0">${DEFS_PAGE}<div id="t">${svg}</div><style>#t svg{display:block;width:${N}px;height:${N}px}</style></body></html>`,
  );
  const buf = await p.locator('#t').screenshot();
  return (
    await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  ).data;
};
const a = await shot(tile(blank));
const m = await shot(tile(set));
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
await b.close();
const u = (v) => +((v / N) * 100 - 50).toFixed(1);
const [cx, cy] = n ? [u(sx / n), u(sy / n)] : [0, 0];
const ok = Math.abs(cx) <= 2 && Math.abs(cy) <= 2;
console.log(
  `${ok ? '✓' : '✗'} ${slug} 重心 (${cx}, ${cy})（門檻 ±2）　母題佔磚面 ${((n / (N * N)) * 100).toFixed(1)}%　→ ${out}`,
);
