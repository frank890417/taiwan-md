import assert from 'node:assert/strict';
import { mkdtemp } from 'node:fs/promises';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = await import(
  process.env.PW_CORE
    ? pathToFileURL(resolve(process.env.PW_CORE, 'index.mjs')).href
    : 'playwright'
);

const target = process.argv[2];
assert.ok(['chromium', 'edge'].includes(target));
const extension = fileURLToPath(
  new URL(`../build/${target}/`, import.meta.url),
);
const shots = fileURLToPath(new URL('./shots/', import.meta.url));
const profile = await mkdtemp(resolve(tmpdir(), 'terminology-store-'));
const viewport = { width: 1280, height: 800 };
const context = await chromium.launchPersistentContext(profile, {
  channel: target === 'edge' ? 'msedge' : 'chromium',
  viewport,
  locale: 'zh-TW',
  deviceScaleFactor: 1,
  args: [
    '--use-mock-keychain',
    '--disable-background-networking',
    `--disable-extensions-except=${extension}`,
    `--load-extension=${extension}`,
  ],
  timeout: 15000,
});
try {
  const cdp = await context.newCDPSession(context.pages()[0]);
  const { product } = await cdp.send('Browser.getVersion');
  const userAgent = await context
    .pages()[0]
    .evaluate(() => navigator.userAgent);
  if (target === 'edge') assert.match(userAgent, / Edg\//);
  console.log(target, product, userAgent);
  const base = process.env.BASE;
  assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
  const page = context.pages()[0];
  await context.route('**/*', (route) =>
    route
      .request()
      .url()
      .startsWith(base + '/')
      ? route.continue()
      : route.abort(),
  );
  await page.goto(base + '/demo.html');
  // 標示畫在文字上，沒有元素可選，改從 CSS.highlights 讀位置。
  const find = () =>
    page.evaluate(() =>
      [...CSS.highlights].flatMap(([, set]) =>
        [...set].map(({ startContainer, startOffset, endOffset }) => {
          const range = document.createRange();
          range.setStart(startContainer, startOffset);
          range.setEnd(startContainer, endOffset);
          const r = range.getBoundingClientRect();
          return {
            word: String(range),
            skipped: !!startContainer.parentElement.closest('blockquote,code'),
            x: r.left + r.width / 2,
            y: r.top + r.height / 2,
          };
        }),
      ),
    );
  let found = [];
  for (let i = 0; i < 40 && !found.length; i++) {
    await page.waitForTimeout(100);
    found = await find();
  }
  const marks = found.length;
  assert.equal(marks, 2);
  assert.ok(found.every((hit) => !hit.skipped));
  await page.screenshot({ path: resolve(shots, `${target}-mark.png`) });
  const { x, y } = found.find((hit) => hit.word === '服務器');
  await page.mouse.move(x, y);
  const tip = page.locator('html > div[style*="2147483647"]');
  await tip.waitFor();
  await page.screenshot({ path: resolve(shots, `${target}-context.png`) });
  await page.keyboard.press('Escape');
  await tip.waitFor({ state: 'detached' });
  console.log(
    `PASS ${target}: ${marks} terms marked, quote/code skipped, hover/Escape passed, 2 screenshots (1280×800)`,
  );
} finally {
  await context.close();
}
