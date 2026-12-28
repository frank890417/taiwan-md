// Use a local preview only. PW_CORE may point to the installed WebKit pairing.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import {
  cards,
  themes,
  timeline,
  annual,
} from '../src/utils/impact/review.mjs';
const {
  BASE,
  PW_CORE,
  SHOTS = process.env.TMPDIR + '/scene-shots',
} = process.env;
assert.equal(new URL(BASE).hostname, '127.0.0.1');
const { webkit } = createRequire(import.meta.url)(PW_CORE || 'playwright-core');
await mkdir(SHOTS, { recursive: true });

async function checkHits(link) {
  const missed = await link.evaluate((a) => {
    a.scrollIntoView({ block: 'center' });
    const r = a.getBoundingClientRect();
    // The feedback pill has transparent corners. Sample inside its curved edge.
    const edge = Math.max(
      0.05,
      (Math.min(
        r.height / 2,
        parseFloat(getComputedStyle(a).borderRadius) || 0,
      ) *
        0.65) /
        r.width,
    );
    return [
      [0.5, 0.5],
      [edge, 0.1],
      [1 - edge, 0.1],
      [edge, 0.9],
      [1 - edge, 0.9],
    ].filter(
      ([x, y]) =>
        !a.contains(
          document.elementFromPoint(r.x + r.width * x, r.y + r.height * y),
        ),
    );
  });
  assert.deepEqual(missed, [], await link.getAttribute('href'));
}
for (const width of [390, 1440]) {
  const mobile = width === 390;
  const browser = mobile
    ? await webkit.launch()
    : await chromium.launch({ channel: 'chrome' });
  try {
    for (const mode of ['scroll', 'reduce', 'no-js', 'no-images']) {
      const page = await browser.newPage({
        viewport: { width, height: mobile ? 844 : 900 },
        hasTouch: mobile,
        reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference',
        javaScriptEnabled: mode !== 'no-js',
      });
      page.setDefaultTimeout(10000);
      await page.route('**/*', (r) =>
        r
          .request()
          .url()
          .startsWith(BASE + '/') &&
        !(mode === 'no-images' && r.request().resourceType() === 'image')
          ? r.continue()
          : r.abort(),
      );
      for (const en of [false, true]) {
        const lang = en ? 'en' : 'zh',
          home = annual(en);
        const shot = (name) =>
          page.screenshot({
            path: SHOTS + '/' + lang + '-' + width + '-' + name + '.jpg',
            quality: 84,
          });
        await page.goto(BASE + home);
        assert.equal(
          await page.locator('#md-btn').getAttribute('href'),
          'https://github.com/frank890417/taiwan-md/blob/main/src/templates/impact.template.astro',
        );
        if (mode === 'scroll') {
          const fab = page.locator('#twmd-feedback .twmd-fb-fab');
          await fab.waitFor();
          await checkHits(fab);
          // Intercept activation inside this page. Never open an issue or send a report.
          await fab.evaluate((el) => {
            el.addEventListener(
              'click',
              (event) => {
                event.preventDefault();
                event.stopImmediatePropagation();
                el.dataset.hits = String(Number(el.dataset.hits || 0) + 1);
              },
              true,
            );
          });
          if (mobile) await fab.tap();
          else await fab.click();
          await fab.focus();
          await page.keyboard.press('Enter');
          assert.equal(await fab.getAttribute('data-hits'), '2');
          await page.evaluate(() => scrollTo(0, 0));
        }
        const scenes = page.locator('.review [data-scene]');
        assert.equal(await scenes.count(), 9);
        assert.equal(await page.locator('.review h1').count(), 1);
        for (const name of ['Zaious', 'aiwlulu'])
          assert((await scenes.first().innerText()).includes(name));
        assert(
          (await page.locator('.lead .action').boundingBox()).y <
            (mobile ? 800 : 850),
        );
        assert.deepEqual(
          await page
            .locator('.batch')
            .evaluateAll((rows) =>
              rows.map((row) => row.querySelectorAll('a[data-file]').length),
            ),
          [6, 13],
        );
        assert.equal(
          await page.locator('.batch').nth(1).locator('details').count(),
          9,
        );
        const rows = page.locator('#events li');
        assert.equal(await rows.count(), timeline.length);
        for (const [i, e] of timeline.entries())
          assert(
            (await rows.nth(i).textContent()).includes(
              en ? e.meaningEn : e.meaningZh,
            ),
          );
        assert.equal(await page.locator('[data-metric]').count(), 18);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        if (mode === 'scroll') await shot('00-opening');
        if (mode === 'no-images') {
          assert(
            await page
              .locator('.opening img')
              .evaluate((img) => img.complete && !img.naturalWidth),
          );
          assert(await page.locator('.fallback').isVisible());
          assert.equal(await page.locator('.fallback a').count(), 2);
          await shot('failure');
        }
        for (const [i, scene] of (await scenes.all()).entries()) {
          await scene.evaluate((n) => n.scrollIntoView());
          assert(await scene.locator('h1,h2').first().isVisible());
          const next = await scene.locator('.next').getAttribute('href');
          assert.equal(
            next,
            i === 8
              ? '#figures'
              : '#' + (await scenes.nth(i + 1).getAttribute('id')),
          );
          if (mode === 'scroll') {
            await page.waitForTimeout(250);
            await shot('0' + (i + 1));
            for (const control of await scene.locator('.foot a').all())
              await checkHits(control);
          } else if (mode === 'reduce' || mode === 'no-js')
            assert.equal(await scene.locator('[data-entered]').count(), 0);
        }
        if (mode === 'scroll') {
          await page.locator('#figures').evaluate((n) => n.scrollIntoView());
          await shot('10-figures');
          await page.locator('.files summary').first().click();
          assert(await page.locator('[data-file]').first().isVisible());
          for (const group of await page.locator('.month summary').all()) {
            await group.focus();
            await page.keyboard.press('Enter');
          }
          for (const row of await rows.all()) assert(await row.isVisible());
          await shot('expanded');
          const ids = [
            ...cards.map((c) => 'story-' + c.id),
            ...themes.map((t) => 'part-' + t),
            'timeline',
            ...(await page
              .locator('[data-metric],#events li')
              .evaluateAll((ns) => ns.map((n) => n.id))),
          ];
          for (const id of ids) {
            await page.evaluate((id) => (location.hash = id), id);
            assert(
              await page
                .locator('#' + id)
                .evaluate((el) => el.getBoundingClientRect().top >= 0),
              id,
            );
          }
          for (const n of [0, 2, 7]) {
            const scene = scenes.nth(n);
            const share = scene.locator('[data-share]').first();
            const href = await share.getAttribute('href');
            assert(href.startsWith(home));
            for (const part of [0, 0.5, 1]) {
              await scene.evaluate(
                (el, v) =>
                  scrollTo(
                    0,
                    scrollY +
                      el.getBoundingClientRect().top +
                      v * Math.max(0, el.offsetHeight - innerHeight),
                  ),
                part,
              );
              assert.deepEqual(
                await page
                  .locator('#md-btn,.twmd-fb-fab')
                  .evaluateAll((els) =>
                    els
                      .filter((e) => getComputedStyle(e).position === 'fixed')
                      .map((e) => e.className),
                  ),
                [],
              );
            }
            await checkHits(share);
            if (n === 0) await shot('share');
            if (mobile) await share.tap();
            else await share.click();
            await page.waitForURL(BASE + href);
            await page.locator('.foot a').first().click();
            await page.waitForURL(
              BASE + home + '#story-' + href.split('/').at(-2),
            );
            await share.focus();
            if (!mobile) {
              await page.keyboard.press('Tab');
              await page.keyboard.press('Shift+Tab');
              assert(
                await share.evaluate(
                  (el) => getComputedStyle(el).outlineStyle !== 'none',
                ),
              );
            }
            assert(await share.evaluate((el) => document.activeElement === el));
            await page.keyboard.press('Enter');
            await page.waitForURL(BASE + href);
            await page.goto(BASE + home);
          }
          await page.setViewportSize({
            width: Math.floor(width / 2),
            height: mobile ? 422 : 450,
          });
          assert(
            await page
              .locator('.review')
              .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
            '200%',
          );
          await page.setViewportSize({ width, height: mobile ? 844 : 900 });
          await page.evaluate(() => scrollTo(0, 0));
          await page.screenshot({
            fullPage: true,
            path: SHOTS + '/' + lang + '-' + width + '-full.jpg',
            quality: 80,
          });
        }
        console.log(width, lang, mode, '9 scenes, 19 files, 18 events OK');
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
