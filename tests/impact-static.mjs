import {
  cards as shareCards,
  timeline,
  themes,
} from '../src/utils/impact/review.mjs';
import { parse } from 'parse5';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { join } from 'node:path';
const data = JSON.parse(readFileSync('data/impact/2026.json', 'utf8'));
const metrics = Object.fromEntries(data.metrics.map((item) => [item.id, item]));
const attr = (node, key) => node.attrs?.find((a) => a.name === key)?.value;
function all(node, predicate) {
  return [
    ...(predicate(node) ? [node] : []),
    ...(node.childNodes ?? []).flatMap((child) => all(child, predicate)),
  ];
}
const text = (node) => node.value ?? node.childNodes.map(text).join('').trim();
const tag = (node, name) => all(node, (x) => x.tagName === name);
const fmt = (n) => n.toLocaleString('en-US');
const sources = {
  articles_zh: 'Git',
  languages: 'Git',
  translated_pages: 'Git',
  commits: 'Git',
  prs_merged: 'GitHub PR',
  prs_merged_community: 'GitHub PR',
  pr_authors_community: 'GitHub PR',
  contributors: 'GitHub + all-contributors',
  github_stars: 'GitHub',
  github_forks: 'GitHub',
  ga_users: 'GA4',
  ga_pageviews: 'GA4',
  search_clicks: 'Search Console',
  search_impressions: 'Search Console',
  semiont_commits: 'Git',
  semiont_memory: 'Git',
  semiont_diary: 'Git',
  spores: 'Taiwan.md',
};
const cutoff = (m) =>
  ['contributors', 'github_stars', 'github_forks'].includes(m.id)
    ? '2026-12-28 06:05'
    : m.period.end;
for (const prefix of ['/', '/en/'])
  for (const year of ['', '2026/']) {
    const path = prefix + 'impact/' + year;
    const html = readFileSync(
      join(process.argv[2] ?? 'dist', path, 'index.html'),
      'utf8',
    );
    const doc = parse(html);
    const [article] = all(doc, (n) => attr(n, 'class') === 'impact');
    const ids = all(article, (n) => attr(n, 'id')).map((n) => attr(n, 'id'));
    assert.equal(new Set(ids).size, ids.length);
    const links = tag(article, 'a');
    assert.equal(
      attr(
        links.find((a) => attr(a, 'data-switch') !== undefined),
        'href',
      ),
      (prefix === '/' ? '/en/' : '/') + 'impact/' + year,
    );
    for (const link of links) {
      const href = attr(link, 'href');
      if (href.startsWith('#'))
        assert.equal(
          all(doc, (n) => attr(n, 'id') === href.slice(1)).length,
          1,
          href,
        );
    }
    assert(text(article).includes(data.coverage.searchConsoleEnd));
    const stats = tag(
      all(article, (n) => attr(n, 'class') === 'highlights')[0],
      'a',
    );
    assert.equal(stats.length, 3);
    for (const link of stats) {
      const m = metrics[attr(link, 'href').split('#')[1]];
      assert(
        text(link).includes(fmt(m.value)) &&
          text(link).includes(cutoff(m)) &&
          text(link).includes(sources[m.id]),
      );
    }
    if (!year) {
      assert(links.some((a) => attr(a, 'href') === path + '2026/'));
      console.log(path, '3 highlights, annual link and language switch OK');
      continue;
    }
    const [review] = all(doc, (n) => attr(n, 'class') === 'review');
    const fragments = all(review, (n) => attr(n, 'id')).map((n) =>
      attr(n, 'id'),
    );
    assert.equal(new Set(fragments).size, fragments.length);
    for (const fragment of [
      ...themes.map((t) => 'part-' + t),
      ...shareCards.map((c) => 'story-' + c.id),
      'timeline',
      'revision',
    ])
      assert(fragments.includes(fragment), fragment);
    const shareLinks = tag(review, 'a').filter(
      (n) => attr(n, 'data-share') !== undefined,
    );
    assert.deepEqual(
      shareLinks.map((n) => attr(n, 'href')).sort(),
      shareCards.map((c) => path + c.id + '/').sort(),
    );
    const eventRows = tag(review, 'li');
    assert.deepEqual(
      eventRows.map((n) => attr(tag(n, 'a').at(-1), 'href')),
      timeline.map((e) => e.url),
    );
    const edits = tag(review, 'a')
      .filter((n) => attr(n, 'data-file') !== undefined)
      .map((n) => decodeURI(attr(n, 'href')));
    assert.equal(new Set(edits).size, 19);
    for (const [sha, count] of [
      ['fe60e1a69f', 6],
      ['9ceb5349d4', 13],
    ])
      assert.equal(
        edits.filter((h) => h.includes('/blob/' + sha)).length,
        count,
      );
    assert.equal(tag(review, 'img').length, 2);
    for (const img of tag(review, 'img'))
      assert(
        attr(img, 'alt') && attr(img, 'src').startsWith('/article-images/'),
      );
    const tables = tag(article, 'table');
    assert.deepEqual(
      tag(tables[1], 'tr').map((n) => text(tag(n, 'td').at(-1))),
      Object.values(data.monthly).map((m) => fmt(m.searchClicks)),
    );
    const cards = all(article, (n) => attr(n, 'data-metric'));
    assert.deepEqual(
      cards.map((n) => attr(n, 'id')).sort(),
      Object.keys(metrics).sort(),
    );
    for (const card of cards) {
      const m = metrics[attr(card, 'id')];
      assert.equal(
        text(tag(card, 'h3')[0]),
        m.label[prefix === '/' ? 'zh-TW' : 'en'],
      );
      assert.equal(
        tag(card, 'strong')[0].childNodes[0].value.trim(),
        fmt(m.value),
      );
      assert(text(tag(card, 'small')[0]).includes(cutoff(m)), m.id);
      const [help] = all(card, (n) => attr(n, 'class')?.includes('inc-help'));
      assert(help && text(tag(help, 'p')[0]).length > 10, m.id + ' ⓘ');
      if (prefix === '/')
        // 網站把 🧬 換成圖示，比對時略過表情符號與空白
        assert.equal(
          text(tag(help, 'p')[0]).replace(/🧬|\s+/gu, ''),
          m.definition.replace(/🧬|\s+/gu, ''),
          m.id,
        );
      const [a] = tag(card, 'a');
      assert.equal(text(a), sources[m.id]);
      const href = attr(a, 'href');
      assert(
        href.includes(
          m.source.startsWith('git ')
            ? data.recompute.cutoffCommit
            : m.source.match(/(?:public\/api|data\/impact)\/[^（ ]+\.json/)[0],
        ),
        href,
      );
    }
    const rows = all(article, (n) => attr(n, 'data-month'));
    assert.equal(rows.length, Object.keys(data.monthly).length);
    for (const row of rows) {
      const r = data.monthly[attr(row, 'data-month')];
      assert.deepEqual(tag(row, 'td').slice(-2).map(text), [
        fmt(r.pageViews),
        fmt(r.pageViewsExclAutomation),
      ]);
    }
    assert.equal(
      Object.values(data.monthly).reduce(
        (sum, r) => sum + r.pageViewsExclAutomation,
        0,
      ),
      metrics.ga_pageviews.value,
    );
    const translations = all(article, (n) => attr(n, 'data-language'));
    const counts = metrics.translated_pages.breakdown;
    assert.equal(translations.length, Object.keys(counts).length);
    for (const row of translations) {
      const count = counts[attr(row, 'data-language')];
      assert.deepEqual(tag(row, 'b').map(text), [
        fmt(count),
        ((count * 100) / metrics.articles_zh.value).toFixed(1) + '%',
      ]);
    }
    assert.equal(
      Object.values(counts).reduce((a, b) => a + b, 0),
      metrics.translated_pages.value,
    );
    assert.deepEqual(
      JSON.parse(
        decodeURIComponent(
          attr(
            links.find((a) => attr(a, 'download')),
            'href',
          ).split(',')[1],
        ),
      ),
      data,
    );
    console.log(
      path,
      cards.length,
      'metrics, sources, dates,',
      rows.length,
      'months,',
      translations.length,
      'languages, JSON and anchors OK',
    );
  }
