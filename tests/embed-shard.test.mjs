/**
 * embed-shard.test.mjs — 嵌入式小卡的分片與路徑解析契約
 *（跑：node --experimental-strip-types --test tests/embed-shard.test.mjs）
 *
 * 建置端（scripts/core/build-embed-data.mjs）寫哪一片、殼頁（/embed/card/、/embed/term/）
 * 抓哪一片，靠同一支 src/utils/embed/shard.mjs。這裡鎖住：
 *   1. 雜湊對中文 id、NFC／NFD 寫法給同一片（macOS 檔名常是 NFD）
 *   2. 使用者貼的各種網址寫法解析成同一個文章座標
 *   3. 「今天的台灣」同一天同一語言挑同一篇
 * 設計：reports/design-embed-modules-2026-12-02.md
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  fnv1a,
  termShard,
  cardShard,
  TERM_SHARDS,
  CARD_SPLIT,
} from '../src/utils/embed/shard.mjs';
import {
  parseArticleRef,
  articleHref,
  cardShardUrl,
  pickDaily,
  taipeiDay,
} from '../src/utils/embed/client.ts';

const LANGS = ['zh-TW', 'en', 'ja', 'ar'];

test('FNV-1a 已知值（防有人改演算法而兩端沒同步）', () => {
  assert.equal(fnv1a(''), 0x811c9dc5);
  assert.equal(fnv1a('a'), 0xe40c292c);
});

test('termShard：兩位數字、範圍內、NFC/NFD 同一片', () => {
  for (const id of ['video', '頭貼', '例外', 'AWSL', 'OK繃']) {
    const s = termShard(id);
    assert.match(s, /^\d\d$/);
    assert.ok(Number(s) < TERM_SHARDS);
  }
  const nfc = 'café'.normalize('NFC');
  const nfd = 'café'.normalize('NFD');
  assert.notEqual(nfc, nfd);
  assert.equal(termShard(nfc), termShard(nfd));
});

test('cardShard：沒切的分類就是分類名，切了的帶 -n 且在範圍內', () => {
  assert.equal(cardShard('art', '任何一篇'), 'art');
  for (const [cat, n] of Object.entries(CARD_SPLIT)) {
    const s = cardShard(cat, '草東沒有派對');
    const m = s.match(new RegExp(`^${cat}-(\\d+)$`));
    assert.ok(m, s);
    assert.ok(Number(m[1]) < n);
  }
});

test('parseArticleRef：路徑、編碼、完整網址、語言前綴都解析成同一個座標', () => {
  const want = { lang: 'zh-TW', cat: 'people', slug: '草東沒有派對' };
  for (const input of [
    'people/草東沒有派對',
    '/people/草東沒有派對/',
    `/people/${encodeURIComponent('草東沒有派對')}`,
    'https://taiwan.md/people/草東沒有派對/?utm_source=x#top',
    'zh-TW/People/草東沒有派對.md',
  ]) {
    assert.deepEqual(parseArticleRef(input, LANGS), want, input);
  }
  assert.deepEqual(parseArticleRef('en/people/lin-yu-chia', LANGS), {
    lang: 'en',
    cat: 'people',
    slug: 'lin-yu-chia',
  });
});

test('parseArticleRef：看不懂的輸入回 null（殼頁顯示空狀態，不白畫面）', () => {
  // 'xx/people/a'：xx 不是語言，會被當成分類，分類不存在 → null
  for (const bad of [
    '',
    'today',
    'people',
    'nope/xxx',
    'https://taiwan.md/',
    'xx/people/a',
  ]) {
    assert.equal(parseArticleRef(bad, LANGS), null, bad);
  }
});

test('articleHref 與 cardShardUrl', () => {
  const ref = { lang: 'en', cat: 'people', slug: 'lin-yu-chia' };
  assert.equal(articleHref(ref), '/en/people/lin-yu-chia/');
  assert.match(cardShardUrl(ref), /^\/api\/embed\/cards\/en\/people-\d\.json$/);
  const zh = { lang: 'zh-TW', cat: 'art', slug: '台灣國樂' };
  assert.equal(articleHref(zh), `/art/${encodeURIComponent('台灣國樂')}/`);
  assert.equal(cardShardUrl(zh), '/api/embed/cards/zh-TW/art.json');
});

test('pickDaily：同一天同一語言同一篇，換天會換，空池回 null', () => {
  const pool = ['art/x', 'art/y', 'people/a', 'people/b', 'people/c'];
  const a = pickDaily(pool, 'zh-TW', '2026-12-02');
  assert.equal(a, pickDaily([...pool], 'zh-TW', '2026-12-02'));
  assert.ok(pool.includes(a));
  const days = new Set(
    Array.from({ length: 30 }, (_, i) =>
      pickDaily(pool, 'zh-TW', `2026-12-${String(i + 1).padStart(2, '0')}`),
    ),
  );
  assert.ok(days.size > 1);
  assert.equal(pickDaily([], 'en', '2026-12-02'), null);
});

test('taipeiDay：UTC 16:00 已是台北隔天', () => {
  assert.equal(taipeiDay(new Date('2026-12-01T15:59:00Z')), '2026-12-01');
  assert.equal(taipeiDay(new Date('2026-12-01T16:00:00Z')), '2026-12-02');
});
