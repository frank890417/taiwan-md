// Serve captured zh-hant Wikipedia HTML at BASE. No third-party scripts or subresources.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
const base = process.env.BASE;
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const dir = fileURLToPath(new URL('.', import.meta.url));
const ext = resolve(dir, 'build/chromium');
const id = createHash('sha256')
  .update(ext)
  .digest('hex')
  .slice(0, 32)
  .replace(/./g, (c) => String.fromCharCode(97 + parseInt(c, 16)));
const shots = resolve(dir, 'shots');
await mkdir(shots, { recursive: true });
const context = await chromium.launchPersistentContext('', {
  channel: 'chromium',
  executablePath: process.env.CHROMIUM,
  viewport: { width: 1120, height: 740 },
  args: [
    '--disable-extensions-except=' + ext,
    '--load-extension=' + ext,
    '--disable-background-networking',
  ],
});
try {
  context.setDefaultTimeout(6000);
  await context.route('**/*', async (route) => {
    if (route.request().url().startsWith('chrome-extension:'))
      return route.continue();
    if (
      !route
        .request()
        .url()
        .startsWith(base + '/') ||
      route.request().resourceType() !== 'document'
    )
      return route.abort();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        'content-security-policy':
          "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'",
      },
    });
  });
  const page = context.pages()[0];
  const controller = await context.newPage();
  await controller.goto('chrome-extension://' + id + '/popup.html');
  await page.bringToFront();
  const snap = async (name) =>
    page.screenshot({ path: resolve(shots, name + '.png') });
  for (const [slug, word, name] of [
    ['服务器', '服務器', 'mark'],
    ['软件', '軟件', 'hover'],
    ['数据库', '數據庫', 'replace'],
  ]) {
    await page.goto(base + '/' + encodeURIComponent(slug) + '.html');
    await page.addStyleTag({
      content: `
    body{margin:0;background:#f5f6f7;color:#202122;font:19px/1.85 system-ui}
    body:before{content:"維基百科　／　繁體中文　　·　　本機閱讀版";display:block;background:white;border-bottom:1px solid #c8ccd1;padding:14px 8%;font-size:16px}
    body *:not([style*="2147483647"],:has(#mw-content-text),#mw-content-text,#mw-content-text *){display:none!important}
    #mw-content-text{max-width:880px;margin:auto;padding:24px 48px;background:white}
    #mw-content-text:before{content:attr(data-title);display:block;font:bold 33px serif;border-bottom:1px solid #aaa;padding-bottom:12px}
    #mw-content-text :is(table,figure,img,nav,.hatnote,.noprint,.shortdescription,.infobox,.navbox,.sidebar,.metadata,.mw-editsection,.ambox,.right,.thumb,style,script){display:none!important}
    a{color:#365b98;text-decoration:none}p{margin:16px 0}
   `,
    });
    await page
      .locator('#mw-content-text')
      .evaluate((el) => (el.dataset.title = document.title.split(' - ')[0]));
    const found = page
      .locator('#mw-content-text [data-twmd-term]:visible', { hasText: word })
      .first();
    await found.waitFor();
    const popupPromise = context.waitForEvent('page');
    await controller.evaluate(() =>
      chrome.tabs.create({
        url: chrome.runtime.getURL('popup.html'),
        active: false,
      }),
    );
    const popup = await popupPromise;
    await popup.waitForLoadState();
    await popup.locator('#mark[aria-pressed=true]').waitFor();
    console.log(slug, await popup.locator('#summary').innerText());
    if (name === 'hover') {
      assert.equal(
        await found.evaluate((el) => el.style.borderBottomStyle),
        'dotted',
      );
      await found.hover();
      await page.waitForTimeout(120);
      assert.ok(
        await page.evaluate(() =>
          [...document.body.children].some(
            (el) => el.style.zIndex === '2147483647',
          ),
        ),
      );
    }
    if (name === 'replace') {
      await popup.click('#replace');
      await popup.locator('#replace[aria-pressed=true]').waitFor();
      assert.equal(
        await page
          .locator('#mw-content-text [data-twmd-term]', { hasText: word })
          .count(),
        0,
      );
      console.log(await popup.locator('#summary').innerText());
    }
    await snap(name);
    if (name === 'hover') {
      await found.focus();
      await page.keyboard.press('Enter');
      assert.equal(
        await page.evaluate(() => document.activeElement.style.zIndex),
        '2147483647',
      );
      await page.keyboard.press('Escape');
      assert.equal(
        await page.evaluate(() => document.activeElement.dataset.twmdTerm),
        'software',
      );
      console.log('PASS: keyboard Enter / Escape');
      await popup.click('#replace');
      await popup.locator('#replace[aria-pressed=true]').waitFor();
      assert.ok(
        (await page.locator('#mw-content-text').textContent()).includes(
          '香港譯軟件',
        ),
      );
      console.log('PASS: 香港譯軟件 preserved across <b>');
    }
    await popup.click('#original');
    await popup.locator('#original[aria-pressed=true]').waitFor();
    assert.equal(await page.locator('[data-twmd-term]').count(), 0);
    assert.ok(
      (await page.locator('#mw-content-text').textContent()).includes(word),
    );
    if (name === 'replace') {
      await popup.check('#off');
      await popup.getByText('本站已停用').waitFor();
      await page.reload();
      await popup.reload();
      await popup.getByText('本站已停用').waitFor();
      assert.equal(await page.locator('[data-twmd-term]').count(), 0);
      await popup.uncheck('#off');
      await popup.locator('#mark[aria-pressed=true]').waitFor();
      await page.evaluate(() => {
        const div = document.createElement('div');
        div.id = 'dynamic';
        div.innerHTML =
          '<code>軟件</code><textarea>軟件</textarea><div contenteditable>軟件</div><p>軟件</p>';
        document.body.append(div);
      });
      await page
        .locator('#dynamic p [data-twmd-term]')
        .waitFor({ state: 'attached' });
      assert.equal(await page.locator('#dynamic [data-twmd-term]').count(), 1);
      await popup.screenshot({
        path: resolve(shots, 'popup.png'),
        clip: {
          x: 0,
          y: 0,
          width: 340,
          height: await popup.locator('body').evaluate((el) => el.offsetHeight),
        },
      });
    }
    await popup.close();
  }
  console.log(
    'PASS: unpacked Chromium, hover, replace, restore, site pause/reload/resume, dynamic text, protected fields',
  );
} finally {
  await context.close();
}
