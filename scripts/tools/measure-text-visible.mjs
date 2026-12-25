#!/usr/bin/env node
/**
 * measure-text-visible.mjs — 讀者打開一頁，要等多久才看得到字？（#615「字型載入閘門」）
 *
 * 拿一到多份建置結果（dist）比：每份開一個本機 HTTPS 伺服器，讓瀏覽器以為那是
 * https://taiwan.md（justfont 依網域授權，用 localhost 量不到真的字型）。站上檔案從本機來，
 * 字型從真的 justfont／Google 來；統計與其他第三方一律擋掉，不會污染 GA。
 *
 * 每次載入都是全新的瀏覽器內容（無快取），網速與 CPU 用 DevTools 協定節流：
 *   slow4g  1.6 Mbps、往返 150 ms、CPU 慢 4 倍（Lighthouse 手機那一組）
 *   cable   10 Mbps、往返 40 ms、CPU 不節流
 *
 * 輸出中位數（毫秒）：
 *   htmlAt   HTML 開始解析（body 出現）
 *   visible  文字第一次「沒有被藏起來」（html visibility、body opacity 都放行）
 *   fcp／lcp 瀏覽器回報的首次內容繪製、最大內容繪製
 *   font     justfont 換上去的時間（jf-active）
 *   cls      版面位移分數（0.1 以下算好）
 *
 * 用法：
 *   node scripts/tools/measure-text-visible.mjs --dist before=/tmp/a,after=/tmp/b \
 *        --paths /en/,/food/三峽茶/ [--runs 5] [--profiles slow4g,cable]
 * 各版本交錯著量，機器忙起來兩邊一起慢，差距仍可比。
 */
import { chromium } from 'playwright';
import { createServer } from 'node:https';
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
const dists = (opt('dist', 'dist') || '').split(',').map((s) => {
  const i = s.indexOf('=');
  return i < 0 ? [s, s] : [s.slice(0, i), s.slice(i + 1)];
});
const paths = opt('paths', '/,/en/').split(',');
const runs = Number(opt('runs', '5'));
const PROFILES = {
  slow4g: { down: 1.6e6 / 8, up: 750e3 / 8, latency: 150, cpu: 4, w: 390 },
  cable: { down: 10e6 / 8, up: 5e6 / 8, latency: 40, cpu: 1, w: 1440 },
};
const profiles = opt('profiles', 'slow4g,cable').split(',');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};
const GZIP = new Set(['.html', '.css', '.js', '.json', '.svg']);

const tmp = mkdtempSync(join(tmpdir(), 'twmd-cert-'));
execFileSync(
  'openssl',
  `req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=taiwan.md -keyout ${tmp}/k.pem -out ${tmp}/c.pem`.split(
    ' ',
  ),
  { stdio: 'ignore' },
);
const tls = {
  key: readFileSync(`${tmp}/k.pem`),
  cert: readFileSync(`${tmp}/c.pem`),
};
rmSync(tmp, { recursive: true });

function serve(root) {
  const cache = new Map();
  const server = createServer(tls, (req, res) => {
    const pathname = decodeURIComponent(
      new URL(req.url, 'https://taiwan.md').pathname,
    ).normalize('NFC');
    let file = join(root, normalize(pathname));
    if (existsSync(file) && statSync(file).isDirectory())
      file = join(file, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    const ext = extname(file);
    if (!cache.has(file)) {
      const raw = readFileSync(file);
      cache.set(file, GZIP.has(ext) ? gzipSync(raw) : raw);
    }
    res.writeHead(200, {
      'content-type': TYPES[ext] || 'application/octet-stream',
      ...(GZIP.has(ext) ? { 'content-encoding': 'gzip' } : {}),
    });
    res.end(cache.get(file));
  });
  return new Promise((ok) =>
    server.listen(0, '127.0.0.1', () =>
      ok({ server, port: server.address().port }),
    ),
  );
}

const ALLOW =
  /(^|\.)(justfont\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;

async function load(browser, path, profile) {
  const p = PROFILES[profile];
  const ctx = await browser.newContext({
    ignoreHTTPSErrors: true,
    viewport: { width: p.w, height: p.w < 600 ? 844 : 900 },
  });
  const page = await ctx.newPage();
  // 只擋第三方；站上檔案不經過攔截，節流才算得到它
  await page.route(
    (u) => u.hostname !== 'taiwan.md' && !ALLOW.test(u.hostname),
    (r) => r.abort(),
  );
  await page.addInitScript(() => {
    const m = (window.__m = { cls: 0 });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries())
        if (e.name === 'first-contentful-paint') m.fcp = e.startTime;
    }).observe({ type: 'paint', buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) m.lcp = e.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) m.cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
    const tick = () => {
      const html = document.documentElement;
      if (document.body) {
        m.htmlAt ??= performance.now();
        if (
          m.visible === undefined &&
          document.querySelector('main') &&
          getComputedStyle(html).visibility === 'visible' &&
          Number(getComputedStyle(document.body).opacity) > 0
        )
          m.visible = performance.now();
        if (m.font === undefined && html.classList.contains('jf-active'))
          m.font = performance.now();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: p.latency,
    downloadThroughput: p.down,
    uploadThroughput: p.up,
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: p.cpu });
  await page.goto('https://taiwan.md' + encodeURI(path), {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });
  await page
    .waitForFunction(() => window.__m.font !== undefined, null, {
      timeout: 12000,
    })
    .catch(() => {});
  await page.waitForTimeout(700);
  const m = await page.evaluate(() => window.__m);
  await ctx.close();
  return m;
}

const median = (a) => {
  const s = a.filter((x) => typeof x === 'number').sort((x, y) => x - y);
  return s.length ? s[Math.floor(s.length / 2)] : null;
};

const targets = await Promise.all(
  dists.map(async ([name, root]) => {
    const s = await serve(root);
    const browser = await chromium.launch({
      executablePath: process.env.CHROMIUM_PATH,
      args: [`--host-resolver-rules=MAP taiwan.md:443 127.0.0.1:${s.port}`],
    });
    return { name, browser, ...s };
  }),
);
const out = [];
for (const profile of profiles)
  for (const path of paths) {
    const got = targets.map(() => []);
    for (let i = 0; i < runs; i++)
      // 同一輪各版本同時開跑：機器忙碌程度相同
      await Promise.all(
        targets.map(async (t, k) =>
          got[k].push(await load(t.browser, path, profile)),
        ),
      );
    targets.forEach((t, k) => {
      const row = { profile, path, ver: t.name };
      for (const f of ['htmlAt', 'visible', 'fcp', 'lcp', 'font'])
        row[f] = Math.round(median(got[k].map((m) => m[f])) ?? -1);
      row.cls = Number((median(got[k].map((m) => m.cls)) ?? 0).toFixed(3));
      row.fontRuns = `${got[k].filter((m) => m.font).length}/${runs}`;
      out.push(row);
    });
  }
console.table(out);
for (const t of targets) {
  await t.browser.close();
  t.server.close();
}
