/**
 * article-embeds-concurrency.test.mjs — 文內嵌入卡在「多頁同時渲染」下不重複、不漏
 *（跑：node --test tests/article-embeds-concurrency.test.mjs）
 *
 * astro build 的 concurrency 是 8，resolveArticleEmbeds 在比對容器的中途要 await 查文章。
 * 原本用模組層 /g regex 的 exec 迴圈，別頁把 lastIndex 改掉後，這頁會把同一張卡再吐一次
 * 或整個跳過；增量建置影子對賬抓到三頁（run 52804865449）。
 *
 * article-embeds.ts 的相依 articles-index 要掃 knowledge/，這裡用 esbuild 換成假的。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';

const stubIndex = {
  name: 'stub-articles-index',
  setup(b) {
    b.onResolve({ filter: /articles-index$/ }, () => ({
      path: 'stub',
      namespace: 'stub',
    }));
    b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
      contents: `
        const tick = () => new Promise((r) => setTimeout(r, Math.random() * 3));
        export async function getArticleByZhPath(lang, cat, slug) {
          await tick();
          if (slug.startsWith('missing')) return null;
          return { lang, article: { category: cat, slug } };
        }
        export async function getArticleShipDate() { await tick(); return ''; }
      `,
    }));
  },
};

const out = await build({
  entryPoints: ['src/utils/article-embeds.ts'],
  bundle: true,
  format: 'esm',
  write: false,
  plugins: [stubIndex],
});
const { resolveArticleEmbeds } = await import(
  `data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`
);

const container = (slug) =>
  `<div class="tw-article"><div class="tw-article-slot" data-tw-cat="art" data-tw-slug="${slug}"><a href="/art/${slug}">${slug}</a></div></div>`;

// 每一頁的容器數量與前面文字長度都不同，lastIndex 互踩一定看得出來
const page = (p, count) =>
  Array.from(
    { length: count },
    (_, i) =>
      `<p>${'內文'.repeat((p * 37 + i * 11) % 90)}</p>${container(`p${p}-c${i}`)}`,
  ).join('') + '<p>結尾</p>';

const slugsOf = (parts) =>
  parts.flatMap((x) =>
    x.kind === 'cards' ? x.cards.map((c) => c.article.slug) : [],
  );
const textOf = (parts) =>
  parts.map((x) => (x.kind === 'html' ? x.html : '')).join('');

test('8 頁同時渲染：每個容器剛好變成一張卡，順序與正文不變', async () => {
  const counts = [8, 4, 1, 6, 3, 8, 2, 5];
  for (let round = 0; round < 5; round++) {
    const results = await Promise.all(
      counts.map((n, p) => resolveArticleEmbeds(page(p, n), 'ar')),
    );
    results.forEach((parts, p) => {
      const n = counts[p];
      assert.deepEqual(
        slugsOf(parts),
        Array.from({ length: n }, (_, i) => `p${p}-c${i}`),
      );
      assert.equal(
        textOf(parts),
        page(p, n).replace(/<div class="tw-article">.*?<\/div><\/div>/g, ''),
      );
    });
  }
});

test('查無的 slot 保留 fallback 連結', async () => {
  const parts = await resolveArticleEmbeds(container('missing-x'), 'ar');
  assert.equal(textOf(parts), container('missing-x'));
  assert.deepEqual(slugsOf(parts), []);
});
