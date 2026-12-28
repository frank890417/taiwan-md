#!/usr/bin/env node
// 用語頁分享預覽圖（og:image）產生器（2026-12-14）
//
// 兩種版型（2026-12-28 定案）：
//   總覽頁＝花磚底＋三地小旗的清單卡（示例也從詞庫讀取）。
//   詞條單頁＝深色「中國用語 → 台灣用語」對照卡（2026-12-14 版型），只改單頁不動總覽。
// node scripts/core/generate-term-og.mjs [--force | --only=server,串流]
// 建置前由 deploy.yml 執行。public/og-term/manifest.json 的每個鍵對應一張 PNG。
// 字型取自 OFL 授權的 noto-cjk，驗 SHA-256 後快取。缺字會回報並以非零碼結束。
import { termOgKey } from '../../src/utils/term-og.mjs';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  Worker,
  isMainThread,
  parentPort,
  workerData,
} from 'node:worker_threads';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
);
export const OUT_DIR = path.join(ROOT, 'public', 'og-term');
const MANIFEST = path.join(OUT_DIR, 'manifest.json');
const FONT_DIR = path.join(ROOT, '.cache', 'term-og-fonts');
const BRAND = path.join(ROOT, 'public', 'brand');

// 版面一改就把這個字串換掉，全部重畫（它進每一條的指紋）
export const TEMPLATE_VERSION = 'term-og-r11-2026-12-28';
// 詞條單頁對照卡的版本；改單頁版面只換這個，總覽圖不會跟著重畫。
export const PAIR_VERSION = 'pair-r12-2026-12-28';

const W = 1200;
const H = 630;

const C = {
  ink1: '#ffffff',
  brand: '#45c2ab',
  ink: '#13222a',
  green: '#007864',
};

// 詞條單頁對照卡的深色（識別系統 v2 dark tokens）
const PAIR = {
  bg: '#0f1b1f',
  ink1: '#e9f0ee',
  ink2: '#d3ddda',
  ink3: '#b9c6c5',
  brand: '#45c2ab',
  arrow: '#8d9d9e',
  warn: '#e2a64b',
};
// 各分類的標籤。分類本身由 terminology-wording.ts 判（跟頁首同一套）；這裡只管圖上的字。
export const OG_LABELS = {
  'zh-TW': {
    header: '用語保存計畫 ・ 台灣與中國用語對照',
    evidenced: { a: '中國用語', b: '台灣用語', hedge: '' },
    diverging: { a: '中國用語', b: '台灣多半說', hedge: '' },
    'same-word': { a: '台灣與中國都用', b: '台灣比較常說', hedge: '' },
    unverified: { a: '中國用語', b: '台灣用語', hedge: '有人回報・待查證' },
  },
  en: {
    header: 'Terminology Preservation ・ Taiwan and China',
    evidenced: { a: 'China usage', b: 'Taiwan usage', hedge: '' },
    diverging: { a: 'China usage', b: 'Taiwan mostly says', hedge: '' },
    'same-word': { a: 'Used in both', b: 'Taiwan says more', hedge: '' },
    unverified: {
      a: 'China usage',
      b: 'Taiwan usage',
      hedge: 'Reported usage · Unverified',
    },
  },
};

const NOTO = 'https://cdn.jsdelivr.net/gh/notofonts/noto-cjk@';
export const FONTS = [
  {
    name: 'Serif',
    weight: 900,
    file: 'NotoSerifTC-Black.otf',
    url: `${NOTO}Serif2.003/Serif/SubsetOTF/TC/NotoSerifTC-Black.otf`,
    sha256: '55c68df309e702cdb56b9ffd6b8185468afc0cb070aa9c2f14099de0cae64d12',
  },
  {
    name: 'Sans',
    weight: 500,
    file: 'NotoSansTC-Medium.otf',
    url: `${NOTO}Sans2.004/Sans/SubsetOTF/TC/NotoSansTC-Medium.otf`,
    sha256: 'bf206dca0975779bac71cb49a037a364156ca98a0c431b1b7d6b29fb8952ac7e',
  },
  {
    name: 'SC',
    weight: 500,
    file: 'NotoSansSC-Medium.otf',
    url: `${NOTO}Sans2.004/Sans/SubsetOTF/SC/NotoSansSC-Medium.otf`,
    sha256: '7633f5a016d4dd95e685a69633d818aabc4644c4b08e26bd35b1b30c45ed5dda',
  },
];
// 台灣說法用宋體，缺字退黑體、再退簡體黑體；其餘一律黑體＋簡體黑體
const STACK = { serif: ['Serif', 'Sans', 'SC'], sans: ['Sans', 'SC'] };

/** 視覺寬度：全形字算 1、半形算 0.55（Adidas 不該因為 6 個字母被當成長詞）。 */
export const visualLen = (s) =>
  [...s].reduce((n, c) => n + (c.charCodeAt(0) < 0x2e80 ? 0.55 : 1), 0);
/** 任一邊比 5 個全形字長，就從左右並排改成上下堆疊。 */
export const isLongPair = (china, taiwan) =>
  visualLen(taiwan) > 5 || visualLen(china) > 5;
/** 台灣說法取第一個（「影片 / 影音」→「影片」），拿掉括號註記（「社畜（日源）」→「社畜」）。 */
export function taiwanForImage(taiwan) {
  const first = String(taiwan || '').split(/\s*\/\s*/)[0];
  return first.replace(/（[^）]*）|\([^)]*\)/g, '').trim() || first;
}

export function termOgStrings(
  { china, taiwan, hongkong, bucket },
  lang = 'zh-TW',
  overview = false,
) {
  if (!overview) {
    const T = OG_LABELS[lang === 'en' ? 'en' : 'zh-TW'];
    const L = T[bucket] || T.unverified;
    return {
      version: PAIR_VERSION,
      header: T.header,
      labelA: L.a,
      labelB: L.b,
      hedge: L.hedge,
      china,
      taiwan: taiwanForImage(taiwan),
    };
  }
  const en = lang === 'en';
  const project = en ? 'Terminology Preservation' : '用語保存計畫';
  const primary = taiwanForImage(taiwan);
  const rows = [
    ['tw', en ? 'Taiwan' : '台灣', primary],
    ['cn', en ? 'China' : '中國', china],
    ['hk', en ? 'Hong Kong' : '香港', hongkong],
  ].filter(([, , value]) => value && !/^(?:—|–|-|N\/A)$/i.test(value.trim()));
  return {
    header: en ? 'One meaning, different words' : '同一個意思，各地怎麼說？',
    title: project,
    rows,
    hedge: ['evidenced', 'diverging', 'same-word'].includes(bucket)
      ? ''
      : en
        ? 'Reported usage · Unverified'
        : '有人回報・待查證',
  };
}

// 總覽卡有 rows，單頁對照卡沒有；宋體只用在大字那一個詞。
const serifText = (s) => (s.rows ? s.title : s.taiwan);
const sansText = (s) =>
  (s.rows
    ? [
        s.header,
        s.hedge,
        ...s.rows.flatMap(([, label, value]) => [label, value]),
      ]
    : [s.header, s.labelA, s.labelB, s.hedge, s.china]
  ).join('');

const fontHash = FONTS.map((f) => f.sha256.slice(0, 12)).join('.');
export const fingerprint = (strings) =>
  createHash('sha1')
    .update(`${TEMPLATE_VERSION}|${fontHash}|${JSON.stringify(strings)}`)
    .digest('hex')
    .slice(0, 16);

/* ── 讀詞條 ─────────────────────────────────────────────────────────── */

async function loadEntries() {
  const { loadTerminology } = await import(
    pathToFileURL(path.join(ROOT, 'src/utils/terminology-load.mjs')).href
  );
  const { createJiti } = await import('jiti');
  const jiti = createJiti(import.meta.url);
  const W8 = await jiti.import(
    path.join(ROOT, 'src/utils/terminology-wording.ts'),
  );
  const entries = await loadTerminology(path.join(ROOT, 'data/terminology'));
  const jobs = [];
  for (const e of entries) {
    const s = W8.scrubTermField;
    const evidenced = W8.hasTermEvidence({
      origin: s(e.origin),
      taiwanPath: s(e.taiwanPath),
      chinaPath: s(e.chinaPath),
      forkPoint: s(e.forkPoint),
      forkCause: s(e.forkCause),
      usageExample: s(e.usageExample),
      usageNote: s(e.usageNote),
    });
    const bucket = W8.termWordingBucket(e.forkKey, evidenced);
    const input = {
      china: e.chinaClean,
      taiwan: e.taiwan,
      hongkong: e.hongkong,
      bucket,
    };
    for (const lang of ['zh-TW', 'en']) {
      const add = (overview) => {
        const strings = termOgStrings(input, lang, overview);
        const id = termOgKey(lang, overview ? undefined : e.id);
        jobs.push({ id, term: e.id, strings, hash: fingerprint(strings) });
      };
      add(false);
      if (e.id === 'bento') add(true);
    }
  }
  if (
    jobs.length !== entries.length * 2 + 2 ||
    new Set(jobs.map((j) => j.id)).size !== jobs.length
  )
    throw new Error('總覽示例缺漏或分享圖檔名重複');
  return jobs;
}

/* ── 字型 ───────────────────────────────────────────────────────────── */

async function ensureFonts() {
  fs.mkdirSync(FONT_DIR, { recursive: true });
  const out = {};
  for (const f of FONTS) {
    const p = path.join(FONT_DIR, f.file);
    const ok = (buf) =>
      createHash('sha256').update(buf).digest('hex') === f.sha256;
    let buf = fs.existsSync(p) ? fs.readFileSync(p) : null;
    if (!buf || !ok(buf)) {
      console.log(`   ⬇️  ${f.file}`);
      const res = await fetch(f.url);
      if (!res.ok) throw new Error(`字型下載失敗 ${res.status}：${f.url}`);
      buf = Buffer.from(await res.arrayBuffer());
      if (!ok(buf))
        throw new Error(
          `字型雜湊對不上：${f.file}（上游換了檔，請確認後更新 sha256）`,
        );
      fs.writeFileSync(p, buf);
    }
    out[f.name] = buf;
  }
  return out;
}

/** 把要畫的字串收成每支字型各自的字集，子集化後回傳 satori 吃的 fonts 陣列＋缺字清單。 */
async function subsetFonts(full, jobs) {
  const { default: subsetFont } = await import('subset-font');
  const opentype = (await import('opentype.js')).default;
  const charsFor = { serif: new Set(), sans: new Set() };
  for (const j of jobs) {
    const s = j.strings;
    for (const c of serifText(s)) charsFor.serif.add(c);
    for (const c of sansText(s)) charsFor.sans.add(c);
  }
  const all = new Set([...charsFor.serif, ...charsFor.sans]);
  const text = [...all].join('');
  const fonts = [];
  const cover = {};
  for (const f of FONTS) {
    const buf = await subsetFont(full[f.name], text, { targetFormat: 'sfnt' });
    fonts.push({ name: f.name, data: buf, weight: f.weight, style: 'normal' });
    const ot = opentype.parse(
      buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length),
    );
    cover[f.name] = (ch) => ot.charToGlyphIndex(ch) !== 0;
  }
  const covered = (ch, stack) =>
    /\s/.test(ch) || STACK[stack].some((name) => cover[name](ch));
  const missingOf = (j) => {
    const s = j.strings;
    const miss = new Set();
    for (const c of serifText(s)) if (!covered(c, 'serif')) miss.add(c);
    for (const c of sansText(s)) if (!covered(c, 'sans')) miss.add(c);
    return [...miss];
  };
  return { fonts, missingOf };
}

/* ── 版面 ───────────────────────────────────────────────────────────── */

const svgUri = (s) =>
  'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');

function brandAssets() {
  const wm = fs
    .readFileSync(path.join(BRAND, 'taiwanmd-wordmark.svg'), 'utf8')
    .replace(/#13222a/gi, C.ink1)
    .replace(/#007864/gi, C.brand);
  const vb = /viewBox="([\d.\s-]+)"/.exec(wm)?.[1].split(/\s+/).map(Number);
  if (!vb || vb.length !== 4)
    throw new Error('標準字 SVG 讀不到 viewBox，格式可能改了');
  const arrow = (w, h, path) =>
    svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${path}" fill="none" stroke="${PAIR.arrow}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    );
  return {
    pairWordmark: svgUri(
      wm.replaceAll(C.ink1, PAIR.ink1).replaceAll(C.brand, PAIR.brand),
    ),
    arrow: arrow(64, 24, 'M2 12H60M48 2l12 10-12 10'),
    arrowDown: arrow(24, 40, 'M12 2V36M3 26l9 10 9-10'),
    wordmark: svgUri(wm),
    wordmarkRatio: vb[2] / vb[3],
    tile: svgUri(
      fs.readFileSync(
        path.join(BRAND, 'tile', 'taiwanmd-tile-dark.svg'),
        'utf8',
      ),
    ),
    flags: Object.fromEntries(
      ['tw', 'cn', 'hk'].map((key) => [
        key,
        svgUri(
          fs.readFileSync(
            path.join(ROOT, 'public', 'icons', 'term-' + key + '.svg'),
          ),
        ),
      ]),
    ),
  };
}

// 寬字母保守計算，中央 600px 保留給方形裁切。
const fit = (s, max, width) =>
  Math.min(
    max,
    Math.floor(
      width /
        Math.max(
          1,
          [...s].reduce(
            (n, c) => n + (/[A-Zmw]/.test(c) ? 0.94 : visualLen(c)),
            0,
          ),
        ),
    ),
  );

export function layout(s, A) {
  if (!s.rows) return pairLayout(s, A);
  const d = (style, children) => ({
    type: 'div',
    props: {
      style: { display: 'flex', alignItems: 'center', ...style },
      children,
    },
  });
  const img = (src, width, height, style = {}) => ({
    type: 'img',
    props: { src, width, height, style },
  });
  const line = (text, size, color, style = {}) =>
    d({ fontSize: size, color, whiteSpace: 'nowrap', ...style }, text);
  const center = { justifyContent: 'center', width: W };
  const rowHeight = s.rows.length === 3 ? 84 : 104;
  return d(
    {
      width: W,
      height: H,
      flexDirection: 'column',
      fontFamily: 'Sans, SC',
      fontWeight: 500,
      backgroundImage: 'linear-gradient(155deg, #0e2018, #1f4b40)',
    },
    [
      ...[0, 1].map((i) =>
        img(A.tile, 630, 630, {
          position: 'absolute',
          left: i ? 955 : -385,
          top: 0,
          opacity: 0.14,
        }),
      ),
      d({ ...center, height: 85, paddingTop: 24 }, [
        img(A.tile, 42, 42, { marginRight: 12 }),
        img(A.wordmark, Math.round(35 * A.wordmarkRatio), 35),
      ]),
      line(s.header, 30, '#a7e6d5', { height: 62 }),
      line(s.title, fit(s.title, 106, 565), C.ink1, {
        fontFamily: 'Serif, Sans, SC',
        fontWeight: 900,
        height: 133,
        paddingBottom: 18,
      }),
      d(
        {
          width: 618,
          height: 258,
          justifyContent: 'center',
          flexDirection: 'column',
        },
        s.rows.map(([key, label, value], i) =>
          d(
            {
              width: 618,
              height: rowHeight,
              backgroundColor: i ? '#ffffff' : '#dcf5ed',
              borderTop: i ? '2px solid #dbe7e4' : '0px solid transparent',
              borderTopLeftRadius: i ? 0 : 22,
              borderTopRightRadius: i ? 0 : 22,
              borderBottomLeftRadius: i === s.rows.length - 1 ? 22 : 0,
              borderBottomRightRadius: i === s.rows.length - 1 ? 22 : 0,
              padding: '0 34px',
            },
            [
              img(A.flags[key], 45, 30, { marginRight: 16 }),
              line(label, 26, i ? C.ink : C.green, { width: 155 }),
              line(value, fit(value, 46, 326), i ? C.ink : C.green, {
                marginLeft: 'auto',
              }),
            ],
          ),
        ),
      ),
      ...(s.hedge ? [line(s.hedge, 26, '#ffd18b', { height: 66 })] : []),
    ],
  );
}

/* ── 詞條單頁對照卡 ─────────────────────────────────────────────────── */

const pairFit = (s, max, width) =>
  Math.min(max, Math.floor(width / Math.max(visualLen(s), 1)));

function pairLayout(s, A) {
  const d = (style, children) => ({
    type: 'div',
    props: { style: { display: 'flex', ...style }, children },
  });
  const img = (src, w, h, style = {}) => ({
    type: 'img',
    props: { src, width: w, height: h, style },
  });
  const label = (t, color, size = 32) =>
    d(
      {
        fontFamily: 'Sans, SC',
        fontWeight: 500,
        fontSize: size,
        letterSpacing: '0.14em',
        color,
      },
      t,
    );
  const word = (t, serif, size, color, extra = {}) =>
    d(
      {
        fontFamily: serif ? 'Serif, Sans, SC' : 'Sans, SC',
        fontWeight: serif ? 900 : 500,
        fontSize: size,
        color,
        lineHeight: 1.05,
        ...extra,
      },
      t,
    );

  let body;
  if (isLongPair(s.china, s.taiwan)) {
    // 上下堆疊：中國說法（待查證小字掛在右側，不佔版面）→ 朝下箭頭 → 台灣說法
    body = d({ flexDirection: 'column', alignItems: 'center' }, [
      label(s.labelA, PAIR.ink3, 28),
      d(
        { position: 'relative', marginTop: 4 },
        [
          word(s.china, false, pairFit(s.china, 58, 900), PAIR.ink3, {
            lineHeight: 1.15,
          }),
          s.hedge
            ? d(
                {
                  position: 'absolute',
                  left: '100%',
                  top: 0,
                  bottom: 0,
                  marginLeft: 18,
                  alignItems: 'center',
                  width: 300,
                },
                [label(s.hedge, PAIR.warn, 26)],
              )
            : null,
        ].filter(Boolean),
      ),
      img(A.arrowDown, 18, 30, { margin: '8px 0 6px' }),
      label(s.labelB, PAIR.brand, 28),
      word(s.taiwan, true, pairFit(s.taiwan, 86, 1000), PAIR.ink1, {
        marginTop: 6,
        lineHeight: 1.1,
      }),
    ]);
  } else {
    // 左右並排，以垂直置中為基準：每欄＝標籤＋詞＋跟標籤等高的墊片，詞落在欄的正中，
    // 兩個詞的中線與箭頭在同一條線上；待查證小字放在中國說法下方那塊墊片裡。
    const tsz = pairFit(s.taiwan, 132, 480);
    const csz = Math.round(Math.min(tsz * 0.72, pairFit(s.china, 92, 360)));
    const LAB_H = 44;
    const col = (lab, w, extra) =>
      d({ flexDirection: 'column', alignItems: 'center' }, [
        d({ height: LAB_H, alignItems: 'flex-end' }, [lab]),
        d({ marginTop: 6, marginBottom: 6 }, [w]),
        d(
          { height: LAB_H, position: 'relative', width: 10 },
          extra ? [extra] : '',
        ),
      ]);
    const hedge = s.hedge
      ? d(
          {
            position: 'absolute',
            top: 0,
            left: -220,
            right: -220,
            justifyContent: 'center',
          },
          [label(s.hedge, PAIR.warn, 28)],
        )
      : null;
    body = d({ alignItems: 'center', gap: 56 }, [
      col(
        label(s.labelA, PAIR.ink3),
        word(s.china, false, csz, PAIR.ink3),
        hedge,
      ),
      img(A.arrow, 56, 22),
      col(label(s.labelB, PAIR.brand), word(s.taiwan, true, tsz, PAIR.ink1)),
    ]);
  }
  const wmH = 42;
  return d({ width: W, height: H, background: PAIR.bg }, [
    d(
      {
        position: 'absolute',
        top: 52,
        left: 0,
        width: W,
        justifyContent: 'center',
      },
      [label(s.header, PAIR.ink2, 34)],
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
        top: H - 104,
        left: 0,
        width: W,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 14,
      },
      [
        img(A.tile, 48, 48, { borderRadius: 5 }),
        img(A.pairWordmark, Math.round(wmH * A.wordmarkRatio), wmH),
      ],
    ),
  ]);
}

/* ── 渲染 ───────────────────────────────────────────────────────────── */

async function makeRenderer(fonts) {
  const { default: satori } = await import('satori');
  const { Resvg } = await import('@resvg/resvg-js');
  const { default: sharp } = await import('sharp');
  const A = brandAssets();
  return async (strings) => {
    const svg = await satori(layout(strings, A), {
      width: W,
      height: H,
      fonts,
    });
    const png = new Resvg(svg, { font: { loadSystemFonts: false } })
      .render()
      .asPng();
    return sharp(png)
      .png({ palette: true, colours: 128, compressionLevel: 9 })
      .toBuffer();
  };
}

if (!isMainThread) {
  // worker：收到 fonts 與一批工作，畫完逐條回報
  const { fonts, jobs } = workerData;
  const render = await makeRenderer(
    fonts.map((f) => ({ ...f, data: Buffer.from(f.data) })),
  );
  for (const j of jobs) {
    try {
      fs.writeFileSync(
        path.join(OUT_DIR, `${j.id}.png`),
        await render(j.strings),
      );
      parentPort.postMessage({ id: j.id, ok: true });
    } catch (err) {
      parentPort.postMessage({
        id: j.id,
        ok: false,
        error: String(err?.message || err),
      });
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const only = (args.find((a) => a.startsWith('--only=')) || '')
    .slice(7)
    .split(',')
    .filter(Boolean);
  const t0 = performance.now();

  const entries = await loadEntries();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const prev = fs.existsSync(MANIFEST)
    ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))
    : { entries: {} };
  const manifest = {
    version: TEMPLATE_VERSION,
    entries: { ...(prev.entries || {}) },
    missingGlyphs: {},
  };

  let jobs = entries.filter(
    (e) =>
      force ||
      prev.entries?.[e.id] !== e.hash ||
      !fs.existsSync(path.join(OUT_DIR, `${e.id}.png`)),
  );
  if (only.length) jobs = entries.filter((e) => only.includes(e.term));

  // 詞條刪掉了就刪圖（--only 時不動）
  let removed = 0;
  if (!only.length) {
    const live = new Set(entries.map((e) => e.id));
    for (const id of Object.keys(manifest.entries)) {
      if (live.has(id)) continue;
      fs.rmSync(path.join(OUT_DIR, `${id}.png`), { force: true });
      delete manifest.entries[id];
      removed++;
    }
  }

  console.log(
    `🖼️  用語預覽圖：${entries.length} 條，要畫 ${jobs.length} 條，刪除 ${removed} 條`,
  );
  let failed = 0;
  if (jobs.length) {
    const full = await ensureFonts();
    const { fonts, missingOf } = await subsetFonts(full, jobs);
    const ready = [];
    for (const j of jobs) {
      const miss = missingOf(j);
      if (miss.length) {
        manifest.missingGlyphs[j.id] = miss.join('');
        delete manifest.entries[j.id];
        fs.rmSync(path.join(OUT_DIR, `${j.id}.png`), { force: true });
        failed++;
      } else ready.push(j);
    }

    const nWorkers =
      ready.length >= 200 ? Math.max(1, Math.min(4, os.cpus().length - 1)) : 0;
    const done = (id, ok, error) => {
      const e = ready.find((x) => x.id === id);
      if (ok) manifest.entries[id] = e.hash;
      else {
        failed++;
        delete manifest.entries[id];
        console.log(`   ✗ ${id}：${error}`);
      }
    };
    if (nWorkers === 0) {
      const render = await makeRenderer(fonts);
      for (const j of ready) {
        try {
          fs.writeFileSync(
            path.join(OUT_DIR, `${j.id}.png`),
            await render(j.strings),
          );
          done(j.id, true);
        } catch (err) {
          done(j.id, false, String(err?.message || err));
        }
      }
    } else {
      const plain = fonts.map((f) => ({ ...f, data: new Uint8Array(f.data) }));
      const chunks = Array.from({ length: nWorkers }, (_, i) =>
        ready.filter((_, k) => k % nWorkers === i),
      );
      await Promise.all(
        chunks.map(
          (c) =>
            new Promise((resolve, reject) => {
              const w = new Worker(new URL(import.meta.url), {
                workerData: {
                  fonts: plain,
                  jobs: c.map(({ id, strings }) => ({ id, strings })),
                },
              });
              w.on('message', (m) => done(m.id, m.ok, m.error));
              w.on('error', reject);
              w.on('exit', resolve);
            }),
        ),
      );
    }
  }

  if (!Object.keys(manifest.missingGlyphs).length)
    delete manifest.missingGlyphs;
  const sorted = Object.fromEntries(
    Object.entries(manifest.entries).sort(([a], [b]) => a.localeCompare(b)),
  );
  fs.writeFileSync(
    MANIFEST,
    JSON.stringify({ ...manifest, entries: sorted }, null, 1) + '\n',
  );

  const secs = ((performance.now() - t0) / 1000).toFixed(1);
  console.log(`   完成 ${jobs.length - failed} 張，${secs} 秒`);
  if (failed) {
    console.log(`   ⚠️ ${failed} 條沒畫（頁面會退回預設分享圖）：`);
    for (const [id, chars] of Object.entries(manifest.missingGlyphs || {}))
      console.log(
        `      缺字 ${id}：${chars}（U+${[...chars].map((c) => c.codePointAt(0).toString(16).toUpperCase()).join(' U+')}）`,
      );
    process.exitCode = 1;
  }
}

if (
  isMainThread &&
  import.meta.url === pathToFileURL(process.argv[1] || '').href
) {
  main().catch((err) => {
    console.error(`⛔ 用語預覽圖產生失敗：${err?.stack || err}`);
    process.exit(2);
  });
}
