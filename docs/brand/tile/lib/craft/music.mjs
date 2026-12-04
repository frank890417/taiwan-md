// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第三輪：音樂＝月琴（圓身、斜向右上的長琴頸）、綁在琴頸上的粉緞帶蝴蝶結、背後兩枝梅；照 Gemini 參考重畫。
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
  const body = [-5, 8],
    AN = 42;
  const rad = (AN * Math.PI) / 180;
  const sin = Math.sin(rad),
    cos = Math.cos(rad);
  const at = (d, o = 0) => [
    body[0] + d * sin + o * cos,
    body[1] - d * cos + o * sin,
  ];

  const g = defs(
    rgrad(
      'mus-face',
      [body[0] - 5, body[1] - 5, 17],
      [
        [0, tone(BUTTER, 0.88, 1.8)],
        [0.35, tone(BUTTER, 0.78, 2.2)],
        [1, tone(ZHUAN, 0.62, 1.7)],
      ],
    ),
    lgrad(
      'mus-rim',
      [body[0] - 17, body[1] - 17, body[0] + 17, body[1] + 17],
      [
        [0, tone(ZHUAN, 0.5, 1.9)],
        [1, tone(ZHUAN, 0.34, 1.6)],
      ],
    ),
    rgrad(
      'mus-white',
      [0, 0, 6],
      [
        [0, tone(BUTTER, 0.9, 0.9)],
        [0.45, CREAM],
        [1, tone(JIUCHONG, 0.9, 0.5)],
      ],
    ),
    rgrad(
      'mus-pink',
      [0, 0, 6],
      [
        [0, tone(BUTTER, 0.88, 0.9)],
        [0.4, tone(JIUCHONG, 0.88, 0.9)],
        [1, tone(JIUCHONG, 0.74, 1.3)],
      ],
    ),
    lgrad(
      'mus-neck',
      [0, -3, 0, 3],
      [
        [0, tone(ZHUAN, 0.44, 1.2)],
        [0.5, tone(ZHUAN, 0.62, 1.3)],
        [1, tone(ZHUAN, 0.4, 1.2)],
      ],
    ),
  );
  const bark = tone(ZHUAN, 0.3, 0.9);
  const heart = tone(JIUCHONG, 0.55, 1.2),
    dot = tone(BUTTER, 0.9, 1);
  const pinkL = tone(JIUCHONG, 0.84, 1.0),
    pinkD = tone(JIUCHONG, 0.7, 1.3);

  const twig = (p0, c, p1, w0, w1) =>
    fill(ring2(along(p0, c, p1, (t) => w0 + (w1 - w0) * t)), bark, {
      w: W_FINE,
    });
  const blossom = (x, y, s, id, rot) =>
    G(`translate(${x} ${y}) scale(${s})`, plum(5, url(id), heart, dot, rot));
  const bud = (x, y) =>
    fill(circle(1.5, x, y), tone(JIUCHONG, 0.7, 1.3), { w: W_FINE });

  // 左邊梅枝：粗枝從左下橫到琴身後面，細枝往上分
  const left =
    twig([-40, 20], [-27, 11], [-12, 3], 3.0, 1.7) +
    twig([-24, 8], [-22, -8], [-14, -33], 1.9, 1.1) +
    twig([-21, -9], [-28, -14], [-37, -12], 1.4, 1.0) +
    blossom(-17, -22, 1.0, 'mus-pink', 10) +
    blossom(-26, -13, 0.9, 'mus-white', 40) +
    blossom(-14, -31, 0.75, 'mus-white', 20) +
    blossom(-34, -11, 0.7, 'mus-pink', 0) +
    bud(-37, 3) +
    bud(-22, -4);
  // 右邊梅枝：從琴身右後方伸出來往上
  const right =
    twig([8, 20], [24, 14], [36, 8], 2.2, 1.3) +
    twig([30, 11], [36, 0], [37, -12], 1.5, 1.0) +
    blossom(34, -3, 0.95, 'mus-white', 25) +
    blossom(30, 11, 0.9, 'mus-pink', 50) +
    bud(37, -13) +
    bud(38, 7);

  // 琴頸＋琴頭＋軫
  const neck = G(
    `translate(${body[0]} ${body[1]}) rotate(${AN})`,
    // 軫（兩側各兩個）
    [-35, -41]
      .map(
        (y) =>
          fill(
            `M-10 ${y}L-3 ${y - 1}L-3 ${y + 1.4}L-10 ${y + 2.2}Z`,
            tone(BUTTER, 0.84, 1.3),
          ) +
          fill(
            `M10 ${y + 1.5}L3 ${y + 0.5}L3 ${y + 2.9}L10 ${y + 3.7}Z`,
            tone(BUTTER, 0.84, 1.3),
          ),
      )
      .join('') +
      fill('M-4 -14H4L3.6 -38H-3.6Z', url('mus-neck')) +
      // 琴頭
      fill(
        'M-3.6 -38L-5 -45C-5.2 -48 -2.2 -49.4 0 -49.4C2.2 -49.4 5.2 -48 5 -45L3.6 -38Z',
        tone(ZHUAN, 0.58, 1.5),
      ) +
      // 品
      [-21, -25.5, -30, -34.5]
        .map((y) =>
          fill(`M-3.2 ${y}H3.2V${y + 1.4}H-3.2Z`, tone(BUTTER, 0.92, 0.7), {
            nl: true,
          }),
        )
        .join('') +
      line('M0 6L0 -37', W_FINE),
  );

  const face = G(
    `translate(${body[0]} ${body[1]})`,
    // 側面的厚度（右下一道深色）
    fill(circle(18.5, 2, 2), tone(ZHUAN, 0.34, 1.2)) +
      fill(circle(18.5), url('mus-rim')) +
      fill(circle(15.2), url('mus-face'), { w: W_FINE }) +
      // 亮釉
      fill(
        'M-9 -4C-8 -9 -3 -11.5 1 -11C-3 -9 -6 -6 -8 -1Z',
        tone(BUTTER, 0.95, 0.8),
        { nl: true },
      ) +
      fill(circle(0.9, 4, -9.6), tone(BUTTER, 0.97, 0.5), { nl: true }),
  );
  const bridge = G(
    `translate(${body[0]} ${body[1]}) rotate(${AN})`,
    fill(
      'M-5.6 7C-2 6 2 6 5.6 7L5.2 10C2 9 -2 9 -5.2 10Z',
      tone(ZHUAN, 0.26, 1.0),
    ),
  );

  // 緞帶：結在琴頸 d=27，環垂直琴頸，兩條長尾
  const k = at(29);
  const tail1 = along(
    k,
    [-6, -17],
    [-31, 2],
    (t) => 0.9 + 2.0 * Math.sin(Math.PI * Math.min(t * 0.8 + 0.1, 1)) + 0.4 * t,
  );
  const tail2 = along(
    k,
    [27, 3],
    [11, 30],
    (t) => 0.9 + 2.0 * Math.sin(Math.PI * Math.min(t * 0.8 + 0.1, 1)) + 0.4 * t,
  );
  const ribbon =
    fill(ring2(tail1), pinkL) +
    fill(half(tail1.up, tail1.mid), pinkD, { nl: true }) +
    fill(ring2(tail2), pinkL) +
    fill(half(tail2.lo, tail2.mid), pinkD, { nl: true }) +
    G(
      `translate(${f1(k[0])} ${f1(k[1])}) rotate(${AN - 8})`,
      bow(1.25, pinkL, pinkD, { tailL: 3, tailR: 3 }),
    );

  return g + left + right + face + neck + bridge + ribbon;
}

export default { name: '月琴', draw };
