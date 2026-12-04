// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第三輪：社會＝七個沒有臉的小人手牽手圍成一圈（俯視像花環），圈外是葉枝與五瓣小花。照 Gemini 參考圖畫；題材沿用第一輪，實物花磚沒有先例，可以換。
import {
  K,
  G,
  fill,
  lgrad,
  rgrad,
  url,
  defs,
  circle,
  ellipseD,
  leafAt,
  along,
  ring2,
  f1,
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;

const N = 7;
const RB = 22; // 小人身體中心的半徑
const RH = 23.75; // 兩隻手相握處的半徑
const D = Math.PI / N; // 半個間隔
const rad = (d) => (d * Math.PI) / 180;

// 每個小人一種釉色：[亮、本色、暗]
const GLAZE = [
  [tone(ZHUAN, 0.5, 2.8), tone(ZHUAN, 0.4, 2.8), tone(ZHUAN, 0.28, 2.0)], // 紅褐
  [CREAM, tone(BUTTER, 0.92, 0.75), tone(BUTTER, 0.78, 1.2)], // 奶白
  [tone(ZHUAN, 0.72, 3.0), tone(ZHUAN, 0.62, 3.2), tone(ZHUAN, 0.48, 2.6)], // 橘
  [tone(BUTTER, 0.88, 1.5), tone(BUTTER, 0.8, 1.8), tone(BUTTER, 0.76, 2.0)], // 奶油黃
  [tone(QING, 0.62, 2.0), tone(QING, 0.52, 2.1), tone(QING, 0.38, 1.7)], // 青綠
  [
    tone(JIUCHONG, 0.8, 1.4),
    tone(JIUCHONG, 0.7, 1.7),
    tone(JIUCHONG, 0.56, 1.7),
  ], // 粉
  [tone(ZHUAN, 0.74, 2.4), tone(ZHUAN, 0.64, 2.5), tone(ZHUAN, 0.5, 2.1)], // 淺橘
];

// 五瓣小花（只有整朵一圈外輪廓，花心一點，不畫瓣縫）
function bloom(r, paint, heart, rot = 0) {
  const pc = 0.52 * r,
    pr = 0.5 * r;
  const ang = (i) => ((rot + i * 72 - 90) * Math.PI) / 180;
  const c36 = Math.cos(Math.PI / 5);
  const t = pc * c36 + Math.sqrt((pc * c36) ** 2 - (pc * pc - pr * pr));
  const X = (i) => {
    const b = ang(i) + Math.PI / 5;
    return `${f1(t * Math.cos(b))} ${f1(t * Math.sin(b))}`;
  };
  let d = `M${X(4)}`;
  for (let i = 0; i < 5; i++) d += `A${f1(pr)} ${f1(pr)} 0 0 1 ${X(i)}`;
  d += 'Z';
  return (
    fill(d, paint, { w: W_FINE }) + fill(circle(r * 0.3), heart, { w: W_FINE })
  );
}

function draw() {
  const grads = GLAZE.map(([hi, mid, lo], i) =>
    rgrad(
      `soc-b${i}`,
      [-1.6, -1.5, 11],
      [
        [0, hi],
        [0.5, mid],
        [1, lo],
      ],
    ),
  );
  const g = defs(
    ...grads,
    rgrad(
      'soc-head',
      [-1.1, -10, 5],
      [
        [0, CREAM],
        [0.55, tone(BUTTER, 0.95, 0.4)],
        [1, tone(BUTTER, 0.84, 0.85)],
      ],
    ),
    rgrad(
      'soc-bead',
      [-0.5, -0.5, 2.4],
      [
        [0, tone(BUTTER, 0.95, 0.7)],
        [1, tone(BUTTER, 0.82, 1.2)],
      ],
    ),
    rgrad(
      'soc-or',
      [-0.6, -0.8, 3.6],
      [
        [0, tone(ZHUAN, 0.8, 1.6)],
        [0.6, tone(ZHUAN, 0.66, 1.9)],
        [1, tone(ZHUAN, 0.54, 1.7)],
      ],
    ),
    rgrad(
      'soc-pk',
      [-0.6, -0.8, 3.6],
      [
        [0, tone(JIUCHONG, 0.94, 0.5)],
        [0.6, tone(JIUCHONG, 0.82, 0.85)],
        [1, tone(JIUCHONG, 0.68, 1.1)],
      ],
    ),
    rgrad(
      'soc-wh',
      [-0.6, -0.8, 3.6],
      [
        [0, CREAM],
        [0.6, tone(BUTTER, 0.95, 0.4)],
        [1, tone(BUTTER, 0.86, 0.7)],
      ],
    ),
  );
  const heartC = tone(BUTTER, 0.86, 1.2);
  const twigC = tone(ZHUAN, 0.32, 0.7);
  const leafL = tone(QING, 0.84, 0.75),
    leafD = tone(QING, 0.58, 1.25);

  // 一個小人：頭朝外（-y），原點在身體中心
  const person = (k) => {
    const a = 90 + (k * 360) / N;
    const px = RB * Math.cos(rad(a)),
      py = RB * Math.sin(rad(a));
    const lx = RH * Math.sin(D),
      ly = -(RH * Math.cos(D) - RB);
    const body = url(`soc-b${k}`);
    const arm = (s) =>
      fill(
        ring2(
          along(
            [s * 2.8, -3.6],
            [s * 7, -3.8],
            [s * lx, ly],
            (t) => 2.4 - 0.4 * t,
          ),
        ),
        body,
        { w: W_FINE },
      );
    const torso = fill(
      'M-2.2 -5.6H2.2Q3.4 -5.4 3.7 -4.2L3.9 3.2L4.9 7Q5.1 8.2 3.9 8.2H2.6Q1.3 8.2 1.1 7L0 4.4L-1.1 7Q-1.3 8.2 -2.6 8.2H-3.9Q-5.1 8.2 -4.9 7L-3.9 3.2L-3.7 -4.2Q-3.4 -5.4 -2.2 -5.6Z',
      body,
      { w: W_EDGE },
    );
    const shine = fill(ellipseD(0.7, 2.2, -1.5, -1.4), GLAZE[k][0], {
      nl: true,
    });
    const head =
      fill(circle(3.4, 0, -8.4), url('soc-head'), { w: W_EDGE }) +
      fill(ellipseD(1.0, 0.75, -1.2, -9.8), CREAM, { nl: true });
    return G(
      `translate(${f1(px)} ${f1(py)}) rotate(${f1(a + 90)})`,
      arm(-1) + arm(1) + torso + shine + head,
    );
  };

  // 相握處的小珠
  const bead = (k) => {
    const ja = 90 + ((k + 0.5) * 360) / N;
    return G(
      `translate(${f1(RH * Math.cos(rad(ja)))} ${f1(RH * Math.sin(rad(ja)))})`,
      fill(circle(1.75), url('soc-bead'), { w: W_FINE }),
    );
  };

  // 圈外的葉枝：原點在圈外，-y 朝外
  const sprig = (k, variant) => {
    const ja = 90 + ((k + 0.5) * 360) / N;
    const R = variant === 'top' ? 32 : variant === 'side' ? 32 : 31;
    const x = R * Math.cos(rad(ja)),
      y = R * Math.sin(rad(ja));
    const L = (px, py, ang, len, wid, o = {}) =>
      leafAt(px, py, ang, len, wid, leafL, leafD, {
        w: W_FINE,
        rib: false,
        veins: 0,
        pow: 0.7,
        ...o,
      });
    let s = '';
    if (variant === 'top') {
      // 一朵橘花，兩邊各兩片葉成弧，尾端一顆小珠
      for (const m of [-1, 1]) {
        s += G(`scale(${m} 1)`, L(2.2, -0.4, -28, 8, 2.1, { bend: 0.8 }));
        s += G(`scale(${m} 1)`, L(2.8, 2.4, 10, 9.5, 2.2, { bend: 1.2 }));
        s += G(
          `scale(${m} 1)`,
          fill(circle(1.35, 13.2, 7.2), url('soc-wh'), { w: W_FINE }),
        );
      }
      s += bloom(3.3, url('soc-or'), heartC, 8);
    } else if (variant === 'side') {
      // 深色細枝帶一朵花，兩三片葉
      const t = along([0, 5], [1.4, 0], [-1, -6.5], (u) => 0.75 - 0.3 * u);
      s += fill(ring2(t), twigC, { w: W_FINE });
      s += L(-0.4, 1.4, -142, 7.5, 2, { bend: -0.8 });
      s += L(0.4, -1.2, -42, 7.5, 2, { bend: 0.8 });
      s += G('translate(-1 -7.6)', bloom(3.2, url('soc-or'), heartC, 20));
    } else if (variant === 'pink') {
      s += L(-1.6, 1.2, 150, 7, 2, { bend: -0.6 });
      s += L(1.6, 1.2, 30, 7, 2, { bend: 0.6 });
      s += G('translate(0 -1.4)', bloom(3.5, url('soc-pk'), heartC, 0));
    } else {
      s += L(-1.2, 1.8, 160, 6.5, 1.9, { bend: -0.6 });
      s += L(1.2, 1.8, 20, 6.5, 1.9, { bend: 0.6 });
      s += G(
        'translate(0 -1)',
        bloom(3, url('soc-wh'), tone(ZHUAN, 0.66, 1.9), 36),
      );
    }
    return G(`translate(${f1(x)} ${f1(y)}) rotate(${f1(ja + 90)})`, s);
  };

  // 小人 k 在 90+k*51.4°（k=0 在底）；第 k 個相握處在 90+(k+0.5)*51.4°，k=3 正好在最上面
  let out = g;
  for (let k = 0; k < N; k++)
    out += sprig(
      k,
      ['white', 'side', 'pink', 'top', 'pink', 'side', 'white'][k],
    );
  for (let k = 0; k < N; k++) out += person(k);
  for (let k = 0; k < N; k++) out += bead(k);
  return out;
}
export default { name: '圍成一圈', draw };
