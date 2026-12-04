// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 科技：晶片與蝴蝶蘭，照 Gemini 參考圖重畫（題材沿用第一輪，實物花磚沒有前例，題材可以換）；漆盒晶片居中、金接腳，蝴蝶蘭繞著它，底下兩色闊葉。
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

// 圓角方形
const rrect = (x, y, w, h, r) =>
  `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}Q${f1(x + w)} ${f1(y + h)} ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)}Z`;

// 過一串點的平滑曲線（Catmull-Rom），回傳 along() 同形狀的上下緣
function ribbon(P, wf, n = 10) {
  const c = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)],
      p1 = P[i],
      p2 = P[i + 1],
      p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n,
        t2 = t * t,
        t3 = t2 * t;
      c.push([
        0.5 *
          (2 * p1[0] +
            (-p0[0] + p2[0]) * t +
            (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
            (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 *
          (2 * p1[1] +
            (-p0[1] + p2[1]) * t +
            (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
            (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  c.push(P[P.length - 1]);
  const up = [],
    lo = [];
  c.forEach((p, i) => {
    const a = c[Math.max(0, i - 1)],
      b = c[Math.min(c.length - 1, i + 1)];
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      L = Math.hypot(dx, dy) || 1;
    const w = wf(i / (c.length - 1));
    up.push([p[0] - (dy / L) * w, p[1] + (dx / L) * w]);
    lo.push([p[0] + (dy / L) * w, p[1] - (dx / L) * w]);
  });
  return { up, lo };
}

function draw() {
  const B = 14.5; // 晶片本體半寬
  const gold = tone(BUTTER, 0.8, 2),
    hi = tone(BUTTER, 0.97, 0.8),
    goldD = tone(ZHUAN, 0.62, 1.2);
  const green = tone(XIANGSI, 0.62, 1.5),
    greenD = tone(XIANGSI, 0.4, 1.4),
    greenL = tone(XIANGSI, 0.74, 1.3);
  const stemC = tone(ZHUAN, 0.14, 1.2);

  // ── 兩色闊葉，在晶片下面長出來 ──
  const leaves =
    leafAt(-1, 34, -150, 17, 6, greenL, green, { bend: 3, veins: 0 }) +
    leafAt(2, 34, -32, 19, 5.8, tone(XIANGSI, 0.52, 1.4), greenD, {
      bend: -3,
      veins: 0,
    }) +
    leafAt(0, 34, -88, 14, 3.8, greenL, green, { bend: 1.2, veins: 0 });

  // ── 花梗：一道深色的弧，從底下繞右邊、過頂、垂到左邊 ──
  const S = [
    [15, 33],
    [24, 28],
    [29, 17],
    [30.5, 3],
    [27, -13],
    [18, -26],
    [3, -32],
    [-12, -30],
    [-24, -21],
    [-29.5, -8],
    [-30, 4],
  ];
  const stem = fill(ring2(ribbon(S, (t) => 0.8)), stemC, {
    w: W_FINE,
  });
  // 左邊垂著的花苞：短柄＋綠色花苞，每個有一點亮
  const budGrad = rgrad(
    'tec-bud',
    [-0.6, -0.8, 4],
    [
      [0, tone(XIANGSI, 0.8, 1.3)],
      [1, tone(XIANGSI, 0.5, 1.5)],
    ],
  );
  const bud = (x, y, r, ax, ay) =>
    fill(
      ring2(
        ribbon(
          [
            [ax, ay],
            [(ax + x) / 2, (ay + y) / 2 - 0.5],
            [x, y],
          ],
          () => 0.45,
        ),
      ),
      stemC,
      { w: W_FINE },
    ) +
    G(
      `translate(${x} ${y})`,
      fill(ellipseD(r * 0.9, r * 1.12), url('tec-bud'), { w: W_FINE }) +
        fill(ellipseD(r * 0.26, r * 0.44, -r * 0.34, -r * 0.4), CREAM, {
          nl: true,
        }),
    );
  const buds =
    defs(budGrad) +
    bud(-36, -10, 3.0, -29.5, -9) +
    bud(-36.5, 6, 2.9, -30, 3) +
    bud(-31.5, 17.5, 2.8, -30, 5);

  // ── 接腳：四邊各五支，每支一塊金釉＋一點亮 ──
  const pin = (x, y, w, h) =>
    fill(rrect(x, y, w, h, 0.5), gold, { w: W_FINE }) +
    fill(rrect(x + w * 0.2, y + h * 0.15, w * 0.24, h * 0.5, 0.2), hi, {
      nl: true,
    });
  const pins = [-12, -6, 0, 6, 12]
    .map(
      (t) =>
        pin(t - 1.4, -B - 4.6, 2.8, 5.6) +
        pin(t - 1.4, B - 1, 2.8, 5.6) +
        G(
          'rotate(90)',
          pin(t - 1.4, -B - 4.6, 2.8, 5.6) + pin(t - 1.4, B - 1, 2.8, 5.6),
        ),
    )
    .join('');

  // ── 本體：深色漆盒，內一圈亮邊，左上一道高光 ──
  const bodyG = lgrad(
    'tec-body',
    [-B, -B, B, B],
    [
      [0, tone(ZHUAN, 0.27, 2)],
      [0.55, tone(ZHUAN, 0.23, 2)],
      [1, tone(ZHUAN, 0.19, 1.8)],
    ],
  );
  const panelG = lgrad(
    'tec-panel',
    [-B, -B, B, B],
    [
      [0, tone(ZHUAN, 0.24, 2)],
      [1, tone(ZHUAN, 0.2, 1.8)],
    ],
  );
  const dieG = lgrad(
    'tec-die',
    [-8, -8, 8, 8],
    [
      [0, tone(QING, 0.66, 2)],
      [0.5, tone(QING, 0.52, 2)],
      [1, tone(LANQUE, 0.42, 1.8)],
    ],
  );
  const frameG = lgrad(
    'tec-frame',
    [-9, -9, 9, 9],
    [
      [0, tone(BUTTER, 0.95, 1.3)],
      [0.5, tone(BUTTER, 0.84, 1.6)],
      [1, tone(ZHUAN, 0.68, 1.1)],
    ],
  );
  const goldBlk = (d) => fill(d, hi, { nl: true });
  const pad = (x, y, r) =>
    fill(circle(r, x, y), tone(BUTTER, 0.9, 1.4), { nl: true });
  const body =
    defs(bodyG, panelG, dieG, frameG) +
    fill(rrect(-B, -B, 2 * B, 2 * B, 2.6), url('tec-body')) +
    fill(
      rrect(-B + 2.2, -B + 2.2, 2 * B - 4.4, 2 * B - 4.4, 1.6),
      url('tec-panel'),
      {
        nl: true,
      },
    ) +
    // 漆面高光：左上兩道亮釉
    fill(rrect(-B + 3.4, -B + 3.4, 9, 1.6, 0.8), tone(ZHUAN, 0.56, 1.6), {
      nl: true,
    }) +
    fill(rrect(-B + 3.4, -B + 3.4, 1.6, 9, 0.8), tone(ZHUAN, 0.5, 1.6), {
      nl: true,
    }) +
    fill(circle(0.9, B - 5.4, B - 5.4), tone(ZHUAN, 0.5, 1.0), { nl: true }) +
    // 晶粒：金框、青釉面
    fill(rrect(-9.4, -9.4, 18.8, 18.8, 1.2), url('tec-frame'), { w: W_FINE }) +
    fill(rrect(-7.4, -7.4, 14.8, 14.8, 0.8), url('tec-die'), { w: W_FINE }) +
    fill(rrect(-5.1, -5.1, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(-5.1, -1.1, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(-5.1, 2.9, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(-1.1, -5.1, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(-1.1, -1.1, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(-1.1, 2.9, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(2.9, -5.1, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(2.9, -1.1, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(rrect(2.9, 2.9, 2.2, 2.2, 0.4), tone(BUTTER, 0.84, 1.9), {
      nl: true,
    }) +
    fill(circle(1.5, -B + 3.2 + 0.2, B - 3.8), tone(BUTTER, 0.88, 1.3), {
      nl: true,
    });

  // ── 蝴蝶蘭：兩片闊圓花瓣在前、三片萼片在後、一點黃唇瓣 ──
  const petalPink = rgrad(
    'tec-pp',
    [0, 0, 11],
    [
      [0, tone(JIUCHONG, 0.68, 1.9)],
      [0.55, tone(JIUCHONG, 0.82, 1.3)],
      [1, tone(JIUCHONG, 0.94, 0.7)],
    ],
  );
  const petalWhite = rgrad(
    'tec-pw',
    [0, 0, 11],
    [
      [0, tone(BUTTER, 0.92, 0.9)],
      [0.45, CREAM],
      [1, tone(JIUCHONG, 0.95, 0.35)],
    ],
  );
  const orchid = (x, y, s, rot, pg) =>
    G(
      `translate(${x} ${y}) rotate(${rot}) scale(${s})`,
      // 背後三片萼片：上一片、左右下各一片
      fill(ellipseD(4.2, 7.2, 0, -6), url(pg), { w: W_FINE }) +
        G(
          'rotate(-128)',
          fill(ellipseD(3.6, 6.6, 0, -6.2), url(pg), { w: W_FINE }),
        ) +
        G(
          'rotate(128)',
          fill(ellipseD(3.6, 6.6, 0, -6.2), url(pg), { w: W_FINE }),
        ) +
        // 前面兩片闊花瓣
        G(
          'rotate(-72)',
          fill(ellipseD(6.6, 5.6, 0, -5.4), url(pg), { w: W_FINE }),
        ) +
        G(
          'rotate(72)',
          fill(ellipseD(6.6, 5.6, 0, -5.4), url(pg), { w: W_FINE }),
        ) +
        // 花瓣上的亮釉
        fill(ellipseD(1.1, 2.1, -6.6, -4.6), CREAM, { nl: true }) +
        fill(ellipseD(1.1, 2.1, 6.6, -4.6), CREAM, { nl: true }) +
        // 唇瓣：黃釉一小片，中間一點胭脂
        fill(
          'M-2.8 -1.2C-3.4 2 -1.6 5.4 0 5.8C1.6 5.4 3.4 2 2.8 -1.2C1.6 -2.2 -1.6 -2.2 -2.8 -1.2Z',
          tone(BUTTER, 0.86, 1.6),
          { w: W_FINE },
        ) +
        fill(ellipseD(1.1, 1.3, 0, 1.2), tone(JIUCHONG, 0.52, 1.8), {
          nl: true,
        }) +
        fill(circle(0.6, 0, -1.2), CREAM, { nl: true }),
    );
  const orchids =
    defs(petalPink, petalWhite) +
    orchid(-12, -30, 0.74, -10, 'tec-pp') +
    orchid(11.5, -30.5, 0.7, 12, 'tec-pw') +
    orchid(27, -10, 0.64, 78, 'tec-pp') +
    orchid(27.5, 7.5, 0.64, 100, 'tec-pw');

  return G('translate(-1.2 0)', leaves + stem + buds + pins + body + orchids);
}

export default { name: '晶片、蝴蝶蘭', draw };
