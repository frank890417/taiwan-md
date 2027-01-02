// 自帶測試頁的 Chromium 回歸測試：node apps/terminology-extension/browser.mjs
// EXT 可指定解開的擴充功能資料夾，預設測 build/chromium。
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const dir = fileURLToPath(new URL('.', import.meta.url));
const ext = resolve(process.env.EXT || resolve(dir, 'build/chromium'));
const id = createHash('sha256')
  .update(ext)
  .digest('hex')
  .slice(0, 32)
  .replace(/./g, (c) => String.fromCharCode(97 + parseInt(c, 16)));
const html = `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>軟件</title>
<body style="font:20px/2 sans-serif"><h1>測試頁</h1>
<p id="a">請將備份存到服務器，再開視頻。</p><p id="ctx">推薦算法</p>
<p id="gloss">香港譯<b>軟件</b></p><p id="tv">公視頻道與收視頻率</p>
<code>軟件</code><textarea>軟件</textarea><blockquote>軟件</blockquote>
<div id="edit">可編輯的軟件</div><div id="fuzz"></div></body></html>`;
// 照抄 invade.tw 首頁「侵略性詞彙字典」的十二張卡（2027-01-02 截圖），版面同樣是一格一個詞。
const cards = [
  ['視頻', '影片、視頻'],
  ['高清', '高畫質、高音質'],
  ['學渣', '吊車尾、後段班'],
  ['大面積', '大範圍'],
  ['抽風', '故障、發神經'],
  ['魔怔', '著魔、走火入魔'],
  ['拉滿', '十足、爆表'],
  ['酸奶', '優格'],
  ['牛逼', '厲害'],
  ['實時', '即時'],
  ['社牛', '熱情'],
  ['走心', '在意'],
];
const cardsHtml = `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>侵略性詞彙字典</title>
<body style="font:16px/1.6 sans-serif"><div class="ts-header">侵略性詞彙字典</div>
<div class="ts-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${cards
  .map(
    ([word, correct]) =>
      `<div class="column"><a href="#${word}" class="ts-box"><div class="ts-content"><div class="ts-text is-bold">${word}</div><div class="ts-text is-secondary">${correct}</div></div></a></div>`,
  )
  .join('')}</div></body></html>`;
const server = createServer((req, res) => {
  res.setHeader('content-type', 'text/html; charset=utf-8');
  // 比照 GitHub 這類嚴格的網站，確認提示框與標示不靠頁面放行樣式。
  res.setHeader(
    'content-security-policy',
    "default-src 'none'; style-src 'unsafe-hashes' 'sha256-none'; script-src 'none'",
  );
  res.end(req.url === '/cards' ? cardsHtml : html);
}).listen(0, '127.0.0.1');
await new Promise((done) => server.once('listening', done));
const base = `http://127.0.0.1:${server.address().port}/`;
const context = await chromium.launchPersistentContext('', {
  channel: 'chromium',
  executablePath: process.env.CHROMIUM,
  viewport: { width: 1000, height: 740 },
  args: [
    '--disable-extensions-except=' + ext,
    '--load-extension=' + ext,
    '--disable-background-networking',
  ],
});
const check = (name) => console.log('PASS: ' + name);
try {
  context.setDefaultTimeout(6000);
  const page = context.pages()[0];
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.goto(base);
  const popup = await context.newPage();
  await popup.goto(`chrome-extension://${id}/popup.html`);
  // 擴充功能沒有讀網址的權限，只有一般網頁那個分頁會回話。
  const tabId = await popup.evaluate(async () => {
    for (const { id } of await chrome.tabs.query({}))
      try {
        await chrome.tabs.sendMessage(id, { type: 'twmd-reader' });
        return id;
      } catch {}
  });
  const send = (mode) =>
    popup.evaluate(
      ([id, mode]) =>
        chrome.tabs.sendMessage(id, { type: 'twmd-reader', mode }),
      [tabId, mode],
    );
  const text = (selector) => page.locator(selector).textContent();
  const painted = () =>
    page.evaluate(() =>
      Object.fromEntries(
        [...CSS.highlights].map(([name, set]) => [
          name,
          [...set].map((r) =>
            r.startContainer.data.slice(r.startOffset, r.endOffset),
          ),
        ]),
      ),
    );
  const before = await page.content();
  let state = await send();
  assert.equal(state.mode, 'mark');
  assert.deepEqual(
    state.terms.map((t) => t.from).sort(),
    ['服務器', '算法', '視頻', '軟件'].sort(),
  );
  assert.equal(await page.content(), before);
  assert.deepEqual((await painted())['twmd-swap'], ['服務器', '視頻', '軟件']);
  check('標示不改動網頁內容，電視頻道、程式碼、引文、表單不標');

  await page.bringToFront();
  const spot = (selector, word) =>
    page.evaluate(
      ([selector, word]) => {
        const node = document.querySelector(selector).firstChild;
        const range = document.createRange();
        range.setStart(node, node.data.indexOf(word));
        range.setEnd(node, node.data.indexOf(word) + word.length);
        const r = range.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      },
      [selector, word],
    );
  const card = page.locator('html > div[style*="2147483647"]');
  await page.mouse.move(...(await spot('#a', '服務器')));
  await card.waitFor();
  const box = await card.boundingBox();
  assert.ok(box.width > 200 && box.height > 100, JSON.stringify(box));
  assert.equal(
    await card.evaluate((el) => getComputedStyle(el).backgroundColor),
    'rgb(255, 253, 246)',
  );
  await page.mouse.move(box.x + 40, box.y + 30, { steps: 4 });
  await page.waitForTimeout(500);
  assert.equal(await card.count(), 1);
  await page.mouse.move(900, 700);
  await card.waitFor({ state: 'detached' });
  await page.mouse.move(...(await spot('#ctx', '算法')));
  await card.waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await card.count(), 0);
  check('滑過出現提示、移進提示不消失、移開與 Esc 會關閉，嚴格 CSP 下樣式正常');

  state = await send('replace');
  assert.equal(await text('#a'), '請將備份存到伺服器，再開影片。');
  assert.equal(await text('#ctx'), '推薦算法');
  assert.equal(await text('#gloss'), '香港譯軟件');
  assert.equal(await text('#tv'), '公視頻道與收視頻率');
  assert.equal(await text('#edit'), '可編輯的軟體');
  await page.evaluate(
    () => (document.querySelector('#edit').contentEditable = 'true'),
  );
  await page.waitForTimeout(150);
  assert.equal(await text('#edit'), '可編輯的軟件');
  await page.evaluate(() =>
    document.querySelector('#edit').removeAttribute('contenteditable'),
  );
  await send('original');
  assert.equal(await page.content(), before);
  assert.deepEqual(await painted(), {
    'twmd-swap': [],
    'twmd-context': [],
    'twmd-changed': [],
  });
  check('替換、還原後與原網頁一字不差，變成編輯區時先還原');

  // 網頁框架會一直握著同一個文字節點。隨機增刪改搬，畫面必須跟框架想的一致。
  for (const mode of ['mark', 'replace']) {
    await send(mode);
    const wrong = await page.evaluate(async (mode) => {
      const words = ['視頻', '軟件', '服務器', '公視頻道', '你好', 'abc', '。'];
      const to = { 視頻: '影片', 軟件: '軟體', 服務器: '伺服器' };
      let seed = 7;
      const rand = (n) => (seed = (seed * 48271) % 2147483647) % n;
      const phrase = () =>
        Array.from({ length: 1 + rand(3) }, () => words[rand(7)]).join('，');
      const shown = (s) =>
        s
          .split('，')
          .map((w) => (mode === 'replace' && to[w]) || w)
          .join('，');
      const host = document.querySelector('#fuzz');
      const model = [];
      const bad = [];
      for (let i = 0; i < 3000; i++) {
        const at = model.length ? rand(model.length) : 0;
        const op = model.length < 4 ? 0 : model.length > 40 ? 1 : rand(5);
        if (op === 0) {
          const value = phrase();
          const node = document.createTextNode(value);
          const p = document.createElement('p');
          p.append(node, document.createElement('i'));
          host.insertBefore(p, model[at]?.p ?? null);
          model.splice(at, 0, { p, node, value });
        } else if (op === 1) {
          const [{ p, node }] = model.splice(at, 1);
          p.removeChild(node);
          host.removeChild(p);
        } else if (op === 2) {
          model[at].node.nodeValue = model[at].value = phrase();
        } else if (op === 3) {
          const more = '，' + phrase();
          model[at].node.appendData(more);
          model[at].value += more;
        } else {
          const [item] = model.splice(at, 1);
          host.insertBefore(item.p, model[0].p);
          model.unshift(item);
        }
        if (i % 5 === 0) await new Promise((r) => setTimeout(r, rand(9)));
        if (i % 250 === 249) {
          await new Promise((r) => setTimeout(r, 200));
          for (const { node, value, p } of model)
            if (node.data !== shown(value) || p.firstChild !== node)
              bad.push([node.data, shown(value)]);
        }
      }
      window.fuzzModel = model;
      return bad;
    }, mode);
    assert.deepEqual(wrong.slice(0, 5), []);
    await send('original');
    assert.ok(
      await page.evaluate(() =>
        window.fuzzModel.every(({ node, value }) => node.data === value),
      ),
    );
    await page.evaluate(() =>
      document.querySelector('#fuzz').replaceChildren(),
    );
    check(`${mode}：隨機改網頁 3,000 次，畫面與網頁自己的狀態一致`);
  }

  await send('mark');
  await page.evaluate(() => {
    const body = document.createElement('body');
    body.innerHTML = '<p>換頁後的軟件</p>';
    document.body.replaceWith(body);
  });
  await page.waitForTimeout(150);
  assert.deepEqual((await painted())['twmd-swap'], ['軟件']);
  check('不重新載入的換頁，新內容照樣標示');

  // 面板：以分頁開啟時沒有「目前分頁」，改由查詢結果指到測試頁。
  await popup.addInitScript((id) => {
    chrome.tabs.query = async () => [{ id }];
  }, tabId);
  await page.reload();
  await popup.reload();
  await popup.locator('#mark[aria-pressed=true]').waitFor();
  assert.equal(await popup.locator('#terms a').count(), 4);
  await popup.click('#replace');
  await popup.getByText('已替換 3 處，保留提示 2 處').waitFor();
  await popup.check('#off');
  await popup.getByText('本站已停用').waitFor();
  assert.equal(await popup.locator('#terms').isVisible(), false);
  await page.reload();
  await popup.reload();
  await popup.getByText('本站已停用').waitFor();
  assert.equal(await text('#a'), '請將備份存到服務器，再開視頻。');
  await popup.uncheck('#off');
  await popup.locator('#mark[aria-pressed=true]').waitFor();
  check('面板三種模式、詞條清單、停用網站與恢復');
  if (process.env.SHOT) await popup.screenshot({ path: process.env.SHOT });

  // 大頁面不能卡住。
  await page.evaluate(() => {
    const box = document.createElement('div');
    box.id = 'big';
    box.innerHTML = Array.from(
      { length: 40000 },
      (_, i) =>
        `<p>第 ${i} 段 <b>plain</b> ${i % 20 ? '一般文字' : '軟件'}</p>`,
    ).join('');
    document.body.append(box);
  });
  await page.waitForTimeout(1500);
  const timing = await popup.evaluate(async (id) => {
    const run = async (mode) => {
      const start = performance.now();
      await chrome.tabs.sendMessage(id, { type: 'twmd-reader', mode });
      return Math.round(performance.now() - start);
    };
    return { original: await run('original'), mark: await run('mark') };
  }, tabId);
  console.log('16 萬個文字節點、2,000 處命中', timing);
  assert.ok(timing.mark < 1500, JSON.stringify(timing));
  assert.deepEqual(errors, []);
  check('大頁面與零頁面錯誤');

  const sheet = await context.newPage();
  await sheet.goto(base + 'cards');
  await sheet.waitForFunction(
    (n) => [...CSS.highlights].reduce((sum, [, set]) => sum + set.size, 0) >= n,
    cards.length,
  );
  const lines = await sheet.evaluate(() =>
    Object.fromEntries(
      [...CSS.highlights].map(([name, set]) => [
        name,
        [...set].map((r) =>
          r.startContainer.data.slice(r.startOffset, r.endOffset),
        ),
      ]),
    ),
  );
  for (const [word] of cards)
    assert.ok(
      lines[word === '視頻' ? 'twmd-swap' : 'twmd-context'].includes(word),
      word + ' ' + JSON.stringify(lines),
    );
  if (process.env.CARDS_SHOT)
    await sheet.screenshot({ path: process.env.CARDS_SHOT });
  check('invade.tw 十二張卡的詞都標到，視頻可換，其餘看語境');
} finally {
  await context.close();
  server.close();
}
