#!/usr/bin/env node
// 用語頁分享預覽圖（og:image）產生器（2026-12-14）
//
// 中英總覽和逐詞頁共用思源字體、花磚與頁面的小旗。總覽示例也從詞庫讀取。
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

const W = 1200;
const H = 630;

const C = {
  ink1: '#ffffff',
  brand: '#45c2ab',
  ink: '#13222a',
  green: '#007864',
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
  const en = lang === 'en';
  const project = en ? 'Terminology Preservation' : '用語保存計畫';
  const primary = taiwanForImage(taiwan);
  const rows = [
    ['tw', en ? 'Taiwan' : '台灣', primary],
    ['cn', en ? 'China' : '中國', china],
    ['hk', en ? 'Hong Kong' : '香港', hongkong],
  ].filter(([, , value]) => value && !/^(?:—|–|-|N\/A)$/i.test(value.trim()));
  return {
    header: overview
      ? en
        ? 'One meaning, different words'
        : '同一個意思，各地怎麼說？'
      : project,
    title: overview ? project : primary,
    rows,
    hedge: ['evidenced', 'diverging', 'same-word'].includes(bucket)
      ? ''
      : en
        ? 'Reported usage · Unverified'
        : '有人回報・待查證',
  };
}

const sansText = (s) =>
  [
    s.header,
    s.hedge,
    ...s.rows.flatMap(([, label, value]) => [label, value]),
  ].join('');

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
    for (const c of s.title) charsFor.serif.add(c);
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
    for (const c of s.title) if (!covered(c, 'serif')) miss.add(c);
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
  return {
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
