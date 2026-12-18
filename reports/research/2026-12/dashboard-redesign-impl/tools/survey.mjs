import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
const base = process.argv[2] || 'https://taiwan.md';
const out = process.argv[3];
const tag = process.argv[4] || 'live';
const locales = [
  ['zh', '/dashboard/'],
  ['en', '/en/dashboard/'],
  ['ar', '/ar/dashboard/'],
];
const vps = [
  { w: 1440, h: 900, n: 'd1440' },
  { w: 390, h: 844, n: 'm390', mobile: true },
];
const browser = await chromium.launch();
const res = [];
for (const [lc, path] of locales)
  for (const v of vps) {
    const ctx = await browser.newContext({
      viewport: { width: v.w, height: v.h },
      isMobile: !!v.mobile,
      hasTouch: !!v.mobile,
      locale: lc === 'zh' ? 'zh-TW' : lc,
    });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    page.on('console', (m) => {
      if (m.type() === 'error') errs.push('console:' + m.text().slice(0, 200));
    });
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 120000 });
    await page.waitForTimeout(3500);
    await page.screenshot({ path: `${out}/${tag}-${lc}-${v.n}-fold.png` });
    const m = await page.evaluate(() => {
      const secs = [
        ...document.querySelectorAll('main section, main [id]'),
      ].filter(
        (e) =>
          e.tagName === 'SECTION' || e.classList.contains('dashboard-section'),
      );
      const sections = [
        ...document.querySelectorAll(
          'section[id], .section[id], div.dashboard-section[id]',
        ),
      ].map((s) => ({
        id: s.id,
        top: Math.round(s.getBoundingClientRect().top + scrollY),
        h: Math.round(s.getBoundingClientRect().height),
      }));
      const cjk = /[\u4e00-\u9fff]/;
      const walker = document.createTreeWalker(
        document.querySelector('main') || document.body,
        NodeFilter.SHOW_TEXT,
      );
      let n,
        cjkNodes = 0,
        total = 0,
        samples = [];
      while ((n = walker.nextNode())) {
        const t = n.textContent.trim();
        if (!t) continue;
        const p = n.parentElement;
        if (!p || p.closest('script,style')) continue;
        total++;
        if (cjk.test(t)) {
          cjkNodes++;
          if (samples.length < 25) samples.push(t.slice(0, 40));
        }
      }
      return {
        dom: document.querySelectorAll('body *').length,
        height: document.documentElement.scrollHeight,
        dir: document.documentElement.dir,
        lang: document.documentElement.lang,
        hscroll: document.documentElement.scrollWidth > innerWidth,
        sections,
        cjkNodes,
        total,
        samples,
      };
    });
    res.push({ lc, vp: v.n, errs: errs.slice(0, 5), ...m });
    await ctx.close();
  }
await browser.close();
console.log(JSON.stringify(res, null, 1));
