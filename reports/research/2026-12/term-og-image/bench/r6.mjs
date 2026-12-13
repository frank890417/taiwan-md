// R6（01:41 哲宇「不要框框」）：R5 拿掉卡片框。R5：回到第一版 V3 對照卡的構圖（哲宇 01:3x 截圖），套識別手冊的字與色再精修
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
  paper: '#ffffff',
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
const uri = (f) =>
  'data:image/svg+xml;base64,' + readFileSync(B + f).toString('base64');
const TILE = uri('tile/taiwanmd-tile-light.svg');
const ARROW =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="24" viewBox="0 0 64 24"><path d="M2 12H60M48 2l12 10-12 10" fill="none" stroke="${C.lineStrong}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ).toString('base64');
const ARROW_DOWN =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="40" viewBox="0 0 24 40"><path d="M12 2V36M3 26l9 10 9-10" fill="none" stroke="${C.lineStrong}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ).toString('base64');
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
const label = (s, color, size = 24) =>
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
const cardW = 1040,
  cardH = 330;
function R5(t) {
  const L = LABEL[t.bucket];
  const long = len(t.taiwan) > 5 || len(t.china) > 5;
  const china = (max, width) =>
    d(
      {
        fontFamily: 'Sans, SC',
        fontWeight: 700,
        fontSize: fit(t.china, max, width),
        color: C.ink3,
        lineHeight: 1.1,
      },
      t.china,
    );
  const tw = (max, width) =>
    d(
      {
        fontFamily: 'Serif',
        fontWeight: 900,
        fontSize: fit(t.taiwan, max, width),
        color: C.ink1,
        lineHeight: 1.1,
      },
      t.taiwan,
    );
  const inner = long
    ? d({ flexDirection: 'column', alignItems: 'center' }, [
        label(L.a, C.ink3, 22),
        d({ marginTop: 4 }, [china(52, 900)]),
        img(ARROW_DOWN, 18, 30, { margin: '10px 0 8px' }),
        label(L.b, C.brand, 22),
        d({ marginTop: 6 }, [tw(96, 1040)]),
      ])
    : d({ alignItems: 'flex-end', justifyContent: 'center', width: cardW }, [
        d({ flexDirection: 'column', alignItems: 'center', width: 380 }, [
          label(L.a, C.ink3),
          d({ marginTop: 14 }, [china(88, 360)]),
        ]),
        img(ARROW, 56, 22, { margin: '0 36px 52px' }),
        d({ flexDirection: 'column', alignItems: 'center', width: 460 }, [
          label(L.b, C.brand),
          d({ marginTop: 10 }, [tw(124, 440)]),
        ]),
      ]);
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
      d({ marginTop: 62 }, [label('用語保存計畫 ・ 兩岸用語對照', C.ink2, 26)]),
      d(
        {
          position: 'relative',
          marginTop: 34,
          width: cardW,
          height: cardH,
          alignItems: 'center',
          justifyContent: 'center',
        },
        [
          d(
            { flexDirection: 'column', alignItems: 'center' },
            [
              inner,
              L.tag
                ? d(
                    {
                      marginTop: 22,
                      fontFamily: 'Sans',
                      fontWeight: 500,
                      fontSize: 20,
                      letterSpacing: '0.08em',
                      color: C.warn,
                      border: `2px solid ${C.warn}`,
                      borderRadius: 999,
                      padding: '3px 14px',
                    },
                    L.tag,
                  )
                : null,
            ].filter(Boolean),
          ),
        ],
      ),
      d({ marginTop: 40, alignItems: 'center', gap: 12 }, [
        img(TILE, 30, 30, { borderRadius: 3 }),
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
      ]),
    ],
  );
}
const terms = JSON.parse(readFileSync('terms.json', 'utf8'));
const by = Object.fromEntries(terms.map((t) => [t.id, t]));
const ids = ['辦公大樓', '賽博對賬', '128位元', '串流', 'awsl', 'Adidas'];
mkdirSync('r6', { recursive: true });
for (const id of ids) {
  const t = by[id];
  const svg = await satori(R5(t), { width: W, height: H, fonts });
  const png = new Resvg(svg, { font: { loadSystemFonts: false } })
    .render()
    .asPng();
  const p8 = await sharp(png)
    .png({ palette: true, colours: 128, compressionLevel: 9 })
    .toBuffer();
  writeFileSync(`r6/R6-${id}.png`, p8);
  console.log('R6', id, t.bucket, 'png8', p8.length);
}
const fs4 = ['辦公大樓', '賽博對賬', '128位元', '串流'].map(
  (i) => `r6/R6-${i}.png`,
);
const ims = await Promise.all(
  fs4.map((f) => sharp(f).resize(600, 315).png().toBuffer()),
);
await sharp({
  create: { width: 1220, height: 650, channels: 3, background: '#c9d2d0' },
})
  .composite(
    ims.map((b, i) => ({
      input: b,
      left: (i % 2) * 610 + 5,
      top: Math.floor(i / 2) * 325 + 5,
    })),
  )
  .png()
  .toFile('r6/R6-grid.png');
