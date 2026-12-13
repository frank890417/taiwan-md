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
  HEADER,
  OG_LABELS,
  fingerprint,
  isLongPair,
  taiwanForImage,
  termOgStrings,
  visualLen,
} from '../scripts/core/generate-term-og.mjs';
import { termWording } from '../src/utils/terminology-wording.ts';

test('圖上的固定文字與四類標籤都不寫「兩岸」', () => {
  assert.ok(!HEADER.includes('兩岸'), HEADER);
  assert.ok(HEADER.includes('台灣與中國'));
  for (const [bucket, L] of Object.entries(OG_LABELS)) {
    for (const s of [L.a, L.b, L.hedge]) {
      assert.ok(!s.includes('兩岸'), `${bucket}: ${s}`);
    }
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
  assert.equal(isLongPair('阿迪达斯', 'Adidas'), false);
  assert.equal(isLongPair('賽博對賬', '網路上核對彼此的生活經驗'), true);
  assert.equal(isLongPair('道·瓊斯指數', '道瓊指數'), true);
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
