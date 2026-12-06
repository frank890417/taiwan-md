// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚（2026-12-06 旅遊手冊第二次改版，reports/design-taiwan-travel-handbook-2026-12-06.md §18.7）。
// 哲宇 21:5x：「旅遊手冊header要用花磚來做 就像我剛給你的書的封面的感覺要引人入勝～ 然後其他地方也要用識別手冊來延伸花磚系列的識別」
// 跟十三片主題磚（lib/category-tiles.mjs）同一個模子：圓瓣角花、四邊邊花、凸線、釉面；磚心換成旅途上會遇到的東西。
// 跟主題磚分開登記，既有十三片的登記、場景、輸出都不動：
//   - 母題檔：lib/craft/travel-<slug>.mjs，export default { name, glaze, draw }。glaze 是 build-r6.mjs WALLG 的鍵
//     （butter 奶油黃、zhuan 紅磚、jiu 九重葛、xiangsi 相思、lanque 藍鵲、kulian 苦楝、cream 釉白、qing 臺灣青）。
//   - 這支只放「怎麼把一支母題檔畫成一片磚」，不 import 任何母題檔：畫磚的分身同時寫檔時，一支半成品出錯不會拖垮別人的預覽。
//   - 要燒的清單與 import 在 lib/travel-craft.mjs（整合者維護）。
// 預覽與重心：node docs/brand/tile/travel-preview.mjs <slug> <輸出.png> [--ref 參考圖] [--frame]
import { wallSvg, CORNERS, WALLG, JC, budEdge, edgeC } from '../build-r6.mjs';
import { roles } from './motifs.mjs';
import { CATEGORY_CORNER, categoryCell } from './category-tiles.mjs';
import { K, fill, W_EDGE } from './ornament.mjs';

const { tone, BUTTER, CREAM } = K;

export const TRAVEL_GLAZES = Object.keys(WALLG);

// 階梯十字凸框（Gemini 參考圖裡每一片都有；DRAWING §九.4「階梯十字畫在磚心層，可以只給主題磚。樣張烘好給他挑，還沒定」）。
// 2026-12-06 主 session 定案：旅途母題磚不畫框（跟十三片主題磚一致）。stepFrame 只留作當時的樣張，不要開。
// 形狀：十字臂半寬 a、臂長 R，凹角往外補一階 s；框是一條寬 w 的釉帶，內外兩圈都是凸線。
const FRAME = { a: 16, R: 35, s: 5, w: 3 };
const crossD = (a, R, s) => {
  // 從右臂上緣開始順時針（y 向下）
  const q = [
    [R, -a],
    [R, a],
    [a + s, a],
    [a + s, a + s],
    [a, a + s],
    [a, R],
    [-a, R],
    [-a, a + s],
    [-a - s, a + s],
    [-a - s, a],
    [-R, a],
    [-R, -a],
    [-a - s, -a],
    [-a - s, -a - s],
    [-a, -a - s],
    [-a, -R],
    [a, -R],
    [a, -a - s],
    [a + s, -a - s],
    [a + s, -a],
  ];
  return 'M' + q.map(([x, y]) => `${x} ${y}`).join('L') + 'Z';
};
export const stepFrame = (glazeKey) => {
  const { a, R, s, w } = FRAME;
  const ground = WALLG[glazeKey].ground;
  // 框帶比底淺一階；深底（天燈）用淺色帶，淺底用釉白
  const band =
    K.lum(ground) > 0.45 ? tone(CREAM, 0.97, 0.6) : tone(BUTTER, 0.9, 0.5);
  return fill(crossD(a, R, s) + crossD(a - w, R - w, s), band, {
    rule: 'evenodd',
    w: W_EDGE,
  });
};

// 一格：底釉＋（框）＋母題。draft＝母題檔的 default export
export const travelCell = (draft, { frame = false, blank = false } = {}) => {
  if (!WALLG[draft.glaze])
    throw new Error(
      `${draft.name}：glaze「${draft.glaze}」不是 WALLG 的鍵（${TRAVEL_GLAZES.join('、')}）`,
    );
  const c = roles(WALLG[draft.glaze]);
  return {
    ground: c.ground,
    body: `<g transform="translate(50 50)">${frame ? stepFrame(draft.glaze) : ''}${blank ? '' : draft.draw(c)}</g>`,
  };
};

// 角花與邊花跟主題磚同一組（category-tiles.mjs 的 corner／bud）
const corner = () => CORNERS[CATEGORY_CORNER].draw(JC[CATEGORY_CORNER]);

// 單片（page＝網頁上看的向量；color／height＝給 three.js 的貼圖）
export const travelTile = (draft, mode = 'page', opts = {}) => {
  const { frame, blank, ...rest } = opts;
  return wallSvg({
    cols: 1,
    rows: 1,
    cells: [[travelCell(draft, { frame, blank })]],
    junction: corner,
    edge: () => budEdge(edgeC),
    grout: null,
    mode,
    ...rest,
  });
};

// 拼幾片看角花接不接得起來：格子裡放母題檔（物件）或主題磚的 slug（字串），null 留空
export const travelWall = (grid, mode = 'page', opts = {}) => {
  const { frame, ...rest } = opts;
  const cell = (x) =>
    x == null
      ? null
      : typeof x === 'string'
        ? categoryCell(x)
        : travelCell(x, { frame });
  const at = (a, b) => grid[b]?.[a];
  return wallSvg({
    cols: grid[0].length,
    rows: grid.length,
    cells: grid.map((row) => row.map(cell)),
    junction: (i, j) =>
      at(i - 1, j - 1) || at(i, j - 1) || at(i - 1, j) || at(i, j)
        ? corner()
        : '',
    edge: (i, j, dir) =>
      (dir === 'h' ? at(i, j - 1) || at(i, j) : at(i - 1, j) || at(i, j))
        ? budEdge(edgeC)
        : '',
    mode,
    ...rest,
  });
};
