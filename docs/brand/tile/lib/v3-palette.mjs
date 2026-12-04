// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 識別 v3（花磚）的釉色規則：唯一來源。build-ci.mjs（工作頁）與 build-brand-v3.mjs（/brand）都從這裡拿顏色。
// 12/04 13:52 哲宇：「應該說之前我們調暗淡過一次 顏色介於中間（不止飽和度」；14:38：「現在顏色可以」→ DULL＝0.5 定案。
// DULL：調暗的量。0＝調暗前（q3 的 A），1＝調暗後（13:03 那片，q4 降彩度）。每個顏色在兩組之間用 OKLab 內插。
import * as K from './tile-core.mjs';
import { PAL } from '../build-r6.mjs';

const { tone, mix, toOklch, oklch } = K;
const { CREAM, BUTTER, QING, JIUCHONG } = K;

export const DULL = 0.5;

const lab = (c) => {
  const [L, C, h] = toOklch(c);
  return [L, C * Math.cos(h), C * Math.sin(h)];
};
export const mixOk = (c, d, t) => {
  const p = lab(c),
    q = lab(d);
  const [L, a, b] = p.map((v, i) => v + (q[i] - v) * t);
  return oklch(L, Math.hypot(a, b), Math.atan2(b, a));
};
// 牆與深色預設的顏色是 12/03 調的，沒有調暗過：先照 q4 調暗的同一個量級調暗（彩度 0.05 以上的部分收成 35%），
// 再跟原色取同一個 DULL。拿 q4 的 A → 調暗那組對過：玫瑰 0.150→0.082（規則算 0.085）、奶油黃 0.112→0.070（0.072）、葉 0.073→0.054（0.058）。
const KNEE = 0.05,
  SLOPE = 0.35;
export const dulled = (c) => {
  const [L, C, h] = toOklch(c);
  return oklch(L, C <= KNEE ? C : KNEE + (C - KNEE) * SLOPE, h);
};
export const glaze = (c) => mixOk(c, dulled(c), DULL);
export const blendPal = (p, q, t) =>
  Object.fromEntries(
    Object.entries(p).map(([k, v]) => [
      k,
      Array.isArray(v)
        ? v.map((x, i) => mixOk(x, q[k][i], t))
        : typeof v === 'string' && v[0] === '#'
          ? mixOk(v, q[k], t)
          : v,
    ]),
  );
export const mapPal = (p, f) =>
  Object.fromEntries(
    Object.entries(p).map(([k, v]) => [
      k,
      Array.isArray(v)
        ? v.map(f)
        : typeof v === 'string' && v[0] === '#'
          ? f(v)
          : v,
    ]),
  );
export const recolor = (svg, f) =>
  svg.replace(/#[0-9a-fA-F]{6}\b/g, (m) => f(m));
export const fillOnly = (svg) =>
  svg.replace('</style>', '.ln{display:none}</style>');

// 調暗前（q3 的 A）與調暗後（13:03 那片，q4 的降彩度 A），公式照 build-r6-q4.mjs 逐字抄
export const WARM = mix(CREAM, BUTTER, 0.14);
const ROSE = tone(JIUCHONG, 0.64, 0.78);
export const HIGH = {
  island: [WARM, BUTTER],
  line: WARM,
  petal: ROSE,
  petal2: tone(JIUCHONG, 0.44, 0.92),
  core: BUTTER,
  ground: tone(QING, 0.38, 0.62),
  leaf: tone(QING, 0.62, 0.72),
  cells: [WARM, BUTTER, ROSE, WARM],
};
const ROSE_L = tone(JIUCHONG, 0.66, 0.42);
const BUTTER_L = tone(BUTTER, 0.87, 0.62);
export const LOW = {
  island: [WARM, BUTTER_L],
  line: WARM,
  petal: ROSE_L,
  petal2: tone(JIUCHONG, 0.47, 0.5),
  core: BUTTER_L,
  ground: tone(QING, 0.38, 0.62),
  leaf: tone(QING, 0.6, 0.55),
  cells: [WARM, BUTTER_L, ROSE_L, WARM],
};
// 淺色預設＝調暗前後的中間；深色預設＝R6 的釉白組（底和島對調）走同一條規則
export const LIGHT = blendPal(HIGH, LOW, DULL);
export const DARK = mapPal({ ...PAL.cream, cells: undefined }, glaze);
DARK.cells = [DARK.island[0], DARK.island[1], DARK.petal, DARK.island[0]];
// 標誌的模子：玫瑰角花、冰裂島（三色）、有葉
export const spec = (pal) => ({
  pal,
  corner: 'rose',
  fill: '裂',
  leaves: true,
});
