// 文化：廟（燕尾脊、兩層屋頂、朱漆柱、紅燈籠，兩側一枝梅）。照實物花磚的畫法：形體疊、色塊為主、凸線只描大輪廓。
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
  W_EDGE,
} from '../ornament.mjs';

const { tone, QING, LANQUE, JIUCHONG, XIANGSI, ZHUAN, BUTTER, CREAM } = K;

const rect = (x0, y0, x1, y1) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;

function draw() {
  const wallC = tone(ZHUAN, 0.4, 1.0);
  const pillarC = tone(ZHUAN, 0.6, 1.7);
  const doorC = tone(ZHUAN, 0.3, 1.2);
  const gold = tone(BUTTER, 0.9, 1.3);
  const goldD = tone(BUTTER, 0.78, 1.5);

  const g = defs(
    lgrad(
      'cul-roofL',
      [0, -15, 0, -5],
      [
        [0, tone(QING, 0.38, 0.95)],
        [0.55, tone(QING, 0.56, 0.9)],
        [1, tone(QING, 0.74, 0.7)],
      ],
    ),
    lgrad(
      'cul-roofU',
      [0, -31, 0, -24],
      [
        [0, tone(QING, 0.38, 0.95)],
        [0.55, tone(QING, 0.56, 0.9)],
        [1, tone(QING, 0.74, 0.7)],
      ],
    ),
    lgrad(
      'cul-wall',
      [0, -4, 0, 22],
      [
        [0, tone(ZHUAN, 0.5, 2.0)],
        [1, tone(ZHUAN, 0.58, 2.0)],
      ],
    ),
    lgrad(
      'cul-step',
      [0, 22, 0, 28],
      [
        [0, tone(BUTTER, 0.9, 0.5)],
        [1, tone(BUTTER, 0.76, 0.8)],
      ],
    ),
    rgrad(
      'cul-lan',
      [-1, -1.5, 6, -1.4, -2.2],
      [
        [0, tone(ZHUAN, 0.7, 1.9)],
        [1, tone(ZHUAN, 0.52, 1.8)],
      ],
    ),
    rgrad(
      'cul-pearl',
      [0, 0, 4, -1, -1.2],
      [
        [0, CREAM],
        [1, goldD],
      ],
    ),
    rgrad(
      'cul-plum',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.74, 0.7)],
        [0.55, tone(JIUCHONG, 0.88, 0.4)],
        [1, CREAM],
      ],
    ),
  );

  // ── 後面：兩側各一枝梅 ──
  const twig = (p0, c, p1, w0, w1) =>
    fill(
      ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)),
      tone(ZHUAN, 0.3, 0.7),
      { w: W_FINE },
    );
  const heart = tone(JIUCHONG, 0.55, 0.8),
    dot = tone(BUTTER, 0.9, 0.8);
  const sprig = (s) =>
    G(
      `scale(${s} 1)`,
      twig([29, 22], [39, 14], [33, -3], 1.2, 0.4) +
        twig([35.5, 13], [38.5, 9], [37.6, 4], 0.6, 0.3) +
        G(
          'translate(35.6 7) scale(1.0)',
          plum(6, url('cul-plum'), heart, dot, 12),
        ) +
        G(
          'translate(31.4 -2.6) scale(0.82)',
          plum(6, url('cul-plum'), heart, dot, 40),
        ) +
        G(
          'translate(36.4 18) scale(0.8)',
          plum(6, url('cul-plum'), heart, dot, 28),
        ) +
        fill(circle(1.5, 37.4, 3.2), tone(JIUCHONG, 0.66, 0.7), { w: W_FINE }),
    );

  // ── 臺基 ──
  const base =
    fill(rect(-36, 24.4, 36, 28), url('cul-step'), { w: 0.8 }) +
    fill(rect(-32, 21.5, 32, 24.4), tone(BUTTER, 0.88, 0.55), { w: 0.8 }) +
    // 石階上的雕花塊
    [-26, -13, 0, 13, 26]
      .map((x) =>
        fill(rect(x - 3.4, 25.3, x + 3.4, 27.2), tone(BUTTER, 0.72, 0.9), {
          nl: true,
        }),
      )
      .join('');

  // ── 牆、柱、門 ──
  const wall = fill(rect(-28, -5, 28, 22), url('cul-wall'), { w: 0.8 });
  const panels = [-18.5, 18.5]
    .map(
      (x) =>
        fill(rect(x - 4.6, 3.5, x + 4.6, 18.5), tone(ZHUAN, 0.36, 1.3), {
          nl: true,
        }) +
        fill(
          `M${x} 6.5L${x + 2.6} 11L${x} 15.5L${x - 2.6} 11Z`,
          tone(ZHUAN, 0.62, 1.6),
          { nl: true },
        ) +
        fill(circle(0.9, x, 11), gold, { nl: true }),
    )
    .join('');
  const pillar = (x) =>
    fill(rect(x - 1.9, -5, x + 1.9, 22), pillarC, { w: W_FINE }) +
    fill(rect(x - 0.4, -4, x + 1.1, 21), tone(ZHUAN, 0.66, 1.3), { nl: true }) +
    fill(rect(x - 2.5, 20.3, x + 2.5, 22), tone(BUTTER, 0.7, 0.9), {
      nl: true,
    });
  const door =
    fill(rect(-7.6, 2.5, 7.6, 21.5), tone(BUTTER, 0.8, 1), { w: W_FINE }) +
    fill(rect(-6.6, 3.5, -0.3, 21.5), doorC, { nl: true }) +
    fill(rect(0.3, 3.5, 6.6, 21.5), doorC, { nl: true }) +
    [-1, 1]
      .map(
        (k) =>
          [0, 1, 2]
            .map((r) =>
              [0, 1, 2]
                .map((c) =>
                  fill(circle(0.55, k * (1.9 + c * 1.9), 6.6 + r * 4.6), gold, {
                    nl: true,
                  }),
                )
                .join(''),
            )
            .join('') + fill(circle(0.75, k * 1.2, 14), gold, { nl: true }),
      )
      .join('');
  // 額枋（彩繪橫樑）
  const beam =
    fill(rect(-29, -5.2, 29, -1), tone(LANQUE, 0.5, 1.1), { w: W_FINE }) +
    Array.from({ length: 13 }, (_, i) =>
      fill(
        rect(-26.4 + i * 4.4, -4.1, -24.4 + i * 4.4, -2.1),
        tone(BUTTER, 0.88, 0.9),
        { nl: true },
      ),
    ).join('');

  // ── 燈籠（吊在下層屋簷下） ──
  const lantern = (x) =>
    line(`M${x} -5L${x} -3`, 0.4) +
    fill(rect(x - 1.5, -3.6, x + 1.5, -2.4), goldD, { nl: true }) +
    fill(ellipseD(3.9, 4.6, x, 1.4), url('cul-lan'), { w: W_FINE }) +
    fill(ellipseD(1.5, 4.1, x, 1.4), tone(ZHUAN, 0.64, 1.3), { nl: true }) +
    fill(rect(x - 1.7, 5.4, x + 1.7, 6.5), goldD, { nl: true }) +
    fill(
      `M${x - 1.2} 6.5L${x - 0.8} 10.2L${x - 0.3} 6.5L${x + 0.3} 6.5L${x + 0.8} 10.2L${x + 1.2} 6.5Z`,
      gold,
      { nl: true },
    );

  // ── 下層屋頂：兩端上翹成燕尾 ──
  const roofLD =
    'M-40.5 -25C-37.5 -18.5 -33 -14.6 -26 -13.8L26 -13.8C33 -14.6 37.5 -18.5 40.5 -25C40 -22 39.4 -20.8 40 -19.2C42 -18.4 41.6 -13.4 39 -9C37.6 -6.3 36 -5.4 33.6 -5.4L-33.6 -5.4C-36 -5.4 -37.6 -6.3 -39 -9C-41.6 -13.4 -42 -18.4 -40 -19.2C-39.4 -20.8 -40 -22 -40.5 -25Z';
  const tileRib = (y0, y1, x0, x1, n, c) =>
    Array.from({ length: n }, (_, i) => {
      const w = (x1 - x0) / n;
      return i % 2
        ? ''
        : fill(rect(x0 + i * w, y0, x0 + (i + 1) * w, y1), c, { nl: true });
    }).join('');
  const roofL =
    fill(roofLD, url('cul-roofL'), { w: W_EDGE }) +
    tileRib(-12.6, -8, -33, 33, 44, tone(QING, 0.44, 1.0)) +
    // 瓦當：簷口一排圓頭
    Array.from({ length: 21 }, (_, i) =>
      fill(circle(1.15, -32 + i * 3.2, -6.7), CREAM, { nl: true }),
    ).join('') +
    fill(rect(-33.6, -5.6, 33.6, -4.2), tone(QING, 0.82, 0.5), { nl: true }) +
    // 脊：金黃一條，上面剪黏
    fill('M-27 -17.4C-12 -18.2 12 -18.2 27 -17.4L27 -13.6L-27 -13.6Z', goldD, {
      w: W_FINE,
    }) +
    fill(rect(-27, -15.8, 27, -14.6), tone(BUTTER, 0.95, 0.9), { nl: true });
  const tips = [-1, 1]
    .map((k) =>
      G(
        `scale(${k} 1)`,
        fill(
          'M40.4 -24.6C39.4 -21.8 39.2 -20.4 39.8 -19.2C40.4 -21.4 41 -22.8 40.4 -24.6Z',
          gold,
          { nl: true },
        ) + fill(circle(1.2, 38.2, -20.5), gold, { nl: true }),
      ),
    )
    .join('');
  const ridgeDeco = [-21, -11, 11, 21]
    .map((x) =>
      G(
        `translate(${x} -19.4)`,
        leafAt(0, 0.6, -150, 3.4, 1.0, tone(QING, 0.7, 0.8), tone(QING, 0.48), {
          w: 0,
        }) +
          leafAt(
            0,
            0.6,
            -30,
            3.4,
            1.0,
            tone(QING, 0.7, 0.8),
            tone(QING, 0.48),
            { w: 0 },
          ) +
          fill(circle(2.0), tone(LANQUE, 0.72, 1.0), { w: W_FINE }) +
          fill(circle(0.8), gold, { nl: true }),
      ),
    )
    .join('');

  // ── 上層：山牆、圓窗、屋頂、寶珠 ──
  const upperWall =
    fill(rect(-16, -27, 16, -13), url('cul-wall'), { w: 0.8 }) +
    fill(rect(-16, -27, -13.6, -13), pillarC, { nl: true }) +
    fill(rect(13.6, -27, 16, -13), pillarC, { nl: true }) +
    fill(circle(5.4, 0, -19.5), goldD, { w: W_FINE }) +
    fill(circle(4.1, 0, -19.5), tone(LANQUE, 0.5, 1.1), { nl: true }) +
    Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4 + 0.39;
      return fill(
        circle(0.55, 2.7 * Math.cos(a), -19.5 + 2.7 * Math.sin(a)),
        gold,
        { nl: true },
      );
    }).join('') +
    fill(circle(1.1, 0, -19.5), gold, { nl: true });
  const roofUD =
    'M-26.2 -40C-23 -34 -18.5 -30.4 -12 -29.8L12 -29.8C18.5 -30.4 23 -34 26.2 -40C25.7 -37.6 25.2 -36.4 25.8 -35C27.4 -34 27 -30 25 -26.8C24 -25.2 22.6 -24.4 20.6 -24.4L-20.6 -24.4C-22.6 -24.4 -24 -25.2 -25 -26.8C-27 -30 -27.4 -34 -25.8 -35C-25.2 -36.4 -25.7 -37.6 -26.2 -40Z';
  const roofU =
    fill(roofUD, url('cul-roofU'), { w: W_EDGE }) +
    tileRib(-28.6, -26.4, -21, 21, 32, tone(QING, 0.44, 1.0)) +
    Array.from({ length: 13 }, (_, i) =>
      fill(circle(1.05, -19.2 + i * 3.2, -25.2), CREAM, { nl: true }),
    ).join('') +
    fill('M-13 -33.4C-6 -34.2 6 -34.2 13 -33.4L13 -29.8L-13 -29.8Z', goldD, {
      w: W_FINE,
    }) +
    fill(rect(-13, -32, 13, -30.9), tone(BUTTER, 0.95, 0.9), { nl: true });
  const crest =
    fill(
      'M-6 -33.4C-6 -36 -3 -36.4 0 -37.4C3 -36.4 6 -36 6 -33.4Z',
      tone(LANQUE, 0.55, 1.1),
      { w: W_FINE },
    ) + fill(circle(3.1, 0, -36.4), url('cul-pearl'), { w: W_FINE });
  const upperTips = [-1, 1]
    .map((k) =>
      G(
        `scale(${k} 1)`,
        fill(
          'M26 -39.8C25 -37.4 24.8 -36.2 25.4 -35C26 -37 26.6 -38.2 26 -39.8Z',
          gold,
          { nl: true },
        ),
      ),
    )
    .join('');

  const body =
    base +
    wall +
    panels +
    [-24, -9, 9, 24].map(pillar).join('') +
    door +
    upperWall +
    roofU +
    upperTips +
    crest +
    beam +
    lantern(-15.5) +
    lantern(15.5) +
    roofL +
    tips +
    ridgeDeco;
  return (
    g +
    G('translate(-5.5 2)', sprig(1)) +
    G('translate(5.5 2)', sprig(-1)) +
    G('translate(0 1) scale(0.78)', body)
  );
}

export default { name: '廟', draw };
