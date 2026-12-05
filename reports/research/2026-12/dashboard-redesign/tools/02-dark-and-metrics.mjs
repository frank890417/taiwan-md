import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
const out =
  '/Users/cheyuwu/Projects/taiwan-md/reports/research/2026-12/dashboard-redesign/screens';
const combos = [
  { w: 1440, h: 900, name: 'desktop-1440-dark' },
  { w: 390, h: 844, name: 'mobile-390-dark', mobile: true },
];
const browser = await chromium.launch();
for (const c of combos) {
  const ctx = await browser.newContext({
    viewport: { width: c.w, height: c.h },
    colorScheme: 'dark',
    isMobile: !!c.mobile,
    hasTouch: !!c.mobile,
  });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('tw-md-theme', 'dark');
    } catch (e) {}
  });
  const page = await ctx.newPage();
  await page.goto('https://taiwan.md/dashboard/', {
    waitUntil: 'networkidle',
    timeout: 90000,
  });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/${c.name}-fold.png` });
  await page.screenshot({
    path: `${out}/${c.name}-full.jpg`,
    fullPage: true,
    type: 'jpeg',
    quality: 60,
  });
  console.log(
    c.name,
    await page.evaluate(() =>
      document.documentElement.getAttribute('data-theme'),
    ),
  );
  await ctx.close();
}
// metrics pass (desktop light)
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
const page = await ctx.newPage();
const reqs = [];
page.on('response', async (r) => {
  try {
    const h = r.headers();
    reqs.push({
      url: r.url(),
      type: r.request().resourceType(),
      len: Number(h['content-length'] || 0),
      enc: h['content-encoding'] || '',
    });
  } catch (e) {}
});
const t0 = Date.now();
await page.goto('https://taiwan.md/dashboard/', {
  waitUntil: 'networkidle',
  timeout: 90000,
});
const tIdle = Date.now() - t0;
await page.waitForTimeout(3000);
const m = await page.evaluate(() => {
  const secs = [
    ...document.querySelectorAll(
      '.dashboard-sections > section, .dashboard-sections > div',
    ),
  ].map((s) => ({
    id: s.id,
    h: Math.round(s.getBoundingClientRect().height),
    top: Math.round(s.getBoundingClientRect().top + scrollY),
    h2: (s.querySelector('h2')?.textContent || '').trim().slice(0, 40),
    svgs: s.querySelectorAll('svg').length,
    canvases: s.querySelectorAll('canvas').length,
    tables: s.querySelectorAll('table').length,
    rows: s.querySelectorAll('tr').length,
    buttons: s.querySelectorAll('button,select,input').length,
  }));
  const nav = performance.getEntriesByType('navigation')[0];
  const res = performance
    .getEntriesByType('resource')
    .map((r) => ({
      n: r.name.replace(location.origin, ''),
      t: Math.round(r.transferSize),
      d: Math.round(r.decodedBodySize),
      dur: Math.round(r.duration),
    }));
  const lcp = new Promise((res2) => {
    new PerformanceObserver((l) => {
      const e = l.getEntries();
      res2(Math.round(e[e.length - 1].startTime));
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    setTimeout(() => res2(null), 1500);
  });
  return lcp.then((l) => ({
    secs,
    domNodes: document.getElementsByTagName('*').length,
    scrollH: document.documentElement.scrollHeight,
    nav: {
      dcl: Math.round(nav.domContentLoadedEventEnd),
      load: Math.round(nav.loadEventEnd),
    },
    lcp: l,
    api: res.filter((r) => r.n.includes('/api/')),
    totalTransfer: res.reduce((a, r) => a + r.t, 0),
    totalDecoded: res.reduce((a, r) => a + r.d, 0),
    nRes: res.length,
  }));
});
console.log(JSON.stringify({ tIdle, ...m }, null, 1));
await browser.close();
