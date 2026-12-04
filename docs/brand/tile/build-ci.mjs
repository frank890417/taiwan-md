// Taiwan.md 識別 v3（花磚）整合版草案（2026-12-04）
// 哲宇 13:16：「我覺得顏色可以再飽和一點點，然後開始把這些所有結果整合成最新的一版完整的ci」
// 這一頁把 11/10 到今天定下來的收成一份：已定的照定的做；沒定的照預設做、在頁上標「暫定」；還沒做的列出來。
// 只在 docs/brand/tile/ci/ 底下產生檔案：站上的頁首、favicon、tokens 都沒動。
// 渲染與上釉沿用 r6/glaze.js（精緻版＋瑕疵；縮釉關著）。
// 用法：node docs/brand/tile/build-ci.mjs  →  docs/brand/tile/ci/index.html ＋ ci/tex/*.svg ＋ ci/tokens.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './lib/tile-core.mjs';
import { PAL, tileTexture, bigWall, wallStats } from './build-r6.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'ci');
const THREE_V = '0.170.0';
const { tone, mix, toOklch, oklch, contrast, tokens, coast } = K;
const { CREAM, BUTTER, QING, JIUCHONG } = K;

// ── 釉色：一個常數 ─────────────────────────────
// 13:16 他「再飽和一點點」→ 上一版（13:4x）只把 13:03 那片的彩度乘 1.2。
// 13:52 他：「應該說之前我們調暗淡過一次 顏色介於中間（不止飽和度」
// DULL：調暗的量。0＝調暗前（12:45 之前那組，q3 的 A），1＝調暗後（13:03 那片，q4 降彩度）。
// 每個顏色在兩組之間用 OKLab 內插：明度、彩度、色相一起動，不是只乘彩度。
// 改這一個數字，標誌磚、深色預設、牆、色票、tokens.json 全部跟著重建。
const DULL = 0.5;
const PREV_SAT = 1.2; // 上一版，只為了並排對照
const lab = (c) => {
  const [L, C, h] = toOklch(c);
  return [L, C * Math.cos(h), C * Math.sin(h)];
};
const mixOk = (c, d, t) => {
  const p = lab(c),
    q = lab(d);
  const [L, a, b] = p.map((v, i) => v + (q[i] - v) * t);
  return oklch(L, Math.hypot(a, b), Math.atan2(b, a));
};
// 牆與深色預設的顏色是 12/03 調的，沒有調暗過：先照 q4 調暗的同一個量級調暗（彩度 0.05 以上的部分收成 35%），
// 再跟原色取同一個 DULL。拿 q4 的 A → 調暗那組對過：玫瑰 0.150→0.082（規則算 0.085）、奶油黃 0.112→0.070（0.072）、葉 0.073→0.054（0.058）。
const KNEE = 0.05,
  SLOPE = 0.35;
const dulled = (c) => {
  const [L, C, h] = toOklch(c);
  return oklch(L, C <= KNEE ? C : KNEE + (C - KNEE) * SLOPE, h);
};
const glaze = (c) => mixOk(c, dulled(c), DULL);
const blendPal = (p, q, t) =>
  Object.fromEntries(
    Object.entries(p).map(([k, v]) => [
      k,
      Array.isArray(v)
        ? v.map((x, i) => mixOk(x, q[k][i], t))
        : typeof v === 'string' && v[0] === '#'
          ? mixOk(v, q[k], t)
          : v,
    ]),
  );
const mapPal = (p, f) =>
  Object.fromEntries(
    Object.entries(p).map(([k, v]) => [
      k,
      Array.isArray(v)
        ? v.map(f)
        : typeof v === 'string' && v[0] === '#'
          ? f(v)
          : v,
    ]),
  );
const recolor = (svg, f) => svg.replace(/#[0-9a-fA-F]{6}\b/g, (m) => f(m));
const fillOnly = (svg) => svg.replace('</style>', '.ln{display:none}</style>');

// 調暗前（q3 的 A）與調暗後（13:03 那片，q4 的降彩度 A），公式照 build-r6-q4.mjs 逐字抄
const WARM = mix(CREAM, BUTTER, 0.14);
const ROSE = tone(JIUCHONG, 0.64, 0.78);
const HIGH = {
  island: [WARM, BUTTER],
  line: WARM,
  petal: ROSE,
  petal2: tone(JIUCHONG, 0.44, 0.92),
  core: BUTTER,
  ground: tone(QING, 0.38, 0.62),
  leaf: tone(QING, 0.62, 0.72),
  cells: [WARM, BUTTER, ROSE, WARM],
};
const ROSE_L = tone(JIUCHONG, 0.66, 0.42);
const BUTTER_L = tone(BUTTER, 0.87, 0.62);
const LOW = {
  island: [WARM, BUTTER_L],
  line: WARM,
  petal: ROSE_L,
  petal2: tone(JIUCHONG, 0.47, 0.5),
  core: BUTTER_L,
  ground: tone(QING, 0.38, 0.62),
  leaf: tone(QING, 0.6, 0.55),
  cells: [WARM, BUTTER_L, ROSE_L, WARM],
};
// 淺色預設＝調暗前後的中間；深色預設＝R6 的釉白組（底和島對調）走同一條規則
const LIGHT = blendPal(HIGH, LOW, DULL);
const PREV = mapPal(LOW, (c) => {
  const [L, C, h] = toOklch(c);
  return oklch(L, C * PREV_SAT, h);
});
const DARK = mapPal({ ...PAL.cream, cells: undefined }, glaze);
DARK.cells = [DARK.island[0], DARK.island[1], DARK.petal, DARK.island[0]];
const spec = (pal) => ({ pal, corner: 'rose', fill: '裂', leaves: true });

// ── 貼圖 ─────────────────────────────────────
const CLOSE = { i0: 2, j0: 0, w: 9, h: 5 }; // 跟 r6/render.html 的近看同一塊
const TEX = {
  'high-color': tileTexture(spec(HIGH), 'color'),
  'low-color': tileTexture(spec(LOW), 'color'),
  'prev-color': tileTexture(spec(PREV), 'color'),
  'light-color': tileTexture(spec(LIGHT), 'color'),
  'dark-color': tileTexture(spec(DARK), 'color'),
  'tile-height': tileTexture(spec(LOW), 'height'),
  'wall-color': recolor(bigWall({ mode: 'color', ppt: 320 }), glaze),
  'wall-height': bigWall({ mode: 'height', ppt: 320 }),
  'close-color': recolor(bigWall({ ...CLOSE, mode: 'color', ppt: 640 }), glaze),
  'close-height': bigWall({ ...CLOSE, mode: 'height', ppt: 640 }),
};
for (const k of ['high', 'low', 'prev', 'light', 'dark', 'wall', 'close'])
  TEX[k + '-fill'] = fillOnly(TEX[k + '-color']);
fs.mkdirSync(path.join(OUT, 'tex'), { recursive: true });
for (const [k, v] of Object.entries(TEX))
  fs.writeFileSync(path.join(OUT, `tex/${k}.svg`), v);

// ── 場景 ─────────────────────────────────────
const MAT = { gv: 2, flaws: true }; // 精緻版＋瑕疵（第二版，縮釉關著）
const OBL = { fov: 27, pos: [42, 215, 202], look: [-2, -6, 2] }; // 接得到左上柔光箱倒影的斜看
const ONE = {
  cols: 1,
  rows: 1,
  ppt: 3072,
  seg: 768,
  gap: 0,
  grout: false,
  shadow: 110,
  map: 4096,
  w: 1200,
  h: 2400,
  icon: true,
  height: 'tile-height',
  ...MAT,
  cams: [
    { fov: 22, pos: [0, 330, 40], look: [0, 0, 4], vp: [0, 1200, 1200, 1200] },
    { ...OBL, vp: [0, 0, 1200, 1200] },
  ],
};
const SATC = {
  ...ONE,
  ppt: 2048,
  seg: 512,
  map: 2048,
  w: 1000,
  h: 1000,
  cams: [{ ...OBL, vp: [0, 0, 1000, 1000] }],
};
const WALLSC = {
  cols: 20,
  rows: 8,
  ppt: 320,
  seg: 12, // 要彎就要有格子；凸起只靠法線（disp 關）
  disp: false,
  gap: 1.6,
  grout: true,
  shadow: 1150,
  map: 4096,
  w: 3000,
  h: 1200,
  tex: 'wall',
  whole: true,
  height: 'wall-height',
  line: glaze(CREAM),
  ...MAT,
  cams: [
    {
      fov: 10,
      pos: [0, 4920, 0],
      up: [0, 0, -1],
      look: [0, 0, 0],
      near: 4000,
      far: 6000,
      vp: [0, 0, 3000, 1200],
    },
  ],
};
const CLOSESC = {
  cols: CLOSE.w,
  rows: CLOSE.h,
  ppt: 640,
  seg: 256,
  gap: 1.6,
  grout: true,
  shadow: 350,
  map: 4096,
  w: 2000,
  h: 1000,
  tex: 'close',
  whole: true,
  height: 'close-height',
  line: glaze(CREAM),
  ...MAT,
  cams: [
    {
      fov: 30,
      pos: [-105, 225, 320],
      look: [50, -10, 45],
      vp: [0, 0, 2000, 1000],
    },
  ],
};
const SCENES = [
  { key: 'light', tex: 'light', line: LIGHT.line, ...ONE },
  { key: 'dark', tex: 'dark', line: DARK.line, ...ONE },
  { key: 'satA', tex: 'high', line: HIGH.line, ...SATC },
  { key: 'sat1', tex: 'light', line: LIGHT.line, ...SATC },
  { key: 'sat0', tex: 'low', line: LOW.line, ...SATC },
  { key: 'satP', tex: 'prev', line: PREV.line, ...SATC },
  { key: 'wall', ...WALLSC },
  { key: 'close', ...CLOSESC },
];

// ── 色票與 tokens.json ───────────────────────────
const SURF = { light: '#ffffff', dark: tokens.modes.dark.surface };
const ROLES = [
  ['ground', '釉底', '磚的底色，標誌最大的一塊'],
  ['island', '島身', '島的冰裂格（兩格）', 0],
  ['island2', '島的第二色', '島的冰裂格（一格）', 1],
  ['petal', '花瓣', '四角的玫瑰、島的第三色'],
  ['petal2', '花心外圈', '玫瑰的花心外圈'],
  ['core', '花心', '玫瑰的花心'],
  ['leaf', '葉', '角落的葉'],
  ['line', '凸線', '所有凸起的線'],
];
const colorOf = (p, [k, , , ix]) =>
  k === 'island' || k === 'island2' ? p.island[ix] : p[k];
const ok = (c) => toOklch(c);
const fmtOk = (c) => {
  const [L, C, h] = ok(c);
  const deg = ((h * 180) / Math.PI + 360) % 360;
  return `${L.toFixed(2)} ${C.toFixed(3)} ${deg.toFixed(0)}`;
};
const TOK = {
  name: 'Taiwan.md 識別 v3 花磚（整合版草案 2026-12-04）',
  dull: DULL,
  modes: {
    light: {
      surface: SURF.light,
      tokens: Object.fromEntries(
        ROLES.map((r) => ['tile-' + r[0], colorOf(LIGHT, r)]),
      ),
    },
    dark: {
      surface: SURF.dark,
      tokens: Object.fromEntries(
        ROLES.map((r) => ['tile-' + r[0], colorOf(DARK, r)]),
      ),
    },
  },
  // 非文字的圖形對底至少 3:1（WCAG 1.4.11）：標誌的底對頁首。釉色不是資料色，類別色的門檻不適用
  text_pairs: [['tile-ground', 'surface', 'large']],
};
fs.writeFileSync(path.join(OUT, 'tokens.json'), JSON.stringify(TOK, null, 2));

const swatches = (p, mode) =>
  `<table class="sw"><thead><tr><th></th><th>角色</th><th>HEX</th><th>OKLCH</th><th>只用在</th></tr></thead><tbody>${ROLES.map(
    (r) => {
      const c = colorOf(p, r);
      return `<tr><td><i style="background:${c}"></i></td><td>${r[1]}<small>tile-${r[0]}</small></td><td><code>${c}</code></td><td><code>${fmtOk(c)}</code></td><td>${r[2]}</td></tr>`;
    },
  ).join(
    '',
  )}</tbody></table><p class="note">釉底對${mode === 'light' ? '白色頁首' : `深色頁首 ${SURF.dark}`}：${contrast(p.ground, SURF[mode]).toFixed(2)}:1（圖形門檻 3:1）。</p>`;

// 小尺寸的凍結版（平塗向量）：只有底和島，凸線收成島的描邊。邊怎麼處理是 Q3，還沒定
const flatIcon = (p, px) => {
  const k = px >= 28 ? 1.2 : 1.26,
    sw = px >= 28 ? 3.6 : 0;
  return `<svg viewBox="0 0 100 100" width="${px}" height="${px}" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" rx="4" fill="${p.ground}"/><g transform="translate(50 50) scale(${k}) translate(-50 -50)"><path d="${coast}" fill="${p.island[0]}" ${sw ? `stroke="${p.line === p.island[0] ? p.petal : p.line}" stroke-width="${sw}"` : ''} stroke-linejoin="round"/></g></svg>`;
};

// 〇 節的對照表：每個角色三個值（調暗前／中間／調暗後）
const TRIO = [
  ['釉底', 'ground'],
  ['島身', 'island', 0],
  ['島的第二色', 'island', 1],
  ['花瓣', 'petal'],
  ['花心外圈', 'petal2'],
  ['花心', 'core'],
  ['葉', 'leaf'],
];
const trio = () =>
  `<table class="sw trio"><thead><tr><th>角色</th><th>調暗前</th><th>中間（這一版）</th><th>調暗後（13:03）</th></tr></thead><tbody>${TRIO.map(
    ([n, k, i]) => {
      const g = (p) => (i === undefined ? p[k] : p[k][i]);
      return `<tr><td>${n}</td>${[HIGH, LIGHT, LOW].map((p) => `<td><i style="background:${g(p)}"></i><code>${g(p)}</code><small>OKLCH ${fmtOk(g(p))}</small></td>`).join('')}</tr>`;
    },
  ).join('')}</tbody></table>`;

const ST = wallStats();
const stat = (k) => `<p class="st" id="st-${k}">量測中…</p>`;
const cv = (k, w, h, cls = '') =>
  `<div class="stage ${cls}"><canvas id="c-${k}" width="${w}" height="${h}"></canvas></div>`;

const html = `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Taiwan.md 識別 v3：花磚（整合版草案 12/04）</title>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/"}}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f1ea;color:#1d2a2c;font:16px/1.75 -apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1320px;margin:0 auto;padding:56px 28px 100px}
h1{font-size:30px;margin:0 0 6px;letter-spacing:.01em}h2{font-size:23px;margin:0}h3{font-size:17px;margin:26px 0 6px}
section{margin-top:72px;border-top:1px solid #cfc8b9;padding-top:16px}
.k{font:600 13px/1 ui-monospace,Menlo,monospace;color:#8a8273;letter-spacing:.08em}
.one{max-width:860px;color:#3b4a4c;margin:8px 0}
blockquote{margin:12px 0 16px;padding:10px 16px;border-left:3px solid ${LIGHT.ground};background:#ebe6db;max-width:52em;font-size:15px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:20px;align-items:start}.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:22px;margin-top:20px;align-items:start}
table.sw.trio td i{display:inline-block;vertical-align:middle;margin-right:8px;width:22px;height:22px}table.trio{max-width:900px;margin-top:18px}
figure{margin:0}.stage{background:#efece6;border-radius:4px;overflow:hidden}.stage.dk{background:${SURF.dark}}.stage canvas{display:block;width:100%;height:auto}
figcaption{margin-top:8px;font-size:14px;color:#3b4a4c}figcaption b{display:block;font-size:16px;color:#1d2a2c}
.st{white-space:pre-line;margin:6px 0 0;font:12.5px/1.6 ui-monospace,Menlo,monospace;color:#5b6668}
.tag{display:inline-block;font-size:12px;line-height:1;padding:4px 7px;border-radius:3px;margin-left:8px;vertical-align:3px}
.tag.d{background:#1f5a4b;color:#fff}.tag.t{background:#e7d9a8;color:#4a3d10}.tag.n{background:#d9d3c6;color:#3b4a4c}
ul.rules{margin:6px 0;padding-left:1.2em}ul.rules li{margin:2px 0}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:14px}
table.sw{border-collapse:collapse;width:100%;font-size:13.5px;margin-top:8px}table.sw th{font-weight:500;color:#6b7678;text-align:left;padding:4px 8px;border-bottom:1px solid #d9d3c6}
table.sw td{padding:5px 8px;border-bottom:1px solid #e6e0d3;vertical-align:middle}table.sw td i{display:block;width:30px;height:30px;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
table.sw small{display:block;color:#8a8273;font-size:11.5px}table.sw code{font-size:12.5px}
.note{font-size:13.5px;color:#5b6668;margin:8px 0 0}
.sizes{display:flex;gap:26px;align-items:flex-end;flex-wrap:wrap;margin-top:14px}.sizes figure{display:grid;justify-items:center;gap:6px}.sizes figcaption{margin:0;font-size:12px;color:#6b7678}
.sizes canvas,.sizes svg{display:block;border-radius:3px}.sizes.dk{background:${SURF.dark};padding:16px 18px;border-radius:6px}.sizes.dk figcaption{color:#9fb0b3}
.mock{display:flex;gap:22px;flex-wrap:wrap;margin-top:16px;align-items:flex-start}
.tab{display:flex;align-items:center;gap:8px;width:250px;padding:9px 12px;border-radius:9px 9px 0 0;background:#fff;font:13px/1 system-ui;color:#1d2a2c;box-shadow:0 1px 0 #d9d3c6}.tab.dk{background:#2a3134;color:#e8ecee}.tab canvas{width:16px;height:16px;border-radius:2px}.tab i{margin-left:auto;font-style:normal;color:#9aa}
.app{display:grid;justify-items:center;gap:7px;padding:16px 22px;background:#e9edf2;border-radius:16px}.app.dk{background:#1c1c1e;color:#f2f2f7}.app canvas{width:76px;height:76px;border-radius:22.4%;box-shadow:0 1px 3px rgba(0,0,0,.25)}.app b{font:500 12px/1 system-ui}
.og{position:relative;width:600px;max-width:100%;aspect-ratio:1200/630;border-radius:6px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.2)}.og canvas{position:absolute;inset:0;width:100%;height:100%}
.og .t{position:absolute;left:0;right:0;bottom:0;padding:18px 22px;background:linear-gradient(transparent,rgba(10,26,28,.82) 38%);color:#fff}.og .t b{display:block;font-size:22px;line-height:1.3}.og .t span{font:600 13px/1 system-ui;opacity:.9}
table.state{border-collapse:collapse;width:100%;margin-top:12px;font-size:14.5px}table.state td{padding:8px 10px;border-bottom:1px solid #e0d9cb;vertical-align:top}table.state td:first-child{white-space:nowrap;width:1%}
.two-lines{background:#ebe6db;padding:14px 18px;border-radius:4px;max-width:900px;margin-top:14px}
.meta{margin-top:56px;font-size:13px;color:#6b7678;max-width:62em}
@media(max-width:900px){.grid2,.grid3,.cols2{grid-template-columns:1fr}}
</style></head><body>
<main>
<p class="k">TAIWAN.MD · IDENTITY v3 · 花磚 · 整合版草案 2026-12-04</p>
<h1>Taiwan.md 識別 v3：一片花磚</h1>
<p class="one">你在 13:16 說：</p>
<blockquote>我覺得顏色可以再飽和一點點，然後開始把這些所有結果整合成最新的一版完整的ci</blockquote>
<p class="one">13:52 看完上一版又說：</p>
<blockquote>應該說之前我們調暗淡過一次 顏色介於中間（不止飽和度</blockquote>
<p class="one">這一頁把 11/10 到今天定下來的收成一份。已定的照定的做<span class="tag d">已定</span>；還沒定的照預設做、標<span class="tag t">暫定</span>，你改哪一項我就只動哪一項；還沒做的列在最後<span class="tag n">未做</span>。站上的頁首、favicon、tokens 都沒動。</p>

<section id="sat">
<p class="k">〇</p><h2>顏色：調暗前和調暗後的中間<span class="tag t">暫定</span></h2>
<p class="one">12:45 你說飽和度太高，我把顏色調暗過一次，就是 13:03 那片。這一版每個顏色取調暗前（12:45 之前那組，q3 的 A）和調暗後（13:03）的正中間，明度、彩度、色相一起算，不只是彩度。三片同一個材質、同一組燈和鏡頭。這一頁其他地方都用中間這一版；要偏哪一邊只改一個數字，整頁跟著重建。</p>
<div class="grid3">
<figure>${cv('satA', 1000, 1000)}<figcaption><b>調暗前（12:45 之前）</b>q3 的 A，上同一層釉</figcaption>${stat('satA')}</figure>
<figure>${cv('sat1', 1000, 1000)}<figcaption><b>中間（這一版）</b></figcaption>${stat('sat1')}</figure>
<figure>${cv('sat0', 1000, 1000)}<figcaption><b>調暗後（13:03）</b>你說「好很多」的那片</figcaption>${stat('sat0')}</figure>
</div>
${trio()}
<h3>跟上一版比</h3>
<div class="grid2">
<figure>${cv('satP', 1000, 1000)}<figcaption><b>上一版：13:03 的彩度 ×${PREV_SAT}</b>只動彩度，明度和色相沒動</figcaption>${stat('satP')}</figure>
<figure>${cv('sat1b', 1000, 1000)}<figcaption><b>這一版：中間</b>跟上面中間那片同一張</figcaption></figure>
</div>
<p class="note">參考圖（你 12:45 給的兩張）量起來彩度中位 0.051–0.056、九成位 0.073–0.084。牆和深色預設的顏色是 12/03 調的、沒調暗過，套同一條規則：先照 13:03 的量級調暗（彩度 0.05 以上的部分收成 35%），再取原色和調暗後的中間。</p>
</section>

<section id="mark">
<p class="k">一</p><h2>標誌：一片花磚</h2>
<p class="one">一片方磚，島在正中間，島用冰裂切成三色<span class="tag d">已定</span>；四個角各是一朵玫瑰的四分之一，四片拼起來是一整朵；線是凸起來的，整片上釉。手法只取台灣與日治時期的花磚<span class="tag d">已定</span>。</p>
<div class="grid2">
<figure>${cv('light', 1200, 2400)}<figcaption><b>淺色預設：瓶綠釉底<span class="tag t">暫定</span></b>網站淺色模式、app 淺色。上：正上方；下：斜看。</figcaption>${stat('light')}</figure>
<figure>${cv('dark', 1200, 2400, 'dk')}<figcaption><b>深色預設：釉白底，島和底對調<span class="tag t">暫定</span></b>網站深色模式、app 深色。深色頁首上任何深色的底都會融掉，所以對調。</figcaption>${stat('dark')}</figure>
</div>
</section>

<section id="grammar">
<p class="k">二</p><h2>可變主視覺：花磚的文法<span class="tag d">已定</span></h2>
<p class="one">12/03 你定的方向：標誌不是一張固定的圖，是一套生花磚的規則。頁首、分頁、app 圖示固定用上面兩套預設；會變的用在大圖（文章分享圖、分類與專題頁的頭圖、海報、周邊）。</p>
<div class="cols2">
<div><h3>不變（認得出是 Taiwan.md）</h3><ul class="rules"><li>一片方磚，島在正中間，島的輪廓不動</li><li>四個角各是一朵花的四分之一，四片拼起來是一整朵</li><li>凸起的線、上釉的釉面</li><li>顏色只用同一組 token 的深淺，加釉白、奶油黃</li></ul></div>
<div><h3>會變（由種子算）</h3><ul class="rules"><li>圖樣：釉組 8 × 角花 4 × 島的填法 4 × 葉有無 2 ＝ 256 種</li><li>燒成：每片的斑駁、積釉濃淡、凸線走向與粗細、翹曲、色釉偏移、鐵點位置</li></ul></div>
</div>
<div class="two-lines">
<p><b>「每片不同」做得到多少。</b>燒成那一層每片都不一樣（由種子算，任兩片釉面不會相同）；圖樣那一層現在只有 256 種，20×8 的牆是 160 片 69 種（收一版會掉到 62 種，密度和「每片不同」互相拉扯，你 11:44 選了密度）。要讓圖樣也每片不同，得加連續的變數（例如島的冰裂格子由種子生、顏色深淺連續變），而且要看館方實際能做什麼。</p>
<p><b>同模換釉。</b>你 12:1x 給的實物照，同一個模子換了釉就是另一款。我們的文法正好是這個邏輯：圖樣＝模子（少數幾種），釉色＋每片燒出來的差異＝無限。跟館方談的時候，「同模換釉＋每片燒成不同」比「每片圖樣不同」更貼近花磚實際怎麼生產。</p>
</div>
</section>

<section id="color">
<p class="k">三</p><h2>色彩<span class="tag t">暫定</span></h2>
<p class="one">配色是 q3 的 A（瓶綠、胭脂粉、奶油黃、釉白），取調暗前後的中間；A 到 E 你沒有正式選過。每個色都是既有 token（青、九重葛）的深淺，加釉白、奶油黃；奶油黃不在站上 v2 六色裡，要不要算新色由你決定。</p>
<div class="cols2">
<div><h3>淺色預設</h3>${swatches(LIGHT, 'light')}</div>
<div><h3>深色預設</h3>${swatches(DARK, 'dark')}</div>
</div>
<p class="note">檔案：<code>ci/tokens.json</code>（兩個模式各一組）。跟站上的 <code>src/data/brand/identity.json</code>、<code>tokens.css</code> 的 <code>--id-*</code> 對照要等定案。</p>
</section>

<section id="material">
<p class="k">四</p><h2>材質：上釉<span class="tag d">已定</span></h2>
<p class="one">12:45 你說不好看的根是平：沒有材質、凹凸、暈染，飽和度又太高。13:03 定了方向，之後往精緻做、加正常燒製會有的瑕疵（13:2x 你說太多，減過一次）<span class="tag t">瑕疵的量暫定</span>。規則照日治時期馬約利卡磚的記載：凸處釉薄、凹處積釉。</p>
<div class="cols2">
<div><h3>釉面</h3><ul class="rules"><li>凸線像手擠的：走向有一點不均，高度沿線有高有低</li><li>斑駁有流向，加很細的釉粒</li><li>凸線腳下積釉，沿線有濃有淡；積釉處色相略偏（綠往藍、粉往珊瑚）</li><li>淺色釉上很淡的開片</li><li>大起伏＋細橘皮紋＋小氣孔；光澤有亮有霧</li></ul></div>
<div><h3>正常的瑕疵</h3><ul class="rules"><li>磚面輕微翹曲，反光在磚與磚之間折一下</li><li>色釉跟凸線沒對準</li><li>線有粗有細</li><li>幾處色釉漫過凸線</li><li>淺色釉上的小鐵點</li><li>不加：缺角、裂磚、縮釉（試過，像方形貼紙）</li></ul></div>
</div>
</section>

<section id="small">
<p class="k">五</p><h2>小尺寸</h2>
<p class="one">11:52 你說小 logo 的質感沒有牆上那片好：原因是小圖示只剩平塗的底和島。這一版大一點的尺寸直接用渲染的那片縮下來（凸線、四角的花、釉都在）；16 像素放不下，用平塗的凍結版。小圖示的邊（Q3）還沒定<span class="tag n">未做</span>。</p>
${['light', 'dark']
  .map(
    (m) =>
      `<div class="sizes ${m === 'dark' ? 'dk' : ''}"><figure><canvas data-icon="${m}" width="360" height="360" style="width:180px;height:180px"></canvas><figcaption>${m === 'light' ? '淺' : '深'}・180（渲染）</figcaption></figure><figure><canvas id="ic-${m}-64" width="128" height="128" style="width:64px;height:64px"></canvas><figcaption>64</figcaption></figure><figure><canvas id="ic-${m}-32" width="64" height="64" style="width:32px;height:32px"></canvas><figcaption>32</figcaption></figure><figure>${flatIcon(m === 'light' ? LIGHT : DARK, 32)}<figcaption>32 平塗</figcaption></figure><figure>${flatIcon(m === 'light' ? LIGHT : DARK, 16)}<figcaption>16 平塗</figcaption></figure></div>`,
  )
  .join('')}
</section>

<section id="wall">
<p class="k">六</p><h2>花磚牆：20×8<span class="tag d">已定</span></h2>
<p class="one">12/03 那面的密度（你 11:44：「白色的部分不要去掉 我不要收一版的」），160 片 69 種。這一版只換了兩件事：顏色走同一條規則（調暗前後的中間），磚面上釉、加瑕疵。牆上十片標誌磚還照 12/03 輪四種島的填法<span class="tag t">暫定</span>。</p>
<figure style="margin-top:18px">${cv('wall', 3000, 1200)}<figcaption>正上方看，整面</figcaption></figure>
<figure style="margin-top:22px">${cv('close', 2000, 1000)}<figcaption>近看：從整面切出 9×5 片（跟 12/03 近看同一塊、同一個鏡頭）</figcaption></figure>
</section>

<section id="apps">
<p class="k">七</p><h2>放進會用到的地方（示意）</h2>
<p class="one">只是示意，站上沒有換。標準字還沒做<span class="tag n">未做</span>，這裡的「Taiwan.md」是系統字。</p>
<div class="mock">
<div class="tab"><canvas data-icon="light" width="32" height="32"></canvas>Taiwan.md<i>×</i></div>
<div class="tab dk"><canvas data-icon="dark" width="32" height="32"></canvas>Taiwan.md<i>×</i></div>
</div>
<div class="mock">
<div class="app"><canvas data-icon="light" width="180" height="180"></canvas><b>Taiwan.md</b></div>
<div class="app dk"><canvas data-icon="dark" width="180" height="180"></canvas><b>Taiwan.md</b></div>
<div class="og"><canvas id="og" width="1200" height="630"></canvas><div class="t"><span>Taiwan.md</span><b>文章標題放這裡：分享圖用牆的一塊當底</b></div></div>
</div>
</section>

<section id="state">
<p class="k">八</p><h2>已定、暫定、還沒做</h2>
<table class="state">
<tr><td><span class="tag d">已定</span></td><td>可變主視覺：標誌是一套生花磚的規則，不選單一釉底（12/03 11:17）</td></tr>
<tr><td><span class="tag d">已定</span></td><td>手法與配色只取台灣與日治時期的花磚，不要西洋的（12/04 12:18）</td></tr>
<tr><td><span class="tag d">已定</span></td><td>島用冰裂三色（12/04 12:35「4目前最適合」）</td></tr>
<tr><td><span class="tag d">已定</span></td><td>20×8 牆維持 12/03 的密度（12/04 11:44）</td></tr>
<tr><td><span class="tag d">已定</span></td><td>材質走上釉＋降彩度（12/04 13:03「好很多！」），往精緻做、加正常的瑕疵（13:03、13:11）</td></tr>
<tr><td><span class="tag d">已定</span></td><td>嘉義台灣花磚博物館的合作由你出面談（12/03 11:17）</td></tr>
<tr><td><span class="tag t">暫定</span></td><td>顏色落點：調暗前後的正中間（13:52「顏色介於中間（不止飽和度」）；上一版是彩度 ×${PREV_SAT}</td></tr>
<tr><td><span class="tag t">暫定</span></td><td>配色：q3 的 A（瓶綠、胭脂粉、奶油黃、釉白）；A 到 E 你沒正式選過</td></tr>
<tr><td><span class="tag t">暫定</span></td><td>淺／深兩套預設：淺＝瓶綠底，深＝釉白底、島和底對調（11:49 問過，你沒選）</td></tr>
<tr><td><span class="tag t">暫定</span></td><td>瑕疵的量（第二版）；牆上標誌磚的四種填法；奶油黃、土耳其藍算不算新色</td></tr>
<tr><td><span class="tag n">未做</span></td><td>Q3 小圖示的邊、Q4 四角花撞色、Q5 行島 v2 去留</td></tr>
<tr><td><span class="tag n">未做</span></td><td>標準字：字體試鏡、轉外框、跟磚的組合</td></tr>
<tr><td><span class="tag n">未做</span></td><td>新色跑完整的 tokens-audit、對照站上的 identity.json 與 tokens.css、手機寬度</td></tr>
<tr><td><span class="tag n">未做</span></td><td>換全站（頁首、favicon、分享圖）：定案後交給主線</td></tr>
</table>
</section>

<p class="meta">Taiwan.md 識別 v3 · 花磚 · 整合版草案 · 2026-12-04 · 產生器 docs/brand/tile/build-ci.mjs（顏色常數 DULL＝${DULL}：0＝調暗前、1＝13:03 調暗後）；渲染與上釉 r6/glaze.js；圖樣文法 build-r6.mjs、lib/tile-core.mjs。歷次樣張：r6/index.html（可變主視覺）、r6/render.html（three.js 與牆）、r6/q2-cuts.html（島的切法）、r6/q3-glaze.html（配色）、r6/q4-material.html（釉面）、r6/q5-glaze2.html（精緻與瑕疵）。three.js ${THREE_V}，從 jsDelivr 載入。</p>
</main>
<script type="module">
import { renderScenes } from '../r6/glaze.js';
renderScenes(${JSON.stringify(SCENES)}, 'tex/', async () => {
  // 分享圖：從整面牆的渲染切一塊
  const w = document.getElementById('c-wall'), o = document.getElementById('og');
  o.getContext('2d').drawImage(w, 760, 170, 1143, 600, 0, 0, 1200, 630);
  // 「跟上一版比」右邊那張＝中間那片
  document.getElementById('c-sat1b').getContext('2d').drawImage(document.getElementById('c-sat1'), 0, 0);
});
</script></body></html>
`;
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log(
  `ok ci/index.html ${(html.length / 1024).toFixed(0)} KB · DULL ${DULL}`,
  'light',
  LIGHT.ground,
  LIGHT.petal,
  'dark',
  DARK.ground,
  DARK.island[0],
);
