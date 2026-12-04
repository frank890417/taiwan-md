// 主題磚第二輪：藝術＝調色盤，後面交叉兩枝筆（竹桿、銅箍、筆鋒蘸色），上方一枝梅。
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
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;

// 不規則顏料塊：極座標加起伏，Catmull-Rom 轉貝茲
function blob(cx, cy, r, seed = 0, n = 7, wob = 0.18) {
  const P = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k =
      1 +
      wob * Math.sin(i * 2.3 + seed * 1.7) +
      wob * 0.5 * Math.cos(i * 3.1 + seed);
    P.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.86]);
  }
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n],
      p1 = P[i],
      p2 = P[(i + 1) % n],
      p3 = P[(i + 2) % n];
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + 'Z';
}

function draw() {
  const dabs = [
    ['xs', ZHUAN, 0.6, 1.5],
    ['bt', BUTTER, 0.88, 1.3],
    ['lq', LANQUE, 0.52, 1.5],
    ['qg', XIANGSI, 0.62, 1.6],
    ['jc', KULIAN, 0.5, 1.4],
    ['cr', JIUCHONG, 0.62, 1.5],
  ];
  const g = defs(
    lgrad(
      'art-wood',
      [-26, -20, 26, 22],
      [
        [0, tone(ZHUAN, 0.72, 1.1)],
        [0.45, tone(ZHUAN, 0.82, 0.8)],
        [1, tone(ZHUAN, 0.58, 1.3)],
      ],
    ),
    lgrad(
      'art-bam',
      [0, -2.6, 0, 2.6],
      [
        [0, tone(XIANGSI, 0.66, 1.1)],
        [0.35, tone(XIANGSI, 0.84, 0.7)],
        [1, tone(XIANGSI, 0.44, 1.1)],
      ],
    ),
    lgrad(
      'art-fer',
      [0, -2.4, 0, 2.4],
      [
        [0, tone(BUTTER, 0.9, 1.1)],
        [0.4, tone(BUTTER, 0.78, 1.3)],
        [1, tone(ZHUAN, 0.5, 1)],
      ],
    ),
    lgrad(
      'art-bri',
      [0, -3, 0, 3],
      [
        [0, CREAM],
        [0.55, tone(BUTTER, 0.9, 0.5)],
        [1, tone(ZHUAN, 0.58, 0.8)],
      ],
    ),
    rgrad(
      'art-pl',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.74, 0.7)],
        [0.55, tone(JIUCHONG, 0.88, 0.4)],
        [1, CREAM],
      ],
    ),
    ...dabs.map(([id, fam, L, cm]) =>
      rgrad(
        'art-d' + id,
        [-0.8, -1, 4.6, -1.4, -1.6],
        [
          [0, tone(fam, Math.min(0.92, L + 0.2), cm * 0.6)],
          [0.6, tone(fam, L, cm)],
          [1, tone(fam, L - 0.14, cm)],
        ],
      ),
    ),
  );
  const woodDark = tone(ZHUAN, 0.34, 0.9),
    woodMid = tone(ZHUAN, 0.5, 0.9);

  // 筆：局部座標沿 +x，從筆尾（0）到筆尖（L）
  const brush = (x, y, ang, L, tipFam, tipL, o = {}) => {
    const hEnd = L * 0.64,
      fEnd = hEnd + 6,
      tip = L;
    const nodes = [hEnd * 0.28, hEnd * 0.56, hEnd * 0.84]
      .map((p) =>
        fill(
          `M${f1(p - 0.7)} -2.45H${f1(p + 0.7)}V2.45H${f1(p - 0.7)}Z`,
          tone(XIANGSI, 0.36, 1),
          { w: W_FINE },
        ),
      )
      .join('');
    const handle =
      fill(
        `M2 -1.9C0.2 -1.9 -0.6 1.9 2 1.9L${f1(hEnd)} 2.5V-2.5Z`,
        url('art-bam'),
        { w: 0.8 },
      ) + nodes;
    const ferrule =
      fill(`M${f1(hEnd)} -2.5H${f1(fEnd)}V2.5H${f1(hEnd)}Z`, url('art-fer'), {
        w: W_FINE,
      }) +
      fill(
        `M${f1(hEnd + 1.5)} -2.5H${f1(hEnd + 2.2)}V2.5H${f1(hEnd + 1.5)}Z`,
        tone(ZHUAN, 0.5, 0.5),
        { nl: true },
      ) +
      fill(
        `M${f1(hEnd + 4)} -2.5H${f1(hEnd + 4.6)}V2.5H${f1(hEnd + 4)}Z`,
        tone(ZHUAN, 0.5, 0.5),
        { nl: true },
      );
    const bw = fEnd;
    const bristle = fill(
      `M${f1(bw)} -2.5C${f1(bw + 7)} -4.4 ${f1(tip - 5)} -3 ${f1(tip)} 0C${f1(tip - 5)} 3 ${f1(bw + 7)} 4.4 ${f1(bw)} 2.5Z`,
      url('art-bri'),
      { w: 0.8 },
    );
    const loaded =
      fill(
        `M${f1(tip - 9)} -3.6C${f1(tip - 7)} -3.4 ${f1(tip - 5)} -3 ${f1(tip)} 0C${f1(tip - 5)} 3 ${f1(tip - 7)} 3.4 ${f1(tip - 9)} 3.7C${f1(tip - 7.4)} 1 ${f1(tip - 7.6)} -1.4 ${f1(tip - 9)} -3.6Z`,
        tone(tipFam, tipL, 1.5),
        { nl: true },
      ) +
      fill(
        `M${f1(tip - 8)} -2.2C${f1(tip - 6.6)} -2.4 ${f1(tip - 5.6)} -1.8 ${f1(tip - 5)} -1.2C${f1(tip - 6.4)} -1.5 ${f1(tip - 7.2)} -1.4 ${f1(tip - 8)} -2.2Z`,
        tone(tipFam, Math.min(0.9, tipL + 0.2), 0.7),
        { nl: true },
      );
    return G(
      `translate(${x} ${y}) rotate(${ang}) scale(1 1.38)`,
      handle + ferrule + bristle + loaded,
    );
  };

  // 調色盤本體
  const pd =
    'M-27 -3C-29 -16 -16 -23 -1 -22C14 -21 28 -18 30 -5C32 7 22 9 15 6C9 4 5 8 8 14C11 22 -3 26 -14 21C-25 16 -25 6 -27 -3Z';
  const hole = ellipseD(3.4, 2.5, -14, 8.5);
  const board =
    fill(pd, woodDark, { w: 0 }) +
    G('translate(0.9 1.7)', fill(pd, woodDark, { w: 0 })) +
    fill(pd, url('art-wood'), { w: 0.9 }) +
    // 木紋
    [
      'M-21 -8C-12 -15 4 -14 14 -12C22 -11 25 -9 27 -6',
      'M-22 2C-18 -3 -10 -5 -4 -4',
      'M20 -1C22 2 20 4 16 3',
      'M-6 17C0 19 6 15 8 10',
    ]
      .map((d, i) => line(d, 0.35))
      .join('') +
    fill(
      'M-25 8C-23 17 -12 23 -3 23C4 23 9 20 8 14C7 19 0 20 -8 18C-18 15 -23 12 -25 8Z',
      tone(ZHUAN, 0.46, 1.2),
      { nl: true },
    ) +
    // 受光的邊
    fill(
      'M-24 -6C-22 -16 -12 -20 -2 -19.4C-12 -18.6 -20 -13 -24 -6Z',
      tone(BUTTER, 0.92, 0.8),
      { nl: true },
    ) +
    // 拇指孔
    fill(hole, tone(ZHUAN, 0.28, 0.8), { w: 0.7 }) +
    fill(ellipseD(2.2, 1.4, -14.4, 8.9), tone(ZHUAN, 0.18, 0.6), { nl: true });

  // 顏料塊
  const dab = (id, x, y, r, seed) =>
    fill(blob(x + 0.5, y + 0.9, r, seed), tone(ZHUAN, 0.34, 0.9), {
      nl: true,
    }) +
    fill(blob(x, y, r, seed), url('art-d' + id), { w: W_FINE }) +
    fill(ellipseD(r * 0.32, r * 0.2, x - r * 0.3, y - r * 0.42), CREAM, {
      nl: true,
    }) +
    fill(circle(r * 0.1, x + r * 0.2, y - r * 0.55), CREAM, { nl: true });
  const smear = (d, c) => fill(d, c, { nl: true });
  const paints =
    smear(
      'M-18 -2C-13 -5 -8 -3 -4 0C-9 1 -14 1 -18 -2Z',
      tone(ZHUAN, 0.6, 1.4),
    ) +
    smear('M-8 2C-3 0 2 3 4 6C0 6 -5 5 -8 2Z', tone(BUTTER, 0.88, 1.2)) +
    smear('M3 -2C8 -4 14 -2 17 1C13 2 8 2 3 -2Z', tone(LANQUE, 0.6, 0.9)) +
    smear('M9 0C13 -1 18 2 20 4C16 4 12 3 9 0Z', tone(QING, 0.7, 0.9)) +
    dab('xs', -19, -12, 4.3, 1) +
    dab('bt', -9, -15, 4.1, 2) +
    dab('lq', 1.5, -15.5, 4.2, 3) +
    dab('qg', 12, -14, 4.2, 4) +
    dab('jc', 22, -9.5, 4, 5) +
    dab('cr', 24, 0.5, 3.4, 6);

  const palette = G('translate(0 3) rotate(-14) scale(0.96)', board + paints);

  // 一枝梅（palette 上緣後面）
  const twig = (p0, c, p1, w0, w1) =>
    fill(
      ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)),
      tone(ZHUAN, 0.32, 0.7),
      { w: W_FINE },
    );
  const sprig =
    twig([-4, -14], [-9, -24], [-12, -31], 0.9, 0.4) +
    leafAt(
      -6,
      -18,
      -125,
      10,
      2.6,
      tone(QING, 0.66, 0.7),
      tone(QING, 0.44, 0.9),
      { bend: 1, w: 0.4 },
    ) +
    leafAt(
      -6,
      -18,
      -40,
      10,
      2.6,
      tone(QING, 0.66, 0.7),
      tone(QING, 0.44, 0.9),
      { bend: -1, w: 0.4 },
    ) +
    G(
      'translate(-12 -31) scale(1.1)',
      plum(
        6,
        url('art-pl'),
        tone(JIUCHONG, 0.55, 0.8),
        tone(BUTTER, 0.9, 0.8),
        10,
      ),
    );

  const b1 = brush(37, -20, 137, 84, ZHUAN, 0.58);
  const b2 = brush(-36, -23, 41, 78, LANQUE, 0.52);
  return g + b2 + b1 + sprig + palette;
}
export default { name: '調色盤', draw };
