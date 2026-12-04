// 主題磚第二輪：人物＝側臉浮雕胸針（橢圓金框串珠、貝殼粉底、奶油浮雕側臉盤髻插花），頂上緞帶結，兩側月桂枝。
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
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;

function draw() {
  const gold = tone(BUTTER, 0.8, 1.1),
    goldD = tone(BUTTER, 0.77, 1.3),
    goldL = tone(BUTTER, 0.95, 0.6);
  const relief = tone(BUTTER, 0.96, 0.35),
    reliefS = tone(BUTTER, 0.84, 0.9),
    hairC = tone(BUTTER, 0.79, 1.0);
  const silk = tone(JIUCHONG, 0.6, 1.0),
    silkD = tone(JIUCHONG, 0.44, 1.0);

  const g = defs(
    lgrad(
      'ppl-gold',
      [-20, -26, 20, 26],
      [
        [0, goldL],
        [0.35, gold],
        [0.7, goldD],
        [1, gold],
      ],
    ),
    rgrad(
      'ppl-field',
      [0, -3, 24, -4, -6],
      [
        [0, tone(JIUCHONG, 0.92, 0.28)],
        [0.6, tone(JIUCHONG, 0.86, 0.45)],
        [1, tone(JIUCHONG, 0.76, 0.7)],
      ],
    ),
    lgrad(
      'ppl-relief',
      [-8, -14, 10, 15],
      [
        [0, CREAM],
        [0.6, relief],
        [1, tone(BUTTER, 0.9, 0.6)],
      ],
    ),
    rgrad(
      'ppl-plum',
      [0, 0, 3],
      [
        [0, tone(JIUCHONG, 0.74, 0.8)],
        [0.6, tone(JIUCHONG, 0.9, 0.4)],
        [1, CREAM],
      ],
    ),
  );

  // ── 月桂枝：沿橢圓外側彎上來
  const sprig = (k) => {
    const P0 = [1 * k, 27.8],
      C = [27 * k, 30],
      P1 = [27.5 * k, -8];
    const at = (t) => [
      (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P1[0],
      (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P1[1],
    ];
    const tan = (t) => [
      2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P1[0] - C[0]),
      2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P1[1] - C[1]),
    ];
    let s = fill(
      ring2(along(P0, C, P1, (t) => 0.85 - 0.5 * t)),
      tone(QING, 0.4, 0.8),
      { w: W_FINE },
    );
    const leaves = [];
    for (let i = 0; i < 7; i++) {
      const t = 0.1 + i * 0.125;
      const [x, y] = at(t),
        [dx, dy] = tan(t);
      const a = (Math.atan2(dy, dx) * 180) / Math.PI;
      const L = 8.2 - i * 0.35,
        W = 2.5 - i * 0.08;
      leaves.push(
        leafAt(
          x,
          y,
          a + 46 * k,
          L,
          W,
          tone(QING, 0.74, 0.9),
          tone(QING, 0.46, 1),
          { bend: 0.5 * k, pow: 0.7, w: 0.5 },
        ),
      );
      leaves.push(
        leafAt(
          x,
          y,
          a - 46 * k,
          L * 0.9,
          W * 0.9,
          tone(QING, 0.66, 0.9),
          tone(QING, 0.42, 1),
          { bend: -0.5 * k, pow: 0.7, w: 0.5 },
        ),
      );
    }
    // 頂端一片
    const [tx, ty] = at(1),
      [tdx, tdy] = tan(1);
    leaves.push(
      leafAt(
        tx,
        ty,
        (Math.atan2(tdy, tdx) * 180) / Math.PI,
        7,
        2.3,
        tone(QING, 0.74, 0.9),
        tone(QING, 0.46, 1),
        { pow: 0.7, w: 0.5 },
      ),
    );
    // 小紅果
    const berries = [0.3, 0.55, 0.8]
      .map((t) => {
        const [x, y] = at(t);
        return fill(
          circle(1.1, x - 1.6 * k, y + 1),
          tone(JIUCHONG, 0.58, 1.1),
          { w: W_FINE },
        );
      })
      .join('');
    return s + leaves.join('') + berries;
  };

  // ── 金框：外緣、串珠、內緣
  const RX = 20.5,
    RY = 25.5;
  let frame = fill(ellipseD(RX, RY), url('ppl-gold'), { w: 0.9 });
  frame += fill(ellipseD(RX - 3.4, RY - 3.4), goldD, { w: W_FINE });
  const N = 38;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const x = (RX - 1.7) * Math.cos(a),
      y = (RY - 1.7) * Math.sin(a);
    frame += fill(circle(1.05, x, y), goldL, { w: W_FINE });
    frame += fill(circle(0.38, x - 0.3, y - 0.3), CREAM, { nl: true });
  }
  frame += fill(ellipseD(RX - 3.4, RY - 3.4), goldD, { w: 0.7 });
  frame += fill(ellipseD(RX - 4.6, RY - 4.6), url('ppl-field'), { w: W_FINE });

  // ── 側臉（朝右）
  const skin =
    'M-6 15.8C-5.2 11 -5 9 -5.4 6.4C-8.4 3 -8.2 -9 -3 -13C1 -14.4 5 -13 6.2 -10C6.6 -8.6 7.2 -8 7.6 -7.2C8.2 -5.8 9 -4.6 9.6 -3.6C9.8 -3 9.2 -2.6 8.2 -2.4C8.1 -1.6 8.5 -1.2 8.7 -0.6C8.3 0 8.1 0.3 8.1 0.8C8.5 1.3 8.2 1.9 7.5 2.2C7.6 3.3 7.3 4.4 6.4 5.2C5 6 3.4 6.2 2.6 6.8C2.6 8.6 2.9 10.4 3.6 11.8C6.6 12.4 9.6 12.6 11 12.2C8.8 17 -1 18.6 -6 15.8Z';
  let head = fill(skin, url('ppl-relief'), { w: W_EDGE0() });
  head += fill(
    'M2.6 6.8C2.6 8.6 2.9 10.4 3.6 11.8C6.6 12.4 9.6 12.6 11 12.2C8 11.2 5.6 9.6 4.2 7.2Z',
    reliefS,
    { nl: true },
  );
  head += fill(
    'M6.4 5.2C5 6 3.4 6.2 2.6 6.8C3.6 6.8 5.4 6.4 6.6 4.6Z',
    reliefS,
    { nl: true },
  );
  head += fill('M-6 12C-2 15 4 14.6 9.8 13C8 16.4 -1 18 -6 15.8Z', reliefS, {
    nl: true,
  });
  // 眼睫與眉：兩小塊
  head += fill(
    'M3.8 -6.6C5 -7.2 6.4 -7 7 -6.4C5.8 -6.2 4.8 -6 3.8 -6.6Z',
    reliefS,
    { nl: true },
  );
  head += fill(
    'M3.4 -9C4.8 -9.8 6.2 -9.6 7 -9C5.6 -9.2 4.6 -8.8 3.4 -9Z',
    reliefS,
    { nl: true },
  );
  head += fill(
    'M7.3 -0.2C8 -0.5 8.6 -0.4 8.7 0.2C8.3 0.6 7.8 0.8 7.2 0.6Z',
    tone(JIUCHONG, 0.72, 0.9),
    { nl: true },
  );
  // 髮：蓋頭頂與後腦，髮際到耳前
  const hair =
    'M-8.4 4C-11 -4 -9.2 -13.6 -2 -15.6C3 -16.4 7.4 -13.6 6.8 -9.6C5 -11 3 -10.8 1 -9C-1 -7 -2 -5 -2.6 -2.4C-3.2 0 -3.2 2 -2.8 4.4C-4.6 3.4 -6.2 3.2 -8.4 4Z';
  head += fill(hair, hairC, { w: W_EDGE0() });
  head += fill(
    'M-6 -13C-3 -15 1 -15 4.4 -13.2C1 -13 -2 -11.5 -4.4 -8.6C-5.6 -10 -6 -11.6 -6 -13Z',
    tone(BUTTER, 0.94, 0.5),
    { nl: true },
  );
  head += line(
    'M-4 -3C-3.2 -7 -1 -10 2 -11.2M-6.4 0C-6 -5 -4.6 -9 -2 -12M-8 -3C-7.6 -8 -6 -12 -3 -14.4M0 -13.8C2 -13.6 4 -12.6 5.2 -11',
    0.4,
  );
  // 盤髻（後腦下方）
  head += fill(ellipseD(4.6, 4, -10.2, 0.6), hairC, { w: W_EDGE0() });
  head += fill(ellipseD(2.4, 1.6, -11, -0.6), tone(BUTTER, 0.94, 0.5), {
    nl: true,
  });
  head += line(
    'M-13.4 1.6C-11 3.6 -8.6 3.4 -6.8 2M-13 -0.6C-11 1 -9 1 -7.4 0',
    0.4,
  );
  // 髮上插花
  head += G(
    'translate(-5.6 -12.2) rotate(10)',
    plum(
      3.4,
      url('ppl-plum'),
      tone(JIUCHONG, 0.58, 1),
      tone(BUTTER, 0.9, 0.8),
      14,
    ),
  );
  head += leafAt(
    -6.8,
    -11,
    190,
    4,
    1.3,
    tone(QING, 0.74, 0.9),
    tone(QING, 0.46, 1),
    { w: 0.4 },
  );

  // ── 緞帶結：壓在金框頂
  const knot = G(
    'translate(0 28.8)',
    fill(ellipseD(2.6, 2, 0, 0), silk, { w: W_FINE }) +
      fill('M-1 1.6C-2.4 4.6 -3.4 6 -4.6 7L-1.4 6.4L0 4.4Z', silkD, {
        w: W_FINE,
      }) +
      fill('M1 1.6C2.4 4.6 3.4 6 4.6 7L1.4 6.4L0 4.4Z', silk, { w: W_FINE }),
  );
  const ribbon = G(
    'translate(0 -26.8)',
    bow(1.05, silk, silkD, { tailL: 6, tailR: 7 }),
  );

  return (
    g +
    G('translate(0 -3)', sprig(1) + sprig(-1)) +
    G('translate(0 -3.5)', frame + head + ribbon) +
    G('translate(0 -3)', knot)
  );
}
function W_EDGE0() {
  return 0.8;
}
export default { name: '側臉浮雕', draw };
