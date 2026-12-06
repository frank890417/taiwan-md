// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：雨傘＝一把撐開、往左斜的傘（四瓣傘面、布緣縮進去處露出深色傘裡、傘頂小帽與傘尖、傘骨中軸、金屬箍、木彎柄），四周落四滴大小不一的雨。
// 藍鵲底。傘面紅磚與奶油黃一瓣一瓣交錯，暖色跟藍底拉開（同是藍鵲底的垃圾車車頭也是奶油黃，並排時要看）。不畫人、不畫字。
// 照 Gemini 參考 t11 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫；參考裡的雨衣與香蕉葉不畫（一片只畫一件事）。
// 對應手冊「什麼時候來」一節、文章 Society/颱風假。
import {
  K,
  G,
  fill,
  line,
  lgrad,
  url,
  defs,
  ellipseD,
  f1,
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, LANQUE, ZHUAN, BUTTER } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 1.5,
  DY = 9.4;
// 傘的斜度（度，負＝傘頂往左倒）
const TILT = -14;

// 傘面（傘的局部座標：原點在傘緣兩端的連線正中，y 向下）
// 從略高處平看：近的傘骨尖比兩端低一點；兩根傘骨之間的布往上縮，縮進去的那一小片露出深色的傘裡
// （第六、七輪改成從低處看，傘緣下露出一整圈傘裡，加上滾邊，讀成帽子、燈罩，退回這個看法）
const R = 33, // 半寬（34 時右端傘骨尖離右邊的邊花不到 2）
  H = 35, // 傘頂到傘緣兩端的高
  D = 3, // 正中的傘骨尖比兩端低多少
  SAG = 3.6; // 兩根傘骨之間的布往上縮的深度
const N = 24;
const DEG = Math.PI / 180;
const STEP = 45 * DEG; // 看得到的近半圈分四瓣，一瓣 45°
// 傘面上一點：方位 th（180°＝左端、90°＝正前、0°＝右端），u 從傘頂 0 到傘緣 1
const hemY = (th) => {
  const f = ((((Math.PI - th) / STEP) % 1) + 1) % 1; // 在兩根傘骨之間的位置
  return D * Math.sin(th) - SAG * Math.sin(Math.PI * f);
};
// 傘骨的弧：橫向用 sin(p)^0.75，傘肩比四分之一橢圓飽滿（第九輪前是橢圓，傘頂偏尖、面積只到 26%）
const S = (th, u) => {
  const p = (u * Math.PI) / 2;
  return [
    R * Math.cos(th) * Math.sin(p) ** 0.75,
    -H + (H + hemY(th)) * (1 - Math.cos(p)),
  ];
};
const P = (a) => 'M' + a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');
const range = (a, b, n = N) =>
  Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
// 近的半圈第 k 瓣（k＝0 最左）：左傘骨（傘頂 → 傘緣）＋布緣＋右傘骨（傘緣 → 傘頂）
const thL = (k) => Math.PI - k * STEP;
const panelD = (k) =>
  P([
    ...range(0, 1).map((u) => S(thL(k), u)),
    ...range(thL(k), thL(k + 1))
      .map((th) => S(th, 1))
      .slice(1, -1),
    ...range(1, 0).map((u) => S(thL(k + 1), u)),
  ]) + 'Z';
// 傘裡：每一瓣的布緣往上縮成一道弧，弧跟兩根傘骨尖的連線之間露出一小片傘裡
const underD = (k) => P(range(thL(k), thL(k + 1)).map((th) => S(th, 1))) + 'Z';

// 沿一串中線點長出一條帶子（傘柄）
const band = (pts, hw) => {
  const up = [],
    lo = [];
  pts.forEach(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0],
      dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const w = typeof hw === 'function' ? hw(i / (pts.length - 1)) : hw;
    up.push([x - (dy / L) * w, y + (dx / L) * w]);
    lo.push([x + (dy / L) * w, y - (dx / L) * w]);
  });
  return P([...up, ...lo.reverse()]) + 'Z';
};

// 雨滴：尖端朝上的水滴，長 L、圓肚半徑 r（原點在圓肚中心）
const drop = (L, r) =>
  `M0 ${f1(-L)}C${f1(0.25 * r)} ${f1(-L * 0.55)} ${f1(r)} ${f1(-r * 0.9)} ${f1(r)} 0A${f1(r)} ${f1(r)} 0 0 1 ${f1(-r)} 0C${f1(-r)} ${f1(-r * 0.9)} ${f1(-0.25 * r)} ${f1(-L * 0.55)} 0 ${f1(-L)}Z`;

function draw() {
  // 傘面四瓣，紅磚與奶油黃一瓣一瓣交錯；每一瓣從左邊的傘骨亮、往右邊的傘骨暗（光從左上來）。
  // 配色試過的（不降彩度並排看）：單色淺紅磚 → 預覽裡淡褐，跟角花的褐色花瓣混在一起；
  // 紅磚暈到九重葛 → 橙到粉紅的糖果色、也跟邊花的粉紅撞；整把九重葛 → 粉紅傘，更像邊花；整把深紅磚 → 紙箱褐。
  // 交錯兩色才跟角花、邊花都分得開，瓣也數得出來。
  // 黃瓣：淺色塊夾在奶油色凸線之間，第四輪亮端 0.93 跟早餐的切面同一個坑（0.93 烘出來讀成空心的環，SOP 坑 5），
  // 降到 0.9 以下、彩度拉高，暗端往紅磚暈（不靠壓明度，黃色壓暗會變橄欖綠，DRAWING §五.3）
  const ZH = (a, b) => [
    [0, tone(ZHUAN, a, 1.7)],
    [1, tone(ZHUAN, b, 1.7)],
  ];
  // 第八輪暗端用淺紅磚 0.82，暈出來是鮭魚粉；改成黃色暈到瓣寬的 78%，最後一小段才轉深一點的紅磚橙
  const BU = (a, b, c) => [
    [0, tone(BUTTER, a, 1.9)],
    [0.78, tone(BUTTER, b, 2.2)],
    [1, tone(ZHUAN, c, 1.5)],
  ];
  const PANEL = [
    ZH(0.64, 0.52),
    BU(0.9, 0.86, 0.76),
    ZH(0.6, 0.49),
    BU(0.89, 0.855, 0.75),
  ];
  const xAt = (th) => R * Math.cos(th);
  const g = defs(
    ...PANEL.map((stops, k) =>
      lgrad(`tr-umbrella-p${k}`, [xAt(thL(k)), 0, xAt(thL(k + 1)), 0], stops),
    ),
    // 柄：木頭，左亮右暗
    lgrad(
      'tr-umbrella-wood',
      [-2, 0, 11, 0],
      [
        [0, tone(ZHUAN, 0.52, 1.25)],
        [1, tone(ZHUAN, 0.36, 1.15)],
      ],
    ),
    // 雨滴：尖端淺、圓肚深一點（每一滴都畫在自己的局部座標裡，同一道漸層給全部用；SOP 坑 10）
    lgrad(
      'tr-umbrella-rain',
      [-1.5, -7, 1.5, 2.5],
      [
        [0, tone(LANQUE, 0.94, 0.35)],
        [1, tone(LANQUE, 0.8, 0.8)],
      ],
    ),
  );

  const metal = tone(BUTTER, 0.9, 0.5);

  // ── 傘裡（在最後面）：陰影裡，深紅磚一色 ──
  const inner = [0, 1, 2, 3]
    .map((k) => fill(underD(k), tone(ZHUAN, 0.4, 1.45), { w: W_FINE }))
    .join('');

  // ── 傘骨中軸（在傘裡前面、傘面後面）＋傘頂上的尖 ──
  const shaft =
    fill(
      band(
        [
          [0, -H - 5],
          [0, 17],
        ],
        0.95,
      ),
      metal,
      { w: W_FINE },
    ) + fill(ellipseD(1.5, 1.5, 0, -H - 5.4), metal, { w: W_FINE });

  // ── 傘面：四瓣各自一塊（瓣與瓣之間的傘骨是細線），外輪廓一圈粗線 ──
  let canopy = '';
  for (let k = 0; k < 4; k++)
    canopy += fill(panelD(k), url(`tr-umbrella-p${k}`), { w: W_FINE });
  const outline =
    P([
      ...range(0, 1).map((u) => S(Math.PI, u)),
      ...range(Math.PI, 0, 4 * N)
        .map((th) => S(th, 1))
        .slice(1, -1),
      ...range(1, 0).map((u) => S(0, u)),
    ]) + 'Z';
  canopy += line(outline, W_EDGE);
  // 傘頂的小帽
  canopy += fill(ellipseD(3.4, 1.7, 0, -H + 0.4), metal, { w: W_FINE });

  // ── 彎柄：中軸下段接一個往右勾的 J，接頭一圈金屬箍 ──
  // 第一到八輪往左勾，勾的底正對下緣的邊花；往右勾才離得開，整組也才能往下移把重心拉回來
  const Ls = 22,
    rh = 4.6;
  const hook = [[0, 14]];
  for (let i = 0; i <= 22; i++) {
    const a = (i / 22) * Math.PI * 1.08;
    hook.push([rh - rh * Math.cos(a), Ls + rh * Math.sin(a)]);
  }
  const handle =
    // 柄是整把傘的外輪廓之一，用粗線（96 px 分得出是傘不是香菇，靠的就是這個勾）
    fill(
      band(hook, (t) => 1.95 + 0.3 * t),
      url('tr-umbrella-wood'),
    ) +
    fill(
      'M-2.3 12.4H2.3Q2.7 12.4 2.7 12.8V14.8Q2.7 15.2 2.3 15.2H-2.3Q-2.7 15.2 -2.7 14.8V12.8Q-2.7 12.4 -2.3 12.4Z',
      metal,
      { w: W_FINE },
    );

  const umbrella = G(`rotate(${TILT})`, inner + shaft + canopy + handle);

  // ── 雨滴：從左上斜斜落下（傘往左倒、迎著雨），傘下右側那一塊不落雨。大小錯落、不排成一列 ──
  const RAIN = [
    // x, y, 長, 半徑
    // 第八輪起傘面變大，左上那一滴被傘蓋住，拿掉，剩四滴。
    // 第十二輪是兩組「大在左上、小在右下」、間距幾乎一樣，看得出是同一個重複；下面那組改成小在左上、大在右下
    [13, -42, 8.4, 2.9],
    [24, -33, 5.6, 2],
    [-28, 15, 5.2, 1.8],
    [-14, 23, 8, 2.8],
  ];
  const rain = RAIN.map(([x, y, L, r]) =>
    G(
      `translate(${x} ${y}) rotate(-20)`,
      fill(drop(L, r), url('tr-umbrella-rain'), { w: W_FINE }),
    ),
  ).join('');

  return g + G(`translate(${DX} ${DY})`, rain + umbrella);
}

export default { name: '雨傘', glaze: 'lanque', draw };
