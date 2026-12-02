/**
 * shared-foundations.test.mjs — 2026-12-02 收斂出來的共用地基
 *（跑：node --experimental-strip-types --test tests/shared-foundations.test.mjs）
 *
 *   src/config/categories.mjs        分類 slug ↔ 資料夾（原本全庫約 48 份）
 *   src/utils/article-url.mjs        文章網址寫法（原本約 22 份）
 *   src/utils/terminology-load.mjs   詞庫收錄規則（原本 7 份，詞條頁與用語小卡已接上）
 *   src/utils/article-summary-core   resolveCuration：譯文查證狀態繼承（卡片索引與小卡共用）
 * 設計：reports/design-embed-modules-2026-12-02.md §九
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { readdir } from 'node:fs/promises';

import {
  CATEGORY_FOLDERS,
  CONTENT_CATEGORY_FOLDERS,
  FOLDER_TO_CATEGORY,
} from '../src/config/categories.mjs';
import { articleHref, articleKey } from '../src/utils/article-url.mjs';
import {
  cleanChina,
  normForkKey,
  loadTerminology,
  RESERVED_TERM_IDS,
} from '../src/utils/terminology-load.mjs';
import { resolveCuration } from '../src/utils/article-summary-core.mjs';

test('categories：14 類、每一類在 knowledge/ 都有資料夾，about 不在內容分類裡', async () => {
  const folders = new Set(await readdir(resolve('knowledge')));
  assert.equal(Object.keys(CATEGORY_FOLDERS).length, 14);
  for (const [slug, folder] of Object.entries(CATEGORY_FOLDERS)) {
    assert.ok(folders.has(folder), `knowledge/${folder} 不存在`);
    assert.equal(slug, folder.toLowerCase());
    assert.equal(FOLDER_TO_CATEGORY[folder], slug);
  }
  assert.ok(!('about' in CONTENT_CATEGORY_FOLDERS));
  assert.equal(Object.keys(CONTENT_CATEGORY_FOLDERS).length, 13);
});

test('categoryFoldersInOrder：照指定順序取表，少列或多列一類就丟錯', async () => {
  const { categoryFoldersInOrder } =
    await import('../src/config/categories.mjs');
  const order = [...Object.keys(CONTENT_CATEGORY_FOLDERS)].reverse();
  const picked = categoryFoldersInOrder(order, { exclude: ['about'] });
  assert.deepEqual(Object.keys(picked), order);
  assert.equal(picked.politics, 'Politics');
  assert.throws(() => categoryFoldersInOrder(order)); // 少 about
  assert.throws(() =>
    categoryFoldersInOrder([...order, 'resources'], { exclude: ['about'] }),
  );
});

test('categories.json（Python／shell 讀的那份）與 categories.mjs 一致，含鍵的順序', async () => {
  const { readFile } = await import('node:fs/promises');
  const json = JSON.parse(
    await readFile(resolve('src/config/categories.json'), 'utf-8'),
  );
  // 比解析後的物件與鍵順序，不比位元組（prettier 會在 commit 時重排空白）
  assert.deepEqual(
    Object.entries(json.categoryFolders),
    Object.entries(CATEGORY_FOLDERS),
    'categories.json 過期：跑 node scripts/core/generate-categories-json.mjs',
  );
  assert.deepEqual(
    Object.entries(json.contentCategoryFolders),
    Object.entries(CONTENT_CATEGORY_FOLDERS),
  );
});

test('article-url：中文沒有語言前綴、slug 編碼、結尾斜線', () => {
  assert.equal(
    articleHref('en', 'people', 'lin-yu-chia'),
    '/en/people/lin-yu-chia/',
  );
  assert.equal(
    articleHref('zh-TW', 'art', '台灣國樂'),
    `/art/${encodeURIComponent('台灣國樂')}/`,
  );
  assert.equal(articleKey('zh-TW', 'art', '台灣國樂'), '/art/台灣國樂/');
  assert.equal(articleKey('ja', 'food', 'x'), '/ja/food/x/');
});

test('terminology-load：清洗與 fork_type 正規化', () => {
  assert.equal(cleanChina('創口貼 / 創可貼'), '創口貼');
  assert.equal(cleanChina('視頻（大陸）'), '視頻');
  assert.equal(cleanChina('N/A'), 'N/A');
  assert.equal(normForkKey('semantic'), 'C');
  assert.equal(normForkKey('orthographic'), 'D');
  assert.equal(normForkKey(' E '), 'E');
  assert.equal(normForkKey('Z'), '');
});

test('terminology-load：真實詞庫跑一次，收錄規則成立', async () => {
  const entries = await loadTerminology(resolve('data/terminology'));
  assert.ok(entries.length > 2000, `只收到 ${entries.length} 條`);
  const ids = new Set();
  for (const e of entries) {
    assert.ok(e.taiwan && e.chinaClean, e.id);
    assert.notEqual(e.chinaClean, e.taiwan, e.id);
    assert.ok(!RESERVED_TERM_IDS.has(e.id));
    assert.ok(!ids.has(e.id), `重複 id ${e.id}`);
    ids.add(e.id);
    assert.ok(e.file.endsWith('.yaml'));
  }
  assert.ok(ids.has('video'));
});

test('resolveCuration：自己有標用自己的；沒標繼承 zh；reason 只跟 incubating 走', () => {
  const zh = new Map([
    ['People/甲', { curation: 'incubating', curationReason: 'thin' }],
    ['People/乙', { curation: 'verified' }],
  ]);
  const look = (k) => zh.get(k);
  assert.deepEqual(
    resolveCuration({ curation: 'verified' }, 'People/甲.md', look),
    {
      curation: 'verified',
      curationReason: undefined,
    },
  );
  assert.deepEqual(resolveCuration({}, 'People/甲.md', look), {
    curation: 'incubating',
    curationReason: 'thin',
  });
  assert.deepEqual(
    resolveCuration({ curationReason: 'unverified' }, 'People/甲.md', look),
    {
      curation: 'incubating',
      curationReason: 'unverified',
    },
  );
  assert.deepEqual(
    resolveCuration({ curationReason: 'thin' }, 'People/乙.md', look),
    {
      curation: 'verified',
      curationReason: undefined,
    },
  );
  assert.deepEqual(resolveCuration({}, undefined, look), {
    curation: undefined,
    curationReason: undefined,
  });
});
