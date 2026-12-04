#!/usr/bin/env node
/**
 * 識別手冊 v3 更新公告的 3:4 直式圖（2160 × 2880）＋ /brand 的 OG 分享圖（1200 × 630）。
 *
 * 用法：
 *   node reports/announcements/brand-v3-2026-12-04/make-cards.mjs          八張直式圖＋OG
 *   node reports/announcements/brand-v3-2026-12-04/make-cards.mjs 1,3      只出第 1、3 張
 *   node reports/announcements/brand-v3-2026-12-04/make-cards.mjs og       只出 OG
 *   HQ_DIR=/path/to/2x node …/make-cards.mjs                              用兩倍解析度的渲染圖
 *
 * 素材：
 *   - 渲染圖讀 public/brand/tile/render/（跟正式站 /brand 同一份）。HQ_DIR 裡有同名 PNG
 *     （hero-light、mold、wall-close、macro、wall）就改用那份，裁切座標照比例放大。
 *   - 主題磚名稱讀 src/data/brand/tile.json
 *   - 標誌標準字組合、簡報封面、貼紙三樣是頁面組出來的，從正式站 /brand 截（dpr 4）
 *
 * 文字：圖上的句子摘自哲宇 2026-12-04 07:44–07:52 在花磚識別 session 談理念的口述
 * （語音輸入，只去掉贅字、不改意思），小標的規格取自 /brand。對照表在 announcement-draft.md。
 *
 * 2026-12-04 哲宇：「第一張圖不夠漂亮，下面縮太小了，然後其他張也還是要有文字」
 *   「這個文字跟圖的距離太近排版很擠」「每一句文字都好好寫，盡可能也摘錄自我有說過的話」
 *   「識別手冊的 og 圖也要更新」「然後圖片要幫我輸出高畫質」「我們尺寸用 3:4 直式」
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
const OG_OUT = path.join(ROOT, 'public/brand/og.jpg');
const TILE = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/brand/tile.json'), 'utf8'),
);
const BRAND_URL = 'https://taiwan.md/brand/';
const HQ_DIR = process.env.HQ_DIR || '';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-cards-'));
const want = process.argv[2] ? process.argv[2].split(',') : null;
const pick = (n) => !want || want.includes(String(n));

const W = 1080; // 版面以 1080 × 1440（3:4 直式）排，dpr 2 輸出 2160 × 2880
const H = 1440;
const DPR = 2;
const BAND = 290; // 內頁文字帶高
const AREA = H - BAND; // 內頁圖區高
const url = (p) => pathToFileURL(p).href;

// ── 素材 ──────────────────────────────────────────────────
// 原始渲染圖寬度（裁切座標以這個寬度為準）
const ORIG = {
  'hero-light': 1600,
  mold: 2400,
  'wall-close': 2400,
  macro: 1600,
  wall: 4800,
};
const WEBP = { wall: 'wall-4800.webp' };
async function src(key) {
  const hq = HQ_DIR && path.join(HQ_DIR, `${key}.png`);
  if (hq && fs.existsSync(hq)) {
    const m = await sharp(hq).metadata();
    return { file: hq, k: m.width / ORIG[key], hq: true };
  }
  return { file: path.join(RENDER, WEBP[key] || `${key}.webp`), k: 1 };
}

// 花磚牆四周有一圈透明留白，先裁掉：剩 20 × 8 片（4800 寬時每片約 224 px）
const WALL = { left: 170, top: 68, w: 4480, h: 1798, cols: 20, rows: 8 };
async function wallCrop(c0, r0, cols, rows, outW) {
  const s = await src('wall');
  const tw = (WALL.w / WALL.cols) * s.k;
  const th = (WALL.h / WALL.rows) * s.k;
  const box = {
    left: Math.round(WALL.left * s.k + c0 * tw),
    top: Math.round(WALL.top * s.k + r0 * th),
    width: Math.round(cols * tw),
    height: Math.round(rows * th),
  };
  const out = path.join(TMP, `wall-${c0}-${r0}-${cols}x${rows}.png`);
  await sharp(s.file).extract(box).resize(outW).png().toFile(out);
  return { file: out, aspect: box.width / box.height };
}

// 從正式站截頁面組出來的三樣（標準字組合、簡報封面、貼紙）
async function grabFromBrand(browser) {
  const ctx = await browser.newContext({
    viewport: { width: 1000, height: 900 },
    deviceScaleFactor: 4,
  });
  const page = await ctx.newPage();
  await page.goto(BRAND_URL, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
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
  'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@700&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=IBM+Plex+Mono:wght@400;500&display=block';

const BASE_CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{overflow:hidden;background:#fff}
  body{font-family:'Noto Sans TC',sans-serif;color:#13222a;-webkit-font-smoothing:antialiased}
  .card{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#fff}
  .area{position:absolute;left:0;top:0;width:${W}px;height:${AREA}px;overflow:hidden;background:#f3f6f5}
  .area>img{width:100%;height:100%;object-fit:cover;display:block}
  .band{position:absolute;left:0;bottom:0;width:${W}px;height:${BAND}px;padding:44px 60px 0;
    border-top:1px solid #dce3e1;background:#fff}
  .row{display:flex;justify-content:space-between;align-items:baseline}
  .t{font-size:32px;font-weight:700;letter-spacing:.03em;color:#007864}
  .no{font-family:'Newsreader',serif;font-weight:400;font-size:40px;color:#13222a;margin-right:18px;
    font-variant-numeric:lining-nums}
  .sig{font-size:28px;color:#5d6c71;letter-spacing:.08em}
  .q{margin-top:14px;font-size:42px;font-weight:500;line-height:1.45;color:#13222a;text-indent:-.5em}
  .by{font-size:28px;font-weight:400;color:#5d6c71;margin-left:14px;white-space:nowrap}
`;

const page = (body, css = '', w = W, h = H) => `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}">
<style>${BASE_CSS}html,body{width:${w}px;height:${h}px}${css}</style></head><body>${body}</body></html>`;

const band = (no, title, quote) => `
  <div class="band">
    <div class="row"><span class="t"><span class="no">${no}</span>${title}</span>
      <span class="sig">吳哲宇</span></div>
    <p class="q">「${quote.replace('\n', '<br>')}」</p>
  </div>`;

const inner = (img, no, title, quote, imgCss = '') =>
  page(
    `<div class="card"><div class="area"><img src="${url(img)}" style="${imgCss}"></div>${band(no, title, quote)}</div>`,
  );

// ── 八張＋OG ──────────────────────────────────────────────
async function buildCards(grab) {
  const v = TILE.version;
  const cards = [];

  // 1 封面：手冊封面的標誌標準字組合＋作品名與一句作品介紹，下面花磚牆 8 欄
  // 哲宇 20:3x「第一頁要有作品名稱跟牆的名稱」「作品名稱不要壓在圖上」；20:4x「第一頁還是要有一句作品介紹，不要直接是我的引言」
  // 介紹句＝cheyuwu.com 作品頁的 meta description 原句（作品頁已上線、經他看過）
  if (pick(1)) {
    // 哲宇 20:5x「頂欄可以縮更小或放其他地方，讓圖片比例增加」：頂欄改成標誌右側的小字，空出來的高度給牆。
    // 直式：牆取第 1–6 列整列（上下都切在磚縫，含第 2、6 列的島嶼磚），欄數依牆區比例算，左右出血
    const TOP_H = 476;
    const wallH = H - TOP_H;
    const rows = 6;
    const cols = (rows * W) / wallH;
    const wall = await wallCrop(5, 1, cols, rows, W * DPR);
    const LK_W = 600;
    const lkPad = Math.round(LK_W * (31 / 660)); // 截圖裡標誌左側的留白，讓標誌對齊頂欄
    cards.push({
      n: 1,
      file: '1-cover.png',
      html: page(
        `<div class="card">
          <div class="top">
            <div class="meta">識別手冊 v${v}<br>${TILE.date}</div>
            <img class="lk" src="${url(grab.lockup.file)}">
            <div class="work">
              <h2>萬花磚<span>Myriad Tiles</span></h2>
              <p>吳哲宇與 Taiwan.md 共生創作的花磚演算法，<br>第一面牆<b>《島嶼釉記》</b>共 160 片、69 種樣子。</p>
            </div>
          </div>
          <img class="wall" src="${url(wall.file)}">
        </div>`,
        `.top{position:absolute;left:0;top:0;width:${W}px;height:${TOP_H}px;padding:40px 60px 0;
           display:flex;flex-direction:column}
         .meta{position:absolute;right:60px;top:64px;text-align:right;
           font-family:'IBM Plex Mono','Noto Sans TC',monospace;font-size:22px;line-height:1.5;color:#5d6c71}
         .lk{width:${LK_W}px;margin:12px 0 0 -${lkPad}px;display:block}
         .work{margin-top:auto;margin-bottom:40px;padding-top:22px;border-top:1px solid #dce3e1}
         .work h2{font-family:'Noto Serif TC',serif;font-weight:700;font-size:50px;line-height:1.2;color:#13222a;
           letter-spacing:.04em;display:flex;align-items:baseline;gap:20px}
         .work h2 span{font-family:'Newsreader',serif;font-weight:400;font-style:italic;font-size:32px;
           letter-spacing:0;color:#007864}
         .work p{margin-top:12px;font-size:32px;font-weight:400;line-height:1.5;color:#3a4a50}
         .work b{font-weight:700;color:#13222a;margin:0 -.5em}
         .wall{position:absolute;left:0;bottom:0;width:${W}px;height:${wallH}px;object-fit:cover;display:block}`,
      ),
    });
  }

  // 2 標誌：為什麼是花磚
  if (pick(2))
    cards.push({
      n: 2,
      file: '2-mark.png',
      html: inner(
        (await src('hero-light')).file,
        '02',
        '標誌：一片花磚',
        '小時候在阿嬤家看過花磚，沒有特別的感覺。\n直到有人特地去策展，才發現它的美。',
        'object-fit:cover;transform:scale(2.2);transform-origin:49% 49%', // 直式：放大到台灣那塊填滿圖區（磚是斜放的，縮小就會露出背景）；放大倍率高，hero-light 用三倍渲染（4800）
      ),
    });

  // 3 角花：mold 左半 2 × 2，裁切中心對準四片磚角交會那朵花（2400 寬時在 717,597）
  if (pick(3)) {
    const s = await src('mold');
    // 直式：四片磚在 2400 寬時佔 x 226–1198、y 114–1086，裁框要整個落在磚面裡（不然下緣會露出磚邊與背景）
    const w = Math.round(883 * s.k);
    const h = Math.round(w * (AREA / W));
    const out = path.join(TMP, 'mold-crop.png');
    await sharp(s.file)
      .extract({
        left: Math.round(717 * s.k - w / 2),
        top: Math.round(597 * s.k - h / 2),
        width: w,
        height: h,
      })
      .resize(W * DPR)
      .png()
      .toFile(out);
    cards.push({
      n: 3,
      file: '3-four-tiles.png',
      html: inner(
        out,
        '03',
        '角花：四片磚才開成一朵',
        '花磚是演算法在人類美學裡的樣貌：\n角落都接得起來，怎麼拼都是完整的圖騰。',
      ),
    });
  }

  // 4 花磚牆近看
  if (pick(4))
    cards.push({
      n: 4,
      file: '4-wall-close.png',
      html: inner(
        (await src('wall-close')).file,
        '04',
        `花磚牆：${TILE.wall.tiles} 片，${TILE.wall.kinds} 種樣子`,
        '拿很多不同顏色的碎片，拼成一個完整的圖像，\n本身也有一點策展的意味。',
      ),
    });

  // 5 主題磚：十三片，名稱讀 tile.json
  if (pick(5)) {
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
        `<div class="card"><div class="area grid">${cats}</div>${band(
          '05',
          '主題磚：十三大主題各燒一片',
          '它們分別代表了某一種記憶，\n大家的記憶拼湊起來，就形成集體記憶的花磚牆。',
        )}</div>`,
        `.grid{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:34px 20px;padding:24px 25px;background:#f3f6f5}
         .grid figure{width:190px;text-align:center}
         .grid img{width:190px;height:190px;display:block;border-radius:3px;box-shadow:0 1px 0 #dce3e1}
         .grid figcaption{font-size:30px;font-weight:700;line-height:1.3;margin-top:8px;color:#13222a}`,
      ),
    });
  }

  // 6 燒成：釉面與瑕疵
  if (pick(6))
    cards.push({
      n: 6,
      file: '6-glaze.png',
      html: inner(
        (await src('macro')).file,
        '06',
        '燒成：釉在凸線邊緣積厚',
        '記憶裡微微的參差與瑕疵，\n有時候讓這件事情更立體、更美。',
        'object-position:30% 50%',
      ),
    });

  // 7 貼紙：淺與深兩片
  if (pick(7))
    cards.push({
      n: 7,
      file: '7-sticker.png',
      html: inner(
        grab.sticker.file,
        '07',
        '貼紙：同一片磚，淺與深',
        '我希望它有基因跟進化，讓文化藝術作品\n再被賦予新的生命，去生長、去變異。',
        'object-fit:contain',
      ),
    });

  // 8 簡報封面：共生
  if (pick(8))
    cards.push({
      n: 8,
      file: '8-slide.png',
      html: inner(
        grab.slide.file,
        '08',
        '作品《萬花磚》',
        '我覺得是共生，\n就是我與 Taiwan.md 一起創造的這個藝術作品。',
        'object-position:0% 50%',
      ),
    });

  // OG：照手冊 09 應用「OG 分享圖 1200 × 630，牆從右側出血」的版式
  if (pick('og')) {
    const OW = 1200,
      OH = 630;
    const wall = await wallCrop(5, 1, 5, 5, 1400);
    cards.push({
      n: 'og',
      file: OG_OUT,
      w: OW,
      h: OH,
      jpeg: true,
      html: page(
        `<div class="og">
          <div class="txt">
            <span class="cat">Taiwan.md 識別手冊 v${v}</span>
            <div><h1>從一片花磚開始</h1>
              <p>台灣本島嵌在一片花磚中央，<br>四角各是四分之一朵花。</p></div>
            <img class="lk" src="${url(grab.lockup.file)}">
          </div>
          <div class="wall"><img src="${url(wall.file)}"></div>
        </div>`,
        `.og{width:${OW}px;height:${OH}px;display:grid;grid-template-columns:1.25fr 1fr;background:#fff}
         .txt{padding:56px 52px 50px 60px;display:flex;flex-direction:column;justify-content:space-between}
         .cat{font-family:'IBM Plex Mono','Noto Sans TC',monospace;font-size:24px;color:#007864}
         h1{font-family:'Noto Serif TC',serif;font-weight:700;font-size:64px;line-height:1.2;color:#13222a}
         .txt p{margin-top:18px;font-size:27px;font-weight:500;line-height:1.55;color:#435258}
         .lk{width:330px;margin-left:-16px;display:block}
         .wall{overflow:hidden;height:${OH}px}
         .wall img{width:100%;height:100%;object-fit:cover;object-position:0 50%;display:block}`,
        OW,
        OH,
      ),
    });
  }

  return cards;
}

// ── 出圖 ──────────────────────────────────────────────────
const browser = await chromium.launch();
const grab = await grabFromBrand(browser);
const cards = await buildCards(grab);
for (const c of cards) {
  const w = c.w || W,
    h = c.h || H;
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: DPR,
  });
  const pg = await ctx.newPage();
  const htmlFile = path.join(TMP, `card-${c.n}.html`);
  fs.writeFileSync(htmlFile, c.html);
  await pg.goto(url(htmlFile), { waitUntil: 'networkidle' });
  // 用頁面上實際出現的字去載、去驗（Google Fonts 中文是按字切包，沒用到的包不會載）
  const ok = await pg.evaluate(async () => {
    const t = document.body.innerText.replace(/\s/g, '');
    const no = [...document.querySelectorAll('.no')]
      .map((e) => e.textContent)
      .join('');
    const serif = document.querySelector('h1')?.textContent || '';
    await Promise.all([
      document.fonts.load('700 32px "Noto Sans TC"', t),
      document.fonts.load('500 42px "Noto Sans TC"', t),
      no && document.fonts.load('400 40px "Newsreader"', no),
      serif && document.fonts.load('700 64px "Noto Serif TC"', serif),
    ]);
    await document.fonts.ready;
    // 引言最多兩行，超過就是字太多
    const q = document.querySelector('.q');
    const lines = q
      ? Math.round(q.getBoundingClientRect().height / (42 * 1.45))
      : 0;
    return {
      sans: document.fonts.check('500 42px "Noto Sans TC"', t),
      serif: !serif || document.fonts.check('700 64px "Noto Serif TC"', serif),
      num: !no || document.fonts.check('400 40px "Newsreader"', no),
      imgs: [...document.images].every((i) => i.complete && i.naturalWidth > 0),
      lines,
    };
  });
  if (!ok.sans || !ok.serif || !ok.num || !ok.imgs)
    throw new Error(`${c.n}：字體或圖沒載到 ${JSON.stringify(ok)}`);
  if (ok.lines > 2) throw new Error(`${c.n}：引言 ${ok.lines} 行，要縮短`);
  const raw = path.join(TMP, `raw-${c.n}.png`);
  await pg.screenshot({ path: raw });
  await ctx.close();
  const dest = path.isAbsolute(c.file) ? c.file : path.join(HERE, c.file);
  if (c.jpeg)
    await sharp(raw)
      .resize(w, h, { kernel: 'lanczos3' })
      .jpeg({ quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true })
      .toFile(dest);
  else fs.copyFileSync(raw, dest);
  const m = await sharp(dest).metadata();
  console.log(`✓ ${path.relative(ROOT, dest)} ${m.width}×${m.height}`);
}
await browser.close();
console.log(`暫存：${TMP}${HQ_DIR ? `（HQ_DIR=${HQ_DIR}）` : ''}`);
