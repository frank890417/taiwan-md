#!/usr/bin/env node
/**
 * timeline-home-covers.mjs — 首頁「時間台灣」八回的中尺寸封面（2026-12-10）
 *
 * 首頁那一區每一回放一張 3:2 的大圖。主幹文章的封面原圖 350–600 KB，八張直接上首頁
 * 太重；article-thumbs.mjs 的 160px 方形縮圖放大又會糊。所以只替這八張另裁一份
 * 600×400（約 30–80 KB；卡片桌機約 300px 寬，兩倍螢幕剛好），輸出到
 *   public/article-images/_cards/<原路徑去掉副檔名>.webp
 *
 * 選圖規則跟讀取端 src/components/home/TimelineContents.astro 一樣：
 * 每一回的 anchors 依序找第一篇「有本機點陣封面」的文章（中文原文的 frontmatter image）。
 * 裁切預設 sharp 的 attention；古地圖、版畫這類容易裁歪的，在 POSITION 指定位置。
 * 已經存在而且比原圖新的就跳過，--force 全部重做。
 *
 * 用法：node scripts/tools/timeline-home-covers.mjs [--force]
 * 跑完要把新圖逐檔 git add（_cards 跟 _thumbs 一樣進版控）。
 */
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const matter = require('gray-matter');

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const FORCE = process.argv.includes('--force');
const W = 600;
const H = 400;
const RASTER = /\.(webp|jpe?g|png|avif|gif)$/i;

// 逐張看過 attention 的結果後，裁歪的在這裡指定（key 是 era id）
const POSITION = {};

const eras = JSON.parse(
  readFileSync(path.join(ROOT, 'src/data/timeline-eras.json'), 'utf8'),
).eras;

function coverOf(ref) {
  const slash = ref.indexOf('/');
  const file = path.join(
    ROOT,
    'knowledge',
    ref.slice(0, slash),
    `${ref.slice(slash + 1)}.md`,
  );
  if (!existsSync(file)) return null;
  const image = String(matter(readFileSync(file, 'utf8')).data.image || '');
  if (!image.startsWith('/article-images/') || !RASTER.test(image)) return null;
  return existsSync(path.join(ROOT, 'public', image)) ? image : null;
}

for (const era of eras) {
  const image = (era.anchors || []).map(coverOf).find(Boolean);
  if (!image) {
    console.log(`– ${era.id}: 主幹文章都沒有本機封面，讀取端會用花磚`);
    continue;
  }
  const src = path.join(ROOT, 'public', image);
  const rel = image
    .replace(/^\/article-images\//, '_cards/')
    .replace(RASTER, '.webp');
  const out = path.join(ROOT, 'public/article-images', rel);
  if (
    !FORCE &&
    existsSync(out) &&
    statSync(out).mtimeMs > statSync(src).mtimeMs
  ) {
    console.log(`= ${era.id}: ${rel}（已是最新）`);
    continue;
  }
  mkdirSync(path.dirname(out), { recursive: true });
  const info = await sharp(src)
    .resize(W, H, {
      fit: 'cover',
      position: POSITION[era.id] ?? sharp.strategy.attention,
    })
    .webp({ quality: 62 })
    .toFile(out);
  console.log(`✓ ${era.id}: ${rel}（${Math.round(info.size / 1024)} KB）`);
}
