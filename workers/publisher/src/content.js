// 內容檢查與雜湊。這裡不碰任何平台。

import { PLATFORMS, sha256Hex } from './lib.js';

const MB = 1024 * 1024;
export const MAX_IMAGE_BYTES = 8 * MB;

const LIMITS = {
  threads: { images: 20, bytes: 8 * MB, formats: ['jpeg', 'png'] },
  // Meta 內容發佈頁寫 20，錯誤碼頁還寫 10；取兩邊都過的 10。
  instagram: { images: 10, bytes: 8 * MB, formats: ['jpeg'] },
  x: { images: 20, bytes: 5 * MB, formats: ['jpeg', 'png'] },
};

// ───────── 圖片 ─────────

/** 只看檔頭判斷格式與尺寸，不信任檔名或 Content-Type。認不得就回 null。 */
export function sniffImage(b) {
  const u16 = (i) => (b[i] << 8) | b[i + 1];
  const u32 = (i) => u16(i) * 65536 + u16(i + 2);
  if (b.length >= 24 && u32(0) === 0x89504e47 && u32(4) === 0x0d0a1a0a)
    return { format: 'png', width: u32(16), height: u32(20) };
  if (b.length < 4 || u16(0) !== 0xffd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    if (m === 0xff) {
      i++;
      continue;
    }
    // SOF 區段帶尺寸；C4、C8、CC 不是 SOF。
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
      return { format: 'jpeg', width: u16(i + 7), height: u16(i + 5) };
    i += 2 + u16(i + 2);
  }
  return null;
}

// ───────── 字數 ─────────

const isEmoji = (ch) => {
  const o = ch.codePointAt(0);
  return (
    /\p{So}/u.test(ch) ||
    (o >= 0x1f000 && o <= 0x1faff) ||
    o === 0xfe0f ||
    o === 0x200d
  );
};
const utf8 = new TextEncoder();

/** Threads 的算法：一般字元算 1，表情符號算 UTF-8 位元組數（同 threads-post.py）。 */
export function metaLength(text) {
  let n = 0;
  for (const ch of text) n += isEmoji(ch) ? utf8.encode(ch).length : 1;
  return n;
}

const URL_RE = /https?:\/\/[^\s）)」』]+/g;
const linksIn = (t) => [...new Set(t.match(URL_RE) || [])];
// 沒寫 https 的網域 X 也會自動變連結，「Taiwan.md」就是。
const BARE_DOMAIN_RE = /(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[!-~]*)?/gi;

/** X 的加權長度：中日韓字算 2，網址固定 23。表情組合字會略微高估。 */
export function xLength(text) {
  let n = 0;
  const rest = text.normalize('NFC').replace(URL_RE, () => {
    n += 23;
    return '';
  });
  for (const ch of rest) {
    const o = ch.codePointAt(0);
    n +=
      o <= 4351 ||
      (o >= 8192 && o <= 8205) ||
      (o >= 8208 && o <= 8223) ||
      (o >= 8242 && o <= 8247)
        ? 1
        : 2;
  }
  return n;
}

/** 比對「是不是同一段文字」用。平台會改空白、網址、@，比對前先拿掉。 */
export function normalizeText(platform, text) {
  let t = String(text || '').normalize('NFC');
  if (platform === 'x')
    t = t
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/https?:\/\/[!-~]+/g, '')
      .replace(BARE_DOMAIN_RE, '');
  if (platform === 'instagram') t = t.replace(/@/g, '');
  return t.replace(/\s+/gu, '');
}

// ───────── 計畫 ─────────

const FIELDS = ['platform', 'text', 'images', 'topic', 'reply', 'ai_label'];
const cleanText = (v) => v.replace(/\r\n?/g, '\n').trimEnd();

/**
 * 檢查一份內容，回傳 {ok, hash, problems, warnings, summary, content}。
 * lookup(url) 回傳圖片登記資料 {key, sha256, format, width, height, bytes}，查不到回 null。
 * 雜湊用圖檔本身的 SHA-256，所以同一張圖重傳換了檔名，雜湊不變；圖被換掉，雜湊會變。
 */
export async function buildPlan(input, lookup) {
  const problems = [],
    warnings = [];
  const bad = (m) => problems.push(m);
  const fail = () => ({ ok: false, hash: null, problems, warnings });

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    bad('內容要是 JSON 物件');
    return fail();
  }
  for (const k of Object.keys(input))
    if (!FIELDS.includes(k)) bad(`不認得的欄位：${k.slice(0, 40)}`);
  const platform = input.platform;
  if (!PLATFORMS.includes(platform)) {
    bad(`platform 要是 ${PLATFORMS.join('／')} 其中一個`);
    return fail();
  }
  if (typeof input.text !== 'string' || !input.text.trim()) {
    bad('缺 text');
    return fail();
  }
  if (input.images !== undefined && !Array.isArray(input.images)) {
    bad('images 要是陣列');
    return fail();
  }
  for (const k of ['topic', 'reply'])
    if (input[k] != null && typeof input[k] !== 'string') {
      bad(`${k} 要是文字`);
      return fail();
    }
  if (input.ai_label !== undefined && typeof input.ai_label !== 'boolean')
    bad('ai_label 要是 true 或 false');

  const text = cleanText(input.text);
  const reply = input.reply ? cleanText(input.reply) : '';
  const topic = input.topic ? input.topic.trim() : '';
  const rawImages = input.images || [];
  const lim = LIMITS[platform];
  if (rawImages.length > lim.images) {
    bad(`${platform} 最多 ${lim.images} 張圖，這裡有 ${rawImages.length} 張`);
    return fail();
  }

  const images = [];
  for (const [i, im] of rawImages.entries()) {
    const n = `第 ${i + 1} 張圖`;
    if (!im || typeof im !== 'object' || typeof im.url !== 'string') {
      bad(`${n}要寫成 {url, alt}`);
      continue;
    }
    for (const k of Object.keys(im))
      if (k !== 'url' && k !== 'alt') bad(`${n}有不認得的欄位`);
    if (im.alt != null && typeof im.alt !== 'string') {
      bad(`${n}的 alt 要是文字`);
      continue;
    }
    const alt = (im.alt || '').trim();
    if (!alt) warnings.push(`${n}沒有替代文字`);
    if ([...alt].length > 1000) bad(`${n}的替代文字超過 1,000 字`);
    const meta = await lookup(im.url);
    if (!meta) {
      bad(`${n}不在發佈器的圖庫裡，先用 PUT /media 上傳`);
      continue;
    }
    if (!lim.formats.includes(meta.format))
      bad(`${n}是 ${meta.format}，${platform} 只收 ${lim.formats.join('、')}`);
    if (meta.bytes > lim.bytes)
      bad(`${n} ${(meta.bytes / MB).toFixed(1)} MB，超過 ${lim.bytes / MB} MB`);
    const r = meta.width / meta.height;
    if (platform !== 'x' && meta.width < 320) bad(`${n}寬度不到 320`);
    if (platform === 'threads' && (r > 10 || r < 0.1))
      bad(`${n}長寬比超過 10:1`);
    if (platform === 'instagram' && (r < 0.799 || r > 1.911))
      bad(`${n}長寬比要在 4:5 到 1.91:1 之間`);
    images.push({ ...meta, url: im.url, alt });
  }

  if (platform === 'threads') {
    if (metaLength(text) > 500) bad(`主貼 ${metaLength(text)} 字，超過 500`);
    if (metaLength(reply) > 500)
      bad(`自回覆 ${metaLength(reply)} 字，超過 500`);
    if (linksIn(text).length > 5) bad('主貼連結超過 5 個');
    if (linksIn(reply).length > 5) bad('自回覆連結超過 5 個');
    if (topic && ([...topic].length > 50 || /[.&]/.test(topic)))
      bad('主題標籤要 1–50 字，不能有句點或 &');
  } else {
    if (topic) bad(`${platform} 沒有主題標籤`);
    if (reply) bad(`${platform} 不支援自回覆`);
  }
  if (platform === 'instagram') {
    if (rawImages.length === 0) bad('Instagram 至少要一張圖');
    if ([...text].length > 2200) bad(`圖說 ${[...text].length} 字，超過 2,200`);
    const tags = (text.match(/[#＃][\p{L}\p{N}_]+/gu) || []).length;
    if (tags > 30) bad(`主題標籤 ${tags} 個，超過 30`);
    else if (tags > 5)
      warnings.push(`主題標籤 ${tags} 個，超過我們自己定的 5 個`);
    if ((text.match(/@[\w.]+/g) || []).length > 20) bad('@ 超過 20 個');
    if (new Set(images.map((m) => `${m.width}x${m.height}`)).size > 1)
      warnings.push('圖片尺寸不一致，輪播會照第一張的比例裁切');
  }
  if (platform === 'x') {
    const n = xLength(text);
    if ([...text].length > 25000) bad('超過 25,000 字');
    else if (n > 280)
      warnings.push(`加權長度 ${n}，超過 280，帳號要有 X Premium 才發得出去`);
    if (linksIn(text).length)
      warnings.push('內文有網址，這則照 0.200 美元計費');
    else if (text.match(BARE_DOMAIN_RE))
      warnings.push('內文有像網域的字，X 可能當成網址計費');
  }

  const canonical = {
    v: 1,
    platform,
    text,
    images: images.map((m) => ({ sha256: m.sha256, alt: m.alt })),
    topic,
    reply,
    ai_label: input.ai_label === true,
  };
  const ok = problems.length === 0;
  return {
    ok,
    hash: ok ? await sha256Hex(JSON.stringify(canonical)) : null,
    problems,
    warnings,
    summary: {
      platform,
      characters:
        platform === 'threads'
          ? metaLength(text)
          : platform === 'x'
            ? xLength(text)
            : [...text].length,
      images: images.map(({ url, format, width, height, bytes, alt }) => ({
        url,
        format,
        width,
        height,
        bytes,
        alt,
      })),
      text,
      topic: topic || null,
      reply: reply || null,
      ai_label: canonical.ai_label,
    },
    content: {
      platform,
      text,
      images: images.map(({ key, url, alt, format }) => ({
        key,
        url,
        alt,
        format,
      })),
      topic,
      reply,
      ai_label: canonical.ai_label,
    },
  };
}
