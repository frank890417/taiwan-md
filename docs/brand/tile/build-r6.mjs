// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別 R6 樣張：可變主視覺、淺深兩套預設、彩色花磚牆（2026-12-03）。
// 哲宇 12/03 11:17：「我覺得可以是「可變主視覺」 就像花磚系統演算法一樣，只是配色要更好看，
//   然後要先預設配兩套搭配網站跟app的深色跟淺色 然後可以試試做一個彩色花磚牆（要不同樣式）的taiwan.md logo」
// 用法：node docs/brand/tile/build-r6.mjs  →  docs/brand/tile/r6/index.html（＋ r6/favicon.svg）
// 共用的輪廓、花葉、調色在 lib/tile-core.mjs。這支只放 R6 的文法：釉組、角花、中心花、磚牆排法、頁面。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './lib/tile-core.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const {
  CREAM,
  BUTTER,
  QING,
  LANQUE,
  JIUCHONG,
  XIANGSI,
  KULIAN,
  ZHUAN,
  QING_DEEP,
  tone,
  tint,
  shade,
  coast,
  coastSoft,
  BANDS,
  tokens,
} = K;
const t8 = (c, L) => tone(c, L, 0.8); // 淺的一階：明度往上、彩度留八成（全留會像螢光）

// ── 釉組：每一組只用同一組 token 的深淺＋釉白、奶油黃 ─────────
// petal 角花瓣、petal2 角花心外圈、core 花心、leaf 葉、island 島身與中央山脈、cells 島的分格、line 凸線
const PALS = [
  {
    key: 'qing',
    name: '青釉',
    ground: QING_DEEP,
    petal: t8(JIUCHONG, 0.74),
    petal2: tone(JIUCHONG, 0.5, 0.9),
    core: BUTTER,
    leaf: t8(QING, 0.8),
    island: [CREAM, BUTTER],
    line: CREAM,
  },
  {
    key: 'cream',
    name: '釉白',
    ground: CREAM,
    petal: t8(JIUCHONG, 0.68),
    petal2: tone(JIUCHONG, 0.48, 0.9),
    core: BUTTER,
    leaf: tone(QING, 0.62, 0.9),
    island: [QING_DEEP, BUTTER],
    line: tone(QING, 0.34),
  },
  {
    key: 'lanque',
    name: '藍鵲',
    ground: LANQUE,
    petal: t8(LANQUE, 0.84),
    petal2: BUTTER,
    core: CREAM,
    leaf: t8(QING, 0.8),
    island: [CREAM, BUTTER],
    line: CREAM,
  },
  {
    key: 'zhuan',
    name: '紅磚',
    ground: ZHUAN,
    petal: CREAM,
    petal2: QING,
    core: BUTTER,
    leaf: tone(QING, 0.66, 0.9),
    island: [CREAM, QING],
    line: tone(ZHUAN, 0.34),
  },
  {
    key: 'jiu',
    name: '九重葛',
    ground: tone(JIUCHONG, 0.4, 0.85),
    petal: t8(JIUCHONG, 0.8),
    petal2: BUTTER,
    core: CREAM,
    leaf: t8(XIANGSI, 0.78),
    island: [CREAM, t8(JIUCHONG, 0.8)],
    line: CREAM,
  },
  {
    key: 'xiangsi',
    name: '相思',
    ground: tone(XIANGSI, 0.42),
    petal: BUTTER,
    petal2: t8(ZHUAN, 0.68),
    core: CREAM,
    leaf: t8(XIANGSI, 0.8),
    island: [CREAM, BUTTER],
    line: CREAM,
  },
  {
    key: 'butter',
    name: '奶油',
    ground: BUTTER,
    petal: tone(JIUCHONG, 0.6, 0.85),
    petal2: LANQUE,
    core: CREAM,
    leaf: tone(XIANGSI, 0.56),
    island: [LANQUE, CREAM],
    line: tone(LANQUE, 0.3),
  },
  {
    key: 'kulian',
    name: '苦楝',
    ground: tone(KULIAN, 0.4),
    petal: t8(KULIAN, 0.84),
    petal2: BUTTER,
    core: CREAM,
    leaf: t8(QING, 0.8),
    island: [CREAM, BUTTER],
    line: CREAM,
  },
];
// 島分格只用三色、島身色佔兩份（四色一起上會亂，第一版 #9、#12 看到的）
for (const p of PALS)
  p.cells = [p.island[0], p.island[1], p.petal, p.island[0]];
const PAL = Object.fromEntries(PALS.map((p) => [p.key, p]));

// ── 基本形 ─────────────────────────────────────
const f1 = (v) => (+v).toFixed(2).replace(/\.?0+$/, '');
const disc = (r, fill, cx = 0, cy = 0) =>
  `<path class="f" fill="${fill}" d="M${f1(cx + r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx - r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx + r)} ${f1(cy)}Z"/>`;
const rot = (n, off, fn) =>
  Array.from(
    { length: n },
    (_, i) => `<g transform="rotate(${f1(off + (360 / n) * i)})">${fn(i)}</g>`,
  ).join('');
const starPath = (n, R, r, off = -90) =>
  'M' +
  Array.from({ length: n * 2 }, (_, i) => {
    const a = ((off + (180 / n) * i) * Math.PI) / 180,
      q = i % 2 ? r : R;
    return `${f1(q * Math.cos(a))} ${f1(q * Math.sin(a))}`;
  }).join('L') +
  'Z';
const scallop = (R, A, k) =>
  'M' +
  Array.from({ length: 180 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 180,
      q = R + A * Math.abs(Math.cos((k * a) / 2));
    return `${f1(q * Math.cos(a))} ${f1(q * Math.sin(a))}`;
  }).join('L') +
  'Z'; // 扇貝邊的圓，k 個弧
const leafAt = (x, y, ang, len, fill, w = 0.3) =>
  K.leaf(x, y, ang, len, w).replace('class="f lf"', `class="f" fill="${fill}"`);
const petal = (r0, r1, w) =>
  `M${r0} ${-w * 0.45}C${r0 + (r1 - r0) * 0.3} ${-w} ${r1 - w * 0.6} ${-w} ${r1} 0C${r1 - w * 0.6} ${w} ${r0 + (r1 - r0) * 0.3} ${w} ${r0} ${w * 0.45}Z`; // 圓頭花瓣，沿 +x
const NOTCHc = K.NOTCH.replace(
  /(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,
  (_, x, y) => `${f1(x - 50)} ${f1(y - 50)}`,
); // 缺口花瓣，以花心為原點，朝上
const NOTCHSc = K.NOTCH_S.replace(
  /(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,
  (_, x, y) => `${f1(x - 50)} ${f1(y - 50)}`,
);

// ── 角花：畫在磚角（四片磚交會點）的一整朵，被磚的邊裁成四分之一；四片拼起來是一整朵 ──
const CORNERS = {
  rose: {
    name: '玫瑰',
    draw: (c) =>
      rot(
        12,
        15,
        () =>
          `<path class="f" fill="${c.petal}" d="M10.5 -1.8C15 -3.6 20 -6.2 25.5 -4.6C29.5 -2.8 29.5 2.8 25.5 4.6C20 6.2 15 3.6 10.5 1.8Z"/>`,
      ) +
      disc(11, c.petal2) +
      disc(5, c.core),
  },
  // 12/03 第一版這格是八角星，單片磚的角上只露出兩根尖角，看起來像箭頭，換成扇貝邊的圓扇
  fan: {
    name: '圓扇',
    draw: (c) =>
      `<path class="f" fill="${c.petal}" d="${scallop(19, 4.5, 8)}"/>` +
      disc(13, c.petal2) +
      disc(6.5, c.petal) +
      disc(3, c.core),
  },
  daisy: {
    name: '圓瓣',
    draw: (c) =>
      rot(
        8,
        22.5,
        () => `<path class="f" fill="${c.petal}" d="${petal(9, 25, 7.5)}"/>`,
      ) +
      disc(9.5, c.petal2) +
      disc(4, c.core),
  },
  leafx: {
    name: '十字葉',
    draw: (c) =>
      rot(4, 45, () => leafAt(4, 0, 0, 28, c.leaf, 0.32)) +
      disc(7, c.petal) +
      disc(3, c.core),
  },
};
// 邊花：畫在兩片磚的邊的中點，一片一半
const budEdge = (c) =>
  rot(
    4,
    0,
    () => `<path class="f" fill="${c.petal}" d="${petal(2.5, 12, 4.6)}"/>`,
  ) + disc(3.4, c.core);

// ── 中心花：磚牆上沒有島的那些磚用（以磚心為原點）──
const BODIES = {
  rosette: {
    name: '缺口八瓣',
    draw: (c) =>
      rot(
        8,
        0,
        () =>
          `<path class="f" fill="${c.a}" d="${NOTCHc}" transform="scale(.86)"/>`,
      ) +
      rot(
        8,
        22.5,
        () =>
          `<path class="f" fill="${c.b}" d="${NOTCHSc}" transform="scale(.9)"/>`,
      ) +
      disc(6, c.core),
  },
  cross: {
    name: '十字花葉',
    draw: (c) =>
      rot(
        4,
        0,
        () =>
          `<path class="f" fill="${c.a}" d="${NOTCHc}" transform="scale(.82)"/>`,
      ) +
      rot(4, 45, () => leafAt(7, 0, -90, 23, c.leaf)) +
      disc(7, c.core),
  },
  star8: {
    name: '雙層八角',
    draw: (c) =>
      `<path class="f" fill="${c.a}" d="${starPath(8, 31, 14)}"/><path class="f" fill="${c.b}" d="${starPath(8, 16, 7.5, -67.5)}"/>` +
      disc(4.2, c.core),
  },
  quatre: {
    name: '四葉圓',
    draw: (c) =>
      `<path class="f" fill="${c.a}" d="M-14 -14A14 14 0 1 1 14 -14A14 14 0 1 1 14 14A14 14 0 1 1 -14 14A14 14 0 1 1 -14 -14Z"/>` +
      rot(4, 45, () => disc(4.2, c.b, 27, 0)) +
      disc(8, c.b) +
      disc(3.6, c.core),
  },
  diamond: {
    name: '菱框',
    draw: (c) =>
      `<path class="f" fill="${c.b}" fill-rule="evenodd" d="M0 -33L33 0L0 33L-33 0ZM0 -26.5L26.5 0L0 26.5L-26.5 0Z"/>` +
      rot(4, 0, () => `<path class="f" fill="${c.a}" d="${NOTCHSc}"/>`) +
      disc(5, c.core),
  },
  medal: {
    name: '圓框八瓣',
    draw: (c) =>
      `<path class="f" fill="${c.b}" fill-rule="evenodd" d="M31 0A31 31 0 1 1 -31 0A31 31 0 1 1 31 0ZM25 0A25 25 0 1 1 -25 0A25 25 0 1 1 25 0Z"/>` +
      rot(
        8,
        22.5,
        () => `<path class="f" fill="${c.a}" d="${petal(5, 20, 6)}"/>`,
      ) +
      disc(5.5, c.core),
  },
  compass: {
    name: '羅盤',
    draw: (c) =>
      `<path class="f" fill="${c.b}" d="${starPath(4, 24, 6, -45)}"/><path class="f" fill="${c.a}" d="${starPath(4, 33, 7.5)}"/>` +
      disc(5, c.core),
  },
  lily: {
    name: '斜瓣',
    draw: (c) =>
      rot(
        4,
        45,
        () =>
          `<path class="f" fill="${c.a}" d="${NOTCHc}" transform="scale(.78)"/>`,
      ) +
      rot(
        4,
        0,
        () => `<path class="f" fill="${c.leaf}" d="${petal(9, 25, 5)}"/>`,
      ) +
      disc(6.5, c.b) +
      disc(3, c.core),
  },
};
const BODY_KEYS = Object.keys(BODIES);

// ── 島的填法 ─────────────────────────────
const CUTS = {
  鱗: K.cutScales(11.5, 10.2, 4),
  脈: K.cutVeins(14.5, 4),
  裂: K.cutCrackle(16.5, 4, 9),
};
const FILLS = ['兩色', '鱗', '脈', '裂'];
function islandBody(p, fill = '兩色') {
  if (fill === '兩色')
    return `<path class="f" fill="${p.island[0]}" d="${coast}"/><path class="f" fill="${p.island[1]}" d="${BANDS[0]}"/>`;
  const cells = CUTS[fill].replace(
    /class="f( nl)? c(\d)"/g,
    (_, nl, i) => `class="f${nl || ''}" fill="${p.cells[i]}"`,
  );
  return `<g clip-path="url(#isl)">${cells}</g><path class="f" fill="none" d="${coast}"/>`;
}
const sprigsOf = (p) =>
  K.sprigs.replace(/class="f lf"/g, `class="f" fill="${p.leaf}"`);

// ── 畫一面牆（單片磚＝1×1 的牆）─────────────────────
// cells[j][i] = { ground, body }（body 以磚左上為原點、0–100）；junction(i,j) 在磚角畫一整朵；edge(i,j,dir) 在邊中點畫一朵
let UID = 0;
function wallSvg({
  cols,
  rows,
  cells,
  junction = () => '',
  edge = () => '',
  line = CREAM,
  clip = 'rect',
  island,
  grout = '#ebe4d3',
  relief = true,
  attrs = '',
  mode = 'page', // page：網頁上看的（用頁面的濾鏡）；color、height：給 three.js 當貼圖（獨立 SVG，不用濾鏡）
  px = 2048,
  ppt, // 貼圖每片磚幾像素（給了就照這個算寬高，牆用；沒給就是長邊 px）
}) {
  const id = 'w' + (UID++).toString(36),
    Wd = cols * 100,
    Ht = rows * 100;
  let grounds = '',
    gloss = '',
    content = '',
    groutL = '';
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const c = cells[j][i];
      if (!c) continue;
      grounds += `<rect x="${i * 100}" y="${j * 100}" width="100" height="100" fill="${c.ground}"/>`;
      if (c.body)
        content += `<g transform="translate(${i * 100} ${j * 100})">${c.body}</g>`;
      gloss += `<rect x="${i * 100}" y="${j * 100}" width="100" height="100" fill="url(#gloss)"/>`;
    }
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const m = junction(i, j);
      if (m)
        content += `<g transform="translate(${i * 100} ${j * 100})">${m}</g>`;
    }
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i < cols; i++) {
      const m = edge(i, j, 'h');
      if (m)
        content += `<g transform="translate(${i * 100 + 50} ${j * 100})">${m}</g>`;
    }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i <= cols; i++) {
      const m = edge(i, j, 'v');
      if (m)
        content += `<g transform="translate(${i * 100} ${j * 100 + 50}) rotate(90)">${m}</g>`;
    }
  if (grout) {
    for (let i = 1; i < cols; i++) groutL += `<path d="M${i * 100} 0V${Ht}"/>`;
    for (let j = 1; j < rows; j++) groutL += `<path d="M0 ${j * 100}H${Wd}"/>`;
    groutL = `<g fill="none" stroke="${grout}" stroke-width="2.2">${groutL}</g>`;
  }
  const clipEl =
    clip === 'island'
      ? `<path d="${coast}" transform="${island.transform}"/>`
      : `<rect width="${Wd}" height="${Ht}" rx="${cols > 1 ? 4 : 3}"/>`;
  const outline =
    clip === 'island' && island.outline
      ? `<path d="${coast}" transform="${island.transform}" fill="none" stroke="${island.outline}" stroke-width="${island.outlineW / island.scale}" stroke-linejoin="round" vector-effect="none"/>`
      : '';
  if (mode !== 'page') {
    // 貼圖：color＝釉面顏色＋凸線的顏色；height＝凸線白、磚面灰、磚縫黑（three.js 拿去算凸起與法線）
    // 不裁圓角（圓角交給 3D 的磚體），島的裁切 #isl 寫進這個檔裡，獨立可用
    const H = mode === 'height';
    const st = `.${id} .f{stroke:none}.${id} .ln *{fill:none!important;stroke:${H ? '#fff' : line};stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.${id} .ln .vein{stroke-width:.8}.${id} .fl .vein,.${id} .fl .arc{display:none}.${id} .ln .nl{display:none}.${id} .ln .occ{fill:${H ? '#3a3a3a' : 'var(--o)'}!important;stroke:none!important}`;
    const g = H ? grounds.replace(/fill="[^"]*"/g, 'fill="#3a3a3a"') : grounds;
    const gr = groutL
      ? groutL.replace(/stroke="[^"]*"/, `stroke="${H ? '#000' : grout}"`)
      : '';
    const clipT =
      clip === 'island' ? `<clipPath id="${id}c">${clipEl}</clipPath>` : '';
    const tw = ppt ? cols * ppt : (px * cols) / Math.max(cols, rows),
      th = ppt ? rows * ppt : (px * rows) / Math.max(cols, rows);
    return `<svg viewBox="0 0 ${Wd} ${Ht}" xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${th}" class="${id}"><style>${st}</style><defs>${clipT}<clipPath id="isl"><path d="${coast}"/></clipPath></defs><rect width="${Wd}" height="${Ht}" fill="${H ? '#000' : cells[0][0]?.ground || CREAM}"/><g ${clipT ? `clip-path="url(#${id}c)"` : ''}>${g}${H ? '' : `<g class="fl">${content}</g>`}<g class="ln">${content}</g>${gr}</g></svg>`;
  }
  const style = `.${id} .f{stroke:none}.${id} .ln *{fill:none!important;stroke:${line};stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.${id} .ln .vein{stroke-width:.8}.${id} .fl .vein,.${id} .fl .arc{display:none}.${id} .ln .nl{display:none}.${id} .ln .occ{fill:var(--o)!important;stroke:none!important}`;
  return `<svg viewBox="0 0 ${Wd} ${Ht}" xmlns="http://www.w3.org/2000/svg" class="${id}" ${attrs}><style>${style}</style><defs><clipPath id="${id}c">${clipEl}</clipPath></defs><g clip-path="url(#${id}c)">${grounds}<g class="fl" ${relief ? 'filter="url(#wob)"' : ''}>${content}</g><g class="ln" ${relief ? 'filter="url(#tube)"' : ''}>${content}</g>${gloss}${groutL}</g>${outline}</svg>`;
}

// 單片的標誌磚：釉組 × 角花 × 島的填法 × 葉
function logoTile(
  { pal, corner = 'rose', fill = '兩色', leaves = true },
  attrs = '',
) {
  const p = PAL[pal] || pal;
  return wallSvg({
    cols: 1,
    rows: 1,
    cells: [
      [
        {
          ground: p.ground,
          body:
            (leaves && corner !== 'leafx' ? sprigsOf(p) : '') +
            islandBody(p, fill),
        },
      ],
    ],
    junction: () => CORNERS[corner].draw(p),
    line: p.line,
    grout: null,
    attrs: `class="tile" ${attrs}`,
  }).replace(/class="(w[0-9a-z]+)" class="tile"/, 'class="$1 tile"');
}
// 同一片磚的 three.js 貼圖（color／height），圖樣跟 logoTile 完全同一份
function tileTexture(
  { pal, corner = 'rose', fill = '兩色', leaves = true },
  mode,
  px = 2048,
) {
  const p = PAL[pal] || pal;
  return wallSvg({
    cols: 1,
    rows: 1,
    cells: [
      [
        {
          ground: p.ground,
          body:
            (leaves && corner !== 'leafx' ? sprigsOf(p) : '') +
            islandBody(p, fill),
        },
      ],
    ],
    junction: () => CORNERS[corner].draw(p),
    line: p.line,
    grout: null,
    mode,
    px,
  });
}

// 種子 → 一片。規則調到每一片都能用，不靠挑種子。
function mulberry(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function variant(seed) {
  const r = mulberry(seed * 7919);
  const pal = PALS[Math.floor(r() * PALS.length)].key;
  const corner = Object.keys(CORNERS)[Math.floor(r() * 4)];
  const x = r(),
    fill = x < 0.4 ? '兩色' : FILLS[1 + Math.floor((x - 0.4) / 0.2)];
  const leaves = corner !== 'leafx' && r() < 0.6;
  return { seed, pal, corner, fill, leaves };
}

// ── 兩套預設 ────────────────────────────────
const PRESETS = [
  {
    key: 'light',
    name: '淺色預設',
    where: '網站淺色模式、app 淺色、淺色分頁',
    spec: { pal: 'qing', corner: 'rose', fill: '兩色', leaves: true },
    bg: '#ffffff',
    dark: false,
  },
  {
    key: 'dark',
    name: '深色預設',
    where: '網站深色模式、app 深色、深色分頁',
    spec: { pal: 'cream', corner: 'rose', fill: '兩色', leaves: true },
    bg: tokens.modes.dark.surface,
    dark: true,
  },
];
// 深色的另一個可能：同一片青釉，底亮一階
const DARK_ALT = {
  ...PAL.qing,
  key: 'qing-hi',
  name: '亮青釉',
  ground: tone(QING, 0.6),
  line: CREAM,
};

// 小圖示（照 R5「只有底和島」的畫法；邊怎麼處理是第三題，這輪不動）
function icon(p, px, k0) {
  const big = px >= 96,
    mid = px >= 48,
    sm = px >= 28;
  const k = k0 || (sm ? 1.2 : 1.24),
    lw = big ? 1.6 : mid ? 2.3 : sm ? 3.4 : 0;
  const inner = `<path d="${sm ? coast : coastSoft}" fill="${p.island[0]}"/>${sm ? `<path d="${BANDS[0]}" fill="${p.island[1]}" stroke="${p.line}" stroke-width="${lw}" stroke-linejoin="round"/>` : ''}`;
  const outline = `<path d="${sm ? coast : coastSoft}" fill="none" stroke="${sm ? p.line : p.island[0]}" stroke-width="${sm ? lw * 1.25 : 5}" stroke-linejoin="round"/>`;
  return `<g transform="translate(50 50) scale(${k}) translate(-50 -50)">${sm ? inner + outline : outline + inner}</g>`;
}
const iconSvg = (p, px, k0, rx = true) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}"><g ${rx ? 'clip-path="url(#clip)"' : ''}><rect width="100" height="100" fill="${p.ground}"/>${icon(p, px, k0)}</g></svg>`;

// 會跟著系統深淺切換的 favicon（一個檔）
const favicon = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.d{display:none}@media (prefers-color-scheme:dark){.l{display:none}.d{display:inline}}</style><defs><clipPath id="c"><rect width="100" height="100" rx="3"/></clipPath></defs>${PRESETS.map(
  (s) => {
    const p = PAL[s.spec.pal];
    return `<g class="${s.key[0]}" clip-path="url(#c)"><rect width="100" height="100" fill="${p.ground}"/>${icon(p, 16)}</g>`;
  },
).join('')}</svg>`;

// ── R5 對照：用 R5 原本的配色與同一支 tileSvg 重畫（核心是從 R5 抽出來的，畫出來跟 R5 頁上一樣）──
const R5 = [
  {
    key: 'L1',
    name: '綠釉',
    ground: QING_DEEP,
    deco: `.lf{fill:${tint(QING, 0.45)}}.r1{fill:${tint(JIUCHONG, 0.55)}}.r2{fill:${tint(JIUCHONG, 0.2)}}.r3{fill:${BUTTER}}`,
    i: [CREAM, BUTTER],
    to: 'qing',
  },
  {
    key: 'L3',
    name: '海藍',
    ground: LANQUE,
    deco: `.lf{fill:${tint(LANQUE, 0.55)}}.r1{fill:${tint(LANQUE, 0.7)}}.r2{fill:${CREAM}}.r3{fill:${BUTTER}}`,
    i: [CREAM, BUTTER],
    lineColor: shade(LANQUE, 0.45),
    to: 'lanque',
  },
  {
    key: 'L4',
    name: '紅磚',
    ground: ZHUAN,
    deco: `.lf{fill:${tint(XIANGSI, 0.35)}}.r1{fill:${tint(ZHUAN, 0.7)}}.r2{fill:${BUTTER}}.r3{fill:${QING}}`,
    i: [CREAM, QING],
    lineColor: shade(ZHUAN, 0.5),
    to: 'zhuan',
  },
];
const r5Tile = (L) => {
  const svg = K.tileSvg({
    ground: L.ground,
    css: L.deco + `.i0{fill:${L.i[0]}}.i1{fill:${L.i[1]}}`,
    body:
      K.roses +
      K.sprigs +
      `<path class="f i0" d="${coast}"/><path class="f i1" d="${BANDS[0]}"/>`,
  });
  return L.lineColor
    ? svg
        .replace('class="tile ', `class="tile x${L.key} `)
        .replace(
          '</svg>',
          `<style>.x${L.key} .ln *{stroke:${L.lineColor}!important}</style></svg>`,
        )
    : svg;
};

// ── 彩色花磚牆 ───────────────────────────────
// 牆上每片磚的釉底與花色（同一組 token），角花在交會點畫一整朵，跨四片磚
// .occ（12/04 主題磚第二輪加）：會遮擋的填色。凸線層也畫一次（色圖用原色，高度圖用磚面的 #3a3a3a），
// 後面物件的凸線才不會穿過前面的物件。用法 <path class="f occ" fill="C" style="--o:C">。舊的磚都沒用到，畫面不變。
const WALLG = {
  qing: {
    ground: QING_DEEP,
    a: t8(JIUCHONG, 0.74),
    b: BUTTER,
    core: CREAM,
    leaf: t8(QING, 0.8),
  },
  cream: {
    ground: CREAM,
    a: tone(LANQUE, 0.5),
    b: t8(JIUCHONG, 0.66),
    core: BUTTER,
    leaf: tone(QING, 0.6, 0.9),
  },
  lanque: {
    ground: LANQUE,
    a: BUTTER,
    b: t8(LANQUE, 0.84),
    core: CREAM,
    leaf: t8(QING, 0.8),
  },
  zhuan: {
    ground: ZHUAN,
    a: CREAM,
    b: tone(QING, 0.5),
    core: BUTTER,
    leaf: tone(QING, 0.66, 0.9),
  },
  jiu: {
    ground: tone(JIUCHONG, 0.4, 0.85),
    a: t8(JIUCHONG, 0.8),
    b: BUTTER,
    core: CREAM,
    leaf: t8(XIANGSI, 0.78),
  },
  butter: {
    ground: BUTTER,
    a: tone(JIUCHONG, 0.55, 0.85),
    b: LANQUE,
    core: CREAM,
    leaf: tone(XIANGSI, 0.5),
  },
  xiangsi: {
    ground: tone(XIANGSI, 0.42),
    a: BUTTER,
    b: CREAM,
    core: t8(ZHUAN, 0.68),
    leaf: t8(XIANGSI, 0.8),
  },
  // 12/03 傍晚加：20×8 的牆照規則輪釉底，七種才排得開（相鄰對角不重複）
  kulian: {
    ground: tone(KULIAN, 0.4),
    a: BUTTER,
    b: t8(KULIAN, 0.84),
    core: CREAM,
    leaf: t8(QING, 0.8),
  },
};
const JC = {
  // 交會點的花色：要壓得住深底也壓得住釉白底，所以都取中間明度
  rose: {
    petal: t8(JIUCHONG, 0.7),
    petal2: BUTTER,
    core: tone(JIUCHONG, 0.45, 0.9),
    leaf: t8(QING, 0.7),
  },
  fan: {
    petal: t8(LANQUE, 0.66),
    petal2: BUTTER,
    core: CREAM,
    leaf: t8(QING, 0.7),
  },
  daisy: {
    petal: t8(ZHUAN, 0.72),
    petal2: CREAM,
    core: tone(ZHUAN, 0.45),
    leaf: t8(QING, 0.7),
  },
  leafx: {
    petal: BUTTER,
    petal2: BUTTER,
    core: tone(ZHUAN, 0.5),
    leaf: tone(QING, 0.62, 0.9),
  },
};
const bodyCell = (g, type) => {
  const c = WALLG[g];
  return {
    ground: c.ground,
    body: `<g transform="translate(50 50)">${BODIES[type].draw(c)}</g>`,
  };
};
const edgeC = { petal: t8(JIUCHONG, 0.7), core: BUTTER };

// 乙：方形 3×3，正中間是標誌磚；釉白十字＋四角四色＋正中青釉；八片中心花全不同、左右上下對稱擺
function squareWall(attrs = '') {
  const G = [
    ['lanque', 'cream', 'zhuan'],
    ['cream', null, 'cream'],
    ['jiu', 'cream', 'xiangsi'],
  ];
  const T = [
    ['rosette', 'cross', 'star8'],
    ['diamond', null, 'quatre'],
    ['compass', 'lily', 'medal'],
  ];
  const p = PAL.qing;
  const cells = G.map((row, j) =>
    row.map((g, i) =>
      g
        ? bodyCell(g, T[j][i])
        : { ground: p.ground, body: sprigsOf(p) + islandBody(p) },
    ),
  );
  const junction = (i, j) => {
    const inner = (i === 1 || i === 2) && (j === 1 || j === 2);
    if (inner) return CORNERS.rose.draw(JC.rose);
    const k = (i + j) % 2 ? 'fan' : 'daisy';
    return CORNERS[k].draw(JC[k]);
  };
  const edge = (i, j, dir) => {
    // 只在兩片都不是標誌磚的內邊
    if (dir === 'h' && (j === 0 || j === 3)) return '';
    if (dir === 'v' && (i === 0 || i === 3)) return '';
    const touchCenter =
      dir === 'h'
        ? i === 1 && (j === 1 || j === 2)
        : j === 1 && (i === 1 || i === 2);
    return touchCenter ? '' : budEdge(edgeC);
  };
  return wallSvg({ cols: 3, rows: 3, cells, junction, edge, attrs });
}

// 甲：島形牆。一整面不同樣式的磚，用島的輪廓裁出來
function islandWall({
  S = 8,
  outline = QING_DEEP,
  outlineW = 9,
  attrs = '',
} = {}) {
  const bx = 29.1,
    by = 9.9,
    bw = 41.4,
    bh = 79;
  const cols = Math.ceil((bw * S) / 100),
    rows = Math.ceil((bh * S) / 100);
  const tx = (cols * 100 - bw * S) / 2,
    ty = (rows * 100 - bh * S) / 2;
  const transform = `translate(${f1(tx)} ${f1(ty)}) scale(${S}) translate(${-bx} ${-by})`;
  const GS = [
    'qing',
    'cream',
    'lanque',
    'butter',
    'zhuan',
    'cream',
    'jiu',
    'xiangsi',
  ];
  const cells = Array.from({ length: rows }, (_, j) =>
    Array.from({ length: cols }, (_, i) =>
      bodyCell(
        GS[(i * 3 + j * 5) % GS.length],
        BODY_KEYS[(i * 5 + j * 3) % BODY_KEYS.length],
      ),
    ),
  );
  const JK = ['rose', 'fan', 'daisy', 'leafx'];
  const junction = (i, j) => {
    const k = JK[(i + 2 * j) % 4];
    return CORNERS[k].draw(JC[k]);
  };
  return wallSvg({
    cols,
    rows,
    cells,
    junction,
    clip: 'island',
    island: { transform, outline, outlineW, scale: S },
    grout: '#ebe4d3',
    attrs,
  });
}

// 丙：大面花磚牆（12/03 17:59 他：「繼續渲深色跟花磚牆(20*8)」）。乙的秩序放大，排法改成規則：
//   一、棋盤：(i+j) 奇數是釉白磚，偶數是彩色磚
//   二、標誌磚落在每隔四片的格子上（i、j 都是 4 的倍數加 2），20×8 是十片；每片是可變主視覺的一種
//   三、彩色磚的釉底照 ((i+3j)/2) mod 7 輪，相鄰對角、隔一片都不會同色；中心花照 (i+2j) mod 8 輪，八個鄰居都不同
//   四、標誌磚四角是玫瑰，其餘交會點棋盤輪圓扇、圓瓣；碰到標誌磚的邊不放邊花
// 規則只看格子座標，所以牆可以一直往外長，任一塊窗口（i0、j0 起算）畫出來都跟整面牆對得上
const WALL_GROUNDS = [
  'qing',
  'jiu',
  'lanque',
  'xiangsi',
  'butter',
  'kulian',
  'zhuan',
]; // 綠和綠、紫和紫在序列上隔三格，對角鄰居（差 1、2）不會撞色
const mod = (a, n) => ((a % n) + n) % n;
const isLogo = (i, j) => mod(i, 4) === 2 && mod(j, 4) === 2;
// 密度三層，各自一個開關（12/04 他：「收一版比」）。預設值＝12/03 那面，所以第二節的牆不會變。
//   edges：邊花（兩片磚邊的中點那朵小花）有／沒有
//   junctions：交會點的花 'all' 每個交會點都有；'sparse' 只留 (i+j) 偶數的交會點（每片磚剩對角兩個角），
//     標誌磚四角的玫瑰永遠留著。四片拼成一整朵這件事只變疏、不歸零
//   creamBody：釉白磚的中心花 有／沒有（沒有＝留白的釉面）
const LAYERS = { edges: true, junctions: 'all', creamBody: true };
function wallTile(i, j, L = LAYERS) {
  if (isLogo(i, j)) {
    const k = (i - 2) / 4 + ((j - 2) / 4) * 5;
    const pal = WALL_GROUNDS[mod((i + 3 * j) / 2, 7)];
    const fill = FILLS[mod(k, 4)],
      leaves = mod(k, 2) === 0;
    const p = PAL[pal];
    return {
      key: `logo|${pal}|${fill}|${leaves}`,
      cell: {
        ground: p.ground,
        body: (leaves ? sprigsOf(p) : '') + islandBody(p, fill),
      },
    };
  }
  const g = mod(i + j, 2) ? 'cream' : WALL_GROUNDS[mod((i + 3 * j) / 2, 7)];
  if (g === 'cream' && !L.creamBody)
    return {
      key: 'cream|plain',
      cell: { ground: WALLG.cream.ground, body: '' },
    };
  const b = BODY_KEYS[mod(i + 2 * j, 8)]; // 第一版用 (3i+j)，跟釉底的規則綁在一起，160 片只有 35 種；換成 (i+2j) 有 69 種
  return { key: `${g}|${b}`, cell: bodyCell(g, b) };
}
// 交會點 (i,j) 與邊上的花：只看整面牆的座標
function junctionAt(i, j, cols, rows, L = LAYERS) {
  const logoAt = (a, b) =>
    a >= 0 && b >= 0 && a < cols && b < rows && isLogo(a, b);
  if (
    logoAt(i - 1, j - 1) ||
    logoAt(i, j - 1) ||
    logoAt(i - 1, j) ||
    logoAt(i, j)
  )
    return CORNERS.rose.draw(JC.rose);
  if (L.junctions === 'sparse' && mod(i + j, 2)) return '';
  const k = (i + j) % 2 ? 'fan' : 'daisy';
  return CORNERS[k].draw(JC[k]);
}
function edgeAt(i, j, dir, cols, rows, L = LAYERS) {
  if (!L.edges) return '';
  const logoAt = (a, b) =>
    a >= 0 && b >= 0 && a < cols && b < rows && isLogo(a, b);
  if (dir === 'h')
    return j > 0 && j < rows && !logoAt(i, j - 1) && !logoAt(i, j)
      ? budEdge(edgeC)
      : '';
  return i > 0 && i < cols && !logoAt(i - 1, j) && !logoAt(i, j)
    ? budEdge(edgeC)
    : '';
}
function bigWall({
  cols = 20,
  rows = 8,
  i0 = 0,
  j0 = 0,
  w = cols,
  h = rows,
  mode = 'page',
  ppt,
  attrs = '',
  layers = {},
} = {}) {
  const L = { ...LAYERS, ...layers };
  const cells = Array.from({ length: h }, (_, j) =>
    Array.from({ length: w }, (_, i) => wallTile(i + i0, j + j0, L).cell),
  );
  return wallSvg({
    cols: w,
    rows: h,
    cells,
    junction: (li, lj) => junctionAt(li + i0, lj + j0, cols, rows, L),
    edge: (li, lj, dir) => edgeAt(li + i0, lj + j0, dir, cols, rows, L),
    mode,
    ppt,
    attrs,
    // 貼圖不畫磚縫：three.js 裡磚是一片一片的，縫是真的縫
    grout: mode === 'page' ? '#ebe4d3' : null,
  });
}
// 幾種磚、幾朵花：照規則數，不靠量圖
function wallStats(cols = 20, rows = 8, layers = {}) {
  const L = { ...LAYERS, ...layers };
  const keys = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) keys.push(wallTile(i, j, L).key);
  const kinds = [...new Set(keys)];
  const n = (f) => kinds.filter(f).length;
  let junctions = 0,
    roses = 0,
    edges = 0;
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const m = junctionAt(i, j, cols, rows, L);
      if (m) junctions++;
      if (m === CORNERS.rose.draw(JC.rose)) roses++;
    }
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i < cols; i++)
      if (edgeAt(i, j, 'h', cols, rows, L)) edges++;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i <= cols; i++)
      if (edgeAt(i, j, 'v', cols, rows, L)) edges++;
  return {
    tiles: keys.length,
    kinds: kinds.length,
    logos: n((k) => k.startsWith('logo')),
    cream: n((k) => k.startsWith('cream|')),
    colored: n((k) => !k.startsWith('logo') && !k.startsWith('cream|')),
    bodies: keys.filter((k) => k !== 'cream|plain').length,
    junctions,
    roses,
    edges,
  };
}

// ── 頁面 ───────────────────────────────────
const word = (dark) => `<span class="lk-word">Taiwan<i>.md</i></span>`;
const hdr = (svg, dark, label) =>
  `<div class="hdr ${dark ? 'dark' : ''}"><span class="hdr-logo">${svg}</span>${word(dark)}${label ? `<em>${label}</em>` : ''}</div>`;
const tab = (svg, dark) =>
  `<div class="tab ${dark ? 'dark' : ''}"><span>${svg}</span><b>Taiwan.md</b><i>×</i></div>`;
const app = (p, dark) =>
  `<div class="app ${dark ? 'dark' : ''}"><span>${iconSvg(p, 1024, 1.02, false).replace('width="1024" height="1024"', '')}</span><b>Taiwan.md</b></div>`;
const capOf = (v) =>
  `#${v.seed}　${PAL[v.pal].name}・${CORNERS[v.corner].name}・${v.fill === '兩色' ? '島兩色' : '島' + v.fill}${v.leaves ? '・葉' : ''}`;
const swatch = (p) =>
  [p.ground, p.island[0], p.island[1], p.petal, p.petal2, p.leaf]
    .map((c) => `<i style="background:${c}" title="${c}"></i>`)
    .join('');
const VARS = Array.from({ length: 15 }, (_, i) => variant(i + 1));

const presetBlock = (s) => {
  const p = PAL[s.spec.pal];
  const r5 = { ground: QING_DEEP, island: [CREAM, BUTTER], line: CREAM };
  return `<div class="preset">
  <h3>${s.name}<small>${s.where}</small></h3>
  <div class="pbig">${logoTile(s.spec)}</div>
  <div class="sizes">${[128, 64, 32, 16].map((px) => `<figure><span style="width:${px}px;height:${px}px">${iconSvg(p, px)}</span><figcaption>${px}</figcaption></figure>`).join('')}</div>
  <div class="mock">${hdr(iconSvg(p, 64).replace(/width="64" height="64"/, ''), s.dark, '這一版')}${hdr(iconSvg(r5, 64).replace(/width="64" height="64"/, ''), s.dark, '上一版 R5 L1')}${tab(iconSvg(p, 16), s.dark)}</div>
  <div class="apps">${app(p, s.dark)}<p>app 圖示（1024 畫、照 iOS 遮罩圓角）。島比網站小圖示小一點，留邊。</p></div>
  <p class="note">${s.dark ? `釉白底對深色頁首 ${K.contrast(p.ground, s.bg).toFixed(1)}:1（R5 的深綠底只有 ${K.contrast(QING_DEEP, s.bg).toFixed(2)}:1，方塊會融進頁首）。釉白底配深青島，跟淺色預設正好反過來：底和島對調，山脈的奶油黃、四角的花不變。` : `深綠釉底對白色頁首 ${K.contrast(p.ground, s.bg).toFixed(1)}:1。小圖示跟 R5 L1 一樣；改的是大圖的花色（花瓣更粉、葉更清，不再灰）。`}</p>
</div>`;
};

const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Taiwan.md 花磚識別 R6：可變主視覺</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500&family=Noto+Sans+TC:wght@400;500;700&family=IBM+Plex+Mono&display=swap" rel="stylesheet">
<style>
:root{--ink:${K.INK};--ink2:${tokens.modes.light.tokens['ink-2']};--line:${tokens.modes.light.tokens.line};--dark:${tokens.modes.dark.surface};--brand:${tokens.modes.light.tokens.brand}}
*{box-sizing:border-box}body{margin:0;background:#fff;color:var(--ink);font:400 16px/1.7 "Noto Sans TC",system-ui,sans-serif}
main{max-width:1320px;margin:0 auto;padding:56px 24px 120px}
h1{font:500 44px/1.15 Newsreader,serif;margin:0 0 10px}.lede{max-width:46em;color:var(--ink2);margin:0 0 8px}.meta{font:400 12px/1.6 "IBM Plex Mono",monospace;color:var(--ink2)}
blockquote{margin:14px 0 0;padding:10px 16px;border-left:3px solid var(--brand);background:#f3f6f5;max-width:46em;font-size:15px}
section{margin-top:76px}section>header{display:grid;grid-template-columns:auto 1fr;column-gap:18px;align-items:baseline;border-top:1px solid var(--ink);padding-top:14px}
.k{font:500 40px/1 Newsreader,serif}h2{font:700 24px/1.3 "Noto Sans TC";margin:0}.one{grid-column:2;margin:6px 0 0;max-width:48em;color:var(--ink2)}
h3{font:700 18px/1.3 "Noto Sans TC";margin:0 0 12px}h3 small{display:block;font:400 13px/1.5 "Noto Sans TC";color:var(--ink2);margin-top:2px}
svg.tile,.tile{display:block;width:100%;height:auto}.tile{border-radius:3%;box-shadow:0 1px 0 rgba(0,0,0,.1),0 12px 28px -18px rgba(10,30,34,.45)}
figure{margin:0}figcaption{font:400 11.5px/1.5 "IBM Plex Mono",monospace;margin-top:8px;color:var(--ink2)}
.pairs{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:28px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pair figcaption b{font-family:"Noto Sans TC";font-weight:700;color:var(--ink)}
.more{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;margin-top:30px}.sw{display:flex;gap:3px;margin-top:6px}.sw i{width:16px;height:16px;border-radius:2px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.rules{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:22px;max-width:60em}.rules div{background:#f3f6f5;padding:14px 18px;border-radius:4px}.rules b{display:block;margin-bottom:6px}.rules ul{margin:0;padding-left:1.2em}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:22px;margin-top:30px}
.presets{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin-top:30px}.pbig{width:300px}
.sizes{display:flex;gap:12px;align-items:flex-end;margin-top:18px}.sizes span{display:block}.sizes svg{display:block;width:100%;height:100%;border-radius:14%}
.mock{margin-top:16px;display:grid;gap:8px;max-width:420px}
.hdr{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--line)}.hdr.dark{background:var(--dark);border-color:var(--dark);color:${K.INK_D}}.hdr em{margin-left:auto;font:400 11px/1 "IBM Plex Mono",monospace;font-style:normal;opacity:.6}
.hdr-logo{width:28px;height:28px;display:block}.hdr-logo svg{display:block;width:100%;height:100%;border-radius:14%}
.lk-word{font:500 21px/1 Newsreader,serif;letter-spacing:-.012em}.lk-word i{font-style:normal;color:var(--brand)}.dark .lk-word i{color:${tokens.modes.dark.tokens.brand}}
.tab{display:flex;align-items:center;gap:8px;background:#e9ecef;border-radius:8px 8px 0 0;padding:7px 10px;width:190px;font:400 12px/1 system-ui}.tab.dark{background:#35363a;color:#e8eaed}.tab span{width:16px;height:16px;display:block}.tab svg{display:block;border-radius:3px}.tab b{font-weight:500;flex:1}.tab i{font-style:normal;opacity:.5}
.apps{display:flex;gap:18px;align-items:center;margin-top:18px}.app{display:grid;justify-items:center;gap:6px;padding:16px 22px;background:#e9edf2;border-radius:16px}.app.dark{background:#1c1c1e;color:#f2f2f7}.app span{width:76px;height:76px;display:block;border-radius:22.4%;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.25)}.app svg{display:block;width:100%;height:100%}.app b{font:500 12px/1 system-ui}.apps p{font-size:13px;color:var(--ink2);margin:0;max-width:16em}
.note{font-size:14px;color:var(--ink2);max-width:34em;margin:14px 0 0}
.alt{display:flex;gap:18px;align-items:center;margin-top:28px;padding-top:18px;border-top:1px solid var(--line)}.alt .t{width:120px;flex:none}.alt p{font-size:14px;color:var(--ink2);margin:0;max-width:40em}
.walls{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin-top:30px}.wall{display:grid;gap:16px}.wbig{height:440px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid var(--line);border-radius:4px;padding:20px}.wbig.dark{background:var(--dark);border-color:var(--dark)}.wbig svg{height:100%;width:auto;display:block}
.lockup{display:flex;align-items:center;gap:16px;padding:18px 20px;border:1px solid var(--line);border-radius:4px}.lockup.dark{background:var(--dark);border-color:var(--dark);color:${K.INK_D}}.lockup svg{display:block;height:84px;width:auto}.lockup .lk-word{font-size:40px}
.small{display:flex;gap:14px;align-items:flex-end}.small svg{display:block;height:auto}
footer{margin-top:76px;border-top:1px solid var(--line);padding-top:16px;color:var(--ink2);font-size:13.5px;max-width:60em}footer li{margin:4px 0}
@media(max-width:1100px){.pairs,.presets,.walls,.rules{grid-template-columns:1fr}.grid,.more{grid-template-columns:repeat(3,1fr)}}
</style></head><body>
${K.DEFS}
<main>
<p class="meta">Taiwan.md 識別 · 花磚方向 · R6 樣張 · 2026-12-03</p>
<h1>可變主視覺：同一套花磚文法，生出很多片</h1>
<p class="lede">你在 12/03 11:17 說的：</p>
<blockquote>我覺得可以是「可變主視覺」 就像花磚系統演算法一樣，只是配色要更好看，然後要先預設配兩套搭配網站跟app的深色跟淺色 然後可以試試做一個彩色花磚牆（要不同樣式）的taiwan.md logo</blockquote>
<p class="lede" style="margin-top:14px">這一版照你說的順序做四件事：一、配色重調；二、可變主視覺（種子生磚）；三、淺色、深色兩套預設；四、彩色花磚牆標誌兩種。每一段旁邊放上一版對照。島的輪廓、花葉的畫法、凸起的釉白線、釉面光澤都跟 R5 一樣，沒有加層、沒有加質感。</p>

<section>
  <header><span class="k">一</span><h2>配色：顏色變乾淨，不再灰</h2><p class="one">R5 的淺色是在 RGB 裡往釉白混，混越多越灰，海藍那片的花變成淡紫灰、紅磚那片變成米色。這一版改在 OKLCH 裡只動明度：同一個 token 的色相不動、彩度留八成，所以淺的那一階還是粉、還是藍。每組顏色都只用 v2 那六個 token 的深淺，加釉白、奶油黃。左邊上一版，右邊這一版，形狀完全相同。</p></header>
  <div class="pairs">${R5.map((L) => `<div><div class="pair"><figure>${r5Tile(L)}<figcaption>上一版 R5 ${L.key} ${L.name}</figcaption></figure><figure>${logoTile({ pal: L.to })}<figcaption><b>這一版・${PAL[L.to].name}</b></figcaption></figure></div></div>`).join('')}</div>
  <p class="one" style="margin:34px 0 0">另外五組新的釉，給可變主視覺用（下一段的磚都從這八組裡抽）：</p>
  <div class="more">${PALS.filter(
    (p) => !['qing', 'lanque', 'zhuan'].includes(p.key),
  )
    .map(
      (p) =>
        `<figure>${logoTile({ pal: p.key })}<figcaption>${p.name}　${p.ground}</figcaption><div class="sw">${swatch(p)}</div></figure>`,
    )
    .join('')}</div>
</section>

<section>
  <header><span class="k">二</span><h2>可變主視覺：種子一換，生出另一片</h2><p class="one">下面十五片是種子 1 到 15 直接生出來的，沒有挑。規則調到每一個種子出來都能用，而不是挑好看的種子。</p></header>
  <div class="rules"><div><b>不變（認得出是 Taiwan.md）</b><ul><li>一片方磚，島在正中間，島的輪廓不動</li><li>四個角各是一朵花的四分之一，四片拼起來是一整朵</li><li>凸起的線、釉面的光澤</li><li>顏色只用同一組 token 的深淺</li></ul></div><div><b>會變（演算法抽）</b><ul><li>釉組 8 種</li><li>角花 4 種：玫瑰、圓扇、圓瓣、十字葉</li><li>島的填法 4 種：兩色（R2）、鱗瓣、葉脈、冰裂</li><li>角落的葉 有／沒有</li></ul>共 8×4×4×2 ＝ 256 種組合。</div></div>
  <p class="one" style="margin:16px 0 0;max-width:60em">我的預設提議（你可以改）：頁首、分頁、app 圖示固定用下一段的兩套預設；會變的用在大圖，例如文章的分享圖、分類與專題頁的頭圖、海報、周邊。每篇文章可以用自己的網址算出種子，同一篇永遠是同一片。</p>
  <div class="grid">${VARS.map((v) => `<figure>${logoTile(v)}<figcaption>${capOf(v)}</figcaption></figure>`).join('')}</div>
</section>

<section>
  <header><span class="k">三</span><h2>兩套預設：淺色一套、深色一套</h2><p class="one">淺色預設用青釉（R5 L1 的深綠底，配色換成這一版的）。深色預設把底和島對調：釉白底、深青島。理由是深色頁首 #0f1b1f 上，任何深色的底都會融掉。</p></header>
  <div class="presets">${PRESETS.map(presetBlock).join('')}</div>
  <div class="alt"><span class="t">${logoTile({ pal: DARK_ALT, corner: 'rose' })}</span><p>深色的另一個可能：不對調，同一片青釉把底提亮一階（${DARK_ALT.ground}，對深色頁首 ${K.contrast(DARK_ALT.ground, tokens.modes.dark.surface).toFixed(1)}:1）。好處是兩個模式是同一片；壞處是亮青底跟頁首的 .md（#45c2ab）撞色。我比較推對調那一組。</p></div>
  <p class="one" style="margin:18px 0 0;max-width:60em">favicon 做成一個檔（r6/favicon.svg），裡面兩套都有，瀏覽器在深色模式會自己換成深色那一套。這一頁的分頁就是用它。小圖示的邊怎麼處理（磚緣、內框線）是第三題，這輪先用「只有底和島」。</p>
</section>

<section>
  <header><span class="k">四</span><h2>彩色花磚牆：一面不同樣式的磚拼成的標誌</h2><p class="one">兩種都做了。每片磚中心的花都不一樣（八種），釉底在同一組顏色裡輪流；磚與磚交會的地方畫一整朵角花，跨在四片磚上，所以樣式不同、拼起來還是一面牆。</p></header>
  <div class="walls">
    <div class="wall"><h3>甲　島形磚牆<small>一整面磚，用島的輪廓裁出來</small></h3><div class="wbig">${islandWall()}</div><div class="wbig dark">${islandWall({ outline: CREAM })}</div>
      <div class="lockup">${islandWall({ outlineW: 12 })}<span class="lk-word">Taiwan<i>.md</i></span></div>
      <div class="small">${[64, 32].map((px) => islandWall({ outlineW: 14, attrs: `style="height:${px}px;width:auto"` })).join('')}<figcaption>縮到 64、32 像素：讀得出島，讀不出磚。這個適合大尺寸，不適合當頁首小圖示。</figcaption></div></div>
    <div class="wall"><h3>乙　方形磚牆 3×3<small>九片磚，正中間那片是標誌磚</small></h3><div class="wbig">${squareWall()}</div><div class="wbig dark">${squareWall()}</div>
      <div class="lockup">${squareWall()}<span class="lk-word">Taiwan<i>.md</i></span></div>
      <div class="small">${[64, 32].map((px) => squareWall(`style="height:${px}px;width:auto"`)).join('')}<figcaption>縮到 64、32 像素：九片糊成一塊。也是大尺寸用。</figcaption></div></div>
  </div>
</section>

<footer><ul>
<li>產生器：docs/brand/tile/build-r6.mjs；共用核心從 R5 抽出成 docs/brand/tile/lib/tile-core.mjs（島的輪廓逐字相同）。R1–R5 的產生器沒動。</li>
<li>這一版新調出來的顏色（OKLCH 的淺階、奶油黃）還沒跑 tokens-audit 的對比與色盲檢查；定案前要跑。</li>
<li>還沒做：標準字轉外框、手機寬度檢查、牆的磚數與樣式排法的規則（現在是固定的排法）。</li>
</ul></footer>
</main></body></html>`;
// 直接執行才寫檔；被 build-r6-3d.mjs import 時只借用文法
export {
  PAL,
  PALS,
  PRESETS,
  CORNERS,
  wallSvg,
  logoTile,
  tileTexture,
  bigWall,
  wallStats,
  DEFS_PAGE,
  CUTS, // 12/04：讓 build-r6-q2.mjs 掛上第二輪的切法（不進 FILLS，可變主視覺與牆不受影響）
  WALLG, // 12/04 16:1x：主題磚（lib/motifs.mjs）用牆的釉組、交會點與邊花的花色，只加匯出、輸出不變
  JC,
  budEdge,
  edgeC,
  // 12/04 18:5x：同色系的變體牆（lib/family-wall.mjs）借用中心花、島與葉，只加匯出、輸出不變
  BODIES,
  BODY_KEYS,
  FILLS,
  islandBody,
  sprigsOf,
};
const DEFS_PAGE = K.DEFS;
if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(path.join(HERE, 'r6/shots'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'r6/index.html'), html);
  fs.writeFileSync(path.join(HERE, 'r6/favicon.svg'), favicon);
  console.log(
    `ok ${(html.length / 1024).toFixed(0)} KB`,
    VARS.map(capOf).join(' | '),
  );
}
