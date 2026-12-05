// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
//
// 同色系的變體牆（2026-12-04）
//   18:44 哲宇看主題頁 header 的第二版（共用的彩色大牆當底）：「我是說用類別的做變體，整片都是那個類別的顏色～」
//   18:5x：「首頁的綠色背景我也想要做一塊整個幾乎都是綠色的花磚牆變體」
//   20:03：「首頁不要綠色牆」「然後文章主題頁都用同深色底色試試」
//
// 一個釉族一組深淺（五階＋釉白），兩種牆：
//   categoryBlock(slug)：主題頁 header 的底。每一片都是那個主題的磚，底一律最深那一階，花分兩種明暗棋盤輪。
//   greenBlock()：（首頁沒用上，留著當紀錄、不燒）首頁淡竹青色帶的底。大牆的規則照舊（標誌磚每隔四片、中心花八種輪），
//     釉底全換成臺灣青的深淺；只有標誌磚的島留著釉白與奶油黃，所以是「幾乎」都是綠色。
// 兩種都是「可以一直往外接」的一塊：規則只看格子座標，每條規則的周期都整除塊的大小，
// 網頁上用 background-repeat 鋪滿，色帶多高多寬都接得上。
// margin：燒的時候外圈多畫一片（座標照樣往外延），正交相機只取中間那塊，
// 邊上磚縫裡的陰影跟牆裡面一樣，鋪開來看不到接縫。
import * as K from './tile-core.mjs';
import {
  wallSvg,
  CORNERS,
  BODIES,
  BODY_KEYS,
  FILLS,
  islandBody,
  sprigsOf,
  budEdge,
  PAL,
  WALLG,
  JC,
  edgeC,
} from '../build-r6.mjs';
import { CATEGORY_GLAZE, categoryCell } from './category-tiles.mjs';

const {
  tone,
  toOklch,
  oklch,
  CREAM,
  BUTTER,
  QING,
  LANQUE,
  JIUCHONG,
  XIANGSI,
  KULIAN,
  ZHUAN,
} = K;
const mod = (a, n) => ((a % n) + n) % n;
const TOKEN = {
  qing: QING,
  lanque: LANQUE,
  jiu: JIUCHONG,
  xiangsi: XIANGSI,
  kulian: KULIAN,
  zhuan: ZHUAN,
  butter: BUTTER,
};

// 五階：[0] 最深 → [4] 最淺。淺的兩階彩度收一點（全留會像螢光）。
// 奶油黃本身就淺，往深壓會變成土黃褐，所以整組往上提。
export const ladder = (key) => {
  const Ls =
    key === 'butter'
      ? [0.56, 0.66, 0.75, 0.84, 0.92]
      : [0.4, 0.5, 0.62, 0.76, 0.9];
  const cm = [1, 1, 0.9, 0.75, 0.42];
  return Ls.map((L, i) => tone(TOKEN[key], L, cm[i]));
};

// 凸線（磚上隆起的那圈線）：大牆是釉白；同色系的牆換成那一族最淡的一階，整片才是同一個顏色
export const familyLine = (key) =>
  tone(TOKEN[key], key === 'butter' ? 0.94 : 0.88, 0.4);

// 同一片磚的四種上釉法（ground＝底，a、b＝花的兩色，core＝花心，leaf＝葉），深底、中底、淺底、粉底各一
const variants = ([d, m, md, l, p]) => ({
  deep: { ground: d, a: p, b: md, core: CREAM, leaf: l },
  mid: { ground: m, a: CREAM, b: l, core: d, leaf: p },
  midL: { ground: md, a: CREAM, b: d, core: l, leaf: p },
  light: { ground: l, a: d, b: CREAM, core: m, leaf: md },
  pale: { ground: p, a: m, b: md, core: d, leaf: l },
});
// 交會點的花與邊花：坐在深淺兩種磚的交界上，取中間明度
const flowers = ([d, m, md, l]) => ({
  daisy: { petal: md, petal2: CREAM, core: d, leaf: m },
  fan: { petal: l, petal2: CREAM, core: m, leaf: md },
  rose: { petal: l, petal2: CREAM, core: d, leaf: md },
  bud: { petal: l, core: d },
});

// 單色釉：一片磚原本的每個顏色，照它的明度重新上成同一個色相。lo、hi＝花在這片磚上的明度區間
// （深底的磚把花提亮，淺底的磚把花壓暗），彩度跟著明度收：越淺越淡，不會像螢光。
const monoOf = (token, lo, hi) => {
  const [, C0, h] = toOklch(token);
  return (hex) => {
    const L = lo + (hi - lo) * toOklch(hex)[0];
    const cm = Math.min(1, Math.max(0.35, 1.6 - 1.3 * L));
    return oklch(L, C0 * cm, h);
  };
};
const monoCell = (cell, ground, f) => ({
  ground,
  body: cell.body.replace(/#[0-9a-fA-F]{6}\b/g, (m) => f(m)),
});
const bodyCell = (c, type) => ({
  ground: c.ground,
  body: `<g transform="translate(50 50)">${BODIES[type].draw(c)}</g>`,
});
// 塊的格子（含外圈）→ 牆的座標
const grid = (cols, rows, margin, cellAt) =>
  Array.from({ length: rows + 2 * margin }, (_, j) =>
    Array.from({ length: cols + 2 * margin }, (_, i) =>
      cellAt(i - margin, j - margin),
    ),
  );

// 主題頁：底一律最深那一階，花亮、柔兩種棋盤輪（2×2 一循環，塊的寬高要是偶數）。
// 前一版（c776ffee98）底分四種深淺輪：(偶,偶) 深、(奇,奇) 中、(奇,偶) 粉、(偶,奇) 淺，花在淺底上壓暗。
export function categoryBlock(
  slug,
  { cols = 8, rows = 4, margin = 0, mode = 'page', ppt } = {},
) {
  const key = CATEGORY_GLAZE[slug],
    token = TOKEN[key];
  const s = ladder(key),
    F = flowers(s);
  const base = categoryCell(slug);
  const order = [
    monoCell(base, s[0], monoOf(token, 0.58, 0.92)),
    monoCell(base, s[0], monoOf(token, 0.48, 0.8)),
  ];
  const at = (i, j) => order[mod(i + j, 2)];
  return wallSvg({
    cols: cols + 2 * margin,
    rows: rows + 2 * margin,
    cells: grid(cols, rows, margin, at),
    junction: (i, j) => {
      const k = mod(i - margin + j - margin, 2) ? 'fan' : 'daisy';
      return CORNERS[k].draw(F[k]);
    },
    edge: () => budEdge(F.bud),
    grout: null,
    line: familyLine(key),
    mode,
    ppt,
  });
}

// 首頁：大牆的文法換成臺灣青。周期 8（中心花 (i+2j) mod 8、標誌磚每隔四片），塊要是 8 的倍數。
const isLogo = (i, j) => mod(i, 4) === 2 && mod(j, 4) === 2;
export function greenBlock({
  cols = 8,
  rows = 8,
  margin = 0,
  mode = 'page',
  ppt,
} = {}) {
  const s = ladder('qing');
  const V = variants(s),
    F = flowers(s);
  // 彩色磚的底輪四階：對角鄰居差 1 或 2 格，四個都不同才不會撞色。
  // 首頁要「幾乎都是綠色」：棋盤的另一半（大牆上是釉白磚）也上一層淡青，不留白
  const g = (L, c = 1) => tone(QING, L, c);
  const GROUNDS = [
    { ...V.deep, ground: g(0.38) },
    { ...V.mid, ground: g(0.47) },
    { ...V.midL, ground: g(0.56), b: g(0.34) },
    { ...V.light, ground: g(0.66, 0.85), a: g(0.34) },
  ];
  const SOFT = { ...V.pale, ground: g(0.82, 0.55), a: g(0.47), b: g(0.6) };
  const p = PAL.qing;
  const cellAt = (i, j) => {
    if (isLogo(i, j)) {
      const fill = FILLS[mod((i - 2) / 4, 2) + 2 * mod((j - 2) / 4, 2)];
      const leaves = mod((i - 2) / 4 + (j - 2) / 4, 2) === 0;
      return {
        ground: p.ground,
        body: (leaves ? sprigsOf(p) : '') + islandBody(p, fill),
      };
    }
    const c = mod(i + j, 2) ? SOFT : GROUNDS[mod((i + 3 * j) / 2, 4)];
    return bodyCell(c, BODY_KEYS[mod(i + 2 * j, 8)]);
  };
  const W = cols + 2 * margin,
    H = rows + 2 * margin;
  const logoAt = (a, b) => isLogo(a - margin, b - margin);
  return wallSvg({
    cols: W,
    rows: H,
    cells: grid(cols, rows, margin, cellAt),
    junction: (i, j) => {
      if (
        logoAt(i - 1, j - 1) ||
        logoAt(i, j - 1) ||
        logoAt(i - 1, j) ||
        logoAt(i, j)
      )
        return CORNERS.rose.draw(F.rose);
      const k = mod(i - margin + j - margin, 2) ? 'fan' : 'daisy';
      return CORNERS[k].draw(F[k]);
    },
    edge: (i, j, dir) =>
      (
        dir === 'h'
          ? logoAt(i, j - 1) || logoAt(i, j)
          : logoAt(i - 1, j) || logoAt(i, j)
      )
        ? ''
        : budEdge(F.bud),
    grout: null,
    line: familyLine('qing'),
    mode,
    ppt,
  });
}

// 首頁主視覺的深色漸層牆（2026-12-05 試作，哲宇挑之前不上站）
//   12/05 13:0x 他看完三個主視覺變體：「好像看起來都不太好看，有可能渲染漸層深色的花磚嗎～（每塊越來越深(? 但都是以現在那個漸層色去做規劃」
// 大牆的文法照舊（20×8、棋盤、每隔四片一塊島磚、中心花八種輪、標誌磚四角玫瑰），顏色全換成首頁漸層的顏色：
//   底：首頁漸層在那一排中線高度的顏色（上 #0e2018 → 下 #1a3c34），一排比一排深，往上走越暗
//   花、葉、島、凸線：同一個顏色往上提一點明度，原本越淺的地方提越多（lift）。整面是同一個釉，只差深淺
//   交會點的花、橫向的邊花坐在兩排之間，取兩排中間的顏色
//   checker：大牆的棋盤（原本釉白磚那一半）底色多提一點點，留住一深一淺的節奏
// top、bottom 是「要上的釉色」。燒出來會被燈光推亮或推暗，先燒一次量每排的顏色，再回頭校這兩個值。
// 凸線的顏色每片跟著那一排走，所以場景不給 line（渲染器改用貼圖上的線色）。
const DEEP_GROUNDS = [
  'qing',
  'jiu',
  'lanque',
  'xiangsi',
  'butter',
  'kulian',
  'zhuan',
];
const isLogoW = (i, j) => mod(i, 4) === 2 && mod(j, 4) === 2;
const labOf = (c) => {
  const [L, C, h] = toOklch(c);
  return [L, C * Math.cos(h), C * Math.sin(h)];
};
const mixLab = (c, d, t) => {
  const p = labOf(c),
    q = labOf(d);
  const [L, a, b] = p.map((v, i) => v + (q[i] - v) * t);
  return [L, Math.hypot(a, b), Math.atan2(b, a)];
};
export function deepWall({
  cols = 20,
  rows = 8,
  mode = 'page',
  ppt,
  top = '#0e2018',
  bottom = '#1a3c34',
  lift = 0.1,
  chroma = 1.3,
  line = 1.1,
  checker = 0.012,
} = {}) {
  const at = (t, dL = 0) => {
    const [L0, C, h] = mixLab(top, bottom, Math.min(1, Math.max(0, t)));
    const L = L0 + dL;
    return {
      ground: oklch(L, C, h),
      f: (hex) => {
        const l0 = toOklch(hex)[0];
        return oklch(L + lift * l0, C * (1 + (chroma - 1) * l0), h);
      },
      ln: oklch(L + lift * line, C * chroma, h),
    };
  };
  const rowT = (j) => (j + 0.5) / rows;
  const paint = (svg, R) =>
    `<g style="--ln:${R.ln}">${svg.replace(/#[0-9a-fA-F]{6}\b/g, (m) => R.f(m))}</g>`;
  const cellAt = (i, j) => {
    let body,
      soft = false;
    if (isLogoW(i, j)) {
      const k = (i - 2) / 4 + ((j - 2) / 4) * 5;
      const p = PAL[DEEP_GROUNDS[mod((i + 3 * j) / 2, 7)]];
      body =
        (mod(k, 2) === 0 ? sprigsOf(p) : '') + islandBody(p, FILLS[mod(k, 4)]);
    } else {
      soft = mod(i + j, 2) === 1;
      const g = soft ? 'cream' : DEEP_GROUNDS[mod((i + 3 * j) / 2, 7)];
      body = `<g transform="translate(50 50)">${BODIES[BODY_KEYS[mod(i + 2 * j, 8)]].draw(WALLG[g])}</g>`;
    }
    const R = at(rowT(j), soft ? checker : 0);
    return { ground: R.ground, body: paint(body, R) };
  };
  const logoAt = (a, b) =>
    a >= 0 && b >= 0 && a < cols && b < rows && isLogoW(a, b);
  const junction = (i, j) => {
    const R = at(j / rows);
    if (
      logoAt(i - 1, j - 1) ||
      logoAt(i, j - 1) ||
      logoAt(i - 1, j) ||
      logoAt(i, j)
    )
      return paint(CORNERS.rose.draw(JC.rose), R);
    const k = (i + j) % 2 ? 'fan' : 'daisy';
    return paint(CORNERS[k].draw(JC[k]), R);
  };
  const edge = (i, j, dir) => {
    if (dir === 'h')
      return j > 0 && j < rows && !logoAt(i, j - 1) && !logoAt(i, j)
        ? paint(budEdge(edgeC), at(j / rows))
        : '';
    return i > 0 && i < cols && !logoAt(i - 1, j) && !logoAt(i, j)
      ? paint(budEdge(edgeC), at(rowT(j)))
      : '';
  };
  return wallSvg({
    cols,
    rows,
    cells: grid(cols, rows, 0, cellAt),
    junction,
    edge,
    grout: mode === 'page' ? at(0, -0.06).ground : null,
    line: 'var(--ln)',
    mode,
    ppt,
  });
}
