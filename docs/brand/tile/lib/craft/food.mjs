// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚第三輪：美食＝鳳梨（每格鱗片一圈凸線）、桃、兩根香蕉疊在前面、後面兩片雙色大葉；照 Gemini 參考圖的畫法。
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
  // ── 後面兩片大葉：一淺一深，各自兩色 ──
  const bigLeaves =
    leafAt(
      2,
      -6,
      -103,
      29,
      6.4,
      tone(XIANGSI, 0.84, 1.5),
      tone(XIANGSI, 0.64, 1.7),
      {
        bend: 1.8,
        pow: 0.6,
      },
    ) +
    leafAt(4, -6, -67, 28, 5.6, tone(QING, 0.52, 2.0), tone(QING, 0.32, 1.8), {
      bend: -1.6,
      pow: 0.6,
    });

  // ── 桃：胭脂從左上暈開到奶油，右邊一塊橙紅斑，右側一彎陰影 ──
  const peachD =
    'M-1 -13.5C6 -15 14.5 -10 14 -1C13.5 8 7 12.5 0 12.5C-7 12.5 -13.5 8 -13.5 0C-13.5 -8 -8 -12.5 -1 -13.5Z';
  const peach = G(
    'translate(15 -1) rotate(8)',
    defs(
      rgrad(
        'fd-peach',
        [-5, -5, 22, -7, -7],
        [
          [0, tone(JIUCHONG, 0.66, 2.0)],
          [0.4, tone(JIUCHONG, 0.78, 1.5)],
          [0.8, tone(BUTTER, 0.94, 0.6)],
          [1, tone(BUTTER, 0.9, 0.7)],
        ],
      ),
    ) +
      fill(peachD, url('fd-peach')) +
      // 右側一彎陰影：封閉、有凸線
      fill(
        'M7 -11.5C12.5 -7 13.5 2 8.5 9C11 3 11 -5 7 -11.5Z',
        tone(JIUCHONG, 0.6, 1.9),
        { w: W_FINE },
      ) +
      // 橙紅斑
      fill(ellipseD(3.2, 4.6, 9.5, -5), tone(ZHUAN, 0.66, 2.0), { nl: true }) +
      // 高光
      fill(ellipseD(2.6, 1.3, -6.5, -6), tone(BUTTER, 0.97, 0.4), {
        nl: true,
      }),
  );

  // ── 鳳梨：每一格鱗片是自己的一圈凸線、自己的金橙釉；冠葉每片都有凸線 ──
  const rx = 14,
    ry = 15.5;
  const cw = 3.5,
    ch = 3.7; // 菱形鱗片的半寬、半高
  const clamp = ([x, y], m = 1) => {
    const r = Math.hypot(x / rx, y / ry);
    return r > m ? [(x / r) * m, (y / r) * m] : [x, y];
  };
  const P = ([x, y]) => `${f1(x)} ${f1(y)}`;
  let cells = '';
  for (let j = -7; j <= 7; j++)
    for (let i = -4; i <= 4; i++) {
      const cx = i * 2 * cw + (Math.abs(j) % 2) * cw - 0.0,
        cy = j * ch;
      const rr = Math.hypot(cx / rx, cy / ry);
      if (rr > 1.1) continue;
      const k = Math.min(1, rr); // 越靠外圈釉越深
      const t = clamp([cx, cy - ch]),
        rgt = clamp([cx + cw, cy]),
        b = clamp([cx, cy + ch]),
        l = clamp([cx - cw, cy]);
      const q = (a, c) => `Q${P(clamp(a, 1.04))} ${P(c)}`;
      const d =
        `M${P(t)}` +
        q([cx + cw * 0.66, cy - ch * 0.66], rgt) +
        q([cx + cw * 0.68, cy + ch * 0.74], b) +
        q([cx - cw * 0.68, cy + ch * 0.74], l) +
        q([cx - cw * 0.66, cy - ch * 0.66], t) +
        'Z';
      cells +=
        fill(d, tone(ZHUAN, 0.74 - 0.22 * k * k, 2.4), { w: W_FINE }) +
        (rr < 0.9
          ? fill(
              ellipseD(0.95, 0.5, cx - cw * 0.28, cy - ch * 0.22),
              tone(BUTTER, 0.84, 1.8),
              { nl: true },
            )
          : '');
    }
  // 冠葉：後排先畫、前排壓上，每片一圈凸線，一半淺一半深
  const lA = tone(XIANGSI, 0.76, 1.6),
    lB = tone(XIANGSI, 0.46, 1.7),
    lC = tone(XIANGSI, 0.6, 1.7);
  const crown = [
    [-64, 17, lC, lB],
    [64, 16, lC, lB],
    [-38, 20, lA, lB],
    [38, 19, lA, lB],
    [-14, 22, lC, lB],
    [14, 21, lA, lB],
    [0, 20, lA, lB],
  ]
    .map(([a, L, light, dark]) =>
      leafAt(0, -12.5, -90 + a, L, 3.3, light, dark, {
        bend: a < 0 ? -1.4 : a > 0 ? 1.4 : 0.4,
        pow: 0.5,
        rib: false,
        w: W_FINE,
      }),
    )
    .join('');
  const pineapple = G(
    'translate(-12 0) rotate(-19)',
    crown +
      fill(ellipseD(rx, ry), tone(ZHUAN, 0.46, 2.0)) +
      cells +
      line(ellipseD(rx, ry), W_EDGE),
  );

  // ── 後排小葉（桃的右下） ──
  const smallLeaf = leafAt(
    19,
    9,
    -14,
    16,
    3.4,
    tone(XIANGSI, 0.72, 1.6),
    tone(XIANGSI, 0.46, 1.7),
    { bend: 1.2, pow: 0.6 },
  );

  // ── 香蕉：封閉的兩半，上半黃綠、下半深綠，一道凸起的稜在中間（兩半各自一圈線） ──
  const banana = (p0, c, p1, th, id) => {
    const b = along(
      p0,
      c,
      p1,
      (t) => th * Math.pow(Math.sin(Math.PI * t), 0.5) + 0.5,
    );
    const lerp = (A, B, s) =>
      A.map(([x, y], i) => [x + (B[i][0] - x) * s, y + (B[i][1] - y) * s]);
    const hl = { up: lerp(b.mid, b.lo, 0.7), lo: lerp(b.mid, b.lo, 0.38) };
    const cut = (a) => ({ up: a.up.slice(5, -5), lo: a.lo.slice(5, -5) });
    return (
      defs(
        lgrad(
          id + 'u',
          [p0[0], 0, p1[0], 0],
          [
            [0, tone(XIANGSI, 0.7, 2.0)],
            [0.4, tone(BUTTER, 0.84, 2.2)],
            [0.75, tone(BUTTER, 0.8, 2.2)],
            [1, tone(XIANGSI, 0.66, 2.0)],
          ],
        ),
        lgrad(
          id + 'l',
          [p0[0], 0, p1[0], 0],
          [
            [0, tone(XIANGSI, 0.5, 2.0)],
            [0.5, tone(QING, 0.6, 1.4)],
            [1, tone(XIANGSI, 0.46, 2.0)],
          ],
        ),
      ) +
      fill(half(b.lo, b.mid), url(id + 'u'), { w: W_EDGE }) +
      fill(half(b.up, b.mid), url(id + 'l'), { w: W_EDGE }) +
      line(
        'M' +
          b.mid
            .slice(3, -3)
            .map(([x, y]) => `${f1(x)} ${f1(y)}`)
            .join('L'),
        W_FINE,
      ) +
      fill(ring2(cut(hl)), tone(BUTTER, 0.9, 1.4), { nl: true }) +
      fill(circle(1.9, p1[0], p1[1]), tone(ZHUAN, 0.34, 1.0), { w: W_FINE }) +
      fill(circle(1.2, p0[0], p0[1]), tone(ZHUAN, 0.3, 0.9), { w: W_FINE })
    );
  };

  return (
    bigLeaves +
    peach +
    pineapple +
    smallLeaf +
    banana([-26, 9], [-7, 28.5], [18, 1], 5.4, 'fd-b1') +
    banana([-12, 28], [9.5, 28.5], [21, 2.5], 5.8, 'fd-b2')
  );
}

export default { name: '鳳梨、桃、香蕉', draw };
