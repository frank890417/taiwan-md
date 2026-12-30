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
 *   5. 英文版（/en/resilience/，hub.ts 的 EN）：十五篇都有英文版；每個數字都在英文
 *      原文找得到，也跟中文總頁同一筆一樣（萬、億換算成 thousand、million、
 *      billion 後比值）；圖表資料列跟中文逐格相同。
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
  EN,
  hubFor,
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

// ── 英文版 ─────────────────────────────────────────────────────────────────

const EN_HUB = hubFor('en');
const enSource = (no) =>
  readFileSync(
    join(ROOT, 'knowledge', 'en', `${EN.articles[no].file}.md`),
    'utf8',
  );

function assertNumbersInEn(text, no, where) {
  const hay = flat(enSource(no));
  for (const n of numbersIn(text)) {
    assert.ok(
      hay.includes(n),
      `英文 ${where}：「${n}」在 en/${EN.articles[no].file}.md 找不到`,
    );
  }
}

// 數值比對：中文的「21 萬」「258 萬 9 千」「10 萬 832」「1 萬 8 百」「1,000 億」
// 與英文的「210,000」「2.58 million」「NT$100 billion」換成同一個數再比。
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a));
function zhValues(s) {
  const out = [];
  // 事件代號用漢字逐位寫（八二三、九二一），兩字以上的漢字數字串換成阿拉伯數字。
  const DIGIT = '〇一二三四五六七八九';
  const z = s
    .replace(/[〇一二三四五六七八九]{2,}/g, (w) =>
      [...w].map((c) => DIGIT.indexOf(c)).join(''),
    )
    // 「21 萬」「258 萬 9 千」的空白拿掉，其他空白換成分隔號，前後的數字才不會黏在一起。
    .replace(/[ \t]+(?=[萬億千百])|(?<=[萬億])[ \t]+/g, '')
    .replace(/\s+/g, '|')
    .replace(/(\d),(?=\d{3})/g, '$1');
  const re = /(\d+(?:\.\d+)?)(萬|億)?(?:(?<=[萬億])(\d+(?:\.\d+)?)(千|百)?)?/g;
  for (const m of z.matchAll(re)) {
    const head = Number(m[1]);
    out.push(head);
    if (!m[2]) continue;
    const unit = m[2] === '萬' ? 1e4 : 1e8;
    out.push(head * unit);
    if (m[3]) {
      out.push(Number(m[3]));
      const tail =
        Number(m[3]) * (m[4] === '千' ? 1e3 : m[4] === '百' ? 100 : 1);
      out.push(head * unit + tail);
    }
  }
  return out;
}
function enValues(s) {
  // 「COVID-19」的 19 是病名的一部分；「August 23」「March 23」的日子中文常寫成
  // 八二三、3 月 23 日，不比（年份照比）。這兩種都在英文原文那一關另外查。
  const z = s
    .replace(/COVID-19/g, 'COVID')
    .replace(
      /\b(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}\b/g,
      '$1',
    )
    .replace(/(\d),(?=\d{3})/g, '$1');
  return [
    ...z.matchAll(/(\d+(?:\.\d+)?)(?:\s*(million|billion|trillion))?/g),
  ].map(
    (m) =>
      Number(m[1]) *
      (m[2] === 'million'
        ? 1e6
        : m[2] === 'billion'
          ? 1e9
          : m[2] === 'trillion'
            ? 1e12
            : 1),
  );
}
function assertSameNumbers(enText, zhText, where) {
  const zh = zhValues(zhText);
  for (const v of enValues(enText)) {
    assert.ok(
      zh.some((x) => near(x, v)),
      `英文 ${where}：「${v}」跟中文同一筆對不上（中文：${zhText}）`,
    );
  }
}

test('英文版：十五篇與六組、六軸、事件、區域、圖表都有對應的英文', () => {
  for (const a of ARTICLES) {
    const e = EN.articles[a.no];
    assert.ok(e, `缺第 ${a.no} 篇英文`);
    const md = join(ROOT, 'knowledge', 'en', `${e.file}.md`);
    assert.ok(existsSync(md), `缺英文版：en/${e.file}`);
    // 英文版要譯自同一篇中文稿
    const from = readFileSync(md, 'utf8').match(
      /^translatedFrom:\s*'?([^'\n]+)'?/m,
    );
    assert.equal(
      from?.[1].trim(),
      `${a.file}.md`,
      `en/${e.file} 不是譯自 ${a.file}`,
    );
  }
  for (const p of PARTS) assert.ok(EN.parts[p.id], `缺分組英文：${p.id}`);
  for (const a of AXES) assert.ok(EN.axes[a.id], `缺任務英文：${a.id}`);
  for (const e of EVENTS) assert.ok(EN.events[e.date], `缺事件英文：${e.date}`);
  for (const r of REGIONS) {
    assert.ok(EN.regions[r.id], `缺區域英文：${r.id}`);
    assert.equal(
      EN.regions[r.id].cases.length,
      r.cases.length,
      `${r.id} 案例數不同`,
    );
  }
  for (const c of CHARTS) assert.ok(EN.charts[c.id], `缺圖表英文：${c.id}`);
  assert.equal(EN.readingNotes.length, READING_NOTES.length);
  // 英文沒有多出中文沒有的 key
  assert.equal(Object.keys(EN.articles).length, ARTICLES.length);
  assert.equal(Object.keys(EN.events).length, EVENTS.length);
  assert.equal(Object.keys(EN.charts).length, CHARTS.length);
});

test('英文版：六軸、時間軸、區域的數字在英文原文裡，也跟中文同一筆一樣', () => {
  for (const a of EN_HUB.AXES) {
    const zh = AXES.find((x) => x.id === a.id);
    assert.match(a.source, YEAR, `${a.id} 的英文來源沒有年份`);
    for (const n of a.articles)
      assertNumbersInEn(`${a.value} ${a.label}`, n, `指標 ${a.id}`);
    assertSameNumbers(
      `${a.value} ${a.label}`,
      `${zh.value} ${zh.label}`,
      `指標 ${a.id}`,
    );
  }
  for (const e of EN_HUB.EVENTS) {
    const zh = EVENTS.find((x) => x.date === e.date);
    assertNumbersInEn(e.body, e.article, `事件 ${e.date}`);
    assertSameNumbers(
      `${e.title} ${e.body}`,
      // 中文標題用漢字寫日子（八二三），所以把 date 也算進中文那一側。
      `${zh.date} ${zh.title} ${zh.body}`,
      `事件 ${e.date}`,
    );
  }
  for (const r of EN_HUB.REGIONS) {
    const zh = REGIONS.find((x) => x.id === r.id);
    r.cases.forEach((c, i) => {
      assertNumbersInEn(c.text, c.article, `區域 ${r.id}`);
      assertSameNumbers(c.text, zh.cases[i].text, `區域 ${r.id}`);
    });
  }
});

test('英文版：圖表資料列跟中文逐格相同，說明的數字在英文原文裡', () => {
  const cells = (body) =>
    body
      .split('\n')
      .slice(1)
      .filter((l) => !/^(資料)?來源[:：]|^Sources?:/.test(l))
      // 每列第一格是列名（中英文不同），之後各格只比數字；欄名列比到空陣列。
      .map((l) => numbersIn(l.split('|').slice(1).join('|')));
  for (const c of EN_HUB.CHARTS) {
    const zh = CHARTS.find((x) => x.id === c.id);
    assert.equal(c.module, zh.module);
    const lines = c.body.split('\n');
    const src = lines.find((l) => /^Sources?:/.test(l));
    assert.ok(src, `英文圖表 ${c.id} 沒有 Source 列`);
    assert.match(src, YEAR, `英文圖表 ${c.id} 的來源沒有年份`);
    assert.deepEqual(
      cells(c.body),
      cells(zh.body),
      `英文圖表 ${c.id} 的資料跟中文不同`,
    );
    const rows = lines.slice(1).filter((l) => l !== src);
    assertNumbersInEn(rows.join('\n'), c.article, `圖表 ${c.id}`);
    const reading = c.reading.replace(/Taiwan\.md/g, '');
    assertNumbersInEn(reading, c.article, `圖表 ${c.id} 的說明`);
    assertSameNumbers(
      reading,
      `${zh.reading}\n${zh.body}`,
      `圖表 ${c.id} 的說明`,
    );
  }
});

test('英文版：國防對比卡照英文版國防篇並列，怎麼讀的數字跟中文一樣', () => {
  const hay = flat(enSource(11));
  for (const row of EN.defenceVersus
    .split('\n')
    .filter((l) => !/^Source/.test(l))) {
    for (const cell of row.split('|').map((x) => x.trim())) {
      assert.ok(hay.includes(flat(cell)), `英文國防篇找不到：${cell}`);
    }
  }
  const all = ARTICLES.map((a) => flat(enSource(a.no))).join('\n');
  EN.readingNotes.forEach((n, i) => {
    for (const x of numbersIn(n.body))
      assert.ok(
        all.includes(x),
        `英文怎麼讀「${n.title}」：「${x}」十五篇英文版都找不到`,
      );
    assertSameNumbers(n.body, READING_NOTES[i].body, `怎麼讀 ${i + 1}`);
  });
});

test('英文版也不出現具名的能源設施', () => {
  const page = JSON.stringify(EN);
  for (const name of [
    'Datan',
    'Hsinta',
    'Linkou',
    'Hsieh-ho',
    'Yong-an',
    'Yongan',
    'Guantang',
    'Taichung Port',
    'Maanshan',
  ]) {
    assert.ok(!page.includes(name), `英文總頁出現設施名稱：${name}`);
  }
});
