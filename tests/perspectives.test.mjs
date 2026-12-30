// 多元觀點區塊的資料整理層（src/utils/perspectives.mjs）。
// 元件只負責畫，出處要不要做成連結、舊格式畫面照不照舊，都在這裡決定。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import matter from 'gray-matter';
import {
  isLegacyPerspectives,
  normalizePerspectives,
  safeHref,
  sourceParts,
  sourceSegments,
} from '../src/utils/perspectives.mjs';

const fixture = matter(
  readFileSync(
    new URL('./fixtures/perspectives/multi-source.md', import.meta.url),
    'utf-8',
  ),
).data;

test('有網址的出處給 href（元件畫成連結），沒網址只給文字', () => {
  const view = normalizePerspectives(
    fixture.perspectives,
    fixture.perspectivesMeta,
    'zh-TW',
  );
  const [check, official, stance, research] = view.items;
  assert.deepEqual(check.source, {
    text: '測試查核報告',
    href: 'https://example.org/report',
    date: '2026-12-01',
  });
  // 沒有 url：只有文字；YAML 不加引號的日期（Date）轉回 YYYY-MM-DD
  assert.deepEqual(official.source, {
    text: '測試新聞稿',
    href: undefined,
    date: '2026-11-30',
  });
  // javascript: 不做成連結，也不拿來當顯示文字
  assert.equal(stance.source, undefined);
  // 只有網址：顯示網域，仍是連結
  assert.deepEqual(research.source, {
    text: 'example.net',
    href: 'https://www.example.net/paper',
    date: undefined,
  });
});

test('kind 標籤分「紀錄」與「看法」，身分欄帶出來', () => {
  const view = normalizePerspectives(
    fixture.perspectives,
    fixture.perspectivesMeta,
    'zh-TW',
  );
  assert.equal(view.mode, 'multi');
  assert.deepEqual(
    view.items.map((i) => [i.kindLabel, i.isRecord]),
    [
      ['事實查核', true],
      ['官方說法', true],
      ['立場主張', false],
      ['研究資料', true],
    ],
  );
  assert.equal(view.items[1].role, '主管機關');
  assert.equal(view.title, '這件事，各方怎麼說');
  assert.match(view.footer, /並陳不代表各方證據一樣充分/);
  assert.equal(view.intro, fixture.perspectivesMeta.intro);
  const { line, ...group } = view.groupSource;
  assert.deepEqual(group, {
    text: '測試用整組出處',
    href: 'https://example.org/group',
    date: '2026-12-30',
    prefix: '觀點來源：',
  });
  assert.equal(
    line.map((x) => x.text).join(''),
    '觀點來源：測試用整組出處，2026-12-30',
  );
});

test('舊格式（只有 author／text／dimension）照舊：原標題、原頁尾、寫死那行出處', () => {
  const old = [
    { author: 'xo61j4', text: '喜歡', dimension: '入坑' },
    { author: 'someone', text: '第二則' },
  ];
  assert.equal(isLegacyPerspectives(old), true);
  const zh = normalizePerspectives(old, undefined, 'zh-TW');
  assert.equal(zh.mode, 'legacy');
  assert.equal(zh.title, '這篇文章在不同人心中的形狀');
  assert.equal(
    zh.footer,
    '以上觀點來自社群讀者，呈現同一件事的不同面向。Taiwan.md 策展多元觀點，不裁判對錯。',
  );
  assert.deepEqual(zh.groupSource, {
    text: '觀點來源：Threads 留言，2026-04-13',
    plain: true,
  });
  assert.ok(zh.items.every((i) => i.source === undefined && !i.kindLabel));
  // 譯文：標題日韓有自己的，頁尾與出處行退回英文（跟改版前一樣）
  const ja = normalizePerspectives(old, undefined, 'ja');
  assert.equal(ja.title, 'この記事が読者の心に映った形');
  assert.equal(ja.groupSource.text, 'Source: Threads comments, 2026-04-13');
  assert.equal(
    normalizePerspectives(old, undefined, 'fr').title,
    'How this story landed differently',
  );
});

test('舊欄位 source（內部編輯紀錄）不顯示、不改變舊格式判定', () => {
  const old = [
    { author: 'a', text: 't', source: 'Threads 孢子 #33 留言（內部紀錄）' },
  ];
  const view = normalizePerspectives(old, undefined, 'zh-TW');
  assert.equal(view.mode, 'legacy');
  assert.equal(view.items[0].source, undefined);
});

test('既有四篇的真實 frontmatter 都判成舊格式', () => {
  for (const f of [
    'knowledge/Music/張懸與安溥.md',
    'knowledge/People/Cicada.md',
    'knowledge/People/李洋.md',
    'knowledge/People/草東沒有派對.md',
    'knowledge/en/People/lee-yang-badminton.md',
  ]) {
    const fm = matter(
      readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8'),
    ).data;
    assert.ok(fm.perspectives?.length > 0, f);
    assert.equal(
      normalizePerspectives(fm.perspectives, fm.perspectivesMeta, 'zh-TW').mode,
      'legacy',
      f,
    );
  }
});

test('只有讀者留言但帶了出處：沿用社群標題與頁尾，不出寫死的日期', () => {
  const view = normalizePerspectives(
    [
      {
        author: 'a',
        text: 't',
        kind: 'reader',
        sourceName: 'Threads 留言',
        date: '2026-05-01',
      },
    ],
    undefined,
    'zh-TW',
  );
  assert.equal(view.mode, 'community');
  assert.equal(view.title, '這篇文章在不同人心中的形狀');
  assert.equal(view.groupSource, undefined);
  assert.deepEqual(view.items[0].source, {
    text: 'Threads 留言',
    href: undefined,
    date: '2026-05-01',
  });
});

test('safeHref 只放行 http(s) 絕對網址', () => {
  assert.equal(safeHref('https://a.tw/x?y=1'), 'https://a.tw/x?y=1');
  for (const bad of ['javascript:alert(1)', '/people/李洋/', '', '  ', null, 3])
    assert.equal(safeHref(bad), undefined);
  assert.equal(sourceParts({}), undefined);
});

test('出處攤成片段：有網址的那段帶 href，其餘是純文字，標點不多空格', () => {
  const view = normalizePerspectives(
    fixture.perspectives,
    fixture.perspectivesMeta,
    'zh-TW',
  );
  assert.deepEqual(view.items[0].sourceLine, [
    { text: '出處：' },
    { text: '測試查核報告', href: 'https://example.org/report' },
    { text: '，2026-12-01' },
  ]);
  assert.deepEqual(view.items[1].sourceLine, [
    { text: '出處：' },
    { text: '測試新聞稿', href: undefined },
    { text: '，2026-11-30' },
  ]);
  assert.equal(view.items[2].sourceLine, undefined);
  assert.equal(view.items[1].authorLine, '測試主管機關，主管機關');
  assert.equal(view.items[0].authorLine, '測試查核機構');
  assert.deepEqual(view.groupSource.line[1], {
    text: '測試用整組出處',
    href: 'https://example.org/group',
  });
  // 只有日期：不出多餘的分隔符號
  assert.deepEqual(sourceSegments({ date: '2026-01-01' }, '出處：', '，'), [
    { text: '出處：' },
    { text: '2026-01-01' },
  ]);
  // 英文頁用英文標點
  const en = normalizePerspectives(
    fixture.perspectives,
    fixture.perspectivesMeta,
    'en',
  );
  assert.equal(en.items[0].sourceLine[2].text, ', 2026-12-01');
  assert.equal(en.items[0].kindLabel, 'Fact-check');
  assert.equal(en.title, 'What each side says');
});
