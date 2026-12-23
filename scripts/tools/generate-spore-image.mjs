#!/usr/bin/env node
/**
 * generate-spore-image.mjs — 產出社群孢子用附圖
 *
 * 方圖（--size square，Threads／X 用的那張，2026-12-23 改版）：
 *   開正式站的文章頁拿日星宋體與線上文字，疊上 lib/spore-card.mjs 算好的版面再截圖。
 *   照片在上、故事在下；直式或小圖改放右上角；沒有授權允許的照片就用純文字。
 *   標題與說明讀 knowledge/ 的 frontmatter，逐字上圖，放不下就報錯，不截字。
 *   頁面回 404、或線上標題說明跟本機檔案不同，直接失敗。
 *   設計理由：reports/spore-image-design-2026-12-23.md
 *   --focus 50,30   照片裁切中心（百分比），自動裁切切到臉時用
 *   --no-photo      不放照片
 *   --legacy        用舊版（截文章頁首）產方圖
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
import { globSync, readFileSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import sharp from 'sharp';
import { photoAllowed } from '../core/generate-article-og.mjs';
import { FOLDER_TO_CATEGORY } from '../../src/config/categories.mjs';
import { brandAssets, dataUri } from './lib/card-brand.mjs';
import { layoutCard } from './lib/spore-card.mjs';

// ── CLI parsing ──────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.indexOf(name);
  return i !== -1 ? args[i + 1] : undefined;
};
const hasFlag = (name) => args.includes(name);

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
let outPath = getArg('--out');
const card = size === 'square' && !hasFlag('--legacy');
const focus = getArg('--focus');
if (focus && !/^\d{1,3},\d{1,3}$/.test(focus)) {
  console.error('Error: --focus 要寫成 50,30（左右,上下 百分比）');
  process.exit(2);
}
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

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

// Default output path
if (!outPath) {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const repoRoot = resolve(__dirname, '..', '..');
  const slugFromUrl = (() => {
    try {
      const u = new URL(target);
      const segs = u.pathname.split('/').filter(Boolean);
      return decodeURIComponent(segs[segs.length - 1] || 'spore');
    } catch {
      return 'spore';
    }
  })();
  outPath = resolve(
    repoRoot,
    'public',
    'spore-images',
    `${slugFromUrl}-${size}.png`,
  );
}

// ── 方圖版面 ──────────────────────────────────────────────────────────────────

/** 網址 /category/slug/ → knowledge/ 的檔案。別名與譯文不收，發文圖一律從中文原文出。 */
function articleSource() {
  const [cat, slug] = decodeURIComponent(new URL(target).pathname)
    .split('/')
    .filter(Boolean);
  const folder = Object.keys(FOLDER_TO_CATEGORY).find(
    (f) => FOLDER_TO_CATEGORY[f] === cat,
  );
  const file = globSync(`${REPO}/knowledge/${folder}/*.md`).find((f) =>
    f.normalize('NFC').endsWith(`/${slug?.normalize('NFC')}.md`),
  );
  if (!folder || !file)
    throw new Error(`knowledge/ 找不到 ${cat}/${slug}（要給中文網址路徑）`);
  return matter(readFileSync(file, 'utf8')).data;
}

/** 授權欄空著時，看署名欄有沒有寫明（例：「…，荷蘭國家檔案館，CC0」）。 */
function usablePhoto(d) {
  if (hasFlag('--no-photo') || !d.image?.startsWith?.('/')) return null;
  const license = d.imageLicense || d.imageCredit || '';
  if (!photoAllowed(license)) {
    console.warn(
      `[spore-image] ⚠️ 照片授權不允許改作或沒寫清楚（${license || '空白'}），改用純文字版`,
    );
    return null;
  }
  const free = /CC0|public domain|公有領域|公眾領域/i.test(license);
  if (!d.imageCredit && !free) {
    console.warn('[spore-image] ⚠️ 照片要標示作者但署名欄空著，改用純文字版');
    return null;
  }
  return `${REPO}/public${d.image}`;
}
const creditLine = (d) => {
  const c = String(d.imageCredit || '').trim();
  const l = String(d.imageLicense || '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .trim();
  // CC BY 要求註明有沒有改過；方圖一定會裁
  return `圖：${c}${l && !c.includes(l) ? `${c ? '，' : ''}${l}` : ''}${/BY/.test(c + l) ? '，經裁切' : ''}`;
};

async function cropPhoto(src, [w, h]) {
  const img = sharp(src).rotate().flatten({ background: '#ffffff' });
  if (!focus)
    return img
      .resize(w * 2, h * 2, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 90 })
      .toBuffer();
  const { info } = await sharp(src)
    .rotate()
    .toBuffer({ resolveWithObject: true });
  const k = Math.max(w / info.width, h / info.height);
  const cw = Math.min(info.width, Math.round(w / k));
  const ch = Math.min(info.height, Math.round(h / k));
  const at = (total, part, pct) =>
    Math.round(
      Math.min(total - part, Math.max(0, (total * pct) / 100 - part / 2)),
    );
  const [fx, fy] = focus.split(',').map(Number);
  return img
    .extract({
      left: at(info.width, cw, fx),
      top: at(info.height, ch, fy),
      width: cw,
      height: ch,
    })
    .resize(w * 2, h * 2)
    .jpeg({ quality: 90 })
    .toBuffer();
}

async function renderCard(page) {
  const d = articleSource();
  const title = titleOverride || String(d.title).trim();
  const desc = descOverride || String(d.description || '').trim();
  if (!desc) throw new Error('文章沒有 description，方圖需要說明');

  // 發布圖要跟線上那一版同字：線上還是舊文字就代表部署還沒到
  const live = await page.evaluate(() => ({
    title: document.querySelector('.hero-title')?.textContent ?? '',
    desc: document.querySelector('meta[name="description"]')?.content ?? '',
  }));
  const flat = (x) => x.replace(/\s+/g, '');
  if (!titleOverride && flat(live.title) !== flat(title))
    throw new Error(
      `線上標題跟 knowledge/ 不同，先等部署：「${live.title.trim()}」`,
    );
  if (!descOverride && live.desc && flat(live.desc) !== flat(desc))
    throw new Error('線上說明跟 knowledge/ 不同，先等部署');

  const em = await page.evaluate(
    async ([t, s]) => {
      await document.fonts.load('400 30px "Noto Sans TC"', s);
      const c = document.createElement('canvas').getContext('2d');
      const widths = (font, text) => {
        c.font = font;
        return Object.fromEntries(
          [...new Set(text)].map((x) => [x, c.measureText(x).width / 100]),
        );
      };
      return {
        serif: widths(
          `600 100px 'rixingsong-semibold','Noto Serif TC',serif`,
          t,
        ),
        sans: widths(`400 100px 'Noto Sans TC',sans-serif`, s),
      };
    },
    [title, desc],
  );
  const widthOf = Object.fromEntries(
    Object.entries(em).map(([k, m]) => [
      k,
      (s) => [...s].reduce((n, c) => n + (m[c] ?? 1), 0),
    ]),
  );

  const src = usablePhoto(d);
  let dim = null;
  if (src) {
    const { info } = await sharp(src)
      .rotate()
      .toBuffer({ resolveWithObject: true });
    dim = { w: info.width, h: info.height };
  }
  const r = layoutCard(
    {
      title,
      desc,
      widthOf,
      assets: brandAssets(),
      credit: src && creditLine(d),
    },
    dim,
  );
  const img = r.box ? dataUri(await cropPhoto(src, r.box), 'image/jpeg') : '';
  await page.evaluate(async (html) => {
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
    document.documentElement.append(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = html;
    await Promise.all([...root.querySelectorAll('img')].map((i) => i.decode()));
    await document.fonts.ready;
  }, r.html(img));
  console.log(
    `[spore-image] 版面 ${r.name}｜標題 ${r.big.size}px ${r.big.lines.join('／')}｜說明 ${r.desc.size}px ${r.desc.lines.length} 行｜照片 ${r.box ? r.box.join('×') : '無'}`,
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
(async () => {
  await mkdir(dirname(outPath), { recursive: true });

  console.log(`[spore-image] target: ${target}`);
  console.log(`[spore-image] viewport: ${viewport.w}×${viewport.h}`);
  console.log(`[spore-image] output:  ${outPath}`);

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
    waitUntil: card ? 'load' : 'networkidle',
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

  // Extra settle time so font-paint & layout fully stabilise before snap
  if (card) await renderCard(page);
  await page.waitForTimeout(card ? 200 : 500);

  await page.screenshot({
    path: outPath,
    fullPage: false,
    omitBackground: false,
  });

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
  console.log(`[spore-image] ✅ saved: ${outPath}`);
})().catch((err) => {
  console.error('[spore-image] fatal:', err);
  process.exit(1);
});
