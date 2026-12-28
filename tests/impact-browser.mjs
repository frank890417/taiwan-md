import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
fs.mkdirSync(process.env.TMPDIR + '/impact-shots', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  const base = process.env.BASE;
  await page.route('**/*', (r) =>
    r.request().url().startsWith(base) ? r.continue() : r.abort(),
  );
  for (const width of [390, 1440, 1920])
    for (const prefix of ['/', '/en/'])
      for (const year of ['', '2026/']) {
        await page.setViewportSize({ width, height: 900 });
        const path = prefix + 'impact/' + year;
        assert.equal((await page.goto(base + path)).status(), 200);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await page.screenshot({
          path:
            process.env.TMPDIR +
            '/impact-shots/' +
            width +
            path.replaceAll('/', '-') +
            '.png',
          fullPage: true,
        });
        if (year) {
          assert(await page.locator('.count').first().isVisible());
          // 語言名不可從字中間斷行，也不可超出自己的欄
          const broken = await page.evaluate(() =>
            [...document.querySelectorAll('[data-language] > span')]
              .filter(
                (s) =>
                  s.getClientRects().length > 1 ||
                  s.getBoundingClientRect().height >
                    parseFloat(getComputedStyle(s).lineHeight) * 1.5 ||
                  s.scrollWidth > s.clientWidth + 1,
              )
              .map((s) => s.textContent),
          );
          assert.deepEqual(broken, [], 'language names wrap');
          await page.locator('.toggle input').check();
          assert(await page.locator('.ratio').first().isVisible());
          const help = page.locator('#search_impressions .inc-help');
          const panel = help.locator('.inc-help-panel');
          assert(!(await panel.isVisible()));
          await help.locator('summary').click();
          assert(await panel.isVisible());
          const box = await panel.boundingBox();
          assert(box.x >= 0 && box.x + box.width <= width, 'ⓘ panel inside');
          await page.screenshot({
            path:
              process.env.TMPDIR +
              '/impact-shots/' +
              width +
              path.replaceAll('/', '-') +
              'help.png',
          });
          // the 2026 page opens with the review, so the report title is an h2 there
          await page.locator('.impact header :is(h1, h2)').first().click();
          assert(!(await panel.isVisible()));
          const cols = await page.evaluate(
            () =>
              getComputedStyle(
                document.querySelector('#reach .metrics'),
              ).gridTemplateColumns.split(' ').length,
          );
          assert.equal(cols, width < 1200 ? 2 : 4, 'reach columns');
          await page.locator('a[href="#reach"]').click();
          assert(page.url().endsWith('#reach'));
        }
        await page.locator('[data-switch]').click();
        await page.waitForURL(
          base + (prefix === '/' ? '/en/' : '/') + 'impact/' + year,
        );
        console.log(width, path, 'OK');
      }
} finally {
  await browser.close();
}
