/**
 * term-og.test.mjs — 用語頁分享預覽圖產生器的純函式契約
 *（跑：node --experimental-strip-types --test tests/term-og.test.mjs）
 *
 * 守的是 2026-12-14 哲宇定案（reports/research/2026-12/term-og-image.md §十）：
 *   - 圖上不寫「兩岸」，用「台灣與中國」；用語保存計畫的頁首句型同一條規矩。
 *   - 未查證的詞條也產圖，帶「有人回報・待查證」。
 *   - 長短詞判斷看視覺寬度，英文字母不該被當成全形字算。
 *   - 指紋只看要畫的字串＋版面版本＋字型，同一輸入同一指紋。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  layout,
  fingerprint,
  taiwanForImage,
  termOgStrings,
  visualLen,
} from '../scripts/core/generate-term-og.mjs';
import { termWording } from '../src/utils/terminology-wording.ts';

const server = {
  taiwan: '伺服器',
  china: '服務器',
  hongkong: '伺服器',
  bucket: 'evidenced',
};
test('中英總覽、單篇的圖名與指紋獨立，旗幟依台灣、中國、香港排列', () => {
  const cards = ['zh-TW', 'en'].flatMap((lang) =>
    [true, false].map((overview) => termOgStrings(server, lang, overview)),
  );
  assert.equal(new Set(cards.map(fingerprint)).size, 4);
  for (const card of cards) assert.doesNotMatch(JSON.stringify(card), /兩岸/);
  // 總覽卡：旗幟清單
  for (const card of [cards[0], cards[2]])
    assert.deepEqual(
      card.rows.map(([key, , word]) => [key, word]),
      [
        ['tw', '伺服器'],
        ['cn', '服務器'],
        ['hk', '伺服器'],
      ],
    );
  assert.equal(cards[0].title, '用語保存計畫');
  assert.equal(cards[2].title, 'Terminology Preservation');
  // 詞條單頁：中國用語 → 台灣用語的對照卡
  for (const card of [cards[1], cards[3]]) {
    assert.equal(card.rows, undefined);
    assert.equal(card.taiwan, '伺服器');
    assert.equal(card.china, '服務器');
  }
  assert.deepEqual(
    [cards[1].labelA, cards[1].labelB],
    ['中國用語', '台灣用語'],
  );
  assert.deepEqual(
    [cards[3].labelA, cards[3].labelB],
    ['China usage', 'Taiwan usage'],
  );
  assert.notEqual(
    fingerprint(cards[3]),
    fingerprint(termOgStrings({ ...server, china: '其他' }, 'en')),
  );
});

test('缺香港說法就省略，長詞完整縮排，待查證提示保留', () => {
  for (const hongkong of [undefined, '', '—', '–', '-', 'N/A']) {
    const taiwan = '波士尼亞赫塞哥維納';
    const card = termOgStrings(
      { taiwan, china: '波斯尼亚黑塞哥维那', hongkong, bucket: 'unverified' },
      'en',
      true,
    );
    assert.deepEqual(
      card.rows.map((r) => r[0]),
      ['tw', 'cn'],
    );
    assert.match(card.hedge, /Unverified/);
    const tree = layout(card, {
      flags: { tw: 'tw', cn: 'cn' },
      wordmarkRatio: 3,
    });
    const title = tree.props.children.find(
      (n) => n.props.children === card.title,
    );
    assert.ok(title.props.style.fontSize > 0);
  }
});

test('未查證的詞條帶待查證小字，其他三類不帶', () => {
  const s = (bucket) =>
    termOgStrings({ china: '寫字樓', taiwan: '辦公大樓', bucket });
  assert.equal(s('unverified').hedge, '有人回報・待查證');
  for (const b of ['evidenced', 'diverging', 'same-word'])
    assert.equal(s(b).hedge, '');
  // 不認得的分類一律當未查證（寧可保守）
  assert.equal(s('???').hedge, '有人回報・待查證');
});

test('台灣說法取第一個、拿掉括號註記', () => {
  assert.equal(taiwanForImage('影片 / 影音'), '影片');
  assert.equal(
    taiwanForImage('自我價值感（心理學：deservingness）'),
    '自我價值感',
  );
  assert.equal(taiwanForImage('社畜(日源)'), '社畜');
  assert.equal(taiwanForImage('（只有註記）'), '（只有註記）');
});

test('長短詞看視覺寬度：英文字母算半格', () => {
  assert.equal(visualLen('辦公大樓'), 4);
  assert.ok(visualLen('Adidas') < 5);
});

test('指紋：同一輸入同一指紋，字一改就變', () => {
  const a = termOgStrings({
    china: '寫字樓',
    taiwan: '辦公大樓',
    bucket: 'evidenced',
  });
  const b = termOgStrings({
    china: '寫字樓',
    taiwan: '辦公大樓',
    bucket: 'evidenced',
  });
  const c = termOgStrings({
    china: '寫字樓',
    taiwan: '辦公大樓',
    bucket: 'unverified',
  });
  assert.equal(fingerprint(a), fingerprint(b));
  assert.notEqual(fingerprint(a), fingerprint(c));
});

test('頁首句型（E／F）不再寫「兩岸」', () => {
  for (const forkKey of ['E', 'F']) {
    const w = termWording({
      china: '寫字樓',
      taiwanPrimary: '辦公大樓',
      taiwanAlts: '',
      forkKey,
      evidenced: true,
    });
    for (const s of Object.values(w)) {
      if (typeof s === 'string')
        assert.ok(!s.includes('兩岸'), `${forkKey}: ${s}`);
    }
  }
});
