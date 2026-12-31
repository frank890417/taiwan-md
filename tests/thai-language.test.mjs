// node --experimental-strip-types --test tests/thai-language.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import {
  getLanguage,
  ENABLED_LANGUAGE_CODES,
} from '../src/config/languages.mjs';
import { CATEGORY_FOLDERS } from '../src/config/categories.mjs';

// Node 直接讀 Astro 共用的 TS 字典，補上 Vite 平常處理的副檔名與 JSON 類型。
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('.json'))
      return {
        ...next(specifier, context),
        importAttributes: { type: 'json' },
      };
    try {
      return next(specifier, context);
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || !specifier.startsWith('.'))
        throw error;
      return next(specifier + '.ts', context);
    }
  },
});
const { searchUI } = await import('../src/i18n/search.ts');
const { ui } = await import('../src/i18n/ui.ts');
const { useTranslations, getFallbackChain, getLangFromUrl } =
  await import('../src/i18n/utils.ts');
const { staticPageExists } = await import('../src/utils/staticRoutes.ts');
const { getLangSwitchPath } = await import('../src/utils/getLangSwitchPath.ts');
hooks.deregister();

test('泰文的網址、導覽和 hreflang 同時遵守啟用開關', async () => {
  const enabled = getLanguage('th').enabled;
  assert.equal(ENABLED_LANGUAGE_CODES.includes('th'), enabled);
  for (const path of ['/', '/search/', '/food/', '/halls/1/']) {
    assert.equal(staticPageExists('th', path), enabled);
    const { langs } = await getLangSwitchPath(path);
    assert.equal(langs.th?.has ?? false, enabled);
    assert.equal(
      getLangFromUrl(new URL('/th' + path, 'https://taiwan.md')),
      enabled ? 'th' : 'zh-TW',
    );
  }
  for (const path of ['/halls/99', '/missing-page', '/food/no-such-article']) {
    assert.equal(staticPageExists('th', path), false);
    assert.equal((await getLangSwitchPath(path)).langs.th?.has ?? false, false);
  }
});

test('泰文主要介面鍵、替換變數及全站缺譯順序', () => {
  const t = useTranslations('th');
  assert.deepEqual(getFallbackChain('th'), ['th', 'en', 'zh-TW']);
  assert.deepEqual(
    Object.keys(searchUI.th).sort(),
    Object.keys(searchUI.en).sort(),
  );
  const placeholders = (s) => (s.match(/\{[\w]+\}/g) ?? []).sort();
  const core =
    /^(bench\.meta|nav|footer|article|categoryConfig|category|CategoryGrid|hub|hero|home|curation|search|footnote|latest|gallery|timeline|changelog|notfound|explore|SEO|RelatedDiaries)\./;
  for (const key of Object.keys(ui['zh-TW'])) {
    assert.ok(t(key) && t(key) !== key, key);
    if (!core.test(key)) continue;
    assert.ok(Object.hasOwn(ui.th, key), key);
    assert.deepEqual(
      placeholders(ui.th[key]),
      placeholders(ui.en[key] ?? ui['zh-TW'][key]),
      key,
    );
  }
  for (const category of Object.keys(CATEGORY_FOLDERS))
    assert.match(ui.th['categoryConfig.' + category], /[ก-ฮ]/);
  const labels = JSON.parse(
    readFileSync('src/data/subcategory-i18n.json', 'utf8'),
  ).map;
  for (const [key, row] of Object.entries(labels))
    assert.match(row.th, /[ก-ฮ]/, key);
});
