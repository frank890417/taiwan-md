// dark-contrast-scan.mjs — 暗色模式文字對比掃描（唯讀）
//
// 用法：node scripts/tools/dark-contrast-scan.mjs <url> [注入的.css]
//   例：node scripts/tools/dark-contrast-scan.mjs https://taiwan.md/contribute/
//   第二個參數可注入候選 CSS，在修改 repo 前先對線上頁面驗證修法。
// 輸出：每個 WCAG 對比 < 4.5 的文字元素（同一 section 同一選擇器只列一次），由低到高。
// 誕生：#2823（/contribute/ 夜間模式 prompt 看不清，2026-12-27 maintainer）。
//   修前 zh/ja/ko 各 23–25 個元素低於 4.5，prompt code 只有 1.06–1.34。
// 注意：主題切換有競態，掃描前等 2.5 秒並印出 data-theme 確認是 dark。
import { chromium } from 'playwright';
const url = process.argv[2] || 'https://taiwan.md/contribute/';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.addInitScript(() => {
  try {
    localStorage.setItem('theme', 'dark');
    localStorage.setItem('twmd-theme', 'dark');
  } catch (e) {}
});
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate(() =>
  document.documentElement.setAttribute('data-theme', 'dark'),
);
if (process.argv[3]) await p.addStyleTag({ path: process.argv[3] });
await p.waitForTimeout(2500);
console.log(
  'theme=',
  await p.evaluate(() => document.documentElement.dataset.theme),
);
const res = await p.evaluate(() => {
  // 讓瀏覽器自己把任何色彩語法換成 sRGB：color-mix() 算出來的值會是
  // color(srgb …) 或 oklab(…)，只認 rgb()/rgba() 的舊寫法會把這類背景當成
  // 「沒有」，往上找到頁面底色，量出 1.00 的假警報（2026-12-28 /about/ 三顆
  // 按鈕實測 9:1，被報成 1.00）。
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const parse = (c) => {
    if (!c || c === 'transparent') return null;
    const m = c.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const v = m[1]
        .split(/[ ,/]+/)
        .filter(Boolean)
        .map(Number);
      return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 };
    }
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = '#000';
    cx.fillStyle = c;
    cx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  };
  const lum = ({ r, g, b }) => {
    const f = (x) => {
      x /= 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    let layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !layers.length)
        layers.push({ img: cs.backgroundImage.slice(0, 60) });
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a >= 0.99) break;
      }
    }
    let base = { r: 5, g: 5, b: 5 };
    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i];
      if (l.img) continue;
      base = {
        r: l.r * l.a + base.r * (1 - l.a),
        g: l.g * l.a + base.g * (1 - l.a),
        b: l.b * l.a + base.b * (1 - l.a),
      };
    }
    return { base, img: layers.find((l) => l.img) };
  };
  const out = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('body *')) {
    const t = [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim())
      .join(' ')
      .trim();
    if (!t) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const fg = parse(cs.color);
    if (!fg) continue;
    const { base, img } = bgOf(el);
    const L1 = lum(fg),
      L2 = lum(base);
    const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    if (cr < 4.5) {
      let sel =
        el.tagName.toLowerCase() +
        (el.className && typeof el.className === 'string'
          ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
          : '');
      let anc = el.closest('section,[class]');
      const sec = el.closest('section');
      const key = sel + '|' + (sec ? sec.className : '');
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        cr: cr.toFixed(2),
        sel,
        section: sec ? sec.className.split(' ')[0] : '',
        fg: cs.color,
        bg: `rgb(${base.r | 0},${base.g | 0},${base.b | 0})`,
        img: !!img,
        text: t.slice(0, 40),
      });
    }
  }
  return out;
});
console.log('theme attr check done; low-contrast elements:', res.length);
for (const x of res.sort((a, b) => a.cr - b.cr))
  console.log(
    x.cr,
    x.section,
    x.sel,
    x.fg,
    'on',
    x.bg,
    x.img ? '(bgimg)' : '',
    '«' + x.text + '»',
  );
await p.screenshot({ path: '/tmp/dark-contrast-scan.png', fullPage: true });
await b.close();
