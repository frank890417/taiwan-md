// 建置後以 BASE 指到本機預覽，SHOTS 指到裁切樣張目錄。只讀 HTML 與圖片，不連外。
// 以下是置中裁切的模擬情境，各平台和客戶端實際顯示可能不同。
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { termOgKey } from '../src/utils/term-og.mjs';

const { BASE, SHOTS, PW_CORE } = process.env;
assert(
  BASE && SHOTS && ['127.0.0.1', 'localhost'].includes(new URL(BASE).hostname),
);
await mkdir(SHOTS, { recursive: true });
const browser = await createRequire(import.meta.url)(
  PW_CORE || 'playwright',
).chromium.launch();
const seen = new Set();
const crops = [
  ['Facebook', 1.91],
  ['LINE', 1],
  ['X', 2],
  ['Threads', 1200 / 630],
];
try {
  const page = await browser.newPage({
    viewport: { width: 1160, height: 900 },
    deviceScaleFactor: 1.5,
    javaScriptEnabled: false,
  });
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === BASE
      ? route.continue()
      : route.abort(),
  );
  const get = async (path) => {
    const response = await page.request.get(new URL(path, BASE).href, {
      maxRedirects: 0,
    });
    assert.equal(response.status(), 200, path);
    return response;
  };
  const { entries } = await (await get('/og-term/manifest.json')).json();
  for (const lang of ['zh-TW', 'en'])
    for (const id of [undefined, 'server', '波士尼亞赫塞哥維納']) {
      const path =
        (lang === 'en' ? '/en' : '') + '/terminology/' + (id ? id + '/' : '');
      const html = await (await get(path)).text();
      await page.setContent(
        '<head>' +
          html
            .match(/<head[^>]*>([\s\S]*?)<\/head>/i)[1]
            .match(/<meta\b[^>]*>/gi)
            .join('') +
          '</head>',
      );
      const meta = async (key) =>
        page
          .locator(`meta[name="${key}"],meta[property="${key}"]`)
          .getAttribute('content', { timeout: 3000 });
      const key = termOgKey(lang, id);
      const url = await meta('og:image');
      assert.match(entries[key], /^[a-f0-9]{16}$/);
      assert.equal(
        url,
        `https://taiwan.md/og-term/${encodeURIComponent(key)}.png?v=${entries[key]}`,
      );
      assert(!seen.has(url));
      seen.add(url);
      for (const field of ['title', 'description', 'image']) {
        const value = await meta('og:' + field);
        assert(value && value === (await meta('twitter:' + field)), field);
      }
      assert.equal(await meta('twitter:card'), 'summary_large_image');
      assert.equal(await meta('og:image:type'), 'image/png');
      assert.equal(await meta('og:image:width'), '1200');
      assert.equal(await meta('og:image:height'), '630');
      const title = await meta('og:title'),
        description = await meta('og:description');
      assert(
        title.includes(
          id === 'server'
            ? '伺服器'
            : id ||
                (lang === 'en' ? 'Terminology Preservation' : '用語保存計畫'),
        ),
      );
      if (id === 'server')
        for (const word of [
          '伺服器',
          '服務器',
          lang === 'en' ? 'Hong Kong' : '香港',
        ])
          assert(description.includes(word), description);
      if (id && id !== 'server')
        assert.match(
          description,
          lang === 'en' ? /pending verification/ : /待查證/,
        );
      const src = new URL(url);
      const png = await get(src.pathname + src.search);
      assert.match(png.headers()['content-type'], /^image\/png/);
      const bytes = await png.body();
      assert.equal(bytes.subarray(1, 4).toString(), 'PNG');
      assert.deepEqual(
        [bytes.readUInt32BE(16), bytes.readUInt32BE(20)],
        [1200, 630],
      );
      console.log(path, '200', url, '200 PNG 1200×630', title, description);
      if (id && id !== 'server') continue;
      await page.setContent(`<style>
    body{background:#f0f4f2;color:#13222a;font:20px system-ui;margin:0;padding:30px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
    section{background:white;padding:18px;border-radius:16px}
    div{height:274px;display:grid;place-items:center}
    img{object-fit:cover;max-width:100%}
    small{color:#007864}
    </style>${crops.map(([name, ratio]) => `<section><b>${name}</b>　<small>${ratio.toFixed(2)} ∶ 1</small><div><img width="${Math.round(248 * ratio)}" height="248" src="data:image/png;base64,${bytes.toString('base64')}"></div><strong></strong></section>`).join('')}`);
      await page
        .locator('strong')
        .evaluateAll(
          (els, title) => els.forEach((el) => (el.textContent = title)),
          title,
        );
      await page.screenshot({
        path: join(SHOTS, lang + '-' + (id || 'overview') + '.png'),
        fullPage: true,
      });
    }
  console.log('PASS', seen.size, 'pages, 4 screenshots');
} finally {
  await browser.close();
}
