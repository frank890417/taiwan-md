/**
 * supporters-data.test.mjs — 贊助者名單派生資料的契約
 *（跑：node --test tests/supporters-data.test.mjs）
 *
 * 守的是 2026-12-30 修掉的兩件事，跟一直以來的隱私分流：
 *   - Portaly 在沒留言時寫「無」，那不是留言，不顯示。
 *   - 匿名每月定額每扣一次是一封新信，同金額歸成同一位，不讓續扣灌水人數。
 *   - 名單頁不帶金額；儀表板不帶姓名與留言。
 *   - 派生結果跟 SSOT 對得上：每一筆入帳都歸到某一位，筆數加起來一樣。
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  buildAbout,
  buildDashboard,
  cleanMessage,
  supporterKey,
} from '../scripts/core/generate-supporters-data.js';

const ssot = JSON.parse(
  readFileSync(
    new URL('../data/supporters/transactions.json', import.meta.url),
  ),
);
const tx = (o) => ({
  status: 'received',
  currency: 'TWD',
  timestamp: `${o.date}T00:00:00Z`,
  message: '',
  ...o,
});

test('「無」與空白不算留言，真的留言照原文', () => {
  for (const v of ['無', ' 無 ', '', null, undefined, 'N/A']) {
    assert.equal(cleanMessage(v), '');
  }
  assert.equal(cleanMessage('謝謝！'), '謝謝！');
  assert.equal(cleanMessage('無論如何都支持'), '無論如何都支持');
});

test('具名者的「無」不會變成留言泡泡', () => {
  const about = buildAbout({
    transactions: [
      tx({
        id: 'a',
        date: '2026-01-01',
        name: '甲',
        anonymous: false,
        amount: 200,
        type: 'monthly',
        message: '謝謝',
      }),
      tx({
        id: 'b',
        date: '2026-02-01',
        name: '甲',
        anonymous: false,
        amount: 200,
        type: 'monthly',
        message: '無',
      }),
    ],
  });
  assert.equal(about.supporters.length, 1);
  assert.deepEqual(
    about.supporters[0].messages.map((m) => m.text),
    ['謝謝'],
  );
  assert.equal(about.supporters[0].transaction_count, 2);
});

test('匿名定額同金額歸成一位；一次性每筆一位；不同金額分開', () => {
  const doc = {
    transactions: [
      tx({
        id: '1',
        date: '2026-01-13',
        name: '匿名',
        anonymous: true,
        amount: 200,
        type: 'monthly',
      }),
      tx({
        id: '2',
        date: '2026-02-13',
        name: '匿名',
        anonymous: true,
        amount: 200,
        type: 'monthly',
      }),
      tx({
        id: '3',
        date: '2026-02-19',
        name: '匿名',
        anonymous: true,
        amount: 500,
        type: 'monthly',
      }),
      tx({
        id: '4',
        date: '2026-03-01',
        name: '匿名',
        anonymous: true,
        amount: 200,
        type: 'one-time',
      }),
      tx({
        id: '5',
        date: '2026-03-02',
        name: '匿名',
        anonymous: true,
        amount: 200,
        type: 'one-time',
      }),
    ],
  };
  const about = buildAbout(doc);
  assert.equal(about.supporter_count, 4);
  assert.equal(buildDashboard(doc).totals.supporter_count, 4);
  assert.notEqual(
    supporterKey(doc.transactions[0]),
    supporterKey(doc.transactions[2]),
  );
});

test('正式資料：名單頁沒有「無」、沒有金額；儀表板沒有姓名與留言', () => {
  const about = buildAbout(structuredClone(ssot));
  const dash = buildDashboard(structuredClone(ssot));
  const msgs = about.supporters.flatMap((s) => s.messages.map((m) => m.text));
  assert.ok(!msgs.includes('無'), '名單裡還有「無」');
  assert.ok(!JSON.stringify(about).includes('"amount"'));
  assert.ok(!/"(name|message)"/.test(JSON.stringify(dash)));
  assert.equal(about.supporter_count, dash.totals.supporter_count);
});

test('正式資料：每一筆入帳都歸到某一位，筆數與具名者對得上 SSOT', () => {
  const received = ssot.transactions.filter((t) => t.status === 'received');
  const about = buildAbout(structuredClone(ssot));
  const sum = about.supporters.reduce((n, s) => n + s.transaction_count, 0);
  assert.equal(sum, received.length);
  const namedSrc = [
    ...new Set(received.filter((t) => !t.anonymous).map((t) => t.name)),
  ].sort();
  const namedOut = about.supporters
    .filter((s) => !s.anonymous)
    .map((s) => s.display_name)
    .sort();
  assert.deepEqual(namedOut, namedSrc);
});

test('名單檔跟 SSOT 同步（改了 transactions.json 卻沒重算會紅）', () => {
  const onDisk = JSON.parse(
    readFileSync(
      new URL('../public/api/about-supporters.json', import.meta.url),
    ),
  );
  const fresh = buildAbout(structuredClone(ssot));
  const strip = (o) => ({ ...o, last_updated: null });
  assert.deepEqual(strip(onDisk), strip(fresh));
});
