// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：溫泉＝石頭圍出的一池淡青溫泉水，水面升起三縷蒸氣，右上方垂進來一枝兩片葉子。
// 相思底。不畫人、不畫木桶與楓葉（參考 t08 那一組偏日式），不畫溫泉符號 ♨。
// 照 Gemini 參考 t08 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫。
// 對應手冊封面花磚牆、文章 Geography/北投溫泉街。
import {
  K,
  G,
  fill,
  lgrad,
  url,
  defs,
  leafAt,
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, XIANGSI, ZHUAN, CREAM } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = -1,
  DY = 0;

const pt = (x, y) => `${f1(x)} ${f1(y)}`;
// 固定的偽亂數（同一顆石頭每次畫出來一樣）
const rnd = (s) => {
  const v = Math.sin(s * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
// 閉合的平滑曲線（Catmull-Rom 轉三次貝茲）
const closed = (P) => {
  const n = P.length;
  let d = 'M' + pt(...P[0]);
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n],
      p1 = P[i],
      p2 = P[(i + 1) % n],
      p3 = P[(i + 2) % n];
    d += `C${pt(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)} ${pt(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)} ${pt(...p2)}`;
  }
  return d + 'Z';
};
// 水池的外形：橢圓上取 n 點、每點半徑抖一點（石頭改用下面的 rockR／rockAt）
const blob = (
  cx,
  cy,
  rx,
  ry,
  seed,
  { n = 9, amp = 0.12, flat = 1, a0 = 0 } = {},
) =>
  closed(
    Array.from({ length: n }, (_, i) => {
      const a = a0 + (i / n) * 2 * Math.PI,
        j = 1 + amp * (2 * rnd(seed + i) - 1),
        s = Math.sin(a);
      return [cx + rx * j * Math.cos(a), cy + ry * j * s * (s > 0 ? flat : 1)];
    }),
  );
// 開放的帶子：沿一串控制點（Catmull-Rom）取中線，寬度隨 t 變
const ribbon = (P, wid, n = 10) => {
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
      c.push(
        [0, 1].map(
          (j) =>
            0.5 *
            (2 * p1[j] +
              (-p0[j] + p2[j]) * t +
              (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
              (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3),
        ),
      );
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
    const w = wid(i / (c.length - 1));
    up.push([p[0] - (dy / L) * w, p[1] + (dx / L) * w]);
    lo.push([p[0] + (dy / L) * w, p[1] - (dx / L) * w]);
  });
  return 'M' + [...up, ...lo.reverse()].map((q) => pt(...q)).join('L') + 'Z';
};

// 水池：壓扁的橢圓（斜看），中心與半徑
const POOL = { cx: 0, cy: 4, rx: 27, ry: 11.5 };

// 石頭的外形：半徑隨角度起伏（三道正弦疊起來），下半壓扁（石頭坐在地上）
const rockR = (seed) => {
  const ph = [1, 2, 3].map((k) => rnd(seed * 7 + k) * 6.283);
  return (a) =>
    1 +
    0.1 * Math.sin(2 * a + ph[0]) +
    0.07 * Math.sin(3 * a + ph[1]) +
    0.05 * Math.sin(5 * a + ph[2]);
};
const rockAt = (x, y, rx, ry, r, a, k = 1, flat = 0.7) => {
  const s = Math.sin(a);
  return [
    x + rx * k * r(a) * Math.cos(a),
    y + ry * k * r(a) * s * (s > 0 ? flat : 1),
  ];
};

// 石頭：[x, y, rx, ry, 色系, seed]。後排被水蓋住下半、前排大塊壓住水邊；畫的順序就是陣列順序（後面的蓋前面的）
// 第九輪以前一圈十一顆差不多大的鵝卵石，排成一圈容易讀成花圈、項鍊（重複的小單位，坑 4）：
// 減到八顆，大小差兩倍以上（前左一塊長石板、前右一顆大石、左邊一顆高的、中間後面一顆小的）
const ROCKS_BACK = [
  [-16, -7.5, 11.5, 6.5, 'cool', 1],
  [2.5, -10, 6.5, 4, 'warm', 2],
  [17, -7, 10, 6, 'warm', 3],
];
// 左右兩顆往內收：第十一輪左邊那顆的凸線碰到左邊花苞的尖端，整組（含凸線）收在 ±35 以內
const ROCKS_SIDE = [
  [-27, 4, 6.5, 9.5, 'warm', 5],
  [27.5, 1.5, 6, 7.5, 'cool', 6],
];
const ROCKS_FRONT = [
  [-15, 16.5, 15, 7, 'cool', 7],
  [15, 15.5, 12, 8, 'warm', 9],
  [1.5, 22.5, 8, 4.6, 'warm', 8],
];

function draw() {
  const grads = [];
  // 一顆石頭：整顆暗一階，上半一塊亮的頂面（往內縮一圈，留暗邊才看得出厚度）
  const rock = ([x, y, rx, ry, hue, s]) => {
    const C = hue === 'warm' ? ZHUAN : LANQUE,
      k = hue === 'warm' ? 0.17 : 0.05;
    const id = `tr-hot-spring-rock${s}`;
    grads.push(
      lgrad(
        id,
        [x - rx * 0.7, y - ry, x + rx * 0.6, y + ry],
        [
          [0, tone(C, 0.76, k)],
          [1, tone(C, 0.64, k * 1.2)],
        ],
      ),
    );
    const r = rockR(s);
    const body = Array.from({ length: 11 }, (_, i) =>
      rockAt(x, y, rx, ry, r, (i / 11) * 6.283 + 0.2),
    );
    // 頂面：上緣沿著石頭外形（縮 0.84），下緣一道斜斜的轉折
    const top = [];
    for (let i = 0; i <= 6; i++)
      top.push(
        rockAt(x, y, rx, ry, r, Math.PI * (1.12 + (0.76 * i) / 6), 0.84),
      );
    top.push(
      [x + rx * 0.5, y + ry * (0.05 + 0.2 * rnd(s + 0.5))],
      [x - rx * 0.1, y + ry * (0.22 + 0.15 * rnd(s + 0.7))],
      [x - rx * 0.62, y + ry * 0.12],
    );
    // 大石頭多一個側面（右下，介於頂面與暗邊之間），面分出三階明暗
    let side = '';
    if (rx >= 10) {
      const sp = [];
      for (let i = 0; i <= 4; i++)
        sp.push(rockAt(x, y, rx, ry, r, -0.25 + (1.05 * i) / 4, 0.86));
      sp.push([x + rx * 0.12, y + ry * 0.42], [x + rx * 0.3, y + ry * 0.12]);
      side = fill(closed(sp), tone(C, 0.6, k * 1.25), { w: W_FINE });
    }
    return (
      fill(closed(body), tone(C, 0.48, k * 1.3)) +
      fill(closed(top), url(id), { w: W_FINE }) +
      side
    );
  };

  grads.push(
    // 水：池子後半（靠後排石頭、蒸氣冒出來的地方）深一階，往前漸亮。
    // 第八輪以前是中心亮的放射漸層，蒸氣的根落在淺水上，奶油色疊淡青糊成一片（坑 3／5）
    // 第十輪在水面前半加一道亮的倒影，倒影的凸線橫過池面讀成一條水位線（像杯子裡的水），拿掉
    lgrad(
      'tr-hot-spring-water',
      [0, POOL.cy - POOL.ry, 0, POOL.cy + POOL.ry * 0.9],
      [
        [0, tone(QING, 0.7, 0.95)],
        [0.45, tone(QING, 0.8, 0.75)],
        [1, tone(QING, 0.88, 0.55)],
      ],
    ),
    lgrad(
      'tr-hot-spring-steam',
      [0, 2, 0, -36],
      [
        // 凸線是 CREAM（明度 0.96），蒸氣的填色壓到 0.9 上下、往上偏青：
        // 第十一輪以前填色 0.96 跟凸線同色，烘出來可能讀成兩道凸線夾空心（坑 5）
        [0, tone(CREAM, 0.9, 1.8)],
        [0.5, tone(QING, 0.89, 0.22)],
        [1, tone(QING, 0.85, 0.4)],
      ],
    ),
  );

  const back = ROCKS_BACK.map(rock).join('');
  const water = fill(
    blob(POOL.cx, POOL.cy, POOL.rx, POOL.ry, 77, { n: 12, amp: 0.05 }),
    url('tr-hot-spring-water'),
  );
  const side = ROCKS_SIDE.map(rock).join('');
  const front = ROCKS_FRONT.map(rock).join('');

  // ── 三縷蒸氣：高矮、間距、彎法都不一樣，一起往左上飄（三條等寬等距、中間最高的波浪＝♨ 符號，不能畫成那樣）──
  // 從池子後半冒出來，壓在後排石頭前面；水面上只露一小截根（奶油色疊淡青會糊成一片，坑 3／5）
  // 寬度：根部從細長到全寬、中段等寬、最上面三成收尖。
  //   第四輪中段鼓起來 → 最高那縷讀成象鼻、矮的兩縷讀成白色的塊；第五輪根部平切、擺幅小 → 三根白柱子立在水裡
  const puff = (wmax) => (t) =>
    Math.max(
      0.4,
      wmax *
        (0.3 + 0.7 * Math.min(1, t / 0.22)) *
        Math.min(1, Math.pow((1 - t) / 0.35, 0.8)),
    );
  const steamC = url('tr-hot-spring-steam');
  // 一縷：從 (x0, y0) 往上 H，整體斜 lean，左右擺 A、擺 f 個來回、起始相位 ph
  const wisp = ({ x0, y0, H, lean, A, f, ph, w }) => {
    const P = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      P.push([
        x0 +
          lean * H * t +
          A * Math.sin(2 * Math.PI * f * t + ph) * Math.min(1, t / 0.15),
        y0 - H * t,
      ]);
    }
    return fill(ribbon(P, puff(w), 6), steamC);
  };
  // 第七輪左、中兩縷的根交叉成 V（讀成一對角）：相位錯開，根部先往兩邊分
  const steam =
    // 最高的一縷：左邊，先往左擺，三道彎往左上飄
    wisp({
      x0: -11,
      y0: -2,
      H: 34,
      lean: -0.12,
      A: 3.2,
      f: 1.5,
      ph: Math.PI,
      w: 2.3,
    }) +
    // 中間：矮一些、先往右擺、擺的節奏跟左邊不同
    wisp({ x0: 3, y0: -3, H: 25, lean: -0.1, A: 2.8, f: 1.2, ph: 0, w: 2.1 }) +
    // 右邊最短，離得遠
    wisp({
      x0: 15,
      y0: -2,
      H: 13,
      lean: 0.05,
      A: 2,
      f: 0.9,
      ph: Math.PI / 2,
      w: 1.8,
    });

  // ── 一枝葉子：從右上方垂進來，兩片葉子掛在池子上方。只畫中脈（側脈烘出來太碎）──
  const lt = tone(XIANGSI, 0.8, 2.4),
    dk = tone(XIANGSI, 0.56, 2);
  const lf = { pow: 0.7, serr: 0.08, teeth: 6 };
  // 整枝比第十一輪抬高 3：右邊最短那縷蒸氣的尖端原本擦到葉子下緣（不疊也不分開，§三.5）
  const st = along([33, -20], [24, -30], [13, -27], (t) => 0.9 - 0.3 * t);
  const sprig =
    fill(ring2(st), tone(ZHUAN, 0.5, 0.8), { w: W_FINE }) +
    leafAt(14, -27, 150, 13.5, 5, lt, dk, { ...lf, bend: -0.9 }) +
    leafAt(22, -27.5, 75, 13, 4.8, lt, dk, { ...lf, bend: 0.8 });

  return (
    defs(...grads) +
    G(`translate(${DX} ${DY})`, back + sprig + water + side + steam + front)
  );
}

export default { name: '溫泉', glaze: 'xiangsi', draw };
