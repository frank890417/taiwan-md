import { chromium } from 'playwright';
const url = process.argv[2] || 'https://taiwan.md/timeline/';
const out =
  process.argv[3] || '/private/tmp/claude-501/s/695786154496/scratchpad/before';
const b = await chromium.launch();
for (const [w, h] of [
  [1440, 900],
  [390, 844],
]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(url, { waitUntil: 'networkidle' });
  const chips = await p.$$eval('.era-chip', (els) =>
    els.map((e) => ({
      t: e.textContent.trim(),
      href: e.getAttribute('href'),
      w: Math.round(e.getBoundingClientRect().width),
      h: Math.round(e.getBoundingClientRect().height),
    })),
  );
  console.log(w, 'chips', JSON.stringify(chips));
  const c = await p.$$('.era-chip');
  if (c[4]) await c[4].click();
  await p.waitForTimeout(1500);
  const st = await p.evaluate(() => {
    const sec = location.hash ? document.querySelector(location.hash) : null;
    const bar = document.querySelector('#era-bar');
    return {
      y: Math.round(scrollY),
      hash: location.hash,
      active: [...document.querySelectorAll('.era-chip')]
        .filter(
          (e) =>
            e.classList.contains('is-active') || e.getAttribute('aria-current'),
        )
        .map((e) => e.textContent.trim()),
      secTop: sec ? Math.round(sec.getBoundingClientRect().top) : null,
      barBottom: bar ? Math.round(bar.getBoundingClientRect().bottom) : null,
      docH: document.documentElement.scrollHeight,
    };
  });
  console.log(w, 'after click 5th', JSON.stringify(st));
  await p.screenshot({ path: `${out}/click-chip5-${w}.png` });
  const cover = await p.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .map((e) => {
        const cs = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return {
          tag: e.tagName,
          id: e.id,
          cls: (e.className || '').toString().slice(0, 40),
          pos: cs.position,
          top: Math.round(r.top),
          h: Math.round(r.height),
          w: Math.round(r.width),
        };
      })
      .filter(
        (x) =>
          (x.pos === 'sticky' || x.pos === 'fixed') && x.h > 20 && x.w > 300,
      ),
  );
  console.log(w, 'sticky/fixed', JSON.stringify(cover));
  await p.close();
}
await b.close();
