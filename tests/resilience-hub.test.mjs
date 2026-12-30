/**
 * resilience-hub.test.mjs — 國防韌性專題總頁（/resilience/）的資料契約。
 *
 * 總頁的數字全部取自十五篇文章（src/data/resilience/hub.ts 開頭說明）。這支測試
 * 釘住四件事：
 *   1. 十五篇都有原稿，六組分篇剛好各列一次；
 *   2. 六項任務的名稱照委員會設置要點；
 *   3. 圖表、時間軸、區域、六軸指標裡的每個數字，都能在它引用的那篇原文找到
 *      （文章改了數字、總頁沒跟著改，這裡會叫出來）；每張圖都有帶年份的來源列；
 *   4. 不出現具名的能源設施（規劃書〈風險與維持中立〉：不彙整設施位置與弱點）。
 *
 * 跑法：node --test tests/resilience-hub.test.mjs
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ARTICLES,
  PARTS,
  AXES,
  EVENTS,
  REGIONS,
  CHARTS,
  DEFENCE_VERSUS,
  READING_NOTES,
} from '../src/data/resilience/hub.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const byNo = new Map(ARTICLES.map((a) => [a.no, a]));
const source = (no) =>
  readFileSync(join(ROOT, 'knowledge', `${byNo.get(no).file}.md`), 'utf8');
// 原文裡數字常見兩種寫法（「2.2 Gbps」「2.2Gbps」、「1,000」「1000」），比對前去掉空白與千分位。
// 西元年或民國年（「114 年版」）都算有年份。
const YEAR = /(19|20)\d\d|1\d\d ?年/;
const flat = (s) => s.replace(/\s+/g, '').replace(/(\d),(?=\d{3})/g, '$1');
const numbersIn = (s) =>
  [...flat(s).matchAll(/\d+(?:\.\d+)?/g)].map((m) => m[0]);

function assertNumbersIn(text, no, where) {
  const hay = flat(source(no));
  for (const n of numbersIn(text)) {
    assert.ok(
      hay.includes(n),
      `${where}：「${n}」在 ${byNo.get(no).file}.md 找不到`,
    );
  }
}

test('十五篇都有原稿，編號 1–15 不重複', () => {
  assert.equal(ARTICLES.length, 15);
  assert.deepEqual(
    ARTICLES.map((a) => a.no).sort((a, b) => a - b),
    Array.from({ length: 15 }, (_, i) => i + 1),
  );
  for (const a of ARTICLES) {
    assert.ok(
      existsSync(join(ROOT, 'knowledge', `${a.file}.md`)),
      `缺原稿：${a.file}`,
    );
  }
});

test('六組分篇剛好涵蓋十五篇、各一次', () => {
  const listed = PARTS.flatMap((p) => p.articles).sort((a, b) => a - b);
  assert.deepEqual(
    listed,
    ARTICLES.map((a) => a.no).sort((a, b) => a - b),
  );
});

test('六項任務的名稱照設置要點', () => {
  assert.deepEqual(
    AXES.map((a) => a.name),
    [
      '民力',
      '民生物資',
      '能源與基礎設施',
      '社福醫療與避難',
      '資通與金融網路',
      '交通運輸',
    ],
  );
  for (const a of AXES) {
    assert.match(a.source, YEAR, `${a.name} 的來源沒有年份`);
  }
});

test('引用的篇號都存在', () => {
  const refs = [
    ...AXES.flatMap((a) => a.articles),
    ...EVENTS.map((e) => e.article),
    ...REGIONS.flatMap((r) => r.cases.map((c) => c.article)),
    ...CHARTS.map((c) => c.article),
  ];
  for (const n of refs) assert.ok(byNo.has(n), `沒有第 ${n} 篇`);
});

test('每張圖都有帶年份的來源列，資料列的數字都在原文裡', () => {
  for (const c of CHARTS) {
    const lines = c.body.split('\n');
    const src = lines.find((l) => /^(資料)?來源[:：]/.test(l));
    assert.ok(src, `${c.id} 沒有來源列`);
    assert.match(src, YEAR, `${c.id} 的來源沒有年份`);
    // 第一列是標題（照 graph.md 寫成斷言句，可能是本頁自己寫的），不比對。
    const rows = lines.slice(1).filter((l) => l !== src);
    assertNumbersIn(rows.join('\n'), c.article, `圖表 ${c.id}`);
    // 圖下段落的數字也要對得上（關鍵數字寫進正文，不只放在圖裡）。
    assertNumbersIn(
      c.reading.replace(/Taiwan\.md/g, ''),
      c.article,
      `圖表 ${c.id} 的說明`,
    );
  }
});

test('六軸指標、時間軸、區域彙總的數字都在原文裡', () => {
  for (const a of AXES) {
    for (const n of a.articles) {
      assertNumbersIn(`${a.value} ${a.label}`, n, `指標 ${a.name}`);
    }
  }
  for (const e of EVENTS) {
    assertNumbersIn(e.body, e.article, `事件 ${e.date}`);
  }
  for (const r of REGIONS) {
    for (const c of r.cases)
      assertNumbersIn(c.text, c.article, `區域 ${r.name}`);
  }
});

test('國防篇的兩種主張照原文並列', () => {
  const hay = flat(source(11));
  for (const row of DEFENCE_VERSUS.split('\n').filter(
    (l) => !l.startsWith('來源'),
  )) {
    for (const cell of row.split('|').map((x) => x.trim())) {
      assert.ok(hay.includes(flat(cell)), `國防篇找不到：${cell}`);
    }
  }
});

test('時間軸只收衝擊事件：從八二三到馬太鞍溪共十三則', () => {
  // 頁面描述與時間軸標題寫的是「從八二三到馬太鞍溪」「十三次衝擊」；
  // 制度調整（委員會改組）不算衝擊，不進時間軸。
  const sorted = [...EVENTS].sort((a, b) => a.t - b.t);
  assert.equal(EVENTS.length, 13);
  assert.match(sorted[0].title, /八二三/);
  assert.match(sorted[sorted.length - 1].title, /馬太鞍溪/);
});

test('圖表不把未來目標畫成一根實測長條', () => {
  for (const c of CHARTS) {
    for (const row of c.body.split('\n').slice(1)) {
      assert.ok(!/目標\s*\|/.test(row), `${c.id} 有目標列：${row}`);
    }
  }
});

test('怎麼讀的數字也在文章裡（能源依存度用 2025 年 94.62%）', () => {
  const all = ARTICLES.map((a) => flat(source(a.no))).join('\n');
  for (const n of READING_NOTES) {
    for (const x of numbersIn(n.body)) {
      assert.ok(
        all.includes(x),
        `怎麼讀「${n.title}」：「${x}」十五篇都找不到`,
      );
    }
  }
});

test('不出現具名的能源設施', () => {
  const page = JSON.stringify({ AXES, EVENTS, REGIONS, CHARTS, READING_NOTES });
  for (const name of [
    '大潭',
    '興達',
    '林口',
    '協和',
    '永安',
    '觀塘',
    '台中港',
    '核三',
    '馬鞍山',
  ]) {
    assert.ok(!page.includes(name), `總頁出現設施名稱：${name}`);
  }
});
