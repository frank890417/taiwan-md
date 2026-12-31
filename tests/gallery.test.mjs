/**
 * 圖庫頁：合理使用的圖與授權欄位不完整的圖不能混進來。
 *   node --test tests/gallery.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import {
  classifyLicense,
  dedupeByImage,
  loadGallery,
  selectGallery,
  summarizeGallery,
} from '../src/utils/gallery-core.mjs';

const matter = createRequire(import.meta.url)('gray-matter');
const base = {
  key: 'Food/甲.md',
  category: 'food',
  slug: '甲',
  title: '甲',
  image: '/article-images/food/a.webp',
  imageAlt: '',
  credit: '某人 / Wikimedia Commons',
  license: 'CC BY-SA 4.0',
  source: 'https://commons.wikimedia.org/wiki/File:A.jpg',
};
const reasonOf = (over, exists = () => true) =>
  selectGallery([{ ...base, ...over }], exists).excluded[0]?.reason;

test('授權：CC、公有領域、政府開放資料收，並連到正確的授權條款', () => {
  const url = (s) => classifyLicense(s).url;
  assert.equal(
    url('CC BY-SA 4.0'),
    'https://creativecommons.org/licenses/by-sa/4.0/',
  );
  assert.equal(
    url('CC BY 3.0 tw'),
    'https://creativecommons.org/licenses/by/3.0/tw/',
  );
  assert.equal(
    url('CC0 1.0 公有領域'),
    'https://creativecommons.org/publicdomain/zero/1.0/',
  );
  for (const [s, kind] of [
    ['Public domain（NASA）', 'pd'],
    ['公有領域 (Public domain)', 'pd'],
    ['OGDL-Taiwan-1.0', 'gov'],
    ['政府網站資料開放宣告（GWOIA）', 'gov'],
  ])
    assert.equal(classifyLicense(s).kind, kind, s);
});

test('授權：合理使用、限制型、寫不清楚的都不收', () => {
  for (const [s, reason] of [
    ['Fair use editorial commentary', 'fair-use'],
    ['Fair use（editorial commentary）', 'fair-use'],
    ['CC BY-SA 4.0 / fair-use', 'fair-use'],
    ['合理使用', 'fair-use'],
    ['政府史料典藏（editorial commentary use）', 'fair-use'],
    ['© 天下雜誌（使用授權確認中）', 'fair-use'],
    ['CC BY-NC 4.0', 'restricted'],
    ['CC BY-ND 4.0', 'restricted'],
    ['CC BY-SA', 'unclear'],
    ['Attribution', 'unclear'],
    ['see file page', 'unclear'],
    ['Public domain（只限美國）', 'unclear'],
    ['依原來源頁授權與政府資料開放宣告', 'unclear'],
    ['隨便寫', 'unclear'],
    ['', 'missing-fields'],
    [undefined, 'missing-fields'],
  ])
    assert.equal(classifyLicense(s).reason, reason, String(s));
});

test('作者、授權、出處缺一不收；圖檔要在站內', () => {
  assert.equal(reasonOf({}), undefined);
  for (const k of ['credit', 'license', 'source'])
    assert.equal(reasonOf({ [k]: '' }), 'missing-fields', k);
  assert.equal(reasonOf({ source: 'javascript:alert(1)' }), 'missing-fields');
  assert.equal(reasonOf({ image: '' }), 'no-image');
  assert.equal(
    reasonOf({}, () => false),
    'file-missing',
  );
  assert.equal(reasonOf({ image: 'https://x.tw/a.jpg' }), 'file-missing');
});

test('合理使用寫在作者欄、或同一張圖在別篇標合理使用，也擋得住', () => {
  assert.equal(
    reasonOf({ credit: '某頻道；Fair use editorial commentary' }),
    'fair-use',
  );
  const r = selectGallery(
    [base, { ...base, key: 'Food/乙.md', license: 'Fair use' }],
    () => true,
  );
  assert.equal(r.items.length, 0);
  assert.deepEqual(r.excluded.map((e) => e.reason).sort(), [
    'conflict',
    'fair-use',
  ]);
});

test('同一張圖只列一次', () => {
  assert.equal(dedupeByImage([base, { ...base, slug: '乙' }]).length, 1);
});

const real = loadGallery();

test('現有文章：標了合理使用的圖一張都沒有混進來', () => {
  // 這裡自己重讀 frontmatter，不靠被測的載入程式
  const bad = new Set();
  for (const dir of readdirSync('knowledge').filter((d) => /^[A-Z]/.test(d)))
    for (const f of readdirSync(`knowledge/${dir}`)) {
      if (!f.endsWith('.md')) continue;
      const { data } = matter(readFileSync(`knowledge/${dir}/${f}`, 'utf8'));
      if (
        data.image &&
        /fair.?use|合理使用|editorial/i.test(
          `${data.imageLicense} ${data.imageCredit}`,
        )
      )
        bad.add(data.image);
    }
  assert.ok(bad.size > 0, '樣本裡應該有合理使用的圖，不然這條測不到東西');
  assert.deepEqual(
    real.items.filter((i) => bad.has(i.image)).map((i) => i.key),
    [],
  );
});

test('現有文章：收進來的每張都有作者、授權、出處與圖檔，13 個主題都有圖', () => {
  assert.equal(new Set(real.items.map((i) => i.category)).size, 13);
  for (const i of real.items) {
    assert.ok(i.credit && i.license && i.source, i.key);
    assert.ok(i.licenseLabel || i.kind !== 'cc', i.key);
    assert.ok(existsSync(`public${i.image}`), i.key);
  }
  console.log(summarizeGallery(real));
});
