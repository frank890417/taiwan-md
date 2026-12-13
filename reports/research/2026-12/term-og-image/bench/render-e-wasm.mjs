// 方案 E 的 CPU 代理量測：Workers 上跑的是 satori + resvg 的 wasm 版，這裡在 Node 量同一組 wasm
import satori from 'satori';
import { initWasm, Resvg } from '@resvg/resvg-wasm';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { W, H, BG, lines } from './layout.mjs';
const req = createRequire(import.meta.url);
await initWasm(readFileSync(req.resolve('@resvg/resvg-wasm/index_bg.wasm')));
const font = readFileSync('NotoSansTC-Bold-sub.otf'),
  sc = readFileSync('NotoSansSC-Bold-sub.otf');
const terms = JSON.parse(readFileSync('terms.json', 'utf8')).slice(0, 200);
const el = (l) => ({
  type: 'div',
  props: {
    style: {
      width: W,
      height: H,
      background: BG,
      color: '#fff',
      display: 'flex',
      position: 'relative',
      fontFamily: 'T, SC',
    },
    children: [
      {
        type: 'div',
        props: {
          style: {
            position: 'absolute',
            left: 72,
            top: 60,
            fontSize: 28,
            opacity: 0.65,
          },
          children: l.eyebrow,
        },
      },
      {
        type: 'div',
        props: {
          style: {
            position: 'absolute',
            left: 72,
            top: 210,
            fontSize: 44,
            color: '#cbd5e1',
          },
          children: l.pre,
        },
      },
      {
        type: 'div',
        props: {
          style: {
            position: 'absolute',
            left: 72,
            top: 280,
            fontSize: l.bigSize,
          },
          children: l.big,
        },
      },
      {
        type: 'div',
        props: {
          style: {
            position: 'absolute',
            left: 72,
            bottom: 56,
            fontSize: 28,
            opacity: 0.65,
          },
          children: l.foot,
        },
      },
    ],
  },
});
const fonts = [
  { name: 'T', data: font, weight: 700 },
  { name: 'SC', data: sc, weight: 700 },
];
let ts = 0,
  tr = 0,
  png = 0;
const per = [];
for (const t of terms) {
  const a = performance.now();
  const svg = await satori(el(lines(t)), { width: W, height: H, fonts });
  const b = performance.now();
  const p = new Resvg(svg, {
    fitTo: { mode: 'width', value: W },
    font: { loadSystemFonts: false },
  })
    .render()
    .asPng();
  const c = performance.now();
  ts += b - a;
  tr += c - b;
  png += p.length;
  per.push(c - a);
}
per.sort((x, y) => x - y);
const n = terms.length;
console.log(
  `E wasm proxy n=${n}: satori ${(ts / n).toFixed(1)}ms + resvg-wasm ${(tr / n).toFixed(1)}ms = p50 ${per[n >> 1].toFixed(0)}ms p95 ${per[Math.floor(n * 0.95)].toFixed(0)}ms first ${per.length ? '' : ''} png mean ${Math.round(png / n)}B; font payload ${((font.length + sc.length) / 1024) | 0}KB`,
);
