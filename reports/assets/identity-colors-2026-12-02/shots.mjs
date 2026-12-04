// usage: node shots.mjs <baseURL> <outDir> <tag>
import { chromium } from 'playwright';
import fs from 'node:fs';
const [base, out, tag] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const pages = [
  ['home', '/'],
  ['article', '/music/%E5%BC%B5%E6%87%B8%E8%88%87%E5%AE%89%E6%BA%A5/'],
  ['category', '/history/'],
  ['data', '/data/'],
  ['terminology', '/terminology/'],
  ['dashboard', '/dashboard/'],
  ['about', '/about/'],
];
const browser = await chromium.launch();
for (const theme of ['light', 'dark']) {
  for (const w of [1440, 390]) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: w === 390 ? 844 : 900 },
      deviceScaleFactor: 1,
    });
    await ctx.addInitScript((t) => {
      try {
        if (t === 'dark') localStorage.setItem('tw-md-theme', 'dark');
        else localStorage.removeItem('tw-md-theme');
      } catch {}
    }, theme);
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      try {
        await page.goto(base + path, {
          waitUntil: 'networkidle',
          timeout: 60000,
        });
      } catch (e) {
        console.log('goto warn', name, e.message.slice(0, 80));
      }
      await page.waitForTimeout(1200);
      const f = `${out}/${tag}-${name}-${w}-${theme}.png`;
      await page.screenshot({ path: f, fullPage: false });
      console.log(f);
    }
    await ctx.close();
  }
}
await browser.close();
