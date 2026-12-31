// 專業引用分（src/utils/citation-score.ts）：未列網域顯示「未分級」（u），不再顯示成「低」。
// 2026-12-31 PBS NewsHour 被標「低」的修正；SOURCES.md §四 4.2。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { injectCitation } from '../src/utils/citation-score.ts';

const zh = {
  'citation.label': '引用來源',
  'citation.count': '{n} 筆',
  'citation.high': '高',
  'citation.mid': '中',
  'citation.low': '低',
  'citation.unrated': '未分級',
  'citation.score': '專業引用分',
  'citation.percentile': '高於本站 {p}% 的文章',
  'citation.how': '分級怎麼看',
  'citation.def.h': 'DH',
  'citation.def.m': 'DM',
  'citation.def.l': 'DL',
  'citation.def.u': 'DU',
  'citation.counting': 'N',
  'citation.caveat': 'C',
  'citation.rules': 'R',
  'citation.tag': '來源等級',
};
const t = (k) => zh[k] ?? k;
const html =
  '<p>x</p><section class="footnotes"><ol>' +
  '<li id="fn-1">a</li><li id="fn-2">b</li><li id="fn-3">c</li>' +
  '</ol></section>';

test('未列腳註標「未分級」，不標「低」', () => {
  const entry = {
    s: 40,
    n: 3,
    g: [1, 0, 1, 1],
    p: 50,
    fn: { 1: 'h', 2: 'l', 3: 'u' },
  };
  const out = injectCitation(html, entry, t, 'zh-TW', true);
  assert.match(
    out,
    /<li id="fn-3"><span class="cg cg-u cg-chip cite-tag"[^>]*><svg[^]*?<\/svg><span class="cg-label">未分級<\/span><\/span>/,
  );
  assert.match(
    out,
    /<li id="fn-2"><span class="cg cg-l cg-chip cite-tag"[^>]*><svg[^]*?<\/svg><span class="cg-label">低<\/span><\/span>/,
  );
  assert.match(out, /引用來源（3 筆）/);
  assert.match(
    out,
    /<span class="cg cg-u"><svg[^]*?<\/svg><span class="cg-label">未分級<\/span><span class="cg-n">1<\/span><\/span>/,
  );
});

test('舊資料只有三格 g、沒有未列時，總覽不出現「未分級」', () => {
  const entry = { s: 40, n: 2, g: [1, 0, 1], p: 50, fn: { 1: 'h', 2: 'l' } };
  const out = injectCitation(html, entry, t, 'zh-TW', true);
  // 計數與比例條不出現未分級（分級說明裡那一列定義照列）
  const head = out.slice(0, out.indexOf('<details'));
  assert.doesNotMatch(head, /未分級/);
  assert.match(head, /引用來源（2 筆）/);
});

test('統計框：分數是主視覺數字、比例條只畫有筆數的等級、分級說明四列', () => {
  const entry = { s: 66.3, n: 51, g: [19, 26, 0, 6], p: 91, fn: {} };
  const out = injectCitation(html, entry, t, 'zh-TW', false);
  assert.match(
    out,
    /<span class="cs-score-num"><span class="citation-summary-score">66<\/span><span class="cs-score-max">\/100<\/span>/,
  );
  assert.match(out, /cs-seg-h" style="flex-grow:19"/);
  assert.doesNotMatch(out, /cs-seg-l/, '低 0 筆不畫段');
  assert.match(out, /role="img" aria-label="高 19、中 26、低 0、未分級 6"/);
  const legend = out.match(
    /<div class="cs-legend">([^]*?)<\/div><span class="cs-fine">/,
  )[1];
  assert.equal((legend.match(/class="cg cg-[hmlu] cg-chip"/g) || []).length, 4);
  assert.match(legend, /DH[^]*DM[^]*DL[^]*DU/);
  assert.doesNotMatch(
    out,
    /<li id="fn-1"><span class="cg/,
    'withTags=false 不加小標',
  );
});

test('右側資訊欄：分數四捨五入、比例條同一份元件；沒有可計分腳註回 undefined', async () => {
  const { citationSidebarData } =
    await import('../src/utils/citation-score.ts');
  const entry = { s: 66.5, n: 51, g: [19, 26, 0, 6], p: 91, fn: {} };
  const d = citationSidebarData(entry, t, 'zh-TW');
  assert.equal(d.score, 67);
  assert.match(
    d.barHtml,
    /^<div class="cs-bar" role="img" aria-label="高 19、中 26、低 0、未分級 6">/,
  );
  assert.doesNotMatch(d.barHtml, /cs-seg-l/);
  assert.equal(citationSidebarData(undefined, t, 'zh-TW'), undefined);
  assert.equal(
    citationSidebarData({ s: 0, n: 0, g: [0, 0, 0, 0], p: 0, fn: {} }, t, 'en'),
    undefined,
  );
});

test('文章頁的統計框帶錨點，資訊欄的分數連得過去', () => {
  const entry = { s: 40, n: 1, g: [1, 0, 0, 0], p: 50, fn: {} };
  const out = injectCitation(html, entry, t, 'zh-TW', false);
  assert.match(
    out,
    /<div class="citation-summary" id="citation-summary" data-citation-score="40">/,
  );
});
