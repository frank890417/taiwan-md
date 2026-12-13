// 方案 B（公平版）：4 個 worker thread，只出一種格式，跟 A 的 4 worker 對齊
import {
  Worker,
  isMainThread,
  parentPort,
  workerData,
} from 'node:worker_threads';
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
const FMT = process.argv[2] || 'jpg';
const N = Number(process.argv[3] || 4);
if (isMainThread) {
  const terms = JSON.parse(readFileSync('terms.json', 'utf8'));
  const out = `out-b2-${FMT}`;
  mkdirSync(out, { recursive: true });
  const t0 = performance.now();
  const chunks = Array.from({ length: N }, (_, i) =>
    terms.filter((_, j) => j % N === i),
  );
  await Promise.all(
    chunks.map(
      (c) =>
        new Promise((res, rej) => {
          const w = new Worker(new URL(import.meta.url), {
            workerData: { c, out, FMT },
            argv: [FMT, String(N)],
          });
          w.on('message', res);
          w.on('error', rej);
        }),
    ),
  );
  const ms = performance.now() - t0;
  const ext = FMT === 'png8' ? 'png' : FMT;
  const sz = terms
    .map((t) => statSync(`${out}/${t.id}.${ext}`).size)
    .sort((a, b) => a - b);
  const n = sz.length;
  console.log(
    `B2 ${FMT} ${N}w: n=${n} total=${(ms / 1000).toFixed(1)}s (${(ms / n).toFixed(1)}ms/term wall) mean=${Math.round(sz.reduce((a, b) => a + b, 0) / n)}B median=${sz[n >> 1]} p95=${sz[Math.floor(n * 0.95)]} max=${sz[n - 1]} total=${(sz.reduce((a, b) => a + b, 0) / 1048576).toFixed(1)}MB`,
  );
} else {
  const { default: satori } = await import('satori');
  const { Resvg } = await import('@resvg/resvg-js');
  const sharp = createRequire('/Users/cheyuwu/Projects/taiwan-md/package.json')(
    'sharp',
  );
  const { W, H, BG, lines } = await import('./layout.mjs');
  const fonts = [
    { name: 'T', data: readFileSync('NotoSansTC-Bold-sub.otf'), weight: 700 },
    { name: 'SC', data: readFileSync('NotoSansSC-Bold-sub.otf'), weight: 700 },
  ];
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
        l.chip
          ? {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  right: 72,
                  top: 56,
                  fontSize: 26,
                  padding: '8px 18px',
                  border: '2px solid #f39c12',
                  color: '#f39c12',
                  borderRadius: 999,
                },
                children: l.chip,
              },
            }
          : null,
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
              lineHeight: 1.1,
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
      ].filter(Boolean),
    },
  });
  const { c, out, FMT } = workerData;
  for (const t of c) {
    const svg = await satori(el(lines(t)), { width: W, height: H, fonts });
    const png = new Resvg(svg, { font: { loadSystemFonts: false } })
      .render()
      .asPng();
    let buf,
      ext = FMT;
    if (FMT === 'jpg')
      buf = await sharp(png).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
    else if (FMT === 'jpgfast') {
      buf = await sharp(png).jpeg({ quality: 85 }).toBuffer();
    } else if (FMT === 'webp')
      buf = await sharp(png).webp({ quality: 85 }).toBuffer();
    else if (FMT === 'png8') {
      buf = await sharp(png)
        .png({ palette: true, colours: 64, compressionLevel: 9 })
        .toBuffer();
      ext = 'png';
    } else if (FMT === 'svg') buf = Buffer.from(svg);
    writeFileSync(`${out}/${t.id}.${ext}`, buf);
  }
  parentPort.postMessage('done');
}
