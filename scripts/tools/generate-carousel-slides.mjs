#!/usr/bin/env node
/**
 * generate-carousel-slides.mjs — Taiwan.md IG carousel slide 生成器
 *
 * 把一份 slide script (JSON) 渲染成 N 張 1080×1350 (4:5) PNG。
 * 模 scripts/core/generate-og-images.mjs v4：inline HTML template + Playwright
 * single-page setContent → per-slide page.evaluate(__renderSlide) → screenshot。
 * 無需 dev server。Google Fonts Noto Serif/Sans TC CDN。
 *
 * 品牌識別（v0.4，2026-06-03 哲宇 directive「主題色效果不好，先不要用」）：
 * Taiwan.md 主色 #1a3c34 + 單一 accent #00d4aa（識別色）。
 * 不再用分類色當次要 accent — 統一識別色，profile feed 一致度更高。
 *
 * v0.9（2026-12-23，reports/spore-image-design-2026-12-23.md）：花磚標誌、英文網址、
 * 標題依寬度撐大、內文依高度撐大（__fit）、換行只在詞界、照片滿版、末頁先講網址再列來源。
 * 有任何一張溢出畫布就結束碼 1。
 *
 * Usage:
 *   node scripts/tools/generate-carousel-slides.mjs --script docs/factory/CAROUSEL-BLUEPRINTS/颱風.json
 *   node scripts/tools/generate-carousel-slides.mjs --script <path> --out public/carousel-images
 *
 * Script JSON schema:
 *   {
 *     "slug": "颱風",
 *     "category": "nature",
 *     // accent2 已 deprecated（v0.4）— 全 accent 統一用 #00d4aa 識別色
 *     "url": "taiwan.md/nature/颱風",
 *     "heroImage": "public/article-images/nature/morakot-modis-satellite-2009.jpg",
 *     "slides": [
 *       { "type": "cover",  "kicker": "氣候與災害", "title": "能預測風雨，\n預測不了命運", "subtitle": "台灣與颱風的四百年", "hero": true },
 *       { "type": "stat",   "value": "172→57", "unit": "公里", "label": "25 年來，颱風 24 小時路徑預報誤差壓掉三分之二" },
 *       { "type": "chart-stat", "title": "一週的代謝", "stats": [{ "value": "310", "label": "次 commit" }, { "value": "28", "label": "個 PR" }] },
 *       { "type": "chart-bars", "title": "誰在讀台灣的故事？", "bars": [{ "label": "西方 AI", "value": 83, "display": "83%" }, { "label": "對岸", "value": 16, "display": "16%", "note": "成功回應率較低" }], "source_note": "Cloudflare 7d" },
 *       // v0.6 圖表母片（← graph.md tw-* port，spec 見 SPORE-IG-PIPELINE §3.9-3.10）：
 *       { "type": "versus", "title": "台灣 vs 香港", "left": "台灣國宅", "right": "香港居屋", "rows": [{ "l": "住滿即可全價轉售", "r": "轉售須補地價" }] },
 *       { "type": "chart-timeline", "title": "政策軸", "nodes": [{ "year": "1975", "label": "國宅條例上路", "desc": "設買家資格閉環" }] },
 *       { "type": "chart-waffle", "title": "誰拿到", "cells": [{ "label": "軍方", "pct": 48 }, { "label": "民眾", "pct": 37 }], "source_note": "配售結構" },
 *       { "type": "chart-line", "title": "房價所得比", "x": ["2014","2024"], "series": [{ "name": "全國", "points": [8.41, 10.76] }], "source_note": "政大" },
 *       { "type": "chart-heatmap", "title": "房價×房貸", "corner": "地區", "cols": ["房價所得比","房貸負擔率%"], "rows": [{ "label": "台北", "values": [16.6, 64] }] },
 *       { "type": "point",  "kw": "飛進颱風眼", "body": "追風計畫的飛機真的衝進颱風中心，投下探空儀。" },
 *       { "type": "quote",  "text": "再精準的預報，都接不住那一秒。", "by": "" },
 *       { "type": "source", "sources": ["中央社","國家太空中心","原視"], "cta": "收藏這篇・分享給需要的人・追蹤 Taiwan.md" }
 *     ]
 *   }
 */

import { chromium } from 'playwright';
import { mkdirSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { platform } from 'node:os';
import { brandAssets } from './lib/card-brand.mjs';
import { photoSize, photoUri, wallUri } from './lib/card-photo.mjs';
import { soft } from './lib/card-text.mjs';
import { buildTemplateHtml, HERO_H } from './lib/carousel-template.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '..', '..');

// ── args ─────────────────────────────────────────────────────────────────────
function getArg(name, def = undefined) {
  const i = process.argv.indexOf(name);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
const scriptPath = getArg('--script');
const outRoot = getArg('--out', join(repoRoot, 'public', 'carousel-images'));
if (!scriptPath) {
  console.error('❌ 需要 --script <path-to-slide-script.json>');
  process.exit(1);
}

const VIEWPORT = { width: 1080, height: 1350 };

// ── load slide script + assets ───────────────────────────────────────────────
const script = JSON.parse(readFileSync(resolve(repoRoot, scriptPath), 'utf-8'));
// v0.4: 拿掉 accent2，全 deck 統一用 BRAND.accent 識別色（哲宇 directive）

/** 橫圖自動找重點；直圖多半是人像，自動會選到領口，所以預設取偏上的位置。 */
async function slidePhoto(path, w, h, focus) {
  const file = resolve(repoRoot, path);
  const size = await photoSize(file);
  return photoUri(file, w, h, focus || (size.w < size.h ? '50,30' : ''));
}
/** figure 的版位：橫圖滿版；直圖（多半是人像）整張放在左邊、圖說放旁邊，不把臉裁掉。 */
async function figureBox(path) {
  const { w, h } = await photoSize(resolve(repoRoot, path));
  const r = w / h;
  if (r < 0.95)
    return { w: Math.round(620 * Math.max(r, 0.6)), h: 620, side: true };
  return { w: 1080, h: r >= 1.3 ? 640 : 700, side: false };
}

/** 印在圖上的網址一律英文：從 config/article-aliases.json 找，JSON 裡寫中文也會換掉。 */
function shareUrl(url) {
  if (!url || !/[^\x00-\x7f]/.test(decodeURI(url))) return url || '';
  const slug = decodeURI(url).replace(/\/$/, '').split('/').pop();
  const aliases = JSON.parse(
    readFileSync(join(repoRoot, 'config/article-aliases.json'), 'utf-8'),
  );
  const hit = Object.keys(aliases).find(
    (k) => aliases[k].split('/').pop() === slug,
  );
  if (!hit)
    console.warn(
      `⚠ 「${slug}」還沒有英文網址，圖上會印中文：先跑 spore-url.py`,
    );
  return hit ? `taiwan.md/${hit}` : url;
}

// ── 文字前處理（斷詞在 Node 做，頁面只管排）────────────────────────────────
const plainLen = (x) => [...x.replace(/<[^>]+>/g, '')].length;
/** 標題的每一行各自成塊；JSON 沒斷行又太長的，才讓它在詞界自己換行。 */
const titleHtml = (t) =>
  String(t || '')
    .split('\n')
    .map((l) =>
      plainLen(l) > 14
        ? `<span class="long">${soft(l)}</span>`
        : `<span>${l}</span>`,
    )
    .join('');

const SOFT = new Set(
  'body caption subtitle label note desc caveat cta l r source_note by'.split(
    ' ',
  ),
);
/** 走訪整張 slide，把內文欄位插上可斷點。 */
function softenDeep(v, key) {
  if (Array.isArray(v)) return v.map((x) => softenDeep(x, key));
  if (v && typeof v === 'object')
    return Object.fromEntries(
      Object.entries(v).map(([k, x]) => [k, softenDeep(x, k)]),
    );
  return typeof v === 'string' && (SOFT.has(key) || key === 'items')
    ? soft(v)
    : v;
}

function prepare(slide) {
  const main = {
    section: 'kw',
    point: 'kw',
    figure: 'pull',
    stat: 'value',
    quote: 'text',
  };
  const title = slide[main[slide.type] || 'title'];
  const out = { ...softenDeep(slide), titleHtml: titleHtml(title) };
  // 標題講到其中一條的數字，就只亮那一條，其餘退一階
  if (slide.type === 'chart-bars') {
    const t = String(title || '').replace(/<[^>]+>|\s/g, '');
    const hit = slide.bars.map((b) => {
      const d = String(b.display ?? b.value ?? '').replace(/\s/g, '');
      return d.length > 1 && t.includes(d);
    });
    if (hit.some(Boolean))
      out.bars = out.bars.map((b, i) => ({ ...b, off: !hit[i] }));
  }
  return out;
}

// ── main ─────────────────────────────────────────────────────────────────────
async function main() {
  const template = buildTemplateHtml({
    brand: brandAssets(),
    heroUri: script.heroImage
      ? await slidePhoto(script.heroImage, 1080, HERO_H, script.heroFocus)
      : '',
    wallUri: await wallUri(360),
  });
  const slides = script.slides || [];
  if (!slides.length) {
    console.error('❌ slides 為空');
    process.exit(1);
  }
  const outDir = join(outRoot, script.slug);
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  await page.setContent(template, { waitUntil: 'domcontentloaded' });
  // 字型沒載到就停，不用替代字型出圖（跟 generate-spore-image.mjs 一致）
  const fontsOk = await page
    .evaluate(() => window.__waitFontReady())
    .catch(() => false);
  if (!fontsOk) {
    await browser.close();
    console.error(
      '❌ Noto Serif TC／Noto Sans TC 沒載到，不出圖。檢查網路後重跑',
    );
    process.exit(1);
  }

  const total = slides.length;
  let n = 0;
  let failed = 0;
  for (const slide of slides) {
    n++;
    // pre-load per-slide image (figure / section with image) as base64 to avoid network in headless
    let imageUri = '';
    let imageH = 0;
    let imageSide = false;
    if (slide.image) {
      try {
        const box =
          slide.type === 'figure'
            ? await figureBox(slide.image)
            : { w: 904, h: 509, side: false };
        imageH = box.h;
        imageSide = box.side;
        imageUri = await slidePhoto(slide.image, box.w, box.h, slide.focus);
      } catch (e) {
        console.warn(`  ⚠ slide ${n} image not found: ${slide.image}`);
        failed++;
      }
    }
    const payload = {
      ...prepare(slide),
      imageUri,
      imageH,
      imageSide,
      index: n,
      total,
      url: shareUrl(slide.url || script.url),
    };
    await page.evaluate((d) => window.__renderSlide(d), payload);
    const fit = await page.evaluate((t) => window.__fit(t), slide.type);
    if (fit.over) {
      failed++;
      console.error(`  ❌ slide ${n} 字太多，縮到下限還是溢出：砍字或拆頁`);
    }
    if (!fit.over && fit.k < 1)
      console.warn(
        `  ⚠ slide ${n} 字偏多，內文縮到 ${fit.k} 倍：建議砍字或拆頁`,
      );
    await page.evaluate(() => window.__doubleRaf());
    const file = join(outDir, `slide-${String(n).padStart(2, '0')}.png`);
    await page.screenshot({
      path: file,
      clip: { x: 0, y: 0, width: VIEWPORT.width, height: VIEWPORT.height },
      animations: 'disabled',
    });
    console.log(
      `  ✓ ${slide.type.padEnd(7)} ×${fit.k} → ${file.replace(repoRoot + '/', '')}`,
    );
  }
  if (failed) process.exitCode = 1;
  await ctx.close();
  await browser.close();
  console.log(`\n✨ ${total} slides → ${outDir.replace(repoRoot + '/', '')}/`);

  // v0.4: auto-open output folder (per哲宇 directive 2026-06-03)
  // macOS: open / Linux: xdg-open / Windows: explorer
  // skip if --no-open or env CAROUSEL_NO_OPEN=1
  const noOpen =
    process.argv.includes('--no-open') || process.env.CAROUSEL_NO_OPEN === '1';
  if (!noOpen) {
    const cmd =
      platform() === 'darwin'
        ? 'open'
        : platform() === 'win32'
          ? 'explorer'
          : 'xdg-open';
    try {
      spawn(cmd, [outDir], { detached: true, stdio: 'ignore' }).unref();
      console.log(`📂 opened: ${outDir.replace(repoRoot + '/', '')}/`);
    } catch (e) {
      console.warn(`⚠ failed to auto-open folder: ${e.message}`);
    }
  }
}

main().catch((e) => {
  console.error('❌', e);
  process.exit(1);
});
