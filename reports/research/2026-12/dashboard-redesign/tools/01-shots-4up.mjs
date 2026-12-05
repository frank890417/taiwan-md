import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
const out =
  '/Users/cheyuwu/Projects/taiwan-md/reports/research/2026-12/dashboard-redesign/screens';
const combos = [
  { w: 1440, h: 900, scheme: 'light', name: 'desktop-1440-light' },
  { w: 1440, h: 900, scheme: 'dark', name: 'desktop-1440-dark' },
  { w: 390, h: 844, scheme: 'light', name: 'mobile-390-light', mobile: true },
  { w: 390, h: 844, scheme: 'dark', name: 'mobile-390-dark', mobile: true },
];
const browser = await chromium.launch();
for (const c of combos) {
  const ctx = await browser.newContext({
    viewport: { width: c.w, height: c.h },
    colorScheme: c.scheme,
    deviceScaleFactor: 1,
    isMobile: !!c.mobile,
    hasTouch: !!c.mobile,
  });
  const page = await ctx.newPage();
  const t0 = Date.now();
  await page.goto('https://taiwan.md/dashboard/', {
    waitUntil: 'networkidle',
    timeout: 90000,
  });
  await page.waitForTimeout(4000);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: `${out}/${c.name}-fold.png` });
  await page.screenshot({
    path: `${out}/${c.name}-full.jpg`,
    fullPage: true,
    type: 'jpeg',
    quality: 60,
  });
  console.log(c.name, 'scrollHeight', h, 'ms', Date.now() - t0);
  await ctx.close();
}
await browser.close();
