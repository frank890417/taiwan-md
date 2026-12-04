// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚識別的共用核心（2026-12-03 從 build-r5.mjs 抽出，R6 起用）。
// R1–R5 的產生器保持原樣（各自一份），這裡之後是唯一的來源。
// 內容：token 色與調色、島的輪廓（高程 → marching squares）、島的三種切法、花葉文法、單片磚、頁面共用 defs。
// 島的輪廓與等高帶由高程格點算出，沒有手描；花葉由文法生成，沒有描實物。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '../../../..');
const elev = JSON.parse(
  fs.readFileSync(
    path.join(ROOT, 'docs/brand/source/terrain/taiwan-elev-q4.json'),
    'utf8',
  ),
);
export const tokens = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'docs/brand/tokens.json'), 'utf8'),
);

// ── 色 ─────────────────────────────────────────────
export const [QING, LANQUE, JIUCHONG, XIANGSI, KULIAN, ZHUAN] =
  tokens.categorical.light;
export const QING_DEEP = tokens.modes.light.tokens['brand-strong'];
export const CREAM = '#f7f1e3'; // 釉白
export const BUTTER = '#edd27a'; // 奶油黃（實物常見；不在 v2 六色裡，暫定）
export const INK = tokens.modes.light.tokens['ink-1'];
export const INK_D = tokens.modes.dark.tokens['ink-1'];
export const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (c, d, t) =>
  '#' +
  hex(c)
    .map((v, i) =>
      Math.round(v + (hex(d)[i] - v) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
// R1–R5 的調法：在 RGB 裡往釉白混。混越多越灰（彩度掉得比明度快），R5 的 L3 淡紫灰、L4 米色就是這樣來的。
export const tint = (c, t) => mix(c, CREAM, t);
export const shade = (c, t) => mix(c, '#0a1a1c', t);

// R6 起的調法：在 OKLCH 裡只動明度，色相與彩度不動（超出 sRGB 才收彩度）。同一個 token 的深淺，不會變灰。
const lin = (v) =>
  (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const gam = (v) =>
  v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
export function toOklch(c) {
  const [r, g, b] = hex(c).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
const labToLin = (L, A, B) => {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};
export function oklch(L, C, h) {
  let lo = 0,
    hi = C,
    rgb = labToLin(L, C * Math.cos(h), C * Math.sin(h));
  const ok = (v) => v.every((x) => x >= -1e-4 && x <= 1 + 1e-4);
  if (!ok(rgb)) {
    for (let k = 0; k < 24; k++) {
      const mC = (lo + hi) / 2;
      if (ok(labToLin(L, mC * Math.cos(h), mC * Math.sin(h)))) lo = mC;
      else hi = mC;
    }
    rgb = labToLin(L, lo * Math.cos(h), lo * Math.sin(h));
  }
  return (
    '#' +
    rgb
      .map((v) =>
        Math.round(
          Math.min(1, Math.max(0, gam(Math.min(1, Math.max(0, v))))) * 255,
        )
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}
// tone(token, 明度, 彩度倍數)：同一個 token 的另一個深淺
export const tone = (c, L, cMul = 1) => {
  const [, C, h] = toOklch(c);
  return oklch(L, C * cMul, h);
};
// WCAG 對比
export const lum = (c) => {
  const [r, g, b] = hex(c).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// ── 高程 → 平滑輪廓 ─────────────────────────────────────
const { width: W, height: H, m: M } = elev;
function blur(src, r, passes = 2) {
  let a = Float32Array.from(src);
  for (let p = 0; p < passes; p++) {
    const b = new Float32Array(a.length);
    for (let y = 0; y < H; y++) {
      let s = 0,
        n = 0;
      for (let x = -r; x < W; x++) {
        const add = x + r,
          rem = x - r - 1;
        if (add < W) {
          s += a[y * W + add];
          n++;
        }
        if (rem >= 0) {
          s -= a[y * W + rem];
          n--;
        }
        if (x >= 0) b[y * W + x] = s / n;
      }
    }
    const c = new Float32Array(a.length);
    for (let x = 0; x < W; x++) {
      let s = 0,
        n = 0;
      for (let y = -r; y < H; y++) {
        const add = y + r,
          rem = y - r - 1;
        if (add < H) {
          s += b[add * W + x];
          n++;
        }
        if (rem >= 0) {
          s -= b[rem * W + x];
          n--;
        }
        if (y >= 0) c[y * W + x] = s / n;
      }
    }
    a = c;
  }
  return a;
}
function contours(F, level) {
  const segs = new Map(),
    pts = new Map();
  const v = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : F[y * W + x]);
  const link = (a, b) => {
    if (!segs.has(a)) segs.set(a, []);
    if (!segs.has(b)) segs.set(b, []);
    segs.get(a).push(b);
    segs.get(b).push(a);
  };
  const hk = (x, y) => {
    const k = `h${x},${y}`;
    if (!pts.has(k)) {
      const a = v(x, y),
        b = v(x + 1, y);
      pts.set(k, [x + (level - a) / (b - a), y]);
    }
    return k;
  };
  const vk = (x, y) => {
    const k = `v${x},${y}`;
    if (!pts.has(k)) {
      const a = v(x, y),
        b = v(x, y + 1);
      pts.set(k, [x, y + (level - a) / (b - a)]);
    }
    return k;
  };
  for (let y = -1; y < H; y++)
    for (let x = -1; x < W; x++) {
      const i =
        (v(x, y) >= level ? 8 : 0) |
        (v(x + 1, y) >= level ? 4 : 0) |
        (v(x + 1, y + 1) >= level ? 2 : 0) |
        (v(x, y + 1) >= level ? 1 : 0);
      if (i === 0 || i === 15) continue;
      const T = () => hk(x, y),
        R = () => vk(x + 1, y),
        B = () => hk(x, y + 1),
        L = () => vk(x, y);
      switch (i) {
        case 1:
        case 14:
          link(L(), B());
          break;
        case 2:
        case 13:
          link(B(), R());
          break;
        case 3:
        case 12:
          link(L(), R());
          break;
        case 4:
        case 11:
          link(T(), R());
          break;
        case 6:
        case 9:
          link(T(), B());
          break;
        case 7:
        case 8:
          link(T(), L());
          break;
        case 5:
          link(T(), L());
          link(B(), R());
          break;
        case 10:
          link(T(), R());
          link(L(), B());
          break;
      }
    }
  const used = new Set(),
    loops = [];
  for (const start of segs.keys()) {
    if (used.has(start)) continue;
    const loop = [start];
    used.add(start);
    let prev = null,
      cur = start;
    for (;;) {
      const next = segs.get(cur).find((n) => n !== prev && !used.has(n));
      if (next === undefined) break;
      used.add(next);
      loop.push(next);
      prev = cur;
      cur = next;
    }
    loops.push(loop.map((k) => pts.get(k)));
  }
  return loops;
}
const area = (p) =>
  Math.abs(
    p.reduce((s, [x, y], i) => {
      const [u, w] = p[(i + 1) % p.length];
      return s + x * w - u * y;
    }, 0) / 2,
  );
function smooth(p, step = 3, iters = 2) {
  let q = p.filter((_, i) => i % step === 0);
  for (let k = 0; k < iters; k++) {
    const r = [];
    for (let i = 0; i < q.length; i++) {
      const [x0, y0] = q[i],
        [x1, y1] = q[(i + 1) % q.length];
      r.push(
        [x0 * 0.75 + x1 * 0.25, y0 * 0.75 + y1 * 0.25],
        [x0 * 0.25 + x1 * 0.75, y0 * 0.25 + y1 * 0.75],
      );
    }
    q = r;
  }
  return q;
}
// 島放進 100×100 的磚：高 80，置中
export const IS = 80 / H,
  IOX = (100 - W * IS) / 2,
  IOY = 10;
const toPath = (loops) =>
  loops
    .map(
      (p) =>
        'M' +
        p
          .map(
            ([x, y]) =>
              `${(IOX + x * IS).toFixed(1)} ${(IOY + y * IS).toFixed(1)}`,
          )
          .join('L') +
        'Z',
    )
    .join('');
const landMask = blur(
  Float32Array.from(M, (v) => (v > 0 ? 1 : 0)),
  3,
);
const elevSm = blur(Float32Array.from(M), 6);
export const coast = (() => {
  const ls = contours(landMask, 0.5).sort((a, b) => area(b) - area(a));
  return toPath([smooth(ls[0], 7, 2)]);
})();
const bandPath = (lv) =>
  toPath(
    contours(elevSm, lv)
      .filter((p) => area(p) > 120)
      .map((p) => smooth(p, 7, 2)),
  );
export const BANDS = [900].map(bandPath); // 只留一道：中央山脈
export const coastSoft = (() => {
  const m2 = blur(
    Float32Array.from(M, (v) => (v > 0 ? 1 : 0)),
    7,
  );
  const ls = contours(m2, 0.5).sort((a, b) => area(b) - area(a));
  return toPath([smooth(ls[0], 6, 2)]);
})();

// ── 島的幾何：每一條水平線上的左右海岸與中線（磚座標）───
const rowSpan = (ty) => {
  const gy = Math.round((ty - IOY) / IS);
  if (gy < 0 || gy >= H) return null;
  let l = -1,
    r = -1;
  for (let x = 0; x < W; x++)
    if (landMask[gy * W + x] > 0.5) {
      if (l < 0) l = x;
      r = x;
    }
  return l < 0 ? null : [IOX + l * IS, IOX + r * IS];
};
const SPANS = [];
for (let ty = 0; ty <= 100; ty++) SPANS[ty] = rowSpan(ty);
export const firstY = SPANS.findIndex(Boolean),
  lastY = 100 - [...SPANS].reverse().findIndex(Boolean);
const mid = (ty) => {
  const y = Math.max(firstY, Math.min(lastY, Math.round(ty)));
  const s = SPANS[y];
  return (s[0] + s[1]) / 2;
};
export const inside = (x, y) => {
  const s = SPANS[Math.round(y)];
  return !!s && x >= s[0] && x <= s[1];
};
export const P = (pts) =>
  'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
const cell = (d, i, n) => `<path class="f c${i % n}" d="${d}"/>`;

// 切法一：鱗瓣
export function cutScales(step = 9.5, w = 8.6, n = 6) {
  let fills = '',
    arcs = '',
    k = 0;
  const f1 = (v) => v.toFixed(1);
  for (let y = firstY - 3; y < lastY + step; y += step, k++) {
    const m = mid(y + step * 0.5),
      xs = k % 2 ? [-w, w] : [-2 * w, 0, 2 * w];
    xs.forEach((dx, j) => {
      const cx = m + dx,
        arc = `M${f1(cx - w)} ${f1(y + step)}C${f1(cx - w)} ${f1(y + step * 0.3)} ${f1(cx - w * 0.55)} ${f1(y)} ${f1(cx)} ${f1(y)}C${f1(cx + w * 0.55)} ${f1(y)} ${f1(cx + w)} ${f1(y + step * 0.3)} ${f1(cx + w)} ${f1(y + step)}`;
      fills += `<path class="f nl c${(k * 3 + j * 2) % n}" d="${arc}L${f1(cx + w)} ${f1(y + step * 2.2)}L${f1(cx - w)} ${f1(y + step * 2.2)}Z"/>`;
      arcs += `<path class="arc" d="${arc}"/>`;
    });
  }
  return fills + arcs;
}
// 切法二：葉脈
export function cutVeins(gap = 12, n = 6) {
  const spine = (y) => [mid(y) + 2.4 * Math.sin(y / 6.5), y];
  const branch = (y, side) => {
    const [sx, sy] = spine(y),
      pts = [];
    for (let t = 0; t <= 1.0001; t += 0.125) {
      const cx = sx + side * 13,
        cy = sy + 1.5,
        ex = sx + side * 34,
        ey = sy - 15;
      pts.push([
        (1 - t) ** 2 * sx + 2 * (1 - t) * t * cx + t * t * ex,
        (1 - t) ** 2 * sy + 2 * (1 - t) * t * cy + t * t * ey,
      ]);
    }
    return pts;
  };
  const spineSeg = (y0, y1) => {
    const pts = [];
    for (let y = y0; y >= y1; y -= 2) pts.push(spine(y));
    pts.push(spine(y1));
    return pts;
  };
  let o = '',
    idx = 0;
  for (const side of [-1, 1]) {
    const ys = [];
    for (
      let y = firstY - 14 + (side > 0 ? gap / 2 : 0);
      y < lastY + 30;
      y += gap
    )
      ys.push(y);
    for (let i = 0; i < ys.length - 1; i++) {
      const a = branch(ys[i], side),
        b = branch(ys[i + 1], side);
      o += cell(
        P([...a, ...b.reverse(), ...spineSeg(ys[i + 1], ys[i])]),
        idx * 2 + (side > 0 ? 3 : 0) + i,
        n,
      );
      idx++;
    }
  }
  return o;
}
// 切法三：冰裂（Voronoi）
export function cutCrackle(step = 14, n = 6, seed = 5) {
  let a = seed;
  const rnd = () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
  const seeds = [];
  for (let y = firstY + 3, k = 0; y < lastY; y += step * 0.82, k++)
    for (let x = 20 + (k % 2 ? step / 2 : 0); x < 82; x += step) {
      const px = x + (rnd() - 0.5) * step * 0.55,
        py = y + (rnd() - 0.5) * step * 0.5;
      if (
        inside(px, Math.min(99, Math.max(1, py))) ||
        inside(px + 3, py) ||
        inside(px - 3, py)
      )
        seeds.push([px, py]);
    }
  const clipHalf = (poly, [ax, ay], [bx, by]) => {
    const mx = (ax + bx) / 2,
      my = (ay + by) / 2,
      nx = bx - ax,
      ny = by - ay,
      f = ([x, y]) => (x - mx) * nx + (y - my) * ny,
      out = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i],
        q = poly[(i + 1) % poly.length],
        fp = f(p),
        fq = f(q);
      if (fp <= 0) out.push(p);
      if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) {
        const t = fp / (fp - fq);
        out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
    return out;
  };
  const colors = [];
  return seeds
    .map((s, i) => {
      let poly = [
        [-20, -20],
        [120, -20],
        [120, 120],
        [-20, 120],
      ];
      seeds.forEach((t, j) => {
        if (j !== i && poly.length) poly = clipHalf(poly, s, t);
      });
      const near = seeds
        .map((t, j) => [Math.hypot(t[0] - s[0], t[1] - s[1]), j])
        .filter(([, j]) => j < i)
        .sort((p, q) => p[0] - q[0])
        .slice(0, 4)
        .map(([, j]) => colors[j]);
      let c = i % n;
      for (let k = 0; k < n; k++) {
        if (!near.includes((i + k) % n)) {
          c = (i + k) % n;
          break;
        }
      }
      colors[i] = c;
      return poly.length ? cell(P(poly), c, n) : '';
    })
    .join('');
}

// ── 花葉文法 ──────────────────────────────
// 實物的線是凸起的白線、粗細不勻；釉在凹處積得深；花瓣有缺口、葉有中脈。
export const leaf = (x, y, ang, len, w = 0.3) =>
  `<g transform="translate(${x} ${y}) rotate(${ang})"><path class="f lf" d="M0 0C${len * 0.2} ${-len * w} ${len * 0.72} ${-len * w * 0.85} ${len} 0C${len * 0.72} ${len * w * 0.85} ${len * 0.2} ${len * w} 0 0Z"/><path class="vein" d="M${len * 0.08} 0L${len * 0.9} 0M${len * 0.35} 0L${len * 0.5} ${-len * w * 0.45}M${len * 0.35} 0L${len * 0.5} ${len * w * 0.45}M${len * 0.6} 0L${len * 0.72} ${-len * w * 0.32}M${len * 0.6} 0L${len * 0.72} ${len * w * 0.32}"/></g>`;
export const quarterRose = (rot) => {
  const lobes = [15, 45, 75]
    .map(
      (a) =>
        `<path class="f r1" transform="rotate(${a})" d="M10.5 -1.8C15 -3.6 20 -6.2 25.5 -4.6C29.5 -2.8 29.5 2.8 25.5 4.6C20 6.2 15 3.6 10.5 1.8Z"/>`,
    )
    .join('');
  return `<g transform="rotate(${rot} 50 50)">${lobes}<path class="f r2" d="M0 0L11 0A11 11 0 0 1 0 11Z"/><path class="f r3" d="M0 0L5 0A5 5 0 0 1 0 5Z"/></g>`;
};
export const NOTCH =
  'M50 50C36 42 33 24 44 14C47 12 49 14 50 17C51 14 53 12 56 14C67 24 64 42 50 50Z';
export const NOTCH_S =
  'M50 50C42 45 40 35 46 29C48 28 49 29 50 31C51 29 52 28 54 29C60 35 58 45 50 50Z';
export const ring = (d, n, off, cls) =>
  Array.from(
    { length: n },
    (_, i) =>
      `<path class="f ${cls}" d="${d}" transform="rotate(${off + (360 / n) * i} 50 50)"/>`,
  ).join('');
export const sprigs =
  leaf(9, 37, -62, 21) +
  leaf(20, 24, -28, 17, 0.34) +
  leaf(91, 63, 118, 21) +
  leaf(80, 76, 152, 17, 0.34);
export const roses = [0, 90, 180, 270].map(quarterRose).join('');

// 一片磚（R2–R5 的畫法）：fills（釉面）＋ lines（凸線）兩層，凸線打光、在釉面上落一點深色
export function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++)
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return h;
}
export function tileSvg(
  { ground, css, body, relief = true, extra = '' },
  size = '',
) {
  const id = 't' + Math.abs(hash(css + body)).toString(36);
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ${size} class="tile ${id}"><style>.${id} .f{stroke:none}${css.replace(/(^|})\s*\./g, `$1.${id} .`)}.${id} .ln *{fill:none!important;stroke:${CREAM};stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.${id} .ln .vein{stroke-width:.8}.${id} .fl .vein,.${id} .fl .arc{display:none}.${id} .ln .nl{display:none}</style>
<g clip-path="url(#clip)"><rect width="100" height="100" fill="${ground}"/><g class="fl" ${relief ? 'filter="url(#wob)"' : ''}>${body}</g>${relief ? `<g class="ln" filter="url(#tube)">${body}</g><rect width="100" height="100" fill="url(#gloss)"/>` : `<g class="ln">${body}</g>`}${extra}</g></svg>`;
}

// 頁面共用的 defs：磚的圓角、島的裁切、凸線的抖動與打光、釉面的光澤
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<clipPath id="clip"><rect width="100" height="100" rx="3"/></clipPath>
<clipPath id="isl"><path d="${coast}"/></clipPath><clipPath id="islS"><path d="${coastSoft}"/></clipPath>
<filter id="wob" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.3" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="tube" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G" result="g"/>
  <feGaussianBlur in="g" stdDeviation=".9" result="sb"/><feOffset in="sb" dx=".5" dy=".7" result="so"/>
  <feComponentTransfer in="so" result="sh"><feFuncR type="linear" slope="0"/><feFuncG type="linear" slope="0"/><feFuncB type="linear" slope="0"/><feFuncA type="linear" slope=".42"/></feComponentTransfer>
  <feGaussianBlur in="g" stdDeviation=".55" result="hb"/>
  <feSpecularLighting in="hb" surfaceScale="2.4" specularConstant=".9" specularExponent="18" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="225" elevation="52"/></feSpecularLighting>
  <feComposite in="sp" in2="g" operator="in" result="spc"/>
  <feMerge><feMergeNode in="sh"/><feMergeNode in="g"/><feMergeNode in="spc"/></feMerge>
</filter>
<linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient>
</defs></svg>`;
