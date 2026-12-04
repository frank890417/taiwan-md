#!/usr/bin/env node
/**
 * article-thumbs.mjs — 文章封面的小方形縮圖（2026-12-04）
 *
 * 由來：首頁「認識台灣」書頁的延伸閱讀改成每段五篇、每篇帶一張小縮圖
 * （哲宇 20:2x：「五篇好了，有可能可以有排得很漂亮的小縮圖嗎？」）。
 * 文章封面原圖平均約 200 KB，首頁一次排六十張太重，所以另外裁一份小的。
 *
 * 做法：讀 knowledge/{分類}/*.md（中文原文；各語言的翻譯共用同一張封面）的
 * frontmatter `image`，只處理本機的 /article-images/…（點陣圖；svg 跳過），
 * 用 sharp 的 attention 裁成正方形，輸出到
 *   public/article-images/_thumbs/<原路徑去掉副檔名>.webp
 * 已經存在而且比原圖新的就跳過，所以可以重跑。
 *
 * 讀取端（src/components/home/hall-data.ts）在 build 時檢查縮圖在不在，
 * 不在就退回那個分類的花磚（/brand/tile/render/cat-<slug>-256.webp），
 * 新文章還沒跑這支也不會出現破圖。
 *
 * 用法：node scripts/tools/article-thumbs.mjs [--size 160] [--force]
 */
import {
  readdirSync,
  readFileSync,
  existsSync,
  statSync,
  mkdirSync,
} from 'node:fs';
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
const args = process.argv.slice(2);
const size = Number(args[args.indexOf('--size') + 1]) || 160;
const force = args.includes('--force');

const CATEGORY_DIRS = [
  'About',
  'Art',
  'Culture',
  'Economy',
  'Food',
  'Geography',
  'History',
  'Lifestyle',
  'Music',
  'Nature',
  'People',
  'Politics',
  'Society',
  'Technology',
];
const RASTER = /\.(webp|jpe?g|png|avif|gif)$/i;

// 同一條規則也寫在 src/components/home/hall-data.ts（thumbOf），兩邊要一起改
const thumbPathOf = (image) =>
  image
    .replace(/^\/article-images\//, '/article-images/_thumbs/')
    .replace(RASTER, '.webp');

const images = new Set();
for (const dir of CATEGORY_DIRS) {
  const abs = path.join(ROOT, 'knowledge', dir);
  if (!existsSync(abs)) continue;
  for (const f of readdirSync(abs)) {
    if (!f.endsWith('.md') || f.startsWith('_')) continue;
    const { data } = matter(readFileSync(path.join(abs, f), 'utf8'));
    const img = typeof data.image === 'string' ? data.image.trim() : '';
    if (img.startsWith('/article-images/') && RASTER.test(img)) images.add(img);
  }
}

let made = 0,
  skipped = 0,
  missing = 0;
for (const img of [...images].sort()) {
  const src = path.join(ROOT, 'public', img);
  if (!existsSync(src)) {
    missing++;
    continue;
  }
  const out = path.join(ROOT, 'public', thumbPathOf(img));
  if (
    !force &&
    existsSync(out) &&
    statSync(out).mtimeMs >= statSync(src).mtimeMs
  ) {
    skipped++;
    continue;
  }
  mkdirSync(path.dirname(out), { recursive: true });
  await sharp(src)
    .resize(size, size, { fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 72 })
    .toFile(out);
  made++;
}
console.log(
  `article-thumbs: ${images.size} 張封面 → 新做 ${made}、已是最新 ${skipped}、原圖不在 ${missing}（${size}px）`,
);
