#!/usr/bin/env node
/**
 * generate-spore-image.mjs — 產出社群孢子用附圖
 *
 * 方圖（--size square，Threads／X 用的那張）有幾種版本，用編號選：
 *   --version v2        只出這一版；「2,4」出兩版；「all」全部出，方便對照
 *   --versions          列出所有版本
 *   不給就是預設版，檔名 <slug>-square.png；有指定編號的檔名是 <slug>-square-v2.png
 *   版本登記在 lib/spore-versions.mjs，版面在 lib/spore-card.mjs，
 *   照片授權與裁切在 lib/card-photo.mjs，文字來源在 lib/spore-article.mjs。
 *   做法：開正式站的文章頁拿日星宋體，疊上排好的版面再截圖。
 *   標題（與有放的說明）逐字等於 frontmatter，放不下就報錯，不截字。
 *   頁面回 404、或線上文字跟本機檔案不同，直接失敗。
 *   設計理由：reports/spore-image-design-2026-12-23.md
 *   --focus 50,30       照片裁切中心（百分比），自動裁切切到臉時用
 *   --no-photo          不放照片
 *
 * 其他尺寸（landscape／vertical）維持截文章頁首：
 *   1. 開文章頁 `?shot=1` 模式（hero only、無 nav/footer/body）
 *   2. 等 justfont SDK 真的把日星宋體 `rixingsong-semibold` 載入
 *      `.hero-title`；只看 computed font-family 不夠，必須再以
 *      FontFaceSet.check() 確認指定標題字元實際可用
 *   3. screenshot 整個 viewport 存 PNG
 *
 * 日星宋體若因 justfont subset / CDN 問題無法載入，SHIP 圖直接失敗，
 * 不再以蘭陽黑或系統 fallback 字體悄悄產圖。
 *
 * REFLEXES #26 v2 合規：AI 自主生圖屬「內部處理」，Post 到 Threads/X 仍然
 * 是 human only。本腳本只產檔不發文。
 *
 * 用法：
 *   node scripts/tools/generate-spore-image.mjs --path /people/李洋/
 *   node scripts/tools/generate-spore-image.mjs --path /music/台灣民歌運動/ --size square
 *   node scripts/tools/generate-spore-image.mjs --url https://taiwan.md/lifestyle/台灣高鐵/ --out /tmp/x.png
 *
 * Options:
 *   --path <articlePath>  文章路徑（/category/slug/），會自動接到 --base
 *   --url <fullUrl>       完整 URL（會蓋過 --path 與 --base）
 *   --base <baseUrl>      預設 http://localhost:4321；production 用 https://taiwan.md
 *   --prod                捷徑：base = https://taiwan.md（不用 dev server）
 *   --size landscape|square|vertical  預設 landscape (1600×900)
 *   --title <str>         覆蓋文章 title（shot mode 用，不動 SSOT）
 *   --desc <str>          覆蓋文章 description（shot mode 用）
 *   --out <filePath>      輸出檔名。預設 public/spore-images/<slug>-<size>.png
 *   --timeout <ms>        等 justfont 的 timeout，預設 15000ms
 *   --no-font-wait        跳過 justfont 等待（debug 用）
 */

import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brandAssets } from './lib/card-brand.mjs';
import {
  creditLine,
  photoSize,
  photoUri,
  usablePhoto,
  wallUri,
} from './lib/card-photo.mjs';
import { assertLive, measure, readArticle } from './lib/spore-article.mjs';
import { layoutCard } from './lib/spore-card.mjs';
import {
  DEFAULT_VERSION,
  VERSIONS,
  listVersions,
  parseVersions,
} from './lib/spore-versions.mjs';

// ── CLI parsing ──────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.indexOf(name);
  return i !== -1 ? args[i + 1] : undefined;
};
const hasFlag = (name) => args.includes(name);

if (hasFlag('--versions')) {
  console.log(listVersions());
  process.exit(0);
}

const articlePath = getArg('--path');
const fullUrl = getArg('--url');
const useProd = hasFlag('--prod');
const base =
  getArg('--base') || (useProd ? 'https://taiwan.md' : 'http://localhost:4321');
const size = getArg('--size') || 'landscape';
const titleOverride = getArg('--title');
const descOverride = getArg('--desc');
const timeout = parseInt(getArg('--timeout') || '15000', 10);
const skipFontWait = hasFlag('--no-font-wait');
const outArg = getArg('--out');
const focus = getArg('--focus');
if (focus && !/^\d{1,3},\d{1,3}$/.test(focus)) {
  console.error('Error: --focus 要寫成 50,30（左右,上下 百分比）');
  process.exit(2);
}

const versionArg = getArg('--version');
if (versionArg && size !== 'square') {
  console.error('Error: --version 只適用於 --size square');
  process.exit(2);
}
// 橫式與直式只有截文章頁首這一種做法，等於 v1
let versions = ['v1'];
if (size === 'square')
  try {
    versions = parseVersions(versionArg);
  } catch (e) {
    console.error(`Error: ${e.message}`);
    process.exit(2);
  }
if (outArg && versions.length > 1) {
  console.error('Error: 一次出多個版本時不能指定 --out');
  process.exit(2);
}

if (!fullUrl && !articlePath) {
  console.error('Error: need --path <articlePath> or --url <fullUrl>');
  console.error(
    'Example: node scripts/tools/generate-spore-image.mjs --path /people/李洋/',
  );
  process.exit(2);
}

const SIZES = {
  landscape: { w: 1600, h: 900 }, // 16:9, X/Threads feed friendly, closest to CheYu's current habit
  square: { w: 1080, h: 1080 }, // Threads 預覽不裁切
  vertical: { w: 1080, h: 1350 }, // 4:5, Instagram/Threads best for portrait
};

const viewport = SIZES[size];
if (!viewport) {
  console.error(
    `Error: --size must be one of: ${Object.keys(SIZES).join(', ')}`,
  );
  process.exit(2);
}

// Build target URL
let target;
if (fullUrl) {
  const u = new URL(fullUrl);
  u.searchParams.set('shot', '1');
  if (titleOverride) u.searchParams.set('title', titleOverride);
  if (descOverride) u.searchParams.set('desc', descOverride);
  target = u.toString();
} else {
  // articlePath like /people/李洋/  (may already be URL-encoded or not)
  const clean = articlePath.startsWith('/') ? articlePath : '/' + articlePath;
  const encoded = clean
    .split('/')
    .map((seg) =>
      seg && /[^\x00-\x7f]/.test(seg) ? encodeURIComponent(seg) : seg,
    )
    .join('/');
  const base_ = base.replace(/\/$/, '');
  const path_ = encoded.endsWith('/') ? encoded : encoded + '/';
  const params = new URLSearchParams({ shot: '1' });
  if (titleOverride) params.set('title', titleOverride);
  if (descOverride) params.set('desc', descOverride);
  target = `${base_}${path_}?${params.toString()}`;
}

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const slug =
  decodeURIComponent(new URL(target).pathname)
    .split('/')
    .filter(Boolean)
    .pop() || 'spore';
/** 指定了編號就把編號寫進檔名，沒指定的維持原檔名（make-spore.sh 靠它找圖）。 */
const outPathOf = (id) =>
  resolve(
    outArg ||
      `${REPO}/public/spore-images/${slug}-${size}${versionArg ? `-${id}` : ''}.png`,
  );

// ── 方圖版面 ──────────────────────────────────────────────────────────────────

/** 各版本共用的材料：文字、真字寬、照片。只準備一次。 */
async function prepareCard(page) {
  const d = readArticle(new URL(target).pathname);
  const title = titleOverride || String(d.title).trim();
  const desc = descOverride || String(d.description || '').trim();
  if (!desc) throw new Error('文章沒有 description，方圖需要說明');
  await assertLive(page, {
    title: !titleOverride && title,
    desc: !descOverride && desc,
  });
  const { src, why } = hasFlag('--no-photo')
    ? { why: '指定不放照片' }
    : usablePhoto(d);
  if (why) console.warn(`[spore-image] ⚠️ ${why}，改用沒有照片的版面`);
  return {
    title,
    desc,
    widthOf: await measure(page, title, desc),
    credit: src && creditLine(d),
    src,
    dim: src ? await photoSize(src) : null,
  };
}

/** 把一個版本疊到頁面上，等截圖。 */
async function renderCard(page, id, { src, dim, ...text }) {
  const version = VERSIONS[id];
  const r = layoutCard(
    { ...text, assets: brandAssets(version.theme) },
    dim,
    version,
  );
  let img = '';
  if (r.name === '花磚牆') img = await wallUri(r.photo);
  else if (r.box) img = await photoUri(src, ...r.box, focus);
  await page.evaluate(async (html) => {
    document.getElementById('spore-card')?.remove();
    const host = document.createElement('div');
    host.id = 'spore-card';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
    document.documentElement.append(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = html;
    await Promise.all([...root.querySelectorAll('img')].map((i) => i.decode()));
    await document.fonts.ready;
  }, r.html(img));
  const n = r.desc.lines.length;
  console.log(
    `[spore-image] 版面 ${id} ${r.name}｜標題 ${r.big.size}px ${r.big.lines.join('／')}｜說明 ${n ? `${r.desc.size}px ${n} 行` : '不放'}｜照片 ${r.box ? r.box.join('×') : '無'}`,
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
(async () => {
  await mkdir(dirname(outPathOf(DEFAULT_VERSION)), { recursive: true });
  // 截頁首的先做，疊上版面之後就看不到頁首了
  const queue = [...versions].sort(
    (a, b) => (VERSIONS[b].engine === 'page') - (VERSIONS[a].engine === 'page'),
  );
  const cardOnly = queue.every((id) => VERSIONS[id].engine === 'card');

  console.log(`[spore-image] target: ${target}`);
  console.log(`[spore-image] viewport: ${viewport.w}×${viewport.h}`);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: viewport.w, height: viewport.h },
    deviceScaleFactor: 2, // retina crispness
  });
  const page = await context.newPage();

  // Surface console errors so justfont / CSP / font-load problems are visible
  page.on('pageerror', (err) =>
    console.warn(`[spore-image] pageerror: ${err.message}`),
  );

  // 方圖只需要字型與文字，不等整頁的分析與留言腳本安靜下來
  const res = await page.goto(target, {
    waitUntil: cardOnly ? 'load' : 'networkidle',
    timeout: 30_000,
  });
  // 〈台灣體育發展與奧運〉曾經把 404 頁存成方圖，檔案大小看起來完全正常
  if (!res?.ok()) throw new Error(`頁面回 ${res?.status()}，不產圖：${target}`);

  if (!skipFontWait) {
    // Wait for the branded Rixing typeface and verify that the exact title
    // glyphs are backed by a loaded FontFace. A computed family name alone
    // can still render through the fallback chain when the webfont failed.
    console.log('[spore-image] waiting for justfont rixingsong-semibold...');
    try {
      await page.waitForFunction(
        () => {
          const h1 = document.querySelector('.hero-title');
          if (!h1) return false;
          const ff = getComputedStyle(h1).fontFamily || '';
          return (
            document.documentElement.classList.contains('jf-active') &&
            ff.toLowerCase().includes('rixingsong-semibold')
          );
        },
        { timeout, polling: 200 },
      );
      const fontReady = await page.evaluate(async () => {
        const h1 = document.querySelector('.hero-title');
        const sample = h1?.textContent?.trim() || '台灣';
        await document.fonts.load('600 72px "rixingsong-semibold"', sample);
        await document.fonts.ready;
        return document.fonts.check('600 72px "rixingsong-semibold"', sample);
      });
      if (!fontReady) {
        throw new Error('rixingsong-semibold did not cover the title glyphs');
      }
      console.log('[spore-image] ✅ rixingsong-semibold loaded for title');
    } catch (e) {
      throw new Error(
        `justfont rixingsong-semibold unavailable after ${timeout}ms; refusing fallback screenshot: ${e.message}`,
      );
    }
  }

  let material;
  for (const id of queue) {
    const card = VERSIONS[id].engine === 'card';
    if (card) {
      material ??= await prepareCard(page);
      await renderCard(page, id, material);
    }
    // Extra settle time so font-paint & layout fully stabilise before snap
    await page.waitForTimeout(card ? 200 : 500);
    await page.screenshot({
      path: outPathOf(id),
      fullPage: false,
      omitBackground: false,
    });
    console.log(`[spore-image] ✅ saved: ${outPathOf(id)}`);
  }

  // Report dimensions and font check
  const meta = await page.evaluate(() => {
    const h1 = document.querySelector('.hero-title');
    return {
      title: h1?.textContent?.trim(),
      fontFamily: h1 ? getComputedStyle(h1).fontFamily : null,
      dataShot: document.documentElement.getAttribute('data-shot'),
    };
  });
  console.log(`[spore-image] h1: "${meta.title}"`);
  console.log(`[spore-image] font-family: ${meta.fontFamily}`);
  console.log(`[spore-image] data-shot: ${meta.dataShot}`);

  await browser.close();
})().catch((err) => {
  console.error('[spore-image] fatal:', err);
  process.exit(1);
});
