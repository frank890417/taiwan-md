// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 解析度檢查：頁面上每張圖「真正載入的檔案像素 ÷ 顯示寬（CSS px）」，低於 2 就是 Retina 上會糊的。
// 2026-12-04 22:4x 哲宇：「識別手冊裡面的圖有沒有辦法再升級2x解析度啊....我螢幕上看有一點糊」。
//
// 注意：有 srcset 的 <img>，naturalWidth 是除過密度的值（1600w 的檔在 720px 的位置會報 720），
// 不能拿來判斷。這裡另開一個 Image 讀 currentSrc，拿檔案本身的像素。
// 用法：node docs/brand/tile/check-res.mjs [網址，預設 http://localhost:5298/brand/] [--dpr 2] [--min 2]
// 每次量都記下儀器與參數（瀏覽器版本、視窗、DPR、主題、時間），印在報告最前面。
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.resolve(HERE, '../../../package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : d;
};
const url =
  args.find((a) => /^https?:/.test(a)) || 'http://localhost:5298/brand/';
const DPR = +opt('--dpr', 2);
const MIN = +opt('--min', 2);

const b = await chromium.launch();
let low = 0;
console.log(
  `儀器：Chromium ${b.version()}（Playwright headless）· DPR ${DPR} · ${new Date().toISOString()} · ${url}`,
);
for (const [w, theme] of [
  [1440, 'light'],
  [390, 'light'],
]) {
  const p = await b.newPage({
    viewport: { width: w, height: 900 },
    deviceScaleFactor: DPR,
  });
  await p.goto(url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now(), {
    waitUntil: 'networkidle',
    timeout: 90000,
  });
  const rows = await p.evaluate(async () => {
    const imgs = [...document.querySelectorAll('img')].filter(
      (i) => !i.closest('header'),
    );
    for (const i of imgs) i.loading = 'eager';
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 1500));
    const out = [];
    const seen = new Set();
    for (const i of imgs) {
      if (!i.complete)
        await new Promise(
          (r) => ((i.onload = i.onerror = r), setTimeout(r, 4000)),
        );
      const src = i.currentSrc || i.src;
      const cw = Math.round(i.getBoundingClientRect().width);
      if (cw < 40 || /\.svg(\?|$)/.test(src)) continue;
      const t = new Image();
      t.src = src;
      try {
        await t.decode();
      } catch {}
      const key = src + cw;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        file: src.split('/').slice(-2).join('/'),
        sec: i.closest('section')?.id || '',
        cw,
        nw: t.naturalWidth,
        r: +(t.naturalWidth / cw).toFixed(2),
      });
    }
    return out;
  });
  console.log(`\n=== 視窗 ${w}（${theme}）`);
  for (const x of rows) {
    const bad = x.r < MIN;
    if (bad) low++;
    console.log(
      `${bad ? 'LOW' : 'ok '} ${x.r}\t${x.sec}\t顯示 ${x.cw}px\t檔案 ${x.nw}px\t${x.file}`,
    );
  }
  await p.close();
}
await b.close();
console.log(
  `\n低於 ${MIN} 倍：${low} 張（照片類的原檔解析度有上限，標出來就好；渲染圖要回 build-brand-v3.mjs 的 HI 表加）`,
);
