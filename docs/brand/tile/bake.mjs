// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 識別 v3 預先渲染：three.js 只在這裡跑，/brand 讀存好的圖。
// 2026-12-04 哲宇：「你可能需要有預先渲染＋存圖機制」（工作頁每次開都要等 50 秒）。
//
// 讀 docs/brand/tile/brand/scenes.json（build-brand-v3.mjs 產生），每個場景算一個輸入雜湊
// （場景設定＋用到的貼圖＋r6/glaze.js），跟 brand/bake-manifest.json 比，只重渲有變的、或輸出檔不見的。
// 輸出：public/brand/tile/render/*（標誌母片 PNG 透明底，其他 WebP）。
// 用法：node docs/brand/tile/bake.mjs [--force] [key,key]
// 需要：主工作目錄的 node_modules 裡有 playwright（worktree 往上找得到）；three.js 從 jsDelivr 載入，要連網。
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const OUT = path.join(ROOT, 'public/brand/tile/render');
const MANIFEST = path.join(HERE, 'brand/bake-manifest.json');
const require = createRequire(path.join(ROOT, 'package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const ONLY = args.find((a) => !a.startsWith('--'))?.split(',');

const scenes = JSON.parse(
  fs.readFileSync(path.join(HERE, 'brand/scenes.json'), 'utf8'),
);
// 檔頭的版權聲明兩行不算進雜湊（12/04 加聲明時，渲染器本身沒變，不該整批重燒）
const glazeSrc = fs
  .readFileSync(path.join(HERE, 'r6/glaze.js'), 'utf8')
  .replace(/^\/\/ 《萬花磚》.*\n\/\/ Taiwan\.md 專案範圍內.*\n/, '');
const texOf = (n) => {
  const f = path.join(HERE, 'brand/tex', n + '.svg');
  return fs.existsSync(f) ? fs.readFileSync(f) : Buffer.alloc(0);
};
const hashOf = (sc) => {
  const h = crypto.createHash('sha1');
  h.update(JSON.stringify(sc));
  h.update(glazeSrc);
  for (const n of sc.flat
    ? [sc.flat]
    : [sc.tex + '-color', sc.tex + '-fill', sc.height])
    h.update(texOf(n));
  return h.digest('hex').slice(0, 16);
};
const manifest = fs.existsSync(MANIFEST)
  ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))
  : {};
const todo = scenes.filter((sc) => {
  if (ONLY && !ONLY.includes(sc.key)) return false;
  if (FORCE) return true;
  const m = manifest[sc.key];
  return (
    !m ||
    m.hash !== hashOf(sc) ||
    sc.out.some((o) => !fs.existsSync(path.join(OUT, o.file)))
  );
});
if (!todo.length) {
  console.log('沒有要重渲的場景（輸入都沒變）。加 --force 可全部重渲。');
  process.exit(0);
}
console.log('重渲：' + todo.map((s) => s.key).join(', '));

// 靜態伺服器（只服務 docs/brand/tile/，three.js 讀貼圖要 http）
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
};
const srv = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(HERE, p);
  if (!f.startsWith(HERE)) return res.writeHead(403).end();
  fs.readFile(f, (e, b) => {
    if (e) return res.writeHead(404).end();
    res.writeHead(200, {
      'content-type': TYPES[path.extname(f)] || 'application/octet-stream',
    });
    res.end(b);
  });
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;

const b = await chromium.launch({
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'],
});
const logs = [];
const t0 = Date.now();
fs.mkdirSync(OUT, { recursive: true });
// 平面的場景（flat：手冊〈花磚怎麼燒出來〉前三步）：貼圖本身就是那一步的樣子，
// 用瀏覽器把 SVG 畫到 canvas 再存檔，不進 three.js。three.js 讀貼圖也是同一個瀏覽器畫的。
for (const sc of todo.filter((s) => s.flat)) {
  const page = await b.newPage();
  await page.goto(`http://127.0.0.1:${port}/brand/bake.html?only=__none__`);
  for (const o of sc.out) {
    const url = await page.evaluate(
      async ({ src, W, H, o }) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        c.getContext('2d').drawImage(img, 0, 0, W, H);
        const w = o.w || W,
          h = Math.round((H * w) / W);
        const d = document.createElement('canvas');
        d.width = w;
        d.height = h;
        const x = d.getContext('2d');
        x.imageSmoothingQuality = 'high';
        x.drawImage(c, 0, 0, w, h);
        return d.toDataURL(
          o.fmt === 'png' ? 'image/png' : 'image/webp',
          o.q || 0.9,
        );
      },
      { src: `tex/${sc.flat}.svg`, W: sc.w, H: sc.h, o },
    );
    fs.writeFileSync(
      path.join(OUT, o.file),
      Buffer.from(url.split(',')[1], 'base64'),
    );
  }
  manifest[sc.key] = { hash: hashOf(sc), files: sc.out.map((o) => o.file) };
  console.log(`  ${sc.key}：平面 ${sc.out.length} 檔`);
  await page.close();
}
const gl = todo.filter((s) => !s.flat);
// 一頁最多 6 個場景：每個場景開一個 WebGL，瀏覽器同時只留約 16 個，
// 超過時最早的會被丟掉、截出來是一片白（12/04 一次烘 22 個時實際發生過）。
const CHUNK = 6;
for (let ci = 0; ci < gl.length; ci += CHUNK) {
  const chunk = gl.slice(ci, ci + CHUNK);
  logs.length = 0;
  // 每批開新頁、截完關掉，上一批的 WebGL 不會留到下一批
  const page = await b.newPage({ viewport: { width: 1400, height: 900 } });
  page.on('console', (m) => logs.push(m.type() + ': ' + m.text()));
  page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
  await page.goto(
    `http://127.0.0.1:${port}/brand/bake.html?only=${chunk.map((s) => s.key).join(',')}`,
    { waitUntil: 'networkidle' },
  );
  await page.waitForFunction(() => window.__ready === true, null, {
    timeout: 900000,
  });
  const res = await page.evaluate(() => ({
    err: window.__err,
    ms: window.__ms,
    stats: window.__stats,
  }));
  const lost = logs.find((l) =>
    /WebGL context|CONTEXT_LOST|context lost/i.test(l),
  );
  if (res.err || lost) {
    console.error('渲染失敗：', res.err || lost, '\n' + logs.join('\n'));
    await b.close();
    srv.close();
    process.exit(1);
  }
  for (const sc of chunk) {
    for (const o of sc.out) {
      const url = await page.evaluate(
        ({ key, o }) => {
          const c = document.getElementById('c-' + key);
          const w = o.w || c.width,
            h = Math.round((c.height * w) / c.width);
          // 對半縮到接近目標再一次縮，小圖才不會鋸齒
          let cur = c;
          while (cur.width / 2 >= w) {
            const t = document.createElement('canvas');
            t.width = Math.round(cur.width / 2);
            t.height = Math.round(cur.height / 2);
            const x = t.getContext('2d');
            x.imageSmoothingQuality = 'high';
            x.drawImage(cur, 0, 0, t.width, t.height);
            cur = t;
          }
          const d = document.createElement('canvas');
          d.width = w;
          d.height = h;
          const x = d.getContext('2d');
          x.imageSmoothingQuality = 'high';
          x.drawImage(cur, 0, 0, w, h);
          const type =
            o.fmt === 'png'
              ? 'image/png'
              : o.fmt === 'jpg'
                ? 'image/jpeg'
                : 'image/webp';
          return d.toDataURL(type, o.q || 0.9);
        },
        { key: sc.key, o },
      );
      fs.writeFileSync(
        path.join(OUT, o.file),
        Buffer.from(url.split(',')[1], 'base64'),
      );
    }
    manifest[sc.key] = {
      hash: hashOf(sc),
      ms: res.ms?.[sc.key],
      stats: res.stats?.[sc.key] || null,
      files: sc.out.map((o) => o.file),
    };
    console.log(
      `  ${sc.key}：${sc.out.length} 檔，${((res.ms?.[sc.key] || 0) / 1000).toFixed(1)} 秒`,
    );
  }
  await page.close();
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`完成，共 ${((Date.now() - t0) / 1000).toFixed(1)} 秒`);
const warn = logs.filter((l) => /error|warn/i.test(l));
if (warn.length) console.log(warn.slice(0, 8).join('\n'));
await b.close();
srv.close();
