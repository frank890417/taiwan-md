/**
 * localize-anchors.test.mjs — 錨點在地化只在標題序列對得上時動手。
 *
 * 跑：node --experimental-strip-types --test tests/localize-anchors.test.mjs
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { localizeAnchors } from '../scripts/tools/localize-anchors.mjs';

const zh = "---\ntitle: 'a'\n---\n\n## 一、開始\n\n## 二、結構\n";

test('中文錨點改指譯文同序位的標題，正確的錨點與腳註錨點不動', () => {
  const en =
    '## I. Start\n\n[x](#二結構) [y](#i-start) [z](#user-content-fn-1)\n\n## II. Structure\n';
  const r = localizeAnchors(en, zh);
  assert.deepEqual(r.fixed, [['二結構', 'ii-structure']]);
  assert.deepEqual(r.unresolved, []);
  assert.match(r.text, /\[x\]\(#ii-structure\) \[y\]\(#i-start\)/);
});

test('標題數量對不上就不猜', () => {
  const en = '## I. Start\n\n[x](#二結構)\n';
  const r = localizeAnchors(en, zh);
  assert.deepEqual(r.fixed, []);
  assert.deepEqual(r.unresolved, ['二結構']);
  assert.equal(r.text, en);
});
