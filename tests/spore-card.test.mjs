/**
 * spore-card.test.mjs — 孢子方圖版面的契約
 *（跑：node --test tests/spore-card.test.mjs）
 *
 * 守的是 2026-12-23 改版（reports/spore-image-design-2026-12-23.md）：
 *   - 標題逐字上圖：冒號不丟、不截字、不加刪節號；有放說明的版本，說明也逐字
 *   - 版本編號：預設 v3 有照片就不放說明（哲宇 2026-12-23），沒照片一定放
 *   - 放不下要丟錯，不是悄悄少字；全部中文文章試排用 SPORE_CARD_ALL=1 手動跑
 *   - 斷行只在詞界，標點不在行首，數字跟量詞、人名不拆開
 *   - 直式、小圖、沒有照片各有自己的版面
 */
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import matter from 'gray-matter';

import {
  fill,
  phrases,
  titleParts,
  wrap,
  soft,
} from '../scripts/tools/lib/card-text.mjs';
import { creditLine, usablePhoto } from '../scripts/tools/lib/card-photo.mjs';
import { THEMES } from '../scripts/tools/lib/card-theme.mjs';
import { layoutCard } from '../scripts/tools/lib/spore-card.mjs';
import {
  DEFAULT_VERSION,
  VERSIONS,
  parseVersions,
} from '../scripts/tools/lib/spore-versions.mjs';

// 真字寬要開瀏覽器量；這裡用全形 1、半形 0.6 估，偏寬一點比較嚴
const w = (s) =>
  [...s].reduce((n, c) => n + (c.codePointAt(0) < 0x1100 ? 0.6 : 1), 0);
const widthOf = { serif: w, sans: w };
const assets = { tile: '', wordmark: '' };
const card = (title, desc, photo, id = DEFAULT_VERSION) =>
  layoutCard(
    { title, desc, widthOf, assets, credit: '圖：某人，CC BY 4.0' },
    photo,
    VERSIONS[id],
  );
const DESC = '2025 年 4 月股市大跌，凌晨四點多，PTT 上還有人醒著。'.repeat(5);
const textOf = (html) =>
  html
    .replace(/<style.*?<\/style>/gs, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, '');

test('斷詞接回來一個字都不少；人名、數字與量詞不拆開', () => {
  const s = '第 618 天才賣完，四百年後林軒竹說 1,322家店';
  assert.equal(phrases(s).join(''), s);
  for (const x of ['林軒竹', '四百年', '1,322家'])
    assert.ok(
      phrases(s).some((p) => p.includes(x)),
      x,
    );
});

test('分隔符號留在圖上；比較長的那一半當大字', () => {
  assert.deepEqual(titleParts('國安基金：停止護盤那天，股票往往還抱在手上'), {
    parts: ['國安基金：', '停止護盤那天，股票往往還抱在手上'],
    hook: 1,
  });
  assert.equal(
    titleParts('能預測風雨，預測不了命運：台灣與颱風的四百年').hook,
    0,
  );
  assert.deepEqual(titleParts('李洋'), { parts: ['李洋'], hook: 0 });
});

test('〈國安基金〉不會再斷成「停止護盤那／天」，也沒有孤字', () => {
  assert.deepEqual(wrap('停止護盤那天，股票往往還抱在手上', w, 10, 2), [
    '停止護盤那天，',
    '股票往往還抱在手上',
  ]);
  const l = fill('台灣沒有一樣是單方面決定的，'.repeat(3) + '的。', w, 21.9, 9);
  assert.ok(w(l.at(-1)) >= 4, l.join('／'));
});

const T = '國安基金：停止護盤那天，股票往往還抱在手上';
const WIDE = { w: 2400, h: 1600 };

test('照片條件決定版面', () => {
  const name = (photo, id) => card(T, DESC, photo, id).name;
  assert.equal(name(WIDE), '照片在上');
  assert.equal(name({ w: 1200, h: 1800 }), '照片在旁');
  assert.equal(name({ w: 800, h: 600 }), '照片在上');
  assert.equal(name({ w: 800, h: 600 }, 'v2'), '照片在旁');
  assert.equal(name({ w: 500, h: 300 }), '純文字');
  assert.equal(name(null), '純文字');
  assert.equal(name(null, 'v4'), '花磚牆');
});

test('有照片就不放說明，沒照片一定放；v2 兩種都放', () => {
  const has = (photo, id) =>
    textOf(card(T, DESC, photo, id).html('')).includes('凌晨四點多');
  assert.equal(DEFAULT_VERSION, 'v3');
  assert.ok(!has(WIDE));
  assert.ok(!has({ w: 1200, h: 1800 }));
  assert.ok(has(null));
  assert.ok(has(WIDE, 'v2'));
  assert.ok(!has(null, 'v4'));
});

test('不放說明時照片是主角，標題在停頓處換行', () => {
  const r = card(
    '龜山島：宜蘭人天天看著的家的方向，島上的人卻回不去的家',
    DESC,
    WIDE,
  );
  assert.deepEqual(r.big.lines, [
    '宜蘭人天天看著的家的方向，',
    '島上的人卻回不去的家',
  ]);
  assert.ok(r.photo >= 600, `照片只剩 ${r.photo}`);
  const side = card('蔣經國：把威權的門推開一條縫的人', DESC, {
    w: 900,
    h: 1200,
  });
  assert.equal(side.big.lines.at(-1), '一條縫的人');
});

test('版本編號：v2、2,4、all 都認得，打錯會說有哪些', () => {
  assert.deepEqual(parseVersions(), [DEFAULT_VERSION]);
  assert.deepEqual(parseVersions('V2'), ['v2']);
  assert.deepEqual(parseVersions('2,v4,2'), ['v2', 'v4']);
  assert.deepEqual(parseVersions('all'), Object.keys(VERSIONS));
  assert.throws(() => parseVersions('v99'), /v99[\s\S]*v1 /);
  for (const v of Object.values(VERSIONS))
    assert.ok(v.engine === 'page' || THEMES[v.theme], v.label);
});

test('照片要授權允許改作；要標作者的一定標得出來', () => {
  const image = '/article-images/x.jpg';
  assert.ok(usablePhoto({}).why);
  assert.ok(usablePhoto({ image, imageLicense: 'Fair use' }).why);
  assert.ok(usablePhoto({ image, imageLicense: 'CC BY 2.0' }).why);
  const d = { image, imageLicense: 'CC BY 2.0', imageCredit: '某人' };
  assert.ok(usablePhoto(d).src.endsWith(image));
  assert.equal(creditLine(d), '圖：某人，CC BY 2.0，經裁切');
});

test('放不下就丟錯，不截字', () => {
  assert.throws(
    () => card('很長的標題'.repeat(30), DESC.repeat(6), null),
    /放不下/,
  );
});

// 只在改版面時手動跑，不擋 CI：說明太長是產圖時的事，不該讓一篇文章合不進去。
//   SPORE_CARD_ALL=1 node --test tests/spore-card.test.mjs
const all = { skip: !process.env.SPORE_CARD_ALL };
test('全部中文文章（輪流用三種照片條件）都排得出來，字逐字相同', all, () => {
  const bad = [];
  let n = 0;
  const ids = ['v3', 'v2', 'v4', 'v3']; // 跟三種照片條件錯開，每種組合都輪得到
  for (const f of globSync('knowledge/[A-Z]*/*.md')) {
    if (/\/_/.test(f)) continue;
    const { data: d } = matter(readFileSync(f, 'utf8'));
    if (!d.title || !d.description) continue;
    const title = String(d.title).trim();
    const desc = String(d.description).trim();
    // 逐篇輪流用三種照片條件，三輪跑完要三倍時間，覆蓋率差不多
    const photo = [{ w: 2400, h: 1600 }, { w: 900, h: 1200 }, null][n++ % 3];
    try {
      const r = card(title, desc, photo, ids[n % 4]);
      // 照片在旁時，標題不能高過照片頂到畫布外（〈蔣經國〉踩過）
      if (r.name === '照片在旁' && r.h > r.photo - 60)
        bad.push(`${f} 標題超出上緣`);
      const got = textOf(r.html(''));
      const shown = r.desc.lines.length ? desc : '';
      const want = (title + shown).replace(/\s+/g, '');
      if (!got.startsWith(want)) bad.push(`${f} 字不同`);
      for (const l of [...r.big.lines, ...r.desc.lines])
        if (/^[，。、；：！？」』》〉）]/.test(l))
          bad.push(`${f} 標點在行首：${l}`);
    } catch (e) {
      bad.push(`${f} ${e.message}`);
    }
  }
  assert.ok(n > 1000);
  assert.deepEqual(bad, []);
});

test('IG 內文的可斷點：標籤留著，數字與單位、年份區間不拆開', () => {
  const out = soft('25 年來 <em class="a b">57 公里</em>，2080-2099');
  assert.ok(out.includes('<em class="a b">57\u00a0公里</em>'));
  assert.ok(out.includes('2080-\u20602099'));
  assert.equal(
    out.replace(/<wbr>|\u2060/g, '').replace(/\u00a0/g, ' '),
    '25 年來 <em class="a b">57 公里</em>，2080-2099',
  );
});
