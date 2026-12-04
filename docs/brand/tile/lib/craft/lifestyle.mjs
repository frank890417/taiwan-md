// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第三輪：生活＝機車（側面、側踏式、無廠牌），亮釉青綠車身、深色座墊、前籃一把菜與花、粉緞帶；照 Gemini 參考重畫。題材沿第一輪，可換；實物花磚沒畫過這個主題。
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

function draw() {
  const g = defs(
    lgrad(
      'lif-cowl',
      [0, -6, 0, 8],
      [
        [0, tone(QING, 0.62, 1.5)],
        [0.35, tone(QING, 0.5, 1.6)],
        [0.7, tone(QING, 0.4, 1.6)],
        [1, tone(QING, 0.34, 1.5)],
      ],
    ),
    lgrad(
      'lif-shield',
      [5, -16, 16, 6],
      [
        [0, tone(QING, 0.62, 1.5)],
        [0.45, tone(QING, 0.46, 1.6)],
        [1, tone(QING, 0.34, 1.5)],
      ],
    ),
    lgrad(
      'lif-fend',
      [14, -2, 30, 3],
      [
        [0, tone(QING, 0.56, 1.5)],
        [1, tone(QING, 0.36, 1.5)],
      ],
    ),
    lgrad(
      'lif-seat',
      [0, -9, 0, -4],
      [
        [0, tone(LANQUE, 0.42, 1.3)],
        [1, tone(LANQUE, 0.24, 1.2)],
      ],
    ),
    lgrad(
      'lif-tyre',
      [0, -9, 0, 9],
      [
        [0, tone(ZHUAN, 0.22, 0.3)],
        [1, tone(ZHUAN, 0.15, 0.25)],
      ],
    ),
    lgrad(
      'lif-pipe',
      [0, 10, 0, 14],
      [
        [0, tone(ZHUAN, 0.94, 0.2)],
        [0.45, tone(ZHUAN, 0.78, 0.35)],
        [1, tone(ZHUAN, 0.5, 0.5)],
      ],
    ),
    lgrad(
      'lif-bask',
      [10, -14, 34, 2],
      [
        [0, tone(ZHUAN, 0.58, 1.6)],
        [1, tone(ZHUAN, 0.38, 1.5)],
      ],
    ),
    rgrad(
      'lif-lamp',
      [0, 0, 3.6, -1, -1],
      [
        [0, CREAM],
        [0.5, tone(BUTTER, 0.95, 0.7)],
        [1, tone(BUTTER, 0.8, 1.3)],
      ],
    ),
    rgrad(
      'lif-fl',
      [0, 0, 6],
      [
        [0, tone(JIUCHONG, 0.62, 1.2)],
        [0.6, tone(JIUCHONG, 0.82, 0.8)],
        [1, CREAM],
      ],
    ),
    rgrad(
      'lif-fl2',
      [0, 0, 6],
      [
        [0, tone(KULIAN, 0.6, 1.3)],
        [0.6, tone(KULIAN, 0.84, 0.6)],
        [1, CREAM],
      ],
    ),
  );

  // 輪：深胎、深色輪盤、八片楔形輻（色塊）、輪轂
  const wheel = (cx, cy, r, rot) => {
    let spokes = '';
    for (let i = 0; i < 6; i++) {
      const a = ((rot + i * 60) * Math.PI) / 180,
        da = 0.14;
      const p = (rr, d) =>
        `${f1(cx + rr * Math.cos(a + d))} ${f1(cy + rr * Math.sin(a + d))}`;
      spokes += fill(
        `M${p(2.6, -da * 0.5)}L${p(r * 0.62, -da)}L${p(r * 0.62, da)}L${p(2.6, da * 0.5)}Z`,
        tone(ZHUAN, 0.4, 0.6),
        { nl: true },
      );
    }
    return (
      fill(circle(r, cx, cy), url('lif-tyre')) +
      fill(circle(r * 0.66, cx, cy), tone(ZHUAN, 0.88, 0.22), { w: W_FINE }) +
      spokes +
      fill(circle(2.8, cx, cy), tone(ZHUAN, 0.7, 0.3), { w: W_FINE }) +
      fill(circle(1.1, cx, cy), tone(ZHUAN, 0.3, 0.4), { nl: true }) +
      fill(
        `M${f1(cx - r * 0.78)} ${f1(cy - 2.6)}A${f1(r * 0.8)} ${f1(r * 0.8)} 0 0 1 ${f1(cx - 2.6)} ${f1(cy - r * 0.78)}L${f1(cx - 2.8)} ${f1(cy - r * 0.9)}A${f1(r * 0.94)} ${f1(r * 0.94)} 0 0 0 ${f1(cx - r * 0.9)} ${f1(cy - 2.8)}Z`,
        tone(ZHUAN, 0.5, 0.3),
        { nl: true },
      )
    );
  };
  const RX = -21,
    FX = 23,
    WY = 9.5,
    WR = 9.6;

  // 後貨架
  const rack = fill(
    'M-29.4 -7.6C-29.4 -8.4 -28.6 -8.4 -28 -8.4H-13V-4H-28C-28.8 -4 -29.4 -4.6 -29.4 -5.4Z',
    tone(ZHUAN, 0.5, 0.5),
    { w: W_FINE },
  );

  // 排氣管（長圓筒）與曲軸箱
  const pipe =
    fill(
      'M-27 10.6C-27 9.6 -26 9.4 -25 9.4H-4.4C-2.6 9.4 -2.6 14 -4.4 14H-25C-26 14 -27 13.6 -27 12.6Z',
      url('lif-pipe'),
    ) +
    fill('M-24 10.4H-8V11.4H-24Z', CREAM, { nl: true }) +
    fill(
      'M-27 10.6C-27 9.6 -26 9.4 -25 9.4V14C-26 14 -27 13.6 -27 12.6Z',
      tone(ZHUAN, 0.3, 0.4),
      { w: 0 },
    );
  const crank =
    fill(circle(3.6, -1.4, 8.6), tone(LANQUE, 0.76, 0.5)) +
    fill(circle(2, -1.4, 8.6), tone(LANQUE, 0.5, 0.9), { w: W_FINE }) +
    fill(circle(0.8, -1.8, 8.2), CREAM, { nl: true });

  // 前籃：籃身、編織色塊、口沿
  const basketBody = (() => {
    let weave = '';
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 7; c++) {
        const x = 12.4 + c * 3.5 + (r % 2) * 1.75 + r * 0.35,
          y = -11.6 + r * 3.3,
          lim = 34.6 - r * 0.9;
        if (x + 3.1 < lim)
          weave += fill(
            `M${f1(x)} ${f1(y)}h3.1v2.3h-3.1Z`,
            tone(ZHUAN, 0.68, 1.5),
            { nl: true },
          );
      }
    return (
      fill(
        'M10.6 -13.4L36.4 -13.4L33.2 1.6C32.6 3.4 14.6 3.4 13.8 1.6Z',
        url('lif-bask'),
      ) + weave
    );
  })();
  const rim = fill('M9.6 -15.4H37.4V-12H9.6Z', tone(ZHUAN, 0.74, 1.3), {
    w: W_FINE,
  });

  // 菜與花
  const lg = tone(QING, 0.72, 1.2),
    ld = tone(QING, 0.42, 1.6);
  const lg2 = tone(XIANGSI, 0.78, 1.5),
    ld2 = tone(XIANGSI, 0.5, 1.5);
  const lf = (x, y, a, L, W, c1, c2, bend) =>
    leafAt(x, y, a, L, W, c1, c2, {
      bend,
      w: W_FINE,
      veins: 0,
      rib: false,
      serr: 0.1,
    });
  const greens =
    lf(14, -14.6, -160, 12, 4, lg2, ld2, -2) +
    lf(32.6, -14.6, -30, 11, 4, lg2, ld2, 2) +
    lf(17, -14.6, -122, 14.5, 4.4, lg, ld, -1.4) +
    lf(30.6, -14.6, -58, 14.5, 4.4, lg, ld, 1.4) +
    lf(23.8, -14.6, -90, 14, 4.6, lg2, ld2, 0.8);
  const flowers =
    G(
      'translate(21.4 -17.6) scale(0.72)',
      plum(
        6,
        url('lif-fl'),
        tone(JIUCHONG, 0.5, 1.3),
        tone(BUTTER, 0.92, 0.9),
        20,
      ),
    ) +
    G(
      'translate(27.2 -18.2) scale(0.64)',
      plum(6, url('lif-fl2'), tone(KULIAN, 0.5, 1.3), tone(CREAM, 1, 1), 50),
    );

  // 前叉（輪轂以上一段）
  const fork = fill(
    ring2(along([14, -1], [18, 3], [FX, WY], () => 1.2)),
    tone(LANQUE, 0.3, 1.2),
    { w: W_FINE },
  );

  // 後車身：罩住後輪的屁股，過踏板接到腿擋
  const cowl =
    'M-30.4 1C-30.4 -6.4 -23 -10 -14.6 -9.4C-9.6 -9 -7.6 -7 -6.2 -3.8C-5 1.2 -2 4.8 3 5.2L7 5.4L7 9.4L-4 9.4C-8 9 -10.4 5.6 -12.6 3.6C-16 1 -24 0.8 -27.6 3.8C-29.4 4.4 -30.4 3 -30.4 1Z';
  const cowlHi =
    'M-26.6 -4.4C-22.6 -7.6 -16.4 -7.8 -12.2 -6.8C-16 -5.4 -21.4 -4.4 -26.6 -4.4Z';
  const cowlHi2 =
    'M-28.6 -1.4C-29 0.4 -28.6 2 -27.6 2.8C-27.2 1.2 -27.4 -0.2 -28.6 -1.4Z';
  const tail = fill(circle(1.6, -30.4, 0.4), tone(JIUCHONG, 0.5, 1.5), {
    w: W_FINE,
  });
  // 座墊
  const seat =
    fill(
      'M-15 -7C-15.4 -10.6 -11 -12 -7 -11.7C-3.6 -11.5 -1.2 -10 -0.6 -8C-0.4 -6.8 -1.8 -5.8 -3.4 -5.8L-13.2 -5.8C-14.2 -5.8 -14.9 -6.2 -15 -7Z',
      url('lif-seat'),
    ) +
    fill(
      'M-12.4 -10.4C-10.6 -11.2 -7.6 -11.3 -5.4 -10.8C-7.4 -10.4 -10 -10 -12.4 -10.4Z',
      tone(LANQUE, 0.6, 1.2),
      { nl: true },
    );

  // 腿擋（立面）
  const shield =
    'M4.4 -15.6C6.4 -17.8 11 -17.8 12.6 -15.6C13.6 -10 15 -4 18 1C19 3.6 18 6 15.4 6.8C11 8 6 7.6 3 6.8C3.2 2 3 -4 3.4 -9C3.6 -12 4 -14 4.4 -15.6Z';
  const shieldHi =
    'M6.6 -12.4C7.4 -9 7.4 -4.4 7.6 -0.6C6.6 -1.4 6.2 -6 6 -10.6Z';
  const shieldHi2 = 'M11 -2.6C12 -0.6 12.4 1.4 12 3.4C11 2.4 10.6 0 11 -2.6Z';
  // 前擋泥板
  const fender =
    'M13.6 4.8C14 0 19 -2.8 24.4 -2.6C29.6 -2.4 32.6 0.6 33 3.6C29.6 1.8 26.4 1.4 23.4 1.8C19.8 2.4 16.4 4 15.2 6.4Z';
  const fenderHi =
    'M17.4 -0.6C20 -1.8 24 -1.8 27 -0.8C23.6 -0.6 20.4 -0.2 17.4 -0.6Z';

  // 龍頭、後照鏡、頭燈
  const bar = fill(
    'M2.6 -17.8C5.6 -19.8 10.4 -19.4 13.2 -17.4L12.6 -15C10 -16.4 6.2 -16.8 3.4 -15.6Z',
    tone(LANQUE, 0.3, 1.2),
    { w: W_FINE },
  );
  const mirror =
    fill(
      ring2(along([5.4, -18.4], [4.2, -21.4], [2.8, -23.8], () => 1.0)),
      tone(LANQUE, 0.34, 1.2),
      {
        w: W_FINE,
      },
    ) +
    fill(ellipseD(2, 2.6, 2.4, -26), tone(LANQUE, 0.78, 0.5), { w: W_FINE }) +
    fill(ellipseD(0.8, 1.4, 2.0, -26.4), CREAM, { nl: true });
  const lamp =
    fill(circle(5.4, 8.4, -11.6), tone(QING, 0.66, 1.5), { w: W_FINE }) +
    fill(circle(4, 8.4, -11.6), url('lif-lamp'), { w: W_FINE }) +
    fill(ellipseD(1.3, 0.9, 7.1, -13), CREAM, { nl: true });

  // 緞帶：繫在籃口左前，尾巴垂下
  const ribbon = G(
    'translate(12.4 -8.6) scale(0.6)',
    bow(1, tone(JIUCHONG, 0.74, 1.3), tone(JIUCHONG, 0.52, 1.3), {
      tailL: 12,
      tailR: 15,
    }),
  );

  const wheels = wheel(RX, WY, WR, 12) + wheel(FX, WY, WR, 30);
  const scene =
    rack +
    wheels +
    pipe +
    crank +
    basketBody +
    greens +
    rim +
    flowers +
    fork +
    fill(cowl, url('lif-cowl')) +
    fill(cowlHi, tone(QING, 0.9, 0.7), { nl: true }) +
    fill(cowlHi2, tone(QING, 0.86, 0.8), { nl: true }) +
    tail +
    G('translate(0 -1.8)', seat) +
    fill(shield, url('lif-shield')) +
    fill(shieldHi, tone(QING, 0.86, 0.7), { nl: true }) +
    fill(shieldHi2, tone(QING, 0.8, 0.8), { nl: true }) +
    fill(fender, url('lif-fend')) +
    fill(fenderHi, tone(QING, 0.88, 0.7), { nl: true }) +
    bar +
    mirror +
    lamp +
    ribbon;

  return g + G('translate(-8.5 3.5)', scene);
}
export default { name: '機車', draw };
