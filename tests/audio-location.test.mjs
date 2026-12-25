/**
 * audio-location.test.mjs — 站上音檔不能帶錄音位置
 *（跑：node --test tests/audio-location.test.mjs）
 *
 * 下面的座標都是編的數字，不是任何投稿者的位置。
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { findLocationTags } from '../scripts/tools/check-audio-location.mjs';

const TOOL = fileURLToPath(
  new URL('../scripts/tools/check-audio-location.mjs', import.meta.url)
);
const FAKE = '+01.2345+067.8901/';
const AUDIO = Buffer.alloc(4096, 0x55);

/** 組一個只有 TXXX 欄位的 ID3v2.4 mp3。 */
function mp3(fields, encoding = 'utf8') {
  const frames = Object.entries(fields).map(([key, value]) => {
    const body = Buffer.concat([
      Buffer.from([encoding === 'utf16le' ? 1 : 3]),
      Buffer.from(`${key}\0${value}\0`, encoding),
    ]);
    const head = Buffer.from('TXXX\0\0\0\0\0\0', 'latin1');
    head[6] = body.length >> 7;
    head[7] = body.length & 0x7f;
    return Buffer.concat([head, body]);
  });
  const tag = Buffer.concat(frames);
  const head = Buffer.from('ID3\x04\0\0\0\0\0\0', 'latin1');
  head[8] = tag.length >> 7;
  head[9] = tag.length & 0x7f;
  return Buffer.concat([head, tag, AUDIO]);
}

const run = (...args) =>
  spawnSync(process.execPath, [TOOL, ...args], { encoding: 'utf8' });

function withDir(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'audio-location-'));
  try {
    fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const DIRTY = {
  'Android 手機錄音轉的 mp3': mp3({ location: FAKE }),
  'iPhone 錄音轉的 mp3': mp3({
    'com.apple.quicktime.location.ISO6709': FAKE,
  }),
  'UTF-16 欄位的 mp3': mp3({ location: FAKE }, 'utf16le'),
  '欄位名是 location，值是地名': mp3({ location: 'somewhere' }),
  '欄位名是 location，值是地名（UTF-16）': mp3(
    { location: 'somewhere' },
    'utf16le'
  ),
  '欄位名沒寫位置，值是座標': mp3({ comment: '1.23456, 67.89012' }),
  'm4a 的 ©xyz': Buffer.concat([
    Buffer.from(`\0\0\0\x1e\xa9xyz\0\x12\x15\xc7${FAKE}`, 'latin1'),
    AUDIO,
  ]),
  '3GPP 的 loci': Buffer.concat([
    Buffer.from('loci\0\0\0\0\x15\xc7\0\0\x01\x02\x03\x04earth\0\0', 'latin1'),
    AUDIO,
  ]),
  'ogg／flac 的 LOCATION': Buffer.concat([
    Buffer.from('LOCATION=somewhere', 'latin1'),
    AUDIO,
  ]),
  '封面圖帶 EXIF': Buffer.concat([
    Buffer.from('APIC\0\0Exif\0\0MM\0*', 'latin1'),
    AUDIO,
  ]),
};

for (const [name, buffer] of Object.entries(DIRTY)) {
  test(`會紅：${name}`, () => {
    assert.notDeepEqual(findLocationTags(buffer), []);
  });
}

test('會綠：沒有檔案資訊，或只有跟位置無關的欄位', () => {
  assert.deepEqual(findLocationTags(AUDIO), []);
  assert.deepEqual(
    findLocationTags(
      mp3({
        title: 'Location sound, take 1.5',
        'com.android.version': '14',
        encoder: 'Lavf61.7.100',
      })
    ),
    []
  );
  assert.deepEqual(
    findLocationTags(mp3({ title: 'Location sound' }, 'utf16le')),
    []
  );
});

test('指令：有位置結束碼 1、清掉後 0，而且不印出座標', () => {
  withDir((dir) => {
    mkdirSync(join(dir, 'sub'));
    const file = join(dir, 'sub', '錄音.MP3');
    writeFileSync(file, mp3({ location: FAKE }));
    const red = run(dir);
    assert.equal(red.status, 1);
    assert.match(red.stderr, /錄音\.MP3/);
    assert.doesNotMatch(red.stdout + red.stderr, /01\.2345|067\.8901/);

    writeFileSync(file, AUDIO);
    assert.equal(run(dir).status, 0);
  });
});

test('指令：沒掃到音檔或路徑不存在，結束碼 2，不當成通過', () => {
  withDir((dir) => {
    assert.equal(run(dir).status, 2);
    assert.equal(run(join(dir, '沒有這個檔.mp3')).status, 2);
  });
});

test('public/ 與 assets/ 底下的音檔都沒有位置資訊', () => {
  const result = run();
  assert.equal(result.status, 0, result.stderr);
});
