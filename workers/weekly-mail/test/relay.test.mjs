// node --test workers/weekly-mail/test/relay.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { authorized, validate } from '../src/index.js';

const env = (extra = {}) => ({
  RELAY_SECRET: 's3cret',
  MAIL_FROM_ADDRESS: 'weekly@example.test',
  MAIL_FROM_NAME: 'T',
  EMAIL: {
    sent: [],
    async send(m) {
      this.sent.push(m);
      return { messageId: 'mid-1' };
    },
  },
  ...extra,
});
const req = (path, { method = 'POST', token = 's3cret', body } = {}) =>
  new Request('https://x.test' + path, {
    method,
    headers: {
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      'content-type': 'application/json',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
const ok = {
  to: 'a@b.co',
  bcc: ['c@d.co'],
  reply_to: 'r@s.co',
  subject: 'hi',
  html: '<p>x</p>',
  text: 'x',
};

test('沒密鑰或密鑰錯 → 401，不寄', async () => {
  const e = env();
  assert.equal(
    (await worker.fetch(req('/send', { token: null, body: ok }), e)).status,
    401,
  );
  assert.equal(
    (await worker.fetch(req('/send', { token: 'bad', body: ok }), e)).status,
    401,
  );
  assert.equal(e.EMAIL.sent.length, 0);
});

test('Worker 沒設 RELAY_SECRET 時一律拒絕（不能變成開放中繼）', async () => {
  assert.equal(
    authorized(req('/health', { method: 'GET', token: 'x' }), {
      RELAY_SECRET: '',
    }),
    false,
  );
});

test('/health 帶密鑰 → 200 且不寄信', async () => {
  const e = env();
  const r = await worker.fetch(req('/health', { method: 'GET' }), e);
  assert.equal(r.status, 200);
  assert.equal(e.EMAIL.sent.length, 0);
});

test('合法請求 → 寄出，寄件人固定用 env、不吃呼叫端的 from', async () => {
  const e = env();
  const r = await worker.fetch(
    req('/send', { body: { ...ok, from: 'evil@x.co' } }),
    e,
  );
  assert.equal(r.status, 200);
  assert.equal(e.EMAIL.sent.length, 1);
  assert.deepEqual(e.EMAIL.sent[0].from, {
    email: 'weekly@example.test',
    name: 'T',
  });
  assert.deepEqual(e.EMAIL.sent[0].bcc, ['c@d.co']);
  assert.equal(e.EMAIL.sent[0].replyTo, 'r@s.co');
  assert.equal((await r.json()).id, 'mid-1');
});

test('收件人超過 50、格式壞、缺內容 → 400', () => {
  const many = Array.from({ length: 50 }, (_, i) => `u${i}@d.co`);
  assert.match(validate({ ...ok, bcc: many }), /超過/);
  assert.match(validate({ ...ok, to: 'nope' }), /格式/);
  assert.match(validate({ ...ok, html: '', text: '' }), /缺/);
  assert.equal(validate(ok), null);
});

test('Email Service 失敗 → 502 並帶原因（呼叫端要能判紅）', async () => {
  const e = env();
  e.EMAIL.send = async () => {
    const x = new Error('boom');
    x.code = 'E_X';
    throw x;
  };
  const r = await worker.fetch(req('/send', { body: ok }), e);
  assert.equal(r.status, 502);
  assert.match((await r.json()).error, /E_X/);
});
