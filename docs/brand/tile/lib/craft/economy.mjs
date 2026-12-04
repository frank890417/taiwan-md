// 經濟：古錢三枚疊在一起，紅繩穿孔、打結、垂穗；後面一對葉。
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
  bow,
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } = K;

const sq = (h, cx = 0, cy = 0) =>
  `M${f1(cx - h)} ${f1(cy - h)}H${f1(cx + h)}V${f1(cy + h)}H${f1(cx - h)}Z`;
const rect = (x, y, w, h) =>
  `M${f1(x)} ${f1(y)}H${f1(x + w)}V${f1(y + h)}H${f1(x)}Z`;

// 一枚古錢：原點是錢心，半徑 r。id 要唯一。sy＝壓扁（斜放）
function coin(id, r, o = {}) {
  const hi = tone(BUTTER, 0.88, 2.2),
    mid = tone(BUTTER, 0.82, 1.9);
  const rimG = lgrad(
    id + 'r',
    [-r, -r, r, r],
    [
      [0, tone(BUTTER, 0.9, 1.6)],
      [0.5, tone(BUTTER, 0.78, 2.4)],
      [1, tone(ZHUAN, 0.52, 1.3)],
    ],
  );
  const faceG = rgrad(
    id + 'f',
    [0, 0, r * 0.95, -r * 0.3, -r * 0.35],
    [
      [0, tone(BUTTER, 0.95, 1.2)],
      [0.55, tone(BUTTER, 0.82, 2.4)],
      [1, tone(ZHUAN, 0.64, 1.4)],
    ],
  );
  const hole = r * 0.27,
    inner = r * 0.42;
  const ink = tone(ZHUAN, 0.46, 1.1),
    ink2 = tone(ZHUAN, 0.58, 1.2);
  // 錢文的位置改放菱形花飾：第一版用小色塊拼「字形」，讀出來像「千」「卜」，假字不能上識別（12/04 主 session 驗收）
  const lz = (cy, h, w, c) =>
    `M0 ${f1(cy - h)}L${f1(w)} ${f1(cy)}L0 ${f1(cy + h)}L${f1(-w)} ${f1(cy)}Z`;
  const glyph = (rot) =>
    G(
      `rotate(${rot})`,
      fill(lz(-r * 0.63, r * 0.15, r * 0.1), ink, { nl: true }) +
        fill(lz(-r * 0.63, r * 0.07, r * 0.045), ink2, { nl: true }) +
        fill(circle(r * 0.04, -r * 0.17, -r * 0.63), ink, { nl: true }) +
        fill(circle(r * 0.04, r * 0.17, -r * 0.63), ink, { nl: true }),
    );
  const specks = (
    o.specks ?? [
      [0.62, 0.45],
      [-0.55, 0.58],
      [0.7, -0.35],
      [-0.66, -0.4],
      [0.1, 0.8],
      [-0.2, -0.82],
    ]
  )
    .map(([x, y], i) =>
      fill(
        circle(r * (0.035 + 0.01 * (i % 3)), x * r, y * r),
        tone(QING, 0.66, 0.9),
        { nl: true },
      ),
    )
    .join('');
  return (
    defs(rimG, faceG) +
    fill(circle(r), url(id + 'r')) +
    fill(circle(r * 0.88), hi, { w: W_FINE }) +
    fill(circle(r * 0.84), url(id + 'f'), { nl: true }) +
    glyph(0) +
    glyph(90) +
    glyph(180) +
    glyph(270) +
    fill(sq(inner), tone(ZHUAN, 0.7, 1.1), { w: W_FINE }) +
    fill(sq(inner * 0.86), tone(BUTTER, 0.9, 1.5), { nl: true }) +
    fill(sq(hole), tone(KULIAN, 0.2, 0.9), { w: W_FINE }) +
    specks
  );
}

function draw() {
  const red = tone(JIUCHONG, 0.6, 1.3),
    redD = tone(JIUCHONG, 0.44, 1.2),
    redL = tone(JIUCHONG, 0.76, 1.0);
  const leafL = tone(QING, 0.68, 0.9),
    leafD = tone(QING, 0.46, 1.0);
  // 後面的葉：一對
  const leaves =
    leafAt(-2, -16, -122, 24, 5, leafL, leafD, {
      bend: -2.5,
      serr: 0.1,
      veins: 3,
    }) +
    leafAt(2, -16, -58, 24, 5, leafL, leafD, {
      bend: 2.5,
      serr: 0.1,
      veins: 3,
    });
  const backL = G(
    'translate(-23 -3) rotate(-20) scale(1 0.9)',
    coin('eco-a', 17, {
      specks: [
        [0.6, 0.5],
        [-0.5, 0.6],
        [0.7, -0.3],
      ],
    }),
  );
  const backR = G(
    'translate(25 2) rotate(18) scale(1 0.88)',
    coin('eco-b', 16.5, {
      specks: [
        [-0.6, 0.45],
        [0.55, 0.6],
        [-0.7, -0.35],
      ],
    }),
  );
  const front = G('translate(0 1)', coin('eco-c', 22));
  // 繩：從前面錢孔穿出，垂到結
  const cord = along([0, 3], [-1.2, 14], [0, 23], () => 1.3);
  const cordBack = along([0, 1], [3, -8], [14, -17], () => 0.8);
  // 穗
  const tasG = lgrad(
    'eco-tas',
    [0, 33, 0, 49],
    [
      [0, redL],
      [1, redD],
    ],
  );
  const strands = [-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4]
    .map((dx) =>
      fill(
        `M${f1(dx * 0.3)} 36L${f1(dx * 1.0 - 0.8)} 46.5L${f1(dx * 1.0 + 0.8)} 46.5L${f1(dx * 0.3 + 0.6)} 36Z`,
        (dx * 10) % 2 === 0 && Math.abs(dx) % 3.6 < 0.1 ? redD : red,
        { nl: true },
      ),
    )
    .join('');
  const tassel = G(
    'translate(0 -9.5)',
    defs(tasG) +
      strands +
      fill(
        'M-4 33C-4.4 36 -3.6 37.6 -2 37.8L2 37.8C3.6 37.6 4.4 36 4 33Z',
        tone(BUTTER, 0.86, 1.4),
        { w: W_FINE },
      ) +
      fill('M-2.4 30.6C-2 32 -1.4 32.8 0 32.8C1.4 32.8 2 32 2.4 30.6Z', red, {
        nl: true,
      }) +
      fill(ellipseD(2.2, 1.5, 0, 32), red, { w: W_FINE }),
  );
  return (
    leaves +
    backL +
    backR +
    front +
    fill(ring2(cord), red, { w: W_FINE }) +
    tassel +
    G('translate(0 23.5)', bow(0.75, red, redD, { tailL: 3, tailR: 4 }))
  );
}
export default { name: '古錢', draw };
