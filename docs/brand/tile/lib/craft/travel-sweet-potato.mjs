// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：番薯＝一顆紅紫皮的番薯直立擺，上端斜斜掰斷露出金黃的肉，下端收尖成番薯尾；一條藤、兩片心形番薯葉在後面。
// 臺灣青深底。台灣人說台灣像番薯，所以番薯修長直立、上端往右偏，讓人隱約想到島；不畫海岸線、不標地點、不用 tile-core 的 coast。
// 照 Gemini 參考 t04 的畫法構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7）：參考是斜躺的、四片葉、兩道捲鬚，
// 這片照簡報改成直立、兩片葉、不畫捲鬚（細線捲成圈會讀成字），形狀自己畫。
// 對應手冊「台灣的樣子」一節、文章 Geography/台灣地圖怎麼讀。
//
// 讀錯的紀錄（預覽 96 px 自看）：
//   第 1–3 輪整顆不斷、藤從頂端長出來：讀成辣椒、茄子、一片紫色的葉子／杏仁。番薯靠金黃的肉才站得住。
//   第 4 輪上端平切、斷面是平整的淺色橢圓：讀成杯口、試管。第 5 輪斷面鼓成一團蓋在正上方：讀成瓶塞。
//   第 6 輪起斷口改成斜的（左高右低），斷面朝右上、整個面看得到，才讀成掰斷的番薯。
//   第 8 輪起照盲讀補充（母題畫大、分出明暗塊、佔磚面 28–32%）放大、加右側陰影；
//   斷面畫成外橙內黃兩圈 → 管口；藤沿左邊繞一圈 → 罐子把手；兩個都拿掉。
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
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, XIANGSI, KULIAN, JIUCHONG, ZHUAN, BUTTER } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 0.6,
  DY = 0;

// 番薯：在自己的座標裡沿 y 軸畫（上端 TOP、下端 BOT），整顆再轉 TILT 度（正值＝上端往右）
const TOP = -37,
  BOT = 35,
  HW = 16, // 最寬處的半寬
  TILT = 13;
// 上端斜斜斷開：左邊斷在 t＝TL、右邊斷在 t＝TR
const TL = 0.07,
  TR = 0.23;

const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// 一串點畫成平滑曲線（相鄰兩點的中點當端點、點本身當控制點）：開放的、封閉的各一支
const smoothOpen = (p) => {
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) {
    const q = mid(p[i], p[i + 1]);
    d += `Q${f1(p[i][0])} ${f1(p[i][1])} ${f1(q[0])} ${f1(q[1])}`;
  }
  const z = p[p.length - 1];
  return d + `L${f1(z[0])} ${f1(z[1])}`;
};
const smooth = (p) => {
  const n = p.length;
  const s = mid(p[n - 1], p[0]);
  let d = `M${f1(s[0])} ${f1(s[1])}`;
  for (let i = 0; i < n; i++) {
    const q = mid(p[i], p[(i + 1) % n]);
    d += `Q${f1(p[i][0])} ${f1(p[i][1])} ${f1(q[0])} ${f1(q[1])}`;
  }
  return d + 'Z';
};

// 番薯的外形：t＝0 在上端、1 在下端。最寬在四成處、中段近乎圓筒，下端長長收尖；
// 左腹比右腹鼓、左腹下段一個小鼓包（番薯不是光滑的紡錘），中線微彎、尾巴往左勾
const C = 0.4;
const prof = (t) =>
  t < C
    ? Math.pow(Math.sin((Math.PI / 2) * (t / C)), 0.7)
    : Math.pow(Math.cos((Math.PI / 2) * Math.pow((t - C) / (1 - C), 1.3)), 0.9);
const spine = (t) => -3.6 * Math.sin(Math.PI * t) - 3.5 * Math.pow(t, 6);
const side = (t) => {
  const f = prof(t);
  const bump = 1 + 0.08 * Math.exp(-(((t - 0.6) / 0.08) ** 2));
  return {
    y: TOP + (BOT - TOP) * t,
    l: spine(t) - HW * f * (1 + 0.15 * Math.sin(Math.PI * t)) * bump,
    r: spine(t) + HW * f * (1 - 0.1 * Math.sin(Math.PI * t)),
  };
};
// 沿著某一邊、從 t0 到 t1 取點（k＝'l' 或 'r'）
const edge = (k, t0, t1, n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const s = side(t0 + ((t1 - t0) * i) / n);
    return [s[k], s.y];
  });

// 皮：右邊從斷口一路到尾巴，再沿左邊回到斷口；斷口那一頭直線收口，斷面（後畫）蓋住這條線
const bodyD = () =>
  smoothOpen([
    ...edge('r', TR, 1, 64),
    ...edge('l', TL, 1, 64).reverse().slice(1),
  ]) + 'Z';

// 右側一彎陰影：沿右緣、往內縮成月牙（封閉、有凸線；同美食那片桃的右側陰影）
const shadeD = () => {
  const n = 40,
    t0 = TR + 0.08,
    t1 = 0.86;
  const outer = edge('r', t0, t1, n);
  const inner = Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    const s = side(t);
    const w =
      3.8 * Math.sin(Math.PI * ((t - t0) / (t1 - t0))) ** 0.8 * prof(t) ** 0.5;
    return [s.r - w, s.y];
  });
  return smooth([...outer, ...inner.reverse().slice(1, -1)]);
};

// 斷面：兩個斷點連線為長軸的一團肉，略往外鼓，邊緣是掰斷的不規則起伏
// （不畫成平整的橢圓：平整的讀成杯口，第 4 輪；外橙內黃兩圈同心：讀成管口、罐口，第 8 輪）
const face = () => {
  const L = side(TL),
    R = side(TR);
  const p0 = [L.l, L.y],
    p1 = [R.r, R.y];
  const [cx, cy] = mid(p0, p1);
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
  const rx = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 2 + 0.7,
    ry = rx * 0.52;
  const J = [
    0.02, 0.07, -0.05, 0.08, -0.03, 0.06, -0.04, 0.05, 0.0, -0.05, 0.06, -0.03,
    0.07, -0.05, 0.04, -0.02,
  ];
  const ca = Math.cos(ang),
    sa = Math.sin(ang);
  const p = J.map((j, i) => {
    const a = (i / J.length) * 2 * Math.PI;
    const ox = rx * (1 + j) * Math.cos(a),
      oy = ry * (1 + j) * Math.sin(a) * (Math.sin(a) < 0 ? 1.15 : 0.9);
    return [cx + ox * ca - oy * sa, cy + ox * sa + oy * ca];
  });
  return { d: smooth(p), cx, cy, rx, ang };
};

// 心形葉：葉柄接在原點，葉尖沿 +x 長 L、半寬 W。葉基兩片圓耳往後包，中間一個缺口。
// 照 leaf2 的順序：整片深色＋外輪廓 → 上半淺色（不描線）→ 中脈（細凸線，蓋住淺色那一半的直邊）
function heart(L, W, light, dark) {
  const P = (x, y) => `${f1(x * L)} ${f1(y * W)}`;
  const up = `M${P(0.14, 0)}C${P(0.02, -0.12)} ${P(-0.15, -0.45)} ${P(-0.05, -0.8)}C${P(0.05, -1.08)} ${P(0.34, -1.1)} ${P(0.5, -0.86)}C${P(0.66, -0.62)} ${P(0.86, -0.28)} ${P(1, 0)}`;
  const lo = `C${P(0.86, 0.28)} ${P(0.66, 0.62)} ${P(0.5, 0.86)}C${P(0.34, 1.1)} ${P(0.05, 1.08)} ${P(-0.05, 0.8)}C${P(-0.15, 0.45)} ${P(0.02, 0.12)} ${P(0.14, 0)}Z`;
  return (
    fill(up + lo, dark) +
    fill(up + 'Z', light, { nl: true }) +
    line(`M${f1(0.14 * L)} 0L${f1(0.86 * L)} 0`, W_FINE)
  );
}
const heartAt = (x, y, ang, L, W, light, dark) =>
  G(
    `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})`,
    heart(L, W, light, dark),
  );

function draw() {
  const F = face();
  const g = defs(
    // 皮：左邊受光的玫瑰紅，往右暈到深紅紫（番薯自己的座標）
    lgrad(
      'tr-sweet-potato-skin',
      [-HW - 3, 0, HW, 0],
      [
        [0, tone(JIUCHONG, 0.6, 1.0)],
        [0.45, tone(JIUCHONG, 0.49, 1.05)],
        [1, tone(KULIAN, 0.4, 1.1)],
      ],
    ),
    // 斷面的肉：大半是橙，只在左上受光處一小塊金黃（黃色暗面不低於 0.85，§五.3）。
    // 中心太亮會跟奶油色凸線糊成一圈，讀成空心的蓋子（早餐坑 3、5；第 5–12 輪預覽都偏淡）
    rgrad(
      'tr-sweet-potato-flesh',
      [F.cx + 1, F.cy + 1, F.rx * 1.2, F.cx - 2.5, F.cy - 1.2],
      [
        [0, tone(BUTTER, 0.87, 2.6)],
        [0.28, tone(ZHUAN, 0.76, 1.6)],
        [1, tone(ZHUAN, 0.66, 1.55)],
      ],
    ),
  );

  const lt = tone(XIANGSI, 0.8, 1.5),
    dk = tone(XIANGSI, 0.6, 1.6),
    vine = tone(XIANGSI, 0.62, 1.4);

  // ── 藤：從左上那片葉的葉柄斜斜穿到番薯背後，再從右邊出來接右下那片。
  //    第 8 輪藤沿番薯左邊彎一大圈，跟斷口一起讀成有把手的罐子，改成直接鑽到後面 ──
  const vines = fill(
    ring2(along([-25, -12], [-12, -7], [2, 2], () => 1.4)) +
      ring2(along([-2, 2], [11, 11], [19.5, 11], () => 1.3)),
    vine,
    { w: W_FINE },
  );

  // ── 兩片心形葉：葉基離番薯邊緣幾格、露出葉柄與兩片圓耳（第 9–10 輪葉基藏在番薯後面，只剩三角形，讀成小旗子）；
  //    大小、角度、高低都不一樣 ──
  const leaves =
    heartAt(-25, -12, 199, 18, 10.5, lt, dk) +
    heartAt(19.5, 11, 36, 21.5, 11.5, lt, dk);

  // ── 番薯：皮、右側陰影、芽眼（直徑 < 2 的深色點，不描線；大小錯落、位置不成列）──
  const EYES = [
    [-6.5, -12, 0.95],
    [5, -4, 0.75],
    [-9, 6, 0.9],
    [1.5, 15, 0.8],
    [-5, 24, 0.6],
  ];
  // 番薯尾巴再拖一小段細鬚根，往左勾（茄子、辣椒沒有這個）；先畫，番薯的外輪廓蓋住它的根部
  const tip = side(1);
  const rootlet = fill(
    ring2(
      along(
        [spine(0.93), tip.y - 4.5],
        [spine(1) - 0.3, tip.y + 1.5],
        [spine(1) - 4.5, tip.y + 4.5],
        (t) => 1.9 * (1 - t) + 0.45,
      ),
    ),
    tone(JIUCHONG, 0.5, 1.05),
    { w: W_FINE },
  );
  const body = G(
    `rotate(${TILT})`,
    rootlet +
      fill(bodyD(), url('tr-sweet-potato-skin')) +
      fill(shadeD(), tone(KULIAN, 0.34, 1.1), { w: W_FINE }) +
      EYES.map(([x, y, r]) =>
        fill(circle(r, x, y), tone(KULIAN, 0.28, 1.0), { nl: true }),
      ).join('') +
      // 斷面：一整團肉，肉上兩粒深橙小斑（直徑 < 2，不描線）。
      // 第 13 輪三粒排成三角形，像一張臉的兩眼一嘴，減成兩粒、拉開、一大一小
      fill(F.d, url('tr-sweet-potato-flesh')) +
      [
        [-3.2, -0.2, 0.65],
        [2.8, 2.2, 0.5],
      ]
        .map(([x, y, r]) =>
          fill(circle(r, F.cx + x, F.cy + y), tone(ZHUAN, 0.6, 1.4), {
            nl: true,
          }),
        )
        .join(''),
  );

  return g + G(`translate(${DX} ${DY})`, vines + leaves + body);
}

export default { name: '番薯', glaze: 'qing', draw };
