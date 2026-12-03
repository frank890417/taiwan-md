// 花磚識別 R6 的 three.js 渲染（2026-12-03）。
// 哲宇 12/03 11:36：「可以用three.js渲染得更好看嗎.....?」
// 只換渲染：圖樣、配色、島都來自 build-r6.mjs 的同一份文法（tileTexture），不另外畫。
// 做法：同一片磚出兩張貼圖。color＝釉面顏色，height＝凸線白、磚面灰。
// 瀏覽器裡把 height 模糊成圓弧的凸線剖面，同時拿去做位移（真的凸起）和法線（光打上去有亮線）。
// 釉面只加清漆層的反光，不加雜訊、開片、髒污：乾淨的釉面。
// 用法：node docs/brand/tile/build-r6-3d.mjs  →  docs/brand/tile/r6/render.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAL, PRESETS, logoTile, tileTexture, DEFS_PAGE } from './build-r6.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const THREE_V = '0.170.0'; // 釘版本
const L = PRESETS.find((p) => p.key === 'light').spec;
const TEX = {
  color: tileTexture(L, 'color'),
  height: tileTexture(L, 'height'),
  ground: PAL[L.pal].ground,
};

const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Taiwan.md 花磚識別 R6：three.js 渲染</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500&family=Noto+Sans+TC:wght@400;500;700&family=IBM+Plex+Mono&display=swap" rel="stylesheet">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/"}}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#13222a;font:400 16px/1.7 "Noto Sans TC",system-ui,sans-serif}
main{max-width:1320px;margin:0 auto;padding:48px 24px 100px}
h1{font:500 40px/1.15 Newsreader,serif;margin:0 0 10px}.lede{max-width:48em;color:#435258;margin:0 0 8px}.meta{font:400 12px/1.6 "IBM Plex Mono",monospace;color:#435258}
.row{display:grid;grid-template-columns:260px 1fr;gap:28px;margin-top:30px;align-items:start}
.flat svg{display:block;width:100%;height:auto;border-radius:3%;box-shadow:0 1px 0 rgba(0,0,0,.1),0 12px 28px -18px rgba(10,30,34,.45)}
figcaption{font:400 12px/1.5 "IBM Plex Mono",monospace;margin-top:8px;color:#435258}
.stage{background:#efece6;border-radius:4px;overflow:hidden}.stage canvas{display:block;width:100%;height:auto}
.caps{display:grid;grid-template-columns:1fr 1fr}
footer{margin-top:40px;border-top:1px solid #dce3e1;padding-top:14px;color:#435258;font-size:13.5px;max-width:60em}
</style></head><body>
${DEFS_PAGE}
<main>
<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 three.js 渲染 · 2026-12-03</p>
<h1>同一片磚，當成真的磁磚來渲染</h1>
<p class="lede">左邊是 R6 的平面版（SVG 濾鏡模擬凸線）。右邊是同一份圖樣交給 three.js：凸線真的凸起來，釉面有清漆層的反光，光從左上來。沒有加雜訊或開片，釉面是乾淨的。</p>
<div class="row">
  <figure class="flat">${logoTile(L)}<figcaption>R6 平面版（淺色預設・青釉）</figcaption></figure>
  <figure><div class="stage"><canvas id="c" width="2000" height="1000"></canvas></div><div class="caps"><figcaption>正上方看</figcaption><figcaption>斜看</figcaption></div></figure>
</div>
<footer>產生器：docs/brand/tile/build-r6-3d.mjs（貼圖來自 build-r6.mjs 的 tileTexture）。three.js ${THREE_V}，從 jsDelivr 載入。</footer>
</main>
<script type="module">
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const TEX = ${JSON.stringify(TEX)};
const PX = 2048;
const svgCanvas = (svg) => new Promise((res, rej) => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = PX; c.getContext('2d').drawImage(img, 0, 0, PX, PX); res(c); }; img.onerror = rej; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(2000, 1000, false);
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
scene.environment = pmrem.fromScene(studio, 0.02).texture;
scene.environmentIntensity = 1.15;
// 主光從左上、壓低角度掃過磚面，凸線才有影子
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(-110, 90, -70);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 1, far: 400 });
key.shadow.radius = 6;
key.shadow.bias = -0.0002; key.shadow.normalBias = 0.05;
scene.add(key);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), new THREE.ShadowMaterial({ opacity: 0.16 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -8; floor.receiveShadow = true; scene.add(floor);

const [colorC, hRaw] = await Promise.all([svgCanvas(TEX.color), svgCanvas(TEX.height)]);
// 凸線剖面：模糊成圓弧
const hC = document.createElement('canvas'); hC.width = hC.height = PX;
const hx = hC.getContext('2d');
{ // 邊緣先往外補一圈再模糊，磚的四邊才不會往下塌
  const pad = 32, P = document.createElement('canvas'); P.width = P.height = PX + pad * 2; const px = P.getContext('2d');
  px.drawImage(hRaw, pad, pad);
  px.drawImage(hRaw, 0, 0, PX, 1, pad, 0, PX, pad); px.drawImage(hRaw, 0, PX - 1, PX, 1, pad, PX + pad, PX, pad);
  px.drawImage(hRaw, 0, 0, 1, PX, 0, pad, pad, PX); px.drawImage(hRaw, PX - 1, 0, 1, PX, PX + pad, pad, pad, PX);
  hx.filter = 'blur(6px)'; hx.drawImage(P, -pad, -pad); hx.filter = 'none';
}
// 法線圖（OpenGL 慣例，+Y 朝上）
const H = hx.getImageData(0, 0, PX, PX).data;
const nC = document.createElement('canvas'); nC.width = nC.height = PX;
const nx = nC.getContext('2d'), N = nx.createImageData(PX, PX), S = 16;
const h = (x, y) => H[((y < 0 ? 0 : y >= PX ? PX - 1 : y) * PX + (x < 0 ? 0 : x >= PX ? PX - 1 : x)) * 4] / 255;
for (let y = 0; y < PX; y++) for (let x = 0; x < PX; x++) {
  const dx = (h(x + 1, y) - h(x - 1, y)) * S, dy = (h(x, y + 1) - h(x, y - 1)) * S, l = Math.hypot(dx, dy, 1), i = (y * PX + x) * 4;
  N.data[i] = (-dx / l * 0.5 + 0.5) * 255; N.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; N.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; N.data[i + 3] = 255;
}
nx.putImageData(N, 0, 0);

const maxAniso = renderer.capabilities.getMaxAnisotropy();
const colorTex = new THREE.CanvasTexture(colorC); colorTex.colorSpace = THREE.SRGBColorSpace; colorTex.anisotropy = maxAniso;
const normalTex = new THREE.CanvasTexture(nC); normalTex.anisotropy = maxAniso;
const dispTex = new THREE.CanvasTexture(hC);
const glaze = { roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.08 };
const tile = new THREE.Group();
const top = new THREE.Mesh(new THREE.PlaneGeometry(100, 100, 512, 512), new THREE.MeshPhysicalMaterial({ map: colorTex, normalMap: normalTex, displacementMap: dispTex, displacementScale: 1.5, displacementBias: -0.34, ...glaze }));
top.rotation.x = -Math.PI / 2; top.castShadow = true; top.receiveShadow = true;
// 磚身側面是沒上釉的素坯（米白），上面那一層才是釉
const body = new THREE.Mesh(new RoundedBoxGeometry(100, 7.6, 100, 6, 1.3), new THREE.MeshStandardMaterial({ color: '#e6dccb', roughness: 0.85 }));
body.position.y = -3.85; body.castShadow = true;
tile.add(top, body); scene.add(tile);

// 兩個鏡頭：左正上方、右斜看
const camA = new THREE.PerspectiveCamera(22, 1, 1, 2000); camA.position.set(0, 330, 40); camA.lookAt(0, 0, 4);
const camB = new THREE.PerspectiveCamera(31, 1, 1, 2000); camB.position.set(-85, 200, 228); camB.lookAt(4, -8, -2); // 順著島的長軸從南方看過去，島是直的
renderer.setScissorTest(true);
for (const [cam, x] of [[camA, 0], [camB, 1000]]) { renderer.setViewport(x, 0, 1000, 1000); renderer.setScissor(x, 0, 1000, 1000); renderer.render(scene, cam); }
window.__ready = true;
</script></body></html>`;
fs.writeFileSync(path.join(HERE, 'r6/render.html'), html);
console.log(`ok ${(html.length / 1024).toFixed(0)} KB`);
