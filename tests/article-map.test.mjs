/**
 * article-map.test.mjs — tw-map 外部互動地圖的契約
 *（跑：node --experimental-strip-types --test tests/article-map.test.mjs）
 *
 * 守的是設計報告 reports/design-mini-taiwan-pulse-modules-2026-12-02.md §4 的三條邊界：
 *   - 網址由 renderer 組，host 寫死；作者寫不進任意 iframe src，注入字串整列丟掉
 *   - 預設態零外部資源：HTML 裡沒有 <iframe>、沒有 <script>，只有 data-tw-map-src
 *   - AI 可讀層：標題、視角名稱、來源都在 DOM，每個視角是一條真連結
 * 素材直接讀 Pulse 那篇文章的 tw-map 區塊，不另寫一份假資料。
 * viz-health 的 `_map_row_problem()` 是同一份格式的第二把尺（REFLEXES #83），
 * 改格式時兩邊一起改，本檔最後一組樣本兩邊都要判一致。
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import {
  renderVizBlock,
  parseMapView,
  TW_MAP_HOST,
} from '../src/utils/article-render.ts';
import {
  ENABLED_LANGUAGE_CODES,
  DEFAULT_LANGUAGE,
} from '../src/config/languages.mjs';

const ROOT = new URL('..', import.meta.url);
const articleBlock = () => {
  const md = readFileSync(
    new URL('knowledge/Technology/mini-taiwan-pulse.md', ROOT),
    'utf8',
  );
  return md.match(/```tw-map\n([\s\S]*?)\n```/)[1];
};

test('Pulse 文章的 tw-map 渲染出標題、兩個視角連結與來源', () => {
  const html = renderVizBlock('tw-map', articleBlock(), 'zh-TW');
  assert.match(html, /<figure class="tw-map" data-tw-map/);
  assert.match(html, /<div class="tw-mod-title">[^<]+<\/div>/);
  const links = [
    ...html.matchAll(/<a href="([^"]+)" data-tw-map-src="([^"]+)"/g),
  ];
  assert.equal(links.length, 2);
  for (const [, open, src] of links) {
    assert.ok(open.startsWith(`${TW_MAP_HOST}/?v=1&amp;`), open);
    assert.ok(src.startsWith(`${TW_MAP_HOST}/embed?v=1&amp;`), src);
  }
  assert.match(html, /<p class="tw-mod-src">/);
});

test('預設態不放 iframe 也不放 script（點擊前零外部請求）', () => {
  const html = renderVizBlock('tw-map', articleBlock(), 'zh-TW');
  assert.doesNotMatch(html, /<iframe/i);
  assert.doesNotMatch(html, /<script/i);
  assert.match(html, /<button type="button" class="tw-map-load"[^>]* hidden>/);
});

test('注入字串、超範圍座標、被擋圖層整列丟掉，不會進 HTML', () => {
  const bad = [
    '壞 | x"><script>alert(1)</script> | 120,23,7',
    '壞 | rail | 200,23,7',
    '壞 | rail | 120,23,7 | 2026-08-06 25',
    '壞 | rail | 120,23,7 | | rsys=TRTC',
    '壞 | rail | 120,23,7 | | src=https://evil.example',
    '共機 | plaActivity | 120,23,7',
  ];
  for (const line of bad) assert.equal(parseMapView(line), null, line);
  const html = renderVizBlock('tw-map', bad.join('\n'), 'zh-TW');
  assert.equal(html, '');
});

test('選項只認 rsys 與 theme，且只進 embed 網址', () => {
  const v = parseMapView(
    '北捷 | rail | 121.52,25.05,11,45 | 2026-08-06 8 | rsys=trtc theme=light',
  );
  assert.ok(v);
  assert.match(v.embedUrl, /&rsys=trtc&theme=light$/);
  assert.doesNotMatch(v.openUrl, /rsys|theme/);
  assert.match(v.embedUrl, /&pitch=45&/);
  assert.match(v.embedUrl, /&date=2026-08-06&h=8/);
});

test('UI 字串跟頁面語言走（非中文語言的按鈕不留漢字）', () => {
  // ja 的「読み込む」本身含漢字，排除；其餘語言一律不該出現 CJK
  const langs = ENABLED_LANGUAGE_CODES.filter(
    (l) => l !== DEFAULT_LANGUAGE.code && l !== 'ja',
  );
  assert.ok(langs.length >= 5, '語言註冊表解析失敗');
  for (const lang of langs) {
    const html = renderVizBlock('tw-map', articleBlock(), lang);
    const ui = html.match(/<button[^>]*>([^<]+)<\/button>/)[1];
    assert.doesNotMatch(ui, /[一-鿿]/, `${lang}: ${ui}`);
  }
});

test('最多四個視角', () => {
  const rows = Array.from(
    { length: 6 },
    (_, i) => `視角${i} | rail | 121,24,${7 + i * 0.1}`,
  ).join('\n');
  const html = renderVizBlock('tw-map', rows, 'zh-TW');
  assert.equal((html.match(/data-tw-map-src=/g) || []).length, 4);
});
