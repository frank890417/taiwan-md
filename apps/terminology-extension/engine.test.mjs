import test from 'node:test';
import assert from 'node:assert/strict';
import { dictionary } from './dictionary.mjs';
import createMatcher from './engine.js';
const { rules } = await dictionary();
const match = createMatcher(rules);
const convert = (text) =>
  match(text)
    .reverse()
    .reduce(
      (s, h) =>
        h.replace ? s.slice(0, h.start) + h.rule.to + s.slice(h.end) : s,
      text,
    );
test('同譯名的不同詞條仍可替換，重做不變', () => {
  const t = convert('🧬服務器軟件與數據庫');
  assert.equal(t, '🧬伺服器軟體與資料庫');
  assert.equal(convert(t), t);
});
test('例外只保護當下的詞', () => {
  assert.deepEqual(
    match('博客來、演算法、質量守恆、電視頻道、提交審議、高清愿、卷積雲'),
    [],
  );
  assert.equal(
    convert('電視頻道提供視頻，電視頻譜。'),
    '電視頻道提供影片，電視頻譜。',
  );
  assert.deepEqual(
    match('質量單位及產品質量').map((h) => h.start),
    [7],
  );
});
test('B 級、禁換、多解及地名只提示', () => {
  const text = '質量、算法、博客、程序員、地鐵站、香港譯軟件';
  assert.equal(match(text).length, 6);
  assert.equal(convert(text), text);
  assert.deepEqual(match('挺胸 力挺 值得肯定 網路流量'), []);
});
test('長詞優先，特殊字元按原文比對', () => {
  const find = createMatcher(
    ['a', 'a.b'].map((from) => ({ from, exceptions: [] })),
  );
  assert.deepEqual(
    find('a.b axb').map((h) => h.rule.from),
    ['a.b', 'a'],
  );
  assert.deepEqual(createMatcher([])(''), []);
});
test('每條規則都能命中並有詞條與說明', () => {
  for (const rule of rules) {
    assert.ok(rule.id && rule.note);
    assert.equal(match(rule.from)[0]?.rule, rule);
  }
});

test('相鄰標籤的語境仍能保護譯名和專名', () => {
  assert.equal(match('軟件', '香港譯')[0].replace, false);
  assert.equal(match('視頻', '抖音短')[0].replace, false);
  assert.deepEqual(match('視頻', '電', '道'), []);
  assert.deepEqual(match('博客', '', '來'), []);
  assert.equal(match('軟件', '香港譯', '')[0].rule.id, 'software');
});

test('跨詞湊出來的字不標，正常用法照標', () => {
  for (const text of [
    '台視頻道',
    '民視頻道',
    '公視頻道',
    '影視頻道',
    '收視頻率',
    '重視頻寬',
    '出租車位',
    '出租車輛',
    '如何操作系統設定',
    '放寬帶來',
    '寬帶涼鞋',
    '賭博主嫌',
    '陳博主任',
    '袋鼠標誌',
    '服務器材',
    '柔軟件',
    '國內存款',
    '體內存在',
    '運算法則',
    '崇高清廉',
    '點贊成',
    '前提交代',
    '移動端點',
    '身體質量指數',
    '調諧質量阻尼器',
    '預算法第52條',
  ])
    assert.deepEqual(match(text), [], text);
  for (const [text, word] of [
    ['觀看短視頻平台', '視頻'],
    ['搭出租車回家', '出租車'],
    ['操作系統更新', '操作系統'],
    ['寬帶上網', '寬帶'],
    ['知名博主推薦', '博主'],
    ['無線鼠標', '鼠標'],
    ['新服務器上線', '服務器'],
    ['該軟件', '軟件'],
    ['手機內存不足', '內存'],
    ['公交車站', '公交車'],
    ['點贊數', '點贊'],
    ['移動端應用', '移動端'],
  ])
    assert.equal(match(text)[0]?.rule.from, word, text);
});
