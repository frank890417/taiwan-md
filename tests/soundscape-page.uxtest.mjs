/**
 * soundscape-page.uxtest.mjs — 聲景頁在真的瀏覽器裡走一遍。
 *
 * 前置：先有一個服務中的站（npx astro dev --port 4364，或服務 dist/）。
 * Run: npm run test:soundscape-page -- --base http://localhost:4364 [--out <截圖資料夾>] [--channel chrome]
 *
 * 看的事：按播放前沒有任何音檔請求；同時只響一段；只用鍵盤能切換看法、選、播放、暫停、
 * 快轉；單段連結；關掉 JavaScript 仍能播站上有檔的聲音；窄螢幕不左右捲。
 */
import { chromium } from 'playwright';
import path from 'node:path';

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > 0 ? process.argv[i + 1] : d;
};
const BASE = arg('base', 'http://localhost:4364').replace(/\/$/, '');
const OUT = arg('out');
let failures = 0;
/** 各段同時跑，所以每段自己收結果，跑完再一起印 */
const section = async (title, run) => {
  const lines = [title];
  try {
    await run((name, ok, detail = '') => {
      lines.push(
        `  ${ok ? '✓' : '✗'} ${name}${ok || !detail ? '' : ` — ${detail}`}`,
      );
      if (!ok) failures++;
    });
  } catch (e) {
    lines.push(`  ✗ 中途停下 — ${e.message.split('\n')[0]}`);
    failures++;
  }
  console.log(lines.join('\n'));
};
const AUDIO =
  /\.(mp3|m4a|ogg|oga|opus|wav|flac|webm)(\?|$)|\/assets\/sounds\//i;

const browser = await chromium.launch({
  channel: arg('channel'), // 沒下載 Playwright 的瀏覽器時，用 --channel chrome
  args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});
/** 開一頁，並記下所有音檔請求與程式錯誤 */
async function open(url, options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    ...options,
  });
  const page = await context.newPage();
  const audio = [];
  const errors = [];
  page.on('request', (r) => {
    if (r.resourceType() === 'media' || AUDIO.test(new URL(r.url()).pathname))
      audio.push(r.url());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}${url}`, { waitUntil: 'load' });
  if (options.javaScriptEnabled !== false && /soundscape/.test(url))
    await page.waitForSelector('.soundscape-page.is-ready');
  await page.waitForTimeout(800);
  return { page, audio, errors, context };
}
const pressed = (page, sel) => page.locator(sel).getAttribute('aria-pressed');
const playing = (page) =>
  page.waitForFunction(
    () =>
      document.querySelector('[data-toggle]')?.getAttribute('aria-pressed') ===
      'true',
    null,
    { timeout: 10000 },
  );

try {
  const audioAndPlayer = section('音檔請求與播放器', async (check) => {
    const home = await open('/');
    check('首頁沒有音檔請求', home.audio.length === 0, home.audio.join());
    await home.context.close();

    const { page, audio, errors, context } = await open('/soundscape/');
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    for (const v of ['hours', 'cats', 'map'])
      await page.locator(`[data-view="${v}"]`).click();
    await page.waitForTimeout(500);
    check('捲到底、切換看法，都沒有音檔請求', audio.length === 0, audio.join());
    const card = page.locator('.ss-sound[data-src]').first();
    await card.locator('[data-play]').click();
    await playing(page);
    const src = await card.getAttribute('data-src');
    // 按鈕先變成播放中，請求才送出，所以等到第一個請求為止
    for (let i = 0; i < 50 && !audio.length; i++)
      await page.waitForTimeout(100);
    check(
      '按播放後只抓那一段',
      audio.length > 0 &&
        audio.every((u) => new URL(u).pathname === encodeURI(decodeURI(src))),
      audio.join() || '沒有任何請求',
    );

    const second = page.locator('.ss-sound[data-src]').nth(1);
    await second.locator('[data-play]').click();
    await page.waitForTimeout(600);
    check(
      '同時只有一段在播',
      (await page
        .locator('.ss-sound [data-play][aria-pressed="true"]')
        .count()) === 1 &&
        (await second.locator('[data-play]').getAttribute('aria-pressed')) ===
          'true',
    );
    const title = () => page.locator('[data-now]').textContent();
    const two = await title();
    await page.locator('[data-next]').click();
    check('下一個', (await title()) !== two);
    await page.locator('[data-prev]').click();
    check('上一個回到原來那段', (await title()) === two);
    const box = await page.locator('[data-player-wave]').boundingBox();
    await page.mouse.click(box.x + box.width * 0.5, box.y + box.height / 2);
    await page.waitForTimeout(300);
    const at = await page
      .locator('[data-player-wave]')
      .evaluate((w) => Number(w.style.getPropertyValue('--p')));
    check('點波形中間會跳到一半', at > 0.4 && at < 0.75, String(at));
    await page.locator('[data-close]').click();
    check('關閉後播放器收起', await page.locator('[data-player]').isHidden());
    check('沒有程式錯誤', errors.length === 0, errors.join(' / '));
    await context.close();
  });

  const keyboard = section('只用鍵盤', async (check) => {
    const { page, context } = await open('/soundscape/');
    await page.locator('[data-view="map"]').focus();
    await page.keyboard.press('Tab');
    const focus = () =>
      page.evaluate(() => {
        const e = document.activeElement;
        const s = getComputedStyle(e);
        return {
          view: e.dataset.view,
          hour: e.dataset.hourBtn,
          play: 'play' in e.dataset && !!e.closest('.ss-sound[data-src]'),
          marker: e.classList.contains('ss-marker'),
          ring: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2,
        };
      });
    const f1 = await focus();
    check('Tab 走到「時辰」，看得到焦點框', f1.view === 'hours' && f1.ring);
    await page.keyboard.press('Enter');
    check(
      'Enter 切到時辰',
      (await pressed(page, '[data-view="hours"]')) === 'true',
    );
    check('看法寫進網址', page.url().includes('view=hours'));
    let f = f1;
    for (let i = 0; i < 12 && f.hour === undefined; i++) {
      await page.keyboard.press('Tab');
      f = await focus();
    }
    const from = Number(f.hour);
    await page.keyboard.press('ArrowRight');
    f = await focus();
    check('時辰用方向鍵換整點', Number(f.hour) === (from + 1) % 24 && f.ring);
    await page.locator('[data-view="map"]').focus();
    await page.keyboard.press('Space');
    for (let i = 0; i < 12 && !f.marker; i++) {
      await page.keyboard.press('Tab');
      f = await focus();
    }
    check('Tab 走得到地圖記號，看得到焦點框', f.marker && f.ring);
    for (let i = 0; i < 400 && !f.play; i++) {
      await page.keyboard.press('Tab');
      f = await focus();
    }
    check('Tab 走得到清單的播放鍵，看得到焦點框', f.play && f.ring);
    await page.keyboard.press('Enter');
    await playing(page);
    check('Enter 開始播放', true);
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
    check('空白鍵暫停', (await pressed(page, '[data-toggle]')) === 'false');
    const wave = page.locator('[data-player-wave]');
    await wave.focus();
    const before = Number(await wave.getAttribute('aria-valuenow'));
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    const after = Number(await wave.getAttribute('aria-valuenow'));
    check('方向鍵往後 5 秒', after - before >= 4, `${before} → ${after}`);
    await context.close();
  });

  const links = section('單段連結', async (check) => {
    const probe = await open('/soundscape/');
    const id = await probe.page
      .locator('.ss-sound')
      .last()
      .getAttribute('data-id');
    await probe.context.close();
    const { page, audio, context } = await open(
      `/soundscape/?view=hours#sound-${id}`,
    );
    const target = page.locator('.ss-sound.is-target');
    await page.waitForTimeout(800);
    check(
      '打開連結會捲到那一段並標示',
      (await target.getAttribute('data-id')) === id &&
        (await target.evaluate((e) => {
          const r = e.getBoundingClientRect();
          return r.top < innerHeight && r.bottom > 0;
        })),
    );
    check('不自動播放', audio.length === 0, audio.join());
    const y = () => page.evaluate(() => Math.round(scrollY));
    await page.waitForTimeout(1500);
    const stay = await y();
    await page.mouse.wheel(0, -600);
    await page.waitForTimeout(800);
    check('到位之後，讀者捲得走', (await y()) < stay - 300);
    await context.close();
  });

  const noJs = section('關掉 JavaScript', async (check) => {
    const { page, context } = await open('/soundscape/', {
      javaScriptEnabled: false,
    });
    const files = await page.locator('.ss-sound[data-src]').count();
    const native = await page
      .locator('.ss-sound[data-src] audio[controls]')
      .count();
    check(
      '站上有檔的每一段都有內建播放器',
      files > 0 && native === files,
      `${native}/${files}`,
    );
    const native1 = page.locator('.ss-sound audio').first();
    await native1.scrollIntoViewIfNeeded();
    const size = await native1.boundingBox();
    check(
      '內建播放器看得見',
      size?.width > 150 && size?.height > 20,
      JSON.stringify(size),
    );
    await context.close();
  });

  const sets = section('選輯、外站嵌入、筆數多的時候', async (check) => {
    const { page, audio, errors, context } = await open('/soundscape/');
    const total = await page.locator('.ss-sound').count();
    // 切換看法要重排整份清單；量到畫面排好為止
    const slowest = await page.evaluate(() => {
      const times = ['hours', 'cats', 'map', 'hours', 'map'].map((v) => {
        const t0 = performance.now();
        document.querySelector(`[data-view="${v}"]`).click();
        document.body.getBoundingClientRect();
        return performance.now() - t0;
      });
      return Math.round(Math.max(...times));
    });
    check(`${total} 個聲音，切換看法最慢 ${slowest} 毫秒`, slowest < 500);

    const embed = page.locator('.ss-sound[data-embed]').first();
    if (await embed.count()) {
      check(
        '外站播放器按了才載入',
        (await page.locator('iframe').count()) === 0,
      );
      await page.locator('.ss-sound[data-src] [data-play]').first().click();
      await playing(page);
      await embed.locator('[data-play]').click();
      check(
        '開外站播放器時，站上的聲音會停',
        (await page.locator('[data-embed-slot] iframe').count()) === 1 &&
          (await pressed(page, '[data-toggle]')) === 'false',
      );
      await page.locator('[data-close]').click();
      check(
        '關閉後外站播放器移除',
        (await page.locator('iframe').count()) === 0,
      );
    } else check('（資料裡沒有外站嵌入，略過）', true);

    const tab = page.locator('[data-view="sets"]');
    if (await tab.count()) {
      audio.length = 0;
      await tab.click();
      const set = page.locator('[data-set]').first();
      if (OUT)
        await page.screenshot({ path: path.join(OUT, 'zh-1280-sets.png') });
      await set.locator('[data-play-set]').click();
      await playing(page);
      const queue = () => page.locator('[data-queue]').textContent();
      const first = await queue();
      const wave = page.locator('[data-player-wave]');
      await wave.focus();
      await page.keyboard.press('End');
      const went = await page
        .waitForFunction(
          (q) => document.querySelector('[data-queue]').textContent !== q,
          first,
          { timeout: 10000 },
        )
        .then(() => true)
        .catch(() => false);
      check('選輯一段播完，自動接下一段', went, `${first} → ${await queue()}`);
      check('連播只抓播到的那幾段', new Set(audio).size <= 2, audio.join());
    } else check('（還沒有選輯，略過）', true);
    check('沒有程式錯誤', errors.length === 0, errors.join(' / '));
    await context.close();
  });

  const sizes = [
    ['zh-390-light', '/soundscape/', 390, 'light'],
    ['zh-390-dark', '/soundscape/', 390, 'dark'],
    ['zh-768-light', '/soundscape/', 768, 'light'],
    ['zh-1440-light', '/soundscape/', 1440, 'light'],
    ['zh-1440-dark', '/soundscape/', 1440, 'dark'],
    ['de-390-light', '/de/soundscape/', 390, 'light'],
    ['ar-390-light', '/ar/soundscape/', 390, 'light'],
    ['ar-1440-light', '/ar/soundscape/', 1440, 'light'],
  ].map(
    ([name, url, width, colorScheme]) =>
      () =>
        section(name, async (check) => {
          const { page, context } = await open(url, {
            viewport: { width, height: width < 600 ? 844 : 900 },
            colorScheme,
            hasTouch: width < 600,
            isMobile: width < 600,
          });
          await page.evaluate((c) => {
            document.documentElement.dataset.theme = c;
          }, colorScheme);
          const snap = async (k) =>
            OUT &&
            page.screenshot({ path: path.join(OUT, `${name}-${k}.png`) });
          const over = () =>
            page.evaluate(
              () =>
                document.documentElement.scrollWidth -
                document.documentElement.clientWidth,
            );
          await page.locator('.ss-bar').evaluate((e) => {
            scrollTo({
              top: e.getBoundingClientRect().top + scrollY - 90,
              behavior: 'instant',
            });
          });
          await snap('map');
          const wide = await over();
          await page.locator('.ss-sound[data-src] [data-play]').first().click();
          await playing(page);
          await page.waitForTimeout(1200);
          await snap('playing');
          await page.locator('[data-view="hours"]').click();
          await page.waitForTimeout(200);
          await snap('hours');
          const wide2 = await over();
          check(
            `${name} 沒有左右捲`,
            wide <= 0 && wide2 <= 0,
            `${wide}/${wide2}`,
          );
          // 沒捲到的卡片還沒排版，頁面會邊捲邊長高，所以捲到高度不再變為止
          await page.evaluate(async () => {
            for (let i = 0, last = -1; i < 60 && last !== scrollY; i++) {
              last = scrollY;
              scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: 'instant', // 站上開了平滑捲動，會還沒到底就被當成停住
              });
              await new Promise((ok) => setTimeout(ok, 120));
            }
          });
          const covered = await page.evaluate(() => {
            const p = document
              .querySelector('[data-player]')
              .getBoundingClientRect();
            const f = document.querySelector('footer').getBoundingClientRect();
            return f.bottom - p.top;
          });
          check(`${name} 播放器不蓋住頁尾`, covered <= 1, String(covered));
          await context.close();
        }),
  );
  await Promise.all([audioAndPlayer, keyboard, links, noJs, sets]);
  // 一次最多四頁，免得機器太忙讓時間判斷失準
  while (sizes.length)
    await Promise.all(sizes.splice(0, 4).map((run) => run()));
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} 項沒過` : '\n全部通過');
process.exit(failures ? 1 : 0);
