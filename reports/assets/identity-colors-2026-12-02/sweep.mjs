import { chromium } from 'playwright';
const base = 'http://127.0.0.1:4329';
const pages = [
  '/',
  '/health/',
  '/health/long-term-care-eligibility/',
  '/budget/',
  '/housing/',
  '/housing/mortgage-calculator/',
  '/names/',
  '/tools/',
  '/topics/',
  '/income/',
  '/industry/',
  '/data/',
  '/changelog/',
  '/about/',
  '/companies/',
  '/music/%E5%BC%B5%E6%87%B8%E8%88%87%E5%AE%89%E6%BA%A5/',
  '/history/',
  '/terminology/',
  '/dashboard/',
  '/explore/',
  '/latest/',
];
const browser = await chromium.launch();
let fails = 0,
  checked = 0;
for (const theme of ['light', 'dark']) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  await ctx.addInitScript((t) => {
    if (t === 'dark') localStorage.setItem('tw-md-theme', 'dark');
    else localStorage.removeItem('tw-md-theme');
  }, theme);
  const page = await ctx.newPage();
  for (const path of pages) {
    await page
      .goto(base + path, { waitUntil: 'networkidle', timeout: 60000 })
      .catch(() => {});
    await page.waitForTimeout(500);
    const r = await page.evaluate(() => {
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
      const blend = (t, b) => ({
        r: t.r * t.a + b.r * (1 - t.a),
        g: t.g * t.a + b.g * (1 - t.a),
        b: t.b * t.a + b.b * (1 - t.a),
        a: 1,
      });
      const bgOf = (el) => {
        const st = [];
        let e = el;
        while (e) {
          const cs = getComputedStyle(e);
          if (
            cs.backgroundImage &&
            cs.backgroundImage !== 'none' &&
            !cs.backgroundImage.startsWith('url')
          )
            return null;
          const c = parse(cs.backgroundColor);
          if (c.a > 0) {
            st.push(c);
            if (c.a >= 1) break;
          }
          e = e.parentElement;
        }
        let acc = e
          ? { r: 255, g: 255, b: 255, a: 1 }
          : parse(getComputedStyle(document.body).backgroundColor);
        if (acc.a < 1) acc = { r: 255, g: 255, b: 255, a: 1 };
        for (let i = st.length - 1; i >= 0; i--) acc = blend(st[i], acc);
        return acc;
      };
      const targets = new Set([
        '0,120,100',
        '69,194,171',
        '0,90,75',
        '125,216,198',
      ]);
      const out = [];
      let n = 0;
      for (const el of document.querySelectorAll('body *')) {
        if (!el.offsetParent && getComputedStyle(el).position !== 'fixed')
          continue;
        if (
          ![...el.childNodes].some(
            (x) => x.nodeType === 3 && x.textContent.trim(),
          )
        )
          continue;
        const cs = getComputedStyle(el);
        const fg = parse(cs.color);
        if (!targets.has(`${fg.r},${fg.g},${fg.b}`)) continue;
        n++;
        const bg = bgOf(el);
        if (!bg) continue;
        const f = blend(fg, bg);
        const L1 = lum(f),
          L2 = lum(bg);
        const crv = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const size = parseFloat(cs.fontSize);
        const large = size >= 24 || (+cs.fontWeight >= 700 && size >= 18.66);
        if (crv < (large ? 3 : 4.5))
          out.push(
            `${crv.toFixed(2)} ${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')} "${el.textContent.trim().slice(0, 20)}" fg=${cs.color} bg=rgb(${bg.r | 0},${bg.g | 0},${bg.b | 0})`,
          );
      }
      return { n, out };
    });
    checked += r.n;
    fails += r.out.length;
    for (const o of r.out.slice(0, 6))
      console.log(`BAD ${theme} ${decodeURI(path)} ${o}`);
    if (r.out.length > 6)
      console.log(`  ...+${r.out.length - 6} more on ${path}`);
  }
  await ctx.close();
}
await browser.close();
console.log('checked', checked, 'fails', fails);
