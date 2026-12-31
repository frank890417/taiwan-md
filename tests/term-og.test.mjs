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
  termOgOverviewStrings,
  termOgStrings,
  visualLen,
} from '../scripts/core/generate-term-og.mjs';
import { termOgKey } from '../src/utils/term-og.mjs';
import { termWording } from '../src/utils/terminology-wording.ts';

const server = {
  taiwan: '伺服器',
  china: '服務器',
  bucket: 'evidenced',
};
test('中英總覽各有標題、收錄數與獨立圖檔版本', () => {
  const zh = termOgOverviewStrings('zh-TW', 2339);
  const en = termOgOverviewStrings('en', 2339);
  assert.deepEqual(zh.titles, ['用語保存計畫']);
  assert.equal(en.titles.join(' '), 'Terminology Preservation');
  assert.equal(zh.count, '2,339');
  assert.equal(en.count, '2,339');
  assert.equal(termOgKey('zh-TW'), '_overview');
  assert.equal(termOgKey('en'), 'en--_overview');
  assert.notEqual(fingerprint(zh), '38c5b7962454a5e4');
  assert.notEqual(fingerprint(en), '61fbd261d4cefe7a');
  assert.notEqual(fingerprint(zh), fingerprint(en));
  assert.notEqual(
    fingerprint(zh),
    fingerprint(termOgOverviewStrings('zh-TW', 2340)),
  );
  for (const card of [zh, en]) {
    assert.doesNotMatch(JSON.stringify(card), /兩岸/);
    const { props } = layout(card, {});
    assert.equal(props.style.width, 1200);
    assert.equal(props.style.height, 630);
  }
});

test('改總覽圖時，單篇的字串、對照標籤與快取指紋維持原樣', () => {
  const zh = termOgStrings(server, 'zh-TW');
  const en = termOgStrings(server, 'en');
  assert.deepEqual(
    [zh.china, zh.taiwan, zh.labelA, zh.labelB],
    ['服務器', '伺服器', '中國用語', '台灣用語'],
  );
  assert.deepEqual(
    [en.china, en.taiwan, en.labelA, en.labelB],
    ['服務器', '伺服器', 'China usage', 'Taiwan usage'],
  );
  assert.equal(fingerprint(zh), '9a078b21d22728b4');
  assert.equal(fingerprint(en), 'a3a3b32a8ec071fa');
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
