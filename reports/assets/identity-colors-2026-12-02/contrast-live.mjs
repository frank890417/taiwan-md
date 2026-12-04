// usage: node contrast-live.mjs <baseURL>
import { chromium } from 'playwright';
const base = process.argv[2];
const pages = [
  ['home', '/'],
  ['article', '/music/%E5%BC%B5%E6%87%B8%E8%88%87%E5%AE%89%E6%BA%A5/'],
  ['category', '/history/'],
  ['data', '/data/'],
  ['terminology', '/terminology/'],
  ['dashboard', '/dashboard/'],
  ['about', '/about/'],
  ['changelog', '/changelog/'],
  ['companies', '/companies/'],
];
const sels = [
  'body',
  'main p',
  'main a',
  '.prose a',
  '.prose .footnote-ref',
  '.floating-md',
  '.reader-settings-toggle',
  '.btn-primary',
  '.btn-outline',
  '.tag',
  '.team-link',
  '.filter-pill',
  '.company-link',
  '.toggle-btn.active',
  '.insight-number',
  '.article-card-title',
  '.section-subtitle',
  'nav a',
  '.hub-prose blockquote.callout-note',
];
const browser = await chromium.launch();
let fails = 0;
for (const theme of ['light', 'dark']) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  await ctx.addInitScript((t) => {
    try {
      if (t === 'dark') localStorage.setItem('tw-md-theme', 'dark');
      else localStorage.removeItem('tw-md-theme');
    } catch {}
  }, theme);
  const page = await ctx.newPage();
  for (const [name, path] of pages) {
    await page
      .goto(base + path, { waitUntil: 'networkidle', timeout: 60000 })
      .catch(() => {});
    await page.waitForTimeout(600);
    const res = await page.evaluate((sels) => {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 1;
      const cx = cv.getContext('2d', { willReadFrequently: true });
      const parse = (c) => {
        if (!c || c === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
        cx.clearRect(0, 0, 1, 1);
        cx.fillStyle = '#000';
        cx.fillStyle = c;
        cx.fillRect(0, 0, 1, 1);
        const d = cx.getImageData(0, 0, 1, 1).data;
        return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
      };
      const lum = ({ r, g, b }) => {
        const f = (c) => {
          c /= 255;
          return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const blend = (top, bot) => ({
        r: top.r * top.a + bot.r * (1 - top.a),
        g: top.g * top.a + bot.g * (1 - top.a),
        b: top.b * top.a + bot.b * (1 - top.a),
        a: 1,
      });
      const bgOf = (el) => {
        const stack = [];
        let e = el;
        while (e) {
          const cs = getComputedStyle(e);
          if (cs.backgroundImage && cs.backgroundImage !== 'none')
            return { unknown: true };
          const c = parse(cs.backgroundColor);
          if (c && c.a > 0) {
            stack.push(c);
            if (c.a >= 1) break;
          }
          e = e.parentElement;
        }
        let acc = { r: 255, g: 255, b: 255, a: 1 };
        if (!e)
          acc =
            parse(getComputedStyle(document.documentElement).backgroundColor) ||
            acc;
        for (let i = stack.length - 1; i >= 0; i--) acc = blend(stack[i], acc);
        return acc;
      };
      const out = [];
      for (const s of sels) {
        const el = [...document.querySelectorAll(s)].find(
          (x) =>
            x.offsetParent !== null || getComputedStyle(x).position === 'fixed',
        );
        if (!el) continue;
        const cs = getComputedStyle(el);
        const fg = parse(cs.color);
        const bg = bgOf(el);
        if (bg.unknown) {
          out.push({ s, note: 'bg-image', color: cs.color });
          continue;
        }
        const f = blend(fg, bg);
        const L1 = lum(f),
          L2 = lum(bg);
        const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const size = parseFloat(cs.fontSize),
          bold = +cs.fontWeight >= 700;
        const large = size >= 24 || (bold && size >= 18.66);
        out.push({
          s,
          cr: +cr.toFixed(2),
          need: large ? 3 : 4.5,
          color: cs.color,
          bg: `rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)})`,
        });
      }
      return out;
    }, sels);
    for (const r of res) {
      const bad = r.cr !== undefined && r.cr < r.need;
      if (bad) fails++;
      console.log(
        `${bad ? 'BAD' : 'ok '} ${theme.padEnd(5)} ${name.padEnd(11)} ${r.s.padEnd(34)} ${r.cr ?? r.note} ${r.color} on ${r.bg ?? ''}`,
      );
    }
  }
  await ctx.close();
}
await browser.close();
console.log('FAILS', fails);
