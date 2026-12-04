// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 工匠筆劃庫（2026-12-04 主題磚第二輪）。
// 哲宇 16:20：「類別花磚要更好看 你去參考花磚怎麼畫這些圖形再做／圖現在看起來像是三歲小孩不像是傳統藝術家」
// 上一輪的母題用圓、方、環拼，一個主題四五塊平塗，畫出來是圖示。照日治時期台灣市場的實物花磚（照片與出處在 references/tw/）改用這幾種筆劃：
//   1. 形體疊在一起（鳳梨壓在桃子前面、香蕉橫過下面），不是各自浮在底上
//   2. 形體裡有漸層：果子從胭脂暈到淡綠，花瓣從喉部的綠暈到釉白
//   3. 形體裡有紋理：鳳梨的菱格每格一筆亮釉，葉子有中脈與側脈
//   4. 葉子一半深一半淺，邊緣有鋸齒
//   5. 凸線只描大形體的外輪廓（0.9），細節用色塊不用線（牆上角花仍是 1.5）
//   6. 前面的東西要蓋住後面的凸線：外輪廓的填色用 class occ（見 build-r6.mjs 的 .occ）
// 座標：磚心為原點、磚邊長 100，y 向下。class 規則跟 wallSvg 一樣：f＝填色加凸線、f nl＝只填色、arc／vein＝只有凸線。
import * as K from './tile-core.mjs';

export const f1 = (v) => (+v).toFixed(2).replace(/\.?0+$/, '');
export const G = (tf, s) => `<g transform="${tf}">${s}</g>`;
// 兩種粗細（12/04 17:1x 哲宇：「裡面的邊我覺得都要畫的好一點，像是音樂那張不錯（但有點細），可是美食那張蠻糟的」）
// 原本 0.9／0.55，另外散落 0.4–0.8 的手寫值；細於 0.6 的線烘出來是一道淺溝，不是凸線。
// 現在任何寫進來的粗細都歸到兩階：≥0.75 當外輪廓、其餘當細部；≥1.2 照原值（牆上角花 1.5）。
// 外輪廓 1.5（跟角花一樣粗）、細部 1.0：12/04 17:3x 他看了 Gemini 生的參考說「生圖的花磚也太好看」，參考裡母題的線跟角花一樣粗。
export const W_EDGE = Number(process.env.TILE_W_EDGE ?? 1.5);
export const W_FINE = Number(process.env.TILE_W_FINE ?? 1.0);
const lw = (w) =>
  w === W_EDGE || w === W_FINE || w >= 1.2 ? w : w >= 0.75 ? W_EDGE : W_FINE;

// 只有凸線
export const line = (d, w = W_FINE) =>
  `<path class="arc" d="${d}" style="stroke-width:${lw(w)}"/>`;
// 填色。預設＝會遮擋（occ）＋外輪廓凸線；w:0 或 nl＝只填色不描線。
// 全部走 occ：凸線層整層疊在填色層上面，細節色塊若只畫在填色層，會被同一個物件在凸線層的遮擋色蓋掉
// （12/04 第二輪實際發生：鳳梨的鱗、葉子的深淺、百合的紫紋一起不見）。所以凸線層照原本的前後順序把每一塊都重畫一次。
export const fill = (d, c, o = {}) => {
  const rule = o.rule ? ` fill-rule="${o.rule}"` : '';
  if (o.nl)
    return `<path class="f occ" fill="${c}" style="--o:${c}" d="${d}"${rule}/>`;
  return (
    `<path class="f occ" fill="${c}" style="--o:${c}" d="${d}"${rule}/>` +
    (o.w === 0 ? '' : line(d, o.w ?? W_EDGE))
  );
};

// 漸層（id 前面一律加 o-，避免被 recolor 當成色碼）
const stops = (s) =>
  s.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');
export const lgrad = (id, [x1, y1, x2, y2], s) =>
  `<linearGradient id="o-${id}" gradientUnits="userSpaceOnUse" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}">${stops(s)}</linearGradient>`;
export const rgrad = (id, [cx, cy, r, fx = cx, fy = cy], s) =>
  `<radialGradient id="o-${id}" gradientUnits="userSpaceOnUse" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fx="${f1(fx)}" fy="${f1(fy)}">${stops(s)}</radialGradient>`;
export const url = (id) => `url(#o-${id})`;
export const defs = (...g) => `<defs>${g.join('')}</defs>`;

export const circle = (r, cx = 0, cy = 0) =>
  `M${f1(cx + r)} ${f1(cy)}A${f1(r)} ${f1(r)} 0 1 1 ${f1(cx - r)} ${f1(cy)}A${f1(r)} ${f1(r)} 0 1 1 ${f1(cx + r)} ${f1(cy)}Z`;
export const ellipseD = (rx, ry, cx = 0, cy = 0) =>
  `M${f1(cx + rx)} ${f1(cy)}A${f1(rx)} ${f1(ry)} 0 1 1 ${f1(cx - rx)} ${f1(cy)}A${f1(rx)} ${f1(ry)} 0 1 1 ${f1(cx + rx)} ${f1(cy)}Z`;
const pts = (a) => a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');

// 葉片的骨架：沿 +x 長 L、半寬 W；bend 讓中脈彎；pow 控制葉基寬窄（大＝葉基細）
// serr：鋸齒深度（0＝全緣）；回傳上緣、下緣、中脈三串點
export function blade(
  L,
  W,
  { bend = 0, pow = 0.75, serr = 0, n = 36, teeth = 7 } = {},
) {
  const up = [],
    lo = [],
    mid = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = L * t,
      y = 4 * bend * t * (1 - t);
    // 葉形：葉基收、中段最寬、葉尖尖
    let w = W * Math.sin(Math.PI * Math.pow(t, pow));
    if (serr && i > 1 && i < n - 1) {
      const ph = (t * teeth) % 1;
      w += serr * W * (ph < 0.7 ? ph / 0.7 : (1 - ph) / 0.3) - serr * W * 0.5;
    }
    mid.push([x, y]);
    up.push([x, y - w]);
    lo.push([x, y + w]);
  }
  return { up, lo, mid };
}

// 兩色葉：上半淺、下半深，中脈與側脈是細凸線，外緣一圈輪廓線
export function leaf2(L, W, light, dark, o = {}) {
  const { up, lo, mid } = blade(L, W, o);
  const back = mid.slice().reverse();
  const halfUp = 'M' + pts([...up, ...back.slice(1)]) + 'Z';
  const halfLo = 'M' + pts([...lo, ...back.slice(1)]) + 'Z';
  const outline = 'M' + pts([...up, ...lo.slice().reverse().slice(1)]) + 'Z';
  const veins = [];
  const nv = o.veins ?? 0;
  for (let k = 1; k <= nv; k++) {
    const i = Math.round(((k / (nv + 1)) * 0.82 + 0.06) * (mid.length - 1));
    const j = Math.min(mid.length - 2, i + Math.round(mid.length * 0.12));
    const m = mid[i];
    const pu = [mid[j][0], mid[j][1] + (up[j][1] - mid[j][1]) * 0.72];
    const pl = [mid[j][0], mid[j][1] + (lo[j][1] - mid[j][1]) * 0.72];
    veins.push(`M${f1(m[0])} ${f1(m[1])}L${f1(pu[0])} ${f1(pu[1])}`);
    veins.push(`M${f1(m[0])} ${f1(m[1])}L${f1(pl[0])} ${f1(pl[1])}`);
  }
  return (
    fill(outline, dark, { w: o.w ?? W_EDGE }) +
    fill(halfUp, light, { nl: true }) +
    (o.rib === false ? '' : line('M' + pts(mid.slice(1, -3)), 0.45)) +
    (veins.length ? line(veins.join(''), 0.4) : '')
  );
}
// 放到某處、某角度（度）
export const leafAt = (x, y, ang, L, W, light, dark, o) =>
  G(
    `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})`,
    leaf2(L, W, light, dark, o),
  );

// 尖瓣（百合的花被片）：沿 -y，漸層從喉部到瓣尖
export function tepal(L, W, paint, o = {}) {
  const { up, lo, mid } = blade(L, W, { pow: 0.62, bend: o.bend ?? 0, n: 30 });
  const rot = ([x, y]) => [y, -x]; // +x 轉成 -y
  const outline =
    'M' + pts([...up, ...lo.slice().reverse().slice(1)].map(rot)) + 'Z';
  const midD = 'M' + pts(mid.slice(2, -4).map(rot));
  let stripe = '';
  if (o.stripe) {
    const b2 = blade(L * 0.62, W * 0.22, { pow: 0.7, n: 20 });
    const off = L * 0.24;
    stripe = fill(
      'M' +
        pts(
          [...b2.up, ...b2.lo.slice().reverse().slice(1)].map(([x, y]) =>
            rot([x + off, y]),
          ),
        ) +
        'Z',
      o.stripe,
      { nl: true },
    );
  }
  return fill(outline, paint, { w: o.w ?? W_EDGE }) + stripe;
}

// 五瓣梅：整朵一圈外輪廓（五段圓弧），瓣與瓣之間一道細線，花心一點、雄蕊幾點
// paint 可以是漸層（以花心為原點）
export function plum(r, paint, heart, dot, rot = 0) {
  const pc = 0.52 * r,
    pr = 0.5 * r;
  const ang = (i) => ((rot + i * 72 - 90) * Math.PI) / 180;
  const c36 = Math.cos(Math.PI / 5);
  const t = pc * c36 + Math.sqrt((pc * c36) ** 2 - (pc * pc - pr * pr));
  const X = (i) => {
    const b = ang(i) + Math.PI / 5;
    return `${f1(t * Math.cos(b))} ${f1(t * Math.sin(b))}`;
  };
  let d = `M${X(4)}`;
  for (let i = 0; i < 5; i++) d += `A${f1(pr)} ${f1(pr)} 0 0 1 ${X(i)}`;
  d += 'Z';
  let seams = '';
  for (let i = 0; i < 5; i++) {
    const b = ang(i) + Math.PI / 5;
    seams += `M${f1(0.34 * r * Math.cos(b))} ${f1(0.34 * r * Math.sin(b))}L${f1(0.74 * r * Math.cos(b))} ${f1(0.74 * r * Math.sin(b))}`;
  }
  let s = fill(d, paint, { w: W_FINE }) + line(seams, 0.4);
  s += fill(circle(r * 0.26), heart, { nl: true });
  for (let i = 0; i < 5; i++) {
    const a = ang(i);
    s += fill(
      circle(r * 0.075, r * 0.2 * Math.cos(a), r * 0.2 * Math.sin(a)),
      dot,
      { nl: true },
    );
  }
  return s;
}

// 沿一條二次曲線長出一條帶子（香蕉、花莖）：上下緣與中線
export function along([x0, y0], [cx, cy], [x1, y1], width, n = 36) {
  const up = [],
    lo = [],
    mid = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
    const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
    const L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L,
      ny = dx / L;
    const w = width(t);
    mid.push([x, y]);
    up.push([x + nx * w, y + ny * w]);
    lo.push([x - nx * w, y - ny * w]);
  }
  return { up, lo, mid };
}
export const ring2 = ({ up, lo }) =>
  'M' + pts([...up, ...lo.slice().reverse()]) + 'Z';
export const half = (edge, mid) =>
  'M' + pts([...edge, ...mid.slice().reverse()]) + 'Z';

// 鳳梨的菱格：兩組斜線算出跟橢圓的交點（不用 clipPath，凸線圖與色圖都乾淨）
export function ellipseLattice(rx, ry, step, ang, margin = 0.92) {
  const segs = [];
  const cells = [];
  const a = (ang * Math.PI) / 180;
  for (const s of [1, -1]) {
    const d = [Math.cos(a), s * Math.sin(a)];
    const nrm = [-d[1], d[0]];
    for (let k = -12; k <= 12; k++) {
      const p = [nrm[0] * k * step, nrm[1] * k * step];
      // (px+t dx)^2/rx^2 + (py+t dy)^2/ry^2 = 1
      const A = (d[0] * d[0]) / (rx * rx) + (d[1] * d[1]) / (ry * ry);
      const B = 2 * ((p[0] * d[0]) / (rx * rx) + (p[1] * d[1]) / (ry * ry));
      const C =
        (p[0] * p[0]) / (rx * rx) + (p[1] * p[1]) / (ry * ry) - margin * margin;
      const disc = B * B - 4 * A * C;
      if (disc <= 0) continue;
      const t1 = (-B - Math.sqrt(disc)) / (2 * A),
        t2 = (-B + Math.sqrt(disc)) / (2 * A);
      segs.push(
        `M${f1(p[0] + t1 * d[0])} ${f1(p[1] + t1 * d[1])}L${f1(p[0] + t2 * d[0])} ${f1(p[1] + t2 * d[1])}`,
      );
    }
  }
  // 每格中心：兩組線的中間
  const u = [Math.cos(a), Math.sin(a)],
    v = [Math.cos(a), -Math.sin(a)];
  const nu = [-u[1], u[0]],
    nv = [-v[1], v[0]];
  const det = nu[0] * nv[1] - nu[1] * nv[0];
  for (let i = -12; i <= 12; i++)
    for (let j = -12; j <= 12; j++) {
      const ci = (i + 0.5) * step,
        cj = (j + 0.5) * step;
      // 解 nu·x = ci, nv·x = cj
      const x = (ci * nv[1] - nu[1] * cj) / det,
        y = (nu[0] * cj - ci * nv[0]) / det;
      if ((x * x) / (rx * rx) + (y * y) / (ry * ry) < 0.72) cells.push([x, y]);
    }
  return { lines: segs.join(''), cells };
}

// 蝴蝶結：兩個環、一個結、兩條尾巴（V 字剪口）。原點是結，環朝左右
export function bow(s, front, back, o = {}) {
  const loop = (k) =>
    `M0 0C${f1(k * 3 * s)} ${f1(-5 * s)} ${f1(k * 10 * s)} ${f1(-6.5 * s)} ${f1(k * 10.5 * s)} ${f1(-2 * s)}C${f1(k * 11 * s)} ${f1(2.5 * s)} ${f1(k * 4 * s)} ${f1(3 * s)} 0 0Z`;
  const inner = (k) =>
    `M${f1(k * 1.5 * s)} ${f1(-0.6 * s)}C${f1(k * 4 * s)} ${f1(-3.6 * s)} ${f1(k * 8.4 * s)} ${f1(-4.2 * s)} ${f1(k * 8.6 * s)} ${f1(-1.6 * s)}C${f1(k * 6 * s)} ${f1(-1.8 * s)} ${f1(k * 3.4 * s)} ${f1(-0.8 * s)} ${f1(k * 1.5 * s)} ${f1(-0.6 * s)}Z`;
  const tl = o.tailL ?? 14,
    tr = o.tailR ?? 17;
  const tail = (k, len, sway) =>
    `M${f1(k * 0.8 * s)} ${f1(0.6 * s)}C${f1(k * (2 + sway) * s)} ${f1(len * 0.35 * s)} ${f1(k * (4 - sway) * s)} ${f1(len * 0.7 * s)} ${f1(k * (5 + sway) * s)} ${f1(len * s)}L${f1(k * (6.6 + sway) * s)} ${f1((len - 2.6) * s)}L${f1(k * (8.4 + sway) * s)} ${f1((len - 0.4) * s)}C${f1(k * (7 - sway) * s)} ${f1(len * 0.62 * s)} ${f1(k * (5 + sway) * s)} ${f1(len * 0.3 * s)} ${f1(k * 2.6 * s)} ${f1(0.4 * s)}Z`;
  return (
    fill(tail(-1, tl, 1.2), back, { w: W_FINE }) +
    fill(tail(1, tr, -0.6), front, { w: W_FINE }) +
    fill(loop(-1), front, { w: W_FINE }) +
    fill(loop(1), front, { w: W_FINE }) +
    fill(inner(-1), back, { nl: true }) +
    fill(inner(1), back, { nl: true }) +
    fill(ellipseD(2.2 * s, 2.6 * s), back, { w: W_FINE })
  );
}

export { K };
