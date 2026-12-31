// Year-in-review cards and share pages. Run against a local site with BASE set
// (astro dev, or a preview of a build).
import {
  cards,
  timeline,
  annual,
  imagePath,
} from '../src/utils/impact/review.mjs';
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
    const copy = card[en ? 'en' : 'zh'];
    for (const [key, value] of [
      ['og:image', 'https://taiwan.md' + image],
      // dev server puts its own origin in og:url; builds use https://taiwan.md
      ['og:url', path],
      ['og:description', copy.share],
    ]) {
      const tags = html.match(
        new RegExp('<meta property="' + key + '"[^>]*>', 'g'),
      );
      assert.equal(tags?.length, 1, key);
      const content = tags[0]
        .match(/content="([^"]*)"/)[1]
        .replace(
          /&(quot|#34|#39|lt|gt|amp);/g,
          (_, e) =>
            ({ quot: '"', '#34': '"', '#39': "'", lt: '<', gt: '>', amp: '&' })[
              e
            ],
        );
      if (key === 'og:url') assert(content.endsWith(path), content);
      else assert.equal(content, value, key);
    }
    const png = await fetch(base + image);
    assert.equal(png.status, 200);
    const bytes = Buffer.from(await png.arrayBuffer());
    const { width, height } = await sharp(bytes).metadata();
    assert.deepEqual([width, height], [1200, 630]);
    images.add(bytes.toString('base64'));
  }
  // Vite rewrites unknown HTML requests to the site homepage. Probe the
  // static resource directly without opting into its SPA fallback.
  const missing = await fetch(base + home + 'no-such-card/index.html', {
    headers: { Accept: 'application/octet-stream' },
  });
  assert.equal(missing.status, 404);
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
      const sections = page.locator('[data-scene]');
      assert.equal(await sections.count(), 9);
      assert.equal(await page.locator('[data-share]').count(), cards.length);
      // every in-page link in the cards lands on an element that exists
      const dangling = await page.evaluate(() =>
        [...document.querySelectorAll('.review a[href*="#"]')]
          .filter((a) => a.pathname === location.pathname)
          .map((a) => decodeURIComponent(a.hash.slice(1)))
          .filter((id) => !document.getElementById(id)),
      );
      assert.deepEqual(dangling, []);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (width === 390)
        assert.equal(
          await page
            .locator('.batch')
            .first()
            .evaluate((n) => getComputedStyle(n).animationName),
          'none',
        );
      await sections.first().screenshot({
        path: out + '/' + width + '-' + (en ? 'en' : 'zh') + '.png',
      });
      if (width === 390 && timeline.length) {
        const details = page.locator('#timeline details').first();
        await details.locator('summary').focus();
        if (await details.evaluate((n) => n.open)) {
          await page.keyboard.press('Enter');
          assert(!(await details.evaluate((n) => n.open)));
        }
        await page.keyboard.press('Enter');
        assert(await details.evaluate((n) => n.open));
        assert.equal(
          await page.locator('#timeline li').count(),
          timeline.length,
        );
      }
      if (width === 390)
        for (const { id } of cards) {
          const section = page.locator('#story-' + id);
          const link = page.locator('[data-share="' + id + '"]');
          await link.focus();
          await page.keyboard.press('Enter');
          await page.waitForURL(base + home + id + '/');
          assert.equal(await sections.count(), 1);
          await page.locator('.review .top a').click();
          await page.waitForURL(base + annual(!en) + id + '/');
          await page.locator('.review .foot a').first().click();
          await page.waitForURL(base + annual(!en) + '#story-' + id);
          const toggle = section
            .locator('xpath=ancestor-or-self::section')
            .locator('.top a');
          const target = await toggle.getAttribute('href');
          await toggle.click();
          await page.waitForURL(base + target);
          assert(
            // lands just below the sticky site header, not hidden under it
            await section.evaluate((n) => {
              const top = n.getBoundingClientRect().top;
              const bar = document.getElementById('main-header');
              const bottom = bar?.getBoundingClientRect().bottom ?? 0;
              return top >= bottom - 1 && top < bottom + 40;
            }),
            id,
          );
        }
      console.log(width, home, 'OK');
    }
  }
} finally {
  await browser.close();
}
