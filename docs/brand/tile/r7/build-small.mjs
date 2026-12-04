// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// Q3 小圖示：頁首與瀏覽器分頁用哪一版。
// 12/04 15:36 哲宇定了 Q5（行島留作圖形）之後的下一題。Fable 報告 §十一第 2 題建議先並排比：
// 平塗 22、平塗 28、渲染縮到 28；這裡多放一版「向量含角花 28」，把「少了四角的花」和「少了釉面」拆開看。
// 哲宇 12/04 11:52：「我覺得當小logo的質感感覺沒那麼好 不知道為什麼 但是花磚牆面很漂亮」。
// 用法：node docs/brand/tile/r7/build-small.mjs → docs/brand/tile/r7/small.html（圖全部內嵌，5297 埠可直接開）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const PUB = path.join(ROOT, 'public/brand');
const ID = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/brand/identity.json'), 'utf8'),
);
const M = ID.tokens.modes;
const LT = M.light.tokens;
const DT = M.dark.tokens;

const uri = (rel) => {
  const f = path.join(PUB, rel);
  const ext = path.extname(f).slice(1);
  const type = ext === 'svg' ? 'image/svg+xml' : `image/${ext}`;
  return `data:${type};base64,${fs.readFileSync(f).toString('base64')}`;
};

// 標準字：只取大寫高那一段當框（字形溢出照畫），磚才能對齊大寫高的中線
const wordSrc = fs.readFileSync(
  path.join(PUB, 'taiwanmd-wordmark.svg'),
  'utf8',
);
const wordPaths = wordSrc
  .replace(/^[\s\S]*?<\/title>/, '')
  .replace(/<\/svg>\s*$/, '');
const CAP = 670;
const WORD_W = 5197;
const word = (X, ink, brand) =>
  `<svg class="wm" viewBox="0 -${CAP} ${WORD_W} ${CAP}" width="${((WORD_W / CAP) * X).toFixed(1)}" height="${X.toFixed(1)}" overflow="visible" aria-label="Taiwan.md">${wordPaths
    .replaceAll('#13222a', ink)
    .replaceAll('#007864', brand)}</svg>`;

// 組合比例照 tile.json：磚 1.7 X、間距 0.45 X
const TILE = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/brand/tile.json'), 'utf8'),
);
const { markToCap, gapToCap } = TILE.lockup;

const V = [
  {
    k: 'A',
    name: '平塗 22 px',
    px: 22,
    note: '現在 /brand 的規則（20–63 px 用平塗）：只有底、島和描邊，沒有四角的花、凸線、釉面。',
    light: () => `<img src="${uri('tile/taiwanmd-tile-32.svg')}" alt="">`,
    dark: () => `<img src="${uri('tile/taiwanmd-tile-32-dark.svg')}" alt="">`,
  },
  {
    k: 'B',
    name: '平塗 28 px',
    px: 28,
    note: '同 A，放大到 28。',
    light: () => `<img src="${uri('tile/taiwanmd-tile-32.svg')}" alt="">`,
    dark: () => `<img src="${uri('tile/taiwanmd-tile-32-dark.svg')}" alt="">`,
  },
  {
    k: 'C',
    name: '向量含角花 28 px',
    px: 28,
    note: '向量下載檔那張直接縮小：四角的花、冰裂、凸線都在，沒有釉面。用來分辨缺的是花還是釉。',
    light: () => `<img src="${uri('tile/taiwanmd-tile-light.svg')}" alt="">`,
    dark: () => `<img src="${uri('tile/taiwanmd-tile-dark.svg')}" alt="">`,
  },
  {
    k: 'D',
    name: '渲染 28 px',
    px: 28,
    note: '釉面渲染圖縮小：一般螢幕用 32 px 那張，Retina 用 64 px 那張（實際 56 個像素）。',
    light: () =>
      `<img src="${uri('tile/render/mark-light-32.png')}" srcset="${uri('tile/render/mark-light-32.png')} 1x, ${uri('tile/render/mark-light-64.png')} 2x" alt="">`,
    dark: () =>
      `<img src="${uri('tile/render/mark-dark-32.png')}" srcset="${uri('tile/render/mark-dark-32.png')} 1x, ${uri('tile/render/mark-dark-64.png')} 2x" alt="">`,
  },
];

const header = (v, mode) => {
  const t = mode === 'dark' ? DT : LT;
  const X = v.px / markToCap;
  return `<div class="hdr" style="background:${t.paper};border-color:${t.line};color:${t['ink-2']}">
  <div class="lk" style="gap:${(gapToCap * X).toFixed(1)}px"><span class="tl" style="width:${v.px}px;height:${v.px}px">${v[mode]()}</span>${word(X, t['ink-1'], t.brand)}</div>
  <nav><span>探索</span><span>分類</span><span>地圖</span><span>關於</span></nav>
</div>`;
};

const tab = (mode, icon, label) => {
  const t = mode === 'dark' ? DT : LT;
  const bar = mode === 'dark' ? '#202124' : '#dee1e6';
  const on = mode === 'dark' ? '#35363a' : '#ffffff';
  const fg = mode === 'dark' ? '#e8eaed' : '#3c4043';
  return `<div class="tabs" style="background:${bar}">
  <div class="tab on" style="background:${on};color:${fg}">${icon}<span>Taiwan.md｜${label}</span><i>×</i></div>
  <div class="tab" style="color:${fg}"><span class="ph" style="background:${t['ink-3']}"></span><span>另一個分頁</span><i>×</i></div>
</div>`;
};
const F = [
  {
    k: 'E',
    name: '凍結版 16 px',
    note: '現在的規則（19 px 以下）：16 px 專門畫的一版，不描邊。',
    light: `<img class="fav" src="${uri('tile/taiwanmd-tile-16.svg')}" alt="">`,
    dark: `<img class="fav" src="${uri('tile/taiwanmd-tile-16-dark.svg')}" alt="">`,
  },
  {
    k: 'F',
    name: '渲染 16 px',
    note: '釉面渲染圖縮到 16：一般螢幕 16 個像素，Retina 用 32 px 那張。',
    light: `<img class="fav" src="${uri('tile/render/mark-light-32.png')}" alt="">`,
    dark: `<img class="fav" src="${uri('tile/render/mark-dark-32.png')}" alt="">`,
  },
];

const html = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Q3 小圖示：頁首與分頁用哪一版</title>
<style>
:root{--ink:${LT['ink-1']};--ink2:${LT['ink-2']};--ink3:${LT['ink-3']};--line:${LT.line};--paper2:${LT['paper-2']}}
*{box-sizing:border-box}
body{margin:0;background:#fff;color:var(--ink);font:15px/1.6 -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif}
main{max-width:1240px;margin:0 auto;padding:48px 32px 80px}
h1{font-size:26px;margin:0 0 6px}
h2{font-size:18px;margin:56px 0 4px}
.lede{color:var(--ink2);margin:0 0 8px;max-width:60em}
.row{display:grid;grid-template-columns:220px 1fr 1fr;gap:20px;align-items:center;padding:18px 0;border-top:1px solid var(--line)}
.row .lb b{display:block;font-size:16px}
.row .lb b em{font-style:normal;display:inline-block;width:1.6em;color:var(--ink3)}
.row .lb p{margin:4px 0 0;color:var(--ink3);font-size:13px;line-height:1.5}
.colh{display:grid;grid-template-columns:220px 1fr 1fr;gap:20px;color:var(--ink3);font-size:13px;margin-top:16px}
.hdr{height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;border:1px solid;border-radius:6px}
.lk{display:flex;align-items:center}
.tl{display:block;flex:none}
.tl img{display:block;width:100%;height:100%}
.wm{display:block}
nav{display:flex;gap:18px;font-size:14px}
.tabs{display:flex;align-items:flex-end;gap:2px;height:42px;padding:6px 8px 0;border-radius:8px 8px 0 0}
.tab{display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;width:220px;border-radius:8px 8px 0 0;font-size:12px;white-space:nowrap;overflow:hidden}
.tab span:nth-child(2){flex:1;overflow:hidden;text-overflow:ellipsis}
.tab i{font-style:normal;opacity:.6}
.fav{width:16px;height:16px;display:block;flex:none}
.ph{width:16px;height:16px;border-radius:3px;display:block;flex:none;opacity:.5}
.meta{margin-top:64px;color:var(--ink3);font-size:12px}
</style></head><body><main>
<h1>Q3 小圖示：頁首與分頁用哪一版</h1>
<p class="lede">都照實際大小排，頁首高 64 px、標準字照組合比例（磚 1.7 X、間距 0.45 X）。左淺右深。12/04 11:52 你說小 logo 的質感不夠，那時候看的就是 A、B 這種平塗。C 只缺釉面，D 是渲染圖縮小。</p>
<h2>頁首</h2>
<div class="colh"><span></span><span>淺色</span><span>深色</span></div>
${V.map(
  (v) =>
    `<div class="row"><div class="lb"><b><em>${v.k}</em>${v.name}</b><p>${v.note}</p></div>${header(v, 'light')}${header(v, 'dark')}</div>`,
).join('\n')}
<h2>瀏覽器分頁（16 px）</h2>
<div class="colh"><span></span><span>淺色</span><span>深色</span></div>
${F.map(
  (v) =>
    `<div class="row"><div class="lb"><b><em>${v.k}</em>${v.name}</b><p>${v.note}</p></div>${tab('light', v.light, v.name)}${tab('dark', v.dark, v.name)}</div>`,
).join('\n')}
<p class="meta">Taiwan.md 識別 v3 · 花磚 · Q3 小圖示 · 2026-12-04 · 產生器 docs/brand/tile/r7/build-small.mjs；圖取自 public/brand/tile/（平塗與凍結版是向量，渲染版是 bake.mjs 燒的 PNG）。</p>
</main></body></html>
`;
fs.writeFileSync(path.join(HERE, 'small.html'), html);
console.log('寫好 r7/small.html，' + (html.length / 1024).toFixed(0) + ' KB');
