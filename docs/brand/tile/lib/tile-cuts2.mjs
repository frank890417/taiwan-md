// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別：島的切法第二輪（2026-12-04）
// 他 12/04 12:05「4>3>2 有好點，但是你可以想更多種」（冰裂 > 葉脈 > 鱗瓣，兩色最後）
// → 12:13「要研究花磚的手法啦」→ 12:18「我想要是 台灣與日本時期的花磚 不要西洋的」
// 依據（手法清單在 Obsidian〈花磚主視覺方向〉「手法清單：只取台灣與日治時期」）：
//   淡陶的凸線（チューブライニング）磚多是幾何紋，線畫輪廓、每格平塗（深井 2025 註 3、出土品表）；
//   嘉義台灣花磚博物館牆上的幾何磚，線都照磚自己的對稱、以磚心為中心（對角、同心菱、45 度格、同心環）。
// 所以這一輪留在頁面上的切法，每一種都對得上一片實物磚（r6/q2-cuts.html 旁邊擺著）。
// 只出「線＋同一組格子色」，不加新元素。每個切法回傳一串 <path class="f cN">
// （N＝0 釉白、1 奶油黃、2 粉；PAL.cells 的 0 和 3 都是釉白，所以只用 0–2），
// 由 build-r6.mjs 的 islandBody 裁進島（#isl）；凸線就是每格的外框。
import { P, inside } from './tile-core.mjs';

const cellC = (d, c, extra = '') => `<path class="f c${c}"${extra} d="${d}"/>`;
const centroid = (p) => [
  p.reduce((s, q) => s + q[0], 0) / p.length,
  p.reduce((s, q) => s + q[1], 0) / p.length,
];
const touchesIsland = (p) => {
  const [cx, cy] = centroid(p);
  if (inside(cx, cy)) return true;
  return p.some(([x, y]) => inside(x, Math.max(0, Math.min(100, y))));
};
// 以 (cx, cy) 為中心、從 rot 度起分 n 個扇形；pat 給每個扇形的格子色
function sectors(cx, cy, n, rot, pat) {
  const R = 200;
  let o = '';
  for (let k = 0; k < n; k++) {
    const a0 = ((rot + (k * 360) / n) * Math.PI) / 180,
      a1 = ((rot + ((k + 1) * 360) / n) * Math.PI) / 180;
    o += cellC(
      P([
        [cx, cy],
        [cx + R * Math.cos(a0), cy + R * Math.sin(a0)],
        [cx + R * Math.cos(a1), cy + R * Math.sin(a1)],
      ]),
      pat[k % pat.length],
    );
  }
  return o;
}

// ── 留在頁面上的（每一種都有實物磚對照） ──

// 對角：磚的兩條對角線把島切成四塊，上下一色、左右一色
// 實物：嘉義館那面幾何牆上，兩條對角線把整片磚切成四個三角、深綠與釉白交錯
export function cutDiagX(cx = 50, cy = 50) {
  // SVG 的 y 朝下：從 45 度起，依序是下、左、上、右
  return sectors(cx, cy, 4, 45, [2, 0, 2, 0]);
}
// 同心菱：以磚心為中心一圈一圈的菱形（45 度轉的正方形）
// 實物：土耳其藍底上一層一層的菱形框，深淺兩三階，中心一朵小花
export function cutConcDiamonds(cx = 50, cy = 50, step = 12) {
  const dia = (r) =>
    P([
      [cx, cy - r],
      [cx + r, cy],
      [cx, cy + r],
      [cx - r, cy],
    ]);
  const pat = [0, 2, 0, 1, 0, 2, 0];
  let o = cellC(dia(step), pat[0]);
  for (let k = 1; k < 7; k++)
    o += cellC(
      dia((k + 1) * step) + dia(k * step),
      pat[k],
      ' fill-rule="evenodd"',
    );
  return o;
}
// 菱格：45 度的格線，菱形一格一格，三色輪流
// 實物：綠色的帶 45 度交叉成格子，中間一個菱形窗
export function cutDiamonds(s = 19, ox = 50, oy = 50) {
  let o = '';
  for (let u = -6; u <= 6; u++)
    for (let v = -6; v <= 6; v++) {
      const cx = ox + ((u - v) * s) / 2,
        cy = oy + ((u + v) * s) / 2;
      if (cx < -10 || cx > 110 || cy < -10 || cy > 110) continue;
      const h = s / 2,
        poly = [
          [cx, cy - h],
          [cx + h, cy],
          [cx, cy + h],
          [cx - h, cy],
        ];
      if (!touchesIsland(poly)) continue;
      o += cellC(P(poly), (((u + 2 * v) % 3) + 3) % 3);
    }
  return o;
}
// 同心環：以磚心為圓心一圈一圈的環
// 實物：同心的圓環加八角，中心一朵小花
// （上一版中心是奶油黃的圓，看起來像蛋黃；改成中心釉白，粉和奶油黃放在外圈）
export function cutRings(cx = 50, cy = 50, step = 11) {
  const circ = (r) => {
    const pts = [];
    for (let k = 0; k < 72; k++) {
      const a = (k / 72) * Math.PI * 2;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return P(pts);
  };
  const pat = [0, 2, 0, 1, 0, 2];
  let o = cellC(circ(step), pat[0]);
  for (let k = 1; k < 6; k++)
    o += cellC(
      circ((k + 1) * step) + circ(k * step),
      pat[k],
      ' fill-rule="evenodd"',
    );
  return o;
}

// ── 擱置：找不到台灣或日治時期的實物先例，沒放上頁面 ──
// 12:05–12:13 憑空想的八種裡，研究回來對照後拿掉六種：大冰裂（那版還有 bug，島裡一格都沒畫出來）、
// 一節一節、米字（八瓣；實物只看到對角四瓣，留成上面的「對角」）、十字切過磚面、人字、玉山放射。
// 這幾種的程式沒提交過，要再試得照 Obsidian 的描述重寫。
