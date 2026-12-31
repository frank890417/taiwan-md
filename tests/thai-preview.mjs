// Run against a local build with BASE set to its preview origin.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = new URL(process.env.BASE);
assert.ok(['127.0.0.1', 'localhost'].includes(base.hostname));
const shots = 'reports/babel/th-shots';
await mkdir(shots, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      reducedMotion: 'reduce',
    });
    await page.route('**/*', (route) =>
      new URL(route.request().url()).origin === base.origin
        ? route.continue()
        : route.abort(),
    );
    const open = async (path) => {
      const response = await page.goto(new URL(path, base).href, {
        waitUntil: 'domcontentloaded',
      });
      assert.equal(response.status(), 200, path);
      await page.locator('[data-lang-toggle]').click();
    };
    const thai = page.locator('[data-lang-menu] a[lang="th"]');
    const shot = async (name) => {
      await page.screenshot({
        path: `${shots}/${width}-${name}.png`,
        animations: 'disabled',
      });
    };
    let mapHref;
    for (const [zh, target] of [
      ['/', '/th'],
      ['/lifestyle/LINE/', '/th/lifestyle/line-app-in-taiwan'],
      ['/culture/伊斯蘭教在台灣/', '/th/culture/islam-in-taiwan'],
      ['/history/戒嚴時期/', '/th/history/martial-law-era'],
      ['/people/施明德/', '/th/people/shih-ming-te'],
    ]) {
      await open(zh);
      const originalTitle = await page.title();
      await thai.waitFor({ state: 'visible', timeout: 5000 });
      if (zh === '/') await shot('menu');
      const [response] = await Promise.all([
        page.waitForResponse(
          (r) =>
            r.request().isNavigationRequest() && r.frame() === page.mainFrame(),
        ),
        page.waitForURL((url) => url.pathname.replace(/\/$/, '') === target, {
          waitUntil: 'domcontentloaded',
        }),
        thai.click(),
      ]);
      assert.equal(response.status(), 200);
      assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), target);
      assert.equal(await page.locator('html').getAttribute('lang'), 'th');
      assert.match(await page.locator('#main-content').innerText(), /[ก-ฮ]/);
      if (zh === '/') {
        mapHref = await page
          .locator('a.nav-link[href="/map"], a.nav-link[href="/map/"]')
          .first()
          .getAttribute('href');
        assert.equal(await page.locator('a[href^="/th/map"]').count(), 0);
      } else {
        const back = await page
          .locator('[data-lang-menu] a[lang="zh-TW"]')
          .getAttribute('href');
        assert.equal(
          decodeURIComponent(back).replace(/\/$/, ''),
          zh.slice(0, -1),
        );
      }
      await shot(target.split('/').pop());
      await page.locator('[data-lang-toggle]').click();
      await Promise.all([
        page.waitForURL((url) => decodeURIComponent(url.pathname) === zh, {
          waitUntil: 'domcontentloaded',
        }),
        page.locator('[data-lang-menu] a[lang="zh-TW"]').click(),
      ]);
      assert.equal(await page.title(), originalTitle);
      console.log(width, target, response.status(), 'round trip OK');
    }
    for (const path of ['/food/刈包/', mapHref]) {
      await open(path);
      assert.match(
        await page.title(),
        path.startsWith('/food/') ? /刈包/ : /地圖/,
      );
      await page.locator('[data-lang-menu]').waitFor({ state: 'visible' });
      assert.equal(await thai.count(), 0);
      assert.equal(await page.locator('link[hreflang="th"]').count(), 0);
      if (path.startsWith('/food/')) await shot('missing');
      console.log(width, path, 'no Thai link or alternate');
    }
    await page.close();
  }
} finally {
  await browser.close();
}
