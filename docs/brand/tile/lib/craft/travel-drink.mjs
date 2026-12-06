// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：一杯手搖珍珠奶茶。高杯、平的封膜、粗吸管斜插，杯底一堆深色珍珠；杯後一枝茉莉。
// 九重葛底。杯身與封膜不畫字、不畫店家圖樣。照 Gemini 參考 t09 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫；
// 參考圖的拱起波浪杯蓋不抄（README 已知問題），封膜畫平的。
// 對應手冊「你會遇到的」一節、文章 Food/台灣手搖飲文化。
// 跟早餐那片的矮胖封膜杯分得開：杯更高（高寬比約 1.7）、吸管更粗、杯裡是奶茶色、珍珠是重點；器物只有這一杯（茉莉是配件，見 SPRIG）。
import {
  K,
  G,
  fill,
  lgrad,
  rgrad,
  url,
  defs,
  circle,
  ellipseD,
  leafAt,
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, LANQUE, QING, XIANGSI, ZHUAN, BUTTER, CREAM } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 2.6,
  DY = -1.8;

// 杯後面那枝茉莉（莖、左兩片葉、右下兩片葉、兩朵花、兩個花苞）：派工寫「整片只畫這一杯」，22:59 補充要佔磚面 28–32%。
// 第 11 輪實測：有花枝 27.9%、重心 (−0.9, 0.5)；改 false 只剩杯子 20.4%，DX、DY 要改成 0、−1，重心 (0.8, 0)。
// 這枝是畫磚分身自己加的配件（共用簡報准一兩個小配件；茉莉來自參考圖，文章裡沒有）。要減先拿右下那兩片葉。
const SPRIG = true;

// 杯：杯口中心 y、杯口半寬、杯底 y、杯底半寬、杯底弧的深度（略俯視，杯底往下彎）
const CUP = { top: -22, hwT: 16.6, bot: 31.4, hwB: 12.2, arc: 2.6 };
const hwAt = (y) =>
  CUP.hwT + ((y - CUP.top) / (CUP.bot - CUP.top)) * (CUP.hwB - CUP.hwT);
const TEA = CUP.top + 4.6; // 奶茶面（杯口到奶茶面之間是透明杯壁）
const TEA_BOT = CUP.bot - 2.2; // 奶茶底（下面是透明的厚杯底）

// 吸管：插進封膜的點、離垂直的角度（往右傾）、露出封膜的長度、半寬
const STRAW = { x: 5.5, ang: 18, len: 15.5, hw: 3 };

// 珍珠：[x, y, r]。從後排畫到前排，前面一顆壓住後面一顆。七顆、半徑 2.2–3.6 錯落、高低不齊，
// （第 9 輪九顆 3-3-3、半徑只差 ±10%，96 px 接近整齊的格子；第 10 輪六顆 1-2-3，右邊兩顆跟左堆中間空一塊，散）
// 不排成一列或方格（早餐 OOOOO 的教訓；22:59 補充：重複的小單位要大小錯落、數量少）。
// 兩兩不是疊 ≥ 0.8 就是留縫 ≥ 1.4（貼著不疊會變兩條平行凸線），離奶茶邊 ≥ 2；第一顆蓋住杯內吸管的尾端。
const PEARLS = [
  // 上層（最後面）
  [-6.6, 17.4, 3.6],
  // 中層
  [-2.6, 21.6, 3.2],
  [5.8, 21, 2.8],
  [1.4, 21.8, 2.6], // 補中間的空，壓在中層兩顆前面
  // 下層（最前面）
  [-5.4, 26, 3],
  [0, 26.4, 3.4],
  [7.4, 24.6, 2.2],
];

function draw() {
  const { top, hwT, bot, hwB, arc } = CUP;
  const g = defs(
    // 奶茶：左邊受光、右邊暗一階，圓筒感
    lgrad(
      'tr-drink-tea',
      [-hwT, 0, hwT, 0],
      [
        [0, tone(BUTTER, 0.88, 0.7)],
        [0.5, tone(ZHUAN, 0.78, 0.66)],
        [1, tone(ZHUAN, 0.69, 0.74)],
      ],
    ),
    // 奶茶背光的那一條：比奶茶暗一階，往杯底再暗
    lgrad(
      'tr-drink-shade',
      [0, TEA, 0, TEA_BOT],
      [
        [0, tone(ZHUAN, 0.67, 0.76)],
        [1, tone(ZHUAN, 0.59, 0.82)],
      ],
    ),
    // 透明杯壁（杯口下、杯底）：淡藍灰，左亮右暗
    lgrad(
      'tr-drink-clear',
      [-hwT, 0, hwT, 0],
      [
        [0, tone(LANQUE, 0.93, 0.22)],
        [1, tone(LANQUE, 0.82, 0.32)],
      ],
    ),
    // 杯口一圈：上緣亮、下緣暗
    lgrad(
      'tr-drink-rim',
      [0, top - 3.8, 0, top + 3.8],
      [
        [0, tone(LANQUE, 0.88, 0.35)],
        [1, tone(LANQUE, 0.7, 0.5)],
      ],
    ),
    // 封膜：平的，透出一點奶茶色，左亮右暗
    lgrad(
      'tr-drink-film',
      [-hwT, 0, hwT, 0],
      [
        [0, tone(ZHUAN, 0.96, 0.18)],
        [1, tone(ZHUAN, 0.87, 0.32)],
      ],
    ),
    // 珍珠：中心偏左上亮一點，邊緣深褐（不加高光點：兩顆帶白點會讀成眼睛，DRAWING §九.3）
    rgrad(
      'tr-drink-pearl',
      [0, 0, 3.2, -0.9, -1],
      [
        [0, tone(ZHUAN, 0.36, 0.7)],
        [1, tone(ZHUAN, 0.17, 0.5)],
      ],
    ),
    // 吸管：沿管寬方向左亮右暗（吸管自己的座標系：x＝管寬方向）
    lgrad(
      'tr-drink-straw',
      [-STRAW.hw, 0, STRAW.hw, 0],
      [
        [0, tone(QING, 0.86, 0.7)],
        [0.55, tone(QING, 0.76, 0.85)],
        [1, tone(QING, 0.62, 0.9)],
      ],
    ),
    // 茉莉花瓣：花心淡黃綠，暈到瓣尖釉白（DRAWING §二.2 花瓣從喉部暈開）
    rgrad(
      'tr-drink-jas',
      [0, 0, 6],
      [
        [0, tone(BUTTER, 0.9, 0.9)],
        [0.4, tone(CREAM, 0.97, 0.6)],
        [1, tone(CREAM, 0.92, 0.9)],
      ],
    ),
    // 茉莉花苞：基部綠、往尖端轉白（花苞自己的座標系：沿 -y 長）
    lgrad(
      'tr-drink-bud',
      [0, 0, 0, -7],
      [
        [0, tone(XIANGSI, 0.74, 1.3)],
        [0.4, tone(CREAM, 0.93, 0.8)],
        [1, tone(CREAM, 0.97, 0.6)],
      ],
    ),
  );

  // ── 茉莉一枝（在杯後面）：莖從杯子左下後面長出來、往左上斜，花開在上端；右下從杯後露兩片葉 ──
  // 讀錯與改動的紀錄：第 3 輪莖橫穿杯子、左右各露一截，96 px 像一根棍子穿過杯子；
  // 第 4 輪葉與花全擠在左下，葉子疊成一團像萊姆片，重心也偏下；第 5 輪莖彎成 C 形，貼著杯壁像杯子的把手，改成斜直一點。
  let sprig = '';
  if (SPRIG) {
    const lt = tone(XIANGSI, 0.78, 1.6),
      dk = tone(XIANGSI, 0.5, 1.7);
    const lf = { pow: 0.7 };
    const stem = along([-8, 25], [-22, 12], [-25, -11], () => 0.85);
    // 茉莉花：五瓣，瓣寬、肚子圓、尖端略尖（窄尖瓣會讀成星星，DRAWING §九.3 百合）
    const jasmine = (x, y, R, rot) => {
      let d = '';
      for (let i = 0; i < 5; i++) {
        const a = ((rot + i * 72 - 90) * Math.PI) / 180;
        const a0 = a - (36 * Math.PI) / 180,
          a1 = a + (36 * Math.PI) / 180;
        const v0 = [0.28 * R * Math.cos(a0), 0.28 * R * Math.sin(a0)];
        const v1 = [0.28 * R * Math.cos(a1), 0.28 * R * Math.sin(a1)];
        const tip = [R * Math.cos(a), R * Math.sin(a)];
        const c0 = [
          0.95 * R * Math.cos(a - 0.62),
          0.95 * R * Math.sin(a - 0.62),
        ];
        const c1 = [
          0.95 * R * Math.cos(a + 0.62),
          0.95 * R * Math.sin(a + 0.62),
        ];
        if (i === 0) d += `M${f1(v0[0])} ${f1(v0[1])}`;
        d += `Q${f1(c0[0])} ${f1(c0[1])} ${f1(tip[0])} ${f1(tip[1])}Q${f1(c1[0])} ${f1(c1[1])} ${f1(v1[0])} ${f1(v1[1])}`;
      }
      return G(
        `translate(${f1(x)} ${f1(y)})`,
        fill(d + 'Z', url('tr-drink-jas'), { w: W_FINE }) +
          // 花心（直徑 < 2 的點，不描線）
          fill(circle(0.9), tone(BUTTER, 0.78, 1.7), { nl: true }),
      );
    };
    const bud = (x, y, ang) =>
      G(
        `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})`,
        fill(
          'M0 0C-1.8 -1.8 -1.9 -5 0 -7C1.9 -5 1.8 -1.8 0 0Z',
          url('tr-drink-bud'),
          { w: W_FINE },
        ),
      );
    sprig =
      // 右下：從杯後露出來的兩片葉
      leafAt(11, 25.8, 16, 10.8, 3.9, lt, dk, { ...lf, bend: 0.6 }) +
      leafAt(11.5, 21, -24, 15, 4.7, lt, dk, { ...lf, bend: -0.8 }) +
      // 左邊：莖、兩片葉、兩朵花、兩個花苞
      fill(ring2(stem), tone(XIANGSI, 0.42, 1.5), { w: W_FINE }) +
      leafAt(-15.6, 15, 150, 15, 4.7, lt, dk, { ...lf, bend: 0.8 }) +
      leafAt(-21.4, 3.6, 174, 12.5, 4.3, lt, dk, { ...lf, bend: -0.8 }) +
      bud(-21.2, -18.8, -18) +
      bud(-31.4, -12, -50) +
      jasmine(-29.4, -3.4, 5.2, -14) +
      jasmine(-24, -12, 6, 8);
  }

  // ── 杯身：透明杯壁（梯形，杯底往下彎），裡面的奶茶從奶茶面到奶茶底 ──
  const cupD = `M${f1(-hwT)} ${top}L${f1(hwT)} ${top}L${f1(hwB)} ${bot}A${f1(hwB)} ${f1(arc)} 0 0 1 ${f1(-hwB)} ${bot}Z`;
  const body = fill(cupD, url('tr-drink-clear'));
  const hwTea = hwAt(TEA) - 1;
  const hwBot = hwAt(TEA_BOT) - 1;
  const arcT = 1.8,
    arcB = arc - 0.3;
  const teaD = `M${f1(-hwTea)} ${f1(TEA)}A${f1(hwTea)} ${arcT} 0 0 0 ${f1(hwTea)} ${f1(TEA)}L${f1(hwBot)} ${f1(TEA_BOT)}A${f1(hwBot)} ${f1(arcB)} 0 0 1 ${f1(-hwBot)} ${f1(TEA_BOT)}Z`;
  const tea = fill(teaD, url('tr-drink-tea'), { w: W_FINE });
  // 背光的一條（右側）：上接奶茶面的弧、下接奶茶底的弧，內緣是一條略彎的線
  const yOnTop = (x) =>
    TEA + arcT * Math.sqrt(Math.max(0, 1 - (x / hwTea) ** 2));
  const yOnBot = (x) =>
    TEA_BOT + arcB * Math.sqrt(Math.max(0, 1 - (x / hwBot) ** 2));
  const iT = hwTea - 4.6,
    iB = hwBot - 3.4;
  const shadeD = `M${f1(iT)} ${f1(yOnTop(iT))}Q${f1(hwTea - 3.2)} ${f1(TEA + 2)} ${f1(hwTea)} ${f1(TEA)}L${f1(hwBot)} ${f1(TEA_BOT)}Q${f1(hwBot - 1.2)} ${f1(yOnBot(iB) + 0.8)} ${f1(iB)} ${f1(yOnBot(iB))}Q${f1(iB - 0.9)} ${f1((TEA + TEA_BOT) / 2)} ${f1(iT)} ${f1(yOnTop(iT))}Z`;
  const shade = fill(shadeD, url('tr-drink-shade'), { w: W_FINE });
  // 受光的一道反光（左側）：兩頭尖的細長色塊，有外框（細長的亮條也算色塊，SOP 坑 11）
  // 第 9 輪最寬 1.4，兩側凸線一夾填色只剩 0.4，烘出來是一道奶油色凸稜；放寬到 4 左右
  const hx = -hwTea + 2.6;
  const glintD = `M${f1(hx + 1)} ${f1(TEA + 4)}Q${f1(hx + 6.4)} ${f1(TEA + 13)} ${f1(hx + 2.6)} ${f1(TEA + 24)}Q${f1(hx - 1.2)} ${f1(TEA + 13)} ${f1(hx + 1)} ${f1(TEA + 4)}Z`;
  const glint = fill(glintD, tone(BUTTER, 0.96, 0.3), { w: W_FINE });

  // ── 吸管在杯裡的那一段：隔著奶茶看，顏色淡；一路插到珍珠堆裡（珍珠後畫，蓋住管尾）──
  const { x: sx, ang, len, hw } = STRAW;
  const inLen = 40.5; // 尾端在 (−7, 16.5)，藏在第一顆珍珠裡
  const strawIn = G(
    `translate(${sx} ${top}) rotate(${ang})`,
    fill(
      `M${-hw + 0.4} 0L${hw - 0.4} 0L${hw - 0.4} ${inLen}L${-hw + 0.4} ${inLen}Z`,
      tone(QING, 0.72, 0.38),
      { w: W_FINE },
    ),
  );

  // ── 珍珠：每顆一個小座標系，放射漸層的中心才會對到每一顆自己的中心（SOP 坑 10）──
  const pearls = PEARLS.map(([x, y, r]) =>
    G(
      `translate(${f1(x)} ${f1(y)})`,
      fill(circle(r), url('tr-drink-pearl'), { w: W_FINE }),
    ),
  ).join('');

  // ── 杯口與封膜：杯口一圈、封膜是平的橢圓（留白，不畫字）──
  const rim = fill(ellipseD(hwT + 0.6, 3.8, 0, top), url('tr-drink-rim'));
  const film = fill(
    ellipseD(hwT - 1.6, 2.7, 0, top - 0.2),
    url('tr-drink-film'),
    { w: W_FINE },
  );

  // ── 粗吸管露出封膜的那一段：往右上斜，頂端斜切口 ──
  const strawD = `M${-hw} 0L${-hw} ${-len - 1.7}L${hw} ${-len + 1.7}L${hw} 0Z`;
  const straw = G(
    `translate(${sx} ${top - 0.4}) rotate(${ang})`,
    fill(strawD, url('tr-drink-straw')) +
      // 斜切口的管口（看得到管子裡面，深一階）
      G(
        `translate(0 ${-len}) rotate(-30)`,
        fill(ellipseD(hw - 0.3, 1.4), tone(QING, 0.48, 0.9), { w: W_FINE }),
      ),
  );

  return (
    g +
    G(
      `translate(${DX} ${DY})`,
      sprig +
        body +
        tea +
        shade +
        glint +
        strawIn +
        pearls +
        rim +
        film +
        straw,
    )
  );
}

export default { name: '珍珠奶茶', glaze: 'jiu', draw };
