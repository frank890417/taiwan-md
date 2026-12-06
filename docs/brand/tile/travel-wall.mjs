// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
//
// 旅遊手冊封面的花磚牆（2026-12-06 旅遊手冊第二次改版，reports/design-taiwan-travel-handbook-2026-12-06.md §18.7）
//   哲宇 21:5x：「旅遊手冊header要用花磚來做 就像我剛給你的書的封面的感覺要引人入勝～」
//   參考：Eater 巴黎封面（一格一物、書名住在格子裡）。
//
// 這支是格位的唯一來源：牆的貼圖（build-brand-v3.mjs 讀 TRAVEL_WALLS、travelWallSvg）與
// src/data/travel/cover-wall.json（封面元件 TravelCover.astro 讀）都從下面同一份 DESK／MOB 產生。
//   桌機 12×4（每片 100 px，滿 1,200 px）：第 4–9 欄、第 2–3 列是 6×2 的面板，烘成十二片素面的釉白磚
//     （面板是 HTML，疊在牆圖上；牆圖載不到時字照樣讀得到）。其餘 36 格：12 片母題磚＋24 片文法磚。
//   手機 6×3：18 格，9 片母題磚＋9 片文法磚，不挖面板。
// 規則（validate() 檢查，排不過就丟錯）：
//   四個角落（桌機）各一片母題磚；母題磚上下左右不相鄰（斜角可以）；任兩格上下左右不同釉；
//   同釉的兩片母題磚連斜角都不碰；面板十二格是空的素面磚。
// 文法磚（12/06 主 session 定稿：用首頁大牆的中心花磚，不用島磚）：
//   簡報原本寫「從 256 組合挑」＝標誌島磚的變體。向量預覽裡 24 片島磚跟 12 片母題磚份量一樣，母題被淹掉、封面變成標誌壁紙；
//   主 session 看四種做法並排後定：「封面不能變標誌壁紙」，改用大牆的中心花磚（build-r6.mjs 的 BODIES），
//   幾何的花跟具象的母題對比清楚、每格都有東西。
//   中心花：母題磚上下左右的那幾格只用安靜的三種（四葉圓、十字花葉、斜瓣），讓母題先被看見；離母題遠的格才用大朵的。
//   同款中心花上下左右不相鄰（斜角也盡量不同）；釉照 WALLG 八種輪替。GRAMMAR 切換做法（plain＝只留角花邊花的素面釉磚，當對照燒過一次）。
//   角花不跟著磚走：牆上的角花畫在四片磚的交會點，四片拼成一整朵（首頁大牆的邏輯）。
//   交會點一律圓瓣（母題磚單片就是圓瓣，畫的時候留給它的位置）；邊花每條邊都放，只有面板裡面不放。
// 外圈多燒一片（貼圖座標比格位表多 1），正交相機只取中間，牆邊的磚縫與陰影跟牆裡面一樣（同 hub-* 的做法）。
//
// 模組頂層不呼叫 wallSvg：build-brand-v3.mjs import 這支，wallSvg 每呼叫一次流水號加一，提早呼叫會讓既有貼圖整批位移。
// 用法：node docs/brand/tile/travel-wall.mjs [--preview 輸出.png]
//   驗證格位、寫 src/data/travel/cover-wall.json、印牆的排法；--preview 另出一張網頁向量預覽（桌機＋手機）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  wallSvg,
  CORNERS,
  JC,
  budEdge,
  edgeC,
  WALLG,
  BODIES,
} from './build-r6.mjs';
import { CATEGORY_GLAZE, categoryCell } from './lib/category-tiles.mjs';
import { travelCell } from './lib/travel-tiles.mjs';
import { TRAVEL } from './lib/travel-craft.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const JSON_OUT = path.join(ROOT, 'src/data/travel/cover-wall.json');

// 母題磚連到手冊的哪一節（介面契約第 1 節的錨點）
const ANCHOR = {
  'sweet-potato': 'taiwan',
  breakfast: 'scenes',
  'tea-egg': 'scenes',
  'trash-truck': 'scenes',
  lantern: 'scenes',
  'hot-spring': 'scenes',
  drink: 'scenes',
  'cat-lifestyle': 'scenes',
  'cat-culture': 'scenes',
  transit: 'getting-around',
  umbrella: 'when-to-go',
  'cat-economy': 'money-and-phone',
};

// 格位（col、row 從 1 起算，同 cover-wall.json）。左右對稱：上排 1、5、8、12，下排 1、4、9、12，
// 面板兩側各兩片斜著放（3,2）（2,3）／（10,2）（11,3）。茶葉蛋是釉白底，不貼著面板（面板也是釉白）。同釉的四對（早餐／機車、手搖飲／廟、天燈／古錢、垃圾車／傘）拆到不同區。
export const DESK = {
  key: 'travel-wall',
  cols: 12,
  rows: 4,
  panel: { col: 4, row: 2, w: 6, h: 2 },
  motifs: [
    [1, 1, 'sweet-potato'],
    [5, 1, 'breakfast'],
    [8, 1, 'drink'],
    [12, 1, 'lantern'],
    [3, 2, 'trash-truck'],
    [10, 2, 'hot-spring'],
    [2, 3, 'tea-egg'],
    [11, 3, 'transit'],
    [1, 4, 'umbrella'],
    [4, 4, 'cat-lifestyle'],
    [9, 4, 'cat-culture'],
    [12, 4, 'cat-economy'],
  ],
};
// 手機：九片新畫的母題磚，不相鄰就只能排成棋盤（(col+row) 偶數那一半），所以只有左邊兩個角落是母題磚
export const MOB = {
  key: 'travel-wall-m',
  cols: 6,
  rows: 3,
  panel: null,
  motifs: [
    [1, 1, 'sweet-potato'],
    [3, 1, 'breakfast'],
    [5, 1, 'drink'],
    [2, 2, 'trash-truck'],
    [4, 2, 'lantern'],
    [6, 2, 'hot-spring'],
    [1, 3, 'transit'],
    [3, 3, 'tea-egg'],
    [5, 3, 'umbrella'],
  ],
};
export const TRAVEL_WALLS = { 'travel-wall': DESK, 'travel-wall-m': MOB };

const isCat = (s) => s.startsWith('cat-');
const motifGlaze = (s) =>
  isCat(s) ? CATEGORY_GLAZE[s.slice(4)] : TRAVEL[s]?.glaze;
// 文法磚的做法：body＝大牆的中心花磚（定稿）；plain＝素面釉磚，只留角花與邊花（對照）
export const GRAMMAR = 'body';
// 文法磚的釉：WALLG 的八種（含釉白）
const GL = [
  'qing',
  'jiu',
  'lanque',
  'xiangsi',
  'butter',
  'kulian',
  'zhuan',
  'cream',
];
// 中心花：安靜的三種（貼著母題磚用）與大朵的五種
const QUIET = ['quatre', 'cross', 'lily'];
const LOUD = ['rosette', 'star8', 'medal', 'compass', 'diamond'];
const mod = (a, n) => ((a % n) + n) % n;

// 排出整面牆（含外圈）：g[y][x]，x、y 從 0 起算，內圈第 col 欄＝x＝col
export function plan(def) {
  const W = def.cols + 2,
    H = def.rows + 2;
  const g = Array.from({ length: H }, () => Array(W).fill(null));
  const inPanel = (x, y) =>
    def.panel &&
    x >= def.panel.col &&
    x < def.panel.col + def.panel.w &&
    y >= def.panel.row &&
    y < def.panel.row + def.panel.h;
  for (const [c, r, slug] of def.motifs) {
    const glaze = motifGlaze(slug);
    if (!glaze)
      throw new Error(
        `${def.key}：母題「${slug}」沒有登記（lib/travel-craft.mjs 或主題磚）`,
      );
    g[r][c] = { kind: 'motif', slug, glaze };
  }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (inPanel(x, y)) g[y][x] = { kind: 'panel', glaze: 'cream' };
  // 文法磚的釉：照列序一格一格挑。上下左右已經排好的不能同釉；斜角盡量不同；
  // 用得最少的釉優先，同樣少的照輪替起點（(x+3y) mod 8，跟大牆的輪法同一個意思）。排不出來就回頭（深度優先）。
  const todo = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) if (!g[y][x]) todo.push([x, y]);
  const used = Object.fromEntries(GL.map((k) => [k, 0]));
  const at = (x, y) => g[y]?.[x];
  const ok = (x, y, k, diag) => {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      if (at(x + dx, y + dy)?.glaze === k) return false;
    if (diag)
      for (const [dx, dy] of [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ])
        if (at(x + dx, y + dy)?.glaze === k) return false;
    return true;
  };
  const solve = (n, diag) => {
    if (n === todo.length) return true;
    const [x, y] = todo[n];
    const start = mod(x + 3 * y, GL.length);
    const cands = GL.map((_, i) => GL[(start + i) % GL.length]).sort(
      (a, b) => used[a] - used[b],
    );
    for (const k of cands) {
      if (!ok(x, y, k, diag)) continue;
      g[y][x] = { kind: 'grammar', glaze: k };
      used[k]++;
      if (solve(n + 1, diag)) return true;
      used[k]--;
      g[y][x] = null;
    }
    return false;
  };
  if (!solve(0, true) && !solve(0, false))
    throw new Error(`${def.key}：文法磚的釉排不出來`);
  // 中心花：貼著母題磚（上下左右）的格只用安靜的三種，其餘先試大朵的；上下左右不同款，斜角盡量不同款
  const near = (x, y) =>
    [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].some(([dx, dy]) => at(x + dx, y + dy)?.kind === 'motif');
  const usedB = Object.fromEntries([...QUIET, ...LOUD].map((k) => [k, 0]));
  const okB = (x, y, b, diag) => {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      if (at(x + dx, y + dy)?.body === b) return false;
    if (diag)
      for (const [dx, dy] of [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ])
        if (at(x + dx, y + dy)?.body === b) return false;
    return true;
  };
  const solveB = (n, diag) => {
    if (n === todo.length) return true;
    const [x, y] = todo[n];
    const rot = (arr) => {
      const s0 = mod(x + 2 * y, arr.length);
      return arr
        .map((_, i) => arr[(s0 + i) % arr.length])
        .sort((a, b) => usedB[a] - usedB[b]);
    };
    const cands = near(x, y) ? rot(QUIET) : [...rot(LOUD), ...rot(QUIET)];
    for (const b of cands) {
      if (!okB(x, y, b, diag)) continue;
      g[y][x].body = b;
      usedB[b]++;
      if (solveB(n + 1, diag)) return true;
      usedB[b]--;
      delete g[y][x].body;
    }
    return false;
  };
  if (!solveB(0, true) && !solveB(0, false))
    throw new Error(`${def.key}：中心花排不出來`);
  return g;
}

// 排不過就丟錯
export function validate(def, g = plan(def)) {
  const err = [];
  const W = def.cols + 2,
    H = def.rows + 2;
  const at = (x, y) => g[y]?.[x];
  const inner = (x, y) => x >= 1 && y >= 1 && x <= def.cols && y <= def.rows;
  if (def.panel) {
    for (const [x, y] of [
      [1, 1],
      [def.cols, 1],
      [1, def.rows],
      [def.cols, def.rows],
    ])
      if (at(x, y)?.kind !== 'motif') err.push(`角落 (${x},${y}) 不是母題磚`);
    let n = 0;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) if (at(x, y).kind === 'panel') n++;
    if (n !== def.panel.w * def.panel.h)
      err.push(`面板 ${n} 格，應該 ${def.panel.w * def.panel.h} 格`);
  }
  const seen = new Set();
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const c = at(x, y);
      if (c.kind === 'motif') {
        if (!inner(x, y)) err.push(`母題 ${c.slug} 落在外圈`);
        if (seen.has(c.slug)) err.push(`母題 ${c.slug} 重複`);
        seen.add(c.slug);
        if (!ANCHOR[c.slug]) err.push(`母題 ${c.slug} 沒有錨點`);
      }
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
      ]) {
        const d = at(x + dx, y + dy);
        if (!d) continue;
        if (c.kind === 'motif' && d.kind === 'motif')
          err.push(`母題相鄰：${c.slug}／${d.slug}`);
        if (c.kind === 'panel' && d.kind === 'panel') continue;
        if (c.glaze === d.glaze)
          err.push(`同釉相鄰 (${x},${y})(${x + dx},${y + dy})：${c.glaze}`);
        if (c.body && c.body === d.body)
          err.push(
            `同款中心花相鄰 (${x},${y})(${x + dx},${y + dy})：${c.body}`,
          );
        if (
          (c.kind === 'motif' && LOUD.includes(d.body)) ||
          (d.kind === 'motif' && LOUD.includes(c.body))
        )
          err.push(`母題旁邊是大朵中心花 (${x},${y})(${x + dx},${y + dy})`);
      }
      for (const [dx, dy] of [
        [1, 1],
        [-1, 1],
      ]) {
        const d = at(x + dx, y + dy);
        if (c.kind === 'motif' && d?.kind === 'motif' && c.glaze === d.glaze)
          err.push(`同釉母題斜角相鄰：${c.slug}／${d.slug}`);
      }
    }
  if (err.length) throw new Error(`${def.key} 排不過：\n  ${err.join('\n  ')}`);
  return g;
}

// 一格 → wallSvg 的 cell
const cellOf = (c, grammar = GRAMMAR) => {
  if (c.kind === 'panel') return { ground: WALLG.cream.ground, body: '' };
  if (c.kind === 'motif')
    return isCat(c.slug)
      ? categoryCell(c.slug.slice(4))
      : travelCell(TRAVEL[c.slug]);
  const w = WALLG[c.glaze];
  if (grammar === 'plain') return { ground: w.ground, body: '' };
  return {
    ground: w.ground,
    body: `<g transform="translate(50 50)">${BODIES[c.body].draw(w)}</g>`,
  };
};

// 整面牆（含外圈）。mode：page（網頁向量）／color／height（給 three.js 的貼圖，不畫磚縫）
export function travelWallSvg(
  def,
  { mode = 'page', ppt, grammar = GRAMMAR } = {},
) {
  const g = validate(def);
  const at = (x, y) => g[y]?.[x];
  const kinds = (xs) => xs.filter(Boolean).map((c) => c.kind);
  return wallSvg({
    cols: def.cols + 2,
    rows: def.rows + 2,
    cells: g.map((row) => row.map((c) => cellOf(c, grammar))),
    junction: (i, j) => {
      const k = kinds([at(i - 1, j - 1), at(i, j - 1), at(i - 1, j), at(i, j)]);
      return k.some((t) => t !== 'panel') ? CORNERS.daisy.draw(JC.daisy) : ''; // 面板裡面不放
    },
    edge: (i, j, dir) => {
      const [a, b] =
        dir === 'h' ? [at(i, j - 1), at(i, j)] : [at(i - 1, j), at(i, j)];
      if (!a || !b) return '';
      if (a.kind === 'panel' && b.kind === 'panel') return '';
      return budEdge(edgeC);
    },
    grout: mode === 'page' ? '#ebe4d3' : null,
    mode,
    ppt,
  });
}

// cover-wall.json（介面契約第 2 節）：內圈座標，motif 帶 slug 與 anchor，文法磚只有位置；面板另寫
export function coverWall() {
  const cells = (def) => {
    const g = validate(def);
    const out = [];
    for (let r = 1; r <= def.rows; r++)
      for (let c = 1; c <= def.cols; c++) {
        const x = g[r][c];
        if (x.kind === 'motif')
          out.push({
            col: c,
            row: r,
            kind: 'motif',
            slug: x.slug,
            anchor: ANCHOR[x.slug],
          });
        else if (x.kind === 'grammar')
          out.push({ col: c, row: r, kind: 'grammar' });
      }
    return out;
  };
  return {
    desktop: {
      cols: DESK.cols,
      rows: DESK.rows,
      panel: DESK.panel,
      cells: cells(DESK),
    },
    mobile: { cols: MOB.cols, rows: MOB.rows, cells: cells(MOB) },
  };
}

// 印排法：*＝母題、□＝面板；文法磚＝釉字母＋中心花首字（小寫＝安靜的三種、大寫＝大朵）
const ascii = (def) => {
  const g = validate(def);
  const ab = {
    qing: 'Q',
    cream: 'C',
    lanque: 'L',
    zhuan: 'Z',
    jiu: 'J',
    xiangsi: 'X',
    butter: 'B',
    kulian: 'K',
  };
  return g
    .map((row, y) =>
      row
        .map((c, x) => {
          const t =
            c.kind === 'panel'
              ? '□  '
              : c.kind === 'motif'
                ? '*' + ab[c.glaze] + ' '
                : ab[c.glaze] +
                  (QUIET.includes(c.body)
                    ? c.body[0]
                    : c.body[0].toUpperCase()) +
                  ' ';
          return t;
        })
        .join(' '),
    )
    .join('\n');
};

if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  for (const def of [DESK, MOB])
    console.log(
      `${def.key}（*＝母題、□＝面板；文法磚＝釉＋中心花，小寫花＝安靜、大寫＝大朵；第一與最後一行、第一與最後一欄是外圈）\n${ascii(def)}\n`,
    );
  const data = coverWall();
  fs.writeFileSync(JSON_OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`→ ${path.relative(ROOT, JSON_OUT)}`);
  const pi = args.indexOf('--preview');
  if (pi >= 0) {
    const { createRequire } = await import('node:module');
    const require = createRequire(path.join(ROOT, 'package.json'));
    const { chromium } = require('playwright');
    const { DEFS_PAGE } = await import('./build-r6.mjs');
    const { recolor, glaze } = await import('./lib/v3-palette.mjs');
    // 預覽：只取內圈（viewBox 裁掉外圈）
    const svg = (def, w) =>
      recolor(travelWallSvg(def), glaze).replace(
        /viewBox="0 0 \d+ \d+"/,
        `viewBox="100 100 ${def.cols * 100} ${def.rows * 100}" width="${w}"`,
      );
    const html = `<html><body style="margin:0;background:#f6f3ec">${DEFS_PAGE}<div id="s" style="padding:20px;display:flex;flex-direction:column;gap:20px;width:1200px">${svg(DESK, 1200)}${svg(MOB, 600)}</div><style>svg{display:block;height:auto}</style></body></html>`;
    const b = await chromium.launch();
    const p = await b.newPage({ viewport: { width: 1260, height: 1200 } });
    await p.setContent(html);
    await p.locator('#s').screenshot({ path: args[pi + 1] });
    await b.close();
    console.log(`→ ${args[pi + 1]}`);
  }
}
