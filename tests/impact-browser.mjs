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
  for (const width of [390, 1440])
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
          await page.locator('.toggle input').check();
          assert(await page.locator('.ratio').first().isVisible());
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
