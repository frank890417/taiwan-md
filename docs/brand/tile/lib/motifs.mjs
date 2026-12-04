// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚的磚心母題（2026-12-04）。
// 哲宇 15:57：「先把首頁的十三大主題，每個主題各燒一塊方形的花磚給他們。」
// 做法照 Fable 報告 §五 (c)/(d)：外框不變（正方形、四角四分之一朵花、凸線、釉面），磚心不放島，放那一類的母題；
// 母題取自站上的分類行線圖示（src/icons/taiwan-icons.mjs 的 categoryIcons），改畫成「凸線圍出色塊」。
// 座標：以磚心為原點、磚邊長 100，母題收在半徑約 33 以內（跟 build-r6.mjs 的 BODIES 同一個包絡，角花才不會撞到）。
// class 規則跟牆一樣（wallSvg）：class="f" 有填色也有凸線；加 nl 只有填色沒有凸線；class="vein"／"arc" 只有凸線。
import * as K from './tile-core.mjs';
import { CRAFT } from './motifs-craft.mjs';

const f1 = (v) => (+v).toFixed(2).replace(/\.?0+$/, '');
const P = (d, fill, cls = 'f') =>
  `<path class="${cls}" fill="${fill}" d="${d}"/>`;
const disc = (r, fill, cx = 0, cy = 0, cls = 'f') =>
  P(
    `M${f1(cx + r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx - r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx + r)} ${f1(cy)}Z`,
    fill,
    cls,
  );
const ring = (R, r, fill, cx = 0, cy = 0) =>
  `<path class="f" fill="${fill}" fill-rule="evenodd" d="M${f1(cx + R)} ${f1(cy)}A${R} ${R} 0 1 1 ${f1(cx - R)} ${f1(cy)}A${R} ${R} 0 1 1 ${f1(cx + R)} ${f1(cy)}ZM${f1(cx + r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx - r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx + r)} ${f1(cy)}Z"/>`;
const rect = (x, y, w, h, rx, fill, cls = 'f') =>
  P(
    rx
      ? `M${f1(x + rx)} ${f1(y)}H${f1(x + w - rx)}A${rx} ${rx} 0 0 1 ${f1(x + w)} ${f1(y + rx)}V${f1(y + h - rx)}A${rx} ${rx} 0 0 1 ${f1(x + w - rx)} ${f1(y + h)}H${f1(x + rx)}A${rx} ${rx} 0 0 1 ${f1(x)} ${f1(y + h - rx)}V${f1(y + rx)}A${rx} ${rx} 0 0 1 ${f1(x + rx)} ${f1(y)}Z`
      : `M${f1(x)} ${f1(y)}H${f1(x + w)}V${f1(y + h)}H${f1(x)}Z`,
    fill,
    cls,
  );
const ellipse = (cx, cy, rx, ry, rotDeg, fill) =>
  `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${rotDeg})">${P(`M${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0Z`, fill)}</g>`;
const rot = (n, off, fn) =>
  Array.from(
    { length: n },
    (_, i) => `<g transform="rotate(${f1(off + (360 / n) * i)})">${fn(i)}</g>`,
  ).join('');
const leafAt = (x, y, ang, len, fill, w = 0.3) =>
  K.leaf(x, y, ang, len, w).replace('class="f lf"', `class="f" fill="${fill}"`);
// 不規則的圈（等高線用）：半徑照幾個正弦起伏
const blob = (R, cx, cy, k, fill) =>
  P(
    'M' +
      Array.from({ length: 96 }, (_, i) => {
        const a = (i / 96) * Math.PI * 2;
        const q =
          R *
          (1 +
            k[0] * Math.sin(3 * a + k[1]) +
            k[2] * Math.sin(5 * a + k[3]) +
            0.025 * Math.sin(7 * a + 1.3));
        return `${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))}`;
      }).join('L') +
      'Z',
    fill,
  );

// 釉組的顏色分工：牆的 WALLG 只給 a、b，這裡再分出深淺，母題才有穩定的明暗
export function roles(c) {
  const [lt, dk] = K.lum(c.a) >= K.lum(c.b) ? [c.a, c.b] : [c.b, c.a];
  return { ...c, lt, dk };
}

// 第一輪（12/04 16:0x）：圓、方、環拼的圖示畫法。留著當對照。
export const MOTIFS_V2 = {
  history: {
    name: '卷軸',
    icon: 'scroll',
    draw: (c) =>
      rect(-19, -14, 38, 28, 0, c.lt) +
      [-7.5, -1, 5.5]
        .map((y, i) => rect(-12, y, [24, 18, 22][i], 2.6, 1.3, c.dk, 'f nl'))
        .join('') +
      [-25, 18]
        .map(
          (x) =>
            rect(x, -18, 7, 36, 3.5, c.dk) +
            rect(x + 1, -22, 5, 4.5, 1.2, c.core) +
            rect(x + 1, 17.5, 5, 4.5, 1.2, c.core),
        )
        .join(''),
  },
  geography: {
    name: '等高線',
    icon: 'contour',
    draw: (c) =>
      blob(29, -1, 1, [0.07, 0.4, 0.045, 2.1], c.dk) +
      blob(21.5, 1, -0.5, [0.08, 0.9, 0.05, 2.6], c.lt) +
      blob(14, 3, -2, [0.09, 1.4, 0.05, 3.2], c.leaf) +
      blob(6.5, 4.5, -3.5, [0.1, 1.9, 0.04, 0.6], c.core),
  },
  culture: {
    name: '廟',
    icon: 'temple',
    draw: (c) =>
      rect(-17, -1, 34, 19, 0, c.lt) +
      rect(-15, -1, 4, 19, 0, c.core) +
      rect(11, -1, 4, 19, 0, c.core) +
      P('M-6 18V8C-6 3.5 6 3.5 6 8V18Z', c.dk) +
      rect(-24, 17, 48, 5.5, 1.2, c.dk) +
      P(
        'M-31 -15C-25 -8 -20 -7 -15 -8C-10 -13 -6 -19 0 -19C6 -19 10 -13 15 -8C20 -7 25 -8 31 -15C28.5 -4.5 23 0 17 0H-17C-23 0 -28.5 -4.5 -31 -15Z',
        c.dk,
      ) +
      disc(3.2, c.core, 0, -22.5),
  },
  food: {
    name: '碗',
    icon: 'bowl',
    draw: (c) =>
      [-9, 0, 9]
        .map((x, i) => {
          const h = i === 1 ? 24 : 21;
          return P(
            `M${x - 1.8} -6C${x - 6} -11 ${x + 3.5} -${h - 8} ${x - 1} -${h}C${x + 5.5} -${h - 6} ${x + 4.5} -11 ${x + 1.8} -6Z`,
            c.lt,
          );
        })
        .join('') +
      P('M-27 -1H27C26 11 15 19 0 19C-15 19 -26 11 -27 -1Z', c.lt) +
      [-14, -7, 0, 7, 14]
        .map((x) => disc(2.2, c.core, x, 8 + Math.abs(x) * -0.08))
        .join('') +
      rect(-28.5, -4.5, 57, 5, 2.5, c.dk) +
      P('M-9.5 18.4H9.5L11.5 24H-11.5Z', c.dk),
  },
  art: {
    name: '調色盤',
    icon: 'brush',
    draw: (c) =>
      `<path class="f" fill="${c.lt}" fill-rule="evenodd" d="M-27 2C-27 -14 -13 -25 3 -25C18 -25 28 -15.5 28 -3.5C28 5.5 22 10 15.5 9C9.5 8 6.5 11 7.5 16.5C8.5 22.5 3.5 26 -4.5 26C-17.5 26 -27 16.5 -27 2ZM-8 13A4.5 4.5 0 1 1 -17 13A4.5 4.5 0 1 1 -8 13Z"/>` +
      disc(4.8, c.dk, -15.5, -6) +
      disc(4.8, c.core, -4, -15) +
      disc(4.8, c.leaf, 9, -15.5) +
      disc(4.8, c.dk, 19, -6.5),
  },
  music: {
    name: '音符',
    icon: 'music',
    draw: (c) =>
      ring(30, 26.5, c.lt) +
      P('M-7.4 15V-15.6L20.6 -21.4V11.4H16.4V-14.4L-3.2 -10.4V15Z', c.dk) +
      ellipse(-11.2, 15.6, 7.4, 5.4, -20, c.dk) +
      ellipse(12.8, 11.8, 7.4, 5.4, -20, c.dk),
  },
  technology: {
    name: '晶片',
    icon: 'chip',
    draw: (c) =>
      rot(
        4,
        45,
        () => `<path class="arc" d="M24.5 0H31"/>` + disc(2.8, c.core, 33, 0),
      ) +
      rot(4, 0, () =>
        [-6.5, 6.5].map((y) => rect(16, y - 2.8, 9, 5.6, 1.5, c.core)).join(''),
      ) +
      rect(-17.5, -17.5, 35, 35, 3, c.dk) +
      rect(-9.5, -9.5, 19, 19, 1.6, c.lt) +
      rot(
        4,
        45,
        () =>
          `<path class="f" fill="${c.leaf}" d="${K.NOTCH_S.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${f1((x - 50) * 0.42)} ${f1((y - 50) * 0.42)}`)}"/>`,
      ) +
      disc(1.9, c.core),
  },
  nature: {
    name: '葉',
    icon: 'leaf',
    draw: (c) =>
      leafAt(0, 25, -130, 34, c.lt, 0.32) +
      leafAt(0, 25, -50, 34, c.lt, 0.32) +
      leafAt(0, 27, -90, 56, c.leaf, 0.34) +
      disc(3.6, c.core, 0, 27),
  },
  people: {
    name: '側臉浮雕',
    icon: 'person',
    draw: (c) =>
      `<path class="f" fill="${c.core}" fill-rule="evenodd" d="M0 -30A24.5 30 0 1 1 0 30A24.5 30 0 1 1 0 -30ZM0 -25.5A20 25.5 0 1 0 0 25.5A20 25.5 0 1 0 0 -25.5Z"/>` +
      P('M0 -25.5A20 25.5 0 1 1 0 25.5A20 25.5 0 1 1 0 -25.5Z', c.lt) +
      P(
        'M-12 9C-16 4 -16 -6 -13 -12C-10 -19 -3 -22 3 -21C9 -20 12 -15 12 -10C12 -8 12.5 -6.5 14.5 -3C15 -2 14.5 -1 13 -0.8C13.5 0.5 13.2 1.5 12.4 2C13 3 12.8 4.2 11.8 4.8C12 6 11.5 7.5 10 8.5C8.5 9.5 6.5 9.5 5.5 10C5.5 13 8 16 14 18.2A20 25.5 0 0 1 -13 19.4C-12 15 -11.5 12 -12 9Z',
        c.dk,
      ),
  },
  society: {
    name: '圍成一圈',
    icon: 'community',
    draw: (c) =>
      ring(13.2, 10, c.lt) +
      rot(6, 0, (i) => {
        const f = i % 2 ? c.core : c.dk;
        return (
          P('M-6 -12.5C-6 -17 -3.4 -19.5 0 -19.5C3.4 -19.5 6 -17 6 -12.5Z', f) +
          disc(4.2, f, 0, -24.5)
        );
      }) +
      disc(6.5, c.leaf),
  },
  economy: {
    name: '古錢',
    icon: 'coins',
    draw: (c) =>
      rot(4, 0, () => disc(3, c.lt, 0, -29.5)) +
      `<path class="f" fill="${c.core}" fill-rule="evenodd" d="M23 0A23 23 0 1 1 -23 0A23 23 0 1 1 23 0ZM6.5 -6.5V6.5H-6.5V-6.5Z"/>` +
      `<path class="arc" d="M18.5 0A18.5 18.5 0 1 1 -18.5 0A18.5 18.5 0 1 1 18.5 0ZM10 -10V10H-10V-10Z"/>` +
      rot(4, 45, () => disc(2.4, c.dk, 0, -14)),
  },
  lifestyle: {
    name: '機車',
    icon: 'scooter',
    draw: (c) =>
      `<g transform="translate(2 -1)">` +
      P(
        'M-28 9C-29 0 -24 -7 -15 -8H-5C-1 -8 1 -5 1 -1V4H9L12 -16C12.5 -19 15 -20 17 -19L18 -18L15 6C14.5 10 12 12 8 12H-22C-25 12 -28 11 -28 9Z',
        c.dk,
      ) +
      P(
        'M-25 -8.5C-25 -12.5 -20.5 -14 -15 -14H-6.5C-3.5 -14 -2 -12 -2 -10V-8.5Z',
        c.core,
      ) +
      rect(9, -23.5, 14, 3.4, 1.7, c.dk) +
      disc(3, c.core, 20.5, -14.5) +
      [-17, 16]
        .map((x) => disc(8.2, c.lt, x, 16) + disc(3, c.core, x, 16))
        .join('') +
      `</g>`,
  },
  politics: {
    name: '票匭',
    icon: 'ballot',
    draw: (c) =>
      `<g transform="translate(0 2)">` +
      rect(-9.5, -30, 19, 26, 1, c.lt) +
      ring(5.6, 3.4, c.core, 0, -19) +
      rect(-22, -5, 44, 28, 2, c.dk) +
      rect(-24.5, -8.5, 49, 5.5, 1.8, c.core) +
      rect(-11, -7.2, 22, 2.6, 1.3, c.dk, 'f nl') +
      rect(-11.5, 4, 23, 11, 1.2, c.lt) +
      `</g>`,
  },
};

// 第二輪（12/04 16:3x 起）：照日治時期台灣市場花磚的畫法重畫的，蓋過第一輪同名的那幾片
export const MOTIFS = { ...MOTIFS_V2, ...CRAFT };
