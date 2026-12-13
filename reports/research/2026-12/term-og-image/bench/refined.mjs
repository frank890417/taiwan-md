// V3 精煉版：照識別手冊（v2 色彩 tokens、v3 花磚標誌＋Newsreader 標準字、只用 OFL 字）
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
const TILE = uri('tile/taiwanmd-tile-light.svg'),
  WORD = uri('taiwanmd-wordmark.svg');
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
// 每一類的標籤（第三題要定；先照頁首 termWording 的口徑擬）
const LABEL = {
  evidenced: { a: '中國說', b: '台灣說', tag: '' },
  diverging: { a: '中國說', b: '台灣多半說', tag: '' },
  'same-word': { a: '兩岸都用', b: '台灣比較常說', tag: '' },
  unverified: { a: '有人回報中國說', b: '台灣說', tag: '來源待查證' },
};
const size = (s, max, width) =>
  Math.min(max, Math.floor(width / Math.max([...s].length, 1)));
const label = (s, color) =>
  d(
    {
      fontFamily: 'Sans',
      fontWeight: 500,
      fontSize: 24,
      letterSpacing: '0.14em',
      color,
    },
    s,
  );
const lockup = d({ alignItems: 'center', gap: 14 }, [
  img(TILE, 48, 48, { borderRadius: 4 }),
  img(WORD, 160, 31),
]);
const strip = (n, s) =>
  d(
    { position: 'absolute', left: 0, top: H - s, width: W, height: s },
    Array.from({ length: n }, () => img(TILE, s, s, { flexShrink: 0 })),
  );
const column = (n, s) =>
  d(
    {
      position: 'absolute',
      left: W - s,
      top: 0,
      width: s,
      height: H,
      flexDirection: 'column',
    },
    Array.from({ length: n }, () => img(TILE, s, s, { flexShrink: 0 })),
  );

// R1 編輯式：上下兩行，長詞也撐得住
function R1(t) {
  const L = LABEL[t.bucket];
  return d(
    {
      width: W,
      height: H,
      background: C.paper,
      position: 'relative',
      fontFamily: 'Sans, SC',
    },
    [
      d(
        {
          position: 'absolute',
          left: 80,
          top: 56,
          width: W - 105 - 160,
          flexDirection: 'column',
        },
        [
          d(
            {
              justifyContent: 'space-between',
              alignItems: 'center',
              width: W - 105 - 160,
            },
            [
              lockup,
              d(
                { alignItems: 'center', gap: 16 },
                [
                  L.tag
                    ? d(
                        {
                          fontFamily: 'Sans',
                          fontWeight: 500,
                          fontSize: 22,
                          letterSpacing: '0.1em',
                          color: C.warn,
                          border: `2px solid ${C.warn}`,
                          borderRadius: 999,
                          padding: '4px 16px',
                        },
                        L.tag,
                      )
                    : null,
                  label('用語保存計畫', C.ink3),
                ].filter(Boolean),
              ),
            ],
          ),
          d({ flexDirection: 'column', marginTop: 52 }, [
            label(L.a, C.ink3),
            d(
              {
                fontFamily: 'Sans, SC',
                fontWeight: 700,
                fontSize: size(t.china, 64, 1000),
                color: C.ink3,
                marginTop: 6,
                lineHeight: 1.15,
              },
              t.china,
            ),
            d(
              {
                width: 64,
                height: 3,
                background: C.brand,
                marginTop: 26,
                marginBottom: 22,
              },
              '',
            ),
            label(L.b, C.brand),
            d(
              {
                fontFamily: 'Serif',
                fontWeight: 900,
                fontSize: size(t.taiwan, 132, 900),
                color: C.ink1,
                marginTop: 4,
                lineHeight: 1.1,
              },
              t.taiwan,
            ),
          ]),
        ],
      ),
      column(6, 105),
    ],
  );
}
// R2 對稱式：左右並排，中間一條細線
function R2(t) {
  const L = LABEL[t.bucket];
  const col = (lab, labColor, word, font, weight, max, color) =>
    d({ flexDirection: 'column', alignItems: 'center', width: 470 }, [
      label(lab, labColor),
      d(
        {
          fontFamily: font,
          fontWeight: weight,
          fontSize: size(word, max, 440),
          color,
          marginTop: 10,
          lineHeight: 1.1,
        },
        word,
      ),
    ]);
  return d(
    {
      width: W,
      height: H,
      background: C.paper,
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      paddingTop: 52,
      fontFamily: 'Sans, SC',
    },
    [
      lockup,
      d({ alignItems: 'center', marginTop: 100 }, [
        col(L.a, C.ink3, t.china, 'Sans, SC', 700, 84, C.ink3),
        d({ width: 2, height: 150, background: C.line, margin: '0 40px' }, ''),
        col(L.b, C.brand, t.taiwan, 'Serif', 900, 120, C.ink1),
      ]),
      L.tag
        ? d(
            {
              position: 'absolute',
              top: 56,
              right: 80,
              fontFamily: 'Sans',
              fontWeight: 500,
              fontSize: 22,
              color: C.warn,
              border: `2px solid ${C.warn}`,
              borderRadius: 999,
              padding: '4px 16px',
            },
            L.tag,
          )
        : null,
      strip(20, 60),
    ].filter(Boolean),
  );
}
const terms = JSON.parse(readFileSync('terms.json', 'utf8'));
const by = Object.fromEntries(terms.map((t) => [t.id, t]));
const pick = ['辦公大樓', '賽博對賬', '128位元', '串流', 'awsl'].map(
  (id) => by[id],
);
mkdirSync('refined', { recursive: true });
for (const [name, fn] of [
  ['R1', R1],
  ['R2', R2],
])
  for (const t of pick) {
    const svg = await satori(fn(t), { width: W, height: H, fonts });
    const png = new Resvg(svg, { font: { loadSystemFonts: false } })
      .render()
      .asPng();
    const p8 = await sharp(png)
      .png({ palette: true, colours: 128, compressionLevel: 9 })
      .toBuffer();
    const jpg = await sharp(png)
      .jpeg({ quality: 85, mozjpeg: true })
      .toBuffer();
    writeFileSync(`refined/${name}-${t.id}.png`, p8);
    console.log(name, t.id, t.bucket, 'png8', p8.length, 'mozjpg', jpg.length);
  }

// R3 自適應：兩邊都短就左右並排（R2），任一邊長就改上下堆疊置中；標籤與待查證放在詞組下方中線
function R3(t) {
  const L = LABEL[t.bucket];
  const long = [...t.taiwan].length > 5 || [...t.china].length > 5;
  const tag = L.tag
    ? d(
        {
          fontFamily: 'Sans',
          fontWeight: 500,
          fontSize: 22,
          letterSpacing: '0.1em',
          color: C.warn,
          border: `2px solid ${C.warn}`,
          borderRadius: 999,
          padding: '5px 18px',
          marginTop: 28,
        },
        L.tag,
      )
    : null;
  const col = (lab, labColor, word, font, weight, max, color) =>
    d({ flexDirection: 'column', alignItems: 'center', width: 470 }, [
      label(lab, labColor),
      d(
        {
          fontFamily: font,
          fontWeight: weight,
          fontSize: size(word, max, 440),
          color,
          marginTop: 10,
          lineHeight: 1.1,
        },
        word,
      ),
    ]);
  const pair = long
    ? d({ flexDirection: 'column', alignItems: 'center' }, [
        label(L.a, C.ink3),
        d(
          {
            fontFamily: 'Sans, SC',
            fontWeight: 700,
            fontSize: size(t.china, 56, 900),
            color: C.ink3,
            marginTop: 6,
            lineHeight: 1.15,
          },
          t.china,
        ),
        d(
          {
            width: 48,
            height: 3,
            background: C.brand,
            marginTop: 20,
            marginBottom: 18,
          },
          '',
        ),
        label(L.b, C.brand),
        d(
          {
            fontFamily: 'Serif',
            fontWeight: 900,
            fontSize: size(t.taiwan, 110, 1000),
            color: C.ink1,
            marginTop: 6,
            lineHeight: 1.1,
          },
          t.taiwan,
        ),
      ])
    : d({ alignItems: 'center' }, [
        col(L.a, C.ink3, t.china, 'Sans, SC', 700, 84, C.ink3),
        d({ width: 2, height: 150, background: C.line, margin: '0 40px' }, ''),
        col(L.b, C.brand, t.taiwan, 'Serif', 900, 124, C.ink1),
      ]);
  return d(
    {
      width: W,
      height: H,
      background: C.paper,
      position: 'relative',
      fontFamily: 'Sans, SC',
    },
    [
      d(
        {
          position: 'absolute',
          left: 0,
          top: 50,
          width: W,
          justifyContent: 'center',
        },
        [lockup],
      ),
      d(
        {
          position: 'absolute',
          left: 0,
          top: 100,
          width: W,
          height: H - 60 - 100,
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        },
        [pair, tag].filter(Boolean),
      ),
      strip(20, 60),
    ],
  );
}
const extra =
  terms.find((x) => x.bucket === 'unverified' && [...x.taiwan].length > 5) ||
  pick[2];
for (const t of [...pick, extra]) {
  const svg = await satori(R3(t), { width: W, height: H, fonts });
  const png = new Resvg(svg, { font: { loadSystemFonts: false } })
    .render()
    .asPng();
  const p8 = await sharp(png)
    .png({ palette: true, colours: 128, compressionLevel: 9 })
    .toBuffer();
  writeFileSync(`refined/R3-${t.id}.png`, p8);
  console.log('R3', t.id, t.bucket, t.china, '→', t.taiwan, 'png8', p8.length);
}

// R4：R3 拿掉底部花磚條（哲宇 12-14 01:29「不用硬加花磚」），底部改一行安靜的出處，版面上下重新置中
function R4(t) {
  const el = R3(t);
  const kids = el.props.children.slice(0, 2); // lockup + 詞組，丟掉 strip
  kids[1] = d(
    {
      position: 'absolute',
      left: 0,
      top: 110,
      width: W,
      height: H - 110 - 90,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    kids[1].props.children,
  );
  kids.push(
    d(
      {
        position: 'absolute',
        left: 0,
        top: H - 74,
        width: W,
        justifyContent: 'center',
      },
      [label('用語保存計畫 ・ taiwan.md/terminology', C.ink3)],
    ),
  );
  return d(
    {
      width: W,
      height: H,
      background: C.paper,
      position: 'relative',
      fontFamily: 'Sans, SC',
    },
    kids,
  );
}
mkdirSync('r4', { recursive: true });
for (const t of [...pick, extra]) {
  const svg = await satori(R4(t), { width: W, height: H, fonts });
  const png = new Resvg(svg, { font: { loadSystemFonts: false } })
    .render()
    .asPng();
  const p8 = await sharp(png)
    .png({ palette: true, colours: 128, compressionLevel: 9 })
    .toBuffer();
  writeFileSync(`r4/R4-${t.id}.png`, p8);
  console.log('R4', t.id, 'png8', p8.length);
}
