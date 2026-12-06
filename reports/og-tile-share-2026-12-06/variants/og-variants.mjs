// 預設分享圖變體 A–E 的探索腳本（2026-12-06 討論用，存檔；正式產生器是 scripts/core/generate-default-og.mjs）。
// 從 taiwan-md 根目錄跑：OUT=/tmp/og-v JOBS=C:zh-TW,B:en node reports/og-tile-share-2026-12-06/variants/og-variants.mjs
// 沿用 scripts/core/generate-default-og.mjs 的文字、數字、字體與兩道閘門。
import fs from 'node:fs';
import path from 'node:path';
import { createJiti } from 'jiti';
import sharp from 'sharp';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const OUT = process.env.OUT;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
fs.mkdirSync(OUT, { recursive: true });
const W = 1200,
  H = 630,
  SCALE = 2;
const R = path.join(ROOT, 'public/brand/tile/render');

const { CATEGORY_FOLDERS } = await import(
  path.join(ROOT, 'src/config/categories.mjs')
);
const { ENABLED_LANGUAGE_CODES } = await import(
  path.join(ROOT, 'src/config/languages.mjs')
);
const jiti = createJiti(path.join(ROOT, 'x.mjs'));
const { useHomeT, formatCount } = await jiti.import(
  path.join(ROOT, 'src/components/home/home-i18n.ts'),
);

// 數字：同正式產生器
let articles = 0;
for (const folder of Object.values(CATEGORY_FOLDERS)) {
  const dir = path.join(ROOT, 'knowledge', folder);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir))
    if (f.endsWith('.md') && !f.startsWith('_')) articles++;
}
const writers = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'public/api/contributors.json'), 'utf8'),
).totals.contributors;
const fl = (n, s) => ({ v: Math.floor(n / s) * s, plus: n % s !== 0 });
const NUMS = [
  ['home.live.articles', fl(articles, 100)],
  ['home.live.languages', { v: ENABLED_LANGUAGE_CODES.length, plus: false }],
  ['home.live.writers', fl(writers, 10)],
];
const textsFor = (lang) => {
  const th = useHomeT(lang);
  return {
    title: th('home.hero.subtitle'),
    desc: th('home.hero.description'),
    items: NUMS.map(([k, n]) => ({
      num: formatCount(n.v, lang) + (n.plus ? '+' : ''),
      label: th(k),
    })),
  };
};

const FONTS = {
  'zh-TW': {
    serif: "'Noto Serif TC'",
    sans: "'Noto Sans TC'",
    q: 'family=Noto+Serif+TC:wght@500;700&family=Noto+Sans+TC:wght@400;500&family=Newsreader:wght@400;500',
  },
  en: {
    serif: "'Newsreader'",
    sans: "'Noto Sans'",
    q: 'family=Newsreader:wght@400;500&family=Noto+Sans:wght@400;500',
  },
};

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );
const lockup = fs
  .readFileSync(
    path.join(ROOT, 'public/brand/taiwanmd-lockup-dark.svg'),
    'utf8',
  )
  .replace(/<rect x="-335" y="-1306\.5"[^>]*fill="#0f1b1f"\/>/, '')
  .replace(/ width="[\d.]+" height="[\d.]+"/, '');

// 深色牆（首頁 hero-deep）：20×8 片，每片 334.3 px
const DEEP = {
  file: path.join(R, 'hero-deep.webp'),
  l: 256,
  t: 103,
  p: (6943 - 256 + 1) / 20,
};
async function wall(c0, r0, nc, nr, T) {
  const left = Math.round(DEEP.l + c0 * DEEP.p),
    top = Math.round(DEEP.t + r0 * DEEP.p);
  const w = Math.round(nc * DEEP.p),
    h = Math.round(nr * DEEP.p);
  const buf = await sharp(DEEP.file)
    .extract({ left, top, width: w, height: h })
    .resize(Math.round(nc * T * SCALE), Math.round(nr * T * SCALE), {
      kernel: 'lanczos3',
    })
    .png()
    .toBuffer();
  return `data:image/png;base64,${buf.toString('base64')}`;
}
async function img(file, size) {
  const buf = await sharp(file)
    .resize(Math.round(size * SCALE), Math.round(size * SCALE), {
      kernel: 'lanczos3',
    })
    .png()
    .toBuffer();
  return `data:image/png;base64,${buf.toString('base64')}`;
}

const base = (lang, css, body) => {
  const f = FONTS[lang];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${f.q}&display=block">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;background:linear-gradient(to bottom,#0e2018 0%,#1a3c34 100%);color:#fff;-webkit-font-smoothing:antialiased}
.lockup svg{height:100%;width:auto;display:block}
.t{font-family:${f.serif},serif;font-weight:500;color:#fff;line-height:1.22}
.d{font-family:${f.sans},sans-serif;font-weight:400;color:rgba(255,255,255,.84);line-height:1.5}
.num{font-family:'Newsreader',serif;font-weight:400;line-height:1;font-variant-numeric:lining-nums tabular-nums;color:#fff}
.lab{font-family:${f.sans},sans-serif;font-weight:500;color:rgba(255,255,255,.8);letter-spacing:.04em;white-space:nowrap}
${css}
</style></head><body>${body}</body></html>`;
};
const live = (t, cls = 'live') =>
  `<div class="${cls}">${t.items.map((i) => `<div><span class="num" data-check>${esc(i.num)}</span><span class="lab" data-check>${esc(i.label)}</span></div>`).join('')}</div>`;

const V = {};

// B 右側整面牆：左文字、右邊三排完整深色磚從右緣出血（v3 報告原版式）
V.B = async (lang, t) => {
  const T = 210;
  const uri = await wall(9, 5, 3, 3, T);
  return base(
    lang,
    `
.wall{position:absolute;top:0;left:${W - 2.5 * T}px;width:${3 * T}px;height:${H}px;background:url(${uri}) 0 0/100% 100%;box-shadow:-24px 0 48px rgba(0,0,0,.35)}
.col{position:absolute;left:64px;top:0;bottom:0;width:${W - 2.5 * T - 64 - 56}px;display:flex;flex-direction:column;justify-content:center}
.lockup{height:62px;margin-bottom:34px}
.t{font-size:56px}
.d{font-size:22px;margin-top:14px}
.live{display:flex;gap:34px;margin-top:34px;padding-top:22px;border-top:1px solid rgba(255,255,255,.18)}
.live>div{display:flex;flex-direction:column;gap:8px}
.num{font-size:44px}.lab{font-size:19px}`,
    `<div class="wall"></div><div class="col"><div class="lockup">${lockup}</div>
<h1 class="t" data-check data-fit="wrap" data-lines="2" data-min="34">${esc(t.title)}</h1><p class="d" data-check data-fit="wrap" data-lines="2" data-min="17">${esc(t.desc)}</p>${live(t)}</div>`,
  );
};

// C 一片亮磚：整面深色牆，其中一格換成全彩台灣島磚
V.C = async (lang, t) => {
  const T = 210;
  const uri = await wall(8, 5, 7, 3, T);
  const tile = await img(path.join(R, 'mark-dark-1024.png'), T);
  const x0 = -60;
  return base(
    lang,
    `
.wall{position:absolute;top:0;left:${x0}px;width:${7 * T}px;height:${H}px;background:url(${uri}) 0 0/100% 100%}
.shade{position:absolute;inset:0;background:linear-gradient(to right,rgba(12,28,22,.93) 0%,rgba(12,28,22,.9) 44%,rgba(12,28,22,.45) 60%,rgba(12,28,22,.18) 100%)}
.gem{position:absolute;left:${x0 + 4 * T}px;top:${T}px;width:${T}px;height:${T}px;background:url(${tile}) 0 0/100% 100%;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 10px 30px rgba(0,0,0,.35)}
.col{position:absolute;left:64px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center}
.lockup{height:62px;margin-bottom:34px}
.t{font-size:56px}
.d{font-size:22px;margin-top:14px}
.live{display:flex;gap:34px;margin-top:34px;padding-top:22px;border-top:1px solid rgba(255,255,255,.18)}
.live>div{display:flex;flex-direction:column;gap:8px}
.num{font-size:44px}.lab{font-size:19px}`,
    `<div class="wall"></div><div class="shade"></div><div class="gem"></div><div class="col"><div class="lockup">${lockup}</div>
<h1 class="t" data-check data-fit="wrap" data-lines="2" data-min="34">${esc(t.title)}</h1><p class="d" data-check data-fit="wrap" data-lines="2" data-min="17">${esc(t.desc)}</p>${live(t)}</div>`,
  );
};

// D 牆上的說明牌：整面深色牆，中間一塊對齊磚縫的平塗面板（7×3 片）放文字
V.D = async (lang, t) => {
  const T = 126;
  const x0 = 159 - 2 * T; // 讓面板左緣落在磚縫
  const uri = await wall(4, 3, 11, 5, T);
  return base(
    lang,
    `
.wall{position:absolute;top:0;left:${x0}px;width:${11 * T}px;height:${5 * T}px;background:url(${uri}) 0 0/100% 100%}
.dim{position:absolute;inset:0;background:rgba(10,24,20,.28)}
.plate{position:absolute;left:159px;top:${T}px;width:${7 * T}px;height:${3 * T}px;background:linear-gradient(to bottom,#10261f,#0d1f1a);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 12px 40px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 40px}
.lockup{height:50px;margin-bottom:18px}
.t{font-size:48px;white-space:nowrap}
.d{font-size:20px;margin-top:8px;white-space:nowrap}
.live{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;width:560px;margin-top:22px;padding-top:16px;border-top:1px solid rgba(255,255,255,.16)}
.live>div{display:flex;flex-direction:column;align-items:center;gap:6px}
.live>div+div{border-inline-start:1px solid rgba(255,255,255,.16)}
.num{font-size:38px}.lab{font-size:17px}`,
    `<div class="wall"></div><div class="dim"></div><div class="plate"><div class="lockup">${lockup}</div>
<h1 class="t" data-check data-fit="nowrap" data-min="30">${esc(t.title)}</h1><p class="d" data-check data-fit="nowrap" data-min="15">${esc(t.desc)}</p>${live(t)}</div>`,
  );
};

// E 十三類磚帶：深色底，底部一整排 13 片彩色類別磚（13 個主題分類，一類一片）
V.E = async (lang, t) => {
  const cats = Object.keys(CATEGORY_FOLDERS).filter((c) => c !== 'about');
  const T = W / cats.length;
  const tiles = await Promise.all(
    cats.map((c) => img(path.join(R, `cat-${c}@2x.webp`), T)),
  );
  return base(
    lang,
    `
.band{position:absolute;left:0;right:0;bottom:0;height:${T}px;display:flex}
.band i{width:${T}px;height:${T}px;background-size:100% 100%}
.stage{position:absolute;left:0;right:0;top:0;bottom:${T}px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 64px}
.lockup{height:70px;margin-bottom:22px}
.t{font-size:60px;white-space:nowrap}
.d{font-size:24px;margin-top:10px;white-space:nowrap}
.live{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;width:690px;margin-top:28px;padding-top:20px;border-top:1px solid rgba(255,255,255,.18)}
.live>div{display:flex;flex-direction:column;align-items:center;gap:8px}
.live>div+div{border-inline-start:1px solid rgba(255,255,255,.18)}
.num{font-size:46px}.lab{font-size:21px}`,
    `<div class="stage"><div class="lockup">${lockup}</div>
<h1 class="t" data-check data-fit="nowrap" data-min="34">${esc(t.title)}</h1><p class="d" data-check data-fit="nowrap" data-min="17">${esc(t.desc)}</p>${live(t)}</div>
<div class="band">${tiles.map((u) => `<i style="background-image:url(${u})"></i>`).join('')}</div>`,
  );
};

const FIT = `(async () => {
  const els = [...document.querySelectorAll('[data-check]')];
  await Promise.all(els.map((el) => { const cs = getComputedStyle(el); return document.fonts.load(cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily, el.textContent); }));
  await document.fonts.ready;
  for (const el of document.querySelectorAll('[data-fit]')) {
    const min = +el.dataset.min, wrap = el.dataset.fit === 'wrap', lines = +(el.dataset.lines || 1);
    const max = el.parentElement.clientWidth - (wrap ? 0 : 80);
    let size = parseFloat(getComputedStyle(el).fontSize);
    const bad = () => wrap ? el.scrollHeight > lines * size * 1.25 + 2 : el.scrollWidth > max;
    while (bad() && size > min) { size -= 1; el.style.fontSize = size + 'px'; }
    if (bad()) throw new Error('放不下：' + el.textContent);
  }
  return els.map((el) => { const r = el.getBoundingClientRect(); return { text: el.textContent, x: r.x, y: r.y, w: r.width, h: r.height, color: getComputedStyle(el).color }; });
})()`;

const lin = (c) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
async function contrast(bgPng, boxes) {
  const { data, info } = await sharp(bgPng)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const s = info.width / W;
  let worst = Infinity,
    at = '';
  for (const b of boxes) {
    const ls = [];
    for (let y = Math.floor(b.y * s); y < Math.ceil((b.y + b.h) * s); y++)
      for (let x = Math.floor(b.x * s); x < Math.ceil((b.x + b.w) * s); x++) {
        const i = (y * info.width + x) * info.channels;
        ls.push([
          lum(data[i], data[i + 1], data[i + 2]),
          data[i],
          data[i + 1],
          data[i + 2],
        ]);
      }
    ls.sort((a, z) => a[0] - z[0]);
    const [, br, bg, bb] = ls[Math.floor(ls.length * 0.95)];
    const m = b.color
      .match(/rgba?\(([^)]+)\)/)[1]
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map(Number);
    const a = m[3] ?? 1;
    const L1 = lum(
        m[0] * a + br * (1 - a),
        m[1] * a + bg * (1 - a),
        m[2] * a + bb * (1 - a),
      ),
      L2 = lum(br, bg, bb);
    const r = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    if (r < worst) {
      worst = r;
      at = b.text;
    }
  }
  return { worst, at };
}
async function fontGate(page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', {
    nodeId: root.nodeId,
    selector: '[data-check]',
  });
  for (const nodeId of nodeIds) {
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    for (const f of fonts)
      if (f.glyphCount && !f.isCustomFont)
        throw new Error('退回系統字 ' + f.familyName);
  }
  await cdp.detach();
}

const jobs = (process.env.JOBS || 'B:zh-TW,C:zh-TW,D:zh-TW,E:zh-TW')
  .split(',')
  .map((j) => j.split(':'));
const browser = await chromium.launch();
const page = await (
  await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: SCALE,
  })
).newPage();
try {
  for (const [v, lang] of jobs) {
    await page.setContent(await V[v](lang, textsFor(lang)), {
      waitUntil: 'networkidle',
    });
    const boxes = await page.evaluate(FIT);
    await fontGate(page);
    const png = await page.screenshot({ type: 'png' });
    await page.addStyleTag({ content: '[data-check]{visibility:hidden}' });
    const c = await contrast(await page.screenshot({ type: 'png' }), boxes);
    const jpg = await sharp(png)
      .resize(W, H, { kernel: 'lanczos3' })
      .jpeg({ quality: 85, chromaSubsampling: '4:4:4', mozjpeg: true })
      .toBuffer();
    const out = path.join(OUT, `${v}-${lang}.jpg`);
    fs.writeFileSync(out, jpg);
    console.log(
      `${v}-${lang}  ${Math.round(jpg.length / 1024)}KB  對比≥${c.worst.toFixed(1)}:1（${c.at}）${c.worst < 4.5 ? '  ⚠️ 不足 4.5' : ''}`,
    );
  }
} finally {
  await browser.close();
}
