/**
 * share-url.test.mjs — 分享與複製出去的網址一定是 ASCII
 *（跑：node --experimental-strip-types --test tests/share-url.test.mjs）
 *
 * 2026-12-10 以前，文章的 X／FB／LINE 分享鈕把原始中文網址交給平台，X 的連結辨識
 * 在第一個中文字斷掉（reports/share-copy-ux-2026-12-10.md）。這裡鎖住：
 *   1. canonicalUrl 對原始中文與已編碼的寫法給同一個結果，不會雙重編碼
 *   2. 每一篇中文文章的分享網址都是 ASCII（有別名用別名，否則用編碼網址）
 *   3. 外語文章送自己語言的網址，不被換成中文別名
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { canonicalUrl, articleShareUrl } from '../src/utils/share-url.ts';
import { CATEGORY_FOLDERS } from '../src/config/categories.mjs';

const ASCII = /^[\x21-\x7E]+$/;

test('canonicalUrl：原始中文與已編碼的寫法結果相同，補結尾斜線', () => {
  const want =
    'https://taiwan.md/culture/%E5%8E%9F%E4%BD%8F%E6%B0%91%E7%A5%9E%E8%A9%B1/';
  assert.equal(canonicalUrl('/culture/原住民神話'), want);
  assert.equal(canonicalUrl('/culture/原住民神話/'), want);
  assert.equal(
    canonicalUrl('/culture/%E5%8E%9F%E4%BD%8F%E6%B0%91%E7%A5%9E%E8%A9%B1/'),
    want,
  );
  assert.equal(canonicalUrl('https://taiwan.md/culture/原住民神話'), want);
  assert.ok(!canonicalUrl('/culture/原住民神話').includes('%25'));
});

test('每一篇中文文章的分享網址都是 ASCII、在 taiwan.md 底下、有結尾斜線', () => {
  const bad = [];
  let count = 0;
  for (const [category, folder] of Object.entries(CATEGORY_FOLDERS)) {
    for (const file of readdirSync(join('knowledge', folder))) {
      if (!file.endsWith('.md') || file.startsWith('_')) continue;
      const slug = file.slice(0, -3).normalize('NFC');
      const url = articleShareUrl('zh-TW', category, slug);
      count++;
      if (
        !ASCII.test(url) ||
        !url.startsWith('https://taiwan.md/') ||
        !url.endsWith('/') ||
        url.includes('%25')
      ) {
        bad.push(`${folder}/${slug} → ${url}`);
      }
    }
  }
  assert.ok(count > 1000, `只掃到 ${count} 篇，路徑可能錯了`);
  assert.deepEqual(bad, []);
});

test('中文文章有別名就送別名，外語文章送自己語言的網址', () => {
  assert.equal(
    articleShareUrl('zh-TW', 'culture', '原住民神話'),
    'https://taiwan.md/culture/taiwan-indigenous-mythology/',
  );
  assert.equal(
    articleShareUrl('ja', 'culture', 'taiwan-indigenous-mythology'),
    'https://taiwan.md/ja/culture/taiwan-indigenous-mythology/',
  );
});
