// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 花磚的 three.js 渲染＋上釉（瀏覽器模組）。r6/q5-glaze2.html 起共用，之後牆與兩套預設也從這裡拿。
// 頁面先用 importmap 指好 three，再 import { renderScenes } from './glaze.js'。
//
// 釉有兩版（場景的 gv）：
//   1：12/04 13:03 那一版（r6/q4-material.html 的第 3 片），公式照抄，只把常數照解析度換算。
//   2：精緻版（哲宇 13:03「好很多！ 不過可以釉面 質感 有機感所有這種方向的更精緻」）：
//      凸線像手擠的（走向、高低有一點不均）、斑駁有流向、細釉粒、積釉沿線有深有淺、
//      積釉處顏色略偏（綠往藍、粉往珊瑚）、淺色釉上很淡的開片、細橘皮紋與小氣孔、光澤有濃有淡。
// 釉的依據：深井註 2「凸處釉薄、凹處積釉較濃」。燈、色調映射、磚體與 r6/render.html 一樣。
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';

const loadCanvas = (url, W, H, rep) =>
  new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const x = c.getContext('2d');
      const tw = W / rep[0],
        th = H / rep[1];
      for (let j = 0; j < rep[1]; j++)
        for (let i = 0; i < rep[0]; i++)
          x.drawImage(img, i * tw, j * th, tw, th);
      res(c);
    };
    img.onerror = () => rej(new Error('load ' + url));
    img.src = url;
  });

// ── 顏色：sRGB ↔ 線性 ↔ OKLab ──
const LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  const c = i / 255;
  LIN[i] = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
const SRGB = new Uint8ClampedArray(4097);
for (let i = 0; i <= 4096; i++) {
  const c = i / 4096;
  SRGB[i] = Math.round(
    255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055),
  );
}
const enc = (v) => SRGB[v <= 0 ? 0 : v >= 1 ? 4096 : (v * 4096) | 0];
function lab(r, g, b, o) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
    m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
    s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  o[0] = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  o[1] = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  o[2] = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
}
function rgb(L, a, b, o) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  o[0] = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  o[1] = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  o[2] = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
}

// ── 雜訊：值雜訊，五次曲線內插（法線用得到一階導數，要連續） ──
// 磚的格位偏移（12/04 16:2x 加）：單片場景都在 (0,0)，給 sc.seed 讓每片的斑駁、積釉、針孔落在不同位置。
// 沒給 seed 的場景是 0，輸出跟之前一樣。
let T0 = 0;
function hash(x, y, s) {
  let h =
    Math.imul(x | 0, 374761393) +
    Math.imul(y | 0, 668265263) +
    Math.imul(s, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return ((h >>> 0) / 4294967296) * 2 - 1;
}
function noise(x, y, s) {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    xf = x - xi,
    yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10),
    v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const a = hash(xi, yi, s),
    b = hash(xi + 1, yi, s),
    c = hash(xi, yi + 1, s),
    d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y, s) =>
  noise(x, y, s) * 0.65 + noise(x * 2.1 + 5.3, y * 2.1 + 1.7, s + 1) * 0.35;
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

const px = (cv, W, H, blur) => {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true });
  if (blur) x.filter = 'blur(' + blur + 'px)';
  x.drawImage(cv, 0, 0);
  const d = x.getImageData(0, 0, W, H).data;
  c.width = c.height = 0;
  return d;
};
const toCanvas = (data, W, H) => {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  c.getContext('2d').putImageData(new ImageData(data, W, H), 0, 0);
  return c;
};

// 浮點的高斯模糊（三次方框近似，邊緣夾住不塌）。canvas 的 blur 只有 8 位元，近看凸線與反光會出現一階一階的等高線
function boxH(s, d, W, H, r) {
  const n = 2 * r + 1;
  for (let y = 0; y < H; y++) {
    const o = y * W;
    let acc = 0;
    for (let i = -r; i <= r; i++)
      acc += s[o + (i < 0 ? 0 : i > W - 1 ? W - 1 : i)];
    for (let x = 0; x < W; x++) {
      d[o + x] = acc / n;
      const xa = x + r + 1,
        xr = x - r;
      acc += s[o + (xa > W - 1 ? W - 1 : xa)] - s[o + (xr < 0 ? 0 : xr)];
    }
  }
}
function boxV(s, d, W, H, r) {
  const n = 2 * r + 1;
  for (let x = 0; x < W; x++) {
    let acc = 0;
    for (let i = -r; i <= r; i++)
      acc += s[(i < 0 ? 0 : i > H - 1 ? H - 1 : i) * W + x];
    for (let y = 0; y < H; y++) {
      d[y * W + x] = acc / n;
      const ya = y + r + 1,
        yr = y - r;
      acc +=
        s[(ya > H - 1 ? H - 1 : ya) * W + x] - s[(yr < 0 ? 0 : yr) * W + x];
    }
  }
}
function blurF(src, W, H, sigma) {
  const r = Math.max(1, Math.round((Math.sqrt(4 * sigma * sigma + 1) - 1) / 2));
  const a = Float32Array.from(src),
    b = new Float32Array(src.length);
  for (let p = 0; p < 3; p++) {
    boxH(a, b, W, H, r);
    boxV(b, a, W, H, r);
  }
  return a;
}

let BODY = null; // 素坯（磚身側面同一色）的 OKLab
const body = () => {
  if (!BODY) {
    BODY = [0, 0, 0];
    lab(LIN[0xe6], LIN[0xdc], LIN[0xcb], BODY);
  }
  return BODY;
};
// 厚度 t＝1 時就是設計的顏色；t＞1（積釉）變深、略濃；t＜1（釉薄）亮度往素坯靠、色相留著。
// shift：積釉處色相偏移（弧度／每單位厚度），第 1 版是 0。
function glazeLab(t, o, shift) {
  if (t >= 1) {
    const d = (t - 1) * 1.4 * o[0] * (1 - o[0]) ** 1.5;
    const cm = 1 + 0.15 * (t - 1);
    o[0] -= d;
    let a = o[1] * cm,
      b = o[2] * cm;
    if (shift) {
      const th = shift * (t - 1),
        c = Math.cos(th),
        s = Math.sin(th);
      const a2 = a * c - b * s;
      b = a * s + b * c;
      a = a2;
    }
    o[1] = a;
    o[2] = b;
  } else {
    const f = (1 - t) * 0.9,
      cm = 1 - 0.25 * f;
    o[0] += (body()[0] - o[0]) * f;
    o[1] *= cm;
    o[2] *= cm;
  }
}

// ── 第 1 版（13:03） ──
function bake1(colorC, fillC, hRaw, W, Ht, sc) {
  const k = sc.ppt / 2048,
    P = sc.ppt;
  const C = px(colorC, W, Ht),
    F = px(fillC, W, Ht),
    Fb = px(fillC, W, Ht, 7 * k),
    Fw = px(fillC, W, Ht, 14 * k),
    H = px(hRaw, W, Ht),
    Hp = px(hRaw, W, Ht, 22 * k);
  const O = new Uint8ClampedArray(W * Ht * 4);
  const q = [0, 0, 0],
    r = [0, 0, 0],
    w = [0, 0, 0],
    ln = [0, 0, 0];
  for (let y = 0; y < Ht; y++) {
    const v = y / P,
      tj = Math.floor(v),
      fv = v - tj;
    for (let x = 0; x < W; x++) {
      const u = x / P,
        ti = Math.floor(u),
        fu = u - ti,
        i = (y * W + x) * 4;
      const s = 7 + (ti + T0) * 31 + tj * 97;
      const n1 = fbm(fu * 2.6, fv * 2.6, s),
        n2 = noise(fu * 13, fv * 13, s + 3),
        n3 = noise(fu * 7, fv * 7, s + 5);
      const tileDepth = hash(ti + T0, tj, 11) * 0.18;
      const la = clamp01((H[i] - 58) / 197),
        dens = clamp01((Hp[i] - 58) / 197);
      const pool = Math.min(0.7, Math.max(0, dens * 2 - la));
      const edge = Math.min(fu, 1 - fu, fv, 1 - fv);
      const t =
        1.05 +
        1.5 * pool +
        0.38 * n1 +
        0.12 * n2 +
        tileDepth -
        0.3 * (1 - smooth(0, 0.022, edge));
      const m = 0.3 + 0.4 * (n3 * 0.5 + 0.5);
      lab(
        LIN[F[i]] * (1 - m) + LIN[Fb[i]] * m,
        LIN[F[i + 1]] * (1 - m) + LIN[Fb[i + 1]] * m,
        LIN[F[i + 2]] * (1 - m) + LIN[Fb[i + 2]] * m,
        q,
      );
      glazeLab(t, q, 0);
      rgb(q[0], q[1], q[2], r);
      lab(LIN[C[i]], LIN[C[i + 1]], LIN[C[i + 2]], ln);
      glazeLab(0.86 + 0.1 * n2, ln, 0);
      rgb(ln[0], ln[1], ln[2], w);
      lab(LIN[Fw[i]], LIN[Fw[i + 1]], LIN[Fw[i + 2]], q);
      glazeLab(t, q, 0);
      rgb(q[0], q[1], q[2], ln);
      const a = la * (0.8 + 0.1 * n3);
      for (let c = 0; c < 3; c++) {
        const lineC = w[c] * 0.8 + ln[c] * 0.2;
        O[i + c] = enc(r[c] * (1 - a) + lineC * a);
      }
      O[i + 3] = 255;
    }
  }
  return { color: toCanvas(O, W, Ht), height: hRaw, rough: null };
}
const wave1 = (x, y, P) => {
  const u = x / P,
    v = y / P,
    ti = Math.floor(u),
    tj = Math.floor(v),
    fu = u - ti,
    fv = v - tj,
    s = 50 + (ti + T0) * 31 + tj * 97;
  return (
    0.25 * noise(fu * 2.2, fv * 2.2, s) + 0.035 * noise(fu * 9, fv * 9, s + 1)
  );
};

// ── 第 2 版（精緻版） ──
// 手擠的凸線：顏色、色塊、高度三張貼圖用同一個位移場重新取樣（線的走向有一點不均），凸線高度沿線有高有低。
// flaws（哲宇 13:11「也加入一些正常但是有機的瑕疵 扭曲」）：線走得再歪一點、色釉跟凸線沒對準（每片偏一點）、線有粗有細。
function handmade(colorC, fillC, hRaw, W, Ht, P, flaws) {
  const C = px(colorC, W, Ht),
    F = px(fillC, W, Ht),
    H = px(hRaw, W, Ht);
  const C2 = new Uint8ClampedArray(C.length),
    F2 = new Uint8ClampedArray(F.length),
    H2 = new Uint8ClampedArray(H.length);
  const amp = P / 100; // 一個單位幾像素（磚寬 100 單位）
  const A1 = flaws ? 0.22 : 0.17,
    A2 = flaws ? 0.06 : 0.05;
  const Hn = flaws ? new Float32Array(W * Ht) : null,
    HV = flaws ? new Float32Array(W * Ht) : null;
  for (let y = 0; y < Ht; y++) {
    const v = y / P,
      tj = Math.floor(v),
      fv = v - tj;
    for (let x = 0; x < W; x++) {
      const u = x / P,
        ti = Math.floor(u),
        fu = u - ti,
        s = 300 + (ti + T0) * 31 + tj * 97;
      const wx =
        (A1 * noise(fu * 4, fv * 4, s + 1) +
          A2 * noise(fu * 17, fv * 17, s + 2)) *
        amp;
      const wy =
        (A1 * noise(fu * 4, fv * 4, s + 3) +
          A2 * noise(fu * 17, fv * 17, s + 4)) *
        amp;
      let sx = x + wx,
        sy = y + wy;
      sx = sx < 0 ? 0 : sx > W - 1.001 ? W - 1.001 : sx;
      sy = sy < 0 ? 0 : sy > Ht - 1.001 ? Ht - 1.001 : sy;
      const x0 = sx | 0,
        y0 = sy | 0,
        ax = sx - x0,
        ay = sy - y0;
      const i00 = (y0 * W + x0) * 4,
        i10 = i00 + 4,
        i01 = i00 + W * 4,
        i11 = i01 + 4,
        o = (y * W + x) * 4;
      const w00 = (1 - ax) * (1 - ay),
        w10 = ax * (1 - ay),
        w01 = (1 - ax) * ay,
        w11 = ax * ay;
      for (let c = 0; c < 3; c++)
        C2[o + c] =
          C[i00 + c] * w00 +
          C[i10 + c] * w10 +
          C[i01 + c] * w01 +
          C[i11 + c] * w11;
      // 色釉沒對準：每片的色塊整片偏一點（0.55 單位以內；線寬 1.5，所以有的地方色塊會跑出線外），凸線不動
      let fx = sx,
        fy = sy;
      if (flaws) {
        fx += 0.55 * hash(ti + T0, tj, 71) * amp;
        fy += 0.55 * hash(ti + T0, tj, 72) * amp;
        fx = fx < 0 ? 0 : fx > W - 1.001 ? W - 1.001 : fx;
        fy = fy < 0 ? 0 : fy > Ht - 1.001 ? Ht - 1.001 : fy;
      }
      {
        const x1 = fx | 0,
          y1 = fy | 0,
          bx = fx - x1,
          by = fy - y1,
          j00 = (y1 * W + x1) * 4,
          j10 = j00 + 4,
          j01 = j00 + W * 4,
          j11 = j01 + 4;
        for (let c = 0; c < 3; c++)
          F2[o + c] =
            F[j00 + c] * (1 - bx) * (1 - by) +
            F[j10 + c] * bx * (1 - by) +
            F[j01 + c] * (1 - bx) * by +
            F[j11 + c] * bx * by;
      }
      const hv = 0.8 + 0.3 * (noise(fu * 9, fv * 9, s + 5) * 0.5 + 0.5); // 擠出來的線有高有低
      const h = H[i00] * w00 + H[i10] * w10 + H[i01] * w01 + H[i11] * w11;
      H2[o] = H2[o + 1] = H2[o + 2] = h <= 58 ? h : 58 + (h - 58) * hv;
      C2[o + 3] = F2[o + 3] = H2[o + 3] = 255;
      if (flaws) {
        Hn[o >> 2] = clamp01((h - 58) / 197);
        HV[o >> 2] = hv;
      }
    }
  }
  if (flaws) {
    // 線有粗有細：把線糊開一點，再用沿線變動的門檻切回來（門檻高＝線細）
    const Hs = blurF(Hn, W, Ht, 0.22 * amp);
    for (let y = 0; y < Ht; y++) {
      const v = y / P,
        tj = Math.floor(v),
        fv = v - tj;
      for (let x = 0; x < W; x++) {
        const u = x / P,
          ti = Math.floor(u),
          fu = u - ti,
          s = 300 + (ti + T0) * 31 + tj * 97,
          j = y * W + x;
        const th = 0.5 + 0.17 * noise(fu * 6, fv * 6, s + 6);
        const l = smooth(th - 0.14, th + 0.14, Hs[j]);
        H2[j * 4] = H2[j * 4 + 1] = H2[j * 4 + 2] = 58 + l * 197 * HV[j];
      }
    }
  }
  return {
    color: toCanvas(C2, W, Ht),
    fill: toCanvas(F2, W, Ht),
    height: toCanvas(H2, W, Ht),
  };
}
// 開片（貫入）：細的不規則網，只在淺色釉上看得到；有的裂紋染得深、有的幾乎看不見
function craze(fu, fv, s) {
  const sc = 17,
    x = fu * sc,
    y = fv * sc,
    xi = Math.floor(x),
    yi = Math.floor(y);
  let d1 = 9,
    d2 = 9;
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      const cx = xi + i,
        cy = yi + j;
      const qx = cx + 0.5 + 0.42 * hash(cx, cy, s + 51),
        qy = cy + 0.5 + 0.42 * hash(cx, cy, s + 52);
      const dd = (qx - x) * (qx - x) + (qy - y) * (qy - y);
      if (dd < d1) {
        d2 = d1;
        d1 = dd;
      } else if (dd < d2) d2 = dd;
    }
  const e = Math.sqrt(d2) - Math.sqrt(d1);
  const vis = smooth(0.15, 0.75, noise(x * 0.45, y * 0.45, s + 53) * 0.5 + 0.5);
  return (1 - smooth(0.004, 0.02, e)) * vis;
}
// 鐵點：坯土裡的鐵在釉下燒成的褐色小點，淺色釉上看得到、深色釉上幾乎看不到
function ironSpot(o, k) {
  const f = k * smooth(0.5, 0.8, o[0]) * 0.85;
  o[0] += (0.42 - o[0]) * f;
  o[1] += (0.03 - o[1]) * f;
  o[2] += (0.06 - o[2]) * f;
}
// 每片像素少的時候（牆），波長不到幾個像素的細節會變成雜點：依每片幾像素淡出。
// 每片 1024 以上全部是 1，所以單片與 3×3 的樣張不受影響。
function lodOf(P) {
  return {
    grain: smooth(2, 4.5, P / 110), // 110 週期／片的細釉粒
    craze: smooth(400, 900, P), // 開片的細裂紋
    spot: smooth(1.5, 3, (P / 40) * 0.28), // 鐵點的直徑
    pore: smooth(1.2, 3, (P / 30) * 0.1), // 氣孔的直徑
  };
}
let LOD = lodOf(2048);
// 出 2x 圖時 ppt 加大、讓貼圖跟得上畫布，sc.lodP 釘住原本的 ppt，細節淡出照舊、外觀不變（12/04 22:4x）。
// 沒給 lodP 的場景是 0，照 ppt 算，輸出跟之前一樣。
let LODP = 0;
function bake2(colorC0, fillC0, hRaw0, W, Ht, sc) {
  const k = sc.ppt / 2048,
    P = sc.ppt;
  LOD = lodOf(LODP || P);
  const flaws = !!sc.flaws;
  const hm = handmade(colorC0, fillC0, hRaw0, W, Ht, P, flaws);
  // 有瑕疵那一版線變粗變細，凸線的顏色改用固定的線色（貼圖上的線色只畫在原本的線寬裡）
  const LW = sc.line
    ? [1, 3, 5].map((i) => LIN[parseInt(sc.line.slice(i, i + 2), 16)])
    : null;
  const C = px(hm.color, W, Ht),
    F = px(hm.fill, W, Ht),
    Fb = px(hm.fill, W, Ht, 7 * k),
    Fw = px(hm.fill, W, Ht, 14 * k),
    H = px(hm.height, W, Ht),
    Hp = px(hm.height, W, Ht, 22 * k);
  const O = new Uint8ClampedArray(W * Ht * 4),
    R = new Uint8ClampedArray(W * Ht * 4);
  const relief = flaws ? new Float32Array(W * Ht) : null; // 縮釉處凹下、邊上釉堆起（只進法線）
  const q = [0, 0, 0],
    r = [0, 0, 0],
    w = [0, 0, 0],
    ln = [0, 0, 0];
  const SHIFT = 0.14; // 積釉處色相略偏：綠往藍、粉往珊瑚
  for (let y = 0; y < Ht; y++) {
    const v = y / P,
      tj = Math.floor(v),
      fv = v - tj;
    for (let x = 0; x < W; x++) {
      const u = x / P,
        ti = Math.floor(u),
        fu = u - ti,
        i = (y * W + x) * 4;
      const s = 7 + (ti + T0) * 31 + tj * 97;
      // 斑駁有流向：先扭一次座標再取雜訊，是流開的釉，不是圓的雲
      const q1 = noise(fu * 1.7, fv * 1.7, s + 31),
        q2 = noise(fu * 1.7 + 4.1, fv * 1.7 + 2.3, s + 32);
      const flow = fbm(fu * 2.4 + 0.9 * q1, fv * 2.4 + 0.9 * q2, s);
      const n2 = noise(fu * 11 + 0.6 * q2, fv * 11 + 0.6 * q1, s + 3);
      const n3 = noise(fu * 6 + 0.8 * q1, fv * 6 + 0.8 * q2, s + 5);
      const grain =
        0.6 * noise(fu * 48, fv * 48, s + 41) +
        0.4 * LOD.grain * noise(fu * 110, fv * 110, s + 42); // 細釉粒
      const along = noise(fu * 8, fv * 8, s + 43) * 0.5 + 0.5; // 積釉沿線有深有淺
      const tileDepth = hash(ti + T0, tj, 11) * 0.18;
      const la = clamp01((H[i] - 58) / 197),
        dens = clamp01((Hp[i] - 58) / 197);
      const pool =
        Math.min(0.75, Math.max(0, dens * 2 - la)) * (0.6 + 0.8 * along);
      const edge = Math.min(fu, 1 - fu, fv, 1 - fv);
      const t =
        1.05 +
        1.5 * pool +
        0.34 * flow +
        0.1 * n2 +
        0.045 * grain +
        tileDepth -
        0.3 * (1 - smooth(0, 0.022, edge));
      const m = 0.3 + 0.45 * (n3 * 0.5 + 0.5);
      // 瑕疵（只有 flaws 那一版）：縮釉露胎（幾小塊釉縮開、邊上釉堆厚）、溢過線、鐵點
      let crawl = 0,
        ring = 0,
        over = 0,
        spot = 0;
      if (flaws) {
        // 縮釉要小、要少：頻率高一點、門檻高一點（第一次試 5／0.83 縮出一整條，像抹過去的）
        const cn =
          noise(fu * 10 + 0.6 * q1, fv * 10 + 0.6 * q2, s + 61) * 0.5 + 0.5;
        // 哲宇 13:2x 看了第一版：「那個瑕疵好像太多了XDDD」→ 縮釉只留約四分之一的磚、每片一兩處；溢線、鐵點也減
        // 縮釉減量後還是像一塊塊方形貼紙（值雜訊在高門檻的等高線是方的），預設關掉；sc.crawl 才開
        const on = sc.crawl && hash(ti + T0, tj, 63) > 0.5 ? 1 : 0;
        crawl = on * smooth(0.915, 0.935, cn) * (1 - la);
        ring = on * smooth(0.89, 0.915, cn) * (1 - smooth(0.915, 0.935, cn));
        over = smooth(
          0.8,
          0.9,
          noise(fu * 7 + 0.4 * q1, fv * 7 + 0.4 * q2, s + 65) * 0.5 + 0.5,
        );
        const g = 40,
          cx = Math.floor(fu * g),
          cy = Math.floor(fv * g);
        if (hash(cx, cy, s + 67) > 0.985) {
          const ox = cx + 0.5 + 0.2 * hash(cx, cy, s + 68),
            oy = cy + 0.5 + 0.2 * hash(cx, cy, s + 69),
            rad = 0.1 + 0.08 * (hash(cx, cy, s + 70) * 0.5 + 0.5);
          const d = Math.hypot(fu * g - ox, fv * g - oy) / rad;
          if (d < 1) spot = LOD.spot * (1 - d * d) * (1 - d * d);
        }
      }
      const tt = t + 0.45 * ring;
      if (relief) relief[y * W + x] = -0.05 * crawl + 0.025 * ring;
      lab(
        LIN[F[i]] * (1 - m) + LIN[Fb[i]] * m,
        LIN[F[i + 1]] * (1 - m) + LIN[Fb[i + 1]] * m,
        LIN[F[i + 2]] * (1 - m) + LIN[Fb[i + 2]] * m,
        q,
      );
      glazeLab(tt, q, SHIFT);
      const cz = LOD.craze ? LOD.craze * craze(fu, fv, s) : 0;
      q[0] -= cz * 0.07 * smooth(0.6, 0.9, q[0]);
      if (crawl) {
        const B = body(),
          f = crawl * 0.88;
        q[0] += (B[0] - 0.02 - q[0]) * f;
        q[1] += (B[1] - q[1]) * f;
        q[2] += (B[2] - q[2]) * f;
      }
      if (spot) ironSpot(q, spot);
      rgb(q[0], q[1], q[2], r);
      if (LW) lab(LW[0], LW[1], LW[2], ln);
      else lab(LIN[C[i]], LIN[C[i + 1]], LIN[C[i + 2]], ln);
      glazeLab(0.84 + 0.1 * n2 + 0.04 * grain, ln, SHIFT);
      ln[0] -= cz * 0.07 * smooth(0.6, 0.9, ln[0]);
      if (spot) ironSpot(ln, spot);
      rgb(ln[0], ln[1], ln[2], w);
      lab(LIN[Fw[i]], LIN[Fw[i + 1]], LIN[Fw[i + 2]], q);
      glazeLab(tt, q, SHIFT);
      rgb(q[0], q[1], q[2], ln);
      const a = la * (0.78 + 0.12 * n3) * (1 - 0.7 * over);
      for (let c = 0; c < 3; c++) {
        const lineC = w[c] * 0.8 + ln[c] * 0.2;
        O[i + c] = enc(r[c] * (1 - a) + lineC * a);
      }
      O[i + 3] = 255;
      // 光澤有濃有淡：釉流到、積釉的地方亮一點（清漆粗糙度的倍數，綠色通道）
      const rr = clamp01(
        0.75 - 0.2 * flow - 0.25 * pool + 0.06 * grain + 0.6 * crawl,
      );
      R[i] = R[i + 1] = R[i + 2] = rr * 255;
      R[i + 3] = 255;
    }
  }
  return {
    color: toCanvas(O, W, Ht),
    height: hm.height,
    rough: toCanvas(R, W, Ht),
    relief,
  };
}
// 釉面：大起伏＋細橘皮紋＋小氣孔（只進法線，不進位移）
function wave2(x, y, P) {
  const u = x / P,
    v = y / P,
    ti = Math.floor(u),
    tj = Math.floor(v),
    fu = u - ti,
    fv = v - tj,
    s = 50 + (ti + T0) * 31 + tj * 97;
  let h =
    0.25 * noise(fu * 2.2, fv * 2.2, s) +
    0.035 * noise(fu * 9, fv * 9, s + 1) +
    0.0025 * noise(fu * 36, fv * 36, s + 2);
  const g = 30,
    cx = Math.floor(fu * g),
    cy = Math.floor(fv * g);
  if (hash(cx, cy, s + 9) > 0.97) {
    const ox = cx + 0.5 + 0.3 * hash(cx, cy, s + 10),
      oy = cy + 0.5 + 0.3 * hash(cx, cy, s + 11);
    const d = Math.hypot(fu * g - ox, fv * g - oy) / 0.05;
    if (d < 1) h -= lodOf(LODP || P).pore * 0.008 * (1 - d * d) * (1 - d * d);
  }
  return h;
}

function stats(cv, key) {
  const n = cv.width,
    d = cv.getContext('2d').getImageData(0, 0, n, n).data,
    Ls = [],
    Cs = [],
    o = [0, 0, 0];
  const m = Math.round(n * 0.04);
  for (let y = m; y < n - m; y += 2)
    for (let x = m; x < n - m; x += 2) {
      const i = (y * n + x) * 4;
      lab(LIN[d[i]], LIN[d[i + 1]], LIN[d[i + 2]], o);
      Ls.push(o[0]);
      Cs.push(Math.hypot(o[1], o[2]));
    }
  const pct = (a, p) => {
    a.sort((x, y) => x - y);
    return a[Math.min(a.length - 1, Math.floor(p * a.length))];
  };
  const s = {
    cMed: pct(Cs, 0.5),
    c90: pct(Cs, 0.9),
    l10: pct(Ls, 0.1),
    l90: pct(Ls, 0.9),
  };
  const el = document.getElementById('st-' + key);
  if (el)
    el.textContent =
      '彩度 中位 ' +
      s.cMed.toFixed(3) +
      '・九成位 ' +
      s.c90.toFixed(3) +
      '\n明度 一成位 ' +
      s.l10.toFixed(2) +
      '・九成位 ' +
      s.l90.toFixed(2);
  return s;
}
function shrink(src, dst) {
  let c = src;
  while (c.width / 2 >= dst.width) {
    const h = document.createElement('canvas');
    h.width = h.height = Math.round(c.width / 2);
    const x = h.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(c, 0, 0, h.width, h.height);
    c = h;
  }
  const x = dst.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.drawImage(c, 0, 0, dst.width, dst.height);
}

const GLAZE = { roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.08 };

async function renderScene(sc, texDir) {
  const canvas = document.getElementById('c-' + sc.key);
  const W = sc.cols * sc.ppt,
    Ht = sc.rows * sc.ppt;
  const k = sc.ppt / 2048,
    sk = sc.shadow / 110;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(1);
  renderer.setSize(sc.w, sc.h, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(50, 32, 16),
      new THREE.MeshBasicMaterial({ color: 0x5a5856, side: THREE.BackSide }),
    ),
  );
  const box = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 18),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  box.material.color.setScalar(5);
  box.position.set(-22, 30, -18);
  box.lookAt(0, 0, 0);
  studio.add(box);
  const fillBox = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 10),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  fillBox.material.color.setScalar(1.2);
  fillBox.position.set(30, 18, 25);
  fillBox.lookAt(0, 0, 0);
  studio.add(fillBox);
  const envRT = pmrem.fromScene(studio, 0.02);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 1.15;
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-110 * sk, 90 * sk, -70 * sk);
  key.castShadow = true;
  key.shadow.mapSize.set(sc.map, sc.map);
  Object.assign(key.shadow.camera, {
    left: -sc.shadow,
    right: sc.shadow,
    top: sc.shadow,
    bottom: -sc.shadow,
    near: 1,
    far: 400 * sk,
  });
  key.shadow.radius = 6;
  const texel = (2 * sc.shadow) / sc.map / (220 / 2048);
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.05 * texel;
  scene.add(key);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(1000 * sk, 1000 * sk),
    new THREE.ShadowMaterial({ opacity: 0.16 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -8;
  floor.receiveShadow = true;
  scene.add(floor);

  // 單片的貼圖重複 cols×rows 次（同一個模子）；整面牆的貼圖本身就是整面（sc.whole），不重複
  const rep = sc.whole ? [1, 1] : [sc.cols, sc.rows];
  const [colorRaw, hRaw0, fillRaw] = await Promise.all([
    loadCanvas(texDir + sc.tex + '-color.svg', W, Ht, rep),
    loadCanvas(texDir + sc.height + '.svg', W, Ht, rep),
    sc.gv ? loadCanvas(texDir + sc.tex + '-fill.svg', W, Ht, rep) : null,
  ]);
  const baked =
    sc.gv === 2
      ? bake2(colorRaw, fillRaw, hRaw0, W, Ht, sc)
      : sc.gv === 1
        ? bake1(colorRaw, fillRaw, hRaw0, W, Ht, sc)
        : { color: colorRaw, height: hRaw0, rough: null };
  const hRaw = baked.height;
  // 凸線剖面：模糊成圓弧（跟 render.html 同一個做法）
  const hC = document.createElement('canvas');
  hC.width = W;
  hC.height = Ht;
  const hx = hC.getContext('2d', { willReadFrequently: true });
  {
    const pad = Math.round(32 * k),
      Pc = document.createElement('canvas');
    Pc.width = W + pad * 2;
    Pc.height = Ht + pad * 2;
    const p2 = Pc.getContext('2d');
    p2.drawImage(hRaw, pad, pad);
    p2.drawImage(hRaw, 0, 0, W, 1, pad, 0, W, pad);
    p2.drawImage(hRaw, 0, Ht - 1, W, 1, pad, Ht + pad, W, pad);
    p2.drawImage(hRaw, 0, 0, 1, Ht, 0, pad, pad, Ht);
    p2.drawImage(hRaw, W - 1, 0, 1, Ht, W + pad, pad, pad, Ht);
    hx.filter = 'blur(' + 6 * k + 'px)';
    hx.drawImage(Pc, -pad, -pad);
    hx.filter = 'none';
  }
  const Hr = px(hRaw, W, Ht),
    H0 = new Float32Array(W * Ht);
  for (let i = 0; i < W * Ht; i++) H0[i] = Hr[i * 4] / 255;
  const Hb = blurF(H0, W, Ht, 6 * k); // 算法線用浮點的（位移照舊用 canvas 那張）
  const wave = sc.gv === 2 ? wave2 : sc.gv === 1 ? wave1 : null;
  const Hf = new Float32Array(W * Ht);
  for (let y = 0; y < Ht; y++)
    for (let x = 0; x < W; x++)
      Hf[y * W + x] =
        Hb[y * W + x] +
        (wave ? wave(x, y, sc.ppt) : 0) +
        (baked.relief ? baked.relief[y * W + x] : 0);
  const nC = document.createElement('canvas');
  nC.width = W;
  nC.height = Ht;
  const nx = nC.getContext('2d'),
    N = nx.createImageData(W, Ht),
    S = 16 * k;
  // 精緻版：寫進 8 位元法線圖時加抖動，反光裡才不會出現一圈一圈的等高線
  // 抖動用座標雜湊、不用 Math.random：同一份程式重渲要逐像素一樣，才驗得了「沒變」
  const dz = sc.gv === 2 ? (x, y, c) => 0.5 * hash(x, y, 91 + c) : () => 0;
  const h = (x, y) =>
    Hf[
      (y < 0 ? 0 : y >= Ht ? Ht - 1 : y) * W + (x < 0 ? 0 : x >= W ? W - 1 : x)
    ];
  for (let y = 0; y < Ht; y++)
    for (let x = 0; x < W; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * S,
        dy = (h(x, y + 1) - h(x, y - 1)) * S,
        l = Math.hypot(dx, dy, 1),
        i = (y * W + x) * 4;
      N.data[i] = ((-dx / l) * 0.5 + 0.5) * 255 + dz(x, y, 0);
      N.data[i + 1] = ((dy / l) * 0.5 + 0.5) * 255 + dz(x, y, 1);
      N.data[i + 2] = ((1 / l) * 0.5 + 0.5) * 255 + dz(x, y, 2);
      N.data[i + 3] = 255;
    }
  nx.putImageData(N, 0, 0);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const colorTex = new THREE.CanvasTexture(baked.color);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = maxAniso;
  const normalTex = new THREE.CanvasTexture(nC);
  normalTex.anisotropy = maxAniso;
  const dispTex = new THREE.CanvasTexture(hC);
  const roughTex = baked.rough ? new THREE.CanvasTexture(baked.rough) : null;
  const disp =
    sc.seg > 1 && sc.disp !== false
      ? {
          displacementMap: dispTex,
          displacementScale: 1.5,
          displacementBias: -0.34,
        }
      : {};
  // 有上釉的：清漆層也吃法線，反光才會跟著凸線與起伏彎
  const cc = sc.gv
    ? {
        clearcoatNormalMap: normalTex,
        clearcoatNormalScale: new THREE.Vector2(1, 1),
      }
    : {};
  const rough = roughTex
    ? { clearcoatRoughness: 0.13, clearcoatRoughnessMap: roughTex }
    : {};
  const topMat = new THREE.MeshPhysicalMaterial({
    map: colorTex,
    normalMap: normalTex,
    ...disp,
    ...GLAZE,
    ...cc,
    ...rough,
  });
  const T = 100 - sc.gap;
  const bodyGeo = new RoundedBoxGeometry(T, 7.6, T, 6, 1.3);
  // 素坯與磚縫的顏色：預設是淺色的牆；深色牆（12/05 首頁主視覺試作）給 sc.bodyColor、sc.groutColor
  const bodyMat = new THREE.MeshStandardMaterial({
    color: sc.bodyColor || '#e6dccb',
    roughness: 0.85,
  });
  const geos = [bodyGeo];
  let bodyFine = null;
  // 磚面翹曲（flaws）：每片燒得有一點彎、有一點斜，素坯跟著彎；反光在磚與磚之間會折一下
  const warpOf = (i, j) => {
    const A = 0.7,
      c0 = hash(i, j, 81),
      c1 = hash(i, j, 82),
      c2 = 0.35 * hash(i, j, 83),
      c3 = 0.35 * hash(i, j, 84);
    return (nx, ny) =>
      A * ((c0 * (nx * nx + ny * ny)) / 2 + c1 * nx * ny + c2 * nx + c3 * ny);
  };
  for (let j = 0; j < sc.rows; j++)
    for (let i = 0; i < sc.cols; i++) {
      const geo = new THREE.PlaneGeometry(T, T, sc.seg, sc.seg);
      geos.push(geo);
      const wf = sc.flaws ? warpOf(i, j) : null;
      let bGeo = bodyGeo;
      if (wf) {
        // 素坯的頂面在 RoundedBoxGeometry 裡只有一大塊四邊形，磚面一彎、素坯中間就從釉面底下穿出來
        // （第一次渲 3×3 有四片整片變素坯色）。先切細再彎，法線沿用切細前內插的，不重算。
        if (!bodyFine) {
          bodyFine = new TessellateModifier(8, 8).modify(bodyGeo);
          geos.push(bodyFine);
        }
        const p = geo.attributes.position;
        for (let q = 0; q < p.count; q++)
          p.setZ(q, p.getZ(q) + wf(p.getX(q) / (T / 2), p.getY(q) / (T / 2)));
        geo.computeVertexNormals();
        bGeo = bodyFine.clone();
        const bp = bGeo.attributes.position;
        for (let q = 0; q < bp.count; q++)
          bp.setY(
            q,
            bp.getY(q) + wf(bp.getX(q) / (T / 2), -bp.getZ(q) / (T / 2)),
          );
        geos.push(bGeo); // 素坯的法線不重算：彎得很小，重算反而會壞了圓角
      }
      const uv = geo.attributes.uv;
      for (let q = 0; q < uv.count; q++)
        uv.setXY(
          q,
          (i + uv.getX(q)) / sc.cols,
          (sc.rows - 1 - j + uv.getY(q)) / sc.rows,
        );
      const x = (i + 0.5) * 100 - sc.cols * 50,
        z = (j + 0.5) * 100 - sc.rows * 50;
      const top = new THREE.Mesh(geo, topMat);
      top.rotation.x = -Math.PI / 2;
      top.position.set(x, 0, z);
      top.castShadow = true;
      top.receiveShadow = true;
      const bd = new THREE.Mesh(bGeo, bodyMat);
      bd.position.set(x, -3.85, z);
      bd.castShadow = true;
      scene.add(top, bd);
    }
  if (sc.grout) {
    const g = new THREE.Mesh(
      new THREE.PlaneGeometry(sc.cols * 100, sc.rows * 100),
      new THREE.MeshStandardMaterial({
        color: sc.groutColor || '#d8d0bf',
        roughness: 0.92,
      }),
    );
    g.rotation.x = -Math.PI / 2;
    g.position.y = -1.6;
    g.receiveShadow = true;
    scene.add(g);
    geos.push(g.geometry);
  }
  renderer.setScissorTest(true);
  let st = null;
  if (sc.icon) {
    // 正交、正上方、剛好框住磚面：縮成 64／32，也拿來量顏色
    const n = sc.w;
    const oc = new THREE.OrthographicCamera(-50, 50, 50, -50, 1, 1000);
    oc.up.set(0, 0, -1);
    oc.position.set(0, 300, 0);
    oc.lookAt(0, 0, 0);
    renderer.setViewport(0, 0, n, n);
    renderer.setScissor(0, 0, n, n);
    renderer.render(scene, oc);
    const top = document.createElement('canvas');
    top.width = top.height = n;
    top.getContext('2d').drawImage(canvas, 0, sc.h - n, n, n, 0, 0, n, n);
    st = stats(top, sc.key);
    for (const z of [64, 32]) {
      const d = document.getElementById('ic-' + sc.key + '-' + z);
      if (d) shrink(top, d);
    }
    for (const d of document.querySelectorAll(`canvas[data-icon="${sc.key}"]`))
      shrink(top, d);
  }
  for (const c of sc.cams) {
    const [vx, vy, vw, vh] = c.vp;
    // ortho：[半寬, 半高]（牆的單位，一片磚 100）。12/04 同色系的牆：外圈多燒一片、正交只取中間，鋪開來接得上
    const cam = c.ortho
      ? new THREE.OrthographicCamera(
          -c.ortho[0],
          c.ortho[0],
          c.ortho[1],
          -c.ortho[1],
          c.near || 1,
          c.far || 3000,
        )
      : new THREE.PerspectiveCamera(c.fov, vw / vh, c.near || 1, c.far || 3000);
    if (c.up) cam.up.set(...c.up);
    cam.position.set(...c.pos);
    cam.lookAt(...c.look);
    renderer.setViewport(vx, vy, vw, vh);
    renderer.setScissor(vx, vy, vw, vh);
    renderer.render(scene, cam);
  }
  for (const t of [colorTex, normalTex, dispTex, roughTex]) if (t) t.dispose();
  for (const g of geos) g.dispose();
  topMat.dispose();
  bodyMat.dispose();
  envRT.dispose();
  pmrem.dispose();
  renderer.dispose();
  return st;
}

export async function renderScenes(scenes, texDir = 'tex/', after) {
  window.__stats = {};
  try {
    for (const sc of scenes) {
      T0 = sc.seed | 0;
      LODP = sc.lodP | 0;
      const t0 = performance.now();
      const st = await renderScene(sc, texDir);
      if (st) window.__stats[sc.key] = st;
      (window.__ms ||= {})[sc.key] = Math.round(performance.now() - t0);
      await new Promise((r) => requestAnimationFrame(r));
    }
  } catch (e) {
    console.error(e);
    window.__err = String(e && e.stack ? e.stack : e);
  }
  if (after)
    try {
      await after();
    } catch (e) {
      window.__err = String(e && e.stack ? e.stack : e);
    }
  window.__ready = true;
}
