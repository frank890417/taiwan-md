/**
 * terminology-index.test.mjs — 用語庫總覽頁的主題分類與「最新入庫」規則
 *（跑：node --experimental-strip-types --test tests/terminology-index.test.mjs）
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  TERM_TOPICS,
  recentBatches,
  termAdded,
  termTopic,
} from '../src/utils/terminology-index.ts';

test('主題：子分類優先，沒填看 category，都不認得算生活', () => {
  assert.equal(termTopic('daily', '醫療'), 'society');
  assert.equal(termTopic('medical', '醫療'), 'society');
  assert.equal(termTopic('technology', ''), 'technology');
  assert.equal(termTopic('names', '地名'), 'geography');
  assert.equal(termTopic('沒見過', '也沒見過'), 'lifestyle');
  assert.ok(TERM_TOPICS.includes(termTopic()));
});

test('入庫日：沒填、格式不對、未來的日期都不顯示', () => {
  assert.equal(termAdded('2026-12-24', '2026-12-26'), '2026-12-24');
  assert.equal(termAdded(new Date('2026-12-24'), '2026-12-26'), '2026-12-24');
  assert.equal(termAdded('2027-01-01', '2026-12-26'), '');
  assert.equal(termAdded('2026-13-40', '2026-12-26'), '');
  assert.equal(termAdded('上週', '2026-12-26'), '');
  assert.equal(termAdded(undefined, '2026-12-26'), '');
});

test('最新入庫：一天一批，大量匯入只佔一格，沒日期的不列', () => {
  const bulk = Array.from({ length: 500 }, (_, i) => ({
    id: `b${i}`,
    added: '2026-03-30',
  }));
  const got = recentBatches(
    [
      ...bulk,
      { id: 'none', added: '' },
      { id: 'old', added: '2026-01-01' },
      { id: 'new', added: '2026-12-24' },
    ],
    2,
    4,
  );
  assert.deepEqual(
    got.map((b) => [b.date, b.total, b.items.length]),
    [
      ['2026-12-24', 1, 1],
      ['2026-03-30', 500, 4],
    ],
  );
  assert.deepEqual(recentBatches([]), []);
});
