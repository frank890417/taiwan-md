// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別 R6：釉面（12/04）
// 哲宇 12:45（附兩張參考圖）：「參考這個配色跟材質感，我覺得是因為我們目前的畫磚完全沒有任何的材質感跟凹凸跟暈染的感覺，
// 然後飽和度也都太高，所以它看起來就會很像，很平面的不不太好看的東西。」
// 這一頁只動他點名的兩件事：材質（積釉、暈染、凹凸、光澤）與飽和度。圖樣不動：冰裂、玫瑰角花、葉、凸線都照 q3 那一片。
// 兩件事分開擺：同一個鏡頭、同一組燈，三片＝上一版的做法 → 加釉面（顏色不變）→ 釉面＋降彩度。
// 釉的做法照日治時期馬約利卡磚的記載（深井註 2：凸處釉薄、凹處積釉較濃）：
//   顏色貼圖在瀏覽器裡先「上釉」再交給 three.js：靠凸線的地方積釉變深、凸線上與磚緣釉薄透出素坯、
//   低頻的斑駁、每片磚自己的深淺；色塊邊緣柔一點、凸線薄薄透出底下的顏色（暈染）；
//   釉面有一點起伏（只進法線，不進位移），清漆層也吃法線，柔光箱的反光才會跟著晃。
// 燈、鏡頭、色調映射與 build-r6-3d.mjs 的單片完全一樣。不改 build-r6.mjs 的 PALS，也不動 r6/render.html。
// 用法：node docs/brand/tile/build-r6-q4.mjs  →  docs/brand/tile/r6/q4-material.html ＋ r6/tex/q4-*.svg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './lib/tile-core.mjs';
import { tileTexture, DEFS_PAGE } from './build-r6.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const THREE_V = '0.170.0';
const { tone, mix, toOklch, CREAM, BUTTER, QING, JIUCHONG } = K;

// A：q3-glaze.html 的 A（瓶綠，只換顏色），公式逐字照抄。他沒選過 A，這裡只拿它當載體。
const WARM = mix(CREAM, BUTTER, 0.14);
const ROSE = tone(JIUCHONG, 0.64, 0.78);
const A = {
  island: [WARM, BUTTER],
  line: WARM,
  petal: ROSE,
  petal2: tone(JIUCHONG, 0.44, 0.92),
  core: BUTTER,
  ground: tone(QING, 0.38, 0.62),
  leaf: tone(QING, 0.62, 0.72),
  cells: [WARM, BUTTER, ROSE, WARM],
};
// 降彩度：同色相、同明度附近，只收彩度。超標的是玫瑰（0.150）和奶油黃（0.112）；底（0.062）本來就在參考圖的範圍裡，不動。
const ROSE_L = tone(JIUCHONG, 0.66, 0.42);
const BUTTER_L = tone(BUTTER, 0.87, 0.62);
const LOW = {
  ...A,
  island: [WARM, BUTTER_L],
  petal: ROSE_L,
  petal2: tone(JIUCHONG, 0.47, 0.5),
  core: BUTTER_L,
  leaf: tone(QING, 0.6, 0.55),
  cells: [WARM, BUTTER_L, ROSE_L, WARM],
};
const spec = (pal) => ({ pal, corner: 'rose', fill: '裂', leaves: true });
// 只有色塊、沒有凸線的那一層（暈染只糊這一層）
const fillOnly = (svg) => svg.replace('</style>', '.ln{display:none}</style>');
const TEX = {
  'q4-a-color': tileTexture(spec(A), 'color'),
  'q4-low-color': tileTexture(spec(LOW), 'color'),
  'q4-height': tileTexture(spec(A), 'height'),
};
TEX['q4-a-fill'] = fillOnly(TEX['q4-a-color']);
TEX['q4-low-fill'] = fillOnly(TEX['q4-low-color']);
fs.mkdirSync(path.join(HERE, 'r6/tex'), { recursive: true });
for (const [k, v] of Object.entries(TEX))
  fs.writeFileSync(path.join(HERE, `r6/tex/${k}.svg`), v);

// 單片：正上方那個鏡頭、陰影照 build-r6-3d.mjs 的 ONE，上下排（上＝正上方、下＝斜看），三片才並得起來。
// 斜看那個鏡頭換到東南邊、剛好接到左上柔光箱在釉面上的倒影的角度：不在這個角度，清漆的反光根本看不到，起伏也看不出來。燈沒動。
const ONE = {
  cols: 1,
  rows: 1,
  ppt: 2048,
  seg: 512,
  gap: 0,
  grout: false,
  shadow: 110,
  map: 2048,
  w: 1000,
  h: 2000,
  icon: true, // 另外用正交鏡頭拍一張剛好框住磚面的，縮成 64／32，也拿來量顏色
  cams: [
    { fov: 22, pos: [0, 330, 40], look: [0, 0, 4], vp: [0, 1000, 1000, 1000] },
    { fov: 27, pos: [42, 215, 202], look: [-2, -6, 2], vp: [0, 0, 1000, 1000] },
  ],
};
// 同一個模子九片：貼圖就是單片那一張重複九次，四角的四分之一朵玫瑰拼成整朵。每片的斑駁與深淺各自取種子。
const NINE = {
  cols: 3,
  rows: 3,
  ppt: 640,
  seg: 192,
  gap: 1.6,
  grout: true,
  shadow: 260,
  map: 4096,
  w: 2000,
  h: 1000,
  cams: [
    // 鏡頭離得遠：近平面要拉遠，不然深度分不出磚面和素坯頂面（只差 0.05），會出現橫條紋（20×8 那面遇過）
    {
      fov: 22,
      pos: [0, 960, 110],
      look: [0, 0, 10],
      near: 700,
      far: 1300,
      vp: [0, 0, 1000, 1000],
    },
    {
      fov: 30,
      pos: [95, 330, 400],
      look: [0, -10, 25],
      vp: [1000, 0, 1000, 1000],
    },
  ],
};
const SCENES = [
  { key: 'flat', tex: 'a', glaze: false, ...ONE },
  { key: 'glazeA', tex: 'a', glaze: true, ...ONE },
  { key: 'glazeLow', tex: 'low', glaze: true, ...ONE },
  { key: 'nineFlat', tex: 'a', glaze: false, ...NINE },
  { key: 'nineLow', tex: 'low', glaze: true, ...NINE },
];

const ox = (c) => {
  const [L, C] = toOklch(c);
  return `L ${(+L).toFixed(2)}・C ${(+C).toFixed(3)}`;
};
const chip = (name, before, after, why) =>
  `<li><i style="background:${before}"></i><i style="background:${after}"></i><b>${name}</b><span>${before}（${ox(before)}）→ ${after}（${ox(after)}）${why ? `，${why}` : ''}</span></li>`;
const col = (key, n, title, note) =>
  `<figure class="col"><div class="stage"><canvas id="c-${key}" width="1000" height="2000"></canvas></div>
<figcaption><b><em>${n}</em>${title}</b>${note}</figcaption>
<div class="small"><canvas id="ic-${key}-64" width="128" height="128" class="s64"></canvas><canvas id="ic-${key}-32" width="64" height="64" class="s32"></canvas><i>64・32</i></div>
<p class="st" id="st-${key}">量測中…</p></figure>`;
const nine = (key, cap) =>
  `<figure><div class="stage"><canvas id="c-${key}" width="2000" height="1000"></canvas></div><div class="caps"><figcaption>${cap[0]}</figcaption><figcaption>${cap[1]}</figcaption></div></figure>`;

const html = `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Taiwan.md 花磚識別 R6：釉面（12/04）</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/"}}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f1ea;color:#1d2a2c;font:16px/1.7 -apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1320px;margin:0 auto;padding:48px 28px 90px}
h1{font-size:26px;margin:0 0 8px}h2{font-size:22px;margin:56px 0 6px;padding-top:28px;border-top:1px solid #d9d3c6}
.one{max-width:860px;margin:0 0 6px;color:#3b4a4c}
blockquote{margin:10px 0 14px;padding:10px 16px;border-left:3px solid #134d41;background:#ebe6db;max-width:52em;font-size:15px}
ul.found{max-width:880px;margin:8px 0 6px;padding-left:1.2em;color:#3b4a4c}ul.found li{margin:2px 0}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:22px;align-items:start}
figure{margin:0}.stage{background:#efece6;border-radius:4px;overflow:hidden}.stage canvas{display:block;width:100%;height:auto}
figcaption{margin-top:10px;font-size:14px;color:#3b4a4c}figcaption b{display:block;font-size:16px;color:#1d2a2c;margin-bottom:2px}
figcaption em{font-style:normal;display:inline-block;min-width:1.5em;color:#134d41}
.small{display:flex;align-items:flex-end;gap:12px;margin-top:10px}.small .s64{width:64px;height:64px}.small .s32{width:32px;height:32px}.small canvas{border-radius:2px}
.small i{font-style:normal;font-size:12px;color:#6b7678}
.st{white-space:pre-line;margin:8px 0 0;font:12.5px/1.6 ui-monospace,Menlo,monospace;color:#3b4a4c;font-variant-numeric:tabular-nums}
.caps{display:grid;grid-template-columns:1fr 1fr}.stack{display:grid;gap:18px;margin-top:22px}
ul.chips{list-style:none;margin:12px 0 0;padding:0;font-size:13px;color:#3b4a4c;max-width:980px}
ul.chips li{display:flex;align-items:center;gap:6px;margin:4px 0;font-variant-numeric:tabular-nums}
ul.chips i{width:18px;height:18px;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);flex:none}
ul.chips b{min-width:4.5em;margin-left:4px;color:#1d2a2c}
.ref{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:860px;margin-top:14px}.ref figure img{display:block;width:100%;border-radius:3px}
.meta{margin-top:48px;font-size:13px;color:#6b7678;max-width:60em}
@media(max-width:900px){.three{grid-template-columns:1fr}}
</style></head><body>
${DEFS_PAGE}
<main>
<h1>釉面：積釉、暈染、凹凸，加上降彩度</h1>
<p class="one">你在 12:45 給了兩張圖，說：</p>
<blockquote>參考這個配色跟材質感，我覺得是因為我們目前的畫磚完全沒有任何的材質感跟凹凸跟暈染的感覺，然後飽和度也都太高，所以它看起來就會很像，很平面的不不太好看的東西。</blockquote>
<p class="one">這一頁只動這兩件事。圖樣都沒動：島的冰裂、四角的玫瑰、葉、凸線，跟上一頁那一片同一份。配色用上一頁的 A（瓶綠）當載體，你還沒選配色，這裡不代表選了 A。</p>
<p class="one">我在參考圖上看到的釉：</p>
<ul class="found">
<li>凹處積釉：深綠底在靠近浮雕的地方幾乎變黑，釉薄的地方透出翠綠。日治時期的記載也這樣寫：凸處釉薄，凹處積釉顏色較濃。</li>
<li>暈染：花的粉紅不是一塊平塗，同一瓣裡有深有淺，邊緣是柔的。</li>
<li>光澤：釉面不是完全平的，反光會跟著起伏晃。</li>
<li>彩度低：粉偏灰粉、黃偏奶油，綠是深而低彩度的綠。</li>
</ul>

<h2>一片磚：兩件事分開看</h2>
<p class="one">三片同一個鏡頭、同一組燈。1 是上一版的做法（凸線有浮雕和清漆反光，顏色是平塗的）；2 只加釉面，顏色不變；3 再把彩度降下來。上排正上方看；下排從右前方斜看，角度剛好接到左上那盞柔光箱在釉面上的倒影，看得到光澤。下面的 64、32 是從正上方的渲染縮下來的，不是從向量圖縮。</p>
<div class="three">
${col('flat', '1', '上一版的做法', '凸線浮起、有清漆的反光，但每塊顏色是一整片平塗。')}
${col('glazeA', '2', '加釉面，顏色不變', '靠凸線的地方積釉變深，凸線與磚緣的釉薄、透出素坯；底有斑駁；色塊邊緣柔一點，凸線透出一點底下的顏色；釉面有一點起伏，反光會晃。')}
${col('glazeLow', '3', '釉面＋降彩度', '跟 2 一樣的釉，只把玫瑰、奶油黃、葉的彩度收低。底的瓶綠本來就不高，沒動。')}
</div>
<ul class="chips">
${chip('玫瑰', A.petal, LOW.petal, '九重葛，同明度、彩度收到一半左右')}
${chip('玫瑰外圈', A.petal2, LOW.petal2, '')}
${chip('奶油黃', A.core, LOW.core, '')}
${chip('葉', A.leaf, LOW.leaf, '青釉')}
${chip('底', A.ground, A.ground, '沒動')}
</ul>
<p class="one" style="margin-top:12px">每片下面的數字是量渲染出來的像素（正上方那張、只取磚面），彩度與明度用 OKLCH。參考圖量出來是：彩度中位 0.051–0.056、九成位 0.073–0.084，明度一成位 0.22–0.32。第二張參考圖有濾鏡，這組數字只當方向。</p>

<h2>同一個模子九片</h2>
<p class="one">你給的第一張參考，是同一款磚四片拼在一起，每片綠的深淺都不一樣。這裡把同一片磚排成 3×3，四角的四分之一朵玫瑰拼成整朵。上面是上一版的做法，下面是 3（釉面＋降彩度），每片的斑駁和深淺各自不同。左邊正上方，右邊斜看。</p>
<div class="stack">
${nine('nineFlat', ['上一版的做法：九片一模一樣', '斜看'])}
${nine('nineLow', ['釉面＋降彩度：同一個模子，九片釉色各有深淺', '斜看'])}
</div>

<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 釉面 · 2026-12-04 · 產生器 docs/brand/tile/build-r6-q4.mjs；圖樣來自 build-r6.mjs 的 tileTexture（冰裂、玫瑰角花、有葉），配色 A 的公式照 build-r6-q3.mjs。燈、色調映射、正上方的鏡頭跟 r6/render.html 的單片一樣，斜看換了角度（為了看到光澤）；釉是在瀏覽器裡算進顏色貼圖與法線圖的，不是事後調色。牆、可變主視覺、兩套預設都還沒換。three.js ${THREE_V}，從 jsDelivr 載入。</p>
</main>
<script type="module">
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const SCENES = ${JSON.stringify(SCENES)};
const loadCanvas = (url, W, H, rep) => new Promise((res, rej) => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); const tw = W / rep[0], th = H / rep[1]; for (let j = 0; j < rep[1]; j++) for (let i = 0; i < rep[0]; i++) x.drawImage(img, i * tw, j * th, tw, th); res(c); }; img.onerror = () => rej(new Error('load ' + url)); img.src = url; });
const glaze = { roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.08 };

// ── 顏色：sRGB ↔ 線性 ↔ OKLab ──
const LIN = new Float32Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; LIN[i] = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }
const SRGB = new Uint8ClampedArray(4097); for (let i = 0; i <= 4096; i++) { const c = i / 4096; SRGB[i] = Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)); }
const enc = (v) => SRGB[v <= 0 ? 0 : v >= 1 ? 4096 : (v * 4096) | 0];
function lab(r, g, b, o) { const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); o[0] = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s; o[1] = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s; o[2] = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s; }
function rgb(L, a, b, o) { const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; o[0] = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s; o[1] = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s; o[2] = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s; }

// ── 雜訊：值雜訊，五次曲線內插（法線用得到一階導數，要連續） ──
function hash(x, y, s) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296 * 2 - 1; }
function noise(x, y, s) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10); const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const fbm = (x, y, s) => noise(x, y, s) * 0.65 + noise(x * 2.1 + 5.3, y * 2.1 + 1.7, s + 1) * 0.35;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const px = (cv, W, H, blur) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); if (blur) x.filter = 'blur(' + blur + 'px)'; x.drawImage(cv, 0, 0); const d = x.getImageData(0, 0, W, H).data; c.width = c.height = 0; return d; };

// ── 上釉：把顏色貼圖當成「設計的釉色」，照釉的厚薄重算一次 ──
// 厚度 t＝1 時就是設計的顏色；t＞1（積釉）變深、略濃；t＜1（釉薄）往素坯的米白靠。
function bake(colorC, fillC, hRaw, W, Ht, sc) {
  const k = sc.ppt / 2048, P = sc.ppt;
  const C = px(colorC, W, Ht), F = px(fillC, W, Ht), Fb = px(fillC, W, Ht, 7 * k), Fw = px(fillC, W, Ht, 14 * k), H = px(hRaw, W, Ht), Hp = px(hRaw, W, Ht, 22 * k);
  const out = new ImageData(W, Ht), O = out.data;
  const BODY = [0, 0, 0]; lab(LIN[0xe6], LIN[0xdc], LIN[0xcb], BODY); // 素坯（磚身側面同一色）
  const q = [0, 0, 0], r = [0, 0, 0], w = [0, 0, 0], ln = [0, 0, 0];
  const glazeLab = (t, o) => { // o 是 OKLab，原地改
    // 積釉：暗色變深得多、淺色（釉白、奶油黃）只深一點，不然黃會積成橄欖色
    if (t >= 1) { const d = (t - 1) * 1.4 * o[0] * (1 - o[0]) ** 1.5; const cm = 1 + 0.15 * (t - 1); o[0] -= d; o[1] *= cm; o[2] *= cm; }
    // 釉薄：亮度往素坯靠，色相留著、彩度只少一點（透明的綠釉薄的地方是翠綠，不是變灰）
    else { const f = (1 - t) * 0.9, cm = 1 - 0.25 * f; o[0] += (BODY[0] - o[0]) * f; o[1] *= cm; o[2] *= cm; }
  };
  for (let y = 0; y < Ht; y++) {
    const v = y / P, tj = Math.floor(v), fv = v - tj;
    for (let x = 0; x < W; x++) {
      const u = x / P, ti = Math.floor(u), fu = u - ti, i = (y * W + x) * 4;
      const s = 7 + ti * 31 + tj * 97; // 每片自己的種子
      const n1 = fbm(fu * 2.6, fv * 2.6, s), n2 = noise(fu * 13, fv * 13, s + 3), n3 = noise(fu * 7, fv * 7, s + 5);
      const tileDepth = hash(ti, tj, 11) * 0.18; // 同一個模子，每片的釉厚一點薄一點
      const la = Math.min(1, Math.max(0, (H[i] - 58) / 197)), dens = Math.min(1, Math.max(0, (Hp[i] - 58) / 197));
      const pool = Math.min(0.7, Math.max(0, dens * 2 - la)); // 凸線腳下的積釉
      const edge = Math.min(fu, 1 - fu, fv, 1 - fv);
      const t = 1.05 + 1.5 * pool + 0.38 * n1 + 0.12 * n2 + tileDepth - 0.3 * (1 - smooth(0, 0.022, edge));
      // 暈染：色塊跟它糊開的自己按雜訊混，邊緣就不是一刀切
      const m = 0.3 + 0.4 * (n3 * 0.5 + 0.5);
      lab(LIN[F[i]] * (1 - m) + LIN[Fb[i]] * m, LIN[F[i + 1]] * (1 - m) + LIN[Fb[i + 1]] * m, LIN[F[i + 2]] * (1 - m) + LIN[Fb[i + 2]] * m, q);
      glazeLab(t, q); rgb(q[0], q[1], q[2], r);
      // 凸線：釉薄、透出一點兩側糊過來的顏色
      lab(LIN[C[i]], LIN[C[i + 1]], LIN[C[i + 2]], ln); glazeLab(0.86 + 0.1 * n2, ln); rgb(ln[0], ln[1], ln[2], w);
      lab(LIN[Fw[i]], LIN[Fw[i + 1]], LIN[Fw[i + 2]], q); glazeLab(t, q); rgb(q[0], q[1], q[2], ln);
      const a = la * (0.8 + 0.1 * n3); // 凸線不是完全不透明
      for (let c = 0; c < 3; c++) { const lineC = w[c] * 0.8 + ln[c] * 0.2; O[i + c] = enc(r[c] * (1 - a) + lineC * a); }
      O[i + 3] = 255;
    }
  }
  const c = document.createElement('canvas'); c.width = W; c.height = Ht; c.getContext('2d').putImageData(out, 0, 0); return c;
}
// 釉面的起伏：只加進算法線用的高度，不進位移（低頻大起伏＋一點細的）
const wave = (x, y, P) => { const u = x / P, v = y / P, ti = Math.floor(u), tj = Math.floor(v), fu = u - ti, fv = v - tj, s = 50 + ti * 31 + tj * 97; return 0.25 * noise(fu * 2.2, fv * 2.2, s) + 0.035 * noise(fu * 9, fv * 9, s + 1); };

function stats(cv, key) {
  const n = cv.width, d = cv.getContext('2d').getImageData(0, 0, n, n).data, Ls = [], Cs = [], o = [0, 0, 0];
  const m = Math.round(n * 0.04); // 去掉磚緣的圓角
  for (let y = m; y < n - m; y += 2) for (let x = m; x < n - m; x += 2) { const i = (y * n + x) * 4; lab(LIN[d[i]], LIN[d[i + 1]], LIN[d[i + 2]], o); Ls.push(o[0]); Cs.push(Math.hypot(o[1], o[2])); }
  const pct = (a, p) => { a.sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(p * a.length))]; };
  const s = { cMed: pct(Cs, 0.5), c90: pct(Cs, 0.9), l10: pct(Ls, 0.1), l90: pct(Ls, 0.9) };
  document.getElementById('st-' + key).textContent = '彩度 中位 ' + s.cMed.toFixed(3) + '・九成位 ' + s.c90.toFixed(3) + '\\n明度 一成位 ' + s.l10.toFixed(2) + '・九成位 ' + s.l90.toFixed(2);
  return s;
}
function shrink(src, dst) { // 一次縮一半，縮到 64、32 才不會鋸齒
  let c = src; while (c.width / 2 >= dst.width) { const h = document.createElement('canvas'); h.width = h.height = Math.round(c.width / 2); const x = h.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, h.width, h.height); c = h; }
  const x = dst.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, dst.width, dst.height);
}

window.__stats = {};
async function renderScene(sc) {
  const canvas = document.getElementById('c-' + sc.key);
  const W = sc.cols * sc.ppt, Ht = sc.rows * sc.ppt;
  const k = sc.ppt / 2048, sk = sc.shadow / 110;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(sc.w, sc.h, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: 0x5a5856, side: THREE.BackSide })));
  const box = new THREE.Mesh(new THREE.PlaneGeometry(30, 18), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  box.material.color.setScalar(5); box.position.set(-22, 30, -18); box.lookAt(0, 0, 0); studio.add(box);
  const fillBox = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  fillBox.material.color.setScalar(1.2); fillBox.position.set(30, 18, 25); fillBox.lookAt(0, 0, 0); studio.add(fillBox);
  const envRT = pmrem.fromScene(studio, 0.02);
  scene.environment = envRT.texture; scene.environmentIntensity = 1.15;
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-110 * sk, 90 * sk, -70 * sk); key.castShadow = true;
  key.shadow.mapSize.set(sc.map, sc.map);
  Object.assign(key.shadow.camera, { left: -sc.shadow, right: sc.shadow, top: sc.shadow, bottom: -sc.shadow, near: 1, far: 400 * sk });
  key.shadow.radius = 6;
  const texel = (2 * sc.shadow) / sc.map / (220 / 2048);
  key.shadow.bias = -0.0002; key.shadow.normalBias = 0.05 * texel;
  scene.add(key);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1000 * sk, 1000 * sk), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -8; floor.receiveShadow = true; scene.add(floor);

  const rep = [sc.cols, sc.rows];
  const [colorRaw, hRaw, fillRaw] = await Promise.all([
    loadCanvas('tex/q4-' + sc.tex + '-color.svg', W, Ht, rep), loadCanvas('tex/q4-height.svg', W, Ht, rep),
    sc.glaze ? loadCanvas('tex/q4-' + sc.tex + '-fill.svg', W, Ht, rep) : null]);
  const colorC = sc.glaze ? bake(colorRaw, fillRaw, hRaw, W, Ht, sc) : colorRaw;
  // 凸線剖面（跟 render.html 同一個做法）
  const hC = document.createElement('canvas'); hC.width = W; hC.height = Ht;
  const hx = hC.getContext('2d', { willReadFrequently: true });
  {
    const pad = Math.round(32 * k), Pc = document.createElement('canvas'); Pc.width = W + pad * 2; Pc.height = Ht + pad * 2; const p2 = Pc.getContext('2d');
    p2.drawImage(hRaw, pad, pad);
    p2.drawImage(hRaw, 0, 0, W, 1, pad, 0, W, pad); p2.drawImage(hRaw, 0, Ht - 1, W, 1, pad, Ht + pad, W, pad);
    p2.drawImage(hRaw, 0, 0, 1, Ht, 0, pad, pad, Ht); p2.drawImage(hRaw, W - 1, 0, 1, Ht, W + pad, pad, pad, Ht);
    hx.filter = 'blur(' + 6 * k + 'px)'; hx.drawImage(Pc, -pad, -pad); hx.filter = 'none';
  }
  const Hd = hx.getImageData(0, 0, W, Ht).data;
  const Hf = new Float32Array(W * Ht);
  for (let y = 0; y < Ht; y++) for (let x = 0; x < W; x++) Hf[y * W + x] = Hd[(y * W + x) * 4] / 255 + (sc.glaze ? wave(x, y, sc.ppt) : 0);
  const nC = document.createElement('canvas'); nC.width = W; nC.height = Ht;
  const nx = nC.getContext('2d'), N = nx.createImageData(W, Ht), S = 16 * k;
  const h = (x, y) => Hf[(y < 0 ? 0 : y >= Ht ? Ht - 1 : y) * W + (x < 0 ? 0 : x >= W ? W - 1 : x)];
  for (let y = 0; y < Ht; y++) for (let x = 0; x < W; x++) {
    const dx = (h(x + 1, y) - h(x - 1, y)) * S, dy = (h(x, y + 1) - h(x, y - 1)) * S, l = Math.hypot(dx, dy, 1), i = (y * W + x) * 4;
    N.data[i] = (-dx / l * 0.5 + 0.5) * 255; N.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; N.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; N.data[i + 3] = 255;
  }
  nx.putImageData(N, 0, 0);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const colorTex = new THREE.CanvasTexture(colorC); colorTex.colorSpace = THREE.SRGBColorSpace; colorTex.anisotropy = maxAniso;
  const normalTex = new THREE.CanvasTexture(nC); normalTex.anisotropy = maxAniso;
  const dispTex = new THREE.CanvasTexture(hC);
  const disp = sc.seg > 1 ? { displacementMap: dispTex, displacementScale: 1.5, displacementBias: -0.34 } : {};
  // 釉面那幾片：清漆層也吃法線，反光才會跟著凸線與起伏彎（上一版的清漆是一面平鏡）
  const cc = sc.glaze ? { clearcoatNormalMap: normalTex, clearcoatNormalScale: new THREE.Vector2(1, 1) } : {};
  const topMat = new THREE.MeshPhysicalMaterial({ map: colorTex, normalMap: normalTex, ...disp, ...glaze, ...cc });
  const T = 100 - sc.gap;
  const bodyGeo = new RoundedBoxGeometry(T, 7.6, T, 6, 1.3);
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#e6dccb', roughness: 0.85 });
  const geos = [bodyGeo];
  for (let j = 0; j < sc.rows; j++) for (let i = 0; i < sc.cols; i++) {
    const geo = new THREE.PlaneGeometry(T, T, sc.seg, sc.seg); geos.push(geo);
    const uv = geo.attributes.uv;
    for (let q = 0; q < uv.count; q++) uv.setXY(q, (i + uv.getX(q)) / sc.cols, (sc.rows - 1 - j + uv.getY(q)) / sc.rows);
    const x = (i + 0.5) * 100 - sc.cols * 50, z = (j + 0.5) * 100 - sc.rows * 50;
    const top = new THREE.Mesh(geo, topMat);
    top.rotation.x = -Math.PI / 2; top.position.set(x, 0, z); top.castShadow = true; top.receiveShadow = true;
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.set(x, -3.85, z); body.castShadow = true;
    scene.add(top, body);
  }
  if (sc.grout) {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(sc.cols * 100, sc.rows * 100), new THREE.MeshStandardMaterial({ color: '#d8d0bf', roughness: 0.92 }));
    g.rotation.x = -Math.PI / 2; g.position.y = -1.6; g.receiveShadow = true; scene.add(g); geos.push(g.geometry);
  }
  renderer.setScissorTest(true);
  if (sc.icon) { // 正交、正上方、剛好框住磚面：縮成 64／32，也拿來量顏色
    const oc = new THREE.OrthographicCamera(-50, 50, 50, -50, 1, 1000); oc.up.set(0, 0, -1); oc.position.set(0, 300, 0); oc.lookAt(0, 0, 0);
    renderer.setViewport(0, 0, 1000, 1000); renderer.setScissor(0, 0, 1000, 1000); renderer.render(scene, oc);
    const top = document.createElement('canvas'); top.width = top.height = 1000; top.getContext('2d').drawImage(canvas, 0, sc.h - 1000, 1000, 1000, 0, 0, 1000, 1000);
    window.__stats[sc.key] = stats(top, sc.key);
    shrink(top, document.getElementById('ic-' + sc.key + '-64')); shrink(top, document.getElementById('ic-' + sc.key + '-32'));
  }
  for (const c of sc.cams) {
    const [vx, vy, vw, vh] = c.vp;
    const cam = new THREE.PerspectiveCamera(c.fov, vw / vh, c.near || 1, c.far || 3000);
    if (c.up) cam.up.set(...c.up);
    cam.position.set(...c.pos); cam.lookAt(...c.look);
    renderer.setViewport(vx, vy, vw, vh); renderer.setScissor(vx, vy, vw, vh); renderer.render(scene, cam);
  }
  for (const t of [colorTex, normalTex, dispTex]) t.dispose();
  for (const g of geos) g.dispose();
  topMat.dispose(); bodyMat.dispose(); envRT.dispose(); pmrem.dispose(); renderer.dispose();
}
try {
  for (const sc of SCENES) { await renderScene(sc); await new Promise((r) => requestAnimationFrame(r)); }
} catch (e) { console.error(e); window.__err = String(e); }
window.__ready = true;
</script></body></html>`;
fs.writeFileSync(path.join(HERE, 'r6/q4-material.html'), html);
console.log(
  `ok q4-material.html ${(html.length / 1024).toFixed(0)} KB`,
  'A',
  A.petal,
  A.core,
  A.leaf,
  A.ground,
  '→ LOW',
  LOW.petal,
  LOW.petal2,
  LOW.core,
  LOW.leaf,
);
