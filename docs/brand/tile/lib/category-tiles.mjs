// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚：13 個主題各一片（2026-12-04 第一版，試作中）。
// 三條這一輪自訂、等哲宇看過才算數的規則：
//   1. 磚心放那一類的母題（lib/motifs.mjs），整面牆只有標誌磚的磚心是島。
//   2. 四角一律用「圓瓣」角花、牆上交會點的同一組花色（build-r6.mjs 的 JC.daisy）。玫瑰只給標誌磚。
//      13 片怎麼排都能在交會處拼成整朵。四邊中點加牆上的邊花（一片一半，兩片拼成一朵），跟牆上的中心花磚同一套。
//   3. 釉暫定照 Fable 報告 §五 的六個釉族草案（報告自己寫了「分法要你定」）。政治避開臺灣青、相思、藍鵲。
import { wallSvg, CORNERS, WALLG, JC, budEdge, edgeC } from '../build-r6.mjs';
import { MOTIFS, roles } from './motifs.mjs';

// 站上的順序（src/icons/taiwan-icons.mjs 的 categoryIcons，about 不算）
export const CATEGORY_ORDER = [
  'history',
  'geography',
  'culture',
  'food',
  'art',
  'music',
  'technology',
  'nature',
  'people',
  'society',
  'economy',
  'lifestyle',
  'politics',
];
export const CATEGORY_NAMES = {
  history: '歷史',
  geography: '地理',
  culture: '文化',
  food: '美食',
  art: '藝術',
  music: '音樂',
  technology: '科技',
  nature: '自然',
  people: '人物',
  society: '社會',
  economy: '經濟',
  lifestyle: '生活',
  politics: '政治',
};
// 釉（暫定）：WALLG 的鍵
export const CATEGORY_GLAZE = {
  geography: 'xiangsi',
  nature: 'xiangsi',
  history: 'zhuan',
  politics: 'zhuan',
  society: 'lanque',
  people: 'lanque',
  food: 'butter',
  lifestyle: 'butter',
  art: 'jiu',
  music: 'jiu',
  culture: 'jiu',
  economy: 'kulian',
  technology: 'kulian',
};
// 釉的中文名（跟 build-brand-v3.mjs 的同模換釉一致）
export const GLAZE_NAMES = {
  lanque: '藍鵲',
  zhuan: '紅磚',
  jiu: '九重葛',
  xiangsi: '相思',
  butter: '奶油黃',
  kulian: '苦楝',
};
export const CATEGORY_CORNER = 'daisy';

// set：用哪一套母題（預設是現行的 MOTIFS；對照頁會傳 MOTIFS_V2）
export const categoryCell = (slug, set = MOTIFS) => {
  const c = roles(WALLG[CATEGORY_GLAZE[slug]]);
  return {
    ground: c.ground,
    body: `<g transform="translate(50 50)">${set[slug].draw(c)}</g>`,
  };
};
const corner = () => CORNERS[CATEGORY_CORNER].draw(JC[CATEGORY_CORNER]);
const bud = () => budEdge(edgeC);

// 單片（page＝網頁上看的向量；color／height＝給 three.js 的貼圖）
export const categoryTile = (slug, mode = 'page', opts = {}) =>
  wallSvg({
    cols: 1,
    rows: 1,
    cells: [[categoryCell(slug, opts.motifs)]],
    junction: corner,
    edge: bud,
    grout: null,
    mode,
    ...opts,
  });

// 多片拼在一起（驗角花拼成整朵；slugs 是二維陣列，null 留空）
export const categoryWall = (grid, mode = 'page', opts = {}) =>
  wallSvg({
    cols: grid[0].length,
    rows: grid.length,
    cells: grid.map((row) => row.map((s) => (s ? categoryCell(s) : null))),
    junction: (i, j) => {
      const at = (a, b) => grid[b]?.[a];
      return at(i - 1, j - 1) || at(i, j - 1) || at(i - 1, j) || at(i, j)
        ? corner()
        : '';
    },
    edge: (i, j, dir) => {
      const at = (a, b) => grid[b]?.[a];
      return (dir === 'h' ? at(i, j - 1) || at(i, j) : at(i - 1, j) || at(i, j))
        ? bud()
        : '';
    },
    mode,
    ...opts,
  });
