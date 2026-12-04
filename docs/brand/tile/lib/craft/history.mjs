// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚：歷史＝斜放半展開的手卷（青綠山水、玉綠軸頭、粉綢繩打結垂穗），後面一枝梅；照 Gemini 參考圖的構圖與畫法重畫。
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
  f1,
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;

function draw() {
  const wood = tone(ZHUAN, 0.2, 0.6);
  const pink = tone(JIUCHONG, 0.66, 1.5),
    pinkD = tone(JIUCHONG, 0.5, 1.5),
    pinkL = tone(JIUCHONG, 0.84, 1.1);

  const cylStops = [
    [0, tone(QING, 0.5, 1.5)],
    [0.26, tone(QING, 0.84, 1.3)],
    [0.55, tone(QING, 0.68, 1.5)],
    [1, tone(QING, 0.42, 1.5)],
  ];
  const g = defs(
    lgrad('his-cylA', [-5.4, 0, 5.4, 0], cylStops),
    lgrad('his-cylB', [-3.6, 0, 3.6, 0], cylStops),
    lgrad(
      'his-mount',
      [0, -14, 0, 14],
      [
        [0, tone(QING, 0.93, 0.4)],
        [1, tone(QING, 0.8, 0.8)],
      ],
    ),
    lgrad(
      'his-sky',
      [0, -10, 0, 8],
      [
        [0, tone(LANQUE, 0.88, 0.7)],
        [1, tone(BUTTER, 0.94, 0.7)],
      ],
    ),
    lgrad(
      'his-far',
      [0, -8, 0, 8],
      [
        [0, tone(QING, 0.7, 1.4)],
        [1, tone(QING, 0.56, 1.6)],
      ],
    ),
    lgrad(
      'his-near',
      [0, -2, 0, 12],
      [
        [0, tone(QING, 0.5, 1.8)],
        [1, tone(QING, 0.4, 1.6)],
      ],
    ),
    lgrad(
      'his-water',
      [0, 3, 0, 12],
      [
        [0, tone(QING, 0.88, 0.7)],
        [1, tone(LANQUE, 0.62, 1.6)],
      ],
    ),
    rgrad(
      'his-knob',
      [-0.7, -0.8, 3, -0.8, -0.9],
      [
        [0, tone(XIANGSI, 0.97, 0.5)],
        [0.45, tone(XIANGSI, 0.88, 2)],
        [1, tone(XIANGSI, 0.68, 2)],
      ],
    ),
    rgrad(
      'his-wh',
      [0, 0, 3.6],
      [
        [0, tone(JIUCHONG, 0.78, 0.8)],
        [0.55, tone(JIUCHONG, 0.9, 0.4)],
        [1, CREAM],
      ],
    ),
    rgrad(
      'his-pk',
      [0, 0, 3.6],
      [
        [0, tone(JIUCHONG, 0.58, 1.3)],
        [0.55, tone(JIUCHONG, 0.76, 1.2)],
        [1, tone(JIUCHONG, 0.9, 0.6)],
      ],
    ),
    lgrad(
      'his-silk',
      [0, 0, 8, 0],
      [
        [0, pinkD],
        [0.4, pink],
        [1, pinkL],
      ],
    ),
  );

  // ── 梅枝與花 ──
  const twig = (p0, c, p1, w0, w1) =>
    fill(ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)), wood, {
      w: W_FINE,
    });
  const heart = tone(JIUCHONG, 0.5, 1.4),
    dot = tone(BUTTER, 0.88, 0.9);
  const blossom = (x, y, r, which, rot) =>
    G(
      `translate(${x} ${y})`,
      plum(r, url(which === 0 ? 'his-wh' : 'his-pk'), heart, dot, rot),
    );
  const bud = (x, y, r = 1.5) =>
    fill(circle(r, x, y), tone(JIUCHONG, 0.58, 1.4), { w: W_FINE });
  const leafC = [tone(QING, 0.7, 1.3), tone(QING, 0.42, 1.4)];
  const plants =
    twig([17, -9], [15, -17], [7, -21], 2.1, 1.2) +
    twig([8, -21], [-1, -17], [-14, -20], 1.6, 0.8) +
    twig([-9, -19], [-11, -22], [-15, -23], 0.9, 0.5) +
    twig([6, -20], [14, -26], [11, -31], 1.4, 0.7) +
    twig([-3, -20], [-6, -24], [-5, -28], 1.2, 0.7) +
    twig([-1, 13.5], [-10, 16], [-11, 29], 2.0, 0.8) +
    twig([14, 10], [23, 7], [31.5, -3], 1.4, 0.7) +
    leafAt(-9, 21, 150, 6, 2.2, leafC[0], leafC[1], { bend: 1 }) +
    leafAt(-9, 24, 100, 5.5, 2.1, leafC[0], leafC[1], { bend: -1 }) +
    leafAt(21, 11, 110, 6, 2.1, leafC[0], leafC[1], { bend: 1 }) +
    leafAt(27, 9, 40, 5.5, 2.1, leafC[0], leafC[1], { bend: -1 }) +
    blossom(-15, 18, 4, 0, 10) +
    blossom(-4, -27, 3.9, 0, 20) +
    blossom(4.5, -21, 3.7, 1, 50) +
    blossom(11, -27, 3.9, 0, 8) +
    blossom(13, -18.5, 3.6, 1, 30) +
    blossom(26, 5, 3.8, 0, 14) +
    bud(-15, -23) +
    bud(31, -3) +
    bud(-10.5, 28.5, 1.4);

  // ── 紙面：四角點 → 雙線性對應，山水都在四邊形裡 ──
  const A = [-14, -11],
    B = [23, -9],
    C = [5, 14],
    D = [-24, 7.5];
  const Q = (u, v) => [
    (1 - u) * (1 - v) * A[0] +
      u * (1 - v) * B[0] +
      u * v * C[0] +
      (1 - u) * v * D[0],
    (1 - u) * (1 - v) * A[1] +
      u * (1 - v) * B[1] +
      u * v * C[1] +
      (1 - u) * v * D[1],
  ];
  const poly = (uvs) =>
    'M' +
    uvs
      .map(([u, v]) => Q(u, v))
      .map(([x, y]) => `${f1(x)} ${f1(y)}`)
      .join('L') +
    'Z';
  const bump = (u, c, w) => Math.exp(-(((u - c) / w) ** 2));
  const ridge = (f, n = 24, u0 = 0, u1 = 1) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const u = u0 + ((u1 - u0) * i) / n;
      return [u, f(u)];
    });
  const mt = (f, vb, u0 = 0, u1 = 1) =>
    poly([...ridge(f, 24, u0, u1), [u1, vb], [u0, vb]]);

  const mountA = mt(
    (u) => 0.6 - 0.34 * bump(u, 0.4, 0.2) - 0.22 * bump(u, 0.78, 0.15),
    1,
  );
  const mountB = mt((u) => 0.8 - 0.5 * bump(u, 0.13, 0.2), 1, 0, 0.5);
  const water = mt((u) => 0.74 + 0.02 * Math.sin(u * 9), 1);
  const pine = (u, v, k) => {
    const [x, y] = Q(u, v);
    const t = (dx, dy) => `${f1(x + dx * k)} ${f1(y + dy * k)}`;
    return fill(
      `M${t(0, 0)}L${t(-0.4, -1.4)}L${t(-1.5, -1.4)}L${t(-0.6, -3)}L${t(-1.3, -3)}L${t(0, -5)}L${t(1.3, -3)}L${t(0.6, -3)}L${t(1.5, -1.4)}L${t(0.4, -1.4)}Z`,
      tone(QING, 0.26, 1.6),
      { w: W_FINE },
    );
  };
  const ripple = (u, v, rr) =>
    fill(ellipseD(rr, rr * 0.28, ...Q(u, v)), CREAM, { nl: true });
  const picture =
    fill(
      poly([
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]),
      url('his-sky'),
      { w: W_FINE },
    ) +
    fill(mountA, url('his-far'), { w: W_FINE }) +
    fill(mountB, url('his-near'), { w: W_FINE }) +
    fill(water, url('his-water'), { w: W_FINE }) +
    pine(0.12, 0.66, 1.9) +
    pine(0.3, 0.74, 1.5) +
    pine(0.68, 0.8, 1.2) +
    ripple(0.42, 0.88, 2.6) +
    ripple(0.7, 0.93, 2) +
    ripple(0.2, 0.93, 1.6);
  const paper =
    fill(
      poly([
        [-0.1, -0.14],
        [1.16, -0.14],
        [1.16, 1.14],
        [-0.1, 1.14],
      ]),
      url('his-mount'),
    ) + picture;

  // ── 圓柱：軸與卷起的紙 ──
  const cyl = (cx, cy, ang, len, hw, grad, kr) => {
    const h = len / 2,
      ry = hw * 0.42;
    const knob = (k) =>
      fill(circle(kr, 0, k * (h + kr * 0.8)), url('his-knob'), { w: W_FINE }) +
      fill(
        ellipseD(
          kr * 0.34,
          kr * 0.24,
          -kr * 0.32,
          k * (h + kr * 0.8) - kr * 0.36,
        ),
        tone(XIANGSI, 0.97, 0.4),
        { nl: true },
      );
    const body = `M${-hw} ${-h}V${h}A${hw} ${ry} 0 0 0 ${hw} ${h}V${-h}Z`;
    return G(
      `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(ang)})`,
      fill(body, url(grad)) +
        fill(
          `M${f1(-hw * 0.62)} ${f1(-h + 1)}V${f1(h - 1)}Q${f1(-hw * 0.5)} ${f1(h)} ${f1(-hw * 0.38)} ${f1(h - 1)}V${f1(-h + 1)}Z`,
          tone(QING, 0.93, 0.5),
          { nl: true },
        ) +
        fill(ellipseD(hw, ry, 0, -h), CREAM, { w: W_FINE }) +
        fill(ellipseD(hw * 0.55, ry * 0.5, 0, -h), tone(QING, 0.74, 1), {
          nl: true,
        }) +
        knob(1) +
        knob(-1),
    );
  };
  const leftRoll = cyl(-21.5, -2.5, 31, 25, 3.6, 'his-cylB', 2.8);

  // ── 右邊卷起的軸，綁粉綢 ──
  const rollCx = 14.5,
    rollCy = 3.5,
    hw = 5.4;
  const band = (y) =>
    fill(
      `M${-hw - 0.4} ${y}Q0 ${y + 2.8} ${hw + 0.4} ${y}V${y + 2.2}Q0 ${y + 5} ${-hw - 0.4} ${y + 2.2}Z`,
      url('his-silk'),
      { w: W_FINE },
    );
  const rightRoll = cyl(rollCx, rollCy, 40, 36, hw, 'his-cylA', 2.9);
  const bands = G(
    `translate(${rollCx} ${rollCy}) rotate(40)`,
    band(-4.5) + band(-0.4),
  );

  const cordD = fill(
    ring2(along([13, 5], [14.5, 16], [7, 24], (t) => 0.9 - 0.15 * t)),
    pinkD,
    { w: W_FINE },
  );
  const bowW = G(
    'translate(13.4 1.8) rotate(-14)',
    bow(0.7, pink, pinkD, { tailL: 9, tailR: 11 }),
  );
  // 穗
  const strand = (x0, x1, tipx, w, c) =>
    fill(
      `M${f1(x0)} 24.5C${f1(x0 - 0.4)} 28 ${f1(tipx - w)} 31 ${f1(tipx - w)} 34.2Q${f1(tipx)} 35.4 ${f1(tipx + w)} 34.2C${f1(tipx + w)} 31 ${f1(x1 + 0.4)} 28 ${f1(x1)} 24.5Z`,
      c,
      { w: W_FINE },
    );
  const tassel = G(
    'translate(2.5 0.5) rotate(14 4.5 23)',
    strand(2.6, 4.4, 1.2, 1.1, pinkD) +
      strand(4.6, 6.4, 5.8, 1.1, pinkD) +
      strand(3.4, 5.6, 3.4, 1.3, pink) +
      fill(circle(1.9, 4.5, 23.6), pinkD, { w: W_FINE }) +
      fill(ellipseD(0.6, 0.45, 3.9, 23), pinkL, { nl: true }) +
      fill(
        'M2.6 25.4Q4.5 26.4 6.4 25.4V27.4Q4.5 28.4 2.6 27.4Z',
        tone(BUTTER, 0.86, 1.1),
        { w: W_FINE },
      ),
  );

  return (
    g +
    G(
      'translate(0 0)',
      plants + paper + leftRoll + rightRoll + bands + cordD + tassel + bowW,
    )
  );
}
export default { name: '卷軸', draw };
