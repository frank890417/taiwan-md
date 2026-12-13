// R7：R6 的設計修正版（版面：整組置中、標籤同一條線、兩個詞基線對齊；字重：中國說法降一級；色：台灣說法下一條臺灣青短線）
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire('/Users/cheyuwu/Projects/taiwan-md/package.json')(
  'sharp',
);
const B =
  '/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8/public/brand/';
const C = {
  paper2: '#f3f6f5',
  line: '#dce3e1',
  lineStrong: '#7f8d8c',
  ink1: '#13222a',
  ink2: '#435258',
  ink3: '#5d6c71',
  brand: '#007864',
  warn: '#9a5b00',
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
const TILE =
  'data:image/svg+xml;base64,' +
  readFileSync(B + 'tile/taiwanmd-tile-light.svg').toString('base64');
const svgUri = (s) =>
  'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const ARROW = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="24" viewBox="0 0 64 24"><path d="M2 12H60M48 2l12 10-12 10" fill="none" stroke="${C.lineStrong}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
);
const ARROW_DOWN = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="40" viewBox="0 0 24 40"><path d="M12 2V36M3 26l9 10 9-10" fill="none" stroke="${C.lineStrong}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
);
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
  evidenced: { a: '中國用語', b: '台灣用語', tag: '' },
  diverging: { a: '中國用語', b: '台灣多半說', tag: '' },
  'same-word': { a: '兩岸都用', b: '台灣比較常說', tag: '' },
  unverified: { a: '中國用語・有人回報', b: '台灣用語', tag: '來源待查證' },
};
const len = (s) => [...s].length;
const fit = (s, max, width) =>
  Math.min(max, Math.floor(width / Math.max(len(s), 1)));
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
const underline = () =>
  d(
    {
      width: 72,
      height: 4,
      background: C.brand,
      borderRadius: 2,
      marginTop: 30,
    },
    '',
  );
function R7(t) {
  const L = LABEL[t.bucket];
  const long = len(t.taiwan) > 5 || len(t.china) > 5;
  let body;
  if (long) {
    const tsz = fit(t.taiwan, 96, 1040);
    body = d({ flexDirection: 'column', alignItems: 'center' }, [
      label(L.a, C.ink3, 24),
      d(
        {
          marginTop: 6,
          fontFamily: 'Sans, SC',
          fontWeight: 500,
          fontSize: fit(t.china, 50, 900),
          color: C.ink3,
          lineHeight: 1.15,
        },
        t.china,
      ),
      img(ARROW_DOWN, 18, 30, { margin: '12px 0 10px' }),
      label(L.b, C.brand, 24),
      d(
        {
          marginTop: 8,
          fontFamily: 'Serif',
          fontWeight: 900,
          fontSize: tsz,
          color: C.ink1,
          lineHeight: 1.1,
        },
        t.taiwan,
      ),
      underline(Math.round(tsz * 0.9)),
    ]);
  } else {
    const tsz = fit(t.taiwan, 132, 480),
      csz = Math.round(Math.min(tsz * 0.62, fit(t.china, 80, 340)));
    const boxH = Math.round(tsz * 1.15);
    const col = (lab, labColor, word, font, weight, size, color, extra) =>
      d({ flexDirection: 'column', alignItems: 'center' }, [
        label(lab, labColor),
        d({ height: boxH, alignItems: 'flex-end', marginTop: 10 }, [
          d(
            {
              fontFamily: font,
              fontWeight: weight,
              fontSize: size,
              color,
              lineHeight: 1,
            },
            word,
          ),
        ]),
        extra || d({ height: 34 }, ''),
      ]);
    body = d({ alignItems: 'flex-start', gap: 56 }, [
      col(L.a, C.ink3, t.china, 'Sans, SC', 500, csz, C.ink3),
      d(
        {
          height: 36 + boxH,
          alignItems: 'flex-end',
          paddingBottom: Math.round(csz * 0.5) + 48,
        },
        [img(ARROW, 56, 22)],
      ),
      col(
        L.b,
        C.brand,
        t.taiwan,
        'Serif',
        900,
        tsz,
        C.ink1,
        underline(Math.round(tsz * 0.9)),
      ),
    ]);
  }
  return d(
    {
      width: W,
      height: H,
      background: C.paper2,
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'Sans, SC',
    },
    [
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
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        },
        [
          body,
          L.tag
            ? d(
                {
                  marginTop: 26,
                  fontFamily: 'Sans',
                  fontWeight: 500,
                  fontSize: 22,
                  letterSpacing: '0.08em',
                  color: C.warn,
                  border: `2px solid ${C.warn}`,
                  borderRadius: 999,
                  padding: '4px 16px',
                },
                L.tag,
              )
            : null,
        ].filter(Boolean),
      ),
      d(
        {
          position: 'absolute',
          top: H - 92,
          left: 0,
          width: W,
          justifyContent: 'center',
          alignItems: 'center',
          gap: 12,
        },
        [
          img(TILE, 32, 32, { borderRadius: 3 }),
          d(
            {
              fontFamily: 'Sans',
              fontWeight: 500,
              fontSize: 26,
              letterSpacing: '0.04em',
              color: C.ink3,
            },
            'taiwan.md/terminology',
          ),
        ],
      ),
    ],
  );
}
const terms = JSON.parse(readFileSync('terms.json', 'utf8'));
const by = Object.fromEntries(terms.map((t) => [t.id, t]));
mkdirSync('r7', { recursive: true });
for (const id of [
  '辦公大樓',
  '賽博對賬',
  '128位元',
  '串流',
  'awsl',
  'Adidas',
  'video',
]) {
  const t = by[id];
  const svg = await satori(R7(t), { width: W, height: H, fonts });
  const png = new Resvg(svg, { font: { loadSystemFonts: false } })
    .render()
    .asPng();
  const p8 = await sharp(png)
    .png({ palette: true, colours: 128, compressionLevel: 9 })
    .toBuffer();
  writeFileSync(`r7/R7-${id}.png`, p8);
  console.log('R7', id, 'png8', p8.length);
}
// R6 vs R7 對照（同一個詞）
const pair = await Promise.all(
  [
    'r6/R6-辦公大樓.png',
    'r7/R7-辦公大樓.png',
    'r6/R6-128位元.png',
    'r7/R7-128位元.png',
  ].map((f) => sharp(f).resize(600, 315).png().toBuffer()),
);
await sharp({
  create: { width: 1220, height: 650, channels: 3, background: '#c9d2d0' },
})
  .composite(
    pair.map((b, i) => ({
      input: b,
      left: (i % 2) * 610 + 5,
      top: Math.floor(i / 2) * 325 + 5,
    })),
  )
  .png()
  .toFile('r7/R6-vs-R7.png');
