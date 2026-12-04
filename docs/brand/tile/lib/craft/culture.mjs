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
    fill(rect(-26, -1.6, 26, 1.8), redD, { w: W_FINE }) +
    [-20, -10, 0, 10, 20]
      .map((x) => fill(circle(0.9, x, 0.1), gold, { nl: true }))
      .join('');

  // ── 主屋頂：一面寬大的屋面，簷口先垂再往上一翹 ──
  const roofD =
    'M-14 -9.6L14 -9.6C21 -8.4 27 -5.8 33 -2.4C31.6 -1 30 0.4 26.4 0C24 -0.6 22 -1.5 19 -1.6L-19 -1.6C-22 -1.5 -24 -0.6 -26.4 0C-30 0.4 -31.6 -1 -33 -2.4C-27 -5.8 -21 -8.4 -14 -9.6Z';
  const ribs = [-11.4, -7.6, -3.8, 0, 3.8, 7.6, 11.4]
    .map((t, i) => {
      const b = t * 2.3;
      const wt = 1.9;
      const wb = 4.2;
      const c = i % 2 ? teal(0.46, 1.8) : teal(0.62, 1.8);
      return fill(
        `M${f1(t - wt)} -9.6C${f1((t + b) / 2 - 2.6)} -7 ${f1(b - wb)} -4.4 ${f1(b - wb)} -1.6L${f1(b + wb)} -1.6C${f1(b + wb)} -4.4 ${f1((t + b) / 2 + 2.6)} -7 ${f1(t + wt)} -9.6Z`,
        c,
        { w: W_FINE },
      );
    })
    .join('');
  const roof =
    fill(roofD, url('cul-roof'), { w: 0 }) + ribs + line(roofD, W_EDGE);

  // ── 屋脊：長長一條，兩端一路上揚捲成燕尾，翹到屋脊之上 ──
  const ridgeD =
    'M-35.5 -25C-36.5 -17 -30 -10.5 -15 -9.8L15 -9.8C30 -10.5 36.5 -17 35.5 -25C33 -22 30.4 -19 22 -16.4C14 -14.8 -14 -14.8 -22 -16.4C-30.4 -19 -33 -22 -35.5 -25Z';
  const ridge = fill(ridgeD, url('cul-ridge'), { w: W_EDGE });
  const tails = [-1, 1]
    .map((k) =>
      G(
        `scale(${k} 1)`,
        fill(circle(1.7, 34.2, -23.4), gold, { w: W_FINE }) +
          fill(
            'M30.6 -19.6C32.4 -21.8 31.6 -24 29.6 -25C29.6 -23 29.2 -21.4 27.6 -19Z',
            gold,
            { w: W_FINE },
          ),
      ),
    )
    .join('');
  const ridgeTop =
    fill(
      'M-4.4 -14.6C-4.4 -17.4 -1.6 -17.6 0 -19.2C1.6 -17.6 4.4 -17.4 4.4 -14.6Z',
      tone(JIUCHONG, 0.6, 1.5),
      { w: W_FINE },
    ) + fill(circle(2.1, 0, -20.4), gold, { w: W_FINE });

  const body =
    base +
    wall +
    sidePanel(-13) +
    sidePanel(13) +
    door +
    [-17.5, -8.5, 8.5, 17.5].map(pillar).join('') +
    lantern(-13) +
    lantern(13) +
    eave +
    roof +
    ridge +
    tails +
    ridgeTop;
  return (
    g +
    G('translate(2.5 -4)', sprig(1)) +
    G('translate(-2.5 -4)', sprig(-1)) +
    G('translate(0 -5)', body)
  );
}

export default { name: '廟', draw };
