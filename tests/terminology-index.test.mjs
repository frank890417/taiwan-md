/**
 * terminology-index.test.mjs — 用語庫總覽頁的主題分類與「最新入庫」規則
 *（跑：node --experimental-strip-types --test tests/terminology-index.test.mjs）
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { parse } from 'yaml';

import {
  TERM_TOPICS,
  recentBatches,
  termAdded,
  termEra,
  termTopic,
} from '../src/utils/terminology-index.ts';
import { ROOT_LANGS, TERM_ROOTS } from '../src/data/terminology-roots.ts';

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

test('分開的時期：看 fork_point 第一個年份，沒寫年份的不猜', () => {
  assert.equal(termEra('~1895前'), 'pre1945');
  assert.equal(termEra('~1945s（台灣）/ ~1980s（中國）'), 'from1945');
  assert.equal(termEra('~1995s'), 'from1980');
  assert.equal(termEra('2026-10（AI 短劇梗起飛）'), 'from2000');
  assert.equal(termEra('—（同源詞，無實質分歧）'), '');
  assert.equal(termEra(), '');
});

test('從哪裡來：每一條都對得回詞條的詞源文字，而且有附來源', () => {
  const says = {
    map: /原住民語|南島/,
    nan: /台語|閩南語/,
    hak: /客語/,
    nl: /荷蘭語/,
    ms: /馬來語/,
    ja: /日語|日文|日本|日源/,
    en: /[A-Za-z]{4,}/,
    yue: /粵語|廣東話/,
    es: /西班牙/,
  };
  for (const lang of ROOT_LANGS)
    for (const [file, word] of TERM_ROOTS[lang]) {
      const d = parse(
        readFileSync(
          new URL(`../data/terminology/${file}.yaml`, import.meta.url),
          'utf-8',
        ),
      );
      const text = Object.values(d.etymology ?? {}).join('\n');
      assert.match(text, says[lang], `${file}：詞源沒提到 ${lang}`);
      assert.ok(
        (text + d.display.taiwan).includes(word),
        `${file}：詞源沒有「${word}」`,
      );
      assert.ok(d.sources?.filter(Boolean).length, `${file}：沒有來源`);
    }
});
