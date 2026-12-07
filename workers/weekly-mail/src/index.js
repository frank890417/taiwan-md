// taiwanmd-weekly-mail — 週報寄信中繼。
//   GET  /health  （帶密鑰）→ 200 {"ok":true}，不寄信；給 outbound-channel-check 日頻探測用
//   POST /send    （帶密鑰）→ body {to, bcc?, reply_to?, subject, html, text}
// 寄件人固定（MAIL_FROM_ADDRESS），呼叫端不能指定；收件人合計上限 50（Cloudflare 的限制）。

const MAX_RECIPIENTS = 50;
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const x = enc.encode(a),
    y = enc.encode(b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export function authorized(request, env) {
  const secret = env.RELAY_SECRET;
  if (!secret) return false;
  const h = request.headers.get('authorization') || '';
  const m = /^Bearer (.+)$/.exec(h);
  return !!m && timingSafeEqual(m[1], secret);
}

const asList = (v) =>
  (v == null ? [] : Array.isArray(v) ? v : [v])
    .map((s) => String(s).trim())
    .filter(Boolean);

export function validate(body) {
  if (!body || typeof body !== 'object') return '請求不是 JSON 物件';
  const to = asList(body.to),
    bcc = asList(body.bcc);
  if (to.length === 0) return '缺 to';
  if (to.length + bcc.length > MAX_RECIPIENTS)
    return `收件人合計超過 ${MAX_RECIPIENTS}`;
  for (const a of [...to, ...bcc])
    if (!EMAIL_RE.test(a)) return '有一個收件地址格式不對';
  if (body.reply_to && !EMAIL_RE.test(String(body.reply_to)))
    return 'reply_to 格式不對';
  if (!body.subject || String(body.subject).length > 300)
    return 'subject 缺漏或過長';
  if (!body.html && !body.text) return '缺 html／text';
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!authorized(request, env))
      return json({ ok: false, error: 'unauthorized' }, 401);

    if (request.method === 'GET' && url.pathname === '/health')
      return json({ ok: true });
    if (request.method !== 'POST' || url.pathname !== '/send')
      return json({ ok: false, error: 'not found' }, 404);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: '不是合法 JSON' }, 400);
    }
    const bad = validate(body);
    if (bad) return json({ ok: false, error: bad }, 400);

    const msg = {
      from: {
        email: env.MAIL_FROM_ADDRESS,
        name: env.MAIL_FROM_NAME || 'Taiwan.md',
      },
      to: asList(body.to),
      subject: String(body.subject),
    };
    const bcc = asList(body.bcc);
    if (bcc.length) msg.bcc = bcc;
    if (body.reply_to) msg.replyTo = String(body.reply_to);
    if (body.html) msg.html = String(body.html);
    if (body.text) msg.text = String(body.text);

    try {
      const res = await env.EMAIL.send(msg);
      // 只記人數與 id，不記任何地址
      console.log(
        JSON.stringify({
          event: 'send',
          to: msg.to.length,
          bcc: bcc.length,
          id: res?.messageId ?? null,
        }),
      );
      return json({
        ok: true,
        id: res?.messageId ?? null,
        to: msg.to.length,
        bcc: bcc.length,
      });
    } catch (e) {
      const err = `${e?.code || ''} ${e?.message || e}`.trim().slice(0, 300);
      console.log(
        JSON.stringify({
          event: 'send_failed',
          to: msg.to.length,
          bcc: bcc.length,
          err,
        }),
      );
      return json({ ok: false, error: err }, 502);
    }
  },
};
