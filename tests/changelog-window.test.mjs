/**
 * changelog-window.test.mjs — /changelog 的視窗切法與按月載入互斥且完整
 *（跑：node --experimental-strip-types --test tests/changelog-window.test.mjs）
 *
 * issue #2174：頁面曾經只渲染最近 9,999 筆，最舊的九千多筆沒有入口，標題還把上限
 * 當總數印出來。現在伺服器渲染最近一段、更早的按月份由瀏覽器讀月檔。這裡鎖住：
 *   1. 視窗起點對齊到月份 1 號，且至少涵蓋最近 CHANGELOG_MIN_WINDOW_DAYS 天
 *   2. 伺服器渲染的、月檔交給瀏覽器的，兩邊互斥且合起來等於全部歷史
 *      （用真實 git 歷史跑一次，不只用合成資料）
 *   3. 切法用日期 key，不用陣列位置：author date 不單調時也不重複、不遺漏
 *   4. 頁面不再把上限寫死傳給 fetchCommitFeed（issue #2174 的原形）
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

import {
  CHANGELOG_MIN_WINDOW_DAYS,
  windowCutoffDay,
  splitChangelog,
  commitsBeforeCutoff,
  groupByMonth,
  dayKey,
} from '../src/lib/changelog-window.ts';

test('視窗起點對齊月份 1 號，且至少涵蓋最近 N 天', () => {
  assert.equal(windowCutoffDay('2026-12-12', 14), '2026-11-01');
  assert.equal(windowCutoffDay('2026-12-14', 14), '2026-12-01');
  assert.equal(windowCutoffDay('2026-12-13', 14), '2026-11-01');
  assert.equal(windowCutoffDay('2026-01-05', 14), '2025-12-01');
  assert.equal(windowCutoffDay('2026-03-01', 1), '2026-03-01');
  assert.equal(windowCutoffDay('not-a-date', 14), '');
  for (const day of ['2026-12-12', '2026-02-28', '2026-07-31', '2027-01-01']) {
    const cutoff = windowCutoffDay(day);
    assert.match(cutoff, /^\d{4}-\d{2}-01$/);
    const span =
      (Date.parse(`${day}T00:00:00Z`) - Date.parse(`${cutoff}T00:00:00Z`)) /
        86_400_000 +
      1;
    assert.ok(
      span >= CHANGELOG_MIN_WINDOW_DAYS,
      `${day} 的視窗只有 ${span} 天`,
    );
  }
});

function assertPartition(commits) {
  const split = splitChangelog(commits);
  const shards = groupByMonth(commits);
  const server = new Set(split.windowCommits.map((c) => c.hash));
  const client = [];
  for (const [month, list] of shards) {
    const summary = split.months.find((m) => m.key === month);
    assert.ok(summary, `月份 ${month} 沒進索引`);
    assert.equal(summary.total, list.length, `${month} 總數不對`);
    const older = commitsBeforeCutoff(list, split.cutoffDay);
    assert.equal(summary.unloaded, older.length, `${month} 未載入數不對`);
    client.push(...older);
  }
  for (const c of client) {
    assert.ok(!server.has(c.hash), `${c.hash} 兩邊都有`);
  }
  assert.equal(server.size + client.length, commits.length, '有 commit 遺漏');
  for (const c of split.windowCommits) {
    assert.ok(dayKey(c.date) >= split.cutoffDay);
  }
  // 索引新到舊，總數等於全部歷史
  const keys = split.months.map((m) => m.key);
  assert.deepEqual(keys, [...keys].sort().reverse());
  assert.equal(
    split.months.reduce((n, m) => n + m.total, 0),
    commits.length,
  );
  return split;
}

test('author date 不單調時，伺服器與月檔仍互斥且完整', () => {
  const commits = [
    { hash: 'a1', date: '2026-12-12T10:00:00+08:00' },
    { hash: 'a2', date: '2026-10-31T23:59:00+08:00' }, // rebase 帶來的舊 author date
    { hash: 'a3', date: '2026-12-01T00:00:00+08:00' },
    { hash: 'a4', date: '2026-11-01T00:00:00+00:00' },
    { hash: 'a5', date: '2026-11-30T12:00:00+08:00' },
    { hash: 'a6', date: '2026-03-17T09:00:00+08:00' },
    { hash: 'a7', date: '2026-10-01T08:00:00+08:00' },
  ];
  const split = assertPartition(commits);
  assert.equal(split.cutoffDay, '2026-11-01');
  assert.deepEqual(
    split.windowCommits.map((c) => c.hash),
    ['a1', 'a3', 'a4', 'a5'],
  );
  assert.deepEqual(
    split.months.filter((m) => m.unloaded > 0).map((m) => m.key),
    ['2026-10', '2026-03'],
  );
});

test('空歷史不出錯', () => {
  assert.deepEqual(splitChangelog([]), {
    cutoffDay: '',
    windowCommits: [],
    months: [],
  });
});

test('真實 git 歷史：伺服器與月檔互斥且完整，最舊一筆讀得到', () => {
  let raw;
  try {
    raw = execFileSync(
      'git',
      ['log', '--date=iso-strict', '--pretty=format:%H%x1f%aI'],
      { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
    );
  } catch {
    return; // 沒有 git 的環境（不應該發生在 CI）
  }
  const commits = raw
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [hash, date] = line.split('\x1f');
      return { hash, date };
    });
  const split = assertPartition(commits);
  // git log 的最後一筆是最早的 commit，它必須在某個要由瀏覽器載入的月份裡
  // （或歷史短到全部在視窗內）
  const oldest = commits[commits.length - 1];
  const inWindow = dayKey(oldest.date) >= split.cutoffDay;
  const month = split.months.find((m) => m.key === oldest.date.slice(0, 7));
  assert.ok(inWindow || (month && month.unloaded > 0));
});

test('頁面不再把筆數上限寫死傳給 fetchCommitFeed', () => {
  const tpl = readFileSync('src/templates/changelog.template.astro', 'utf8');
  assert.doesNotMatch(tpl, /fetchCommitFeed\(\s*\d/);
  assert.match(tpl, /splitChangelog\(/);
});
