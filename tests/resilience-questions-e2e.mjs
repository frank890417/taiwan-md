// BASE 指向本機靜態站。可選 SHOTS 保存首屏與通勤題截圖；CHROMIUM_PATH 可指定瀏覽器。
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { hubFor } from '../src/data/resilience/hub.ts';
import { QUESTIONS } from '../src/data/resilience/questions.ts';
import { introFor, INTRO_SOURCES } from '../src/data/resilience/intro.ts';
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT || 'playwright',
);
const base = new URL(process.env.BASE);
assert.ok(['127.0.0.1', 'localhost'].includes(base.hostname));
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });
const legacy =
  'top axes axes-h numbers numbers-h timeline timeline-h regions regions-h articles articles-h reading reading-h foot-h axis-people axis-supplies axis-energy axis-care axis-network axis-transport chart-exports chart-power chart-food chart-microwave chart-volunteers chart-factcheck chart-defence region-islands region-north region-central region-south region-east region-abroad part-overview part-services part-defence-economy part-history part-abroad part-information'.split(
    ' ',
  );
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  for (const en of [false, true]) {
    const lang = en ? 'en' : 'zh';
    const { ARTICLES, PARTS } = hubFor(en ? 'en' : 'zh-TW');
    const articlePath = (no) => {
      const [folder, slug] = ARTICLES.find((a) => a.no === no).file.split('/');
      return (en ? '/en/' : '/') + folder.toLowerCase() + '/' + slug + '/';
    };
    const url = new URL(en ? '/en/resilience/' : '/resilience/', base);
    for (const [width, height, js] of [
      [390, 844, true],
      [820, 1180, true],
      [1440, 900, true],
      [390, 844, false],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        javaScriptEnabled: js,
        reducedMotion: 'reduce',
      });
      await page.route('**/*', (route) =>
        new URL(route.request().url()).origin === base.origin
          ? route.continue()
          : route.abort(),
      );
      assert.equal((await page.goto(url.href)).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      const shot = async (name) => {
        if (shots)
          await page.screenshot({
            path:
              shots +
              '/' +
              lang +
              '-' +
              width +
              (js ? '' : '-noscript') +
              '-' +
              name +
              '.png',
          });
      };
      await shot('menu');
      const menu = page.locator('.rz-menu a');
      assert.equal(await menu.count(), 7);
      // 頁首之後先是專題開場，再接七問：開場標題在第一屏，橋接連結指向七問。
      const intro = introFor(en ? 'en' : 'zh-TW');
      assert.ok(
        (await page.locator('#rz-open-title').boundingBox()).y < height,
      );
      assert.equal(
        (await page.locator('#rz-open-title').innerText()).trim(),
        intro.title,
      );
      assert.equal(
        await page.locator('.rz-open-go').getAttribute('href'),
        '#questions',
      );
      assert.deepEqual(
        await page.evaluate(() =>
          ['.rz-eyebrow', '#intro', '#questions'].map((sel, i, all) =>
            i === 0
              ? true
              : !!(
                  document
                    .querySelector(all[i - 1])
                    .compareDocumentPosition(document.querySelector(sel)) &
                  Node.DOCUMENT_POSITION_FOLLOWING
                ),
          ),
        ),
        [true, true, true],
      );
      const broken = await page.evaluate(() =>
        [...document.querySelectorAll('.rz a[href^="#"]')]
          .filter((a) => !document.getElementById(a.hash.slice(1)))
          .map((a) => a.hash),
      );
      assert.deepEqual(broken, []);
      const overflow = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            'html,.rz-open-cards,.rz-open-bridge,.rz-open-sources,.rz-menu,.rz-answer,.rz-action,.rz-answer>div',
          ),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.className),
      );
      assert.deepEqual(overflow, []);
      if (!js) {
        assert.deepEqual(
          await page
            .locator('.rz-card')
            .evaluateAll((as) => as.map((a) => a.getAttribute('href'))),
          PARTS.flatMap((p) => p.articles).map(articlePath),
        );
        assert.equal(
          await page
            .locator('#chart-defence .rz-chart-link')
            .getAttribute('href'),
          articlePath(11),
        );
        for (const id of legacy)
          assert.equal(
            await page.locator('.rz#' + id + ',.rz #' + id).count(),
            1,
            id,
          );
        for (const [sel, count] of Object.entries({
          '.rz-card': 15,
          '.rz-axis': 6,
          '.rz-chart': 7,
          '.rz-ev': 13,
          '.rz-region': 6,
          '.rz-notes li': 5,
          '.rz-extras a': en ? 8 : 9,
          '.rz-sources a': 18,
          '.rz-answer-fig img': 7,
          '.rz-qcard img': 7,
          '.rz-open-card': 4,
          '.rz-open-sources li': INTRO_SOURCES.length,
        }))
          assert.equal(await page.locator(sel).count(), count, sel);
        if (!en)
          assert.equal(
            await page
              .getByRole('link', { name: '豪豬法案與美台軍售', exact: true })
              .count(),
            1,
          );
        const paths = new Set(
          await page
            .locator('.rz a[href^="/"]')
            .evaluateAll((as) => as.map((a) => a.getAttribute('href'))),
        );
        for (const path of paths) {
          const [route, hash] = path.split('#');
          const r = await page.request.get(new URL(route, base).href, {
            maxRedirects: 0,
          });
          assert.equal(r.status(), 200, path);
          if (hash)
            assert.ok((await r.text()).includes('id="' + hash + '"'), path);
          await r.dispose();
        }
        console.log(
          lang,
          'legacy=' + legacy.length,
          'local=' + paths.size,
          'sources=18',
        );
      }
      for (const [i, q] of QUESTIONS.entries()) {
        const target = page.locator('#ask-' + q.id);
        await menu.nth(i).click();
        await page.waitForURL('**/#ask-' + q.id);
        await page.waitForFunction(
          (id) => {
            const y = document.getElementById(id).getBoundingClientRect().top;
            return y >= 0 && y < 180;
          },
          'ask-' + q.id,
          { timeout: 4000 },
        );
        for (const key of ['question', 'answer', 'fact', 'impact', 'action'])
          assert.ok(
            (await target.innerText()).includes(q[lang][key]),
            q.id + ' ' + key,
          );
        assert.deepEqual(
          await target
            .locator('.rz-sources a')
            .evaluateAll((as) => as.map((a) => a.getAttribute('href'))),
          q.sources.map((s) => s.url),
        );
        // 配圖的出處連到 Commons 原頁，授權寫在圖說裡
        const caption = target.locator('.rz-answer-fig figcaption');
        assert.equal(
          await caption.locator('a').getAttribute('href'),
          q.photo.url,
        );
        assert.ok((await caption.innerText()).includes(q.photo.license));
        const related = await target
          .locator('.rz-action a')
          .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
        assert.deepEqual(
          related.slice(0, q.articles.length),
          q.articles.map(articlePath),
        );
        assert.equal(related.at(-1), '#' + q.target);
        if (en)
          assert.ok(
            related.slice(0, -1).every((path) => path.startsWith('/en/')),
          );
        if (q.id === 'bus') await shot('bus');
        await target.locator('.rz-return').click();
        await page.waitForURL('**/#questions');
      }
      console.log(lang, width, 'JS=' + js, '7/7, overflow=0, broken anchors=0');
      await page.close();
    }
  }
} finally {
  await browser.close();
}
