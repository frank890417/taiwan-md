import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTranslationMatrix,
  buildTranslationSummary,
} from '../scripts/core/generate-dashboard-data.js';
import {
  keyCoverage,
  coverage,
} from '../scripts/core/lib/dashboard-coverage.mjs';
test('coverage measures expected keys, not a threshold or comments', () => {
  const source = `export const ui={'zh-TW': {'a':'甲','b':'乙'}, en: {'a':\n'one', 'unrelated':'x'}, de:{'a':''}};`;
  assert.equal(keyCoverage(source, 'en').pct, 50);
  assert.equal(keyCoverage(source, 'de').pct, 0);
  assert.equal(coverage(13, 13).pct, 100);
  assert.equal(keyCoverage(source, 'en').qualityVerified, false);
});

test('translation coverage includes metadata-only changes in the translated group', async (t) => {
  const elements = Object.fromEntries(
    [
      'translation-bars',
      'translation-matrix-head',
      'translation-matrix-body',
    ].map((id) => [id, { innerHTML: '' }]),
  );
  globalThis.document = {
    documentElement: { getAttribute: () => 'en' },
    getElementById: (id) => elements[id] ?? null,
  };
  globalThis.requestAnimationFrame = () => {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.requestAnimationFrame;
  });
  t.mock.method(console, 'warn', () => {});

  const { renderTranslations } =
    await import('../src/scripts/dashboard/translation.js');
  const statuses = ['fresh', 'metadata-stale', 'stale', 'missing'];
  const sources = statuses.map((status) => [
    `Food/${status}.md`,
    { es: status !== 'missing' },
  ]);
  const zhScope = new Map(sources);
  const statusByArticle = Object.fromEntries(
    sources.map(([source], index) => [
      source,
      { translations: { es: { status: statuses[index] } } },
    ]),
  );
  const { summary } = buildTranslationSummary({
    zhScope,
    statusByArticle,
    statusSummary: {},
    holdSet: new Set(),
    langs: ['es'],
  });
  renderTranslations(
    {
      languages: ['es'],
      summary,
      matrix: buildTranslationMatrix({
        zhScope,
        statusByArticle,
        statusLangs: ['es'],
        langs: ['es'],
      }),
    },
    { totalArticles: 4 },
  );

  const donut = elements['translation-bars'].innerHTML;
  assert.match(donut, /donut-count">3 \/ 4/);
  assert.match(donut, /1 fresh · 2 stale · 1 missing/);
  assert.match(donut, /data-target-len="49\.95"[^>]*donut-fill-stale/);
  assert.match(
    elements['translation-matrix-body'].innerHTML,
    /1 fresh · 2 stale · 1 missing/,
  );
});

test('category matrix uses the canonical scope and has the same fallback as the summary', () => {
  const zhScope = new Map([
    ['Food/Current.md', { es: true, de: true }],
    ['Food/Metadata.md', { es: true, de: false }],
    ['Food/NotInStatus.md', { es: true, de: true }],
    ['Culture/Untranslated.md', { es: false, de: false }],
  ]);
  const statusByArticle = {
    'Food/Current.md': { translations: { es: { status: 'fresh' } } },
    'Food/Metadata.md': { translations: { es: { status: 'metadata-stale' } } },
    'Food/OutsideTheScope.md': { translations: { es: { status: 'missing' } } },
    'resources/Orphan.md': { translations: { es: { status: 'fresh' } } },
  };
  const matrix = buildTranslationMatrix({
    zhScope,
    statusByArticle,
    statusLangs: ['es'],
    langs: ['es', 'de'],
  });
  assert.deepEqual(Object.keys(matrix), ['culture', 'food']);
  assert.equal(matrix.food['zh-TW'], 3);
  assert.deepEqual(matrix.food.es, {
    count: 3,
    fresh: 1,
    metadataStale: 1,
    stale: 1,
    missing: 0,
    deficit: 0,
  });
  assert.deepEqual(matrix.food.de, {
    count: 2,
    fresh: 2,
    metadataStale: 0,
    stale: 0,
    missing: 1,
    deficit: 1,
  });
  assert.equal(matrix.culture.es.missing, 1);
  assert.equal(matrix.culture.es.deficit, 1);
});
