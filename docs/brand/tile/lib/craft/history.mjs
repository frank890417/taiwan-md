// 主題磚第二輪：歷史＝橫披卷軸（半展開，左邊還捲著，右邊軸頭收尾），綁繩垂穗，後面一枝梅。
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

function draw() {
  const woodC = tone(ZHUAN, 0.3, 0.8);
  const jade = tone(QING, 0.72, 0.8),
    jadeD = tone(QING, 0.5, 0.9);
  const silkA = tone(LANQUE, 0.5, 0.95),
    silkB = tone(LANQUE, 0.72, 0.7);
  const ink = tone(ZHUAN, 0.26, 0.8);

  const g = defs(
    lgrad(
      'his-paper',
      [-22, -10, 20, 12],
      [
        [0, tone(BUTTER, 0.96, 0.4)],
        [0.55, CREAM],
        [1, tone(BUTTER, 0.88, 0.8)],
      ],
    ),
    lgrad(
      'his-roll',
      [-37, 0, -25, 0],
      [
        [0, tone(BUTTER, 0.8, 0.9)],
        [0.35, CREAM],
        [0.75, tone(BUTTER, 0.92, 0.5)],
        [1, tone(BUTTER, 0.78, 1)],
      ],
    ),
    lgrad(
      'his-rod',
      [-2.6, 0, 2.6, 0],
      [
        [0, tone(ZHUAN, 0.3, 0.8)],
        [0.4, tone(ZHUAN, 0.52, 0.9)],
        [1, tone(ZHUAN, 0.28, 0.8)],
      ],
    ),
    lgrad(
      'his-silk',
      [-27, -15, 27, 15],
      [
        [0, silkA],
        [0.5, tone(LANQUE, 0.6, 0.9)],
        [1, silkA],
      ],
    ),
    lgrad(
      'his-sky',
      [0, -10, 0, 4],
      [
        [0, tone(BUTTER, 0.9, 0.7)],
        [1, CREAM],
      ],
    ),
    rgrad(
      'his-plum',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.74, 0.7)],
        [0.55, tone(JIUCHONG, 0.88, 0.4)],
        [1, CREAM],
      ],
    ),
  );

  const heart = tone(JIUCHONG, 0.55, 0.8),
    dot = tone(BUTTER, 0.9, 0.8);
  const twig = (p0, c, p1, w0, w1) =>
    fill(
      ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)),
      tone(ZHUAN, 0.32, 0.7),
      { w: W_FINE },
    );
  const bud = (x, y) =>
    fill(circle(1.7, x, y), tone(JIUCHONG, 0.66, 0.7), { w: W_FINE });
  const sprig =
    twig([20, -6], [28, -14], [34, -20], 1.0, 0.45) +
    twig([27, -14], [24, -22], [21, -25], 0.7, 0.35) +
    G(
      'translate(35 -21) scale(1.25)',
      plum(6, url('his-plum'), heart, dot, 14),
    ) +
    G(
      'translate(20 -25.5) scale(1)',
      plum(6, url('his-plum'), heart, dot, 40),
    ) +
    bud(35, -12);

  // 紙面：山、日、水、題字色塊
  const paper =
    fill('M-22 -10.5H22V10.5H-22Z', url('his-paper'), { w: W_FINE }) +
    fill(circle(3.2, 11, -4.5), tone(JIUCHONG, 0.62, 1.1), { nl: true }) +
    fill(
      'M-22 3C-16 -9 -11 -5 -6 2C-2 -4 4 -3 8 3C12 -1 18 0 22 4V10.5H-22Z',
      tone(QING, 0.78, 0.55),
      { nl: true },
    ) +
    fill(
      'M-22 5.5C-14 -4 -9 1 -3 5.5C2 1 8 2 12 6C16 3.5 19 4.5 22 6.5V10.5H-22Z',
      tone(QING, 0.55, 0.9),
      { nl: true },
    ) +
    fill('M-22 8C-10 6.5 4 9 22 7.5V10.5H-22Z', tone(LANQUE, 0.6, 0.8), {
      nl: true,
    }) +
    // 山上松
    fill('M-8.4 -1.2L-6.8 -5.4L-5.2 -1.2Z', tone(QING, 0.36, 0.9), {
      nl: true,
    }) +
    fill('M-7.8 -3.6L-6.8 -7.2L-5.8 -3.6Z', tone(QING, 0.36, 0.9), {
      nl: true,
    }) +
    // 題字：一列大小不一的墨塊，像一行行字
    [
      [-19.6, -8.6, 2.6, 2.4],
      [-19.2, -5.4, 2, 2.6],
      [-19.8, -2.2, 2.8, 2.2],
      [-15.8, -8.4, 2.2, 2.2],
      [-16, -5.4, 2.6, 2.4],
      [-15.6, -2.4, 1.9, 2.6],
    ]
      .map(
        ([x, y, w, h]) =>
          fill(`M${x} ${y}h${w}v${h}h${-w}Z`, ink, { nl: true }) +
          fill(
            `M${x + w * 0.35} ${y - 0.5}h0.7v${h + 1}h-0.7Z`,
            tone(BUTTER, 0.9, 0.5),
            { nl: true },
          ),
      )
      .join('') +
    // 雲
    fill(
      'M2 -9.2C3 -11 6 -11 6.8 -9.4C8.4 -10.4 10.6 -9.4 10.4 -7.8H1.6C0.8 -8.2 1 -9 2 -9.2Z',
      CREAM,
      { nl: true },
    ) +
    fill('M17.2 -9H20.6V-5.6H17.2Z', tone(JIUCHONG, 0.5, 1), { nl: true });

  // 裱綾：外框藍、內框淺
  const mount =
    fill('M-27 -14.5H27V14.5H-27Z', url('his-silk')) +
    fill('M-24.2 -12.2H24.2V12.2H-24.2Z', silkB, { w: W_FINE }) +
    Array.from(
      { length: 9 },
      (_, i) =>
        fill(circle(0.7, -21.5 + i * 5.4, -13.35), CREAM, { nl: true }) +
        fill(circle(0.7, -21.5 + i * 5.4, 13.35), CREAM, { nl: true }),
    ).join('');

  // 卷起的紙（左）
  const rolled =
    fill(
      'M-37 -14C-37.5 -17 -26 -17 -26 -14V14C-26 17 -37.5 17 -37 14Z',
      url('his-roll'),
    ) +
    line(
      'M-35.4 -15.2C-35.8 -5 -35.8 5 -35.4 15.2M-32.8 -15.8C-33.2 -5 -33.2 5 -32.8 15.8M-29.6 -15.8C-29.9 -5 -29.9 5 -29.6 15.8',
      0.4,
    ) +
    fill(
      'M-37 -14C-37.5 -17 -26 -17 -26 -14C-26 -11 -37.5 -11 -37 -14Z',
      tone(BUTTER, 0.82, 0.8),
      { w: W_FINE },
    );

  // 軸（左右）與軸頭
  const rod = (x, h, knobR) =>
    fill(`M${x - 1.6} ${-h}H${x + 1.6}V${h}H${x - 1.6}Z`, url('his-rod'), {
      w: W_FINE,
    }) +
    [-1, 1]
      .map(
        (k) =>
          fill(
            `M${x - 0.9} ${k * h}V${k * (h + 2)}H${x + 0.9}V${k * h}Z`,
            woodC,
            { nl: true },
          ) +
          fill(ellipseD(knobR, knobR * 0.8, x, k * (h + 3.2)), jade, {
            w: W_FINE,
          }) +
          fill(
            ellipseD(knobR * 0.45, knobR * 0.32, x - 0.4, k * (h + 3.2) - 0.5),
            tone(QING, 0.9, 0.4),
            { nl: true },
          ),
      )
      .join('');

  // 繩：從右軸下垂，打結，墜穗
  const cord = (() => {
    const b = along([27.5, 15.6], [30, 22], [21, 27], (t) => 0.55 - 0.1 * t);
    return fill(ring2(b), tone(JIUCHONG, 0.55, 0.9), { w: 0 });
  })();
  const knot =
    fill(ellipseD(2.2, 1.6, 21, 27.4), tone(JIUCHONG, 0.62, 0.9), {
      w: W_FINE,
    }) +
    fill(ellipseD(0.9, 0.6, 20.4, 27), tone(JIUCHONG, 0.85, 0.5), { nl: true });
  const tassel =
    fill(
      'M19 28.6C18.5 32 17 35.6 16.4 38L22.6 38C22.2 35.6 22 32 23 28.6Z',
      tone(JIUCHONG, 0.62, 0.9),
      { w: W_FINE },
    ) +
    [-1.6, 0, 1.6]
      .map((o, i) =>
        line(`M${f1(20.4 + o * 0.7)} 31L${f1(19.6 + o * 1.6)} 37.4`, 0.35),
      )
      .join('') +
    fill('M18.7 32.4H23.3V33.8H18.7Z', tone(BUTTER, 0.85, 0.8), { nl: true });

  const body = rolled + mount + paper + rod(27.5, 16.2, 2.4);
  return (
    g +
    G(
      'translate(-2 0)',
      sprig +
        leafAt(
          30,
          -16,
          -30,
          9,
          2.4,
          tone(QING, 0.66, 0.7),
          tone(QING, 0.44, 0.9),
          { bend: 1, w: 0.4 },
        ),
    ) +
    G(
      'translate(-0.8 0.5) rotate(-8) scale(1.03)',
      body + rod(-26.4, 15, 2.4) + cord + knot + tassel,
    )
  );
}
export default { name: '卷軸', draw };
