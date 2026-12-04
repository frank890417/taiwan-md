// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 自然＝台灣百合：正面白花六尖瓣帶紫紅紋、綠喉黃橙蕊，兩枝帶紫的花苞，下方長葉交叉；照 Gemini 參考的構圖與畫法。
import {
  K,
  G,
  fill,
  line,
  lgrad,
  rgrad,
  url,
  defs,
  circle,
  ellipseD,
  leafAt,
  plum,
  bow,
  along,
  ring2,
  half,
  f1,
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;
import { tepal } from '../ornament.mjs';

// 三次貝茲取樣出一片葉／花苞的上緣、下緣、中線（寬度 wf(t)）
function cub([a, b, c, d], wf, n = 40) {
  const up = [],
    lo = [],
    mid = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      u = 1 - t;
    const x =
      u ** 3 * a[0] +
      3 * u * u * t * b[0] +
      3 * u * t * t * c[0] +
      t ** 3 * d[0];
    const y =
      u ** 3 * a[1] +
      3 * u * u * t * b[1] +
      3 * u * t * t * c[1] +
      t ** 3 * d[1];
    const dx =
      3 * u * u * (b[0] - a[0]) +
      6 * u * t * (c[0] - b[0]) +
      3 * t * t * (d[0] - c[0]);
    const dy =
      3 * u * u * (b[1] - a[1]) +
      6 * u * t * (c[1] - b[1]) +
      3 * t * t * (d[1] - c[1]);
    const L = Math.hypot(dx, dy) || 1;
    const w = wf(t);
    mid.push([x, y]);
    up.push([x - (dy / L) * w, y + (dx / L) * w]);
    lo.push([x + (dy / L) * w, y - (dx / L) * w]);
  }
  return { up, lo, mid };
}

function draw() {
  const FY = -6; // 花心高度
  const petG = rgrad(
    'nat-pet',
    [0, 0, 25],
    [
      [0, tone(XIANGSI, 0.84, 1.2)],
      [0.13, tone(BUTTER, 0.94, 0.7)],
      [0.3, tone(JIUCHONG, 0.9, 0.5)],
      [0.55, CREAM],
      [0.8, CREAM],
      [1, tone(JIUCHONG, 0.84, 0.4)],
    ],
  );
  const petB = rgrad(
    'nat-petb',
    [0, 0, 25],
    [
      [0, tone(XIANGSI, 0.8, 1.2)],
      [0.14, tone(BUTTER, 0.9, 0.7)],
      [0.34, tone(JIUCHONG, 0.84, 0.8)],
      [0.7, tone(BUTTER, 0.92, 0.4)],
      [1, tone(JIUCHONG, 0.78, 0.45)],
    ],
  );
  const leafL = tone(XIANGSI, 0.68, 2.8);
  const leafD = tone(XIANGSI, 0.5, 1.8);
  const leafD2 = tone(XIANGSI, 0.42, 1.6);
  const stemC = tone(XIANGSI, 0.72, 1.8);
  const streak = tone(JIUCHONG, 0.52, 1.4);
  const budP = tone(JIUCHONG, 0.5, 1.2);
  const budG = tone(XIANGSI, 0.74, 2.6);

  const band = (pts, c, w = W_FINE) => fill(ring2(cub(pts, () => 0)), c, { w });
  const stem = (pts, wf) => fill(ring2(cub(pts, wf)), stemC, { w: W_FINE });

  // S 形長葉：上半淺下半深，中脈一道，葉尖尖、葉基細
  const sleaf = (pts, W, light, dark) => {
    const { up, lo, mid } = cub(
      pts,
      (t) => W * Math.sin(Math.PI * Math.pow(t, 0.75)) * (1 - 0.15 * t) + 0.25,
    );
    const P = (a) => a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');
    const outline = 'M' + P([...up, ...lo.slice().reverse().slice(1)]) + 'Z';
    const halfUp = 'M' + P([...up, ...mid.slice().reverse().slice(1)]) + 'Z';
    return (
      fill(outline, dark, { w: W_EDGE }) +
      fill(halfUp, light, { nl: true }) +
      line('M' + P(mid.slice(2, -4)), W_FINE)
    );
  };

  // 花苞：細基、膨大、尖頂的彎喇叭；半邊綠半邊紫，下面一根短莖
  const bud = (pts) => {
    const { up, lo, mid } = cub(
      pts,
      (t) => 4.4 * Math.sin(Math.PI * Math.pow(t, 1.5)) + 0.7 * (1 - t) + 0.3,
    );
    const P = (a) => a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');
    const outline = 'M' + P([...up, ...lo.slice().reverse().slice(1)]) + 'Z';
    const flush = 'M' + P([...up.slice(8), ...mid.slice(8).reverse()]) + 'Z';
    const hi = cub(pts, (t) => 0.5 * Math.sin(Math.PI * t)).mid.slice(14, 28);
    return (
      fill(outline, budG, { w: W_EDGE }) +
      fill(flush, budP, { nl: true }) +
      fill(
        ring2({
          up: hi.map(([x, y]) => [x + 0.8, y - 0.9]),
          lo: hi.map(([x, y]) => [x + 1.5, y - 1.5]),
        }),
        tone(BUTTER, 0.9, 0.6),
        { nl: true },
      )
    );
  };

  // 花被片：寬瓣，腹圓、尖端微微外翻；中央一塊短紫紋
  const petalD = (L, hw, k) =>
    `M-1.2 -2C-2 ${f1(-L * 0.15)} ${f1(-hw * 1.25)} ${f1(-L * 0.28)} ${f1(-hw)} ${f1(-L * 0.58)}C${f1(-hw * 0.8)} ${f1(-L * 0.82)} ${f1(-hw * 0.2 + k * 0.3)} ${f1(-L * 0.93)} ${f1(k)} ${f1(-L)}C${f1(hw * 0.3 + k * 0.6)} ${f1(-L * 0.93)} ${f1(hw * 0.85)} ${f1(-L * 0.8)} ${f1(hw)} ${f1(-L * 0.56)}C${f1(hw * 1.25)} ${f1(-L * 0.27)} 2 ${f1(-L * 0.15)} 1.2 -2Z`;
  const streakD = (L) =>
    `M0 ${f1(-L * 0.3)}C-1.1 ${f1(-L * 0.42)} -1.1 ${f1(-L * 0.6)} 0 ${f1(-L * 0.74)}C1.1 ${f1(-L * 0.6)} 1.1 ${f1(-L * 0.42)} 0 ${f1(-L * 0.3)}Z`;
  const petal = (a, L, hw, paint, k) =>
    G(
      `rotate(${a})`,
      fill(petalD(L, hw, k), paint, { w: W_EDGE }) +
        fill(streakD(L), streak, { nl: true }),
    );
  const flower = G(
    `translate(0 ${FY})`,
    [
      [2, 1.8],
      [122, -2],
      [244, 2],
    ]
      .map(([a, k]) => petal(a, 26, 7.4, url('nat-petb'), k))
      .join('') +
      [
        [62, -2],
        [182, 2],
        [302, -1.8],
      ]
        .map(([a, k]) => petal(a, 27.5, 8, url('nat-pet'), k))
        .join('') +
      // 綠喉
      [30, 90, 150, 210, 270, 330]
        .map((a) =>
          G(
            `rotate(${a})`,
            tepal(8, 2.8, tone(XIANGSI, 0.82, 1.5), { w: W_FINE }),
          ),
        )
        .join('') +
      fill(circle(2.8), tone(XIANGSI, 0.74, 1.5), { w: W_FINE }) +
      // 雄蕊：六條花絲從喉部扇出，末端橘色花藥
      [-78, -46, -14, 18, 50, 82]
        .map((a, i) => {
          const r = (a * Math.PI) / 180;
          const R = 12.5 + (i % 2) * 2.5;
          const x = R * Math.cos(r),
            y = R * Math.sin(r) - 2;
          return (
            fill(
              ring2(
                cub(
                  [
                    [0, 0],
                    [x * 0.3, y * 0.3],
                    [x * 0.7, y * 0.75],
                    [x, y],
                  ],
                  () => 0.45,
                ),
              ),
              tone(BUTTER, 0.88, 1.3),
              { w: W_FINE },
            ) +
            G(
              `translate(${f1(x)} ${f1(y)}) rotate(${a + 90 + 8})`,
              fill(ellipseD(1.4, 3.2, 0, -1), tone(ZHUAN, 0.7, 1.9), {
                w: W_FINE,
              }),
            )
          );
        })
        .join(''),
  );

  return (
    defs(petG, petB) +
    '<g transform="translate(0 1.4)">' +
    // 花後面：上方兩片葉
    sleaf(
      [
        [-2, -8],
        [-10, -16],
        [-5, -30],
        [-16, -42],
      ],
      3.4,
      leafL,
      leafD,
    ) +
    sleaf(
      [
        [2, -8],
        [11, -18],
        [6, -30],
        [16, -40],
      ],
      3.2,
      leafL,
      leafD,
    ) +
    // 花苞：花莖長出短梗，往上外斜約 50 度
    stem(
      [
        [1, 12],
        [8, 8],
        [16, 2],
        [22, -3],
      ],
      () => 0.7,
    ) +
    stem(
      [
        [-1, 12],
        [-8, 8],
        [-16, 2],
        [-22, -3],
      ],
      () => 0.7,
    ) +
    bud([
      [22, -3],
      [28, -9],
      [31, -15],
      [37, -24],
    ]) +
    bud([
      [-22, -3],
      [-28, -9],
      [-31, -15],
      [-37, -24],
    ]) +
    // 莖在葉子底下，兩片長葉在花下交叉，後面兩片較深的短葉
    stem(
      [
        [1, 37],
        [3, 26],
        [-2, 14],
        [0, -2],
      ],
      () => 1.0,
    ) +
    sleaf(
      [
        [0, 34],
        [-8, 28],
        [-4, 18],
        [-13, 8],
      ],
      3.0,
      leafD,
      leafD2,
    ) +
    sleaf(
      [
        [2, 34],
        [10, 28],
        [6, 18],
        [14, 8],
      ],
      3.0,
      leafD,
      leafD2,
    ) +
    sleaf(
      [
        [-4, 37],
        [-1, 30],
        [16, 28],
        [31, 8],
      ],
      4.2,
      leafL,
      leafD,
    ) +
    sleaf(
      [
        [5, 37],
        [2, 30],
        [-15, 28],
        [-31, 8],
      ],
      4.2,
      leafL,
      leafD,
    ) +
    flower +
    '</g>'
  );
}
export default { name: '台灣百合', draw };
