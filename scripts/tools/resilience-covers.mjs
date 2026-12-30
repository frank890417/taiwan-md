#!/usr/bin/env node
/**
 * resilience-covers.mjs — 國防韌性專題總頁（/resilience/）十五張文章卡的封面小圖。
 *
 * 由來：總頁一次排十五張文章封面，原圖合計約 4 MB（單張 75–530 KB），
 * 手機上太重。這支照 src/data/resilience/hub.ts 的篇目，讀每篇
 * knowledge/{分類}/{檔名}.md 的 frontmatter `image`，用 sharp 的 attention
 * 裁成 16:10、寬 640 的 webp，輸出到
 *   public/resilience/covers/<原檔名去掉副檔名>.webp
 * 已經存在而且比原圖新的就跳過，所以可以重跑；文章換了封面就重跑一次。
 *
 * 讀取端（src/templates/resilience.template.astro）在 build 時檢查小圖在不在，
 * 不在就退回原圖，不會出現破圖。
 *
 * 用法：node scripts/tools/resilience-covers.mjs [--force]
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
const force = process.argv.includes('--force');
const OUT = path.join(ROOT, 'public/resilience/covers');

// 篇目的 SSOT 在 hub.ts；這裡只抽出 file: '…' 欄位，不另抄一份清單。
const hub = readFileSync(path.join(ROOT, 'src/data/resilience/hub.ts'), 'utf8');
const files = [...hub.matchAll(/file:\s*'([^']+)'/g)].map((m) => m[1]);

mkdirSync(OUT, { recursive: true });
let made = 0;
let skipped = 0;
for (const file of files) {
  const md = path.join(ROOT, 'knowledge', `${file}.md`);
  if (!existsSync(md)) {
    console.log(`– 沒有原稿，跳過：${file}`);
    continue;
  }
  const image = matter(readFileSync(md, 'utf8')).data.image;
  if (typeof image !== 'string' || !image.startsWith('/article-images/')) {
    console.log(`– 沒有本機封面，跳過：${file}`);
    continue;
  }
  const src = path.join(ROOT, 'public', image);
  if (!existsSync(src) || /\.svg$/i.test(src)) continue;
  const out = path.join(
    OUT,
    `${path.basename(image).replace(/\.\w+$/, '')}.webp`,
  );
  if (
    !force &&
    existsSync(out) &&
    statSync(out).mtimeMs >= statSync(src).mtimeMs
  ) {
    skipped++;
    continue;
  }
  await sharp(src)
    .resize(640, 400, { fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 72 })
    .toFile(out);
  made++;
  console.log(`✓ ${path.relative(ROOT, out)}  (${statSync(out).size} bytes)`);
}
console.log(`完成：新產 ${made} 張，已是最新 ${skipped} 張。`);
