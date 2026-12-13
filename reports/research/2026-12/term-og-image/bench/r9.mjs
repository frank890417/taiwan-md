// R8（01:5x 哲宇）：「來源待查證」不准擠版面 → 併進中國用語標籤同一行；底線拿掉；底部放標準字（花磚＋Taiwan.md）；加深色版
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire('/Users/cheyuwu/Projects/taiwan-md/package.json')(
  'sharp',
);
const B =
  '/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8/public/brand/';
// 識別系統 v2 tokens（docs/brand/tokens.json）
const THEME = {
  light: {
    bg: '#f3f6f5',
    ink1: '#13222a',
    ink2: '#435258',
    ink3: '#5d6c71',
    brand: '#007864',
    lineStrong: '#7f8d8c',
    warn: '#9a5b00',
    tile: 'tile/taiwanmd-tile-light.svg',
    wm: { '#13222a': '#13222a', '#007864': '#007864' },
  },
  dark: {
    bg: '#0f1b1f',
    ink1: '#e9f0ee',
    ink2: '#b9c6c5',
    ink3: '#8d9d9e',
    brand: '#45c2ab',
    lineStrong: '#5f7479',
    warn: '#e2a64b',
    tile: 'tile/taiwanmd-tile-dark.svg',
    wm: { '#13222a': '#e9f0ee', '#007864': '#45c2ab' },
  },
};
const fonts = [
  {
    name: 'Serif',
    data: readFileSync('NotoSerifTC-Black-sub.otf'),
    weight: 900,
  },
  {
    name: 'Sans',
    data: readFileSync('NotoSansTC-Medium-sub.otf'),
    weight: 500,
  },
  { name: 'Sans', data: readFileSync('NotoSansTC-Bold-sub.otf'), weight: 700 },
  { name: 'SC', data: readFileSync('NotoSansSC-Bold-sub.otf'), weight: 700 },
];
const u = (s) =>
  'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const WM_SRC = readFileSync(B + 'taiwanmd-wordmark.svg', 'utf8'); // viewBox 5344.5 × 1031.5
const W = 1200,
  H = 630;
const d = (st, children) => ({
  type: 'div',
  props: { style: { display: 'flex', ...st }, children },
});
const img = (src, w, h, st = {}) => ({
  type: 'img',
  props: { src, width: w, height: h, style: st },
});
const LABEL = {
  evidenced: { a: '中國用語', b: '台灣用語' },
  diverging: { a: '中國用語', b: '台灣多半說' },
  'same-word': { a: '兩岸都用', b: '台灣比較常說' },
  unverified: { a: '中國用語', hedge: '有人回報・待查證', b: '台灣用語' },
};
// 視覺寬度：全形字算 1、半形算 0.55（Adidas 不該因為 6 個字母被當成長詞）
const len = (s) =>
  [...s].reduce((n, c) => n + (c.charCodeAt(0) < 0x2e80 ? 0.55 : 1), 0);
const fit = (s, max, width) =>
  Math.min(max, Math.floor(width / Math.max(len(s), 1)));
function R8(t, mode) {
  const C = THEME[mode],
    L = LABEL[t.bucket];
  const label = (s, color, size = 26) =>
    d(
      {
        fontFamily: 'Sans',
        fontWeight: 500,
        fontSize: size,
        letterSpacing: '0.14em',
        color,
      },
      s,
    );
  const labelA = (size = 26) => label(L.a, C.ink3, size);
  // 待查證：絕對定位在中國說法正下方，不佔寬高，四類詞的版面完全一樣
  const hedge = (top) =>
    L.hedge
      ? d(
          {
            position: 'absolute',
            top,
            left: -200,
            right: -200,
            justifyContent: 'center',
          },
          [label(L.hedge, C.warn, 22)],
        )
      : null;
  const ARROW = u(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="24" viewBox="0 0 64 24"><path d="M2 12H60M48 2l12 10-12 10" fill="none" stroke="${C.lineStrong}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  );
  const ARROW_DOWN = u(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="40" viewBox="0 0 24 40"><path d="M12 2V36M3 26l9 10 9-10" fill="none" stroke="${C.lineStrong}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  );
  const wm = u(
    WM_SRC.replace(/#13222a/g, C.wm['#13222a']).replace(
      /#007864/g,
      C.wm['#007864'],
    ),
  );
  const tile =
    'data:image/svg+xml;base64,' + readFileSync(B + C.tile).toString('base64');
  let body;
  if (len(t.taiwan) > 5 || len(t.china) > 5) {
    body = d({ flexDirection: 'column', alignItems: 'center' }, [
      labelA(24),
      d(
        { position: 'relative', marginTop: 6 },
        [
          d(
            {
              fontFamily: 'Sans, SC',
              fontWeight: 500,
              fontSize: fit(t.china, 50, 900),
              color: C.ink3,
              lineHeight: 1.15,
            },
            t.china,
          ),
          L.hedge
            ? d(
                {
                  position: 'absolute',
                  left: '100%',
                  top: 0,
                  bottom: 0,
                  marginLeft: 18,
                  alignItems: 'center',
                  width: 260,
                },
                [label(L.hedge, C.warn, 22)],
              )
            : null,
        ].filter(Boolean),
      ),
      img(ARROW_DOWN, 18, 30, { margin: '12px 0 10px' }),
      label(L.b, C.brand, 24),
      d(
        {
          marginTop: 8,
          fontFamily: 'Serif',
          fontWeight: 900,
          fontSize: fit(t.taiwan, 96, 1040),
          color: C.ink1,
          lineHeight: 1.1,
        },
        t.taiwan,
      ),
    ]);
  } else {
    // R9（01:46 哲宇）：以垂直置中為基準。每欄＝標籤＋詞＋等高的隱形墊片，詞落在欄的正中；
    // 整排 alignItems:center → 兩個詞的中線與箭頭在同一條線上，標籤各自緊貼自己的詞。
    const tsz = fit(t.taiwan, 132, 480),
      csz = Math.round(Math.min(tsz * 0.62, fit(t.china, 80, 340)));
    const LAB_H = 36,
      GAP = 8;
    const col = (lab, word, font, size, color, extra) =>
      d(
        { position: 'relative', flexDirection: 'column', alignItems: 'center' },
        [
          d({ height: LAB_H, alignItems: 'flex-end' }, [lab]),
          d(
            {
              marginTop: GAP,
              marginBottom: GAP,
              fontFamily: font,
              fontWeight: font === 'Serif' ? 900 : 500,
              fontSize: size,
              color,
              lineHeight: 1.05,
            },
            word,
          ),
          d(
            { height: LAB_H, position: 'relative', width: 10 },
            extra ? [extra] : '',
          ),
        ],
      );
    const hedgeBelow = L.hedge
      ? d(
          {
            position: 'absolute',
            top: 0,
            left: -200,
            right: -200,
            justifyContent: 'center',
          },
          [label(L.hedge, C.warn, 22)],
        )
      : null;
    body = d({ alignItems: 'center', gap: 56 }, [
      col(labelA(), t.china, 'Sans, SC', csz, C.ink3, hedgeBelow),
      img(ARROW, 56, 22),
      col(label(L.b, C.brand), t.taiwan, 'Serif', tsz, C.ink1),
    ]);
  }
  return d({ width: W, height: H, background: C.bg, fontFamily: 'Sans, SC' }, [
    d(
      {
        position: 'absolute',
        top: 60,
        left: 0,
        width: W,
        justifyContent: 'center',
      },
      [label('用語保存計畫 ・ 兩岸用語對照', C.ink2, 28)],
    ),
    d(
      {
        position: 'absolute',
        top: 120,
        left: 0,
        width: W,
        height: H - 120 - 110,
        alignItems: 'center',
        justifyContent: 'center',
      },
      [body],
    ),
    d(
      {
        position: 'absolute',
        top: H - 96,
        left: 0,
        width: W,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 14,
      },
      [
        img(tile, 40, 40, { borderRadius: 4 }),
        img(wm, Math.round((34 * 5344.5) / 1031.5), 34),
      ],
    ),
  ]);
}
const terms = JSON.parse(readFileSync('terms.json', 'utf8'));
const by = Object.fromEntries(terms.map((t) => [t.id, t]));
mkdirSync('r9', { recursive: true });
const ids = ['辦公大樓', '賽博對賬', '128位元', '串流', 'Adidas', 'video'];
for (const mode of ['light', 'dark'])
  for (const id of ids) {
    const svg = await satori(R8(by[id], mode), { width: W, height: H, fonts });
    const png = new Resvg(svg, { font: { loadSystemFonts: false } })
      .render()
      .asPng();
    const p8 = await sharp(png)
      .png({ palette: true, colours: 128, compressionLevel: 9 })
      .toBuffer();
    writeFileSync(`r9/R9-${mode}-${id}.png`, p8);
    console.log('R9', mode, id, 'png8', p8.length);
  }
for (const mode of ['light', 'dark']) {
  const ims = await Promise.all(
    ['辦公大樓', '賽博對賬', '128位元', '串流'].map((i) =>
      sharp(`r9/R9-${mode}-${i}.png`).resize(600, 315).png().toBuffer(),
    ),
  );
  await sharp({
    create: { width: 1220, height: 650, channels: 3, background: '#9aa6a4' },
  })
    .composite(
      ims.map((b, i) => ({
        input: b,
        left: (i % 2) * 610 + 5,
        top: Math.floor(i / 2) * 325 + 5,
      })),
    )
    .png()
    .toFile(`r9/R9-${mode}-grid.png`);
}
