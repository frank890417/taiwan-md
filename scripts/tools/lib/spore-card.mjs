// 孢子方圖的版面：算字級與斷行、決定照片多大，回傳 HTML。純函式，不碰瀏覽器與檔案。
import { fill, sameText, titleParts, wrap, wrapClauses } from './card-text.mjs';

export const C = {
  ground: '#1a3c34',
  deep: '#0f2a24',
  accent: '#00d4aa',
  text: '#f4f0ea',
  dim: 'rgba(244,240,234,.8)',
  faint: 'rgba(244,240,234,.62)',
};
const W = 1080;
const H = 1080;
const M = 72;
const COL = W - M * 2;
const FOOT = 64; // 標誌高：手冊規定分享圖的磚 64 px 以上
const FOOT_B = 40;
const BASE = H - FOOT_B - FOOT; // 內文不能低於這條線
const SERIF = `'rixingsong-semibold','Noto Serif TC',serif`;
const SANS = `'Noto Sans TC',sans-serif`;
const LEAD = { hook: 1.2, side: 1.3, desc: 1.56 };

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );
const range = (from, to, step = 2) =>
  Array.from(
    { length: Math.floor((from - to) / step) + 1 },
    (_, i) => from - i * step,
  );

const row = (t, css) => `<div style="white-space:pre;${css}">${t}</div>`;

/** 說明分行上色：第一句最亮，其餘退一階。讀者停下來時先有一個入口。 */
function descRows(lines, size) {
  let open = true;
  return lines
    .map((l) => {
      let html;
      if (!open) html = `<span style="color:${C.dim}">${esc(l)}</span>`;
      else {
        const m = /[。！？]」?/.exec(l);
        if (!m) html = esc(l);
        else {
          open = false;
          const k = m.index + m[0].length;
          html = `${esc(l.slice(0, k))}<span style="color:${C.dim}">${esc(l.slice(k))}</span>`;
        }
      }
      return row(
        html,
        `font:400 ${size}px/${LEAD.desc} ${SANS};color:${C.text}`,
      );
    })
    .join('');
}

const footer = (A, credit) => `
<div style="position:absolute;left:${M}px;right:${M}px;bottom:${FOOT_B}px;height:${FOOT}px;display:flex;justify-content:space-between;align-items:center;gap:40px">
  <div style="display:flex;align-items:center;gap:20px;flex:none">
    <img src="${A.tile}" style="width:${FOOT}px;height:${FOOT}px;border-radius:4px">
    <img src="${A.wordmark}" style="height:58px">
  </div>
  <div style="font:400 ${(credit || '').length > 44 ? 17 : 19}px/1.4 ${SANS};color:${C.faint};text-align:right;text-wrap:balance">${esc(credit || '')}</div>
</div>`;

/** 標題兩段的 HTML。主題小而亮，鉤子大。 */
function titleRows(parts, hook, big, small) {
  return parts
    .map((_, i) =>
      (i === hook ? big : small).lines
        .map((l) =>
          i === hook
            ? row(
                esc(l),
                `font:600 ${big.size}px/${LEAD.hook} ${SERIF};color:${C.text}`,
              )
            : row(
                esc(l),
                `font:600 ${small.size}px/${LEAD.side} ${SERIF};color:${C.accent}`,
              ),
        )
        .join(''),
    )
    .join(`<div style="height:${hook === 1 ? 6 : 12}px"></div>`);
}

/** 標題在這個字級、剛好 n 行時的排法；停頓處換行的那種優先（clause）。 */
function fitTitle({ parts, hook }, widthOf, size, col, n) {
  const clause = wrapClauses(parts[hook], widthOf.serif, col / size, n);
  const lines = clause || wrap(parts[hook], widthOf.serif, col / size, n);
  if (lines?.length !== n) return null;
  const big = { size, lines };
  const h = size * LEAD.hook * n;
  // 停頓處換行加分；但子句自己又被切開，就還不如少一行
  const stops = (parts[hook].match(/[，；：。！？、](?=.)/gu) || []).length;
  // 「…，替／一個…」「…那／天，…」：停頓前後掛著一兩個字，念起來會卡
  const hang = lines.some(
    (l, i) =>
      (i < n - 1 && /[，；：、].{1,2}$/u.test(l)) ||
      (i > 0 && /^.{1,2}[，；、]/u.test(l)),
  );
  const pause =
    (clause ? 60 - 45 * (n - 1 - stops) : stops ? 0 : 60) - (hang ? 80 : 0);
  if (parts.length === 1) return { big, small: null, h, pause };
  for (const z of range(Math.min(56, Math.round(size * 0.62)), 34)) {
    const l = wrap(parts[1 - hook], widthOf.serif, col / z, 2);
    if (l && (l.length === 1 || z <= 44))
      return {
        big,
        small: { size: z, lines: l },
        h: h + z * LEAD.side * l.length + 12,
        pause,
      };
  }
  return null;
}

/**
 * 找最好的一組字級。照片先縮、說明字再縮、標題最後縮；
 * 再放不下就回 null，由呼叫端改走沒有照片的版面。絕不截字。
 */
function solve({
  title,
  desc,
  widthOf,
  top,
  photoMin,
  photoMax,
  sizes,
  descSizes,
  gap,
}) {
  let best = null;
  const t = titleParts(title);
  for (const z of descSizes) {
    const d = desc ? fill(desc, widthOf.sans, COL / z, 18) : [];
    if (!d) continue;
    const dh = d.length * z * LEAD.desc;
    for (const s of sizes)
      for (const limit of [1, 2, 3, 4]) {
        const f = fitTitle(t, widthOf, s, COL, limit);
        if (!f) continue;
        const room = BASE - top - f.h - dh - gap;
        if (room < photoMin) continue;
        const photo = Math.min(room, photoMax);
        const score =
          Math.min(photo, 380) * 1.7 +
          Math.min(Math.max(photo - 380, 0), 140) * 0.4 +
          f.pause +
          s * 3.2 +
          z * 9 -
          (limit - 1) * 14 -
          Math.max(0, limit - 3) * 40;
        if (!best || score > best.score)
          best = {
            score,
            ...f,
            t,
            desc: { size: z, lines: d },
            photo: Math.floor(photo),
            slack: room - photo,
          };
      }
  }
  return best;
}

const frame = (inner) =>
  `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:linear-gradient(170deg,${C.ground},${C.deep});-webkit-font-smoothing:antialiased">${inner}</div>`;
const title = (r) => titleRows(r.t.parts, r.t.hook, r.big, r.small);

/** 照片在上、故事在下。 */
export function band(a) {
  const r = solve({
    ...a,
    top: 36,
    gap: 22 + 32,
    photoMin: 300,
    photoMax: 600,
    sizes: range(104, 62),
    descSizes: range(36, 28),
  });
  if (!r) return null;
  return {
    ...r,
    name: '照片在上',
    box: [W, r.photo],
    html: (img) =>
      frame(`
<img src="${img}" style="position:absolute;left:0;top:0;width:${W}px;height:${r.photo}px;object-fit:cover">
<div style="position:absolute;left:${M}px;top:${r.photo + 36}px">${title(r)}<div style="height:22px"></div>${descRows(r.desc.lines, r.desc.size)}</div>
${footer(a.assets, a.credit)}`),
  };
}

/** 照片直式或解析度不夠撐滿寬度：縮在右上角，標題站在左邊，說明排在下面。 */
export function side(a) {
  const PW = 432;
  const col = W - PW - M - 44;
  const t = titleParts(a.title);
  let best = null;
  for (const z of range(36, 27)) {
    const d = fill(a.desc, a.widthOf.sans, COL / z, 18);
    if (!d) continue;
    const dh = d.length * z * LEAD.desc;
    for (const s of range(112, 54))
      for (const limit of [1, 2, 3, 4, 5]) {
        const f = fitTitle(t, a.widthOf, s, col, limit);
        if (!f) continue;
        const photo = Math.min(BASE - 28 - dh - 36, 640);
        if (photo < 380 || f.h > photo - 64) continue;
        const score =
          Math.min(photo, 560) * 0.4 + f.pause + s * 3.2 + z * 9 - limit * 8;
        if (!best || score > best.score)
          best = {
            score,
            ...f,
            t,
            desc: { size: z, lines: d },
            photo: Math.floor(photo),
          };
      }
  }
  if (!best) return null;
  const r = best;
  return {
    ...r,
    name: '照片在旁',
    box: [PW, r.photo],
    html: (img) =>
      frame(`
<img src="${img}" style="position:absolute;right:0;top:0;width:${PW}px;height:${r.photo}px;object-fit:cover">
<div style="position:absolute;left:${M}px;top:0;height:${r.photo}px;display:flex;flex-direction:column;justify-content:flex-end"><div>${title(r)}</div></div>
<div style="position:absolute;left:${M}px;top:${r.photo + 36}px">${descRows(r.desc.lines, r.desc.size)}</div>
${footer(a.assets, a.credit)}`),
  };
}

/** 沒有照片：字就是畫面。 */
export function type(a) {
  const base = { ...a, top: 84, gap: 36 + 44, photoMin: 0, photoMax: 0 };
  const r =
    solve({ ...base, sizes: range(180, 60), descSizes: range(38, 30) }) ||
    // 說明特別長的（最長 461 字）才准縮到這裡
    solve({ ...base, top: 64, sizes: range(80, 48), descSizes: range(28, 22) });
  if (!r) return null;
  return {
    ...r,
    name: '純文字',
    box: null,
    html: () =>
      frame(`
<div style="position:absolute;left:${M}px;top:${84 + Math.round(Math.min(r.slack * 0.35, 90))}px">${title(r)}<div style="height:36px"></div>${descRows(r.desc.lines, r.desc.size)}</div>
${footer(a.assets, '')}`),
  };
}

/**
 * 選版面：橫式夠大的照片放上面；直式或小圖放旁邊；都放不下、或沒有可用的照片，就用純文字。
 * photo 是 { w, h }（原圖像素）或 null。連純文字都放不下就丟錯，不截字。
 */
export function layoutCard(a, photo) {
  const wide = photo && photo.w >= 1000 && photo.w / photo.h >= 0.95;
  const big = photo && Math.min(photo.w, photo.h) >= 380;
  const r = (wide && band(a)) || (big && side(a)) || type(a);
  if (!r) throw new Error('標題加說明太長，方圖放不下；請改用 --size vertical');
  assertVerbatim(r, a.title, a.desc);
  return r;
}

/** 出圖前最後一道：圖上的字接起來要逐字等於原文。 */
function assertVerbatim(r, title, desc) {
  const j = (x) => (x ? x.lines.join('') : '');
  const got = r.t.hook === 1 ? j(r.small) + j(r.big) : j(r.big) + j(r.small);
  if (!sameText(got, title)) throw new Error(`標題跟原文不同：${got}`);
  if (!sameText(j(r.desc), desc)) throw new Error('說明跟原文不同');
}
