// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別 R6 的 three.js 渲染（2026-12-03）。
// 哲宇 12/03 11:36：「可以用three.js渲染得更好看嗎.....?」→ 淺色預設那一片（8284cb8c4f）
// 哲宇 12/03 17:59：「方向對，繼續渲深色跟花磚牆(20*8)」→ 加深色預設那一片、20×8 的牆（整面＋近看）
// 只換渲染：圖樣、配色、島都來自 build-r6.mjs 的同一份文法，不另外畫。
// 做法：每個場景出兩張貼圖（r6/tex/）。color＝釉面顏色，height＝凸線白、磚面灰。
// 瀏覽器裡把 height 模糊成圓弧的凸線剖面，拿去做位移（真的凸起）和法線（光打上去有亮線）。
// 牆是一片一片的磚（各自一塊磚體），磚與磚之間是真的縫；貼圖照片數切給每一片。
// 燈、釉、色調映射四個場景同一套。只照貼圖密度換算模糊半徑與法線強度，照場景大小放大陰影範圍，
// 所以單片的參數代進去跟 8284cb8c4f 那一版一模一樣。
// 用法：node docs/brand/tile/build-r6-3d.mjs  →  docs/brand/tile/r6/render.html ＋ r6/tex/*.svg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PRESETS,
  logoTile,
  tileTexture,
  bigWall,
  wallStats,
  DEFS_PAGE,
} from './build-r6.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const THREE_V = '0.170.0'; // 釘版本
const LP = PRESETS.find((p) => p.key === 'light'),
  DP = PRESETS.find((p) => p.key === 'dark');
const STAGE = { light: '#efece6', dark: DP.bg };

// 單片：跟 8284cb8c4f 同一組鏡頭與陰影
const ONE = {
  cols: 1,
  rows: 1,
  ppt: 2048,
  seg: 512,
  gap: 0,
  grout: false,
  shadow: 110,
  map: 2048,
  w: 2000,
  h: 1000,
  cams: [
    { fov: 22, pos: [0, 330, 40], look: [0, 0, 4], vp: [0, 0, 1000, 1000] },
    // 順著島的長軸從南方看過去，島是直的
    {
      fov: 31,
      pos: [-85, 200, 228],
      look: [4, -8, -2],
      vp: [1000, 0, 1000, 1000],
    },
  ],
};
// 近看：從整面牆切出 9×5 片重畫（第 7 欄、第 3 列那片標誌磚在這一塊的正中）；鏡頭只框裡面，看不到這一塊的邊，讀起來是一面牆
const CLOSE = { i0: 2, j0: 0, w: 9, h: 5 };
const SCENES = [
  {
    key: 'light',
    ...ONE,
    tex: {
      color: tileTexture(LP.spec, 'color'),
      height: tileTexture(LP.spec, 'height'),
    },
  },
  {
    key: 'dark',
    ...ONE,
    tex: {
      color: tileTexture(DP.spec, 'color'),
      height: tileTexture(DP.spec, 'height'),
    },
  },
  {
    // 整面：正上方遠遠看，每片 100 像素左右，凸起只靠法線，立體感交給磚體與磚縫
    key: 'wall',
    cols: 20,
    rows: 8,
    ppt: 320,
    seg: 1,
    gap: 1.6,
    grout: true,
    shadow: 1150,
    map: 4096,
    w: 3000,
    h: 1200,
    // 鏡頭離牆近五千單位：近平面要跟著拉遠，不然深度分不出磚面和素坯頂面（只差 0.05），素坯會蓋過磚面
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
    tex: {
      color: bigWall({ mode: 'color', ppt: 320 }),
      height: bigWall({ mode: 'height', ppt: 320 }),
    },
  },
  {
    key: 'close',
    cols: CLOSE.w,
    rows: CLOSE.h,
    ppt: 640,
    seg: 256, // 每片 256 格（0.39 單位一格），128 格時凸線邊緣會抖
    gap: 1.6,
    grout: true,
    shadow: 350,
    map: 4096,
    w: 2000,
    h: 1000,
    cams: [
      {
        fov: 30,
        pos: [-105, 225, 320],
        look: [50, -10, 45],
        vp: [0, 0, 2000, 1000],
      },
    ],
    tex: {
      color: bigWall({ ...CLOSE, mode: 'color', ppt: 640 }),
      height: bigWall({ ...CLOSE, mode: 'height', ppt: 640 }),
    },
  },
];
// 12/04 他：「收一版比」。只做減法：拿掉邊花、釉白磚的中心花留白；交會點的花、彩色磚、標誌磚、燈、鏡頭都不動。
// 接在清單最後面：貼圖的 class 編號是流水號，加在後面前面四個場景的貼圖才一個字都不變
const CALM = { edges: false, creamBody: false };
const WALL_SC = SCENES.find((s) => s.key === 'wall'),
  CLOSE_SC = SCENES.find((s) => s.key === 'close');
SCENES.push(
  {
    ...WALL_SC,
    key: 'wallCalm',
    tex: {
      color: bigWall({ mode: 'color', ppt: 320, layers: CALM }),
      height: bigWall({ mode: 'height', ppt: 320, layers: CALM }),
    },
  },
  {
    ...CLOSE_SC,
    key: 'closeCalm',
    tex: {
      color: bigWall({ ...CLOSE, mode: 'color', ppt: 640, layers: CALM }),
      height: bigWall({ ...CLOSE, mode: 'height', ppt: 640, layers: CALM }),
    },
  },
);
fs.mkdirSync(path.join(HERE, 'r6/tex'), { recursive: true });
for (const s of SCENES)
  for (const m of ['color', 'height'])
    fs.writeFileSync(path.join(HERE, `r6/tex/${s.key}-${m}.svg`), s.tex[m]);
const SC = SCENES.map(({ tex, ...s }) => s);
const ST = wallStats();
const STC = wallStats(20, 8, CALM);
// 上一版的對照：畫完之後直接從那張 canvas 複製過來，不重渲
const copyFig = (src, id, caps) =>
  `<figure><div class="stage"><canvas id="c-${id}" data-copy="c-${src}" width="${SC.find((s) => s.key === src).w}" height="${SC.find((s) => s.key === src).h}"></canvas></div><div class="caps">${caps.map((c) => `<figcaption>${c}</figcaption>`).join('')}</div></figure>`;

const canvasFig = (key, caps, dark) =>
  `<figure><div class="stage${dark ? ' dark' : ''}"><canvas id="c-${key}" width="${SC.find((s) => s.key === key).w}" height="${SC.find((s) => s.key === key).h}"></canvas></div><div class="caps" style="grid-template-columns:repeat(${caps.length},1fr)">${caps.map((c) => `<figcaption>${c}</figcaption>`).join('')}</div></figure>`;

const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Taiwan.md 花磚識別 R6：three.js 渲染</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500&family=Noto+Sans+TC:wght@400;500;700&family=IBM+Plex+Mono&display=swap" rel="stylesheet">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/"}}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#13222a;font:400 16px/1.7 "Noto Sans TC",system-ui,sans-serif}
main{max-width:1320px;margin:0 auto;padding:48px 24px 100px}
h1{font:500 40px/1.15 Newsreader,serif;margin:0 0 10px}.lede{max-width:48em;color:#435258;margin:0 0 8px}.meta{font:400 12px/1.6 "IBM Plex Mono",monospace;color:#435258}
blockquote{margin:14px 0 0;padding:10px 16px;border-left:3px solid #007864;background:#f3f6f5;max-width:46em;font-size:15px}
section{margin-top:64px}section>header{display:grid;grid-template-columns:auto 1fr;column-gap:18px;align-items:baseline;border-top:1px solid #13222a;padding-top:14px}
.k{font:500 40px/1 Newsreader,serif}h2{font:700 24px/1.3 "Noto Sans TC";margin:0}.one{grid-column:2;margin:6px 0 0;max-width:50em;color:#435258}
.row{display:grid;grid-template-columns:260px 1fr;gap:28px;margin-top:30px;align-items:start}
.flat svg{display:block;width:100%;height:auto;border-radius:3%;box-shadow:0 1px 0 rgba(0,0,0,.1),0 12px 28px -18px rgba(10,30,34,.45)}
.flat.dark{background:${STAGE.dark};padding:22px;border-radius:4px}
figure{margin:0}figcaption{font:400 12px/1.5 "IBM Plex Mono",monospace;margin-top:8px;color:#435258}
.stage{background:${STAGE.light};border-radius:4px;overflow:hidden}.stage.dark{background:${STAGE.dark}}.stage canvas{display:block;width:100%;height:auto}
.caps{display:grid}
.wallrow{margin-top:30px}.stack{display:grid;gap:18px;margin-top:30px}.two{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:28px;align-items:start}
.flatwall{background:#fff;border:1px solid #dce3e1;border-radius:4px;padding:16px}.flatwall svg{display:block;width:100%;height:auto}
.rules{margin-top:28px;background:#f3f6f5;padding:16px 20px;border-radius:4px;max-width:60em}.rules ol{margin:6px 0 0;padding-left:1.4em}.rules p{margin:10px 0 0}
footer{margin-top:56px;border-top:1px solid #dce3e1;padding-top:14px;color:#435258;font-size:13.5px;max-width:60em}footer li{margin:4px 0}
@media(max-width:1000px){.row,.two{grid-template-columns:1fr}.row .flat{max-width:260px}}
</style></head><body>
${DEFS_PAGE}
<main>
<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 three.js 渲染 · 2026-12-03（第三段 12-04 加）</p>
<h1>當成真的磁磚來渲染：兩套預設、20×8 花磚牆</h1>
<p class="lede">你在 12/03 17:59 說的：</p>
<blockquote>方向對，繼續渲深色跟花磚牆(20*8)</blockquote>
<p class="lede" style="margin-top:14px">淺色那片就是你看過的那一張，沒有動。深色那片用同一組燈光、同一種釉，只換貼圖。牆是乙那面 3×3 放大成 20 欄 × 8 列，排法改成規則。釉面一樣只有清漆層的反光，沒有加雜訊、開片、髒污。</p>

<section>
  <header><span class="k">一</span><h2>兩套預設</h2><p class="one">左邊是 R6 的平面版，右邊是 three.js。深色預設放在深色頁首的底色 ${STAGE.dark} 上看。</p></header>
  <div class="row" id="row-light">
    <figure class="flat">${logoTile(LP.spec)}<figcaption>R6 平面版（淺色預設・青釉）</figcaption></figure>
    ${canvasFig('light', ['正上方看', '斜看'])}
  </div>
  <div class="row" id="row-dark">
    <figure class="flat dark">${logoTile(DP.spec)}<figcaption style="color:#9fb0b4">R6 平面版（深色預設・釉白底深青島）</figcaption></figure>
    ${canvasFig('dark', ['正上方看', '斜看'], true)}
  </div>
</section>

<section>
  <header><span class="k">二</span><h2>20×8 花磚牆</h2><p class="one">乙那面 3×3 的秩序放大：釉白磚和彩色磚排成棋盤，標誌磚每四欄、每四列一片，四角是玫瑰。160 片裡有 ${ST.kinds} 種不同的磚（彩色 ${ST.colored} 種、釉白 ${ST.cream} 種、標誌 ${ST.logos} 種）。</p></header>
  <div class="wallrow" id="wall-full">${canvasFig('wall', ['正上方看，整面 160 片'])}</div>
  <div class="two" id="wall-two">
    ${canvasFig('close', ['近看：從整面切出一塊重畫，左上那片島是第 7 欄、第 3 列的標誌磚'])}
    <figure><div class="flatwall">${bigWall()}</div><figcaption>平面版（同一面牆，SVG 濾鏡模擬凸線）</figcaption></figure>
  </div>
  <div class="rules"><b>排法的規則</b><ol>
    <li>釉白磚和彩色磚照棋盤排。</li>
    <li>標誌磚每四欄、每四列一片，20×8 有十片。十片各是可變主視覺的一種：釉組、島的填法、角落的葉都照規則輪。</li>
    <li>彩色磚的釉底在七種裡輪，對角相鄰的兩片不會同色；中心花在八種裡輪，四周八片都跟它不同。</li>
    <li>交會點：標誌磚的四個角是玫瑰，其他輪流圓扇、圓瓣。碰到標誌磚的邊不放小邊花。</li>
  </ol>
  <p>規則只看磚在第幾欄、第幾列，所以牆可以一直往外加，從哪裡切一塊出來都跟整面對得上（左邊近看那張就是切出來重畫的）。</p>
  <p>「每片都不一樣」這一版還做不到：中心花 8 種、彩色釉底 7 種，160 片一定會重複。要每片都不同，文法得再加會連續變的東西（花色的排列、冰裂的種子之類），這一版沒有動文法。</p></div>
</section>

<section>
  <header><span class="k">三</span><h2>收一版（12/04）</h2><p class="one">你在 12/04 說「收一版比」。這一版只做減法：拿掉兩層，其他都沒動，包括釉底和中心花的輪法、十片標誌磚、燈、鏡頭。上面是 12/03 那面，下面是這一版。</p><p class="one"><b>定了（12/04 11:44）</b>：你說「白色的部分不要去掉 我不要收一版的」。牆維持上一版的密度，這一段留著當紀錄，三個開關留在產生器裡，預設值就是上一版。</p></header>
  <div class="stack" id="calm-full">
    ${copyFig('wall', 'wall-prev', [`上一版（12/03）：中心花 ${ST.bodies - ST.logos}、邊花 ${ST.edges}、交會點的花 ${ST.junctions}（另有標誌磚 ${ST.logos} 片）`])}
    ${canvasFig('wallCalm', [`這一版（12/04）：中心花 ${STC.bodies - STC.logos}、邊花 ${STC.edges}、交會點的花 ${STC.junctions}（另有標誌磚 ${STC.logos} 片）`])}
  </div>
  <div class="two" id="calm-close">
    ${copyFig('close', 'close-prev', ['上一版，近看'])}
    ${canvasFig('closeCalm', ['這一版，近看（同一塊、同一個鏡頭）'])}
  </div>
  <div class="rules"><b>拿掉的</b><ol>
    <li>邊花：磚邊中點的小花 ${ST.edges} 朵，全部拿掉。</li>
    <li>釉白磚的中心花：${ST.bodies - STC.bodies} 朵拿掉。釉白磚變成留白的釉面，只剩四個角拼出來的花。</li>
  </ol>
  <p><b>留著的</b>：交會點的花 ${STC.junctions} 朵（四片拼成一整朵，其中 ${STC.roses} 朵是標誌磚四角的玫瑰）、彩色磚的中心花、十片標誌磚。</p>
  <p><b>代價</b>：${ST.bodies - STC.bodies} 片釉白磚現在都一樣，160 片從 ${ST.kinds} 種變成 ${STC.kinds} 種。牆越乾淨，離「每片都不一樣」越遠，這兩件事互相拉扯。</p>
  <p>另外試了兩種沒選：只拿掉邊花，看起來跟上一版幾乎一樣；交會點的花再減半，每片磚只剩對角兩個角有花，不像實物花磚四個角對稱。三層各有開關，哪一層要回來可以單獨開。</p></div>
</section>

<footer><ul>
<li>產生器：docs/brand/tile/build-r6-3d.mjs；貼圖在 r6/tex/，來自 build-r6.mjs 的 tileTexture 與 bigWall。three.js ${THREE_V}，從 jsDelivr 載入。</li>
<li>牆的彩色釉底比乙多一種苦楝紫（tone(苦楝紫, 0.4)），七種才排得開。新調的顏色還沒跑 tokens-audit。</li>
<li>整面那張每片只有一百多像素寬，凸線靠法線圖；近看那張的凸線是真的位移。</li>
</ul></footer>
</main>
<script type="module">
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const SCENES = ${JSON.stringify(SC)};
const loadCanvas = (url, W, H) => new Promise((res, rej) => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(img, 0, 0, W, H); res(c); }; img.onerror = () => rej(new Error('load ' + url)); img.src = url; });
const glaze = { roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.08 };

async function renderScene(sc) {
  const canvas = document.getElementById('c-' + sc.key);
  const W = sc.cols * sc.ppt, Ht = sc.rows * sc.ppt;
  const k = sc.ppt / 2048; // 貼圖密度對單片的倍數：模糊半徑、法線強度照這個換算
  const sk = sc.shadow / 110; // 場景大小對單片的倍數：燈的位置、陰影範圍照這個放大
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  if (W > renderer.capabilities.maxTextureSize) throw new Error(sc.key + ' 貼圖 ' + W + ' 超過 ' + renderer.capabilities.maxTextureSize);
  renderer.setPixelRatio(1);
  renderer.setSize(sc.w, sc.h, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; // 為了顏色準：Khronos 的中性色調映射，不用電影感的那種
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  // 攝影棚：暗灰的房間＋左上一盞柔光箱。釉面上會映出一塊柔和的亮面，而不是一整片反白
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: 0x5a5856, side: THREE.BackSide })));
  const box = new THREE.Mesh(new THREE.PlaneGeometry(30, 18), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  box.material.color.setScalar(5); box.position.set(-22, 30, -18); box.lookAt(0, 0, 0); studio.add(box);
  const fillBox = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  fillBox.material.color.setScalar(1.2); fillBox.position.set(30, 18, 25); fillBox.lookAt(0, 0, 0); studio.add(fillBox);
  const envRT = pmrem.fromScene(studio, 0.02);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 1.15;
  // 主光從左上、壓低角度掃過磚面，凸線才有影子
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-110 * sk, 90 * sk, -70 * sk);
  key.castShadow = true;
  key.shadow.mapSize.set(sc.map, sc.map);
  Object.assign(key.shadow.camera, { left: -sc.shadow, right: sc.shadow, top: sc.shadow, bottom: -sc.shadow, near: 1, far: 400 * sk });
  key.shadow.radius = 6;
  const texel = (2 * sc.shadow) / sc.map / (220 / 2048);
  key.shadow.bias = -0.0002; key.shadow.normalBias = 0.05 * texel;
  scene.add(key);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1000 * sk, 1000 * sk), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -8; floor.receiveShadow = true; scene.add(floor);

  const [colorC, hRaw] = await Promise.all([loadCanvas('tex/' + sc.key + '-color.svg', W, Ht), loadCanvas('tex/' + sc.key + '-height.svg', W, Ht)]);
  // 凸線剖面：模糊成圓弧。邊緣先往外補一圈再模糊，磚牆的四邊才不會往下塌
  const hC = document.createElement('canvas'); hC.width = W; hC.height = Ht;
  const hx = hC.getContext('2d', { willReadFrequently: true });
  {
    const pad = Math.round(32 * k), P = document.createElement('canvas'); P.width = W + pad * 2; P.height = Ht + pad * 2; const px = P.getContext('2d');
    px.drawImage(hRaw, pad, pad);
    px.drawImage(hRaw, 0, 0, W, 1, pad, 0, W, pad); px.drawImage(hRaw, 0, Ht - 1, W, 1, pad, Ht + pad, W, pad);
    px.drawImage(hRaw, 0, 0, 1, Ht, 0, pad, pad, Ht); px.drawImage(hRaw, W - 1, 0, 1, Ht, W + pad, pad, pad, Ht);
    hx.filter = 'blur(' + 6 * k + 'px)'; hx.drawImage(P, -pad, -pad); hx.filter = 'none';
    P.width = P.height = 0; hRaw.width = hRaw.height = 0;
  }
  // 法線圖（OpenGL 慣例，+Y 朝上）
  const Hd = hx.getImageData(0, 0, W, Ht).data;
  const nC = document.createElement('canvas'); nC.width = W; nC.height = Ht;
  const nx = nC.getContext('2d'), N = nx.createImageData(W, Ht), S = 16 * k;
  const h = (x, y) => Hd[((y < 0 ? 0 : y >= Ht ? Ht - 1 : y) * W + (x < 0 ? 0 : x >= W ? W - 1 : x)) * 4] / 255;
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
  const topMat = new THREE.MeshPhysicalMaterial({ map: colorTex, normalMap: normalTex, ...disp, ...glaze });
  // 磚身側面是沒上釉的素坯（米白），上面那一層才是釉
  const T = 100 - sc.gap;
  const bodyGeo = new RoundedBoxGeometry(T, 7.6, T, 6, 1.3);
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#e6dccb', roughness: 0.85 });
  const geos = [bodyGeo];
  for (let j = 0; j < sc.rows; j++) for (let i = 0; i < sc.cols; i++) {
    const geo = new THREE.PlaneGeometry(T, T, sc.seg, sc.seg); geos.push(geo);
    const uv = geo.attributes.uv; // 每片磚拿整張貼圖裡自己那一格
    for (let q = 0; q < uv.count; q++) uv.setXY(q, (i + uv.getX(q)) / sc.cols, (sc.rows - 1 - j + uv.getY(q)) / sc.rows);
    const x = (i + 0.5) * 100 - sc.cols * 50, z = (j + 0.5) * 100 - sc.rows * 50;
    const top = new THREE.Mesh(geo, topMat);
    top.rotation.x = -Math.PI / 2; top.position.set(x, 0, z); top.castShadow = true; top.receiveShadow = true;
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.set(x, -3.85, z); body.castShadow = true;
    scene.add(top, body);
  }
  if (sc.grout) { // 磚縫：比磚面低一點的灰泥
    const g = new THREE.Mesh(new THREE.PlaneGeometry(sc.cols * 100, sc.rows * 100), new THREE.MeshStandardMaterial({ color: '#d8d0bf', roughness: 0.92 }));
    g.rotation.x = -Math.PI / 2; g.position.y = -1.6; g.receiveShadow = true; scene.add(g); geos.push(g.geometry);
  }

  renderer.setScissorTest(true);
  for (const c of sc.cams) {
    const [vx, vy, vw, vh] = c.vp;
    const cam = new THREE.PerspectiveCamera(c.fov, vw / vh, c.near || 1, c.far || 2000);
    if (c.up) cam.up.set(...c.up);
    cam.position.set(...c.pos); cam.lookAt(...c.look);
    renderer.setViewport(vx, vy, vw, vh); renderer.setScissor(vx, vy, vw, vh); renderer.render(scene, cam);
  }
  // 畫完就放掉，下一個場景才有記憶體
  for (const t of [colorTex, normalTex, dispTex]) t.dispose();
  for (const g of geos) g.dispose();
  topMat.dispose(); bodyMat.dispose(); envRT.dispose(); pmrem.dispose(); renderer.dispose();
  colorC.width = colorC.height = nC.width = nC.height = hC.width = hC.height = 0;
}
try {
  for (const sc of SCENES) { await renderScene(sc); await new Promise((r) => requestAnimationFrame(r)); }
  for (const d of document.querySelectorAll('canvas[data-copy]')) d.getContext('2d').drawImage(document.getElementById(d.dataset.copy), 0, 0);
} catch (e) { console.error(e); window.__err = String(e); }
window.__ready = true;
</script></body></html>`;
fs.writeFileSync(path.join(HERE, 'r6/render.html'), html);
console.log(`ok render.html ${(html.length / 1024).toFixed(0)} KB`, ST);
for (const s of SCENES)
  console.log(
    s.key,
    ['color', 'height']
      .map((m) => `${m} ${(s.tex[m].length / 1024).toFixed(0)} KB`)
      .join(', '),
  );
