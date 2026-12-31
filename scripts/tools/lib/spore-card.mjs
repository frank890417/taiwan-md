// 孢子方圖的版面：算字級與斷行、決定照片多大，回傳 HTML。純函式，不碰瀏覽器與檔案。
import { cssVars } from './card-theme.mjs';
import { fill, sameText, titleParts, wrap, wrapClauses } from './card-text.mjs';

const W = 1080;
const H = 1080;
const M = 72;
const COL = W - M * 2;
const FOOT = 64; // 標誌高：手冊規定分享圖的磚 64 px 以上
const FOOT_B = 40;
const BASE = H - FOOT_B - FOOT; // 內文不能低於這條線
const SERIF = `'rixingsong-semibold','Noto Serif TC',serif`;
const SANS = `'Noto Sans TC',sans-serif`;
const WALL_ROWS = [540, 360]; // 花磚牆三排或兩排，一片磚 180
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
      if (!open) html = `<span style="color:var(--c-dim)">${esc(l)}</span>`;
      else {
        const m = /[。！？]」?/.exec(l);
        if (!m) html = esc(l);
        else {
          open = false;
          const k = m.index + m[0].length;
          html = `${esc(l.slice(0, k))}<span style="color:var(--c-dim)">${esc(l.slice(k))}</span>`;
        }
      }
      return row(
        html,
        `font:400 ${size}px/${LEAD.desc} ${SANS};color:var(--c-text)`,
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
  <div style="font:400 ${(credit || '').length > 44 ? 17 : 19}px/1.4 ${SANS};color:var(--c-faint);text-align:right;text-wrap:balance">${esc(credit || '')}</div>
</div>`;

/** 說明在這個字級的斷行；不放說明是空陣列，放不下是 null。 */
const fitDesc = (desc, widthOf, size) =>
  desc ? fill(desc, widthOf.sans, COL / size, 18) : [];

/** 標題兩段的 HTML。主題小而亮，鉤子大。 */
function titleRows(parts, hook, big, small) {
  return parts
    .map((_, i) =>
      (i === hook ? big : small).lines
        .map((l) =>
          i === hook
            ? row(
                esc(l),
                `font:600 ${big.size}px/${LEAD.hook} ${SERIF};color:var(--c-text)`,
              )
            : row(
                esc(l),
                `font:600 ${small.size}px/${LEAD.side} ${SERIF};color:var(--c-accent)`,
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
    const d = fitDesc(desc, widthOf, z);
    if (!d) continue;
    const dh = d.length * z * LEAD.desc;
    for (const s of sizes)
      for (const limit of [1, 2, 3, 4]) {
        const f = fitTitle(t, widthOf, s, COL, limit);
        if (!f) continue;
        const room = BASE - top - f.h - dh - gap;
        if (room < photoMin) continue;
        const photo = Math.min(room, photoMax);
        // 不放說明時照片是主角：照片大、標題在停頓處換行，比字大重要
        const score = desc
          ? Math.min(photo, 380) * 1.7 +
            Math.min(Math.max(photo - 380, 0), 140) * 0.4 +
            f.pause +
            s * 3.2 +
            z * 9 -
            (limit - 1) * 14 -
            Math.max(0, limit - 3) * 40
          : Math.min(photo, 640) + f.pause * 2 + s * 2.4 - (limit - 1) * 20;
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

const frame = (theme, inner) =>
  `<div style="${cssVars(theme)};position:relative;width:${W}px;height:${H}px;overflow:hidden;background:var(--c-ground);-webkit-font-smoothing:antialiased">${inner}</div>`;
const title = (r) => titleRows(r.t.parts, r.t.hook, r.big, r.small);

/** 照片在上、故事在下。不放說明時，空出來的高度全部給照片。 */
export function band(a, name = '照片在上') {
  const r = solve({
    ...a,
    top: 36,
    gap: a.desc ? 22 + 32 : 32,
    photoMin: a.photoMin ?? 300,
    photoMax: a.photoMax ?? (a.desc ? 600 : 700),
    sizes: range(104, 62),
    descSizes: a.desc ? range(36, 28) : [0],
  });
  if (!r) return null;
  const desc = a.desc
    ? `<div style="height:22px"></div>${descRows(r.desc.lines, r.desc.size)}`
    : '';
  return {
    ...r,
    name,
    box: [W, r.photo],
    html: (img) =>
      frame(
        a.theme,
        `
<img src="${img}" style="position:absolute;left:0;top:0;width:${W}px;height:${r.photo}px;object-fit:cover">
<div style="position:absolute;left:${M}px;top:${r.photo + 36}px">${title(r)}${desc}</div>
${footer(a.assets, a.credit)}`,
      ),
  };
}

/** 沒有照片時用花磚牆當畫面：版面跟照片在上一樣，高度取整片磚。 */
export function wall(a) {
  const r = band(
    { ...a, credit: '', photoMin: WALL_ROWS[1], photoMax: WALL_ROWS[0] },
    '花磚牆',
  );
  if (!r) return null;
  r.photo = WALL_ROWS.find((h) => h <= r.photo);
  r.box = [W, r.photo];
  return r;
}

/** 照片直式或解析度不夠撐滿寬度：縮在右上角，標題站在左邊，說明排在下面。 */
export function side(a) {
  const PW = a.desc ? 432 : 480;
  const col = W - PW - M - 44;
  // 不放說明時照片可以更高，但最多比原圖多裁兩成，免得切到臉
  const tall = Math.min(860, (PW * a.photo.h * 1.25) / a.photo.w);
  const t = titleParts(a.title);
  let best = null;
  for (const z of a.desc ? range(36, 27) : [0]) {
    const d = fitDesc(a.desc, a.widthOf, z);
    if (!d) continue;
    const dh = d.length * z * LEAD.desc;
    for (const s of range(112, 54))
      for (const limit of [1, 2, 3, 4, 5]) {
        const f = fitTitle(t, a.widthOf, s, col, limit);
        if (!f) continue;
        const photo = a.desc ? Math.min(BASE - 28 - dh - 36, 640) : tall;
        if (photo < 380 || f.h > photo - 64) continue;
        const score = a.desc
          ? Math.min(photo, 560) * 0.4 + f.pause + s * 3.2 + z * 9 - limit * 8
          : f.pause + s * 2 - limit * 40;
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
      frame(
        a.theme,
        `
<img src="${img}" style="position:absolute;right:0;top:0;width:${PW}px;height:${r.photo}px;object-fit:cover">
<div style="position:absolute;left:${M}px;top:0;height:${r.photo}px;display:flex;flex-direction:column;justify-content:flex-end"><div>${title(r)}</div></div>
<div style="position:absolute;left:${M}px;top:${r.photo + 36}px">${descRows(r.desc.lines, r.desc.size)}</div>
${footer(a.assets, a.credit)}`,
      ),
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
      frame(
        a.theme,
        `
<div style="position:absolute;left:${M}px;top:${84 + Math.round(Math.min(r.slack * 0.35, 90))}px">${title(r)}<div style="height:36px"></div>${descRows(r.desc.lines, r.desc.size)}</div>
${footer(a.assets, '')}`,
      ),
  };
}

/**
 * 選版面：橫式夠大的照片放上面；直式或小圖放旁邊；都放不下、或沒有可用的照片，
 * 就用花磚牆（那個版本有開的話）或純文字。連純文字都放不下就丟錯，不截字。
 *   a        { title, desc, widthOf, assets, credit }
 *   photo    { w, h }（原圖像素）或 null
 *   version  lib/spore-versions.mjs 的一筆
 */
export function layoutCard(a, photo, version) {
  const base = { ...a, theme: version.theme };
  const lead = { ...base, photo, desc: version.desc ? a.desc : '' };
  // 不放說明時照片是主角，稍小的橫圖也撐滿寬度，好過裁成直條
  const minW = version.desc ? 1000 : 700;
  const wide = photo && photo.w >= minW && photo.w / photo.h >= 0.95;
  const big = photo && Math.min(photo.w, photo.h) >= 380;
  let used = lead;
  let r = (wide && band(lead)) || (big && side(lead));
  if (!r && version.wall) r = wall(lead);
  if (!r) {
    used = base;
    r = type(base);
  }
  if (!r) throw new Error('標題加說明太長，方圖放不下；請改用 --size vertical');
  assertVerbatim(r, used.title, used.desc);
  return r;
}

/** 出圖前最後一道：圖上的字接起來要逐字等於原文。 */
function assertVerbatim(r, title, desc) {
  const j = (x) => (x ? x.lines.join('') : '');
  const got = r.t.hook === 1 ? j(r.small) + j(r.big) : j(r.big) + j(r.small);
  if (!sameText(got, title)) throw new Error(`標題跟原文不同：${got}`);
  if (!sameText(j(r.desc), desc)) throw new Error('說明跟原文不同');
}
