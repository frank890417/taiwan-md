#!/usr/bin/env node
// 用語頁分享預覽圖（og:image）產生器（2026-12-14）
//
// 為什麼有這支：
//   用語保存計畫約 2,300 個逐詞頁（/terminology/{id}/），分享出去的預覽卡原本全部是同一張
//   全站花磚預設圖，詞本身只出現在標題文字裡。讀者轉貼「這是支語嗎」時看不到詞。
//   研究與版面拍板：reports/research/2026-12/term-og-image.md（哲宇 12-14 逐題定案）。
//
// 這支做的事：
//   每個詞條畫一張 1200×630 的深色對照卡：頂端「用語保存計畫 ・ 台灣與中國用語對照」，
//   中間左中國說法、右台灣說法，底部花磚標誌＋Taiwan.md 標準字。輸出 8-bit 調色盤 PNG
//   （實測 15–24 KB，比 JPG、WebP、字轉路徑的 SVG 都小，且三大平台的官方格式清單都有 PNG）。
//   排版用 satori（版面→SVG），resvg 畫成點陣，sharp 壓成調色盤 PNG。不需要瀏覽器。
//
//   圖上說法跟頁首同一套分類（src/utils/terminology-wording.ts 的 bucket）：
//     有佐證 / 正在分歧 / 同詞不同語感 / 未查證。未查證的在中國說法下方加「有人回報・待查證」，
//     不佔版面。圖上不寫「兩岸」（哲宇 12-14：用「台灣與中國」）。
//
//   字只用 OFL（識別手冊：對外流出的圖不用 justfont）：台灣說法思源宋體 Black，
//   其餘思源黑體 Medium，簡體字由思源黑體 SC 補。字檔從 jsDelivr 抓 notofonts/noto-cjk 的
//   固定版本，驗 sha256 後快取在 .cache/term-og-fonts/，每次只取要畫的字做子集。
//
// 兩道閘門：
//   1. 缺字：畫之前用字形表查每個字有沒有在字型堆疊裡。缺字的詞條不畫（頁面退回預設圖），
//      列出來、結束碼 1。satori 遇到缺字會畫成方塊，截圖看起來不會壞，所以要擋在前面。
//   2. 增量：每條的「要畫的字串＋版面版本＋字型雜湊」算指紋，記在 public/og-term/manifest.json。
//      指紋沒變就不重畫；詞條刪掉了就刪圖。同一輸入兩次輸出逐位元相同（12-14 實測）。
//
// 用法：
//   node scripts/core/generate-term-og.mjs              有變的才畫
//   node scripts/core/generate-term-og.mjs --force      全部重畫
//   node scripts/core/generate-term-og.mjs --only=辦公大樓,awsl   只畫這幾條（不刪舊圖）
//   輸出：public/og-term/{id}.png ＋ manifest.json（gitignore，CI 用 actions/cache 保存）
//   誰讀它：src/pages/terminology/[id].astro（existsSync，有圖才發 og:image，沒圖退回預設）
//   誰跑它：.github/workflows/deploy.yml「Generate terminology OG images」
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
export const TEMPLATE_VERSION = 'term-og-r10-2026-12-14';

const W = 1200;
const H = 630;

// 識別系統 v2 dark tokens（docs/brand/tokens.json）；中國說法與小字照 12-14 定案提亮一階
const C = {
  bg: '#0f1b1f',
  ink1: '#e9f0ee',
  ink2: '#d3ddda',
  ink3: '#b9c6c5',
  brand: '#45c2ab',
  arrow: '#8d9d9e',
  warn: '#e2a64b',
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

export const HEADER = '用語保存計畫 ・ 台灣與中國用語對照';
// 各分類的標籤。分類本身由 terminology-wording.ts 判（跟頁首同一套）；這裡只管圖上的字。
export const OG_LABELS = {
  evidenced: { a: '中國用語', b: '台灣用語', hedge: '' },
  diverging: { a: '中國用語', b: '台灣多半說', hedge: '' },
  'same-word': { a: '台灣與中國都用', b: '台灣比較常說', hedge: '' },
  unverified: { a: '中國用語', b: '台灣用語', hedge: '有人回報・待查證' },
};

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

/** 一個詞條要畫的全部字串。 */
export function termOgStrings({ china, taiwan, bucket }) {
  const L = OG_LABELS[bucket] || OG_LABELS.unverified;
  return {
    header: HEADER,
    labelA: L.a,
    labelB: L.b,
    hedge: L.hedge,
    china,
    taiwan: taiwanForImage(taiwan),
  };
}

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
  return entries.map((e) => {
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
    const strings = termOgStrings({
      china: e.chinaClean,
      taiwan: e.taiwan,
      bucket,
    });
    return { id: e.id, bucket, strings, hash: fingerprint(strings) };
  });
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
    for (const c of s.taiwan) charsFor.serif.add(c);
    for (const c of [s.header, s.labelA, s.labelB, s.hedge, s.china].join(''))
      charsFor.sans.add(c);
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
    for (const c of s.taiwan) if (!covered(c, 'serif')) miss.add(c);
    for (const c of [s.header, s.labelA, s.labelB, s.hedge, s.china].join(''))
      if (!covered(c, 'sans')) miss.add(c);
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
  return {
    wordmark: svgUri(wm),
    wordmarkRatio: vb[2] / vb[3],
    tile: svgUri(
      fs.readFileSync(
        path.join(BRAND, 'tile', 'taiwanmd-tile-dark.svg'),
        'utf8',
      ),
    ),
    arrow: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="24" viewBox="0 0 64 24"><path d="M2 12H60M48 2l12 10-12 10" fill="none" stroke="${C.arrow}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    ),
    arrowDown: svgUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="40" viewBox="0 0 24 40"><path d="M12 2V36M3 26l9 10 9-10" fill="none" stroke="${C.arrow}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    ),
  };
}

const fit = (s, max, width) =>
  Math.min(max, Math.floor(width / Math.max(visualLen(s), 1)));

export function layout(s, A) {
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
      label(s.labelA, C.ink3, 28),
      d(
        { position: 'relative', marginTop: 4 },
        [
          word(s.china, false, fit(s.china, 58, 900), C.ink3, {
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
                [label(s.hedge, C.warn, 26)],
              )
            : null,
        ].filter(Boolean),
      ),
      img(A.arrowDown, 18, 30, { margin: '8px 0 6px' }),
      label(s.labelB, C.brand, 28),
      word(s.taiwan, true, fit(s.taiwan, 86, 1000), C.ink1, {
        marginTop: 6,
        lineHeight: 1.1,
      }),
    ]);
  } else {
    // 左右並排，以垂直置中為基準：每欄＝標籤＋詞＋跟標籤等高的墊片，詞落在欄的正中，
    // 兩個詞的中線與箭頭在同一條線上；待查證小字放在中國說法下方那塊墊片裡。
    const tsz = fit(s.taiwan, 132, 480);
    const csz = Math.round(Math.min(tsz * 0.72, fit(s.china, 92, 360)));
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
          [label(s.hedge, C.warn, 28)],
        )
      : null;
    body = d({ alignItems: 'center', gap: 56 }, [
      col(label(s.labelA, C.ink3), word(s.china, false, csz, C.ink3), hedge),
      img(A.arrow, 56, 22),
      col(label(s.labelB, C.brand), word(s.taiwan, true, tsz, C.ink1)),
    ]);
  }
  const wmH = 42;
  return d({ width: W, height: H, background: C.bg }, [
    d(
      {
        position: 'absolute',
        top: 52,
        left: 0,
        width: W,
        justifyContent: 'center',
      },
      [label(s.header, C.ink2, 34)],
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
        img(A.wordmark, Math.round(wmH * A.wordmarkRatio), wmH),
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
  if (only.length) jobs = entries.filter((e) => only.includes(e.id));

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
