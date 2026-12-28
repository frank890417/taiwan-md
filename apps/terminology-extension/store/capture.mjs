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
  const term = page
    .getByText('服務器', { exact: true })
    .and(page.locator('[data-twmd-term]'));
  await term.waitFor();
  const marks = await page.locator('article [data-twmd-term]').count();
  assert.equal(marks, 2);
  assert.equal(await page.locator('blockquote [data-twmd-term]').count(), 0);
  assert.equal(await page.locator('code [data-twmd-term]').count(), 0);
  await page.screenshot({ path: resolve(shots, `${target}-mark.png`) });
  await term.focus();
  const tip = page.locator('body > div[style*="2147483647"]');
  await tip.waitFor();
  await page.screenshot({ path: resolve(shots, `${target}-context.png`) });
  await page.keyboard.press('Enter');
  assert.equal(await tip.evaluate((el) => el === document.activeElement), true);
  await page.keyboard.press('Escape');
  await tip.waitFor({ state: 'detached' });
  console.log(
    `PASS ${target}: ${marks} terms marked, quote/code skipped, focus/Enter/Escape passed, 2 screenshots (1280×800)`,
  );
} finally {
  await context.close();
}
