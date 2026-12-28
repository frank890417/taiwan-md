// dashboard-translations.json 翻譯四態口徑契約（2026-12-19 口徑校正）。
// 跑法：node --test tests/dashboard-translation-buckets.test.mjs（收在 npm run test:contracts）
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildTranslationSummary,
  TRANSLATION_DEFINITIONS,
} from '../scripts/core/generate-dashboard-data.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = path.join(ROOT, 'public/api');

const REQUIRED_DEFINITION_KEYS = [
  'total',
  'fresh',
  'metadataStale',
  'stale',
  'missing',
  'onHold',
  'missingActionable',
  'percentage',
  'freshPct',
  'bodyFreshPct',
];

// 每個語言：四態加總 = 分母、onHold 是 missing 的子集、missingActionable = missing − onHold。
// zh-TW 列與無狀態檔 fallback 沒有 metadataStale，當 0。
function assertBuckets(lang, s) {
  const sum = s.fresh + (s.metadataStale ?? 0) + s.stale + s.missing;
  assert.equal(
    sum,
    s.zhTotal,
    `${lang}: 四態加總 ${sum} ≠ zhTotal ${s.zhTotal}`,
  );
  assert.ok(s.onHold >= 0, `${lang}: onHold 不可為負`);
  assert.ok(
    s.onHold <= s.missing,
    `${lang}: onHold ${s.onHold} > missing ${s.missing}`,
  );
  assert.equal(
    s.missingActionable,
    s.missing - s.onHold,
    `${lang}: missingActionable ≠ missing − onHold`,
  );
}

test('四態只算自己的中文母體，status 檔多出來的篇不進分母', () => {
  const zhScope = new Map([
    ['History/甲.md', { en: true }],
    ['History/乙.md', { en: true }],
    ['History/丙.md', { en: true }],
    ['History/丁.md', { en: false }],
    ['Culture/暫緩已譯.md', { en: true }],
    ['Culture/暫緩未譯.md', { en: false }],
    ['People/新文章.md', { en: true }], // 還沒進狀態檔
  ]);
  const st = (status) => ({ translations: { en: { status } } });
  const statusByArticle = {
    'History/甲.md': st('fresh'),
    'History/乙.md': st('metadata-stale'),
    'History/丙.md': st('stale'),
    'History/丁.md': st('missing'),
    'Culture/暫緩已譯.md': st('fresh'),
    'Culture/暫緩未譯.md': st('missing'),
    'resources/資源頁.md': st('fresh'), // 母體外，不可算進來
  };
  const holdSet = new Set(['Culture/暫緩已譯.md', 'Culture/暫緩未譯.md']);
  const { summary, notInStatus } = buildTranslationSummary({
    zhScope,
    statusByArticle,
    statusSummary: { en: { orphan: 2 } },
    holdSet,
    langs: ['en'],
  });
  const en = summary.en;
  assert.equal(en.zhTotal, 7);
  assert.equal(en.fresh, 2);
  assert.equal(en.metadataStale, 1);
  assert.equal(en.stale, 2); // 丙 + 未進狀態檔但已有譯文的新文章
  assert.equal(en.missing, 2);
  assert.equal(en.onHold, 1); // 暫緩已譯 有譯文，不算 onHold
  assert.equal(en.missingActionable, 1);
  assert.equal(en.total, 5);
  assert.equal(en.deficit, 2);
  assert.equal(en.orphan, 2);
  assert.equal(en.percentage, 71.4);
  assert.equal(en.freshPct, 28.6);
  assert.equal(en.bodyFreshPct, 42.9);
  assert.deepEqual(notInStatus, ['People/新文章.md']);
  assertBuckets('en', en);
});

test('definitions 每個鍵都在，freshPct 帶缺章但書', () => {
  for (const key of REQUIRED_DEFINITION_KEYS) {
    assert.equal(typeof TRANSLATION_DEFINITIONS[key], 'string', key);
    assert.ok(TRANSLATION_DEFINITIONS[key].length > 0, key);
  }
  assert.match(
    TRANSLATION_DEFINITIONS.freshPct,
    /版本對得上不代表內文完整，另有一批譯文缺章仍判為最新（待決）/,
  );
});

test('產出的 dashboard-translations.json：每語言四態加總 = zhTotal = totalArticles', () => {
  const data = JSON.parse(
    fs.readFileSync(path.join(API, 'dashboard-translations.json'), 'utf8'),
  );
  const vitals = JSON.parse(
    fs.readFileSync(path.join(API, 'dashboard-vitals.json'), 'utf8'),
  );
  for (const key of REQUIRED_DEFINITION_KEYS) {
    assert.equal(
      typeof data.definitions?.[key],
      'string',
      `definitions.${key}`,
    );
  }
  for (const lang of data.languages) {
    const s = data.summary[lang];
    assert.ok(s, `summary 缺 ${lang}`);
    assertBuckets(lang, s);
    assert.equal(
      s.zhTotal,
      vitals.totalArticles,
      `${lang}: zhTotal ${s.zhTotal} ≠ dashboard-vitals totalArticles ${vitals.totalArticles}`,
    );
  }
  assert.equal(data.scope?.zhTotal, vitals.totalArticles);
});

test('下一步只推薦可翻譯的缺稿，文章連結指向中文母稿', async (t) => {
  const grid = { innerHTML: '' };
  t.mock.method(console, 'warn', () => {});
  globalThis.document = {
    documentElement: { getAttribute: () => 'en' },
    getElementById: (id) => (id === 'nextsteps-grid' ? grid : null),
  };
  t.after(() => delete globalThis.document);
  const { renderNextSteps } =
    await import('../src/scripts/dashboard/next-steps.js');

  const articles = [
    {
      category: 'people',
      slug: '朴旻曙',
      title: '朴旻曙',
      date: '2026-05-13',
      healthScore: 25,
      translations: { en: true, ja: true },
    },
  ];
  const held = 'People/暫緩.md';
  const available = 'People/可翻.md';
  const { summary } = buildTranslationSummary({
    zhScope: new Map([
      [held, { ja: true }],
      [available, { es: true }],
    ]),
    statusByArticle: {},
    statusSummary: {},
    holdSet: new Set([held]),
    langs: ['es', 'ja'],
  });

  renderNextSteps(articles, { summary });
  assert.match(grid.innerHTML, /日本語/);
  assert.match(grid.innerHTML, /1 article available to translate/);
  assert.match(grid.innerHTML, /href="#translation"/);
  assert.equal(grid.innerHTML.match(/href="\/people\/朴旻曙\/"/g)?.length, 2);

  renderNextSteps(articles, { summary: { es: summary.es } });
  assert.doesNotMatch(grid.innerHTML, /nextstep-action">Translate/);
  renderNextSteps(articles);
  assert.doesNotMatch(grid.innerHTML, /nextstep-action">Translate/);
});
