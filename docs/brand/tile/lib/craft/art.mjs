// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 藝術：調色盤（金黃木板、拇指孔、八塊凸起的亮釉顏料），後面三枝竹桿筆，左側一枝梅。照 Gemini 參考圖的畫法。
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

// 不規則顏料塊
function blob(cx, cy, r, seed = 0, n = 7, wob = 0.2) {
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
    ['a', QING, 0.56, 2],
    ['b', LANQUE, 0.46, 2],
    ['c', JIUCHONG, 0.54, 2],
    ['d', BUTTER, 0.9, 2],
    ['e', XIANGSI, 0.54, 2],
    ['f', KULIAN, 0.46, 2],
  ];
  const g = defs(
    lgrad(
      'art-wood',
      [-26, -20, 26, 22],
      [
        [0, tone(ZHUAN, 0.68, 2)],
        [0.45, tone(ZHUAN, 0.58, 2)],
        [1, tone(ZHUAN, 0.4, 2)],
      ],
    ),
    lgrad(
      'art-bam',
      [0, -2.2, 0, 2.2],
      [
        [0, tone(BUTTER, 0.78, 1.4)],
        [0.35, tone(BUTTER, 0.9, 0.9)],
        [1, tone(ZHUAN, 0.52, 1.4)],
      ],
    ),
    lgrad(
      'art-node',
      [0, -2.2, 0, 2.2],
      [
        [0, tone(ZHUAN, 0.58, 1.5)],
        [1, tone(ZHUAN, 0.4, 1.3)],
      ],
    ),
    lgrad(
      'art-fer',
      [0, -2.2, 0, 2.2],
      [
        [0, CREAM],
        [0.5, tone(BUTTER, 0.9, 0.6)],
        [1, tone(ZHUAN, 0.6, 1)],
      ],
    ),
    lgrad(
      'art-bri',
      [0, -2.6, 0, 2.6],
      [
        [0, tone(ZHUAN, 0.34, 1)],
        [0.4, tone(ZHUAN, 0.22, 0.7)],
        [1, tone(ZHUAN, 0.14, 0.5)],
      ],
    ),
    rgrad(
      'art-pl',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.74, 1.2)],
        [0.55, tone(JIUCHONG, 0.88, 0.7)],
        [1, CREAM],
      ],
    ),
    rgrad(
      'art-hole',
      [0, 0, 4],
      [
        [0, tone(JIUCHONG, 0.3, 1.6)],
        [1, tone(JIUCHONG, 0.42, 1.8)],
      ],
    ),
    ...dabs.map(([id, fam, L, cm]) =>
      rgrad(
        'art-d' + id,
        [-0.8, -1, 5, -1.4, -1.6],
        [
          [0, tone(fam, Math.min(0.92, L + 0.2), cm * 0.6)],
          [0.55, tone(fam, L, cm)],
          [1, tone(fam, L - 0.14, cm)],
        ],
      ),
    ),
  );

  // 筆：局部座標沿 +x，筆尾 0，筆尖 L
  const brush = (x, y, ang, L, o = {}) => {
    const hEnd = L * 0.7,
      fEnd = hEnd + 6;
    const tipless = o.tipless;
    const nodes = [0.22, 0.5, 0.78]
      .map((p) =>
        fill(
          `M${f1(hEnd * p - 1.3)} -2.3H${f1(hEnd * p + 1.3)}V2.3H${f1(hEnd * p - 1.3)}Z`,
          url('art-node'),
          { w: W_FINE },
        ),
      )
      .join('');
    const handle =
      fill(
        `M1.5 -2C-0.2 -2 -0.8 2 1.5 2L${f1(hEnd)} 2.4V-2.4Z`,
        url('art-bam'),
        { w: W_EDGE },
      ) + nodes;
    if (tipless) return G(`translate(${x} ${y}) rotate(${ang})`, handle);
    const ferrule = fill(
      `M${f1(hEnd)} -2.4H${f1(fEnd)}V2.4H${f1(hEnd)}Z`,
      url('art-fer'),
      { w: W_FINE },
    );
    const tip = L;
    const bristle = fill(
      `M${f1(fEnd)} -2.4C${f1(fEnd + 5)} -4.2 ${f1(tip - 4)} -3 ${f1(tip)} 0C${f1(tip - 4)} 3 ${f1(fEnd + 5)} 4.2 ${f1(fEnd)} 2.4Z`,
      url('art-bri'),
      { w: W_EDGE },
    );
    const sheen = fill(
      `M${f1(fEnd + 3)} -2.4C${f1(fEnd + 7)} -3.2 ${f1(tip - 8)} -2.4 ${f1(tip - 5)} -1.4C${f1(tip - 9)} -1.6 ${f1(fEnd + 7)} -1.6 ${f1(fEnd + 3)} -1.5Z`,
      tone(ZHUAN, 0.6, 0.8),
      { nl: true },
    );
    return G(
      `translate(${x} ${y}) rotate(${ang})`,
      handle + ferrule + bristle + sheen,
    );
  };

  // 調色盤本體：外輪廓一圈，木色靠釉色漸層
  const pd =
    'M-30 -4C-32 -18 -18 -25 -1 -24C16 -23 31 -19 33 -5C35 8 24 11 16 7C10 4 5 9 8 16C11 24 -4 29 -16 23C-28 18 -28 7 -30 -4Z';
  const hole = ellipseD(4.6, 3.4, -15, 9.5);
  const board =
    fill(pd, url('art-wood'), { w: W_EDGE }) +
    fill(
      'M-27 9C-25 19 -13 26 -3 25.6C5 25 11 21 9 15C8 21 0 22.4 -8 20.6C-18 18 -25 14 -27 9Z',
      tone(ZHUAN, 0.4, 1.8),
      { nl: true },
    ) +
    fill(
      'M-27 -6C-25 -17 -14 -22 -3 -21.4C-14 -20.4 -22 -14 -27 -6Z',
      tone(BUTTER, 0.92, 1),
      { nl: true },
    ) +
    fill(hole, tone(ZHUAN, 0.2, 1), { w: W_EDGE }) +
    fill(ellipseD(1.8, 1, -16.6, 7.8), tone(ZHUAN, 0.4, 1.2), {
      nl: true,
    });

  const dab = (id, x, y, r, seed) =>
    fill(blob(x, y, r, seed), url('art-d' + id), { w: W_FINE }) +
    fill(ellipseD(r * 0.34, r * 0.2, x - r * 0.28, y - r * 0.42), CREAM, {
      nl: true,
    }) +
    fill(circle(r * 0.11, x + r * 0.28, y - r * 0.5), CREAM, { nl: true });
  const paints =
    dab('a', -23, -12.5, 5.2, 1) +
    dab('b', -11, -17, 4.8, 2) +
    dab('c', 2, -17.5, 4.6, 3) +
    dab('d', 14, -15.5, 5, 4) +
    dab('e', 25, -9, 4.8, 5) +
    dab('f', 27, 1, 3.8, 6) +
    dab('a', 4, 9.5, 4, 7) +
    dab('c', -3.5, 17, 4.6, 8);

  const palette = G('translate(1 4) rotate(-16) scale(0.93)', board + paints);

  // 梅枝：深褐實心枝（有輪廓），小五瓣梅
  const twig = (p0, c, p1, w0, w1) =>
    fill(
      ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)),
      tone(ZHUAN, 0.3, 0.9),
      { w: W_FINE },
    );
  const bloom = (x, y, r, rot) =>
    G(
      `translate(${x} ${y})`,
      plum(r, url('art-pl'), tone(BUTTER, 0.86, 1.2), tone(ZHUAN, 0.4, 1), rot),
    );
  const lf = (x, y, a, L) =>
    leafAt(x, y, a, L, 2.8, tone(QING, 0.68, 1.4), tone(QING, 0.42, 1.5), {
      bend: 1,
    });
  const sprig =
    twig([-17, 2], [-30, -3], [-43, -12], 1.2, 0.5) +
    twig([-30, -3], [-34, -8], [-35, -17], 0.9, 0.4) +
    lf(-27, -2, -150, 9) +
    lf(-24, 0, 35, 8) +
    bloom(-36, -19, 6.4, 0) +
    bloom(-45, -11, 5.2, 20) +
    bloom(-26, -10, 4.4, 40);

  // 下方一小枝葉（調色盤下面伸出來）
  const lowerSprig =
    twig([-4, 20], [-8, 30], [-12, 35], 0.8, 0.4) +
    lf(-8, 28, 150, 8) +
    lf(-7, 27, 40, 8);

  const bA = brush(22, 34, -119.6, 85);
  const bB = brush(12, 37, -104.6, 80);
  const bC = brush(24, -37, 118.2, 80);
  return (
    g + G('translate(2.6 0.8)', bC + bA + bB + lowerSprig + palette + sprig)
  );
}
export default { name: '調色盤', draw };
