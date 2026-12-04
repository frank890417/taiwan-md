// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 科技：晶片與蝴蝶蘭（第二輪，照實物花磚的畫法；題材沿用第一輪，實物沒有前例，題材可以換）
// 晶片畫成一塊有釉面漸層的漆盒：金色接腳每支一筆亮釉，中間的晶粒像鑲嵌；一枝蝴蝶蘭從後面繞過來。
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
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';

const { tone, QING, LANQUE, JIUCHONG, XIANGSI, ZHUAN, BUTTER, CREAM } = K;

// 圓角方形
const rrect = (x, y, w, h, r) =>
  `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}Q${f1(x + w)} ${f1(y + h)} ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)}Z`;

function draw() {
  const B = 15.5; // 晶片本體半寬
  const gold = tone(BUTTER, 0.84, 1.5),
    goldD = tone(ZHUAN, 0.62, 0.9),
    hi = tone(BUTTER, 0.96, 0.8);

  // ── 蝴蝶蘭：花梗從右下繞到左上，在晶片後面 ──
  const leafL = tone(XIANGSI, 0.62, 0.9),
    leafD = tone(XIANGSI, 0.42, 0.9);
  const stem = (p0, c, p1, w) =>
    fill(ring2(along(p0, c, p1, () => w)), tone(XIANGSI, 0.5, 0.8), {
      nl: true,
    });
  const tepG = lgrad(
    'tec-tep',
    [0, 0, 0, -13],
    [
      [0, tone(JIUCHONG, 0.78, 0.7)],
      [0.55, tone(JIUCHONG, 0.92, 0.35)],
      [1, CREAM],
    ],
  );
  const orchid = (x, y, s, rot) =>
    G(
      `translate(${x} ${y}) rotate(${rot}) scale(${s})`,
      // 三片萼片在後、兩片寬花瓣在前、中間唇瓣
      [0, 125, 235]
        .map((a) =>
          G(`rotate(${a})`, tepal(10.5, 3.4, url('tec-tep'), { w: W_FINE })),
        )
        .join('') +
        [62, 298]
          .map((a) =>
            G(`rotate(${a})`, tepal(10, 6.6, url('tec-tep'), { w: W_FINE })),
          )
          .join('') +
        fill(
          'M-2.6 1C-3 4.6 -1.2 7.2 0 7.6C1.2 7.2 3 4.6 2.6 1C1.4 2 -1.4 2 -2.6 1Z',
          tone(JIUCHONG, 0.55, 0.95),
          { w: W_FINE },
        ) +
        fill(ellipseD(1.6, 1.2, 0, 0.4), tone(BUTTER, 0.86, 1.3), {
          nl: true,
        }) +
        fill(circle(0.6, 0, -0.4), tone(ZHUAN, 0.5, 0.9), { nl: true }),
    );
  const bud = (x, y, r) =>
    fill(ellipseD(2.2, 3, x, y), tone(JIUCHONG, 0.82, 0.55), { w: W_FINE }) +
    fill(ellipseD(0.9, 1.6, x - 0.5, y - 0.6), CREAM, { nl: true });
  // 葉子放在晶片正下方（十字的下臂），花梗從左邊繞上來，花開在上方；角落留給角花
  const orchids =
    defs(tepG) +
    leafAt(1, 30, 172, 21, 6.6, leafL, leafD, { bend: -2.2 }) +
    leafAt(1, 30, 8, 21, 6.6, leafL, leafD, { bend: 2.2 }) +
    stem([1, 29], [-29, 12], [-18.5, -23.5], 0.9) +
    stem([-17.5, -22.5], [-5, -37], [14.5, -33], 0.7) +
    bud(15.5, -33) +
    bud(21.5, -29.5) +
    orchid(-17, -24, 1.05, -14) +
    orchid(-0.5, -31.5, 0.92, 10);

  // ── 接腳：四邊各五支，金色，每支一筆亮釉 ──
  const pin = (x, y, w, h) =>
    fill(rrect(x, y, w, h, 0.6), gold, { w: W_FINE }) +
    fill(rrect(x + w * 0.22, y + h * 0.18, w * 0.22, h * 0.5, 0.3), hi, {
      nl: true,
    });
  const pins = [-9.6, -4.8, 0, 4.8, 9.6]
    .map(
      (t) =>
        pin(t - 1.4, -B - 7, 2.8, 7.5) + // 上
        pin(t - 1.4, B - 0.5, 2.8, 7.5) + // 下
        G(
          'rotate(90)',
          pin(t - 1.4, -B - 7, 2.8, 7.5) + pin(t - 1.4, B - 0.5, 2.8, 7.5),
        ),
    )
    .join('');

  // ── 本體：深青漆面，左上亮、右下暗 ──
  const bodyG = lgrad(
    'tec-body',
    [-B, -B, B, B],
    [
      [0, tone(QING, 0.5, 0.9)],
      [0.5, tone(QING, 0.34, 0.9)],
      [1, tone(LANQUE, 0.26, 0.8)],
    ],
  );
  const dieG = rgrad(
    'tec-die',
    [-2, -2, 11],
    [
      [0, tone(BUTTER, 0.95, 1.2)],
      [0.6, tone(BUTTER, 0.84, 1.5)],
      [1, tone(ZHUAN, 0.66, 0.9)],
    ],
  );
  const cellG = lgrad(
    'tec-cell',
    [-6, -6, 6, 6],
    [
      [0, tone(LANQUE, 0.6, 0.9)],
      [1, tone(QING, 0.42, 0.9)],
    ],
  );
  // 晶粒裡的線路：幾段金色色塊
  const trace = (d) => fill(d, tone(BUTTER, 0.88, 1.3), { nl: true });
  const body =
    defs(bodyG, dieG, cellG) +
    fill(rrect(-B, -B, 2 * B, 2 * B, 2.6), url('tec-body')) +
    // 漆面的一道亮邊（左上）
    fill(
      `M${-B + 2} ${B - 4}V${-B + 4}Q${-B + 2} ${-B + 2} ${-B + 4} ${-B + 2}H${B - 4}L${B - 5} ${-B + 3.2}H${-B + 4.4}Q${-B + 3.2} ${-B + 3.2} ${-B + 3.2} ${-B + 4.4}V${B - 5}Z`,
      tone(QING, 0.62, 0.6),
      { nl: true },
    ) +
    fill(rrect(-10.5, -10.5, 21, 21, 1.6), url('tec-die'), { w: W_FINE }) +
    fill(rrect(-7.6, -7.6, 15.2, 15.2, 1), url('tec-cell'), { w: 0 }) +
    // 四格鑲嵌
    [
      [-6.2, -6.2],
      [0.6, -6.2],
      [-6.2, 0.6],
      [0.6, 0.6],
    ]
      .map(([x, y], i) =>
        fill(
          rrect(x, y, 5.6, 5.6, 0.6),
          i % 3 === 0 ? tone(QING, 0.56, 0.9) : tone(LANQUE, 0.5, 0.9),
          { nl: true },
        ),
      )
      .join('') +
    trace('M-6.2 -0.35H6.2V0.35H-6.2Z') +
    trace('M-0.35 -6.2H0.35V6.2H-0.35Z') +
    fill(circle(1.5), tone(BUTTER, 0.92, 1.2), { nl: true }) +
    [
      [-3.4, -3.4],
      [3.4, -3.4],
      [-3.4, 3.4],
      [3.4, 3.4],
    ]
      .map(([x, y]) => fill(circle(0.8, x, y), CREAM, { nl: true }))
      .join('') +
    // 第一腳的記號
    fill(circle(1.5, -B + 4.2, B - 4.2), tone(BUTTER, 0.88, 1.2), {
      w: W_FINE,
    });

  return orchids + pins + body;
}

export default { name: '晶片、蝴蝶蘭', draw };
