// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：交通＝一張素面票卡正要靠上捷運閘門的感應區。閘門畫斜側面：通道兩邊各一座機箱，
// 左邊那座的斜面上是讀卡區，閘翼從左座伸過通道收進右座後面；讀卡區旁冒出兩道感應波紋。紅磚底。
// 卡片是素色的淡粉圓角卡，只有一塊實心晶片、不寫字（奶油黃那版 96 px 讀成吐司，見卡片那段）。
// 不畫列車；閘門與卡片不用任何真實票卡或捷運系統的配色與圖樣，機箱側面不畫腰帶與深色窗（會讀成列車）。
// 照 Gemini 參考 t10 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫。
// 對應手冊「交通」一節、文章 Lifestyle/台灣交通系統。
import {
  K,
  G,
  fill,
  line,
  lgrad,
  rgrad,
  url,
  defs,
  f1,
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, BUTTER } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 1,
  DY = -5;

// ── 閘門的立體尺寸（X 橫過通道、Y 高、Z 順著通道往裡）與斜投影 ──
// 一座機箱：寬 W、正面高 HF、斜面讀卡區從正面頂往裡 DH 升到 HT、後面平頂到 D。
const W = 13.5,
  HF = 20,
  HT = 26.5,
  DH = 12,
  D = 32;
const GAP = 16; // 通道寬
const PL = 3.6; // 踢腳板高
const OX = -27,
  OY = 27; // 左座正面左下角
const KX = 0.5,
  KY = -0.36; // 往裡一單位在紙上往右上走多少（淺斜，後頂角不碰角花）
const P = (X, Y, Z) => [OX + X + Z * KX, OY - Y + Z * KY];
const poly = (a) =>
  'M' + a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + 'Z';

// 圓角矩形（中心在 cx, cy）
const rrect = (w, h, r, cx = 0, cy = 0) => {
  const x = cx - w / 2,
    y = cy - h / 2;
  return `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + r)} ${f1(y)}Z`;
};

// 弧帶（兩頭圓）：圓心 c、半徑 r、帶寬 w、從 a0 到 a1（度，紙面座標，y 向下）
const arcBand = ([cx, cy], r, w, a0, a1, n = 24) => {
  const pt = (a, rr) => [
    cx + rr * Math.cos((a * Math.PI) / 180),
    cy + rr * Math.sin((a * Math.PI) / 180),
  ];
  const out = [],
    inn = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push(pt(a, r + w / 2));
    inn.push(pt(a, r - w / 2));
  }
  const cap = (a, from) => {
    const [mx, my] = pt(a, r);
    const res = [];
    for (let i = 1; i < 8; i++) {
      const t = from + (Math.PI * i) / 8;
      res.push([mx + (w / 2) * Math.cos(t), my + (w / 2) * Math.sin(t)]);
    }
    return res;
  };
  return poly([
    ...out,
    ...cap(a1, (a1 * Math.PI) / 180),
    ...inn.reverse(),
    ...cap(a0, (a0 * Math.PI) / 180 + Math.PI),
  ]);
};

// 一座機箱：x0 是它在 X 軸的左緣，c 是各面的顏色（可以是漸層）。
// 各面細線、踢腳板與側板也是細線，最後整個外輪廓一條粗線（同一組投影點，邊不會重複）。
function cabinet(x0, c) {
  const Q = (X, Y, Z) => P(x0 + X, Y, Z);
  const f0 = Q(0, 0, 0),
    f1_ = Q(W, 0, 0),
    f2 = Q(W, HF, 0),
    f3 = Q(0, HF, 0);
  const h2 = Q(W, HT, DH),
    h3 = Q(0, HT, DH);
  const t2 = Q(W, HT, D),
    t3 = Q(0, HT, D);
  const s1 = Q(W, 0, D);
  // 側面上一塊內凹的側板（一座只一塊，不排格柵）
  const pz0 = 3.5,
    pz1 = D - 3.5,
    py0 = PL + 2.6,
    py1 = HF - 2.6;
  const panel = [
    Q(W, py0, pz0),
    Q(W, py0, pz1),
    Q(W, py1, pz1),
    Q(W, py1, pz0),
  ];
  return (
    fill(poly([f1_, s1, t2, h2, f2]), c.side, { w: W_FINE }) +
    (c.panel ? fill(poly(panel), c.panel, { w: W_FINE }) : '') +
    fill(poly([f1_, s1, Q(W, PL, D), Q(W, PL, 0)]), c.plinth, { w: W_FINE }) +
    fill(poly([f0, f1_, f2, f3]), c.front, { w: W_FINE }) +
    fill(poly([f0, f1_, Q(W, PL, 0), Q(0, PL, 0)]), c.plinth, { w: W_FINE }) +
    fill(poly([h3, h2, t2, t3]), c.top, { w: W_FINE }) +
    fill(poly([f3, f2, h2, h3]), c.head, { w: W_FINE }) +
    (c.extra || '') +
    line(poly([f0, f1_, s1, t2, t3, h3, f3]), W_EDGE)
  );
}

function draw() {
  // 讀卡區：左座斜面上的一個圓（立體算出來再投影）
  const slope = [0, HT - HF, DH];
  const sl = Math.hypot(...slope);
  const eS = slope.map((v) => v / sl);
  const RC = [W / 2, HF + (HT - HF) * 0.5, DH * 0.5];
  const RR = 6.2;
  const ring = (r) => {
    const a = [];
    for (let i = 0; i < 40; i++) {
      const t = (i / 40) * Math.PI * 2;
      a.push(
        P(
          RC[0] + Math.cos(t) * r,
          RC[1] + Math.sin(t) * r * eS[1],
          RC[2] + Math.sin(t) * r * eS[2],
        ),
      );
    }
    return a;
  };
  const dc = P(...RC);

  // 閘翼：從左座通道那一面（X=W）伸過通道，在 Z=ZF 的平面上，自由端圓頭收進右座後面。
  // 第八版 ZF=15，露出來只有 8.5 寬、讀成一塊小螢幕；往前移到 8，露出 12 寬
  const ZF = 8,
    FY0 = 5,
    FY1 = 15;
  const FL = GAP + 2;
  const fr = (FY1 - FY0) / 2;
  const paddle = (x0, x1, y0, y1) => {
    const r = (y1 - y0) / 2;
    const a = [P(x0, y1, ZF), P(x1 - r, y1, ZF)];
    for (let i = 1; i < 12; i++) {
      const t = Math.PI / 2 - (Math.PI * i) / 12;
      a.push(P(x1 - r + r * Math.cos(t), (y0 + y1) / 2 + r * Math.sin(t), ZF));
    }
    a.push(P(x1 - r, y0, ZF), P(x0, y0, ZF));
    return poly(a);
  };

  // ── 卡片 ──
  const CC = [-4, -15],
    CW = 27.5,
    CH = 17.3,
    CA = -16;

  const front = (id, top, bot) =>
    lgrad(
      id,
      [0, OY - HF, 0, OY],
      [
        [0, top],
        [1, bot],
      ],
    );
  const side = (id, x0, near, far) =>
    lgrad(
      id,
      [P(x0 + W, 0, 0)[0], 0, P(x0 + W, 0, D)[0], 0],
      [
        [0, near],
        [1, far],
      ],
    );
  const g = defs(
    front('tr-transit-lf', tone(LANQUE, 0.82, 0.34), tone(LANQUE, 0.72, 0.4)),
    side('tr-transit-ls', 0, tone(LANQUE, 0.7, 0.42), tone(LANQUE, 0.6, 0.48)),
    front('tr-transit-rf', tone(LANQUE, 0.72, 0.38), tone(LANQUE, 0.62, 0.42)),
    side(
      'tr-transit-rs',
      W + GAP,
      tone(LANQUE, 0.6, 0.45),
      tone(LANQUE, 0.5, 0.5),
    ),
    lgrad(
      'tr-transit-head',
      [0, P(0, HF, 0)[1], 0, P(0, HT, DH)[1]],
      [
        [0, tone(LANQUE, 0.86, 0.24)],
        [1, tone(LANQUE, 0.9, 0.18)],
      ],
    ),
    rgrad(
      'tr-transit-disc',
      [dc[0] - 1.2, dc[1] - 1.2, RR + 1.2],
      [
        [0, tone(QING, 0.8, 0.8)],
        [0.55, tone(QING, 0.66, 0.95)],
        [1, tone(QING, 0.54, 1.0)],
      ],
    ),
    // 波紋：裡面那道亮、外面那道往奶油黃暈
    rgrad(
      'tr-transit-wave',
      [dc[0], dc[1], 19],
      [
        [0.45, tone(BUTTER, 0.96, 0.6)],
        [1, tone(BUTTER, 0.88, 1.3)],
      ],
    ),
    lgrad(
      'tr-transit-flap',
      [P(W, 0, ZF)[0], 0, P(W + FL, 0, ZF)[0], 0],
      [
        [0, tone(QING, 0.66, 0.7)],
        [1, tone(QING, 0.76, 0.6)],
      ],
    ),
    // 卡片的漸層在卡片自己的座標（套過 translate/rotate 之後）
    lgrad(
      'tr-transit-card',
      [-CW / 2, -CH / 2, CW / 2, CH / 2],
      [
        [0, tone(JIUCHONG, 0.88, 0.42)],
        [0.55, tone(JIUCHONG, 0.82, 0.55)],
        [1, tone(JIUCHONG, 0.74, 0.68)],
      ],
    ),
  );

  // 左座（有讀卡區）。側面大半被閘翼擋住，不放側板（放了只剩閘翼旁一條細縫）
  const left = cabinet(0, {
    side: url('tr-transit-ls'),
    plinth: tone(LANQUE, 0.42, 0.5),
    front: url('tr-transit-lf'),
    top: tone(LANQUE, 0.8, 0.28),
    head: url('tr-transit-head'),
    // 讀卡區不加反光點：第八、九版加了一點，盲讀說深綠橢圓加亮點像鏡頭、像眼睛
    extra: fill(poly(ring(RR)), url('tr-transit-disc'), { w: W_FINE }),
  });
  // 右座（遠一點、深一階）
  const right = cabinet(W + GAP, {
    side: url('tr-transit-rs'),
    panel: tone(LANQUE, 0.66, 0.4),
    plinth: tone(LANQUE, 0.36, 0.5),
    front: url('tr-transit-rf'),
    top: tone(LANQUE, 0.72, 0.3),
    head: tone(LANQUE, 0.8, 0.24),
  });

  // 閘翼：外框深一階、裡面一塊淺的面板（像框著的透明板）
  const flap =
    fill(paddle(W, W + FL, FY0, FY1), url('tr-transit-flap')) +
    fill(
      paddle(W + 2.2, W + FL - 2.2, FY0 + 2.2, FY1 - 2.2),
      tone(QING, 0.86, 0.45),
      { w: W_FINE },
    );

  // 感應波紋：從讀卡區沒被卡片擋住、外面是空地的那一側（左）冒出兩道，一短一長
  const wave = url('tr-transit-wave');
  const waves =
    fill(arcBand(dc, 10.4, 3.8, 150, 212), wave, { w: W_FINE }) +
    fill(arcBand(dc, 15.6, 3.8, 156, 204), wave, { w: W_FINE });

  // 卡片：素面圓角、一塊晶片（實心，不畫接點線：細線在小方塊裡會讀成字）。
  // 第五版是奶油黃加一片錯位當厚度，96 px 像一片吐司從烤麵包機跳出來（旁邊的波紋像熱氣），改粉、拿掉厚度、加晶片。
  const card = G(
    `translate(${f1(CC[0])} ${f1(CC[1])}) rotate(${CA})`,
    fill(rrect(CW, CH, 2.6), url('tr-transit-card')) +
      // 晶片比卡面深一階：第九版明度跟卡面差不多，96 px 糊掉、卡片讀成一張紙
      fill(rrect(6.6, 5.4, 1.2, -CW / 2 + 6.8, -1.2), tone(BUTTER, 0.78, 2.1), {
        w: W_FINE,
      }),
  );

  // 前後：左座 → 閘翼（自由端被右座擋住）→ 右座 → 波紋 → 卡片
  return g + G(`translate(${DX} ${DY})`, left + flap + right + waves + card);
}

export default { name: '票卡與閘門', glaze: 'zhuan', draw };
