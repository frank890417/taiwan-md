// 抽 ja、ar 兩個語系版 /dashboard，看 JS 渲染段的文字是不是已翻譯、ar 有沒有 dir="rtl"。
// 用法：node tools/05-locale-check.mjs > locale-check-YYYY-MM-DD.txt
import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';

const targets = [
  { lang: 'ja', locale: 'ja-JP' },
  { lang: 'ar', locale: 'ar' },
];
const browser = await chromium.launch();
for (const t of targets) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: t.locale,
  });
  const page = await ctx.newPage();
  await page.goto(`https://taiwan.md/${t.lang}/dashboard/`, {
    waitUntil: 'networkidle',
    timeout: 90000,
  });
  await page.waitForTimeout(4000);
  const info = await page.evaluate(() => {
    const pick = (sel) => {
      const el = document.querySelector(sel);
      return el ? el.innerText.replace(/\s+/g, ' ').slice(0, 400) : null;
    };
    return {
      htmlLang: document.documentElement.lang,
      htmlDir: document.documentElement.dir || '(none)',
      h1: pick('h1'),
      vitals: pick('#vitals'),
      translation: pick('#translation'),
      immune: pick('#immune'),
      spores: pick('#spores'),
    };
  });
  console.log(`=== /${t.lang}/dashboard/`);
  for (const [k, v] of Object.entries(info)) console.log(`${k}: ${v}`);
  await ctx.close();
}
await browser.close();
