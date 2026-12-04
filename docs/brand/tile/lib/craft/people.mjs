// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 人物＝側臉浮雕胸針（金框大珠、淡綠底、奶油浮雕側臉盤髻插花），頂上粉緞帶結，兩枝月桂在下方交叉；照 Gemini 參考圖的畫法。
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
  const gold = tone(ZHUAN, 0.7, 1.6),
    goldD = tone(ZHUAN, 0.56, 1.7),
    goldL = tone(BUTTER, 0.86, 1.9);
  const relief = tone(BUTTER, 0.97, 0.3),
    reliefS = tone(BUTTER, 0.88, 0.75),
    hairC = tone(BUTTER, 0.86, 0.9),
    hairS = tone(BUTTER, 0.8, 0.95);
  const silk = tone(JIUCHONG, 0.74, 1.3),
    silkD = tone(JIUCHONG, 0.58, 1.5);
  const leafL = tone(XIANGSI, 0.58, 1.7),
    leafD = tone(XIANGSI, 0.42, 1.7);

  const g = defs(
    lgrad(
      'ppl-gold',
      [-20, -26, 20, 26],
      [
        [0, goldL],
        [0.25, gold],
        [0.7, goldD],
        [1, gold],
      ],
    ),
    rgrad(
      'ppl-field',
      [0, -2, 24, -5, -8],
      [
        [0, tone(XIANGSI, 0.86, 0.3)],
        [0.6, tone(XIANGSI, 0.8, 0.4)],
        [0.88, tone(XIANGSI, 0.74, 0.5)],
        [1, tone(JIUCHONG, 0.82, 0.8)],
      ],
    ),
    lgrad(
      'ppl-relief',
      [-8, -14, 10, 16],
      [
        [0, CREAM],
        [0.55, relief],
        [1, tone(BUTTER, 0.88, 1.0)],
      ],
    ),
    rgrad(
      'ppl-plum',
      [0, 0, 3.2],
      [
        [0, tone(JIUCHONG, 0.7, 1.3)],
        [0.6, tone(JIUCHONG, 0.86, 0.9)],
        [1, tone(JIUCHONG, 0.95, 0.4)],
      ],
    ),
    lgrad(
      'ppl-silk',
      [-10, -4, 10, 4],
      [
        [0, silk],
        [0.5, tone(JIUCHONG, 0.82, 1.1)],
        [1, silk],
      ],
    ),
  );

  // ── 月桂枝：從下方交叉，沿橢圓外側彎上來
  const sprig = (k) => {
    const P0 = [-6 * k, 38],
      C = [24 * k, 30],
      P1 = [25.5 * k, -4];
    const at = (t) => [
      (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P1[0],
      (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P1[1],
    ];
    const tan = (t) => [
      2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P1[0] - C[0]),
      2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P1[1] - C[1]),
    ];
    const ang = (t) => {
      const [dx, dy] = tan(t);
      return (Math.atan2(dy, dx) * 180) / Math.PI;
    };
    let s = fill(
      ring2(along(P0, C, P1, (t) => 1.4 - 0.7 * t)),
      tone(XIANGSI, 0.3, 1.5),
      { w: W_FINE },
    );
    const leaves = [];
    // 密葉：每個位置一對，葉斜向枝端（貼著橢圓）；最後一對用頂端葉蓋住枝尖
    const ts = [0.2, 0.33, 0.46, 0.59, 0.72, 0.86];
    ts.forEach((t, i) => {
      const [x, y] = at(t);
      const a = ang(t);
      const L = 9.2 - i * 0.5,
        W = 2.9 - i * 0.1;
      leaves.push(
        leafAt(x, y, a + 38 * k, L, W, leafL, leafD, {
          bend: 0.3 * k,
          pow: 0.7,
        }),
      );
      leaves.push(
        leafAt(
          x,
          y,
          a - 40 * k,
          L * 0.85,
          W * 0.9,
          tone(XIANGSI, 0.52, 1.6),
          leafD,
          { bend: -0.3 * k, pow: 0.7 },
        ),
      );
    });
    const [tx, ty] = at(1);
    leaves.push(
      leafAt(tx, ty, ang(1) + 18 * k, 9, 3.4, leafL, leafD, { pow: 0.7 }),
    );
    return s + leaves.join('');
  };

  // ── 金框：外緣、串珠、內緣
  const RX = 20.5,
    RY = 25.5;
  const ringD = ellipseD(RX, RY) + ellipseD(RX - 4.6, RY - 4.6);
  const field = fill(ellipseD(RX - 4.6, RY - 4.6), url('ppl-field'), {
    w: W_EDGE,
  });
  let rim = fill(ringD, url('ppl-gold'), { w: W_EDGE, rule: 'evenodd' });
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + Math.PI / N;
    const x = (RX - 2.3) * Math.cos(a),
      y = (RY - 2.3) * Math.sin(a);
    rim += fill(circle(1.45, x, y), goldL, { w: W_FINE });
    rim += fill(circle(0.5, x - 0.4, y - 0.4), CREAM, { nl: true });
  }

  // ── 側臉（參考圖朝左，所以整組鏡射）
  let head = '';
  const bust =
    'M-9 20.2C-8 15 -3 11.4 3 10.2L10.6 8.8C12 10 13.2 12.4 14 14.8A18.2 23.2 0 0 1 -9 20.2Z';
  head += fill(bust, url('ppl-relief'), { w: W_EDGE });
  head += fill(
    'M3 10.2L10.6 8.8C12 10 13.2 12.4 14 14.8C10.6 13 7 11.4 3 10.2Z',
    reliefS,
    { nl: true },
  );
  const face =
    'M-5.6 12C-5.2 8.6 -5.2 7 -5.4 5.6C-8.4 2.6 -8.4 -9 -3 -13C1 -14.4 5 -13 6.2 -10C6.8 -8.6 7.4 -8 7.8 -7C8.4 -5.6 9.6 -4.6 10.2 -3.4C10.2 -2.6 9.4 -2.4 8.6 -2.2C8.4 -1.4 8.8 -1 9 -0.2C8.6 0.3 8.4 0.6 8.4 1.2C8.8 1.7 8.5 2.4 7.6 2.7C7.8 3.9 7.4 5 6.4 5.8C5.2 6.4 3.6 6.6 2.6 7.2C2.6 8.8 2.8 10.4 3.6 11.8C4.6 13.4 3.2 15 -0.6 15.4C-3 15.2 -5 13.8 -5.6 12Z';
  head += fill(face, url('ppl-relief'), { w: W_EDGE });
  // 下顎與頰的小暗塊、眼窩、唇
  head += fill(
    'M-1.8 3C0 5.4 2.2 6.8 2.8 6.6C2.6 8.6 2.8 10.4 3.4 11.6C0.4 11 -1.8 8.4 -1.8 3Z',
    reliefS,
    { nl: true },
  );
  head += fill(
    'M3.6 -6.6C5 -7.4 6.6 -7.2 7.2 -6.4C5.8 -5.8 4.6 -5.8 3.6 -6.6Z',
    reliefS,
    { nl: true },
  );
  head += fill(
    'M7.4 -0.5C8.4 -0.8 9.1 -0.6 9.1 0.2C8.6 0.8 8 0.9 7.3 0.7Z',
    tone(JIUCHONG, 0.74, 1.3),
    { nl: true },
  );
  // 髮：只蓋頭頂與後腦，前額留給臉；兩三道波紋色塊；圓髻
  const hair =
    'M-8.4 4C-10.6 -4 -9.4 -13 -2.4 -15.4C2.6 -16.2 7 -14 6.8 -10C5.4 -11 3.4 -10.6 1.4 -8.8C-0.6 -7 -1.8 -4.8 -2.4 -2.4C-3 0 -3 2.4 -2.6 4.4C-4.6 3.4 -6.6 3.2 -8.4 4Z';
  head += fill(ellipseD(5.6, 5, -11.4, 1.6), hairC, { w: W_EDGE });
  head += fill(hair, hairC, { w: W_EDGE });
  head += fill(
    'M-6.8 -11.4C-4 -14.6 1 -14.6 5 -12.2C1.6 -12.4 -2 -10.4 -4 -6.6C-5.8 -7.6 -6.8 -9.4 -6.8 -11.4Z',
    hairS,
    { nl: true },
  );
  head += fill(
    'M-8 -4C-7.4 -7.6 -6 -9.8 -4.4 -10.6C-4.6 -7.6 -5.6 -5 -7 -2.6Z',
    hairS,
    { nl: true },
  );
  head += fill(
    'M-3.6 -2C-2.4 -5.6 -0.6 -7.8 1.6 -8.8C1 -6 0 -3.6 -1.6 -0.6Z',
    hairS,
    { nl: true },
  );
  head += fill(ellipseD(3, 2.6, -11.4, 1.2), hairS, { nl: true });
  head += fill(ellipseD(1.2, 1, -12.2, 0.4), hairC, { nl: true });
  // 髮上一朵小粉花
  head += G(
    'translate(-6.4 -10.6) rotate(10)',
    plum(
      3.4,
      url('ppl-plum'),
      tone(BUTTER, 0.8, 1.4),
      tone(BUTTER, 0.9, 1),
      14,
    ),
  );
  head = G('scale(-1 1)', head);

  // ── 緞帶結：壓在金框頂
  const ribbon = G(
    'translate(0 -26)',
    bow(1.05, url('ppl-silk'), silkD, { tailL: 9, tailR: 10 }),
  );

  return (
    g +
    G('translate(0 -6.5)', sprig(1) + sprig(-1)) +
    G('translate(0 -5)', field + head + rim + ribbon)
  );
}
export default { name: '側臉浮雕', draw };
