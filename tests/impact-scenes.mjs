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
                (theme[0] || '原稿未標') +
                ' | ' +
                (card.visual || card.kind) +
                ' |',
            );
          } else {
            assert.equal(await section.getAttribute('data-entered'), null);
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
        await page.waitForURL(BASE + annual(!en) + '#story-' + cards[0].id);
        console.log(width, lang, mode, cards.length, 'scenes OK');
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
