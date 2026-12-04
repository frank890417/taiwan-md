// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別 R6：釉面精緻版＋瑕疵與扭曲（12/04）
// 哲宇 13:03 看完 r6/q4-material.html：「好很多！ 不過可以釉面 質感 有機感所有這種方向的更精緻」
// 哲宇 13:11：「也加入一些正常但是有機的瑕疵 扭曲」
// 方向定了（第 3 片：釉面＋降彩度），這一頁不換方向，只往細處做。圖樣、配色（q4 的降彩度 A）都不動。
// 兩個要求分開擺：第 2 欄只有精緻，第 3 欄是精緻＋瑕疵扭曲，可以分別判斷。
// 渲染與上釉在 r6/glaze.js（第 1 版＝13:03 那一版，第 2 版＝精緻版），這裡只排頁面與場景。
// 用法：node docs/brand/tile/build-r6-q5.mjs  →  docs/brand/tile/r6/q5-glaze2.html（貼圖沿用 r6/tex/q4-*.svg）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const THREE_V = '0.170.0';

// 一片磚：兩版同一個解析度重渲（3072／片，近拍才看得到細節），同燈同鏡頭；上＝正上方、中＝斜看、下＝近拍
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
  h: 3600,
  icon: true,
  tex: 'q4-low',
  height: 'q4-height',
  cams: [
    { fov: 22, pos: [0, 330, 40], look: [0, 0, 4], vp: [0, 2400, 1200, 1200] },
    {
      fov: 27,
      pos: [42, 215, 202],
      look: [-2, -6, 2],
      vp: [0, 1200, 1200, 1200],
    },
    // 近拍：左下角那朵玫瑰和葉，從右前方低一點看，左上那盞柔光箱的倒影落在一部分釉面上
    { fov: 28, pos: [-4, 64, 84], look: [-33, 0, 33], vp: [0, 0, 1200, 1200] },
  ],
};
const NINE = {
  cols: 3,
  rows: 3,
  ppt: 1024,
  seg: 256,
  gap: 1.6,
  grout: true,
  shadow: 260,
  map: 4096,
  w: 2400,
  h: 1200,
  tex: 'q4-low',
  height: 'q4-height',
  cams: [
    {
      fov: 22,
      pos: [0, 960, 110],
      look: [0, 0, 10],
      near: 700,
      far: 1300,
      vp: [0, 0, 1200, 1200],
    },
    {
      fov: 30,
      pos: [95, 330, 400],
      look: [0, -10, 25],
      vp: [1200, 0, 1200, 1200],
    },
  ],
};
const LINE = '#f6edd4'; // q4 的線色（WARM）；瑕疵版線有粗有細，線色不從貼圖取
const SCENES = [
  { key: 'one1', gv: 1, ...ONE },
  { key: 'one2', gv: 2, ...ONE },
  { key: 'one3', gv: 2, flaws: true, line: LINE, ...ONE },
  { key: 'nine1', gv: 1, ...NINE },
  { key: 'nine2', gv: 2, ...NINE },
  { key: 'nine3', gv: 2, flaws: true, line: LINE, ...NINE },
];

const col = (key, title, note) =>
  `<figure><div class="stage"><canvas id="c-${key}" width="1200" height="3600"></canvas></div>
<figcaption><b>${title}</b>${note}</figcaption>
<div class="small"><canvas id="ic-${key}-64" width="128" height="128" class="s64"></canvas><canvas id="ic-${key}-32" width="64" height="64" class="s32"></canvas><i>64・32</i></div>
<p class="st" id="st-${key}">量測中…</p></figure>`;
const nine = (key, cap) =>
  `<figure><div class="stage"><canvas id="c-${key}" width="2400" height="1200"></canvas></div><figcaption>${cap}</figcaption></figure>`;

const html = `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Taiwan.md 花磚識別 R6：釉面精緻版＋瑕疵與扭曲（12/04）</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/"}}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f1ea;color:#1d2a2c;font:16px/1.7 -apple-system,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1320px;margin:0 auto;padding:48px 28px 90px}
h1{font-size:26px;margin:0 0 8px}h2{font-size:22px;margin:56px 0 6px;padding-top:28px;border-top:1px solid #d9d3c6}
.one{max-width:860px;margin:0 0 6px;color:#3b4a4c}
blockquote{margin:10px 0 14px;padding:10px 16px;border-left:3px solid #134d41;background:#ebe6db;max-width:52em;font-size:15px}
ol.changes{max-width:900px;margin:8px 0 6px;padding-left:1.4em;color:#3b4a4c}ol.changes li{margin:3px 0}ol.changes b{color:#1d2a2c}
.three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:22px;margin-top:22px;align-items:start}
figure{margin:0}.stage{background:#efece6;border-radius:4px;overflow:hidden}.stage canvas{display:block;width:100%;height:auto}
figcaption{margin-top:10px;font-size:14px;color:#3b4a4c}figcaption b{display:block;font-size:16px;color:#1d2a2c;margin-bottom:2px}
.small{display:flex;align-items:flex-end;gap:12px;margin-top:10px}.small .s64{width:64px;height:64px}.small .s32{width:32px;height:32px}.small canvas{border-radius:2px}
.small i{font-style:normal;font-size:12px;color:#6b7678}
.st{white-space:pre-line;margin:8px 0 0;font:12.5px/1.6 ui-monospace,Menlo,monospace;color:#3b4a4c;font-variant-numeric:tabular-nums}
.stack{display:grid;gap:22px;margin-top:22px}
.meta{margin-top:48px;font-size:13px;color:#6b7678;max-width:60em}
h3{font-size:16px;margin:18px 0 2px}
@media(max-width:900px){.three{grid-template-columns:1fr}}
</style></head><body>
<main>
<h1>釉面精緻版＋瑕疵與扭曲</h1>
<p class="one">你在 13:03 看完上一頁說：</p>
<blockquote>好很多！ 不過可以釉面 質感 有機感所有這種方向的更精緻</blockquote>
<p class="one">13:11 又說：</p>
<blockquote>也加入一些正常但是有機的瑕疵 扭曲</blockquote>
<p class="one">方向不換，只往細處做。圖樣和配色（上一頁第 3 片的降彩度 A）都沒動。兩個要求分開擺，可以分別看：左欄是上一頁的第 3 片，中欄只做精緻，右欄是精緻再加瑕疵與扭曲。三片用同一個解析度重渲、同一組燈和鏡頭。</p>
<h3>中欄：精緻</h3>
<ol class="changes">
<li><b>凸線像手擠的</b>：線的走向有一點不均，高度沿線有高有低。</li>
<li><b>斑駁有流向</b>：上一版是圓圓的雲霧，這一版是流開的釉；另外加了很細的釉粒。</li>
<li><b>積釉有深有淺</b>：凸線腳下那圈暗不再一樣粗，沿線有濃有淡。</li>
<li><b>積釉的地方顏色略偏</b>：綠往藍、粉往珊瑚，像釉厚的地方。</li>
<li><b>開片</b>：淺色釉上很淡的細裂紋（日治花磚常見的貫入），深色釉上幾乎看不到。</li>
<li><b>釉面</b>：大起伏之外加了很細的橘皮紋和幾個小氣孔，光澤有的地方亮、有的地方霧一點，反光更碎。</li>
</ol>
<h3>右欄：再加瑕疵與扭曲</h3>
<p class="one">只放正常燒製會有的，缺角、裂磚那種破損沒加。第一版你說太多（13:2x「那個瑕疵好像太多了XDDD」），這一版減過：縮釉拿掉（做出來像一塊塊方形貼紙）、溢線和鐵點各減到約三分之一。</p>
<ol class="changes">
<li><b>磚面翹曲</b>：每片燒得有一點彎、有一點斜，素坯跟著彎；反光在磚與磚之間會折一下。</li>
<li><b>色釉沒對準</b>：每片的色塊整片偏一點，有的地方色塊跑出凸線外。</li>
<li><b>線有粗有細</b>：同一條線走著走著變粗變細，走向也比中欄再歪一點。</li>
<li><b>溢過線</b>：幾處色釉漫過凸線，線上透出底下的顏色。</li>
<li><b>鐵點</b>：坯土裡的鐵燒成的褐色小點，淺色釉上看得到，深色釉上幾乎看不到。</li>
</ol>
<p class="one">每片由上到下：正上方、斜看、近拍（左下角那朵玫瑰和葉）。</p>

<h2>一片磚</h2>
<div class="three">
${col('one1', '上一版（13:03 的第 3 片）', '釉面＋降彩度，同一張貼圖，解析度提高重渲。')}
${col('one2', '精緻', '同一個圖樣、同一組顏色，釉做細。')}
${col('one3', '精緻＋瑕疵與扭曲', '中欄再加翹曲、套不準、線粗細、溢線、鐵點。')}
</div>

<h2>同一個模子九片</h2>
<p class="one">左邊正上方，右邊斜看。</p>
<div class="stack">
${nine('nine1', '上一版（13:03）')}
${nine('nine2', '精緻：每片的線、斑駁、開片、氣孔都各自不同')}
${nine('nine3', '精緻＋瑕疵與扭曲：每片彎的方向、偏的方向、鐵點的位置都不同')}
</div>

<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 釉面精緻版＋瑕疵與扭曲 · 2026-12-04 · 產生器 docs/brand/tile/build-r6-q5.mjs；渲染與上釉在 r6/glaze.js（第 1 版＝13:03、第 2 版＝精緻，flaws＝瑕疵與扭曲），貼圖沿用 r6/tex/q4-*.svg。燈、色調映射與 r6/render.html 一樣。牆、可變主視覺、兩套預設都還沒換。three.js ${THREE_V}，從 jsDelivr 載入。</p>
</main>
<script type="module">
import { renderScenes } from './glaze.js';
renderScenes(${JSON.stringify(SCENES)});
</script></body></html>
`;
fs.writeFileSync(path.join(HERE, 'r6/q5-glaze2.html'), html);
console.log(`ok q5-glaze2.html ${(html.length / 1024).toFixed(0)} KB`);
