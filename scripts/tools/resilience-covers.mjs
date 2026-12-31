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
 * 另外產生活七問的配圖（見檔尾）。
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
// 生活七問的配圖：src/data/resilience/questions.ts 每題 photo.image，
// 裁成 16:10 兩種寬度（選單卡 480、答題區 960），輸出到
//   public/resilience/questions/<原檔名去掉副檔名>-<寬>.webp
// 出處與授權寫在 questions.ts 同一個 photo 物件，頁面照那裡標。
const QOUT = path.join(ROOT, 'public/resilience/questions');
const qsrc = readFileSync(
  path.join(ROOT, 'src/data/resilience/questions.ts'),
  'utf8',
);
// focusY（可省）：照片主體所在高度，0＝頂、1＝底；沒寫就讓 sharp 自己找重點。
const photos = [
  ...qsrc.matchAll(
    /photo:\s*{\s*image:\s*'(\/article-images\/[^']+)',(?:\s*\/\/[^\n]*)*(?:\s*focusY:\s*([\d.]+),)?/g,
  ),
].map((m) => ({ image: m[1], focusY: m[2] ? Number(m[2]) : null }));
mkdirSync(QOUT, { recursive: true });
for (const { image, focusY } of photos) {
  const src = path.join(ROOT, 'public', image);
  if (!existsSync(src)) {
    console.log(`– 七問配圖不在站內，跳過：${image}`);
    continue;
  }
  for (const w of [480, 960]) {
    const out = path.join(
      QOUT,
      `${path.basename(image).replace(/\.\w+$/, '')}-${w}.webp`,
    );
    if (
      !force &&
      existsSync(out) &&
      statSync(out).mtimeMs >= statSync(src).mtimeMs
    ) {
      skipped++;
      continue;
    }
    let img = sharp(src);
    if (focusY !== null) {
      // 先照 16:10 從原圖切出一塊（以 focusY 為中心），再縮
      const { width: W, height: H } = await sharp(src).metadata();
      const cw = Math.min(W, Math.round((H * 16) / 10));
      const ch = Math.round((cw * 10) / 16);
      const top = Math.max(
        0,
        Math.min(H - ch, Math.round(H * focusY - ch / 2)),
      );
      img = img.extract({
        left: Math.round((W - cw) / 2),
        top,
        width: cw,
        height: ch,
      });
    }
    await img
      .resize(w, Math.round((w * 10) / 16), {
        fit: 'cover',
        position: sharp.strategy.attention,
      })
      .webp({ quality: w > 480 ? 70 : 72 })
      .toFile(out);
    made++;
    console.log(`✓ ${path.relative(ROOT, out)}  (${statSync(out).size} bytes)`);
  }
}

console.log(`完成：新產 ${made} 張，已是最新 ${skipped} 張。`);
