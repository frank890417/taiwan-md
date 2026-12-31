// 內容檢查、雜湊、圖片判斷：純函式，不碰平台。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  buildPlan,
  metaLength,
  normalizeText,
  sniffImage,
  xLength,
} from '../src/content.js';
import { call, scrub } from '../src/lib.js';
import { jpeg, png } from './fakes.js';

const image = (over = {}) => ({
  key: 'a.jpg',
  sha256: 'f'.repeat(64),
  format: 'jpeg',
  width: 1080,
  height: 1350,
  bytes: 500_000,
  ...over,
});
const plan = (input, img = image()) => buildPlan(input, async () => img);
const im = (alt = '說明') => ({ url: 'https://media.test/a.jpg', alt });

test('圖片只看檔頭，讀得出格式與尺寸', () => {
  assert.deepEqual(sniffImage(png(1080, 1350)), {
    format: 'png',
    width: 1080,
    height: 1350,
  });
  assert.deepEqual(sniffImage(jpeg(2160, 2700)), {
    format: 'jpeg',
    width: 2160,
    height: 2700,
  });
  assert.equal(sniffImage(new TextEncoder().encode('<svg></svg>')), null);
  assert.equal(sniffImage(new Uint8Array()), null);
});

test('repo 裡真的 JPEG 與 PNG 也讀得對', () => {
  const file = (p) =>
    new Uint8Array(
      readFileSync(new URL(`../../../public/${p}`, import.meta.url)),
    );
  const jpg = sniffImage(
    file('article-images/culture/capoo-7eleven-songgao-2025.jpg'),
  );
  assert.deepEqual(jpg, { format: 'jpeg', width: 1280, height: 720 });
  assert.deepEqual(
    sniffImage(file('apple-touch-icon-114x114-precomposed.png')),
    {
      format: 'png',
      width: 114,
      height: 114,
    },
  );
});

test('字數算法：Threads 表情算位元組，X 中文算 2、網址算 23', () => {
  assert.equal(metaLength('台灣abc'), 5);
  assert.equal(metaLength('😀'), 4);
  assert.equal(xLength('台灣ab'), 6);
  assert.equal(xLength('看 https://taiwan.md/very/long/path'), 26);
});

test('X 比對前拿掉網址、網域與跳脫字元', () => {
  assert.equal(
    normalizeText('x', 'Taiwan.md 說 A&B https://taiwan.md/x，好'),
    normalizeText('x', 'https://t.co/a1 說 A&amp;B\nhttps://t.co/b2，好'),
  );
});

test('雜湊：任何一個會影響貼文的欄位改了就變，換檔名或尾端換行不變', async () => {
  const base = {
    platform: 'threads',
    text: '主文',
    images: [im()],
    topic: '台灣',
    reply: '回',
  };
  const { hash } = await plan(base);
  assert.match(hash, /^[0-9a-f]{64}$/);
  for (const change of [
    { text: '主文。' },
    { topic: '臺灣' },
    { reply: '回覆' },
    { ai_label: true },
    { images: [im('別的說明')] },
  ])
    assert.notEqual((await plan({ ...base, ...change })).hash, hash);
  const swapped = await plan(base, image({ sha256: 'e'.repeat(64) }));
  assert.notEqual(swapped.hash, hash);
  assert.equal((await plan(base, image({ key: 'b.jpg' }))).hash, hash);
  assert.equal((await plan({ ...base, text: '主文\r\n' })).hash, hash);
});

test('不合規定的內容列出問題，而且不給雜湊', async () => {
  const cases = [
    [{ platform: 'facebook', text: 'x' }, /platform/],
    [{ platform: 'threads' }, /缺 text/],
    [{ platform: 'threads', text: 'x', alt_txt: 'y' }, /不認得的欄位/],
    [{ platform: 'threads', text: '字'.repeat(501) }, /超過 500/],
    [{ platform: 'threads', text: 'x', topic: 'a.b' }, /主題標籤/],
    [{ platform: 'instagram', text: 'x' }, /至少要一張圖/],
    [
      { platform: 'instagram', text: 'x', images: Array(11).fill(im()) },
      /最多 10 張/,
    ],
    [
      { platform: 'instagram', text: 'x', images: [im()], reply: 'r' },
      /自回覆/,
    ],
    [{ platform: 'x', text: 'x', topic: 't' }, /主題標籤/],
  ];
  for (const [input, want] of cases) {
    const p = await plan(input);
    assert.equal(p.ok, false);
    assert.equal(p.hash, null);
    assert.match(p.problems.join('\n'), want);
  }
  const bad = async (platform, over) =>
    (
      await plan({ platform, text: 'x', images: [im()] }, image(over))
    ).problems.join('\n');
  assert.match(await bad('instagram', { format: 'png' }), /只收 jpeg/);
  assert.match(await bad('instagram', { width: 1080, height: 1440 }), /4:5/);
  assert.match(await bad('x', { bytes: 6 * 1048576 }), /超過 5 MB/);
  assert.match(
    (await plan({ platform: 'x', text: 'x', images: [im()] }, null))
      .problems[0],
    /圖庫/,
  );
});

test('遮蔽：先換掉機密再截短，不會留下半截權杖', () => {
  const token = 'THAAexample+secret/token';
  assert.ok(!scrub(`x${token}`, [token]).includes('THAA'));
  assert.ok(!scrub(encodeURIComponent(token), [token]).includes('THAA'));
  assert.ok(!scrub('a?access_token=abc&b=1').includes('abc'));
  assert.ok(!scrub('Bearer abcdefghijkl').includes('abcdefghijkl'));
  assert.ok(!scrub('字'.repeat(290) + token, [token]).includes('THAA'));
});

test('回應分類：明確拒絕、不確定、可再試', async () => {
  const original = globalThis.fetch;
  const kind = async (res) => {
    globalThis.fetch = async () => {
      if (res instanceof Error) throw res;
      return res;
    };
    const r = await call('https://example.test/');
    return `${r.kind}${r.retry ? '+retry' : ''}${r.auth ? '+auth' : ''}`;
  };
  const meta = (code, extra = {}, status = 400) =>
    Response.json({ error: { message: 'm', code, ...extra } }, { status });
  try {
    assert.equal(await kind(Response.json({ id: '1' })), 'ok');
    assert.equal(await kind(new Response('<html>')), 'unknown');
    assert.equal(await kind(new Response('bad', { status: 502 })), 'unknown');
    assert.equal(await kind(new Response('bad', { status: 403 })), 'unknown');
    assert.equal(await kind(new DOMException('t', 'TimeoutError')), 'unknown');
    assert.equal(await kind(meta(100)), 'rejected');
    assert.equal(await kind(meta(1)), 'unknown');
    assert.equal(await kind(meta(100, { is_transient: true })), 'unknown');
    assert.equal(await kind(meta(4)), 'rejected+retry');
    assert.equal(await kind(meta(4, { error_subcode: 2207051 })), 'rejected');
    assert.equal(await kind(meta(190)), 'rejected+auth');
    const x = (status, detail) => Response.json({ detail }, { status });
    assert.equal(await kind(x(403, 'duplicate content')), 'unknown');
    assert.equal(await kind(x(403, 'not permitted')), 'rejected');
    assert.equal(await kind(x(429, 'slow')), 'rejected+retry');
    assert.equal(await kind(x(409, 'conflict')), 'unknown');
  } finally {
    globalThis.fetch = original;
  }
});
