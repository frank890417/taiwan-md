// 模組層快取不能讓「第二頁以後」在輸入帳上漏掉它讀過的檔。
// 2026-12-31 影子對賬：西語、印地語的分支樹與兩個所得試算頁沿用舊檔，
// 原因是譯文檔只記在第一個觸發載入的頁面上。
import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.TWMD_DEPS_OUT = 'unused-ledger.json';
const { runInPage, snapshotLedger } =
  await import('../src/utils/build-deps.ts');
const { tx, txTree, lookup } = await import('../src/i18n/overlay.ts');

const ES = 'data/page-i18n/es.json';
const deps = (page) => snapshotLedger()[page];

test('每一頁都記到譯文檔，不只第一頁', () => {
  runInPage('/first/', () => tx('Hello world', 'es'));
  runInPage('/second/', () => tx('Hello world', 'es'));
  assert.ok(deps('/first/').includes(ES));
  assert.ok(deps('/second/').includes(ES));
});

test('整棵文案樹命中快取時，一樣記帳', () => {
  const tree = { title: 'Hello world' };
  runInPage('/tree-a/', () => txTree(tree, 'es'));
  runInPage('/tree-b/', () => txTree(tree, 'es'));
  assert.ok(deps('/tree-b/').includes(ES));
});

test('退回英文那一份也記帳', () => {
  runInPage('/fallback/', () => lookup('沒有譯文的一句話', 'es'));
  assert.ok(deps('/fallback/').includes('data/page-i18n/en.json'));
});

test('站內連結查表逐筆記帳，不把整張語言切換表記到第一頁', async () => {
  const { localPath } = await import('../src/i18n/localize-html.ts');
  const map = 'public/api/lang-switch-map.json';
  runInPage('/link-a/', () => localPath('/food/beef-noodle-soup/', 'es'));
  runInPage('/link-b/', () => localPath('/food/beef-noodle-soup/', 'es'));
  for (const page of ['/link-a/', '/link-b/']) {
    assert.ok(!deps(page).includes(map));
    assert.ok(deps(page).some((d) => d.startsWith(`${map}#`)));
  }
});
