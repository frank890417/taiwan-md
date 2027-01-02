import test from 'node:test';
import assert from 'node:assert/strict';
import { dictionary } from './dictionary.mjs';
import {
  dropHints,
  hintExceptions,
  keepHints,
  reviewedHints,
} from './hints.mjs';
import createMatcher from './engine.js';
const { rules, hints, skipped } = await dictionary();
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
    ['上傳視頻平台', '視頻'],
    ['觀看短視頻平台', '短視頻'],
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

// invade.tw 首頁「侵略性詞彙字典」的十二張卡（2027-01-02 截圖）。
const cards = [
  ['視頻', '影片、視頻'],
  ['高清', '高畫質、高音質'],
  ['學渣', '吊車尾、後段班'],
  ['大面積', '大範圍'],
  ['抽風', '故障、發神經'],
  ['魔怔', '著魔、走火入魔'],
  ['拉滿', '十足、爆表'],
  ['酸奶', '優格'],
  ['牛逼', '厲害'],
  ['實時', '即時'],
  ['社牛', '熱情'],
  ['走心', '在意'],
];
test('截圖十二張卡的詞都標到，原本不認的十個只提示', () => {
  for (const [word] of cards) assert.equal(match(word)[0]?.rule.from, word);
  for (const [word] of cards.slice(2)) {
    assert.ok(hints.has(word), word);
    assert.equal(convert(word), word);
  }
  for (const [text, word] of [
    ['他是班上的學渣', '學渣'],
    ['全台大面積停電', '大面積'],
    ['網站又抽風了', '抽風'],
    ['你魔怔了吧', '魔怔'],
    ['氛圍感拉滿', '拉滿'],
    ['一杯酸奶', '酸奶'],
    ['這也太牛逼了', '牛逼'],
    ['數據實時更新', '實時'],
    ['我是社牛', '社牛'],
    ['這次真的很走心', '走心'],
  ])
    assert.ok(
      match(text).some((h) => h.rule.from === word && !h.replace),
      text,
    );
});

test('台灣正文常見的用法不提示', () => {
  for (const text of [
    // 量尺在 knowledge/ 找到的台灣用例
    '抽風機把盒子裡的氣壓抽得比外面低',
    '大面積的玻璃帷幕',
    '台灣山上大面積種植的多半是果梅',
    '為了擴大面積、和人共用農機',
    '墾丁珊瑚大面積白化',
    '只能走心死捐贈',
    '景美女中的原始設計圖',
    '檢調用的法條',
    '24位新演員',
    '在寮國採收的茶',
    '股票變成壁紙',
    '土地增值稅',
    '比特幣風險聲明',
    '字節跳動',
    '政務委員林萬億',
    '高湯加醬油',
    '這批文物',
    '走起路來有點外八',
    '把供應鏈接起來',
    '兩天內核貸',
    '神像完好無損',
    '菠蘿麵包',
    '炸雞排',
    '筆記本',
    '業績強強滾',
    '金馬最佳動畫片',
    '三角函數',
    '酸奶油',
    // 中國的機關與職稱，換成台灣說法會改錯意思
    '國家主席習近平',
    '人大代表',
  ])
    assert.deepEqual(
      match(text).map((h) => h.rule.from),
      [],
      text,
    );
});

test('提示詞含可換的詞：換完對的交給可換規則，換完不對的整個詞提示', () => {
  assert.equal(convert('Google視頻'), 'Google影片');
  assert.deepEqual(
    match('視頻會議').map((h) => [h.rule.from, h.replace]),
    [['視頻會議', false]],
  );
  assert.equal(convert('視頻會議'), '視頻會議');
});

test('提示名單寫的詞都在詞庫，也真的起作用', () => {
  for (const [word, reason] of Object.entries(dropHints))
    assert.equal(skipped.get(word), reason, word);
  for (const word of [
    ...keepHints,
    ...reviewedHints,
    ...Object.keys(hintExceptions),
  ])
    assert.ok(hints.has(word), word);
  // 例外蓋不到詞本身，否則這個詞永遠標不到。
  for (const [word, list] of Object.entries(hintExceptions))
    for (const s of list) assert.ok(!word.includes(s), word + ' ' + s);
});

test('逐字比對的結果跟舊的單一正規表示式相同', () => {
  const words = rules.map((r) => r.from);
  const pattern = new RegExp(
    [...words]
      .sort((a, b) => b.length - a.length)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|'),
    'gu',
  );
  const bare = createMatcher(
    words.map((from) => ({ from, exceptions: [], solid: true })),
  );
  let seed = 11;
  const rand = (n) => (seed = (seed * 48271) % 2147483647) % n;
  for (let i = 0; i < 3000; i++) {
    const text = Array.from({ length: 1 + rand(6) }, () => {
      const w = words[rand(words.length)];
      return [w, w.slice(1), w + '的', w.slice(0, -1)][rand(4)];
    }).join('');
    assert.deepEqual(
      bare(text).map((h) => [h.start, h.rule.from]),
      [...text.matchAll(pattern)].map((m) => [m.index, m[0]]),
      text,
    );
    assert.equal(bare.test(text), pattern.test(text), text);
    pattern.lastIndex = 0;
  }
});
