// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第三輪：經濟＝古錢三枚疊在一起（方孔、凸環、雲紋與珠圈），紅繩打結穿孔、垂穗，後面兩對綠葉；照 Gemini 參考重畫。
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
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, JIUCHONG, KULIAN, ZHUAN, BUTTER, CREAM } = K;

const sq = (h, cx = 0, cy = 0) =>
  `M${f1(cx - h)} ${f1(cy - h)}H${f1(cx + h)}V${f1(cy + h)}H${f1(cx - h)}Z`;

// 古錢：錢心在原點。外輪廓、內緣凸環、雲紋（四向）與珠、方孔加一圈斜角。id 要唯一。
// beads＝true 時外緣內側再加一圈珠
function coin(id, r, o = {}) {
  const rimG = lgrad(
    id + 'r',
    [-r, -r, r, r],
    [
      [0, tone(ZHUAN, 0.5, 1.8)],
      [1, tone(ZHUAN, 0.38, 1.6)],
    ],
  );
  const faceG = rgrad(
    id + 'f',
    [0, 0, r * 0.9, -r * 0.3, -r * 0.35],
    [
      [0, tone(BUTTER, 0.68, 2.3)],
      [0.55, tone(BUTTER, 0.6, 2.4)],
      [1, tone(ZHUAN, 0.5, 1.8)],
    ],
  );
  const dark = tone(ZHUAN, 0.42, 1.6),
    mid = tone(ZHUAN, 0.48, 1.8),
    lite = tone(BUTTER, 0.76, 2.2);
  const ringR = r * 0.84, // 外環內緣
    coreR = r * 0.5; // 方孔外的小圓
  // 雲紋：三瓣如意頭，指向外
  const s = r * 0.066;
  const cloud =
    `M${f1(-3 * s)} ${f1(1.2 * s)}C${f1(-5.4 * s)} ${f1(1.2 * s)} ${f1(-5.4 * s)} ${f1(-2.6 * s)} ${f1(-2.6 * s)} ${f1(-2.6 * s)}` +
    `C${f1(-2.2 * s)} ${f1(-5.4 * s)} ${f1(2.2 * s)} ${f1(-5.4 * s)} ${f1(2.6 * s)} ${f1(-2.6 * s)}` +
    `C${f1(5.4 * s)} ${f1(-2.6 * s)} ${f1(5.4 * s)} ${f1(1.2 * s)} ${f1(3 * s)} ${f1(1.2 * s)}Z`;
  const clouds = [45, 135, 225, 315]
    .map((a) =>
      G(
        `rotate(${a}) translate(0 ${f1(-r * 0.655)})`,
        fill(cloud, mid, { w: W_FINE }) +
          fill(circle(s * 1.1, 0, -s * 0.9), lite, { nl: true }),
      ),
    )
    .join('');
  // 對角四顆珠（有凸線）
  const gems = [0, 90, 180, 270]
    .map((a) => {
      const x = Math.cos((a * Math.PI) / 180) * r * 0.65,
        y = Math.sin((a * Math.PI) / 180) * r * 0.65;
      return fill(circle(r * 0.075, x, y), lite, { w: W_FINE });
    })
    .join('');
  // 外緣珠圈
  let beads = '';
  if (o.beads) {
    const n = 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      beads += fill(
        circle(r * 0.038, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9),
        lite,
        { nl: true },
      );
    }
  }
  const hi = `M${f1(-r * 0.62)} ${f1(-r * 0.35)}A${f1(r * 0.7)} ${f1(r * 0.7)} 0 0 1 ${f1(-r * 0.2)} ${f1(-r * 0.68)}L${f1(-r * 0.12)} ${f1(-r * 0.6)}A${f1(r * 0.6)} ${f1(r * 0.6)} 0 0 0 ${f1(-r * 0.54)} ${f1(-r * 0.3)}Z`;
  return (
    defs(rimG, faceG) +
    fill(circle(r), url(id + 'r')) +
    fill(circle(ringR), url(id + 'f'), { w: W_FINE }) +
    beads +
    clouds +
    gems +
    fill(circle(coreR), dark, { w: W_FINE }) +
    fill(sq(r * 0.36), tone(BUTTER, 0.6, 1.8), { w: W_FINE }) +
    fill(sq(r * 0.25), tone(KULIAN, 0.2, 0.9), { w: W_FINE }) +
    fill(hi, lite, { nl: true })
  );
}

// 一圈繩環（內外各一圈凸線，中間是繩色，空心）
function loop(cx, cy, rx, ry, rot, red, redD) {
  const d = ellipseD(rx, ry, 0, 0) + ellipseD(rx * 0.5, ry * 0.42, 0, 0);
  return G(
    `translate(${f1(cx)} ${f1(cy)}) rotate(${rot})`,
    fill(d, red, { w: W_FINE, rule: 'evenodd' }),
  );
}

function draw() {
  const red = tone(JIUCHONG, 0.46, 3),
    redD = tone(JIUCHONG, 0.32, 2.6),
    redL = tone(JIUCHONG, 0.58, 1.8);
  const leafL = tone(QING, 0.6, 2.2),
    leafD = tone(QING, 0.38, 2.0);
  // 後面的葉：左右各兩片
  const leaves =
    leafAt(-4, -6, -160, 29, 7, leafL, leafD, {
      bend: -2.5,
      serr: 0.04,
      veins: 0,
      pow: 0.7,
    }) +
    leafAt(4, -6, -20, 29, 7, leafL, leafD, {
      bend: 2.5,
      serr: 0.04,
      veins: 0,
      pow: 0.7,
    }) +
    leafAt(-3, -8, -130, 28, 6.5, leafL, leafD, {
      bend: 2.5,
      veins: 0,
      pow: 0.7,
    }) +
    leafAt(3, -8, -50, 28, 6.5, leafL, leafD, {
      bend: -2.5,
      veins: 0,
      pow: 0.7,
    });
  const left = G('translate(-18 10) rotate(-16)', coin('eco-a', 14.5));
  const right = G(
    'translate(19 9) rotate(14)',
    coin('eco-b', 14, { beads: true }),
  );
  const front = G('translate(0 -3) rotate(3)', coin('eco-c', 17.5));
  // 繩：從結往下，兩股進錢孔上緣；孔下緣兩股出來，收到蝴蝶結
  const top = along([0, -25], [0, -14], [0, -3.2], () => 1.0);

  const knot =
    loop(-6.5, -33, 4.6, 2.8, -28, red, redD) +
    loop(6.5, -33, 4.6, 2.8, 28, red, redD) +
    loop(-6.5, -26.5, 4.6, 2.8, 28, red, redD) +
    loop(6.5, -26.5, 4.6, 2.8, -28, red, redD) +
    G(
      'translate(0 -29.8) rotate(45)',
      fill(sq(4.2), red, { w: W_FINE }) +
        fill(sq(2.2), redD, { w: W_FINE }) +
        fill(sq(0.9), redL, { nl: true }),
    );
  // 穗
  const tasG = lgrad(
    'eco-tas',
    [0, 27, 0, 38],
    [
      [0, redL],
      [1, redD],
    ],
  );
  const skirt =
    'M-1.8 26.5L-5 36.6C-4 37.8 -3 37.8 -2 36.8C-1.4 38 -0.6 38 0 37C0.6 38 1.4 38 2 36.8C3 37.8 4 37.8 5 36.6L1.8 26.5Z';
  const tassel =
    defs(tasG) +
    fill(skirt, url('eco-tas'), { w: W_FINE }) +
    line('M-0.9 29.5L-2.4 36.2M0.9 29.5L2.4 36.2M0 29L0 36.4', W_FINE) +
    fill('M-2.3 24.6L-2.8 27.6L2.8 27.6L2.3 24.6Z', tone(BUTTER, 0.74, 2.0), {
      w: W_FINE,
    }) +
    fill(ellipseD(2.2, 1.7, 0, 24.2), red, { w: W_FINE });
  return (
    leaves +
    left +
    right +
    front +
    fill(ring2(top), red, { w: W_FINE }) +
    knot +
    tassel +
    G('translate(0 20.5)', bow(0.62, red, redD, { tailL: 3, tailR: 3 }))
  );
}
export default { name: '古錢', draw };
