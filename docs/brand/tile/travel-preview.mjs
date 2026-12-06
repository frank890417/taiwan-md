// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚的草稿預覽與重心（2026-12-06 旅遊手冊第二次改版）。
// craft-preview.mjs／measure-balance.mjs 走 categoryTile，只認得十三片主題磚；旅途母題的釉寫在母題檔裡，另開這支，既有兩支不動。
// 只 import 自己那支 lib/craft/travel-<slug>.mjs，不讀登記表：九個分身同時寫檔，別人的半成品不會讓你的預覽掛掉。
//
// 用法：
//   node docs/brand/tile/travel-preview.mjs <slug> <輸出.png> [--ref 參考圖.jpg] [--frame]
//     出一張「參考｜草稿 600 px｜96 px＋跟兩片主題磚拼＋已烘的磚（有的話）」，終端機印重心與母題佔磚面。
//   node docs/brand/tile/travel-preview.mjs --balance [slug,slug] [--frame]
//     只量重心，沒給 slug 就量 lib/craft/ 底下全部 travel-*.mjs；超過 ±2 的列出來、exit 1（門檻同 DRAWING §四）。
// --frame：磚心加階梯十字凸框（lib/travel-tiles.mjs 的 stepFrame）。2026-12-06 主 session 定案旅途母題磚不畫框（跟十三片主題磚一致），這個選項只留作當時的樣張，不要用。量重心時空白那張也帶框，框不算進母題。
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEFS_PAGE } from './build-r6.mjs';
import { recolor, glaze } from './lib/v3-palette.mjs';
import { travelTile, travelWall } from './lib/travel-tiles.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const require = createRequire(path.join(ROOT, 'package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');

const args = process.argv.slice(2);
const flag = (k) => args.includes(k);
const opt = (k) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : undefined;
};
const FRAME = flag('--frame');
const BALANCE = flag('--balance');
const pos = args.filter(
  (a, i) => !a.startsWith('--') && args[i - 1] !== '--ref',
);
const usage = () => {
  console.error(
    '用法：node docs/brand/tile/travel-preview.mjs <slug> <輸出.png> [--ref 參考圖] [--frame]\n' +
      '　　　node docs/brand/tile/travel-preview.mjs --balance [slug,slug] [--frame]',
  );
  process.exit(2);
};

const load = async (slug) => {
  const file = path.join(HERE, 'lib/craft', `travel-${slug}.mjs`);
  if (!fs.existsSync(file)) throw new Error(`找不到 ${file}`);
  return (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
};
const g = (s) => recolor(s, glaze);
const N = 400;
const LIMIT = 2;

const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1400, height: 800 },
  deviceScaleFactor: 1,
});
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
// 重心：同一片磚各畫一次「有母題」與「母題換成空白」（框照帶），相減取母題的範圍，算面積重心
const balance = async (draft) => {
  const a = await shot(
    g(travelTile(draft, 'page', { frame: FRAME, blank: true })),
  );
  const m = await shot(g(travelTile(draft, 'page', { frame: FRAME })));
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
  const dir =
    (Math.abs(cx) > LIMIT ? (cx < 0 ? '偏左' : '偏右') : '') +
    (Math.abs(cy) > LIMIT ? (cy < 0 ? '偏上' : '偏下') : '');
  return { cx, cy, ok, dir, area: (n / (N * N)) * 100 };
};

let bad = 0;
if (BALANCE) {
  const list = pos[0]
    ? pos[0].split(',')
    : fs
        .readdirSync(path.join(HERE, 'lib/craft'))
        .filter((f) => /^travel-.+\.mjs$/.test(f))
        .map((f) => f.replace(/^travel-|\.mjs$/g, ''));
  for (const s of list) {
    let r;
    try {
      r = await balance(await load(s));
    } catch (e) {
      bad++;
      console.log(`✗ ${s.padEnd(13)} 讀不到或畫不出來：${e.message}`);
      continue;
    }
    if (!r.ok) bad++;
    console.log(
      `${r.ok ? '✓' : '✗'} ${s.padEnd(13)} 重心 (${r.cx}, ${r.cy})　母題佔磚面 ${r.area.toFixed(1)}%${r.ok ? '' : '　' + r.dir}`,
    );
  }
} else {
  const [slug, out] = pos;
  if (!slug || !out) usage();
  const draft = await load(slug);
  const tile = () => g(travelTile(draft, 'page', { frame: FRAME }));
  const ref = opt('--ref');
  const refImg =
    ref && fs.existsSync(ref)
      ? `<img src="data:image/${/\.png$/i.test(ref) ? 'png' : /\.webp$/i.test(ref) ? 'webp' : 'jpeg'};base64,${fs.readFileSync(ref).toString('base64')}" style="width:420px;display:block">`
      : '<div style="width:420px;height:420px;display:grid;place-items:center;background:#e9e4d8">（沒給 --ref）</div>';
  const bakedF = path.join(
    ROOT,
    'public/brand/tile/render',
    `travel-${slug}.webp`,
  );
  const baked = fs.existsSync(bakedF)
    ? `<img src="data:image/webp;base64,${fs.readFileSync(bakedF).toString('base64')}" style="width:300px;display:block;margin-top:20px"><p>已烘的釉面（上一次 bake，不是這一版草稿）</p>`
    : '';
  const html = `<html><body style="margin:0;background:#f6f3ec;font:13px -apple-system,'PingFang TC',sans-serif;color:#4a5a58">${DEFS_PAGE}
<div id="sheet" style="display:grid;grid-template-columns:420px 600px 300px;gap:20px;padding:20px;align-items:start">
  <figure style="margin:0">${refImg}<figcaption>參考（只拿來構思，不描形狀）</figcaption></figure>
  <figure style="margin:0"><div style="width:600px">${tile()}</div><figcaption>草稿（${draft.name}，釉 ${draft.glaze}${FRAME ? '，有框' : ''}）</figcaption></figure>
  <div><div style="width:96px;height:96px;background:#fff;padding:12px">${tile()}</div><p>96 px</p>
  <div style="width:300px;margin-top:20px">${g(travelWall([['music', draft, 'lifestyle']], 'page', { frame: FRAME }))}</div><p>跟音樂、生活拼在一起</p>${baked}</div>
</div><style>svg{display:block;width:100%;height:auto}</style></body></html>`;
  await p.setContent(html);
  await p.locator('#sheet').screenshot({ path: out });
  const r = await balance(draft);
  if (!r.ok) bad++;
  console.log(
    `${r.ok ? '✓' : '✗'} travel-${slug} 重心 (${r.cx}, ${r.cy})（門檻 ±2）${r.ok ? '' : r.dir}　母題佔磚面 ${r.area.toFixed(1)}%　→ ${out}`,
  );
}
await b.close();
process.exit(BALANCE && bad ? 1 : 0);
