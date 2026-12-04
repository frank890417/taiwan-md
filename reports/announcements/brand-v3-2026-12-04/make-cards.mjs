#!/usr/bin/env node
/**
 * 識別手冊 v3 更新公告的方圖（1080 × 1080）：圖出血＋一段手冊原文。
 *
 * 用法：node reports/announcements/brand-v3-2026-12-04/make-cards.mjs [張次，如 1,2]
 *
 * 素材：
 *   - 渲染圖讀 repo 的 public/brand/tile/render/（跟正式站 /brand 同一份）
 *   - 主題磚名稱讀 src/data/brand/tile.json
 *   - 封面的標誌標準字組合、簡報封面、貼紙三樣是頁面組出來的，從正式站 /brand 截
 * 圖上的每一句都逐字取自 /brand（見 announcement-draft.md 事實查核表）。
 *
 * 2026-12-04 哲宇：「第一張圖不夠漂亮，下面縮太小了，然後其他張也還是要有文字」
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const RENDER = path.join(ROOT, 'public/brand/tile/render');
const TILE = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/brand/tile.json'), 'utf8'),
);
const BRAND_URL = 'https://taiwan.md/brand/';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-cards-'));
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;

const S = 1080; // 成品邊長
const BAND = 250; // 內頁文字帶高（≤ 1/4）
const AREA = S - BAND; // 內頁圖區高
const url = (p) => pathToFileURL(p).href;

// ── 素材準備 ──────────────────────────────────────────────
// 花磚牆 4800 × 1920 四周有一圈透明留白，先裁掉：剩 20 × 8 片、每片約 224 px
const WALL = { left: 170, top: 68, w: 4480, h: 1798, cols: 20, rows: 8 };
async function wallCrop(c0, r0, cols, rows, outW) {
  const tw = WALL.w / WALL.cols;
  const th = WALL.h / WALL.rows;
  const left = Math.round(WALL.left + c0 * tw);
  const top = Math.round(WALL.top + r0 * th);
  const width = Math.round(cols * tw);
  const height = Math.round(rows * th);
  const out = path.join(TMP, `wall-${c0}-${r0}-${cols}x${rows}.png`);
  await sharp(path.join(RENDER, 'wall-4800.webp'))
    .extract({ left, top, width, height })
    .resize(outW)
    .png()
    .toFile(out);
  return { file: out, aspect: width / height };
}

async function crop(name, box, outW) {
  const out = path.join(TMP, `${name}-${box.left}-${box.top}.png`);
  await sharp(path.join(RENDER, `${name}.webp`))
    .extract(box)
    .resize(outW)
    .png()
    .toFile(out);
  return out;
}

// 從正式站截頁面組出來的三樣（標準字組合、簡報封面、貼紙）
async function grabFromBrand(browser) {
  const ctx = await browser.newContext({
    viewport: { width: 1000, height: 900 },
    deviceScaleFactor: 4,
  });
  const page = await ctx.newPage();
  await page.goto(BRAND_URL, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: 'html{scroll-behavior:auto!important}',
  });
  const out = {};
  for (const [key, sel] of [
    ['lockup', '.b-cover-lockup'],
    ['slide', '#apps .b-slide'],
    ['sticker', '#apps .b-sticker-desk'],
  ]) {
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await el.evaluate(async (node) => {
      const imgs = [...node.querySelectorAll('img')];
      imgs.forEach((i) => (i.loading = 'eager'));
      await Promise.all(
        imgs.map((i) =>
          i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)),
        ),
      );
    });
    await page.waitForTimeout(300);
    const raw = path.join(TMP, `${key}-raw.png`);
    const file = path.join(TMP, `${key}.png`);
    await el.screenshot({ path: raw });
    // 簡報與貼紙示意外圍有 1px 框線，四邊各往內裁 2 css px（dpr 4 → 8 px）
    const rm = await sharp(raw).metadata();
    const ins = key === 'lockup' ? 0 : 8;
    await sharp(raw)
      .extract({
        left: ins,
        top: ins,
        width: rm.width - ins * 2,
        height: rm.height - ins * 2,
      })
      .toFile(file);
    const m = await sharp(file).metadata();
    out[key] = { file, aspect: m.width / m.height };
  }
  await ctx.close();
  return out;
}

// ── 版型 ──────────────────────────────────────────────────
const FONTS =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Newsreader:opsz,wght@6..72,400&family=IBM+Plex+Mono:wght@400;500&display=block';

const BASE_CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:${S}px;height:${S}px;overflow:hidden;background:#fff}
  body{font-family:'Noto Sans TC',sans-serif;color:#13222a;-webkit-font-smoothing:antialiased}
  .card{position:relative;width:${S}px;height:${S}px;overflow:hidden;background:#fff}
  .area{position:absolute;left:0;top:0;width:${S}px;height:${AREA}px;overflow:hidden;background:#f3f6f5}
  .area>img{width:100%;height:100%;object-fit:cover;display:block}
  .band{position:absolute;left:0;bottom:0;width:${S}px;height:${BAND}px;
    display:grid;grid-template-columns:auto 1fr;column-gap:40px;align-items:center;
    padding:0 60px;border-top:1px solid #dce3e1;background:#fff}
  .no{font-family:'Newsreader','Noto Serif TC',serif;font-weight:400;font-size:150px;
    line-height:.78;letter-spacing:-.02em;font-variant-numeric:lining-nums;color:#13222a}
  .h{font-size:64px;font-weight:700;letter-spacing:.02em;line-height:1.2;color:#13222a}
  .lede{font-size:40px;font-weight:500;line-height:1.45;color:#435258;margin-top:10px;white-space:nowrap}
  .sig{position:absolute;right:60px;top:44px;font-family:'IBM Plex Mono','Noto Sans TC',monospace;
    font-size:28px;color:#5d6c71;letter-spacing:.02em}
`;

const page = (body, css = '') => `<!doctype html><html lang="zh-Hant-TW"><head>
<meta charset="utf-8"><link rel="stylesheet" href="${FONTS}">
<style>${BASE_CSS}${css}</style></head><body>${body}</body></html>`;

const band = (no, h, lede) => `
  <div class="band">
    <div class="no">${no}</div>
    <div><div class="h">${h}</div><div class="lede">${lede}</div></div>
    <div class="sig">Taiwan.md 識別手冊 v3</div>
  </div>`;

const inner = (img, no, h, lede, imgCss = '') =>
  page(
    `<div class="card"><div class="area"><img src="${url(img)}" style="${imgCss}"></div>${band(no, h, lede)}</div>`,
  );

// ── 八張 ──────────────────────────────────────────────────
async function buildCards(grab) {
  const v = TILE.version;
  const cards = [];

  // 1 封面：上面手冊封面的標誌標準字與那一句，下面花磚牆 8 × 4（每片 135 px，含兩片島磚）
  // 哲宇 20:17「文字跟圖的距離太近排版很擠」：那一句與牆之間留約 80 px
  const wall = await wallCrop(5, 2, 8, 4, S * 2);
  const wallH = Math.round(S / wall.aspect);
  const LK_W = 600;
  const lkPad = Math.round(LK_W * (31 / 660)); // 截圖裡標誌左側的留白，讓標誌對齊頂欄
  cards.push({
    n: 1,
    file: '1-cover.png',
    html: page(
      `<div class="card">
        <div class="top">
          <div class="bar"><span>Taiwan.md 識別手冊</span><span>v${v} · ${TILE.date}</span></div>
          <img class="lk" src="${url(grab.lockup.file)}">
          <p class="title">台灣本島嵌在一片花磚中央，四角各是四分之一朵花；磚一片片拼起來，花才開成整朵。</p>
        </div>
        <img class="wall" src="${url(wall.file)}">
      </div>`,
      `.top{position:absolute;left:0;top:0;width:${S}px;height:${S - wallH}px;padding:40px 60px 0;
         display:flex;flex-direction:column}
       .bar{display:flex;justify-content:space-between;
         font-family:'IBM Plex Mono','Noto Sans TC',monospace;font-size:28px;line-height:1.3;color:#5d6c71}
       .lk{width:${LK_W}px;margin:34px 0 0 -${lkPad}px;display:block}
       .title{margin-top:28px;font-size:40px;font-weight:500;line-height:1.5;color:#435258}
       .wall{position:absolute;left:0;bottom:0;width:${S}px;height:${wallH}px;display:block}`,
    ),
  });

  // 2 標誌：01 標誌章首那一句（取冒號後半，整句一行放不下）
  cards.push({
    n: 2,
    file: '2-mark.png',
    html: inner(
      path.join(RENDER, 'hero-light.webp'),
      '01',
      '標誌',
      '台灣本島在中央，四角各四分之一朵花。',
      'object-fit:cover;transform:scale(1.32);transform-origin:50% 46%',
    ),
  });

  // 3 同模換釉：mold.webp 左半 2 × 2，裁切中心對準四片磚角交會那朵花 (717,597)
  const moldW = 950;
  const moldH = Math.round(moldW * (AREA / S));
  const mold = await crop(
    'mold',
    {
      left: 242,
      top: Math.round(597 - moldH / 2),
      width: moldW,
      height: moldH,
    },
    S * 2,
  );
  cards.push({
    n: 3,
    file: '3-four-tiles.png',
    html: inner(mold, '06', '同模換釉', '同一個模子換釉，就是另一片磚。'),
  });

  // 4 花磚牆近看：圖版 3
  cards.push({
    n: 4,
    file: '4-wall-close.png',
    html: inner(
      path.join(RENDER, 'wall-close.webp'),
      '06',
      '花磚牆',
      '四片磚的角在交會處合成一朵花',
    ),
  });

  // 5 主題磚：十三片，名稱讀 tile.json
  const cats = TILE.categories
    .map(
      (c) =>
        `<figure><img src="${url(path.join(RENDER, `cat-${c.slug}.webp`))}"><figcaption>${c.name}</figcaption></figure>`,
    )
    .join('');
  cards.push({
    n: 5,
    file: '5-categories.png',
    html: page(
      `<div class="card"><div class="area grid">${cats}</div>${band('07', '主題磚', '十三大主題各燒一片磚。')}</div>`,
      `.grid{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:20px 26px;padding:30px 40px;background:#f3f6f5}
       .grid figure{width:176px;text-align:center}
       .grid img{width:176px;height:176px;display:block;border-radius:3px;box-shadow:0 1px 0 #dce3e1}
       .grid figcaption{font-size:30px;font-weight:700;line-height:1.3;margin-top:8px;color:#13222a}`,
    ),
  });

  // 6 燒成：圖版 4（取原句前半）
  cards.push({
    n: 6,
    file: '6-glaze.png',
    html: inner(
      path.join(RENDER, 'macro.webp'),
      '06',
      '燒成',
      '釉在凸線邊緣積厚，平面有起伏',
      'object-position:30% 50%',
    ),
  });

  // 7 貼紙：09 應用
  cards.push({
    n: 7,
    file: '7-sticker.png',
    html: inner(
      grab.sticker.file,
      '09',
      '貼紙',
      '沿磚外緣模切，白邊 3 mm',
      'object-fit:contain',
    ),
  });

  // 8 簡報封面：09 應用「簡報與印刷」那一句的前半，主詞「簡報封面」已是標題
  cards.push({
    n: 8,
    file: '8-slide.png',
    html: inner(
      grab.slide.file,
      '09',
      '簡報封面',
      '用牆當底，內容放在紙卡上',
      'object-position:0% 50%',
    ),
  });

  return cards;
}

// ── 出圖 ──────────────────────────────────────────────────
const browser = await chromium.launch();
const grab = await grabFromBrand(browser);
const cards = (await buildCards(grab)).filter(
  (c) => !only || only.includes(c.n),
);
const ctx = await browser.newContext({
  viewport: { width: S, height: S },
  deviceScaleFactor: 2,
});
const pg = await ctx.newPage();
for (const c of cards) {
  const htmlFile = path.join(TMP, `card-${c.n}.html`);
  fs.writeFileSync(htmlFile, c.html);
  await pg.goto(url(htmlFile), { waitUntil: 'networkidle' });
  // 用頁面上實際出現的字去載、去驗（Google Fonts 中文是按字切包，沒用到的包不會載）
  const ok = await pg.evaluate(async () => {
    const t = document.body.innerText.replace(/\s/g, '');
    const no = document.querySelector('.no')?.textContent || '';
    await Promise.all([
      document.fonts.load('700 64px "Noto Sans TC"', t),
      document.fonts.load('500 40px "Noto Sans TC"', t),
      no && document.fonts.load('400 150px "Newsreader"', no),
    ]);
    await document.fonts.ready;
    return {
      sans: document.fonts.check('500 40px "Noto Sans TC"', t),
      serif: !no || document.fonts.check('400 150px "Newsreader"', no),
      imgs: [...document.images].every((i) => i.complete && i.naturalWidth > 0),
    };
  });
  if (!ok.sans || !ok.serif || !ok.imgs)
    throw new Error(`第 ${c.n} 張字體或圖沒載到：${JSON.stringify(ok)}`);
  const raw = path.join(TMP, `raw-${c.n}.png`);
  await pg.screenshot({ path: raw });
  await sharp(raw)
    .resize(S, S, { kernel: 'lanczos3' })
    .png()
    .toFile(path.join(HERE, c.file));
  console.log(`✓ ${c.file}`);
}
await browser.close();
console.log(`暫存：${TMP}`);
