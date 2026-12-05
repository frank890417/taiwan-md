import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
import fs from 'fs';
const out =
  '/Users/cheyuwu/Projects/taiwan-md/reports/research/2026-12/dashboard-redesign/screens/sections';
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 0.6,
});
const page = await ctx.newPage();
await page.goto('https://taiwan.md/dashboard/', {
  waitUntil: 'networkidle',
  timeout: 90000,
});
await page.waitForTimeout(3000);
const ids = await page.evaluate(() =>
  [
    ...document.querySelectorAll(
      '.dashboard-sections > section, .dashboard-sections > div',
    ),
  ]
    .map((s) => s.id)
    .filter(Boolean),
);
for (const [i, id] of ids.entries()) {
  const el = page.locator('#' + id);
  await el.screenshot({
    path: `${out}/${String(i + 1).padStart(2, '0')}-${id}.jpg`,
    type: 'jpeg',
    quality: 55,
  });
}
const text = await page.evaluate(() => {
  const parts = [];
  for (const s of document.querySelectorAll(
    '.dashboard-sections > section, .dashboard-sections > div',
  )) {
    let t = s.innerText.replace(/\n{2,}/g, '\n');
    // trim registry rows
    if (s.id === 'registry')
      t = t.split('\n').slice(0, 60).join('\n') + '\n…(rows trimmed)';
    parts.push(`\n===== #${s.id} =====\n` + t);
  }
  return parts.join('\n');
});
fs.writeFileSync(
  '/Users/cheyuwu/Projects/taiwan-md/reports/research/2026-12/dashboard-redesign/live-page-text-2026-12-05.txt',
  text,
);
console.log(ids.join(','), text.length);
await browser.close();
