// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 文化：臺灣廟宇正面（一面寬大青綠屋頂，屋脊一路上揚成兩端捲起的燕尾，朱柱、深紅牆、金褐門、一對紅燈籠，兩側各一枝梅）。照 Gemini 參考圖的構圖與畫法。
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

const rect = (x0, y0, x1, y1) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;

function draw() {
  const red = tone(ZHUAN, 0.42, 2.0);
  const redD = tone(QING, 0.3, 1.4);
  const gold = tone(BUTTER, 0.9, 1.5);
  const goldD = tone(BUTTER, 0.8, 1.6);
  const teal = (l, c = 1.5) => tone(QING, l, c);

  const g = defs(
    lgrad(
      'cul-roof',
      [0, -10, 0, -1],
      [
        [0, teal(0.4, 1.6)],
        [1, teal(0.62, 1.4)],
      ],
    ),
    lgrad(
      'cul-ridge',
      [0, -24, 0, -10],
      [
        [0, teal(0.62, 1.6)],
        [1, teal(0.38, 1.6)],
      ],
    ),
    lgrad(
      'cul-door',
      [-7, 0, 7, 0],
      [
        [0, tone(BUTTER, 0.76, 2.0)],
        [0.5, tone(BUTTER, 0.86, 2.0)],
        [1, tone(BUTTER, 0.76, 2.0)],
      ],
    ),
    lgrad(
      'cul-side',
      [0, 2, 0, 20],
      [
        [0, teal(0.34, 1.3)],
        [1, teal(0.5, 1.2)],
      ],
    ),
    rgrad(
      'cul-lan',
      [0, 0, 5.2, -1.5, -1.6],
      [
        [0, tone(ZHUAN, 0.52, 2.0)],
        [1, tone(ZHUAN, 0.4, 2.0)],
      ],
    ),
    rgrad(
      'cul-plum',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.74, 0.9)],
        [0.55, tone(JIUCHONG, 0.9, 0.6)],
        [1, CREAM],
      ],
    ),
  );

  // ── 後面：兩側各一枝梅（深褐枝幹看得見，三四朵梅） ──
  const twig = (p0, c, p1, w0, w1) =>
    fill(
      ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)),
      tone(ZHUAN, 0.22, 0.8),
      { w: W_FINE },
    );
  const heart = tone(JIUCHONG, 0.55, 0.9);
  const dot = tone(BUTTER, 0.9, 0.9);
  const blossom = (x, y, s, rot) =>
    G(
      `translate(${x} ${y}) scale(${s})`,
      plum(6, url('cul-plum'), heart, dot, rot),
    );
  const sprig = (k) =>
    G(
      `scale(${k} 1)`,
      twig([26.5, 27], [37, 22], [35, 4], 2.4, 0.8) +
        twig([35.6, 15], [40, 12], [39.6, 7.4], 1.2, 0.5) +
        twig([34.2, 21], [30.4, 18.6], [29.6, 15.4], 1.1, 0.5) +
        blossom(35.4, 3, 0.72, 40) +
        blossom(40, 8, 0.66, 12) +
        blossom(29.4, 14, 0.72, 28) +
        blossom(38.4, 20.6, 0.7, 5),
    );

  // ── 臺基 ──
  const base =
    fill(rect(-25, 22.5, 25, 26.6), teal(0.5, 1.4), { w: W_FINE }) +
    fill(rect(-22.6, 20.4, 22.6, 22.5), teal(0.62, 1.2), { w: W_FINE });

  // ── 立面：深紅牆、青綠側板、金褐門、朱柱、紅燈籠 ──
  const wall = fill(rect(-22, 1.5, 22, 20.4), redD, { w: W_FINE });
  const sidePanel = (x) =>
    fill(rect(x - 3.9, 3.8, x + 3.9, 19), url('cul-side'), { w: W_FINE });
  const door =
    fill(rect(-8, 3, 8, 20.4), url('cul-door'), { w: W_FINE }) +
    fill(rect(-5, 6, 5, 20.4), tone(ZHUAN, 0.2, 1.4), { w: W_FINE }) +
    fill(rect(-8, 3, 8, 6), tone(BUTTER, 0.66, 1.7), { w: W_FINE }) +
    fill(circle(1.0, 0, 4.5), gold, { nl: true });
  const pillar = (x) =>
    fill(rect(x - 1.8, 1.5, x + 1.8, 20.4), red, { w: W_FINE }) +
    fill(rect(x - 2.5, 19, x + 2.5, 20.4), teal(0.44, 1.3), { w: W_FINE });
  const lantern = (x) =>
    line(`M${x} 1.5L${x} 4`, 0.5) +
    fill(ellipseD(3.5, 4.2, x, 8.2), url('cul-lan'), { w: W_FINE }) +
    fill(ellipseD(1.0, 2.8, x - 1, 7.9), tone(ZHUAN, 0.64, 1.8), { nl: true }) +
    fill(rect(x - 1.5, 11.5, x + 1.5, 12.7), goldD, { w: W_FINE }) +
    fill(
      `M${x - 1} 12.7L${x - 0.6} 15.6L${x} 12.7L${x + 0.6} 15.6L${x + 1} 12.7Z`,
      gold,
      { nl: true },
    );

  // ── 屋簷下紅色橫枋 ──
  const eave =
    fill(rect(-26, -0.4, 26, 3), redD, { w: W_FINE }) +
    [-20, -10, 0, 10, 20]
      .map((x) => fill(circle(0.9, x, 1.3), gold, { nl: true }))
      .join('');

  // ── 屋頂：一整面深而微凹的屋面，屋脊就是屋面的上緣，兩端分岔上翹成燕尾 ──
  const yTop = (x) => -13.2 - 0.0077 * x * x;
  const yEave = (x) => 1.8 - 0.0037 * x * x;
  const roofD =
    'M26.5 -18.6C28.5 -13 31 -7 33.4 -3.4C32 -1.4 30 0 26 0.2C20 0.2 14 1.8 0 1.8C-14 1.8 -20 0.2 -26 0.2C-30 0 -32 -1.4 -33.4 -3.4C-31 -7 -28.5 -13 -26.5 -18.6C-20 -14.8 -10 -13.2 0 -13.2C10 -13.2 20 -14.8 26.5 -18.6Z';
  const bands = [-13.5, -9, -4.5, 0, 4.5, 9]
    .map((a, i) => {
      const b = a + 4.5;
      const a2 = a * 2.1;
      const b2 = b * 2.1;
      const c = i % 2 ? teal(0.46, 1.8) : teal(0.64, 1.8);
      return fill(
        `M${f1(a)} ${f1(yTop(a) + 1)}L${f1(b)} ${f1(yTop(b) + 1)}Q${f1((b + b2) / 2 - 0.8)} -6 ${f1(b2)} ${f1(yEave(b2))}L${f1(a2)} ${f1(yEave(a2))}Q${f1((a + a2) / 2 + 0.8)} -6 ${f1(a)} ${f1(yTop(a) + 1)}Z`,
        c,
        { w: W_FINE },
      );
    })
    .join('');
  const roof =
    fill(roofD, url('cul-roof'), { w: 0 }) + bands + line(roofD, W_EDGE);

  // 屋脊帶（貼在屋面上緣）＋燕尾：每端分成兩叉
  const segs = [
    [
      [10, -17.2],
      [19, -18.2],
      [25, -20.5],
    ],
    [
      [28.5, -22],
      [31.5, -23],
      [33.8, -25.4],
    ],
    [
      [33, -24.2],
      [32.2, -23.4],
      [32.4, -22.4],
    ],
    [
      [31, -23.2],
      [29.8, -23.8],
      [28.6, -23.6],
    ],
    [
      [29.4, -21.4],
      [28, -19],
      [25, -17.4],
    ],
    [
      [19, -14.6],
      [10, -13.2],
      [0, -13.2],
    ],
  ];
  const starts = [[0, -17.2]];
  segs.forEach((sg) => starts.push(sg[2]));
  const P = (p) => `${f1(p[0])} ${f1(p[1])}`;
  let rd =
    `M0 -17.2` +
    segs.map(([c1, c2, e]) => `C${P(c1)} ${P(c2)} ${P(e)}`).join('');
  for (let i = segs.length - 1; i >= 0; i--) {
    const [c1, c2] = segs[i];
    const m = (p) => [-p[0], p[1]];
    rd += `C${P(m(c2))} ${P(m(c1))} ${P(m(starts[i]))}`;
  }
  rd += 'Z';
  const ridge = fill(rd, url('cul-ridge'), { w: W_EDGE });
  const curls = [-1, 1]
    .map((k) =>
      G(
        `scale(${k} 1)`,
        fill(circle(1.4, 33.6, -25.2), gold, { w: W_FINE }) +
          fill(circle(1.0, 28.6, -23.4), gold, { w: W_FINE }),
      ),
    )
    .join('');
  const ridgeTop =
    fill(
      'M-3.4 -16.6C-3.4 -19 -1.4 -19 0 -20.4C1.4 -19 3.4 -19 3.4 -16.6Z',
      tone(JIUCHONG, 0.6, 1.5),
      { w: W_FINE },
    ) + fill(circle(2.0, 0, -21.4), gold, { w: W_FINE });

  const body =
    G(
      'translate(0 1.5) scale(1 0.8) translate(0 -1.5)',
      base +
        wall +
        sidePanel(-13) +
        sidePanel(13) +
        door +
        [-17.5, -8.5, 8.5, 17.5].map(pillar).join(''),
    ) +
    G('translate(0 -1.3)', lantern(-13) + lantern(13)) +
    eave +
    roof +
    ridge +
    curls +
    ridgeTop;
  return (
    g +
    G('translate(2.5 -5)', sprig(1)) +
    G('translate(-2.5 -5)', sprig(-1)) +
    G('translate(0 -1.5)', body)
  );
}

export default { name: '廟', draw };
