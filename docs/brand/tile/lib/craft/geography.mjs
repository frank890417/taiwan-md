// 主題磚第二輪：地理＝等高線化成的山（玉山式主峰，兩側副峰），腰間祥雲，腳下一條河，松二株。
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
  along,
  ring2,
  half,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN, BUTTER, CREAM } =
  K;

const baseAt = (x) => 9 + 7 * (1 - Math.pow(x / 44, 2));
const TOP = 46;
const peaks = [
  [3, 54, 33, 1.05],
  [-24, 34, 22, 1.1],
  [30, 28, 17, 1.1],
];
function h(x) {
  let m = 0;
  for (const [c, hp, w, p] of peaks) {
    const d = Math.abs(x - c) / w;
    if (d < 1) m = Math.max(m, hp * Math.pow(1 - d, p));
  }
  if (m > 0) m += 0.9 * Math.sin(x * 1.3) * Math.min(1, m / 10);
  return m;
}
const XS = [];
for (let x = -42; x <= 42; x += 0.7) XS.push(+x.toFixed(2));

// 一層等高帶：山的上緣，下緣是一條彎彎的等高線
function layer(L, k, scale = 1) {
  const runs = [];
  let cur = [];
  for (const x of XS) {
    const hh = h(x),
      wig = 1.3 * Math.sin(x * 0.42 + k * 1.7) + 0.8 * Math.sin(x * 0.9 + k);
    const yb = baseAt(x) - L + wig,
      yt = baseAt(x) - hh;
    if (yt < yb - 0.2 && hh > 0.5) cur.push([x, yt, yb]);
    else if (cur.length) {
      runs.push(cur);
      cur = [];
    }
  }
  if (cur.length) runs.push(cur);
  return runs
    .filter((r) => r.length > 3)
    .map(
      (r) =>
        'M' +
        [
          ...r.map(([x, yt]) => `${f1(x)} ${f1(yt)}`),
          ...r
            .slice()
            .reverse()
            .map(([x, , yb]) => `${f1(x)} ${f1(yb)}`),
        ].join('L') +
        'Z',
    )
    .join('');
}

function cloud(x, y, s, flip = 1) {
  const body =
    'M-15 4C-18 4 -19 -1 -14 -1.5C-13.5 -7 -7 -8 -5 -4.5C-3 -10.5 5 -10.5 6 -4.5C9 -8 14 -6 13 -1.5C17.5 -2 19 3 15 4C9 5.5 -9 5.5 -15 4Z';
  // 祥雲的捲尾：一個回旋
  const curl =
    'M-14 3C-20 3 -23 8 -19 11C-15.5 13 -12 10 -14.5 7.5C-16 6.2 -17.5 7.6 -16.5 8.6C-18 8.6 -19 6 -17 4.6C-15 3.4 -13 4 -13 4.4Z';
  return G(
    `translate(${x} ${y}) scale(${s * flip} ${s})`,
    fill(curl, tone(LANQUE, 0.82, 0.6), { w: W_FINE }) +
      fill(body, CREAM) +
      fill(
        'M-9 3.2C-10 0 -6 -1.4 -4.6 0.6C-3 -2 0.6 -0.6 0.4 3.2Z',
        tone(LANQUE, 0.84, 0.5),
        { nl: true },
      ) +
      fill(
        'M4 3.2C3.4 0.4 7 -1.2 8.6 0.4C10.4 -0.8 12.6 0.6 12 3.2Z',
        tone(LANQUE, 0.84, 0.5),
        { nl: true },
      ) +
      line(
        'M-8.5 -5C-7 -7.5 -3 -7.5 -1.6 -5M8 -4.6C9.4 -6 12 -5.2 12 -3',
        0.45,
      ),
  );
}

function pine(x, y, s) {
  const g = tone(QING, 0.62, 1),
    g2 = tone(QING, 0.74, 0.8);
  return G(
    `translate(${x} ${y}) scale(${s})`,
    fill('M-0.8 0H0.8V-5H-0.8Z', tone(ZHUAN, 0.3, 0.8), { w: 0 }) +
      fill('M-5 -4L0 -9L5 -4Z', g, { w: W_FINE }) +
      fill('M-4.2 -8L0 -13L4.2 -8Z', g, { w: W_FINE }) +
      fill('M-3.2 -12L0 -17L3.2 -12Z', g, { w: W_FINE }) +
      fill('M0 -9L5 -4L0 -4Z', g2, { nl: true }) +
      fill('M0 -13L4.2 -8L0 -8Z', g2, { nl: true }) +
      fill('M0 -17L3.2 -12L0 -12Z', g2, { nl: true }),
  );
}

function draw() {
  const cols = [
    tone(QING, 0.36, 1),
    tone(QING, 0.46, 1),
    tone(QING, 0.56, 0.95),
    tone(QING, 0.66, 0.85),
    tone(LANQUE, 0.78, 0.55),
    tone(BUTTER, 0.9, 0.7),
  ];
  const levels = [0, 10, 20, 30, 39, 47];
  const g = defs(
    lgrad(
      'geo-snow',
      [0, -42, 0, -30],
      [
        [0, CREAM],
        [1, tone(BUTTER, 0.92, 0.5)],
      ],
    ),
    lgrad(
      'geo-river',
      [-40, 0, 40, 0],
      [
        [0, tone(LANQUE, 0.7, 0.9)],
        [0.5, tone(LANQUE, 0.55, 1)],
        [1, tone(LANQUE, 0.7, 0.9)],
      ],
    ),
  );
  let m = '';
  levels.forEach((L, i) => {
    m += fill(layer(L, i), cols[i], { w: i === 0 ? undefined : W_FINE });
  });
  // 山頂積雪
  m += fill(layer(51, 7), url('geo-snow'), { w: W_FINE });
  // 背陰面
  const shade = fill(
    'M3.6 -38C9 -26 12 -16 17 -6C19 -2 22 1 24 3C18 4 12 3 8 1C9 -8 6 -22 3.6 -38Z',
    tone(QING, 0.42, 1),
    { nl: true },
  );
  void 0; //：主峰右側一片深色

  // 山腳彎出去的邊緣、河
  const edge = XS.filter((x) => Math.abs(x) <= 41).map(
    (x) => `${f1(x)} ${f1(baseAt(x) + 0.5)}`,
  );
  const rv = along(
    [-22, 6],
    [-8, 21],
    [8, 13],
    (t) => 1.2 + 1.5 * Math.sin(Math.PI * t),
  );
  const rv2 = along([8, 13], [20, 5], [30, 9], (t) => 2.2 - 1.0 * t);
  const river =
    fill(ring2(rv), url('geo-river'), { w: W_FINE }) +
    fill(ring2(rv2), url('geo-river'), { w: W_FINE }) +
    fill('M-16 12.2C-10 15 -6 15 -2 14L-3 14.8C-7 16 -11 15.8 -16 13Z', CREAM, {
      nl: true,
    });
  return (
    g +
    m +
    shade +
    river +
    pine(-34, 14, 1.2) +
    pine(-29, 16.5, 0.9) +
    cloud(-14, -10, 0.9) +
    cloud(19, 2, 0.85, -1)
  );
}
export default { name: '等高線（山）', draw };
