// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 地理：偏心的青山（凹弧山坡、右肩、層層等高帶），山頂積雪，腰間如意雲與飄帶，腳下老松與一條彎彎的河（照 Gemini 參考的構圖重畫）。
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

const AX = -4,
  AY = -41,
  BASE = 19,
  XL = -43,
  XR = 47;
const pt = (x, y) => `${f1(x)} ${f1(y)}`;
// 山的上緣：凹弧（頂端陡、山腳外撇）、頂點偏左、右側一個肩
const topBase = (x) => {
  const t = x < AX ? (AX - x) / (AX - XL) : (x - AX) / (XR - AX);
  if (t >= 1) return 99;
  const f = 0.85 * (1 - Math.pow(1 - t, 1.8)) + 0.15 * t;
  let y = AY + (BASE - AY) * f;
  if (x > AX) y -= 11 * Math.exp(-(((x - 27) / 9) ** 2));
  return y;
};
// s＝橫向縮放，dy＝頂點下移
const topAt = (x, s, dy) => {
  const xx = AX + (x - AX) / s;
  const b = topBase(xx);
  if (b > 90) return 99;
  return AY + dy + ((b - AY) * (BASE - AY - dy)) / (BASE - AY);
};
function region(s, dy, yb, step = 0.7, x0 = XL, x1 = XR) {
  const xs = [];
  for (let x = x0; x <= x1 + 1e-6; x += step) {
    const xx = +x.toFixed(2);
    if (yb(xx) > topAt(xx, s, dy) + 0.4) xs.push(xx);
  }
  const up = xs.map((x) => pt(x, topAt(x, s, dy)));
  const lo = xs
    .slice()
    .reverse()
    .map((x) => pt(x, yb(x)));
  return 'M' + [...up, ...lo].join('L') + 'Z';
}

// 沿一串控制點（Catmull-Rom）畫一條有寬度的帶子
function ribbon(P, wid, n = 10) {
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
  return (
    'M' + [...up, ...lo.reverse()].map(([x, y]) => pt(x, y)).join('L') + 'Z'
  );
}

// 圓弧連成的邊：沿橢圓取 n 個點，相鄰兩點之間一段向外鼓的弧
function puffs(cx, cy, rx, ry, n, bump = 1.05, a0 = 0) {
  const P = [];
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2;
    P.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  let d = 'M' + pt(...P[0]);
  for (let i = 0; i < n; i++) {
    const q = P[(i + 1) % n];
    const r = (Math.hypot(q[0] - P[i][0], q[1] - P[i][1]) / 2) * bump;
    d += `A${f1(r)} ${f1(r)} 0 0 1 ${pt(...q)}`;
  }
  return d + 'Z';
}

// 螺旋的中心線：從外圈 r0 繞進 r1，轉 turns 圈
function spiral(cx, cy, r0, r1, turns, a0, dir = 1, n = 14) {
  const P = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      a = a0 + dir * t * turns * Math.PI * 2,
      r = r0 + (r1 - r0) * t;
    P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return P;
}

// 如意雲：分瓣的雲頭，尾巴向內捲，雲裡一道淺粉螺旋（色塊）
function cloud(x, y, sc, flip, id) {
  const deep = tone(JIUCHONG, 0.74, 0.85),
    mid = tone(JIUCHONG, 0.84, 0.65),
    lite = tone(JIUCHONG, 0.94, 0.4);
  const g = defs(
    rgrad(
      id,
      [-2, -3, 12],
      [
        [0, mid],
        [1, deep],
      ],
    ),
  );
  // 尾：從雲頭向外伸出再往內捲一圈
  const tailP = [
    [-6, 3],
    [-12, 5],
    [-17, 2],
    [-16, -3],
    [-12, -3.5],
    [-11, -0.5],
  ];
  const tail = ribbon(tailP, (t) => 3.0 * (1 - 0.75 * t) + 0.5, 9);
  const head = puffs(0, 0, 10.5, 5.6, 7, 1.12, 0.4);
  const sp = ribbon(
    spiral(-1.5, -0.3, 3.8, 0.9, 1.5, Math.PI * 0.9, 1, 14),
    (t) => 1.5 * (1 - 0.5 * t) + 0.4,
    4,
  );
  return (
    g +
    G(
      `translate(${x} ${y}) scale(${sc * flip} ${sc})`,
      fill(tail, url(id)) + fill(head, url(id)) + fill(sp, lite, { nl: true }),
    )
  );
}

function pine(x, y, s) {
  const bark = tone(ZHUAN, 0.3, 0.9);
  const g1 = tone(XIANGSI, 0.42, 1.6),
    g2 = tone(XIANGSI, 0.56, 1.5);
  const pad = (px, py, rx, ry, id) =>
    fill(puffs(px, py, rx, ry, 8, 1.15, 0.2), url(id)) +
    fill(puffs(px, py + ry * 0.55, rx * 0.8, ry * 0.4, 6, 1.1), g1, {
      w: W_FINE,
    });
  const trunk = ribbon(
    [
      [0, 2],
      [-1, -5],
      [3, -10],
      [-1, -16],
      [3, -21],
    ],
    (t) => 2.6 - 1.5 * t,
    8,
  );
  const br = ribbon(
    [
      [1, -9],
      [7, -10],
      [12, -14],
    ],
    (t) => 1.3 - 0.7 * t,
    6,
  );
  return G(
    `translate(${x} ${y}) scale(${s})`,
    defs(
      lgrad(
        'geo-pad',
        [0, -26, 0, -8],
        [
          [0, g2],
          [1, g1],
        ],
      ),
    ) +
      fill(trunk, bark) +
      fill(br, bark, { w: W_FINE }) +
      pad(11, -15, 8.5, 3.2, 'geo-pad') +
      pad(-6, -19, 9, 3.4, 'geo-pad') +
      pad(3, -25, 7, 2.8, 'geo-pad'),
  );
}

function draw() {
  const wob =
    (k, a = 1.4) =>
    (x) =>
      a * Math.sin(x * 0.33 + k * 1.9) + 0.7 * Math.sin(x * 0.8 + k);
  const bands = [
    // [橫向縮放, 頂點下移, 下緣 y, 亮度, 彩度]
    [1, 0, BASE, 0.33, 2.2],
    [0.9, 3, 13, 0.45, 2.1],
    [0.76, 7, 3, 0.58, 1.9],
    [0.6, 12, -9, 0.72, 1.5],
  ];
  const specs = bands.map(([s, dy, y0, L, c], i) => {
    const wv = i === 0 ? () => 0 : wob(i);
    return {
      s,
      dy,
      yb: (x) => y0 + wv(x),
      id: `geo-b${i}`,
      top: tone(QING, L + 0.03, c * 0.95),
      mid: tone(QING, L, c),
      bot: tone(QING, L - 0.03, c),
    };
  });
  const gd = defs(
    ...specs.map((b) =>
      lgrad(
        b.id,
        [0, AY + b.dy, 0, 20],
        [
          [0, b.top],
          [0.5, b.mid],
          [1, b.bot],
        ],
      ),
    ),
    lgrad(
      'geo-snow',
      [0, AY, 0, -22],
      [
        [0, CREAM],
        [0.45, tone(BUTTER, 0.95, 0.35)],
        [1, tone(LANQUE, 0.86, 0.35)],
      ],
    ),
    lgrad(
      'geo-river',
      [0, 10, 0, 37],
      [
        [0, tone(QING, 0.55, 1.5)],
        [1, tone(QING, 0.9, 0.55)],
      ],
    ),
    lgrad(
      'geo-ribbon',
      [-30, -8, 20, 6],
      [
        [0, tone(JIUCHONG, 0.9, 0.5)],
        [1, tone(JIUCHONG, 0.76, 0.8)],
      ],
    ),
  );
  let m = '';
  specs.forEach((b) => {
    m += fill(region(b.s, b.dy, b.yb), url(b.id), {
      w: b.s === 1 ? W_EDGE : W_FINE,
    });
  });
  const snowYb = (x) =>
    -26 + 4 * Math.abs(Math.sin(x * 0.42 + 0.6)) + 0.5 * Math.abs(x - AX);
  m += fill(region(1, 0, snowYb, 0.5), url('geo-snow'), { w: W_EDGE });

  // 河：S 形，從山腳彎到十字區下緣，越往下越淺越細
  const river =
    fill(
      ribbon(
        [
          [6, 12],
          [-4, 16],
          [8, 22],
          [-3, 29],
          [3, 36],
        ],
        (t) => 0.9 + 1.9 * Math.sin(Math.PI * (0.05 + 0.75 * t)),
        10,
      ),
      url('geo-river'),
      { w: W_EDGE },
    ) +
    fill(
      ribbon(
        [
          [-1, 17],
          [5, 21],
          [3, 24],
        ],
        (t) => 0.5 * (1 - 0.3 * t),
        5,
      ),
      tone(QING, 0.95, 0.3),
      { nl: true },
    );

  // 飄帶：細，左雲到右雲，中段繞過山腰；右段先畫在山後面
  const ribbonBack = fill(
    ribbon(
      [
        [34, -2],
        [26, 4],
        [20, 0],
      ],
      (t) => 1.1 * (1 - t) + 0.5,
      8,
    ),
    url('geo-ribbon'),
    { w: W_FINE },
  );
  const ribbonFront = fill(
    ribbon(
      [
        [-20, -9],
        [-10, -3],
        [0, -9],
        [10, -2],
        [20, -7],
        [27, -3],
      ],
      (t) => 1.7 * Math.sin(Math.PI * t) + 0.5,
      10,
    ),
    url('geo-ribbon'),
    { w: W_EDGE },
  );
  return (
    gd +
    ribbonBack +
    m +
    river +
    pine(-22, 18, 0.85) +
    ribbonFront +
    cloud(-27, -9, 0.95, -1, 'geo-cl1') +
    cloud(30, -5, 0.85, 1, 'geo-cl2')
  );
}
export default { name: '等高線（山）', draw };
