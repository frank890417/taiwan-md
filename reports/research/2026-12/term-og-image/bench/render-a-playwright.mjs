// 方案 A：沿用文章 OG v4 的作法（單頁模板一次 setContent，逐條換字截圖）
import { chromium } from '/Users/cheyuwu/Projects/taiwan-md/node_modules/playwright/index.mjs';
import { readFileSync, mkdirSync, statSync } from 'node:fs';
import { W, H, BG, lines } from './layout.mjs';
const set = process.argv[2] || 'sample';
const workers = Number(process.argv[3] || 4);
const terms = JSON.parse(
  readFileSync(set === 'all' ? 'terms.json' : 'sample.json', 'utf8'),
);
const font = readFileSync('NotoSansTC-Bold-sub.woff2').toString('base64');
const out = `out-a-${set}`;
mkdirSync(out, { recursive: true });
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:T;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:700}
*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;background:${BG};color:#fff;font-family:T;font-weight:700;position:relative;overflow:hidden}
#eb{position:absolute;left:72px;top:60px;font-size:28px;opacity:.65}
#pre{position:absolute;left:72px;top:210px;font-size:44px;color:#cbd5e1}
#big{position:absolute;left:72px;top:280px;line-height:1.1}
#chip{position:absolute;right:72px;top:56px;font-size:26px;padding:8px 18px;border:2px solid #f39c12;color:#f39c12;border-radius:999px}
#foot{position:absolute;left:72px;bottom:56px;font-size:28px;opacity:.65}
</style></head><body><div id=eb></div><div id=chip></div><div id=pre></div><div id=big></div><div id=foot></div>
<script>window.r=(l)=>{eb.textContent=l.eyebrow;pre.textContent=l.pre;big.textContent=l.big;big.style.fontSize=l.bigSize+'px';chip.textContent=l.chip;chip.style.display=l.chip?'block':'none';foot.textContent=l.foot;return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}</script></body></html>`;
const t0 = performance.now();
const browser = await chromium.launch();
const tLaunch = performance.now() - t0;
const q = terms.slice();
let n = 0;
await Promise.all(
  Array.from({ length: workers }, async () => {
    const page = await (
      await browser.newContext({ viewport: { width: W, height: H } })
    ).newPage();
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    while (q.length) {
      const t = q.shift();
      await page.evaluate((l) => window.r(l), lines(t));
      await page.screenshot({
        path: `${out}/${t.id}.jpg`,
        type: 'jpeg',
        quality: 85,
      });
      n++;
    }
  }),
);
await browser.close();
const ms = performance.now() - t0;
const sizes = terms
  .map((t) => statSync(`${out}/${t.id}.jpg`).size)
  .sort((a, b) => a - b);
console.log(
  `A playwright ${set}: n=${n} total=${(ms / 1000).toFixed(1)}s launch=${(tLaunch / 1000).toFixed(2)}s per=${((ms - tLaunch) / n).toFixed(1)}ms/term(wall, ${workers}w) jpg mean=${Math.round(sizes.reduce((a, b) => a + b, 0) / n)}B median=${sizes[n >> 1]} max=${sizes[n - 1]}`,
);
