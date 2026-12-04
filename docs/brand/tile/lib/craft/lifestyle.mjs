// 主題磚第二輪：生活＝機車（側面、側踏式），亮釉車身，前籃載一束菜與花，緞帶打結。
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
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;

function draw() {
  const g = defs(
    lgrad(
      'lif-body',
      [-36, -10, 8, 14],
      [
        [0, tone(QING, 0.42, 1)],
        [0.3, tone(QING, 0.58, 1)],
        [0.46, tone(QING, 0.86, 0.5)],
        [0.6, tone(QING, 0.6, 1)],
        [1, tone(QING, 0.4, 1)],
      ],
    ),
    lgrad(
      'lif-shield',
      [10, -18, 24, 10],
      [
        [0, tone(QING, 0.66, 0.95)],
        [0.4, tone(QING, 0.52, 1)],
        [1, tone(QING, 0.4, 1)],
      ],
    ),
    lgrad(
      'lif-fend',
      [18, 2, 34, 8],
      [
        [0, tone(QING, 0.6, 1)],
        [0.5, tone(QING, 0.5, 1)],
        [1, tone(QING, 0.38, 1)],
      ],
    ),
    rgrad(
      'lif-lamp',
      [0, 0, 4.2, -1.2, -1.4],
      [
        [0, CREAM],
        [0.5, tone(BUTTER, 0.95, 0.6)],
        [1, tone(BUTTER, 0.8, 1.3)],
      ],
    ),
    lgrad(
      'lif-seat',
      [-30, -12, -12, -4],
      [
        [0, tone(JIUCHONG, 0.5, 1)],
        [0.5, tone(JIUCHONG, 0.38, 1)],
        [1, tone(JIUCHONG, 0.3, 0.9)],
      ],
    ),
    lgrad(
      'lif-bask',
      [22, -6, 36, 4],
      [
        [0, tone(ZHUAN, 0.56, 1)],
        [1, tone(ZHUAN, 0.4, 0.9)],
      ],
    ),
    rgrad(
      'lif-fl',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.7, 0.8)],
        [0.6, tone(JIUCHONG, 0.86, 0.45)],
        [1, CREAM],
      ],
    ),
    rgrad(
      'lif-fl2',
      [0, 0, 6],
      [
        [0, tone(XIANGSI, 0.62, 1)],
        [0.6, tone(XIANGSI, 0.8, 0.6)],
        [1, CREAM],
      ],
    ),
  );

  // 輪：胎深藍、輪圈淺、六根輻（色塊楔形）、軸心
  const wheel = (cx, cy, r, rot = 0) => {
    const spokes = Array.from({ length: 6 }, (_, i) => {
      const a = ((rot + i * 60) * Math.PI) / 180,
        w = 0.2;
      const p = (rr, da) =>
        `${f1(cx + rr * Math.cos(a + da))} ${f1(cy + rr * Math.sin(a + da))}`;
      return fill(
        `M${p(1.8, -0.5)}L${p(r * 0.72, -w * 0.5)}L${p(r * 0.72, w * 0.5)}L${p(1.8, 0.5)}Z`,
        tone(LANQUE, 0.9, 0.35),
        { nl: true },
      );
    }).join('');
    return (
      fill(circle(r, cx, cy), tone(LANQUE, 0.3, 0.9)) +
      fill(circle(r * 0.74, cx, cy), tone(LANQUE, 0.62, 1.1), { nl: true }) +
      fill(circle(r * 0.62, cx, cy), tone(LANQUE, 0.78, 0.8), { nl: true }) +
      spokes +
      fill(circle(2.2, cx, cy), tone(XIANGSI, 0.62, 1), { w: W_FINE }) +
      fill(circle(0.8, cx - 0.4, cy - 0.4), CREAM, { nl: true })
    );
  };
  const RX = -24,
    FX = 25,
    WY = 14;

  // 後車身（罩住後輪上緣）：圓鼓的屁股，下緣沿輪弧
  const cowl =
    'M-13 10.2C-13 5 -14 -1 -19 -4C-25 -7.4 -33 -6 -35.6 0C-37.4 4 -36.6 7 -35 9.6C-33 8.6 -31 6 -24 3.4C-18 5 -15 8 -13 10.2Z';
  const cowlHi =
    'M-30.5 -3.8C-27 -5.6 -22 -5 -19.4 -2.2C-23 -2.6 -27 -1.6 -30.5 -3.8Z';
  const cowlHi2 =
    'M-33.6 -1.2C-34.6 1.4 -34.4 3.6 -33.6 5.6C-32.6 3.4 -32.8 1 -33.6 -1.2Z';
  const cowlStripe =
    'M-34 6.4C-30 4.6 -27 3.6 -24 3.4C-20 4.2 -17 6.2 -14.4 8.6C-18 7 -21 6 -24 6C-28 6 -31 7 -34 6.4Z';
  // 踏板
  const floor =
    'M-14.5 8.2H12.5C14.4 8.2 14.4 15.2 12.5 15.2H-14.5C-16.4 15.2 -16.4 8.2 -14.5 8.2Z';
  // 前擋腿板（立面）＋ 龍頭座
  const shield =
    'M7 15L8 8C8.2 -2 11 -11 14 -19.4L22.4 -18.4C22 -10 22.4 -2 23.4 6.4L24 12.6Z';
  const shieldHi =
    'M12 -3C12.6 -9 14 -14 15.6 -17.6L18.4 -17.2C16.8 -12 15.6 -7 15.4 -1.6Z';
  // 前擋泥板：罩住前輪上緣
  const fender =
    'M16.6 11C17 7 21 2.2 26.4 1.8C32 1.6 35.6 5.6 36 10C33 7.6 30 6.2 26.4 6.4C22.4 6.6 19 8.4 16.6 11Z';

  // 座墊
  const seat =
    fill(
      'M-31 -6.4C-31 -10 -26 -11.2 -18 -10C-13.6 -9.4 -11.4 -7.2 -12 -5.2C-16 -4.4 -24 -4.6 -31 -6.4Z',
      url('lif-seat'),
      { w: W_FINE },
    ) +
    fill(
      'M-27 -9.6C-23 -10.4 -18 -10 -15.4 -8.6C-19 -8.6 -23 -8.6 -27 -9.6Z',
      tone(JIUCHONG, 0.66, 0.8),
      { nl: true },
    );

  // 車頭：龍頭橫桿與握把、頭燈
  const bar =
    fill(
      'M11.4 -21.4C14 -23.6 18 -23.8 21 -22.2L20.6 -19.4C18 -20.6 15 -20.6 12.6 -19Z',
      tone(LANQUE, 0.34, 0.9),
      { w: W_FINE },
    ) +
    fill(ellipseD(2.4, 1.6, 11, -21.4), tone(XIANGSI, 0.7, 1), { w: W_FINE });
  const lamp =
    fill(circle(4.6, 20.6, -11.6), tone(QING, 0.88, 0.4), { w: W_FINE }) +
    fill(circle(3.4, 20.8, -11.6), url('lif-lamp'), { nl: true }) +
    fill(ellipseD(1, 0.65, 19.8, -13), CREAM, { nl: true });

  // 前籃：編織色塊，口沿一圈
  const basket = (() => {
    const bd = 'M22.6 -6.2L36.2 -6.2L34 3.6C33.4 5 24.8 5 24.2 3.6Z';
    let weave = '';
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 5; c++) {
        const x = 23.4 + c * 2.6 + (r % 2) * 1.3,
          y = -4.4 + r * 2.8;
        if (x + 2.2 < 35.2 - r * 0.5)
          weave += fill(
            `M${f1(x)} ${f1(y)}h2.2v1.8h-2.2Z`,
            tone(KULIAN, 0.62, 0.9),
            { nl: true },
          );
      }
    return (
      fill(bd, url('lif-bask')) +
      weave +
      fill('M21.8 -7.6H37V-5.4H21.8Z', tone(XIANGSI, 0.64, 1), { w: W_FINE })
    );
  })();

  // 菜與花：葉子從籃口扇出，後排深、前排淺，花點在頂端
  const lg = tone(QING, 0.7, 0.85),
    ld = tone(QING, 0.44, 1);
  const lg2 = tone(XIANGSI, 0.74, 0.6),
    ld2 = tone(QING, 0.5, 0.9);
  const greens =
    leafAt(30, -7, -150, 15, 4.2, lg2, ld2, {
      bend: -2,
      veins: 3,
      w: 0.5,
      serr: 0.1,
    }) +
    leafAt(32, -7, -30, 15, 4.2, lg2, ld2, {
      bend: 2,
      veins: 3,
      w: 0.5,
      serr: 0.1,
    }) +
    leafAt(30.4, -7, -122, 19, 4.6, lg, ld, {
      bend: -1.6,
      veins: 3,
      w: 0.5,
      serr: 0.12,
    }) +
    leafAt(31.6, -7, -58, 19, 4.6, lg, ld, {
      bend: 1.6,
      veins: 3,
      w: 0.5,
      serr: 0.12,
    }) +
    leafAt(31, -7, -90, 21, 4.8, lg2, ld2, {
      bend: 0.8,
      veins: 3,
      w: 0.5,
      serr: 0.12,
    });
  const stem = (p0, c, p1) =>
    fill(ring2(along(p0, c, p1, (t) => 0.55 - 0.15 * t)), tone(QING, 0.46, 1), {
      w: 0,
    });
  const flowers =
    stem([29.6, -7], [27, -16], [26, -23.4]) +
    stem([32.4, -7], [36, -14], [38, -19]) +
    G(
      'translate(26 -24.4) scale(1.1)',
      plum(
        6,
        url('lif-fl'),
        tone(XIANGSI, 0.72, 1),
        tone(BUTTER, 0.92, 0.8),
        20,
      ),
    ) +
    G(
      'translate(38 -20.4) scale(0.95)',
      plum(6, url('lif-fl2'), tone(JIUCHONG, 0.6, 1), tone(CREAM, 1, 1), 50),
    );
  // 緞帶：繫在籃口，尾巴飄向後
  const ribbon =
    G('translate(36.4 -6.4) scale(0.34)', '') +
    G(
      'translate(29.5 -5.2) scale(0.62)',
      bow(1, tone(JIUCHONG, 0.62, 1.1), tone(JIUCHONG, 0.44, 1), {
        tailL: 11,
        tailR: 14,
      }),
    );

  // 後貨架上的小花束（平衡左右）
  const rear = (() => {
    const l1 = tone(QING, 0.66, 0.9),
      l2 = tone(QING, 0.44, 1);
    return (
      leafAt(-27, -10.4, -150, 13, 3.6, l1, l2, {
        bend: -1.2,
        w: 0.5,
        veins: 2,
      }) +
      leafAt(-25, -10.4, -112, 13, 3.4, l1, l2, { bend: 1, w: 0.5 }) +
      G(
        'translate(-29.6 -18.6) scale(1.0)',
        plum(6, url('lif-fl2'), tone(JIUCHONG, 0.6, 1), tone(CREAM, 1, 1), 10),
      ) +
      G(
        'translate(-24.8 -21.4) scale(0.95)',
        plum(
          6,
          url('lif-fl'),
          tone(XIANGSI, 0.72, 1),
          tone(BUTTER, 0.92, 0.8),
          36,
        ),
      )
    );
  })();

  const wheels = wheel(RX, WY, 9, 12) + wheel(FX, WY, 9, 34);
  const body =
    fill(floor, tone(QING, 0.36, 1), { w: W_FINE }) +
    fill(shield, url('lif-shield')) +
    fill(shieldHi, tone(QING, 0.86, 0.45), { nl: true }) +
    fill(cowl, url('lif-body')) +
    fill(cowlStripe, tone(BUTTER, 0.9, 0.9), { nl: true }) +
    fill(cowlHi, tone(QING, 0.9, 0.4), { nl: true }) +
    fill(cowlHi2, tone(QING, 0.85, 0.5), { nl: true }) +
    fill(fender, url('lif-fend'));

  return (
    g +
    G(
      'translate(-4.2 0.4)',
      rear +
        wheels +
        body +
        seat +
        greens +
        flowers +
        basket +
        ribbon +
        bar +
        lamp,
    )
  );
}
export default { name: '機車', draw };
