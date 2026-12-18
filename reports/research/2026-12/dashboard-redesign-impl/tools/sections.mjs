// 逐段截圖：node sections.mjs <baseUrl> <outDir> <tag> [path]
import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
const [base, out, tag, path = '/dashboard/'] = process.argv.slice(2);
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 0.6,
  locale: 'zh-TW',
});
const page = await ctx.newPage();
await page.goto(base + path, { waitUntil: 'networkidle', timeout: 120000 });
await page.waitForTimeout(3500);
const ids = await page.evaluate(() =>
  [
    ...document.querySelectorAll(
      'section[id], .section[id], div.dashboard-section[id]',
    ),
  ].map((s) => s.id),
);
let i = 0;
for (const id of ids) {
  i++;
  const el = page.locator(`[id="${id}"]`).first();
  try {
    await el.screenshot({
      path: `${out}/${tag}-sec-${String(i).padStart(2, '0')}-${id}.png`,
    });
  } catch (e) {
    console.log('skip', id, String(e).slice(0, 80));
  }
}
console.log(ids.join(','));
await browser.close();
