// Run through the local site test harness. PW_CORE points to the installed
// playwright-core directory paired with WebKit. Set SHOTS to keep evidence.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { cards, timeline, annual } from '../src/utils/impact/review.mjs';

const {
  BASE,
  PW_CORE,
  SHOTS = process.env.TMPDIR + '/scene-shots',
} = process.env;
assert.equal(new URL(BASE).hostname, '127.0.0.1');
const { webkit } = createRequire(import.meta.url)(PW_CORE || 'playwright-core');
await mkdir(SHOTS, { recursive: true });
const chapterNames = {
  timeline: ['時間軸', 'Timeline'],
  echo: ['影響與影子', 'Impact and echoes'],
  helpers: ['幫助我們的人', 'People who helped us'],
  dreams: ['期望與夢想', 'Hopes and dreams'],
  organism: ['生命體在運轉', 'A living system at work'],
};
// The cover and closing card stay outside the chapters.
const themes = Object.keys(chapterNames).filter((th) =>
  cards.some(
    (c) => c.theme === th && c.kind !== 'summary' && c.kind !== 'opening',
  ),
);
// Chinese headings are wrapped word by word; a word split over two lines
// shows up as a span with more than one line box.
const splitWords = (scope) =>
  scope.evaluate((root) =>
    [...root.querySelectorAll('.headline span, .part h2 span')]
      .filter((s) => s.getClientRects().length > 1)
      .map((s) => s.textContent),
  );
for (const width of [390, 1440]) {
  const browser =
    width === 390
      ? await webkit.launch()
      : await chromium.launch({ channel: 'chrome' });
  try {
    for (const mode of ['scroll', 'reduce', 'no-js']) {
      const page = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 900 },
        reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference',
        javaScriptEnabled: mode !== 'no-js',
      });
      await page.route('**/*', (route) =>
        route
          .request()
          .url()
          .startsWith(BASE + '/')
          ? route.continue()
          : route.abort(),
      );
      for (const en of [false, true]) {
        const lang = en ? 'en' : 'zh';
        await page.goto(BASE + annual(en));
        const stories = page.locator('[data-story]');
        assert.equal(await stories.count(), cards.length);
        const parts = page.locator('.review [data-part]');
        assert.deepEqual(
          await parts.evaluateAll((n) => n.map((x) => x.dataset.part)),
          themes,
        );
        for (const [k, th] of themes.entries()) {
          const part = parts.nth(k);
          await part.scrollIntoViewIfNeeded();
          assert.equal(
            (await part.locator('h2').textContent()).trim(),
            chapterNames[th][en ? 1 : 0],
          );
          if (mode === 'scroll') {
            await page.waitForSelector('#part-' + th + '[data-entered]');
            await part.evaluate((n) =>
              Promise.all(
                n.getAnimations({ subtree: true }).map((a) => a.finished),
              ),
            );
            await part.screenshot({
              path: SHOTS + '/' + width + '-' + lang + '-part-' + th + '.png',
            });
          }
        }
        if (!en)
          assert.deepEqual(await splitWords(page.locator('.review')), []);
        if (mode !== 'scroll')
          assert.equal(await page.locator('[data-pending]').count(), 0);
        const rows = ['| 幕名 | 主題 | 畫面 |', '|---|---|---|'];
        for (const section of await stories.all()) {
          const id = await section.getAttribute('data-story');
          const card = cards.find((c) => c.id === id);
          await section.scrollIntoViewIfNeeded();
          const copy = card[lang];
          const title = section.locator('.headline');
          assert.equal((await title.textContent()).trim(), copy.title);
          assert(await title.isVisible());
          assert(await section.locator('.text > p:not(.kicker)').isVisible());
          assert.equal(
            await section.locator('.answer svg').count(),
            card.visual ? 1 : 0,
          );
          assert(
            await section.evaluate(
              (n) =>
                n.scrollWidth <= n.clientWidth + 1 &&
                document.documentElement.scrollWidth <= innerWidth,
            ),
            id,
          );
          if (mode === 'scroll') {
            await page.waitForSelector('#story-' + id + '[data-entered]');
            await section.evaluate((n) =>
              Promise.all(
                n
                  .getAnimations({ subtree: true })
                  .filter((a) => a.effect.getTiming().iterations !== Infinity)
                  .map((a) => a.finished),
              ),
            );
            await section.screenshot({
              path: SHOTS + '/' + width + '-' + lang + '-' + id + '.png',
            });
            const theme = await section.locator('.chapter').allTextContents();
            rows.push(
              '| ' +
                copy.title +
                ' | ' +
                (theme[0] || '（不分段）') +
                ' | ' +
                (card.visual || card.kind) +
                ' |',
            );
          } else {
            assert.equal(await section.getAttribute('data-entered'), null);
            assert(
              await section.evaluate((n) =>
                [...n.querySelectorAll('.headline,.answer,.kicker')].every(
                  (el) => Number(getComputedStyle(el).opacity) > 0.5,
                ),
              ),
            );
            assert(
              await section.evaluate((n) =>
                [
                  ...n.querySelectorAll(
                    '.headline,.answer strong,.answer svg *',
                  ),
                ].every((el) => getComputedStyle(el).animationName === 'none'),
              ),
            );
          }
        }
        if (mode === 'scroll')
          await writeFile(SHOTS + '/' + lang + '.md', rows.join('\n') + '\n');
        for (const item of timeline) {
          const meaning = item[en ? 'meaningEn' : 'meaningZh'];
          if (meaning)
            assert(
              (await page.locator('#timeline').textContent()).includes(meaning),
            );
        }
        const first = stories.first();
        await first.locator('.top a').focus();
        await page.keyboard.press('Enter');
        // Only the address matters here; the dev server's late assets can
        // hold up the load event in WebKit.
        await page.waitForURL(BASE + annual(!en) + '#story-' + cards[0].id, {
          waitUntil: 'domcontentloaded',
        });
        console.log(width, lang, mode, cards.length, 'scenes OK');
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
