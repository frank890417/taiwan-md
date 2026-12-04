// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第三輪：政治＝票匭，畫成金褐漆盒（斜三七視角、前側面嵌板、小雕腳），蓋上投票口插一張空白選票，粉絲帶打蝴蝶結，後面一枝深色梅；照 Gemini 參考圖的構圖。實物花磚沒有這個題材，所以題材沿用第一輪的票匭，可以換。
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

const poly = (a) =>
  'M' + a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + 'Z';
// 三次貝茲取樣出一條帶子（絲帶）
function strip(P, width, n = 44) {
  const up = [],
    lo = [],
    mid = [];
  const pt = (t) => {
    const u = 1 - t;
    return [0, 1].map(
      (k) =>
        u * u * u * P[0][k] +
        3 * u * u * t * P[1][k] +
        3 * u * t * t * P[2][k] +
        t * t * t * P[3][k],
    );
  };
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = pt(Math.max(0, t - 0.01)),
      b = pt(Math.min(1, t + 0.01));
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L,
      ny = dx / L,
      w = width(t),
      m = pt(t);
    mid.push(m);
    up.push([m[0] + nx * w, m[1] + ny * w]);
    lo.push([m[0] - nx * w, m[1] - ny * w]);
  }
  return { up, lo, mid };
}

function draw() {
  const wood = tone(ZHUAN, 0.2, 1.0);
  const plumD = tone(JIUCHONG, 0.26, 1.1);
  const goldL = tone(BUTTER, 0.72, 2.2),
    goldM = tone(ZHUAN, 0.6, 2.2),
    goldD = tone(ZHUAN, 0.4, 2.4);
  const pinkL = tone(JIUCHONG, 0.84, 0.55),
    pinkM = tone(JIUCHONG, 0.72, 0.8),
    coral = tone(ZHUAN, 0.7, 1.4);

  const g = defs(
    lgrad(
      'pol-ff',
      [-19, 0, 5, 0],
      [
        [0, goldD],
        [0.18, goldM],
        [0.55, goldL],
        [1, goldM],
      ],
    ),
    lgrad(
      'pol-sf',
      [5, 0, 19, 0],
      [
        [0, tone(ZHUAN, 0.58, 2.1)],
        [0.6, tone(ZHUAN, 0.48, 2)],
        [1, tone(ZHUAN, 0.38, 1.2)],
      ],
    ),
    lgrad(
      'pol-tf',
      [-19, 4, 19, -10],
      [
        [0, goldM],
        [0.5, goldL],
        [1, goldM],
      ],
    ),
    lgrad(
      'pol-pf',
      [-14, 0, 2, 0],
      [
        [0, goldM],
        [0.5, goldL],
        [1, goldM],
      ],
    ),
    lgrad(
      'pol-ps',
      [6, 0, 17, 0],
      [
        [0, goldM],
        [0.5, tone(ZHUAN, 0.6, 2.2)],
        [1, goldD],
      ],
    ),
    lgrad(
      'pol-paper',
      [-6, -14, 6, -4],
      [
        [0, tone(BUTTER, 0.95, 0.3)],
        [0.5, CREAM],
        [1, tone(BUTTER, 0.9, 0.7)],
      ],
    ),
    lgrad(
      'pol-twig',
      [0, -2, 0, 2],
      [
        [0, tone(ZHUAN, 0.34, 1.1)],
        [1, wood],
      ],
    ),
    rgrad(
      'pol-white',
      [0, 0, 6],
      [
        [0, tone(BUTTER, 0.9, 0.5)],
        [0.5, CREAM],
        [1, tone(JIUCHONG, 0.9, 0.55)],
      ],
    ),
    rgrad(
      'pol-pink',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.9, 0.5)],
        [0.55, tone(JIUCHONG, 0.78, 0.8)],
        [1, tone(JIUCHONG, 0.66, 1.1)],
      ],
    ),
  );

  // 盒面座標：front 面 (u,v)、side 面 (u,v)、top 面 (u,v)
  const F = (u, v) => [-19 + 24 * u, -3 + 2 * u + 20 * v];
  const S = (u, v) => [5 + 14 * u, -1 - 5.5 * u + 20.5 * v];
  const T = (u, v) => [-19 + 24 * u + 14 * v, -3 + 2 * u - 5.5 * v];

  // ── 後面：梅枝 ──
  const twig = (p0, c, p1, w0, w1) =>
    fill(ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)), url('pol-twig'), {
      w: W_FINE,
    });
  const bud = (x, y) =>
    fill(circle(1.5, x, y), tone(JIUCHONG, 0.7, 1.1), { w: W_FINE });
  const trunkB = strip(
    [
      [-42, 18],
      [-31, 13],
      [-23, 0],
      [-16, -17],
    ],
    (t) => 3.2 - 1.9 * t,
  );
  const branches =
    fill(ring2(trunkB), url('pol-twig'), { w: W_FINE }) +
    fill(half(trunkB.up, trunkB.mid), tone(ZHUAN, 0.42, 1.4), { nl: true }) +
    twig([-16, -17], [-14, -25], [-17, -34], 1.3, 0.7) +
    twig([-18, -14], [-8, -22], [-1, -33], 1.5, 0.7) +
    twig([-31, 11], [-30, 3], [-36, -4], 1.5, 0.7) +
    twig([16, 12], [28, 2], [37, -12], 1.8, 0.8);
  const bl = (x, y, k, id, rot) =>
    G(
      `translate(${x} ${y}) scale(${k})`,
      plum(6, url(id), tone(JIUCHONG, 0.5, 1.1), tone(BUTTER, 0.9, 0.9), rot),
    );
  const blossoms =
    bud(-17, -34.5) +
    bud(-1, -33.5) +
    bud(-36, -5) +
    bud(37, -12.5) +
    bl(-9, -22, 0.85, 'pol-white', 10) +
    bl(-14, -31, 0.6, 'pol-pink', 30) +
    bl(-2.5, -28, 0.7, 'pol-pink', 50) +
    bl(-28, 2, 0.75, 'pol-white', 20) +
    bl(-31, 11, 0.7, 'pol-pink', 40) +
    bl(31, -3, 0.7, 'pol-white', 15);

  // ── 盒身 ──
  // 雕腳與底座
  const foot = (x, y, dx) =>
    fill(
      poly([
        [x, y],
        [x + 7 * dx, y],
        [x + 7 * dx, y + 2.2],
        [x + 5.2 * dx, y + 2.6],
        [x + 4 * dx, y + 4.6],
        [x + 1.4 * dx, y + 4.6],
        [x + 0.6 * dx, y + 2.6],
        [x - 0.8 * dx, y + 2.2],
      ]),
      goldD,
    );
  const feet = foot(-19.5, 16.6, 1) + foot(-1.8, 18.8, 1) + foot(13, 14.2, 1);

  const sideFace = fill(
    poly([S(0, 0), S(1, 0), S(1, 1), S(0, 1)]),
    url('pol-sf'),
  );
  const frontFace = fill(
    poly([F(0, 0), F(1, 0), F(1, 1), F(0, 1)]),
    url('pol-ff'),
  );

  // 前面板：蓋沿、橫飾帶（深梅紅底、中間一朵花）、大嵌板（深梅紅框、金底、渦紋色塊）
  const fLid = fill(poly([F(0, 0), F(1, 0), F(1, 0.13), F(0, 0.13)]), goldL, {
    w: W_FINE,
  });
  const dab = (P, u, v, sx, sy, a, b) => {
    const [x, y] = P(u, v);
    return (
      fill(ellipseD(sx, sy, x, y), a, { nl: true }) +
      fill(ellipseD(sx * 0.55, sy * 0.5, x - sx * 0.2, y - sy * 0.25), b, {
        nl: true,
      })
    );
  };
  // 前面：深梅紅飾帶（一朵小梅）＋大嵌板（深梅紅框、金底、中央雕花圓牌、四角渦紋）
  const fFrieze =
    fill(
      poly([F(0.04, 0.07), F(0.96, 0.07), F(0.96, 0.31), F(0.04, 0.31)]),
      plumD,
      { w: W_FINE },
    ) +
    dab(F, 0.2, 0.19, 2.8, 1, goldM, goldL) +
    dab(F, 0.8, 0.19, 2.8, 1, goldM, goldL) +
    G(
      `translate(${f1(F(0.5, 0.19)[0])} ${f1(F(0.5, 0.19)[1])}) scale(0.42)`,
      plum(
        6,
        url('pol-pink'),
        tone(JIUCHONG, 0.5, 1.1),
        tone(BUTTER, 0.9, 0.9),
        0,
      ),
    );
  const fPanel =
    fill(
      poly([F(0.04, 0.35), F(0.96, 0.35), F(0.96, 0.96), F(0.04, 0.96)]),
      plumD,
      { w: W_FINE },
    ) +
    fill(
      poly([F(0.08, 0.41), F(0.92, 0.41), F(0.92, 0.9), F(0.08, 0.9)]),
      url('pol-pf'),
      { w: 0 },
    ) +
    dab(F, 0.5, 0.655, 6, 3.6, goldD, goldL) +
    fill(ellipseD(2.2, 1.3, F(0.5, 0.655)[0], F(0.5, 0.655)[1]), plumD, {
      nl: true,
    }) +
    dab(F, 0.2, 0.52, 2, 1, goldD, goldL) +
    dab(F, 0.8, 0.52, 2, 1, goldD, goldL) +
    dab(F, 0.2, 0.79, 2, 1, goldD, goldL) +
    dab(F, 0.8, 0.79, 2, 1, goldD, goldL);
  const sPanel =
    fill(
      poly([S(0.08, 0.1), S(0.92, 0.1), S(0.92, 0.92), S(0.08, 0.92)]),
      plumD,
      { w: W_FINE },
    ) +
    fill(
      poly([S(0.17, 0.18), S(0.83, 0.18), S(0.83, 0.84), S(0.17, 0.84)]),
      url('pol-ps'),
      { w: 0 },
    ) +
    dab(S, 0.5, 0.5, 2.6, 4.4, goldD, goldL) +
    fill(ellipseD(1, 1.8, S(0.5, 0.5)[0], S(0.5, 0.5)[1]), plumD, { nl: true });

  // 蓋面：金底、深梅紅投票口
  const lidFront = fill(
    poly([F(-0.03, -0.02), F(1.03, -0.02), F(1.03, 0.07), F(-0.03, 0.07)]),
    goldL,
    { w: W_FINE },
  );
  const lidSide = fill(
    poly([S(0, -0.02), S(1.03, -0.02), S(1.03, 0.07), S(0, 0.07)]),
    goldD,
    { w: W_FINE },
  );
  const topFace = fill(
    poly([T(-0.03, -0.02), T(1.03, -0.02), T(1.03, 1.03), T(-0.03, 1.03)]),
    url('pol-tf'),
  );
  const slot =
    fill(
      poly([T(0.2, 0.26), T(0.8, 0.26), T(0.8, 0.7), T(0.2, 0.7)]),
      tone(JIUCHONG, 0.34, 0.9),
      { w: W_FINE },
    ) +
    fill(
      poly([T(0.26, 0.4), T(0.74, 0.4), T(0.74, 0.62), T(0.26, 0.62)]),
      tone(JIUCHONG, 0.2, 0.8),
      { nl: true },
    );

  // 選票：從投票口立起來，空白
  const pa = T(0.3, 0.42),
    pb = T(0.7, 0.42);
  const tilt = [3.2, -11.5];
  const paper =
    fill(
      poly([
        pa,
        pb,
        [pb[0] + tilt[0], pb[1] + tilt[1]],
        [pa[0] + tilt[0], pa[1] + tilt[1]],
      ]),
      url('pol-paper'),
      { w: W_EDGE },
    ) +
    fill(
      poly([
        [pa[0] + tilt[0] * 0.2, pa[1] + tilt[1] * 0.2],
        [pb[0] + tilt[0] * 0.2, pb[1] + tilt[1] * 0.2],
        [pb[0] + tilt[0] * 0.38, pb[1] + tilt[1] * 0.38],
        [pa[0] + tilt[0] * 0.38, pa[1] + tilt[1] * 0.38],
      ]),
      tone(BUTTER, 0.86, 0.9),
      { nl: true },
    );
  const slotFront = fill(
    poly([T(0.2, 0.7), T(0.8, 0.7), T(0.8, 0.77), T(0.2, 0.77)]),
    goldD,
    { nl: true },
  );

  // ── 蝴蝶結與右尾 ──
  const knotP = [22, -11.5];
  const wT = (t) =>
    (t > 0.86 ? (3.4 * (1 - t)) / 0.14 : 3.2 - 0.5 * Math.sin(Math.PI * t)) *
    0.95;
  const sT = strip(
    [
      [21, -10],
      [38, 2],
      [12, 24],
      [24, 38],
    ],
    wT,
  );
  const tailR =
    fill(ring2(sT), pinkM) + fill(half(sT.up, sT.mid), pinkL, { nl: true });
  const wT2 = (t) => (t > 0.8 ? (2.6 * (1 - t)) / 0.2 : 2.6) * 0.9;
  const sT2 = strip(
    [
      [22, -10],
      [38, -4],
      [40, 12],
      [30, 26],
    ],
    wT2,
  );
  const tail2 =
    fill(ring2(sT2), coral) +
    fill(half(sT2.up, sT2.mid), tone(ZHUAN, 0.78, 1.0), { nl: true });
  const bowS = G(
    `translate(${knotP[0]} ${knotP[1]})`,
    bow(1.15, pinkL, pinkM, { tailL: 1, tailR: 1 }),
  );

  return (
    g +
    G(
      'translate(-1.6 -2.4)',
      branches +
        G(
          'translate(0 5) scale(1.15) translate(0 -5)',
          feet +
            sideFace +
            frontFace +
            fFrieze +
            fPanel +
            sPanel +
            lidSide +
            lidFront +
            topFace +
            slot +
            paper +
            slotFront,
        ) +
        tail2 +
        tailR +
        bowS +
        blossoms,
    )
  );
}
export default { name: '票匭', draw };
