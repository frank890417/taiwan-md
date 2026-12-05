import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
const out =
  '/Users/cheyuwu/Projects/taiwan-md/reports/research/2026-12/dashboard-redesign/screens/sections';
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();
await page.goto('https://taiwan.md/dashboard/', {
  waitUntil: 'networkidle',
  timeout: 90000,
});
await page.waitForTimeout(3000);
for (const id of ['registry', 'translation', 'i18n-ui-coverage', 'vitals']) {
  const el = page.locator('#' + id);
  await el.scrollIntoViewIfNeeded();
  await page.screenshot({
    path: `${out}/m390-${id}-viewport.jpg`,
    type: 'jpeg',
    quality: 60,
  });
}
const w = await page.evaluate(() => ({
  docW: document.documentElement.scrollWidth,
  overflow: [...document.querySelectorAll('table')].map((t) => ({
    tw: t.scrollWidth,
    pw: t.parentElement.clientWidth,
    sec: t.closest('section')?.id,
  })),
}));
console.log(JSON.stringify(w));
await browser.close();
