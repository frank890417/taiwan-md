/**
 * article-footnote.test.mjs — 腳註渲染契約
 *（跑：node --experimental-strip-types --test tests/article-footnote.test.mjs）
 *
 * 守的是 2026-10-21 修掉的那個缺陷：`processFootnotes()` 的引用正則帶著
 * `(?!:)` lookahead，把「行中 `[^13]:`」（中文/翻譯常見句法：「…值得一提[^13]：
 * 2024 年…」）整個排除掉。於是那些標籤從未進入 `order` → 文末不輸出
 * `<li id="fn-13">` → 讀者看到的是一個沒有上標、也沒有文末條目的孤兒字面
 * `[^13]`。
 *
 * 根因在**語言層**：zh-TW 母稿用全形冒號 `：`（不在 lookahead 排除範圍，
 * 所以正常），譯本被 LLM 轉成 ASCII `:` → 撞上 lookahead → 斷腳註。
 * 全庫實測（真實 renderer 跑 15,045 檔）：1,909 個讀者看得到的孤兒字面
 * `[^13]`，涉及 907 個檔案，全部變成有上標、有文末條目的真腳註。
 *
 * ⚠️ 為什麼 import src/utils/article-render.ts 的 `renderArticleHtml` 而不是
 * 自己重寫一份規則來驗：2026-08-28「徹底處理那一輪」用 Python 重寫新舊
 * renderer 規則估算影響範圍，得到「零風險」的錯答案——兩邊 regex 長得
 * 一樣，量出的卻是完全不同的行為（見
 * docs/semiont/memory/2026-08-28-005518-footnote-cards.md）。**測試必須
 * 載入正式站在用的那支函式，否則綠燈只是自我安慰。**
 *
 * Node 的 .ts 動態 import 需要型別剝離旗標（本 repo 未裝 ts-node/tsx）：
 *   node --experimental-strip-types --test tests/article-footnote.test.mjs
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { renderArticleHtml } from '../src/utils/article-render.ts';

/** Render and return the full HTML. */
const render = (md, lang = 'zh-TW') =>
  renderArticleHtml('t', md, lang).fullHtml;

/** Split rendered HTML into { body, footnotes } at the footnotes section. */
function split(html) {
  const i = html.indexOf('<section class="footnotes"');
  if (i === -1) return { body: html, footnotes: '' };
  return { body: html.slice(0, i), footnotes: html.slice(i) };
}

/** The <li id="fn-..."> ids in the footnotes section, in document order. */
function footnoteIds(html) {
  return [...split(html).footnotes.matchAll(/<li id="fn-([^"]*)"/g)].map(
    (m) => m[1],
  );
}

/** The <sup id="fnref-..."> ids in the body, in document order (full id). */
function supIds(html) {
  return [...split(html).body.matchAll(/<sup id="([^"]*)"/g)].map((m) => m[1]);
}

/** Literal `[^label]` text still visible to the reader. */
function leftoverLabels(html) {
  return [...split(html).body.matchAll(/\[\^([^\]]+)\]/g)].map((m) => m[1]);
}

// ════════════════════════════════════════════════════════════════════════
// 核心缺陷：行中 `[^N]:` 必須被渲染成上標（2026-10-21 修掉的那個）
// ════════════════════════════════════════════════════════════════════════

test('行中 [^1]: （ASCII 冒號）必須渲染成上標 + 文末條目', () => {
  // 這就是被 `(?!:)` 排除掉的形狀。譯本裡全是這種。
  const md =
    '台積電的先進製程是產業命脈[^1]：2024 年全球市佔近九成。\n\n' +
    '[^1]: [報導](https://example.com) — 先進製程市佔說明。\n';
  const html = render(md, 'en');

  assert.equal(leftoverLabels(html).length, 0, '不該留下字面殘留');
  assert.deepEqual(supIds(html), ['fnref-1'], '正文應該有 <sup>');
  assert.deepEqual(footnoteIds(html), ['1'], '文末應該有對應的腳註條目');
});

test('全形冒號 [^1]： 一直以來就正常（回歸保護）', () => {
  // zh-TW 母稿用的是全形冒號——這是修好之後不能壞掉的那一邊。
  const md =
    '台積電的先進製程是產業命脈[^1]：2024 年全球市佔近九成。\n\n' +
    '[^1]: [報導](https://example.com) — 先進製程市佔說明。\n';
  const html = render(md);

  assert.equal(leftoverLabels(html).length, 0);
  assert.deepEqual(supIds(html), ['fnref-1']);
  assert.deepEqual(footnoteIds(html), ['1']);
});

test('正常參照 [^1] 不受影響', () => {
  const md = '這是個引用[^1]。\n\n[^1]: [報導](https://example.com) — 說明。\n';
  const html = render(md);

  assert.equal(leftoverLabels(html).length, 0);
  assert.deepEqual(supIds(html), ['fnref-1']);
  assert.deepEqual(footnoteIds(html), ['1']);
});

// ════════════════════════════════════════════════════════════════════════
// 沒有定義的參照：必須保持字面（不能憑空生出一條腳註）
// ════════════════════════════════════════════════════════════════════════

test('沒有定義的參照保持字面，且不產生文末條目', () => {
  const md =
    '段落有一個好引用[^1]、一個壞掉的引用[^2]。\n\n' +
    '[^1]: [報導](https://example.com) — 說明。\n';
  const html = render(md);

  assert.deepEqual(leftoverLabels(html), ['2'], '壞掉的引用應該原樣留著');
  assert.deepEqual(footnoteIds(html), ['1'], '只有有定義的那條進得了文末');
});

test('全文沒有任何定義時，引用原樣保留（renderer 的 early return）', () => {
  const md = '段落[^1][^2]。\n';
  const html = render(md);

  assert.deepEqual(leftoverLabels(html), ['1', '2']);
  assert.deepEqual(footnoteIds(html), []);
});

// ════════════════════════════════════════════════════════════════════════
// 定義行的形狀
// ════════════════════════════════════════════════════════════════════════

test('空內容定義 [^1]: 視為未定義（冒號後沒東西）', () => {
  // renderer 的 def regex 是 `(.+?)`——冒號後必須有東西。
  const md = '段落[^1]。\n\n[^1]:\n';
  const html = render(md);

  assert.deepEqual(leftoverLabels(html), ['1']);
  assert.deepEqual(footnoteIds(html), []);
});

test('非 ASCII label 可以被定義與引用', () => {
  // renderer 的 label 字符集是 `[^\]]+`——任何非 `]` 字元。
  const md =
    '段落[^台灣][^剩食-新聞市場]。\n\n' +
    '[^台灣]: [報導](https://example.com) — 說明。\n' +
    '[^剩食-新聞市場]: [報導](https://example.org) — 另一個說明。\n';
  const html = render(md);

  assert.equal(leftoverLabels(html).length, 0);
  assert.deepEqual(footnoteIds(html), ['台灣', '剩食-新聞市場']);
});

test('定義行必須在行首（縮排的不算定義）', () => {
  const md = '段落[^1]。\n\n    [^1]: [報導](https://example.com) — 說明。\n';
  const html = render(md);

  // 縮排的定義不算定義 → 整段被當成普通文字 → 裡面的 `[^1]` 和 `[^1]:`
  // 兩個都是字面殘留，讀者看到的是孤兒方括號。
  assert.deepEqual(leftoverLabels(html), ['1', '1']);
  assert.deepEqual(footnoteIds(html), []);
});

test('定義可以出現在文末以外的任何位置', () => {
  const md = '[^1]: [報導](https://example.com) — 說明。\n\n段落[^1]。\n';
  const html = render(md);

  assert.equal(leftoverLabels(html).length, 0);
  assert.deepEqual(footnoteIds(html), ['1']);
});

test('多行定義（內容延續到下一段）仍然算有定義', () => {
  const md =
    '段落[^1]。\n\n[^1]: [報導](https://example.com)\n' +
    '    這是定義的第二行，說明文字。\n';
  const html = render(md);

  assert.equal(leftoverLabels(html).length, 0);
  assert.deepEqual(footnoteIds(html), ['1']);
});

// ════════════════════════════════════════════════════════════════════════
// 多次引用同一個 label：backref 序號
// ════════════════════════════════════════════════════════════════════════

test('同一個 label 引用三次 → fnref-1 / fnref-1-2 / fnref-1-3', () => {
  const md =
    '一[^1]二[^1]三[^1]。\n\n[^1]: [報導](https://example.com) — 說明。\n';
  const html = render(md);

  assert.deepEqual(supIds(html), ['fnref-1', 'fnref-1-2', 'fnref-1-3']);
  assert.deepEqual(footnoteIds(html), ['1'], '文末只有一條條目');
  // 文末的 ↩ 群組：一個 ↩ + 第 2、3 次的上標序號
  const { footnotes } = split(html);
  assert.equal((footnotes.match(/class="footnote-backref"/g) || []).length, 3);
});

test('文末條目編號依「第一次被引用」的順序，不是定義行順序', () => {
  const md =
    '先提[^2]，再提[^1]。\n\n' +
    '[^1]: [甲](https://example.com) — 說明。\n' +
    '[^2]: [乙](https://example.org) — 說明。\n';
  const html = render(md);

  assert.deepEqual(footnoteIds(html), ['2', '1']);
  // 上標裡的數字是引用順序（1, 2）
  assert.match(split(html).body, /aria-label="[^"]* 1"/);
  assert.match(split(html).body, /aria-label="[^"]* 2"/);
});

// ════════════════════════════════════════════════════════════════════════
// 跨語言：譯本用 ASCII 冒號 vs 母稿用全形冒號
// ════════════════════════════════════════════════════════════════════════

test('12 個語言版本都用同一個 mid-line [^N]: 形狀，全部要渲染成功', () => {
  // 這是全庫最常見的斷腳註形狀（譯本被 LLM 轉成 ASCII 冒號）。
  const langs = [
    'zh-TW',
    'en',
    'es',
    'fr',
    'de',
    'pt',
    'ru',
    'ar',
    'hi',
    'id',
    'ja',
    'ko',
    'vi',
  ];
  for (const lang of langs) {
    const md =
      '事實如此[^1]：這是後果。\n\n' +
      '[^1]: [報導](https://example.com) — 說明。\n';
    const html = render(md, lang);

    assert.equal(leftoverLabels(html).length, 0, `${lang}: 不該有字面殘留`);
    assert.deepEqual(footnoteIds(html), ['1'], `${lang}: 文末應該有腳註條目`);
  }
});

// ════════════════════════════════════════════════════════════════════════
// 定義區塊不會被算成引用
// ════════════════════════════════════════════════════════════════════════

test('定義區塊本身不算引用（不會自己引用自己）', () => {
  const md = '[^1]: [報導](https://example.com) — 說明。\n\n段落[^1]。\n';
  const html = render(md);

  assert.equal(leftoverLabels(html).length, 0);
  assert.deepEqual(supIds(html), ['fnref-1'], '只有正文那一次產生 <sup>');
});

// ════════════════════════════════════════════════════════════════════════
// issue #1890：自訂 fence 裡的腳註被 escape 成字面 HTML
//
// `processFootnotes()` 跑在模組 fence 之前，所以 fence 的 text slot 拿到的
// 已經是 `<sup>` HTML，再走一次 `_esc()` 就變成讀者看得到的字面 `&lt;sup …`。
// 全庫實測受影響的 fence（2026-10-25 ground-truth 掃描，依腳註引用數排序）：
// tw-timeline 915 / tw-versus 539 / tw-stat 530 / tw-note 199 / tw-quote 13。
// （投稿者原票提到 tw-figure，但實測它一個腳註引用都沒有，所以不在這批。）
//
// 修法是只還原 renderer 自己印出來的那一個精確字樣，不是做通用的
// 「escape 但保留 HTML」——所以**負控制比正向測試重要**：長得像卻不是
// 我們印的字樣，必須維持 escaped。
// ════════════════════════════════════════════════════════════════════════

/** 字面殘留的 escaped tag（讀者會看到的那種亂碼）。 */
function escapedTagLeftovers(html) {
  return [...html.matchAll(/&lt;(sup|a|img|script)\b/g)].map((m) => m[1]);
}

const FENCE_CASES = [
  [
    'tw-timeline',
    '```tw-timeline\n- year: 2020\n  title: 某事件[^1]\n  desc: 說明[^1]\n```',
  ],
  ['tw-versus', '```tw-versus\n甲 | 乙\n左欄[^1] | 右欄[^1]\n```'],
  ['tw-stat', '```tw-stat\n九成[^1] | 市佔 | 註記[^1]\n```'],
  ['tw-note', '```tw-note\n說明\n這一段帶腳註[^1]。\n```'],
  ['tw-quote', '```tw-quote\n這句話帶腳註[^1]\n— 某人，某職\n```'],
];

for (const [kind, fence] of FENCE_CASES) {
  test(`${kind} fence 內的腳註要渲染成可點的上標，不是字面 tag`, () => {
    const md = `${fence}\n\n[^1]: [來源](https://example.com) — 說明。\n`;
    const html = render(md);

    assert.deepEqual(
      escapedTagLeftovers(html),
      [],
      `${kind}: 讀者不該看到字面 &lt;sup（issue #1890）`,
    );
    assert.ok(
      /<sup id="fnref-1"><a href="#fn-1" class="footnote-ref"/.test(html),
      `${kind}: 應該產出真正的 <sup> 上標`,
    );
    assert.deepEqual(footnoteIds(html), ['1'], `${kind}: 文末要有腳註條目`);
  });
}

// ──── 負控制：長得像但不是我們印的，一律維持 escaped ────

test('負控制：fence 內的 <script> / <img onerror> 必須維持 escaped', () => {
  const md =
    '```tw-timeline\n' +
    '- year: 2020\n' +
    '  title: <script>alert(1)</script>\n' +
    '  desc: <img src=x onerror=alert(1)>\n' +
    '```\n';
  const html = render(md);

  assert.ok(!/<script>/.test(html), '<script> 不可以變成真標籤');
  assert.ok(!/<img\s/.test(html), '<img> 不可以變成真標籤');
  assert.ok(/&lt;script&gt;/.test(html), '<script> 應該還是 escaped');
  assert.ok(/&lt;img/.test(html), '<img> 應該還是 escaped');
});

test('負控制：手寫的假上標（不是 renderer 印的）必須維持 escaped', () => {
  // 形狀像，但 class / aria-label 不是 processFootnotes() 的那一套。
  const md =
    '```tw-timeline\n' +
    '- year: 2020\n' +
    '  title: <sup id="fnref-evil"><a href="#fn-evil">1</a></sup>\n' +
    '  desc: <sup id="fnref-x"><a href="#fn-x" class="evil" aria-label="x">1</a></sup>\n' +
    '```\n';
  const html = render(md);

  // ⚠️ 判準要找**未 escape 的 `<`**：`_esc` 不動雙引號，所以 escaped 的
  // `&lt;sup id="fnref-evil"&gt;` 自己就含有 `id="fnref-evil"` 這個子串——
  // 用子串比對會把 escaped 的形式誤判成真標籤（這條負控制第一次跑就是
  // 這樣假紅的，REFLEXES #99 尺先驗再用）。
  assert.ok(!/<sup id="fnref-evil"/.test(html), 'fnref-evil 不可以變成真標籤');
  assert.ok(
    !/<a href="#fn-x" class="evil"/.test(html),
    '假連結不可以變成真標籤',
  );
  assert.ok(/&lt;sup id="fnref-evil"/.test(html), '假上標應該還是 escaped');
});

test('負控制：屬性值不受影響（aria-label 不該被塞進真 HTML）', () => {
  // tw-waffle 的 aria-label 走 _esc（不是 _escText）。標題帶腳註時，
  // 屬性值裡必須是 escaped 的字樣，否則雙引號會把屬性提早收掉。
  const md =
    '```tw-waffle\n標題[^1]\n甲 | 3\n乙 | 7\n```\n\n' +
    '[^1]: [來源](https://example.com) — 說明。\n';
  const html = render(md);

  const m = html.match(/aria-label="([^"]*)"/);
  assert.ok(m, '應該有 aria-label');
  assert.ok(
    !/<sup/.test(m[1]),
    'aria-label 的值裡不可以出現真的 <sup>（會提早收掉屬性）',
  );
});

// ════════════════════════════════════════════════════════════════════════
// 相連腳註的間隔標記（2026-12-23）：[^3][^11] 不可以讀成「311」
// ════════════════════════════════════════════════════════════════════════
const DEFS =
  '\n\n[^1]: [甲](https://example.com/1) — 說明。\n' +
  '[^2]: [乙](https://example.com/2) — 說明。\n' +
  '[^3]: [丙](https://example.com/3) — 說明。\n';
const adjacentIds = (html) =>
  [...html.matchAll(/<sup id="([^"]*)" class="fn-adj">/g)].map((m) => m[1]);

test('緊鄰的腳註：第二個起都標 fn-adj，第一個不標', () => {
  const html = render(`一句話[^1][^2][^3]。${DEFS}`);
  assert.deepEqual(adjacentIds(html), ['fnref-2', 'fnref-3']);
});

test('負控制：中間隔著文字的兩個腳註不標', () => {
  const html = render(`前一句[^1]，後一句[^2]。${DEFS}`);
  assert.deepEqual(adjacentIds(html), []);
});

test('資料模組裡緊鄰的腳註也要標，而且仍是真的上標', () => {
  const html = render(
    `\`\`\`tw-timeline\n- year: 2020\n  title: 標題\n  desc: 說明[^1][^2]\n\`\`\`${DEFS}`,
  );
  assert.deepEqual(escapedTagLeftovers(html), []);
  assert.deepEqual(adjacentIds(html), ['fnref-2']);
});

// ════════════════════════════════════════════════════════════════════════
// 表格外包捲動層與欄寬下限（2026-12-23）
// ════════════════════════════════════════════════════════════════════════
const table = (cells) =>
  `| ${cells.map((_, i) => `欄${i}`).join(' | ')} |\n` +
  `| ${cells.map(() => '---').join(' | ')} |\n| ${cells.join(' | ')} |\n`;
const colMins = (html) =>
  [...html.matchAll(/--col-min:([\d.]+)em/g)].map((m) => Number(m[1]));

test('三欄以下的表只有外包層，不設欄寬下限', () => {
  const html = render(table(['甲', '乙'.repeat(40), '丙']));
  assert.match(html, /<div class="tw-table-scroll"><table>/);
  assert.deepEqual(colMins(html), []);
});

test('四欄表的下限加內距，在 360px 寬的手機放得下', () => {
  const html = render(table(Array(4).fill('很長的內容'.repeat(6))));
  const mins = colMins(html);
  assert.equal(mins.length, 4);
  // 360px 手機的正文寬 312px；表格字級 14.4px、手機左右內距各 8px
  const px = mins.reduce((s, m) => s + m * 14.4 + 16, 0);
  assert.ok(px <= 312, `四欄表需要 ${px}px`);
});

test('五欄以上：短欄用內容長度，長欄到上限；腳註不計入長度', () => {
  const html = render(
    table(['1', '很長的內容'.repeat(6), '三個字[^1][^2]', '丁', '戊']) + DEFS,
  );
  // 標題「欄0」是 1 + 0.6
  assert.deepEqual(colMins(html), [1.6, 6, 3, 1.6, 1.6]);
});

test('三欄 tw-versus 顯示每個表頭、資料與腳註', () => {
  const md = [
    '```tw-versus',
    '比較三種命名方式',
    '第一欄 | 第二欄 | 第三欄',
    '甲 | 乙 | 丙[^1]',
    '只有首欄',
    '來源：命名研究',
    '```',
    '',
    '[^1]: [訪談](https://example.com)',
  ].join('\n');
  const html = render(md);

  assert.match(html, /<div class="tw-table-scroll"><table>/);
  assert.match(html, /<caption>比較三種命名方式<\/caption>/);
  assert.match(html, /<th scope="col">第三欄<\/th>/);
  assert.match(html, /<td>丙<sup[^>]*id="fnref-1"/);
  assert.match(html, /<tr><td>只有首欄<\/td><td><\/td><td><\/td><\/tr>/);
  assert.match(html, /<p class="tw-mod-src">[^<]*命名研究<\/p>/);
  assert.match(html, /<li id="fn-1">/);
});

test('四欄 tw-versus 的最後一格保留為純文字', () => {
  const html = render(
    '```tw-versus\n甲 | 乙 | 丙 | 丁\n一 | 二 | 三 | <em>四</em>\n```',
  );

  assert.match(html, /<th scope="col">丁<\/th>/);
  assert.match(html, /<td>&lt;em&gt;四&lt;\/em&gt;<\/td>/);
  assert.doesNotMatch(html, /<em>四<\/em>/);
});

test('兩欄 tw-versus 繼續使用並排的卡片', () => {
  const html = render('```tw-versus\n甲 | 乙\n一 | 二\n```');

  assert.match(html, /<div class="tw-versus">/);
  assert.match(html, /class="tw-versus-head tw-versus-head--a">甲<\/div>/);
  assert.match(html, /class="tw-versus-head tw-versus-head--b">乙<\/div>/);
  assert.doesNotMatch(html, /<table>/);
});
