// 共用小工具：加解密、定長比對、遮蔽機密、對外請求。

const enc = new TextEncoder();
const dec = new TextDecoder();

export const PLATFORMS = ['threads', 'instagram', 'x'];

/** 唯一准發的帳號。寫死在程式裡，改設定改不到。 */
export const EXPECTED_ACCOUNT = 'taiwandotmd';

export const isEnabled = (env, platform) =>
  env[`${platform.toUpperCase()}_ENABLED`] === 'true';

export const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });

const hex = (buf) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

export async function sha256Hex(data) {
  return hex(
    await crypto.subtle.digest(
      'SHA-256',
      typeof data === 'string' ? enc.encode(data) : data,
    ),
  );
}

export const randomHex = (bytes) =>
  hex(crypto.getRandomValues(new Uint8Array(bytes)));

/** 比對兩個 SHA-256 十六進位字串，時間不隨內容改變。 */
export function digestEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== 64 || b.length !== 64) return false;
  let diff = 0;
  for (let i = 0; i < 64; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// ───────── 權杖加密（AES-GCM，主金鑰是 Worker secret） ─────────

const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function masterKey(env) {
  let raw;
  try {
    raw = unb64(String(env.TOKEN_KEY || '').trim());
  } catch {
    raw = new Uint8Array();
  }
  if (raw.length !== 32)
    throw new Error('TOKEN_KEY 沒設好（要 32 位元組的 base64）');
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [
    'encrypt',
    'decrypt',
  ]);
}

export async function seal(env, label, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: enc.encode(label) },
    await masterKey(env),
    enc.encode(JSON.stringify(obj)),
  );
  return `v1.${b64(iv)}.${b64(ct)}`;
}

export async function unseal(env, label, sealed) {
  const key = await masterKey(env);
  const [, iv, ct] = String(sealed).split('.');
  try {
    const pt = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: unb64(iv),
        additionalData: enc.encode(label),
      },
      key,
      unb64(ct),
    );
    return JSON.parse(dec.decode(pt));
  } catch {
    throw new Error('權杖解不開（TOKEN_KEY 換過？要重新存一次權杖）');
  }
}

// ───────── 遮蔽 ─────────

/**
 * 要存、要記、要回給呼叫端的外來文字，一律先過這裡。
 * 先換掉已知機密，再換掉長得像機密的長字串，最後才截短（先截短會留下半截權杖）。
 */
export function scrub(text, secrets = []) {
  let s = String(text ?? '');
  for (const x of secrets) {
    if (!x || x.length < 6) continue;
    s = s.replaceAll(x, '[已遮蔽]');
    s = s.replaceAll(encodeURIComponent(x), '[已遮蔽]');
  }
  return s
    .replace(
      /((?:access|refresh)_token|client_secret|code)=[^&\s"']+/gi,
      '$1=[已遮蔽]',
    )
    .replace(/\b(Bearer|Basic|OAuth)\s+[\w.~+/=-]{8,}/gi, '$1 [已遮蔽]')
    .replace(/[\w-]{40,}/g, '[已遮蔽]')
    .slice(0, 300);
}

// ───────── 對外請求 ─────────

// Meta：伺服器端錯誤，不能確定動作有沒有生效。
const META_UNSURE = new Set([-1, 1, 2]);
// Meta：額度或尚未就緒，動作確定沒生效，晚點再試。
const META_LATER = new Set([-2, 4, 17, 32, 613, 9007]);
const META_LATER_SUB = new Set([2207008, 2207027]);

/**
 * 送出請求，結果只分三種：
 *   ok        平台收下了，data 是回應
 *   rejected  平台明確拒絕，動作確定沒生效（retry＝晚點可再試；auth＝權杖問題）
 *   unknown   逾時、斷線、5xx、看不懂的回應：可能生效了，也可能沒有
 */
export async function call(url, init = {}, { timeout = 25000 } = {}) {
  let res, text;
  try {
    res = await fetch(url, {
      ...init,
      // 不跟著轉址走，免得把權杖帶去別的主機。
      redirect: 'manual',
      signal: AbortSignal.timeout(timeout),
    });
    text = await res.text();
  } catch (e) {
    const timedOut = e?.name === 'TimeoutError' || e?.name === 'AbortError';
    return {
      kind: 'unknown',
      message: timedOut ? '逾時沒有回應' : `連線失敗：${e?.message || e}`,
    };
  }
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    // 留 null，下面當成看不懂的回應
  }
  const status = res.status;
  if (status >= 200 && status < 300)
    return data && typeof data === 'object'
      ? { kind: 'ok', data }
      : { kind: 'unknown', message: `HTTP ${status}，回應不是 JSON` };
  if (status < 400 || status >= 500 || status === 408 || status === 409)
    return { kind: 'unknown', message: `HTTP ${status}` };
  if (!data || typeof data !== 'object')
    return { kind: 'unknown', message: `HTTP ${status}，回應不是 JSON` };

  // Meta 的錯誤在 error 物件裡；X 是 title／detail，權杖端點是 error 字串。
  if (data.error && typeof data.error === 'object') {
    const e = data.error;
    const tag = `HTTP ${status}，代碼 ${e.code ?? '?'}／${e.error_subcode ?? '-'}`;
    const message = `${e.error_user_msg || e.message || '沒有說明'}（${tag}）`;
    const spam = e.error_subcode === 2207051;
    if (!spam && (META_UNSURE.has(e.code) || e.is_transient === true))
      return { kind: 'unknown', message };
    return {
      kind: 'rejected',
      message,
      auth: e.code === 190,
      retry:
        !spam &&
        (status === 429 ||
          META_LATER.has(e.code) ||
          META_LATER_SUB.has(e.error_subcode)),
    };
  }
  const first = Array.isArray(data.errors) ? data.errors[0] : null;
  const detail =
    data.detail ||
    data.error_description ||
    first?.detail ||
    first?.message ||
    data.title ||
    data.error ||
    data.message ||
    '沒有說明';
  const message = `${detail}（HTTP ${status}）`;
  // X 說「內容重複」時，常是前一次其實發成功了，要去查，不能當成沒發。
  if (status === 403 && /duplicate/i.test(String(detail)))
    return { kind: 'unknown', message };
  return {
    kind: 'rejected',
    message,
    auth: status === 401,
    retry: status === 429,
  };
}

export const form = (fields) => ({
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams(
    Object.entries(fields).filter(([, v]) => v !== undefined && v !== null),
  ).toString(),
});

/** 平台給的網址要是該平台的 https 網址才收。 */
const POST_HOSTS = {
  threads: /^(www\.)?threads\.(com|net)$/,
  instagram: /^(www\.)?instagram\.com$/,
  x: /^(www\.)?(x|twitter)\.com$/,
};
export function safePostUrl(platform, value) {
  try {
    const u = new URL(value);
    if (u.protocol !== 'https:' || !POST_HOSTS[platform].test(u.hostname))
      return null;
    return u.origin + u.pathname;
  } catch {
    return null;
  }
}
