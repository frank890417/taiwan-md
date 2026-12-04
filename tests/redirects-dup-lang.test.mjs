import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dupLangSplatRules } from '../scripts/core/lib/dup-lang-redirects.mjs';
import { LANGUAGES } from '../src/config/languages.mjs';

const codes = LANGUAGES.filter((l) => l.enabled && !l.isDefault).map(
  (l) => l.code,
);

test('每個外語各有一條整族規則，目標拿掉一份語言碼', () => {
  const rules = dupLangSplatRules(codes);
  assert.equal(rules.length, codes.length);
  assert.ok(rules.includes('/frfr/* /fr/:splat 301'));
});

test('規則數守在 Cloudflare 萬用字元上限 100 條以內', () => {
  assert.ok(dupLangSplatRules(codes).length <= 100);
});

test('語言碼清單裡沒有任何一個剛好是另一個貼兩次', () => {
  for (const code of codes) assert.ok(!codes.includes(code + code));
});
