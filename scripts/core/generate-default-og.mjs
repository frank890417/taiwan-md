// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
//
// 全站預設分享圖（og:image）產生器（2026-12-06）
//
// 為什麼有這支：
//   12/05 一篇 Threads 推薦文帶來單日一萬多人，讀者在 X 上轉貼首頁，預覽卡還是 3 月手做的那張
//   （public/images/taiwan-social.jpg）：「60+ articles · 12 topics · Bilingual」。數字畫死在像素裡，
//   沒有人記得要回去改。首頁、分類頁、專題頁、工具頁，以及九個沒有逐篇分享圖的語言的文章，
//   全部退回這張。
//
// 這支做的事：
//   用首頁深色版的花磚牆（docs/brand/tile/hero-wall.mjs 切的 hero-wall.webp，已含逐排淡入）
//   疊在首頁同一條漸層（#0e2018 → #1a3c34）上，每個啟用中的語言各畫一張 1200×630：
//   標準字、首頁標語、一句說明、三個活數字（文章、語言、寫作者）。
//
//   數字跟首頁「三個活數字」同一套定義（src/components/home/home-data.ts）：
//     文章   knowledge/{各分類資料夾}/*.md，排除 _ 開頭（generate-dashboard-data.js 的 totalArticles 同規則）
//     語言   src/config/languages.mjs 的 ENABLED_LANGUAGE_CODES
//     寫作者 public/api/contributors.json 的 totals.contributors（committed，資料刷新每天更新）
//   不讀 dashboard-vitals.json：它是 prebuild 才產的，乾淨的 checkout 裡沒有。
//
//   分享圖會被社群平台快取好幾天，所以數字無條件捨去到整數級距再加「+」：
//   文章捨到百位（1208 → 1,200+）、寫作者捨到十位（82 → 80+），語言數照實。
//   捨去後的值沒變就不重畫，git 裡這組圖大約每長一百篇才換一次。
//   資料檔缺席那一格就不畫，不放備援數字（首頁 home-data.ts 同一條規矩）。
//
//   文字全部讀站上現成的 i18n（home.hero.subtitle、home.hero.description、home.live.*），
//   用 jiti 載 TypeScript（scripts/app/render.mjs 有先例），不另外翻譯。
//   字只用 OFL 骨架層（reports/brand-identity-v3-evolution-plan-2026-12-04.md §七之三）：
//   Newsreader、思源宋體／黑體（Noto Serif/Sans TC）、各語言的 Noto。
//   justfont 是站上增色層，只活在瀏覽器裡，不進會流出去的圖檔。
//
// 兩道閘門（任一不過就 throw，不寫檔）：
//   1. 字體：用 Chrome DevTools Protocol 問每個文字元素實際用了哪些字，
//      只要有一個不是載進來的網頁字型（＝退回系統字），就停。document.fonts.check 擋不住這種靜默退回。
//   2. 對比：把文字藏起來再截一次底圖，量每個文字框底下最亮的那一截，文字對比要 ≥ 4.5:1（graph.md）。
//
// 用法：
//   node scripts/core/generate-default-og.mjs            數字或模板有變才重畫
//   node scripts/core/generate-default-og.mjs --force    全部重畫
//   node scripts/core/generate-default-og.mjs --only=zh-TW,ar   只畫這幾個語言（不更新 manifest）
//   輸出：public/images/og/{lang}.jpg（一語一張）＋ manifest.json；
//         en 那張同時覆寫 public/images/taiwan-social.jpg（站外熱連結、feed、JSON-LD 還指著它）。
//   SEO.astro 讀 public/images/og/{lang}.jpg；誰在跑它：scripts/tools/refresh-data.sh Step 10c。
//   需要 Playwright 的 Chromium 與網路（Google Fonts）。
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createJiti } from 'jiti';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { CATEGORY_FOLDERS } from '../../src/config/categories.mjs';
import {
  LANGUAGES,
  ENABLED_LANGUAGE_CODES,
} from '../../src/config/languages.mjs';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const OUT_DIR = path.join(ROOT, 'public/images/og');
const LEGACY = path.join(ROOT, 'public/images/taiwan-social.jpg');
const MANIFEST = path.join(OUT_DIR, 'manifest.json');
const WALL = path.join(ROOT, 'public/brand/tile/render/hero-wall.webp');
const LOCKUP = path.join(ROOT, 'public/brand/taiwanmd-lockup-dark.svg');
const SELF = fileURLToPath(import.meta.url);

const W = 1200;
const H = 630;
const SCALE = 2; // 先畫兩倍再縮回來，字的邊比較乾淨
// 牆：hero-wall.webp 是第 2–7 排（六排扣掉下緣內收 18px），每排在原圖約 334 px。
// 分享圖上一排 ROW px；最下面那排完整，往上一排比一排淡（透明度在 hero-wall.mjs 已經燒進去）。
const ROW = 104;
const SRC_ROW = (1987 + 18) / 6; // ≈ 334.2

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7);
const langs = ONLY ? ONLY.split(',') : [...ENABLED_LANGUAGE_CODES];

/* ── 數字 ──────────────────────────────────────────────────────────── */

function countArticles() {
  let n = 0;
  for (const folder of Object.values(CATEGORY_FOLDERS)) {
    const dir = path.join(ROOT, 'knowledge', folder);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md') || f.startsWith('_')) continue;
      if (fs.statSync(path.join(dir, f)).isFile()) n++;
    }
  }
  return n || null;
}

function readWriters() {
  try {
    const j = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/api/contributors.json'), 'utf8'),
    );
    return typeof j?.totals?.contributors === 'number'
      ? j.totals.contributors
      : null;
  } catch {
    return null;
  }
}

/** 無條件捨去到級距；捨掉了東西才加「+」。 */
const floorTo = (n, step) =>
  n === null
    ? null
    : { value: Math.floor(n / step) * step, plus: n % step !== 0, raw: n };

const raw = {
  articles: countArticles(),
  languages: ENABLED_LANGUAGE_CODES.length,
  writers: readWriters(),
};
const shown = {
  articles: floorTo(raw.articles, 100),
  languages: { value: raw.languages, plus: false, raw: raw.languages },
  writers: floorTo(raw.writers, 10),
};

// 對照首頁那份（prebuild 產的 vitals，有的話）：定義應該一樣，不一樣就喊
try {
  const v = JSON.parse(
    fs.readFileSync(
      path.join(ROOT, 'public/api/dashboard-vitals.json'),
      'utf8',
    ),
  );
  if (typeof v.totalArticles === 'number' && v.totalArticles !== raw.articles) {
    console.warn(
      `⚠️  文章數跟 dashboard-vitals.json 對不上：這裡數 ${raw.articles}，vitals ${v.totalArticles}（vitals 可能是舊的）`,
    );
  }
} catch {
  /* vitals 是 prebuild 產物，沒有就算了 */
}

/* ── 文字（站上現成的 i18n） ─────────────────────────────────────────── */

const jiti = createJiti(import.meta.url);
const { useHomeT, formatCount } = await jiti.import(
  '../../src/components/home/home-i18n.ts',
);

const SERIF = {
  'zh-TW': "'Noto Serif TC'",
  ja: "'Noto Serif JP'",
  ko: "'Noto Serif KR'",
  ru: "'Noto Serif'",
  hi: "'Noto Serif Devanagari'",
  ar: "'Noto Naskh Arabic'",
  th: "'Noto Serif Thai'",
};
const SANS = {
  'zh-TW': "'Noto Sans TC'",
  ja: "'Noto Sans JP'",
  ko: "'Noto Sans KR'",
  hi: "'Noto Sans Devanagari'",
  ar: "'Noto Sans Arabic'",
  th: "'Noto Sans Thai'",
};
const serifOf = (l) => SERIF[l] || "'Newsreader'";
const sansOf = (l) => SANS[l] || "'Noto Sans'";
const FAMILY_QUERY = {
  "'Newsreader'": 'Newsreader:wght@400;500',
  "'Noto Serif TC'": 'Noto+Serif+TC:wght@500',
  "'Noto Serif JP'": 'Noto+Serif+JP:wght@500',
  "'Noto Serif KR'": 'Noto+Serif+KR:wght@500',
  "'Noto Serif'": 'Noto+Serif:wght@500',
  "'Noto Serif Devanagari'": 'Noto+Serif+Devanagari:wght@500',
  "'Noto Naskh Arabic'": 'Noto+Naskh+Arabic:wght@500',
  "'Noto Serif Thai'": 'Noto+Serif+Thai:wght@500',
  "'Noto Sans TC'": 'Noto+Sans+TC:wght@400;500',
  "'Noto Sans JP'": 'Noto+Sans+JP:wght@400;500',
  "'Noto Sans KR'": 'Noto+Sans+KR:wght@400;500',
  "'Noto Sans'": 'Noto+Sans:wght@400;500',
  "'Noto Sans Devanagari'": 'Noto+Sans+Devanagari:wght@400;500',
  "'Noto Sans Arabic'": 'Noto+Sans+Arabic:wght@400;500',
  "'Noto Sans Thai'": 'Noto+Sans+Thai:wght@400;500',
};

function textsFor(lang) {
  const th = useHomeT(lang);
  const items = [
    ['articles', 'home.live.articles'],
    ['languages', 'home.live.languages'],
    ['writers', 'home.live.writers'],
  ]
    .filter(([k]) => shown[k] && shown[k].value)
    .map(([k, key]) => ({
      num: formatCount(shown[k].value, lang) + (shown[k].plus ? '+' : ''),
      label: th(key),
    }));
  return {
    title: th('home.hero.subtitle'),
    desc: th('home.hero.description'),
    items,
  };
}

/* ── 素材 ──────────────────────────────────────────────────────────── */

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );

// 標準字：拿掉自帶的深色底，讓它直接疊在漸層上
const lockupSvg = fs
  .readFileSync(LOCKUP, 'utf8')
  .replace(/<rect x="-335" y="-1306\.5"[^>]*fill="#0f1b1f"\/>/, '')
  .replace(/ width="[\d.]+" height="[\d.]+"/, '');
if (lockupSvg.includes('#0f1b1f'))
  throw new Error('標準字的底色沒拿掉，SVG 格式可能改了');

// 牆：照 ROW 縮放，從正中間裁 1200 寬（左右外緣出血），底部對齊
const wallMeta = await sharp(WALL).metadata();
const k = (ROW * SCALE) / SRC_ROW;
const wallW = Math.round(wallMeta.width * k);
const wallH = Math.round(wallMeta.height * k);
if (wallW < W * SCALE)
  throw new Error(`牆不夠寬：縮放後 ${wallW}px < ${W * SCALE}px`);
const wallPng = await sharp(WALL)
  .resize(wallW, wallH, { kernel: 'lanczos3' })
  .extract({
    left: Math.round((wallW - W * SCALE) / 2),
    top: 0,
    width: W * SCALE,
    height: wallH,
  })
  .png()
  .toBuffer();
const wallUri = `data:image/png;base64,${wallPng.toString('base64')}`;
const wallCssH = wallH / SCALE;

/* ── 版面 ──────────────────────────────────────────────────────────── */

function html(lang, t, { hideText = false } = {}) {
  const dir =
    LANGUAGES.find((l) => l.code === lang)?.dir === 'rtl' ? 'rtl' : 'ltr';
  const serif = serifOf(lang);
  const sans = sansOf(lang);
  const fams = [...new Set(["'Newsreader'", serif, sans])]
    .map((f) => `family=${FAMILY_QUERY[f]}`)
    .join('&');
  // 阿拉伯文、天城文字母要連寫，不能加字距；泰文的母音與聲調疊在字母上，也不加。
  // 看文字本身是哪種書寫系統，不列語言清單
  const track = t.items.some((it) =>
    /[\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Thai}]/u.test(it.label),
  )
    ? '0'
    : '0.04em';
  return `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fams}&display=block">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;background:linear-gradient(to bottom,#0e2018 0%,#1a3c34 100%);color:#fff;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
.wall{position:absolute;left:0;right:0;bottom:0;height:${wallCssH}px;background:url(${wallUri}) center bottom/100% 100% no-repeat}
.stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:46px 64px 0;text-align:center${hideText ? ';visibility:hidden' : ''}}
.lockup{height:86px;display:block}
.lockup svg{height:100%;width:auto;display:block}
h1{margin-top:22px;font-family:${serif},serif;font-weight:500;font-size:60px;line-height:1.25;white-space:nowrap;color:#fff}
.desc{margin-top:10px;font-family:${sans},sans-serif;font-weight:400;font-size:24px;line-height:1.5;white-space:nowrap;color:rgba(255,255,255,.82)}
.live{margin-top:28px;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;width:690px;border-top:1px solid rgba(255,255,255,.18);padding-top:20px}
.live>div{display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 12px}
.live>div+div{border-inline-start:1px solid rgba(255,255,255,.18)}
.num{font-family:'Newsreader',serif;font-weight:400;font-size:48px;line-height:1;font-variant-numeric:lining-nums tabular-nums;direction:ltr;unicode-bidi:isolate;color:#fff}
.lab{font-family:${sans},sans-serif;font-weight:500;font-size:22px;line-height:1.3;letter-spacing:${track};color:rgba(255,255,255,.78);white-space:nowrap}
</style></head><body>
<div class="wall"></div>
<div class="stage">
  <div class="lockup" role="img" aria-label="Taiwan.md">${lockupSvg}</div>
  <h1 data-check>${esc(t.title)}</h1>
  <p class="desc" data-check>${esc(t.desc)}</p>
  ${
    t.items.length
      ? `<div class="live">${t.items
          .map(
            (it) =>
              `<div><span class="num" data-check>${esc(it.num)}</span><span class="lab" data-check>${esc(it.label)}</span></div>`,
          )
          .join('')}</div>`
      : ''
  }
</div>
</body></html>`;
}

// 一行放不下就縮字（標語最小 36px、說明最小 18px），不換行
const FIT = `(async () => {
  const els = [...document.querySelectorAll('[data-check]')];
  await Promise.all(els.map((el) => {
    const cs = getComputedStyle(el);
    return document.fonts.load(cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily, el.textContent);
  }));
  await document.fonts.ready;
  const max = ${W - 128};
  for (const [sel, min] of [['h1', 36], ['.desc', 18]]) {
    const el = document.querySelector(sel);
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > max && size > min) { size -= 1; el.style.fontSize = size + 'px'; }
    if (el.scrollWidth > max) throw new Error(sel + ' 縮到 ' + min + 'px 還是放不下：' + el.textContent);
  }
  return [...document.querySelectorAll('[data-check]')].map((el) => {
    const r = el.getBoundingClientRect();
    return { text: el.textContent, x: r.x, y: r.y, w: r.width, h: r.height,
      color: getComputedStyle(el).color, size: getComputedStyle(el).fontSize };
  });
})()`;

/* ── 閘門 ──────────────────────────────────────────────────────────── */

async function fontGate(page, lang) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', {
    nodeId: root.nodeId,
    selector: '[data-check]',
  });
  const used = new Set();
  for (const nodeId of nodeIds) {
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    for (const f of fonts) {
      if (!f.glyphCount) continue;
      used.add(f.familyName);
      if (!f.isCustomFont) {
        throw new Error(
          `[${lang}] 有字退回系統字「${f.familyName}」（${f.glyphCount} 個字形）：網頁字型沒涵蓋到，換字或補字族`,
        );
      }
    }
  }
  await cdp.detach();
  return [...used];
}

const lin = (c) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const parseRgba = (s) => {
  const m = s
    .match(/rgba?\(([^)]+)\)/)[1]
    .split(/[ ,/]+/)
    .filter(Boolean)
    .map(Number);
  return { r: m[0], g: m[1], b: m[2], a: m[3] ?? 1 };
};

/** 底圖（文字藏起來）上，每個文字框底下最亮的 5%，跟文字的實際顏色比。 */
async function contrastGate(bgPng, boxes, lang) {
  const { data, info } = await sharp(bgPng)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const s = info.width / W;
  let worst = Infinity;
  for (const b of boxes) {
    const x0 = Math.max(0, Math.floor(b.x * s)),
      y0 = Math.max(0, Math.floor(b.y * s));
    const x1 = Math.min(info.width, Math.ceil((b.x + b.w) * s));
    const y1 = Math.min(info.height, Math.ceil((b.y + b.h) * s));
    const ls = [];
    const rgb = [];
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        const i = (y * info.width + x) * info.channels;
        ls.push(lum(data[i], data[i + 1], data[i + 2]));
        rgb.push([data[i], data[i + 1], data[i + 2]]);
      }
    const order = ls.map((l, i) => [l, i]).sort((a, z) => a[0] - z[0]);
    const [, idx] = order[Math.floor(order.length * 0.95)];
    const [br, bg, bb] = rgb[idx];
    const c = parseRgba(b.color);
    const fr = c.r * c.a + br * (1 - c.a),
      fg = c.g * c.a + bg * (1 - c.a),
      fb = c.b * c.a + bb * (1 - c.a);
    const L1 = lum(fr, fg, fb),
      L2 = lum(br, bg, bb);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    if (ratio < worst) worst = ratio;
    if (ratio < 4.5)
      throw new Error(
        `[${lang}] 對比不足 ${ratio.toFixed(2)}:1：「${b.text}」`,
      );
  }
  return worst;
}

/* ── 跑 ────────────────────────────────────────────────────────────── */

const sha = (buf) =>
  createHash('sha256').update(buf).digest('hex').slice(0, 16);
const texts = Object.fromEntries(langs.map((l) => [l, textsFor(l)]));
const signature = sha(
  JSON.stringify({
    self: sha(fs.readFileSync(SELF)),
    wall: sha(fs.readFileSync(WALL)),
    lockup: sha(fs.readFileSync(LOCKUP)),
    texts,
  }),
);

let prev = null;
try {
  prev = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
} catch {}
const allThere = langs.every((l) =>
  fs.existsSync(path.join(OUT_DIR, `${l}.jpg`)),
);
if (!FORCE && !ONLY && prev?.signature === signature && allThere) {
  console.log(
    `✓ 預設分享圖不用重畫（文章 ${raw.articles}→${prev.shown.articles}、語言 ${raw.languages}、寫作者 ${raw.writers}→${prev.shown.writers}）`,
  );
  process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: W, height: H },
  deviceScaleFactor: SCALE,
});
const page = await ctx.newPage();
const report = [];
try {
  for (const lang of langs) {
    const t = texts[lang];
    await page.setContent(html(lang, t), { waitUntil: 'networkidle' });
    const boxes = await page.evaluate(FIT);
    const fonts = await fontGate(page, lang);
    const png = await page.screenshot({ type: 'png' });
    // 對比用的底圖：同一個版面，只把文字藏起來
    await page.addStyleTag({
      content: '.stage [data-check]{visibility:hidden}',
    });
    const bg = await page.screenshot({ type: 'png' });
    const worst = await contrastGate(bg, boxes, lang);
    const out = path.join(OUT_DIR, `${lang}.jpg`);
    const jpg = await sharp(png)
      .resize(W, H, { kernel: 'lanczos3' })
      .jpeg({ quality: 85, chromaSubsampling: '4:4:4', mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(out, jpg);
    if (lang === 'en') fs.writeFileSync(LEGACY, jpg);
    report.push({
      lang,
      kb: Math.round(jpg.length / 1024),
      contrast: +worst.toFixed(2),
      fonts,
    });
    console.log(
      `  ${lang.padEnd(5)} ${String(Math.round(jpg.length / 1024)).padStart(4)} KB  對比≥${worst.toFixed(1)}:1  ${fonts.join('、')}`,
    );
  }
} finally {
  await browser.close();
}

if (!ONLY) {
  fs.writeFileSync(
    MANIFEST,
    JSON.stringify(
      {
        note: '全站預設分享圖。由 scripts/core/generate-default-og.mjs 產生，別手改；數字無條件捨去後沒變就不重畫。',
        generatedAt: new Date().toISOString().slice(0, 10),
        signature,
        raw,
        shown: {
          articles: shown.articles?.value ?? null,
          languages: shown.languages.value,
          writers: shown.writers?.value ?? null,
        },
        images: report.map(({ lang, kb, contrast }) => ({
          lang,
          kb,
          contrast,
        })),
      },
      null,
      2,
    ) + '\n',
  );
}
console.log(
  `✓ 預設分享圖 ${report.length} 張 → public/images/og/（文章 ${raw.articles}→${shown.articles?.value}${shown.articles?.plus ? '+' : ''}、語言 ${raw.languages}、寫作者 ${raw.writers}→${shown.writers?.value}${shown.writers?.plus ? '+' : ''}）`,
);
