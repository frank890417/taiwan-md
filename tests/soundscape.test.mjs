/**
 * soundscape.test.mjs — 聲景頁的規則（core.mjs）與資料檢查（check-soundscape.mjs）。
 * Run: npm run test:soundscape
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkSoundscape } from '../scripts/tools/check-soundscape.mjs';
import {
  editState,
  hourOf,
  isVerified,
  licenseFamily,
  licenseLabel,
  mergeSounds,
  wavePath,
} from '../src/utils/soundscape/core.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('CC0 的各種寫法都合格', () => {
  for (const s of ['CC0', 'CC0-1.0', 'cc0 1.0', 'CC0 1.0 Universal', 'CC Zero'])
    assert.equal(licenseFamily(s), 'CC0', s);
});

test('合格授權認得出來，限非商業與禁止改作擋下', () => {
  assert.equal(licenseFamily('CC-BY-3.0'), 'CC BY');
  assert.equal(licenseFamily('CC BY-SA 4.0'), 'CC BY-SA');
  assert.equal(licenseFamily('政府資料開放授權條款-第1版'), 'OGDL-Taiwan');
  for (const s of [
    'CC-BY-NC-4.0',
    'CC BY-NC-SA 4.0',
    'CC-BY-ND-4.0',
    'CC0-NC',
    'CC0-2.0',
    'All rights reserved',
    '',
    null,
    undefined,
  ])
    assert.equal(licenseFamily(s), null, String(s));
  assert.equal(isVerified({ license: 'unverified' }), false);
  assert.equal(isVerified({ license: 'CC0-1.0' }), true);
});

test('站方已取得同意的算合格，但不是任何 CC 授權', () => {
  assert.equal(licenseFamily('site-permission'), 'site-permission');
  assert.equal(isVerified({ license: 'site-permission' }), true);
  const ok = {
    ...good,
    license: 'site-permission',
    licenseUrl: null,
    verifiedAt: null,
    permissionNote: '站方已取得同意',
  };
  const r = run([ok]);
  assert.deepEqual(r.errors, []);
  assert.equal(r.summary.verified, 1);
  assert.deepEqual(r.summary.licenses, { 站方已取得同意: 1 });
  fails({ license: 'site-permission' }, /site-permission 不該有授權條款連結/);
  fails({ license: 'site-permission', licenseUrl: null }, /permissionNote/);
});

test('授權顯示成讀者看得懂的寫法', () => {
  assert.equal(licenseLabel('CC-BY-SA-3.0'), 'CC BY-SA 3.0');
  assert.equal(licenseLabel('CC-BY-4.0'), 'CC BY 4.0');
  assert.equal(licenseLabel('CC0-1.0'), 'CC0 1.0');
  assert.equal(licenseLabel('CC0 1.0 Universal'), 'CC0 1.0 Universal');
  assert.equal(licenseLabel('OGDL-Taiwan-1.0'), 'OGDL-Taiwan-1.0');
});

test('同檔名只留新格式那筆；沒有檔也沒有嵌入的不上頁面', () => {
  const s = (id, file, extra) => ({
    id,
    file,
    title: { 'zh-TW': id },
    category: 'urban',
    ...extra,
  });
  const out = mergeSounds(
    [s('new', 'public/assets/sounds/a.mp3'), s('empty', null)],
    [s('old', 'a.mp3'), s('b', 'b.mp3')],
  );
  assert.deepEqual(
    out.map((x) => [x.id, x.file]),
    [
      ['new', 'a.mp3'],
      ['b', 'b.mp3'],
    ],
  );
});

test('時刻不詳就是不詳；剪輯說明分得出原檔', () => {
  assert.equal(hourOf('05:30'), 5);
  for (const v of [null, '', '25:00', '5:30', '清晨'])
    assert.equal(hourOf(v), null);
  assert.equal(editState('沿用原檔，本次未轉檔'), 'original');
  // 外站嵌入沒有動過檔案，不能標成已剪輯
  assert.equal(editState('未改動，使用 Freesound 官方嵌入播放器'), 'original');
  assert.equal(editState(''), 'original');
  assert.equal(editState(null), 'unknown');
  assert.equal(editState('從原檔第 174 秒起裁切 40 秒'), 'edited');
  assert.equal(editState('全長保留；音量提高 16.3 dB'), 'edited');
});

test('沒有波形時也畫得出 96 格', () => {
  assert.equal(wavePath(null).split('M').length - 1, 96);
  assert.equal(wavePath(Array(96).fill(100)).split('M').length - 1, 96);
});

// ── 資料檢查 ──────────────────────────────────────────────────
const good = {
  id: 'dawn-market',
  file: 'dawn-market.mp3',
  embedUrl: null,
  title: { 'zh-TW': '清晨市場', en: 'Dawn market' },
  description: { 'zh-TW': '菜販開市。', en: 'Vendors set up.' },
  category: 'urban',
  tags: [],
  county: '臺東縣',
  place: '臺東市',
  lat: 22.75,
  lng: 121.15,
  locationPrecision: 'exact',
  recordedAt: '2014-01-16',
  recordedTime: '05:30',
  duration: 40,
  peaks: Array(96).fill(30),
  author: 'Someone',
  authorUrl: null,
  license: 'CC-BY-3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  sourceName: 'Radio Aporee',
  sourceUrl: 'https://archive.org/details/x',
  changes: '',
  verifiedAt: '2026-12-25',
  articles: ['Culture/台灣聲景'],
};

/** 在暫存資料夾擺一份假的 repo，跑檢查 */
function run(sounds, { collections, size = 10 } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'soundscape-'));
  const put = (p, body) => {
    fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true });
    fs.writeFileSync(path.join(root, p), body);
  };
  put('src/data/soundscape/batches/a.json', JSON.stringify(sounds));
  put('knowledge/Culture/台灣聲景.md', 'x');
  put('public/assets/sounds/dawn-market.mp3', 'x');
  fs.truncateSync(
    path.join(root, 'public/assets/sounds/dawn-market.mp3'),
    size,
  );
  if (collections)
    put('src/data/soundscape/collections.json', JSON.stringify(collections));
  try {
    return checkSoundscape(root);
  } finally {
    fs.rmSync(root, { recursive: true });
  }
}
const fails = (patch, re, opts) => {
  const { errors } = run([{ ...good, ...patch }], opts);
  assert.ok(
    errors.some((e) => re.test(e)),
    `應該擋下 ${JSON.stringify(patch)}，實際：${JSON.stringify(errors)}`,
  );
};

test('好的資料通過，並算出合格數與容量', () => {
  const r = run([good]);
  assert.deepEqual(r.errors, []);
  assert.equal(r.summary.verified, 1);
  assert.deepEqual(r.summary.licenses, { 'CC BY 3.0': 1 });
});

test('缺授權、授權不合格會變紅', () => {
  fails({ license: undefined }, /沒有授權/);
  fails({ license: null }, /沒有授權/);
  fails({ license: 'CC-BY-NC-4.0' }, /不在允許清單/);
  fails({ license: 'CC-BY-ND-4.0' }, /不在允許清單/);
  fails({ licenseUrl: null }, /授權條款連結/);
});

test('缺檔、檔案太大、路徑亂跑會變紅', () => {
  fails({ file: 'gone.mp3' }, /找不到音檔/);
  fails({ file: '../../../knowledge/Culture/台灣聲景.md' }, /跑出/);
  fails({ file: null }, /至少要有一個/);
  fails({}, /小於 25 MiB/, { size: 25 * 1024 * 1024 });
});

test('欄位、id、波形、文章、時間錯了會變紅', () => {
  const { place, ...noPlace } = good;
  assert.match(run([noPlace]).errors.join(), /少了欄位 place/);
  assert.match(run([good, good]).errors.join(), /id 跟 a\.json 的重複/);
  fails({ peaks: [1, 2, 3] }, /peaks/);
  fails({ peaks: Array(96).fill(1.5) }, /peaks/);
  fails({ articles: ['Culture/沒有這篇'] }, /找不到文章/);
  fails({ title: { 'zh-TW': '只有中文' } }, /title/);
  fails({ recordedAt: '2024-02-31' }, /recordedAt/);
  fails({ recordedTime: '24:10' }, /recordedTime/);
  fails({ county: '台北市' }, /縣市/);
});

test('只知道縣市的聲音可以沒有座標；標確切地點就要有', () => {
  const none = { lat: null, lng: null };
  const r = run([
    { ...good, ...none, locationPrecision: 'county', place: null },
  ]);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  fails(none, /沒有座標/);
});

test('授權確認中的不算合格，也不能進選輯', () => {
  const pending = { ...good, license: 'unverified', licenseUrl: null };
  const set = (id) => [
    {
      id: 'dawn',
      title: { 'zh-TW': '天還沒亮', en: 'Before dawn' },
      intro: { 'zh-TW': '誰醒著。', en: 'Who is awake.' },
      sounds: [{ id, note: { 'zh-TW': '聽', en: 'Listen' } }],
      articles: [],
    },
  ];
  const r = run([pending]);
  assert.deepEqual(r.errors, []);
  assert.equal(r.summary.verified, 0);
  assert.equal(r.summary.unverified, 1);
  assert.match(
    run([pending], { collections: set(good.id) }).errors.join(),
    /不能放進選輯/,
  );
  assert.match(
    run([good], { collections: set('nope') }).errors.join(),
    /沒有這個聲音/,
  );
  assert.deepEqual(run([good], { collections: set(good.id) }).errors, []);
});

test('指令列：有錯時結束碼是 1，現在的資料是 0', () => {
  const script = path.join(REPO, 'scripts/tools/check-soundscape.mjs');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'soundscape-'));
  fs.mkdirSync(path.join(root, 'src/data/soundscape/batches'), {
    recursive: true,
  });
  fs.writeFileSync(
    path.join(root, 'src/data/soundscape/batches/a.json'),
    JSON.stringify([{ ...good, license: null }]),
  );
  const bad = spawnSync(process.execPath, [script, '--root', root]);
  fs.rmSync(root, { recursive: true });
  assert.equal(bad.status, 1);
  const ok = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr);
});
