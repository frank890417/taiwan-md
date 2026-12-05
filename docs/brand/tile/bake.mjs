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
// 拍攝紀錄（12/04 22:4x 哲宇：「每一張拍的圖記得都要記錄參數跟儀器哦」）：每個場景烘完，
// 參數（畫布、相機、貼圖密度、釉、光）與儀器（瀏覽器、GPU、three.js、產線各檔的雜湊、commit）寫進
// bake-manifest.json 的 shot，再整理成 brand/SHOTS.md，一張圖一行查得到。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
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
// 場景表裡已經沒有的場景（試作完收掉的），紀錄也一起拿掉，SHOTS.md 才不會留著沒有檔案的條目
const gone = Object.keys(manifest).filter(
  (k) => !scenes.some((sc) => sc.key === k),
);
for (const k of gone) delete manifest[k];
if (gone.length) console.log('移除已不在場景表的紀錄：' + gone.join(', '));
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
  if (gone.length) {
    fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
    writeShots();
  }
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

// ── 儀器：這次烘圖用什麼拍的 ─────────────────────────────
const sha = (f) =>
  crypto
    .createHash('sha1')
    .update(fs.readFileSync(f))
    .digest('hex')
    .slice(0, 12);
const INSTRUMENT = await (async () => {
  const p = await b.newPage();
  const gl = await p.evaluate(() => {
    const g = document.createElement('canvas').getContext('webgl2');
    if (!g) return null;
    const e = g.getExtension('WEBGL_debug_renderer_info');
    return {
      vendor: g.getParameter(e ? e.UNMASKED_VENDOR_WEBGL : g.VENDOR),
      renderer: g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER),
      maxTexture: g.getParameter(g.MAX_TEXTURE_SIZE),
    };
  });
  await p.close();
  let commit = null;
  try {
    commit = execSync('git rev-parse --short HEAD', { cwd: HERE })
      .toString()
      .trim();
  } catch {}
  return {
    browser: `Chromium ${b.version()}（Playwright headless，ANGLE Metal）`,
    gl,
    three:
      (fs
        .readFileSync(path.join(HERE, 'brand/bake.html'), 'utf8')
        .match(/three@([\d.]+)/) || [])[1] || null,
    // 產線三支檔案的內容雜湊（commit 是烘圖當下的 HEAD，還沒 commit 的改動靠這三個雜湊對得上）
    glaze: sha(path.join(HERE, 'r6/glaze.js')),
    build: sha(path.join(HERE, 'build-brand-v3.mjs')),
    bake: sha(fileURLToPath(import.meta.url)),
    commit,
    host: `${os.platform()} ${os.release()} ${os.arch()} · ${os.cpus()[0]?.model || ''}`.trim(),
  };
})();
console.log(
  '儀器：' +
    INSTRUMENT.browser +
    ' · ' +
    (INSTRUMENT.gl?.renderer || '沒有 WebGL2'),
);
const shotOf = (sc, outputs, ms) => ({
  at: new Date().toISOString(),
  canvas: [sc.w, sc.h],
  ...(sc.flat
    ? { flat: sc.flat }
    : {
        tiles: [sc.cols, sc.rows],
        ppt: sc.ppt,
        lodP: sc.lodP ?? null,
        seg: sc.seg,
        tex: sc.tex,
        height: sc.height,
        glaze: { gv: sc.gv ?? 0, flaws: !!sc.flaws, crawl: !!sc.crawl },
        light: { shadow: sc.shadow, map: sc.map },
        grout: !!sc.grout,
        ...(sc.groutColor ? { groutColor: sc.groutColor } : {}),
        ...(sc.bodyColor ? { bodyColor: sc.bodyColor } : {}),
        gap: sc.gap ?? 0,
        seed: sc.seed ?? 0,
        cams: sc.cams,
      }),
  ms: ms ?? null,
  outputs,
  instrument: INSTRUMENT,
});
const outRec = (o, w, h) => ({
  file: o.file,
  w,
  h,
  fmt: o.fmt,
  q: o.q ?? null,
  bytes: fs.statSync(path.join(OUT, o.file)).size,
});
// 輸出尺寸：寬照 o.w（沒給就是畫布寬），高照畫布比例，跟頁面裡縮圖的算法一樣
const outDims = (sc, o) => {
  const w = o.w || sc.w;
  return [w, Math.round((sc.h * w) / sc.w)];
};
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
  manifest[sc.key] = {
    hash: hashOf(sc),
    files: sc.out.map((o) => o.file),
    shot: shotOf(
      sc,
      sc.out.map((o) => outRec(o, ...outDims(sc, o))),
    ),
  };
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
      shot: shotOf(
        sc,
        sc.out.map((o) => outRec(o, ...outDims(sc, o))),
        res.ms?.[sc.key],
      ),
    };
    console.log(
      `  ${sc.key}：${sc.out.length} 檔，${((res.ms?.[sc.key] || 0) / 1000).toFixed(1)} 秒`,
    );
  }
  await page.close();
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
writeShots();
console.log(`完成，共 ${((Date.now() - t0) / 1000).toFixed(1)} 秒`);

// ── 拍攝紀錄：每張圖一行，參數與儀器都查得到 ─────────────
function writeShots() {
  // 拍攝時間用台北時間寫（manifest 裡存 ISO UTC）
  const tpe = (iso) =>
    new Date(Date.parse(iso) + 8 * 3600e3)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19) + ' +0800';
  const kb = (n) =>
    n >= 1048576
      ? (n / 1048576).toFixed(1) + ' MB'
      : Math.round(n / 1024) + ' KB';
  const cam = (c) =>
    c.ortho
      ? `正交 ${c.ortho[0] * 2}×${c.ortho[1] * 2} 單位，從 (${c.pos}) 看 (${c.look})`
      : `透視 fov ${c.fov}°，從 (${c.pos}) 看 (${c.look})`;
  const L = [
    '# 花磚渲染圖拍攝紀錄',
    '',
    '> 由 `docs/brand/tile/bake.mjs` 每次烘圖後自動產生，不要手改。來源：`brand/scenes.json`（場景）＋`brand/bake-manifest.json`（每次實際烘出來的參數與儀器）。',
    '> 起因：2026-12-04 22:4x 哲宇「每一張拍的圖記得都要記錄參數跟儀器哦」。',
    '> 單位：磚寬 100 單位。ppt＝貼圖每片幾像素，lodP＝釉面細節淡出照哪個 ppt 算（出 2x 時釘住原本的，外觀不變），seg＝網格每片幾格。',
    '',
  ];
  const runs = new Map();
  for (const sc of scenes) {
    const s = manifest[sc.key]?.shot;
    L.push(`## ${sc.key}`, '');
    if (!s) {
      L.push(
        '這個場景在拍攝紀錄開始之前烘的，還沒有紀錄，下次重烘會補上。',
        '',
      );
      continue;
    }
    const i = s.instrument || {};
    const id = [
      i.browser,
      i.gl?.renderer,
      i.three,
      i.glaze,
      i.build,
      i.bake,
      i.commit,
    ].join('|');
    if (!runs.has(id)) runs.set(id, { n: runs.size + 1, i });
    const r = runs.get(id).n;
    const p = s.flat
      ? `平面：貼圖 \`tex/${s.flat}.svg\` 直接畫成圖（不進 three.js）`
      : [
          `${s.tiles[0]}×${s.tiles[1]} 片`,
          `ppt ${s.ppt}${s.lodP ? `（lodP ${s.lodP}）` : ''}`,
          `seg ${s.seg}`,
          `貼圖 \`${s.tex}\`／高度 \`${s.height}\``,
          `釉 gv ${s.glaze.gv}${s.glaze.flaws ? '＋燒製瑕疵' : ''}${s.glaze.crawl ? '＋縮釉' : ''}`,
          `陰影 ${s.light.shadow}／map ${s.light.map}`,
          s.grout
            ? `磚縫 ${s.gap}${s.groutColor ? `（磚縫 ${s.groutColor}、素坯 ${s.bodyColor || '預設'}）` : ''}`
            : '無磚縫',
          s.seed ? `seed ${s.seed}` : '',
        ]
          .filter(Boolean)
          .join('，');
    L.push(`- 參數：${p}`);
    for (const c of s.cams || [])
      L.push(`- 相機：${cam(c)}，視窗 ${c.vp.slice(2).join('×')}`);
    L.push(
      `- 畫布 ${s.canvas.join('×')}${s.ms != null ? `，算圖 ${(s.ms / 1000).toFixed(1)} 秒` : ''}，拍攝 ${tpe(s.at)}，儀器第 ${r} 組`,
      '',
      '| 檔案 | 像素 | 格式 | 大小 |',
      '| --- | --- | --- | --- |',
      ...s.outputs.map(
        (o) =>
          `| \`${o.file}\` | ${o.w}×${o.h} | ${o.fmt}${o.q ? ' q' + o.q : ''} | ${kb(o.bytes)} |`,
      ),
      '',
    );
  }
  L.push('## 儀器', '');
  for (const { n, i } of runs.values())
    L.push(
      `${n}. ${i.browser}；GPU ${i.gl?.renderer || '?'}（${i.gl?.vendor || '?'}，最大貼圖 ${i.gl?.maxTexture || '?'}）；three.js ${i.three}；主機 ${i.host}；產線雜湊 glaze \`${i.glaze}\`、build \`${i.build}\`、bake \`${i.bake}\`；烘圖時 HEAD \`${i.commit}\``,
    );
  L.push('');
  fs.writeFileSync(path.join(HERE, 'brand/SHOTS.md'), L.join('\n'));
}
const warn = logs.filter((l) => /error|warn/i.test(l));
if (warn.length) console.log(warn.slice(0, 8).join('\n'));
await b.close();
srv.close();
