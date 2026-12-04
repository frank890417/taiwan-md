// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第二輪：照日治時期台灣市場花磚的畫法重畫（2026-12-04，先做三片）。
//   美食：鳳梨、桃、香蕉（實物磚有這一款，台灣市場特有的果物組合，見 references/tw/chiayi-fruit-pineapple.webp）
//   自然：台灣百合（正面看是六瓣星形，兩個花苞、細長葉）
//   音樂：月琴，綁緞帶，後面一枝梅
// 筆劃都從 lib/ornament.mjs 來。座標以磚心為原點、磚邊長 100。
// 可用的範圍是一個「十字」：四角 [25,50]² 是角花、四邊中點外側 12 是邊花，其餘都能畫。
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
  tepal,
  plum,
  ellipseLattice,
  bow,
  along,
  ring2,
  half,
  f1,
  W_FINE,
} from './ornament.mjs';

const { tone, QING, XIANGSI, JIUCHONG, ZHUAN, BUTTER, CREAM } = K;

// ── 美食：鳳梨、桃、香蕉 ─────────────────────────────
function food() {
  const leafL = tone(QING, 0.64, 0.8),
    leafD = tone(QING, 0.42, 0.9);
  // 桃：胭脂從果尖暈開，底部轉淡綠；一道果溝
  const peachD =
    'M0 -16C9 -15.5 16 -7 15.2 2.5C14.4 11.5 7.5 16 0 16C-7.5 16 -14.4 11.5 -15.2 2.5C-16 -7 -9 -15.5 0 -16Z';
  const peach = G(
    'translate(11 -9.5) rotate(26) scale(1.16)',
    defs(
      rgrad(
        'food-peach',
        [-2, -9, 24, -4, -12],
        [
          [0, tone(JIUCHONG, 0.62, 0.9)],
          [0.38, tone(JIUCHONG, 0.76, 0.62)],
          [0.72, tone(BUTTER, 0.92, 0.5)],
          [1, tone(XIANGSI, 0.8, 0.6)],
        ],
      ),
    ) +
      fill(peachD, url('food-peach')) +
      line('M0.4 -15C3.4 -6 3 5 -1 15.2', 0.6) +
      leafAt(0.5, -15.5, -150, 12, 3.4, leafL, leafD, { bend: -1.5 }) +
      leafAt(0.5, -15.5, -38, 10, 3, leafL, leafD, { bend: 1.2 }),
  );

  // 鳳梨：深色的身體上凸起的菱格，每格一筆亮釉；頂上一叢冠葉，每片都有凸線
  // （12/04 17:1x 他說美食的邊「蠻糟的」：烘出來冠葉沒有凸線、鳳梨只剩一顆顆圓點，菱格線不見了）
  const rx = 11.6,
    ry = 16.8;
  const lat = ellipseLattice(rx, ry, 4.6, 38, 0.97);
  // 後排三片先畫、前排兩片壓在上面，葉子少一點，凸線才不會糊成一團
  const crown = [
    [-34, 12, tone(QING, 0.5, 0.9), leafD],
    [34, 11.5, tone(QING, 0.5, 0.9), leafD],
    [0, 16, leafL, leafD],
    [-15, 14, tone(QING, 0.72, 0.7), tone(QING, 0.5, 0.9)],
    [15, 13.5, tone(QING, 0.72, 0.7), tone(QING, 0.5, 0.9)],
  ]
    .map(([a, L, light, dark]) =>
      leafAt(0, -14.5, -90 + a, L, 2.6, light, dark, {
        bend: a < 0 ? -1.6 : a > 0 ? 1.6 : 0.6,
        pow: 0.5,
        rib: false,
      }),
    )
    .join('');
  const pineapple = G(
    'translate(-11.5 -1) rotate(-16)',
    defs(
      rgrad(
        'food-pine',
        [-3, -4, 19],
        [
          [0, tone(ZHUAN, 0.5, 0.95)],
          [0.65, tone(ZHUAN, 0.38, 0.9)],
          [1, tone(ZHUAN, 0.28, 0.8)],
        ],
      ),
    ) +
      crown +
      fill(ellipseD(rx, ry), url('food-pine')) +
      lat.cells
        .map(([x, y]) => {
          const k = 1 - ((x * x) / (rx * rx) + (y * y) / (ry * ry)) * 0.9; // 越外圈越暗
          return (
            `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-8)})">` +
            fill(
              ellipseD(1.5, 1.1, 0, 0.3),
              tone(ZHUAN, 0.5 + 0.14 * k, 0.95),
              {
                nl: true,
              },
            ) +
            fill(ellipseD(0.9, 0.36, -0.2, -0.45), tone(BUTTER, 0.9, 0.7), {
              nl: true,
            }) +
            '</g>'
          );
        })
        .join('') +
      line(lat.lines, W_FINE),
  );

  // 香蕉：沿曲線長的帶子，一半金黃、一半深一階的黃，兩頭帶綠，果柄一點深褐。
  // 第一版用淡綠（怕跟黃底混），結果讀成豌豆莢；黃香蕉靠高彩度和奶油色凸線跟底分開；黃色壓到明度 0.62 會變橄欖綠，暗面只壓到 0.76。
  const banana = (p0, c, p1, th, id) => {
    const b = along(
      p0,
      c,
      p1,
      (t) => th * Math.pow(Math.sin(Math.PI * t), 0.55) + 0.4,
    );
    return (
      defs(
        lgrad(
          id,
          [p0[0], 0, p1[0], 0],
          [
            [0, tone(XIANGSI, 0.66, 0.8)],
            [0.22, tone(BUTTER, 0.9, 1.6)],
            [0.78, tone(BUTTER, 0.9, 1.6)],
            [1, tone(XIANGSI, 0.68, 0.8)],
          ],
        ),
      ) +
      fill(ring2(b), tone(BUTTER, 0.76, 1.7)) +
      fill(half(b.lo, b.mid), url(id), { nl: true }) +
      line(
        'M' +
          b.mid
            .slice(4, -4)
            .map(([x, y]) => `${f1(x)} ${f1(y)}`)
            .join('L'),
        0.45,
      ) +
      fill(circle(1.5, p1[0], p1[1]), tone(ZHUAN, 0.34, 0.8), { w: W_FINE })
    );
  };

  return (
    leafAt(-2, 6, -172, 36, 7, leafL, leafD, {
      bend: -3.5,
      serr: 0.1,
      veins: 4,
    }) +
    leafAt(2, 4, -10, 36, 7, leafL, leafD, { bend: 3.5, serr: 0.1, veins: 4 }) +
    peach +
    pineapple +
    banana([-35, 6], [-2, 30], [33, -1], 4.6, 'food-ban1') +
    banana([-31, 14], [2, 38], [31, 9], 4.2, 'food-ban2')
  );
}

// ── 自然：台灣百合 ─────────────────────────────
function nature() {
  const tepG = rgrad(
    'nat-tep',
    [0, 0, 28],
    [
      [0, tone(XIANGSI, 0.78, 0.8)],
      [0.26, tone(BUTTER, 0.94, 0.45)],
      [0.5, CREAM],
      [1, CREAM],
    ],
  );
  const budG = lgrad(
    'nat-bud',
    [0, 0, 0, -22],
    [
      [0, tone(XIANGSI, 0.72, 0.8)],
      [0.5, CREAM],
      [1, CREAM],
    ],
  );
  const stripe = tone(JIUCHONG, 0.58, 0.6);
  const leafL = tone(XIANGSI, 0.8, 0.7),
    leafD = tone(XIANGSI, 0.62, 0.85);
  const stem = tone(XIANGSI, 0.7, 0.8);
  // 花苞：細長水滴，背上一道紫紅（台灣百合的花被外側有紫紅條紋）
  const bud = (x, y, ang) =>
    G(
      `translate(${x} ${y}) rotate(${ang})`,
      fill('M0 0C-5.2 -6 -5.4 -16 0 -23C5.4 -16 5.2 -6 0 0Z', url('nat-bud')) +
        fill('M0 -3C-1.3 -8.5 -1.3 -15 0 -20C1.3 -15 1.3 -8.5 0 -3Z', stripe, {
          nl: true,
        }),
    );
  // 細莖：帶子，不描線
  const stalk = (p0, c, p1, w) => {
    const b = along(p0, c, p1, () => w);
    return fill(ring2(b), stem, { nl: true });
  };
  const flower = G(
    'translate(0 -6.5)',
    // 內三片在後
    [-30, 90, 210]
      .map((a) =>
        G(`rotate(${a + 90})`, tepal(26, 6.4, url('nat-tep'), { bend: -0.8 })),
      )
      .join('') +
      [-90, 30, 150]
        .map((a) =>
          G(
            `rotate(${a + 90})`,
            tepal(28, 7.2, url('nat-tep'), { bend: 0.9, stripe }),
          ),
        )
        .join('') +
      fill(circle(5), tone(XIANGSI, 0.72, 0.8), { w: 0 }) +
      // 雄蕊：細帶加花藥，都是色塊
      [-60, 0, 60, 120, 180, 240]
        .map((a) => {
          const r = (a * Math.PI) / 180;
          const x = 10.5 * Math.cos(r),
            y = 10.5 * Math.sin(r);
          return (
            `<path class="f occ" fill="${tone(XIANGSI, 0.86, 0.5)}" style="--o:${tone(XIANGSI, 0.86, 0.5)}" d="M${f1(-0.45 * Math.sin(r))} ${f1(0.45 * Math.cos(r))}L${f1(x - 0.3 * Math.sin(r))} ${f1(y + 0.3 * Math.cos(r))}L${f1(x + 0.3 * Math.sin(r))} ${f1(y - 0.3 * Math.cos(r))}L${f1(0.45 * Math.sin(r))} ${f1(-0.45 * Math.cos(r))}Z"/>` +
            `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a + 90})">${fill(ellipseD(1.8, 0.95), tone(ZHUAN, 0.46, 0.9), { nl: true })}</g>`
          );
        })
        .join('') +
      fill(circle(1.9), tone(XIANGSI, 0.88, 0.6), { nl: true }),
  );
  return (
    defs(tepG, budG) +
    leafAt(-2, 3, -140, 36, 4.4, leafL, leafD, { bend: -3.2, pow: 0.55 }) +
    leafAt(2, 3, -40, 36, 4.4, leafL, leafD, { bend: 3.2, pow: 0.55 }) +
    stalk([0, 30], [-0.5, 18], [0, 4], 1.1) +
    stalk([-0.2, 22], [-10, 18], [-19, 10], 0.8) +
    stalk([0.2, 19], [10, 15], [19, 7], 0.8) +
    // 底下這對葉子原本長 36、在 y=31，整片重心往下偏 6；縮短往上收（measure-balance.mjs）
    leafAt(0, 26, -166, 30, 4.2, leafL, leafD, { bend: -4.5, pow: 0.55 }) +
    leafAt(0, 26, -14, 30, 4.2, leafL, leafD, { bend: 4.5, pow: 0.55 }) +
    bud(-19, 10, -56) +
    bud(19, 7, 54) +
    flower
  );
}

// ── 音樂：月琴、緞帶、一枝梅 ─────────────────────────────
function music() {
  // 12/04 16:4x 哲宇：「音樂的好像畫的歪歪的（偏一邊）」。量出來母題重心在磚心左邊 7.3（圓身在左下、梅枝也在左），
  // 改成圓身靠磚心、琴頸立直一點，右下從琴身後面再伸一小枝梅，把重量拉回中間（重心量法見 DRAWING.md）。
  const body = [4, 9],
    AN = 14;
  const sin = Math.sin((AN * Math.PI) / 180),
    cos = Math.cos((AN * Math.PI) / 180);
  const at = (d) => [body[0] + d * sin, body[1] - d * cos];
  const faceG = rgrad(
    'mus-face',
    [body[0] - 4, body[1] - 5, 19],
    [
      [0, tone(BUTTER, 0.95, 0.5)],
      [0.65, tone(ZHUAN, 0.82, 0.45)],
      [1, tone(ZHUAN, 0.68, 0.6)],
    ],
  );
  const rimG = lgrad(
    'mus-rim',
    [body[0] - 19, body[1] - 19, body[0] + 19, body[1] + 19],
    [
      [0, tone(ZHUAN, 0.52, 0.9)],
      [1, tone(ZHUAN, 0.32, 0.8)],
    ],
  );
  const plumG = rgrad(
    'mus-plum',
    [0, 0, 6],
    [
      [0, tone(JIUCHONG, 0.74, 0.7)],
      [0.55, tone(JIUCHONG, 0.88, 0.4)],
      [1, CREAM],
    ],
  );
  const neckC = tone(ZHUAN, 0.36, 0.8);
  const heart = tone(JIUCHONG, 0.55, 0.8),
    dot = tone(BUTTER, 0.9, 0.8);
  // 梅枝在最後面
  const twig = (p0, c, p1, w0, w1) => {
    const b = along(p0, c, p1, (t) => w0 + (w1 - w0) * t);
    return fill(ring2(b), tone(ZHUAN, 0.32, 0.7), { w: W_FINE });
  };
  const sprig =
    twig([16, 20], [27, 17], [36, 8], 1.0, 0.45) +
    twig([28, 16], [30.5, 20], [31.5, 24], 0.7, 0.35) +
    G(
      'translate(35 7.5) scale(1.15)',
      plum(6, url('mus-plum'), heart, dot, 22),
    ) +
    fill(circle(1.7, 31.8, 25), tone(JIUCHONG, 0.66, 0.7), { w: W_FINE });
  const spray =
    twig([-35, 2], [-24, -10], [-10, -32], 1.3, 0.5) +
    twig([-25, -10], [-31, -16], [-32, -24], 0.8, 0.35) +
    G(
      'translate(-21.5 -16) scale(1.45)',
      plum(6, url('mus-plum'), heart, dot, 10),
    ) +
    G(
      'translate(-11 -29) scale(1.15)',
      plum(6, url('mus-plum'), heart, dot, 34),
    ) +
    G(
      'translate(-31 -2) scale(1.1)',
      plum(6, url('mus-plum'), heart, dot, 52),
    ) +
    fill(circle(1.9, -32, -25), tone(JIUCHONG, 0.66, 0.7), { w: W_FINE }) +
    fill(circle(1.6, -6.5, -34), tone(JIUCHONG, 0.66, 0.7), { w: W_FINE });
  const neck = G(
    `translate(${body[0]} ${body[1]}) rotate(${AN})`,
    fill('M-2.9 -15H2.9L2.5 -40H-2.5Z', neckC) +
      fill(
        'M-2.5 -40C-3.8 -42.8 -3.4 -46.2 -1.4 -49C1 -51 4 -50.1 4.4 -47.6C2.2 -47.2 1.2 -45 2.5 -40Z',
        tone(ZHUAN, 0.28, 0.8),
        { w: W_FINE },
      ) +
      [-41.8, -45.4]
        .map(
          (y) =>
            fill(ellipseD(2, 1, -5, y), tone(BUTTER, 0.86, 0.6), { w: 0.4 }) +
            fill(ellipseD(2, 1, 5, y + 1.1), tone(BUTTER, 0.86, 0.6), {
              w: 0.4,
            }),
        )
        .join('') +
      [-19, -24, -29, -34]
        .map((y) =>
          fill(`M-3.6 ${y}H3.6V${y + 1.4}H-3.6Z`, tone(BUTTER, 0.9, 0.5), {
            nl: true,
          }),
        )
        .join(''),
  );
  const face = G(
    `translate(${body[0]} ${body[1]})`,
    fill(circle(19.5), url('mus-rim')) +
      fill(circle(16.6), url('mus-face'), { w: W_FINE }) +
      // 面板上的彩繪：一朵花、兩片葉（實物月琴面板常有）
      leafAt(-4, 10.5, 12, 8, 2.2, tone(QING, 0.66, 0.7), tone(QING, 0.46), {
        w: 0.4,
        rib: false,
      }) +
      leafAt(
        -11.5,
        3,
        -112,
        7.5,
        2.1,
        tone(QING, 0.66, 0.7),
        tone(QING, 0.46),
        { w: 0.4, rib: false },
      ) +
      G(
        'translate(-8.5 7.5)',
        plum(4.6, tone(JIUCHONG, 0.72, 0.6), heart, dot, 0),
      ),
  );
  const bridge = G(
    `translate(${body[0]} ${body[1]}) rotate(${AN})`,
    fill(
      'M-5 8.6C-2.2 7.7 2.2 7.7 5 8.6L4.6 11C2.2 10.4 -2.2 10.4 -4.6 11Z',
      tone(ZHUAN, 0.28, 0.8),
      { w: 0.5 },
    ),
  );
  const strings = G(
    `translate(${body[0]} ${body[1]}) rotate(${AN})`,
    line('M-1.2 9.8L-1.2 -40.5', 0.4) + line('M1.2 9.8L1.2 -40.5', 0.4),
  );
  const nb = at(17.5);
  const ribbon = G(
    `translate(${f1(nb[0])} ${f1(nb[1])}) rotate(-14) scale(1.2)`,
    bow(1, tone(JIUCHONG, 0.82, 0.55), tone(JIUCHONG, 0.66, 0.75), {
      tailL: 13,
      tailR: 17,
    }),
  );
  return (
    defs(faceG, rimG, plumG) +
    spray +
    sprig +
    face +
    neck +
    bridge +
    strings +
    ribbon
  );
}

export const CRAFT = {
  food: { name: '鳳梨、桃、香蕉', icon: 'bowl', draw: food },
  nature: { name: '台灣百合', icon: 'leaf', draw: nature },
  music: { name: '月琴', icon: 'music', draw: music },
};
