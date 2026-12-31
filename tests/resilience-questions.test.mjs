import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { QUESTIONS } from '../src/data/resilience/questions.ts';
import { AXES, CHARTS, hubFor } from '../src/data/resilience/hub.ts';

const reviewed = readFileSync(
  new URL('../evidence/resilience/README.md', import.meta.url),
  'utf8',
)
  .split('## 來源對照')[0]
  .split(/^### \d\. /m)
  .slice(1);
const ids = ['rice', 'power', 'bus', 'shelter', 'cables', 'video', 'help'];
const targets = new Set([
  ...AXES.map((a) => 'axis-' + a.id),
  ...CHARTS.map((c) => 'chart-' + c.id),
]);
test('生活七問各有固定網址，配送與通勤分開', () => {
  assert.deepEqual(
    QUESTIONS.map((q) => q.id),
    ids,
  );
  assert.equal(reviewed.length, 7);
});
for (const [i, id] of ids.entries())
  test(id + ' 有覆核稿的來源、雙語答覆、對應圖表或任務與延伸閱讀', () => {
    const q = QUESTIONS[i];
    assert.equal(q.zh.question, reviewed[i].split('\n')[0]);
    assert.ok(targets.has(q.target));
    assert.ok(q.sources.length > 0);
    assert.deepEqual(
      q.sources.map((s) => s.url),
      [...reviewed[i].matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]),
    );
    for (const lang of ['zh', 'en']) {
      for (const field of [
        'short',
        'question',
        'answer',
        'fact',
        'impact',
        'action',
      ])
        assert.ok(q[lang][field].trim(), field);
      for (const s of q.sources) assert.ok(s[lang].trim());
      assert.ok(q.articles.length > 0);
      for (const n of q.articles)
        assert.ok(
          hubFor(lang === 'zh' ? 'zh-TW' : 'en').ARTICLES.some(
            (a) => a.no === n,
          ),
        );
    }
  });
