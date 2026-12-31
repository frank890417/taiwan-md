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
  'citation.legend': 'L',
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
  const entry = { s: 40, n: 3, g: [1, 0, 1, 1], p: 50, fn: { 1: 'h', 2: 'l', 3: 'u' } };
  const out = injectCitation(html, entry, t, 'zh-TW', true);
  assert.match(out, /<li id="fn-3"><span class="cite-tag cite-grade-u"[^>]*>未分級<\/span>/);
  assert.match(out, /<li id="fn-2"><span class="cite-tag cite-grade-l"[^>]*>低<\/span>/);
  assert.match(out, /引用來源<\/span> 3 筆：/);
  assert.match(out, /cite-grade-u">未分級 1<\/span>/);
});

test('舊資料只有三格 g、沒有未列時，總覽不出現「未分級」', () => {
  const entry = { s: 40, n: 2, g: [1, 0, 1], p: 50, fn: { 1: 'h', 2: 'l' } };
  const out = injectCitation(html, entry, t, 'zh-TW', true);
  assert.doesNotMatch(out, /未分級/);
  assert.match(out, /引用來源<\/span> 2 筆：/);
});
