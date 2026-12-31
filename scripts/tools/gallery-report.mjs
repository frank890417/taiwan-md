#!/usr/bin/env node
/**
 * gallery-report.mjs — 圖庫頁收了幾張、排除幾張、為什麼。
 *
 *   node scripts/tools/gallery-report.mjs          # 統計
 *   node scripts/tools/gallery-report.mjs --list   # 加列每一篇有圖卻被排除的文章
 *
 * 規則住 src/utils/gallery-core.mjs。想讓一張圖進圖庫，就去把那篇文章的
 * imageCredit／imageLicense／imageSource 寫完整。
 */
import {
  EXCLUDE_REASONS,
  loadGallery,
  summarizeGallery,
} from '../../src/utils/gallery-core.mjs';

const result = loadGallery();
console.log(summarizeGallery(result));
if (process.argv.includes('--list'))
  for (const reason of Object.keys(EXCLUDE_REASONS)) {
    if (reason === 'no-image') continue;
    const hit = result.excluded.filter((e) => e.reason === reason);
    if (!hit.length) continue;
    console.log(`\n${EXCLUDE_REASONS[reason]}（${hit.length}）`);
    for (const e of hit)
      console.log(
        `  ${e.key}｜授權：${e.license || '空'}｜作者：${e.credit || '空'}｜出處：${e.source || '空'}`,
      );
  }
