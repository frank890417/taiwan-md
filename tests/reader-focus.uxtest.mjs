// Run against a local Astro dev server: node tests/reader-focus.uxtest.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = new URL(process.env.TEST_ORIGIN || 'http://127.0.0.1:4321')
  .origin;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort(),
  );
  const url = origin + '/food/三峽茶/';
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const toggle = page.locator('#reader-settings-toggle');
  const focus = page.locator('[data-rs-focus]');
  const article = page.locator('article[data-pagefind-body]');
  const toc = page.locator('[data-article-toc]');
  const side = page.locator('[data-article-sidebar]');
  await article.waitFor({ state: 'visible' });
  await toggle.click();
  assert(await focus.isVisible());
  assert((await toc.isVisible()) && (await side.isVisible()));
  const before = await article.boundingBox();
  await focus.press('Space');
  assert(await focus.isChecked());
  assert(!(await toc.isVisible()) && !(await side.isVisible()));
  const after = await article.boundingBox();
  assert(after.width > before.width);
  assert(Math.abs(after.x + after.width / 2 - 720) < 12);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await article.waitFor({ state: 'visible' });
  assert(!(await toc.isVisible()) && !(await side.isVisible()));
  await page.setViewportSize({ width: 390, height: 650 });
  await toggle.click();
  assert(
    !(await focus.isVisible()) &&
      !(await toc.isVisible()) &&
      (await side.isVisible()),
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.setViewportSize({ width: 1023, height: 540 });
  assert(!(await focus.isVisible()) && (await side.isVisible()));
  await page.setViewportSize({ width: 1024, height: 540 });
  assert((await focus.isVisible()) && (await focus.isChecked()));
  assert(!(await side.isVisible()));
  await page.setViewportSize({ width: 1440, height: 900 });
  await focus.uncheck();
  assert((await toc.isVisible()) && (await side.isVisible()));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await article.waitFor({ state: 'visible' });
  assert((await toc.isVisible()) && (await side.isVisible()));

  await toggle.click();
  await focus.check();
  await page.goto(url + '?shot=1', { waitUntil: 'domcontentloaded' });
  assert.equal(
    await page.locator('html').getAttribute('data-reader-focus'),
    null,
  );
  await page.goto(origin + '/food/', { waitUntil: 'domcontentloaded' });
  await toggle.click();
  assert.equal(await focus.count(), 1);
  assert(!(await focus.isVisible()));

  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('storage blocked');
      },
    });
  });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await article.waitFor({ state: 'visible' });
  await toggle.click();
  await focus.check();
  assert(!(await toc.isVisible()) && !(await side.isVisible()));
  await focus.uncheck();
  assert((await toc.isVisible()) && (await side.isVisible()));
} finally {
  await browser.close();
}
