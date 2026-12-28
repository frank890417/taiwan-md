import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const before = process.argv[2] === 'before';
const dir = process.env.SHOTS;
assert(dir && process.env.BASE);
await mkdir(dir, { recursive: true });
const engine = process.env.ENGINE || 'chromium';
const browser = await createRequire(import.meta.url)(
  process.env.PW_CORE || 'playwright',
)[engine].launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
try {
  for (const [width, height] of [
    [390, 844],
    [1440, 900],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      colorScheme: 'light',
    });
    await page.route('**/*', (r) =>
      new URL(r.request().url()).origin === process.env.BASE
        ? r.continue()
        : r.abort(),
    );
    const go = async (path) => {
      const response = await page.goto(process.env.BASE + path, {
        timeout: 120000,
      });
      assert.equal(response.status(), 200, path);
      await page.evaluate(() => document.fonts.ready);
    };
    const fits = async () => {
      const overflow = await page.evaluate(() =>
        [
          document.documentElement,
          ...document.querySelectorAll(
            'main :is(.ti-hit,.td-main,.td-side,.comparison,.ti-grid,.ti-field,.wrap)',
          ),
        ]
          .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.className || el.tagName),
      );
      assert.deepEqual(overflow, [], page.url());
    };
    const shot = async (name) => {
      const path =
        dir +
        '/' +
        (before ? 'before' : 'after') +
        '-' +
        width +
        '-' +
        name +
        '.png';
      await page.screenshot({ path, animations: 'disabled' });
      console.log(path);
      if (!before) await fits();
    };
    for (const lang of ['zh', 'en']) {
      const root = (lang === 'zh' ? '' : '/en') + '/terminology/';
      await go(root);
      await shot(lang + '-index');
      if (!before) {
        if (width < 900) await page.locator('.ti-toggle').press('Enter');
        const filters = page.locator('.ti-opt[data-type]');
        assert.equal(await filters.count(), 6);
        await page.locator('.ti-opt[data-type="C"]').press('Enter');
        const active = page.locator('#ti-active [data-drop="type"]');
        await active.waitFor();
        assert.match(await active.innerText(), /^C · .+/);
        await active.press('Enter');
        const input = page.locator('#term-search');
        await input.fill('陣頭');
        const inline = page
          .locator('#ti-results summary')
          .filter({ hasText: '陣頭' })
          .first();
        await inline.waitFor();
        await inline.press('Enter');
        assert(await inline.evaluate((el) => el.parentNode.open));
        await fits();
        await input.fill('耳返');
        const target = page
          .locator('#ti-results a.ti-hit')
          .filter({ hasText: '耳返' })
          .first();
        await target.waitFor();
        assert.equal(
          decodeURIComponent(await target.getAttribute('href')),
          root + '耳返/',
        );
        await target.press('Enter');
        await page.waitForURL(
          (url) => decodeURIComponent(url.pathname) === root + '耳返/',
        );
        await page.waitForLoadState('load');
        await page.evaluate(() => document.fonts.ready);
        await shot(lang + '-耳返');
        if (lang === 'en')
          assert(
            (await page
              .locator('section small')
              .filter({ hasText: 'Original Chinese' })
              .count()) > 0,
          );
        assert.equal(
          await page.locator('.comparison dt').count(),
          lang === 'en' ? 2 : 3,
        );
        await go(root + 'lingdao/');
        for (const region of ['cn', 'tw', 'hk']) {
          const icon = page.locator(
            '.comparison img[src="/icons/term-' + region + '.svg"]',
          );
          assert(
            await icon.evaluate(
              (el) =>
                el.naturalWidth > 0 &&
                el.parentNode.textContent.trim().length > 0,
            ),
          );
        }
        await fits();
        await page.setViewportSize({ width: 320, height: 720 });
        for (const path of [root + '內耗/', root + '耳返/', root]) {
          await go(path);
          for (const mode of ['light', 'dark']) {
            await page.evaluate(
              (theme) => (document.documentElement.dataset.theme = theme),
              mode,
            );
            await fits();
          }
        }
        await page.setViewportSize({ width, height });
      } else if (lang === 'en') {
        await go(root + '?q=耳返');
        const row = page
          .locator('#ti-results summary')
          .filter({ hasText: '耳返' })
          .first();
        await row.click();
        await row.evaluate((el) => el.scrollIntoView({ block: 'center' }));
        await shot('en-expanded-耳返');
      } else {
        await go(root + '耳返/');
        await shot(lang + '-耳返');
      }
    }
    if (!before) {
      for (const lang of [
        'ja',
        'ko',
        'es',
        'fr',
        'vi',
        'id',
        'pt',
        'ar',
        'ru',
        'de',
        'hi',
      ]) {
        await go('/' + lang + '/terminology/');
        assert(await page.locator('#term-search').isVisible());
        await fits();
      }
      for (const path of [
        '/',
        '/en/',
        '/terminology/converter/',
        '/terminology/quiz/',
      ]) {
        await go(path);
        assert.equal(
          await page.locator('.ti-page,.en-term,.term-detail-page').count(),
          0,
        );
        await fits();
      }
      await go('/terminology/12-bits/');
      await page.waitForURL(
        (url) => decodeURIComponent(url.pathname) === '/terminology/12位元/',
      );
      console.log(engine, width, 'OK');
    }
    await page.close();
  }
} finally {
  await browser.close();
}
