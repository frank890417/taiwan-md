// Run against the local Astro dev server with IMPACT_PREVIEW=1 and BASE set.
import { cards, annual, imagePath } from '../src/utils/impact/review.mjs';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
const base = process.env.BASE;
assert.equal(new URL(base).hostname, '127.0.0.1');
const out = process.env.TMPDIR + '/review-shots';
await mkdir(out, { recursive: true });
const images = new Set();
for (const en of [false, true]) {
  const home = annual(en);
  for (const path of [
    home.replace('2026/', ''),
    home,
    ...cards.map((c) => home + c.id + '/'),
  ]) {
    const response = await fetch(base + path);
    const html = await response.text();
    assert.equal(response.status, 200, html.slice(0, 500));
    await mkdir(out + path, { recursive: true });
    await writeFile(out + path + 'index.html', html);
    const card = cards.find((c) => path === home + c.id + '/');
    if (!card) continue;
    const image = imagePath(card.id, en);
    for (const [key, value] of [
      ['og:image', image],
      ['og:url', path],
    ]) {
      const tags = html.match(
        new RegExp('<meta property="' + key + '"[^>]*>', 'g'),
      );
      assert.equal(tags?.length, 1, key);
      assert(tags[0].includes('https://taiwan.md' + value), tags[0]);
    }
    const png = await fetch(base + image);
    assert.equal(png.status, 200);
    const bytes = Buffer.from(await png.arrayBuffer());
    const { width, height } = await sharp(bytes).metadata();
    assert.deepEqual([width, height], [1200, 630]);
    images.add(bytes.toString('base64'));
  }
  console.log(home, 'raw HTML + OG OK');
}
assert.equal(images.size, cards.length * 2);
execFileSync(process.execPath, ['tests/impact-static.mjs', out], {
  stdio: 'inherit',
});
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  await page.route('**/*', (r) =>
    r
      .request()
      .url()
      .startsWith(base + '/')
      ? r.continue()
      : r.abort(),
  );
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({
      reducedMotion: width === 390 ? 'reduce' : 'no-preference',
    });
    for (const en of [false, true]) {
      const home = annual(en);
      await page.goto(base + home);
      const sections = page.locator('[data-story]');
      assert.equal(await sections.count(), cards.length);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (width === 390)
        assert.equal(
          await page
            .locator('.answer')
            .first()
            .evaluate((n) => getComputedStyle(n).animationName),
          'none',
        );
      await sections
        .first()
        .screenshot({
          path: out + '/' + width + '-' + (en ? 'en' : 'zh') + '.png',
        });
      if (width === 390)
        for (const { id } of cards) {
          const section = page.locator('#story-' + id);
          const link = section.locator('[data-share]');
          await link.focus();
          await page.keyboard.press('Enter');
          await page.waitForURL(base + home + id + '/');
          assert.equal(await sections.count(), 1);
          await page.locator('.review .top a').click();
          await page.waitForURL(base + annual(!en) + id + '/');
          await page.locator('.review .foot a').first().click();
          await page.waitForURL(base + annual(!en) + '#story-' + id);
          await section.locator('.top a').click();
          await page.waitForURL(base + home + '#story-' + id);
          assert(
            await section.evaluate(
              (n) => Math.abs(n.getBoundingClientRect().top) < 110,
            ),
          );
        }
      console.log(width, home, 'OK');
    }
  }
} finally {
  await browser.close();
}
