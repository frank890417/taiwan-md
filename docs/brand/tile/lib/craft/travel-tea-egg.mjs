// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：茶葉蛋＝一口圓胖的電鍋掀了蓋，深色滷汁裡泡著幾顆帶裂紋的褐色蛋，上方兩三縷蒸氣。
// 釉白底。電鍋不畫商標、銘牌、按鍵上的字；鍋身用藍鵲釉，不做某個品牌的招牌綠。
// 照 Gemini 參考 t05 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫。
// 參考的已知問題：底和框都是米白、框幾乎看不見；鍋子是寫實金屬漸層；蛋殼偏金黃。這裡鍋身用中明度的藍、蛋用褐、滷汁用深褐，靠填色深淺跟釉白底分開（SOP 坑 5）。
// 對應手冊「你會遇到的」便利商店一節、文章 Food/茶葉蛋。
// 改過的地方（預覽讀錯的紀錄）：
//   - 前面開關畫成面板＋直立撥桿 → 讀成字母 U。改成跨在鍋身與底座交界的一支橫撥桿＋一粒指示燈。
//   - 蛋堆得比鍋口高、幾乎看不到滷汁 → 像一碗饅頭。改成鍋口開大、三顆蛋泡在滷汁裡，四周露出滷汁。
//   - 鍋口畫成三圈貼在一起的橢圓 → 剩下的填色不到 0.4，會烘成雙線或一圈粗白線。改成一圈 ≥3.5 寬的鍋緣。
//   - 八角（參考裡有）：外半徑 3.8 被 1.0 凸線吃掉，讀成白色的刺球。拿掉，位置留給滷汁。
//   - 裂紋用開放的細凸線 → 像刻花的饅頭。改成沿裂紋把殼分成兩片、其中一片深一階；三顆的裂紋走向、長短、片的大小都不同（一樣的鋸齒會排成一排 W）。
//   - 鍋身沒有電鍋的記號時只像湯鍋：加底座、兩隻腳、撥桿、指示燈、鍋肩一圈、左反光右暗面。
import {
  K,
  G,
  fill,
  lgrad,
  rgrad,
  url,
  defs,
  ellipseD,
  circle,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, LANQUE, ZHUAN } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 0,
  DY = -2.5;

// 圓角矩形（中心在 cx, cy）
const rrect = (w, h, r, cx = 0, cy = 0) => {
  const x = cx - w / 2,
    y = cy - h / 2;
  return `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + r)} ${f1(y)}Z`;
};
const pl = (a) => a.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L');

// 鍋口：一圈鍋緣（≥3.5 寬，第二輪三圈貼在一起的橢圓會烘成雙線）、裡面滿滿的滷汁。y 是鍋口的中線
const RIM = { y: -11, rx: 27.5, ry: 11 };
const BROTH = { rx: 23.5, ry: 7.4 };
const H = 35; // 鍋口中線到鍋底

// 蛋：躺著的蛋形（一頭圓、一頭稍尖），以蛋心為原點；t 是參數角（度）
const eggAt = (rx, ry, t, k = 0.1) => {
  const a = (t * Math.PI) / 180;
  return [rx * Math.cos(a), ry * Math.sin(a) * (1 - k * Math.cos(a))];
};
const eggD = (rx, ry, n = 48) => {
  const p = [];
  for (let i = 0; i < n; i++) p.push(eggAt(rx, ry, (i / n) * 360));
  return 'M' + pl(p) + 'Z';
};
// 裂開的那一片殼：蛋緣從 t0 走到 t1（角度遞增），再沿裂紋（mid，從 t0 那頭排到 t1 那頭）走回來
const shard = (rx, ry, t0, t1, mid) => {
  const p = [];
  for (let t = t0; t < t1; t += 7.5) p.push(eggAt(rx, ry, t));
  p.push(eggAt(rx, ry, t1));
  return 'M' + pl([...p, ...mid.slice().reverse()]) + 'Z';
};

// 蒸氣：沿三次曲線長一條下粗上細的帶子
const wisp = (p0, c1, c2, p1, w0, w1, n = 30) => {
  const up = [],
    lo = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      s = 1 - t;
    const x =
      s ** 3 * p0[0] +
      3 * s * s * t * c1[0] +
      3 * s * t * t * c2[0] +
      t ** 3 * p1[0];
    const y =
      s ** 3 * p0[1] +
      3 * s * s * t * c1[1] +
      3 * s * t * t * c2[1] +
      t ** 3 * p1[1];
    const dx =
      3 * s * s * (c1[0] - p0[0]) +
      6 * s * t * (c2[0] - c1[0]) +
      3 * t * t * (p1[0] - c2[0]);
    const dy =
      3 * s * s * (c1[1] - p0[1]) +
      6 * s * t * (c2[1] - c1[1]) +
      3 * t * t * (p1[1] - c2[1]);
    const L = Math.hypot(dx, dy) || 1;
    const w = w0 + (w1 - w0) * t;
    up.push([x - (dy / L) * w, y + (dx / L) * w]);
    lo.push([x + (dy / L) * w, y - (dx / L) * w]);
  }
  return ring2({ up, lo });
};

function draw() {
  const R = RIM.rx,
    Y = RIM.y;
  const g = defs(
    // 鍋身：左上亮、往右下暗，圓胖的體積靠這一層
    rgrad(
      'tr-tea-egg-body',
      [-12, -2, 38],
      [
        [0, tone(LANQUE, 0.66, 1)],
        [0.55, tone(LANQUE, 0.55, 1.05)],
        [1, tone(LANQUE, 0.44, 1.05)],
      ],
    ),
    // 鍋身右側的暗面（一整塊，邊界是一道凸線）
    lgrad(
      'tr-tea-egg-shade',
      [15, 0, 31, 0],
      [
        [0, tone(LANQUE, 0.46, 1.05)],
        [1, tone(LANQUE, 0.38, 1)],
      ],
    ),
    // 鍋肩那一圈：前面亮、兩側暗
    lgrad(
      'tr-tea-egg-shoulder',
      [-R, 0, R, 0],
      [
        [0, tone(LANQUE, 0.6, 0.9)],
        [0.35, tone(LANQUE, 0.74, 0.75)],
        [1, tone(LANQUE, 0.56, 0.95)],
      ],
    ),
    // 鍋緣：靠前亮、靠後暗
    lgrad(
      'tr-tea-egg-rim',
      [0, Y - RIM.ry, 0, Y + RIM.ry],
      [
        [0, tone(LANQUE, 0.66, 0.8)],
        [1, tone(LANQUE, 0.8, 0.55)],
      ],
    ),
    // 滷汁：深褐，靠後面亮一點
    lgrad(
      'tr-tea-egg-broth',
      [0, Y - 7, 0, Y + 7],
      [
        [0, tone(ZHUAN, 0.42, 0.85)],
        [1, tone(ZHUAN, 0.27, 0.9)],
      ],
    ),
    // 蛋殼：蛋心偏左上亮、邊緣暗（蛋內座標；每顆蛋都在自己的 translate／rotate 裡，原點就是蛋心）
    rgrad(
      'tr-tea-egg-shell',
      [-2.4, -2, 8.6],
      [
        [0, tone(ZHUAN, 0.74, 0.85)],
        [0.6, tone(ZHUAN, 0.62, 0.95)],
        [1, tone(ZHUAN, 0.51, 1)],
      ],
    ),
    // 把手：上緣亮、下緣暗
    lgrad(
      'tr-tea-egg-handle',
      [0, Y + 2, 0, Y + 8],
      [
        [0, tone(LANQUE, 0.48, 0.8)],
        [1, tone(LANQUE, 0.3, 0.8)],
      ],
    ),
    // 蒸氣：往上淡
    lgrad(
      'tr-tea-egg-steam',
      [0, -20, 0, -41],
      [
        [0, tone(ZHUAN, 0.7, 0.45)],
        [1, tone(ZHUAN, 0.8, 0.35)],
      ],
    ),
  );
  const dark = tone(LANQUE, 0.34, 0.8);

  // ── 蒸氣（最後面）：三縷、高低不一，離上緣的邊花留縫 ──
  const steam =
    fill(
      wisp([-13, -19], [-19, -26], [-7, -32], [-13, -40.5], 3.1, 1),
      url('tr-tea-egg-steam'),
      { w: W_FINE },
    ) +
    fill(
      wisp([0.5, -21], [-4.5, -25], [5, -27.5], [0.8, -31.5], 2.9, 1),
      url('tr-tea-egg-steam'),
      { w: W_FINE },
    ) +
    fill(
      wisp([15, -19], [10, -26], [22, -32], [16, -40.5], 3.1, 1),
      url('tr-tea-egg-steam'),
      { w: W_FINE },
    );

  // ── 兩側把手、底座與兩隻腳（都在鍋身後面）。把手一整塊，上亮下暗（第六輪另加一條亮面，讀成疊起來的兩根條子）──
  const handle = (k) =>
    fill(rrect(11, 6, 2.8, k * 30.5, Y + 5), url('tr-tea-egg-handle'));
  const handles = handle(-1) + handle(1);
  const feet =
    fill(rrect(7, 4.6, 1.5, -15.5, Y + H + 5.2), dark) +
    fill(rrect(7, 4.6, 1.5, 15.5, Y + H + 5.2), dark);
  const base = fill(rrect(49, 7, 3, 0, Y + H + 1.6), dark);

  // ── 鍋身：圓胖的筒身、圓角，整個輪廓含鍋口 ──
  const sideL = `C${-R - 2.1} ${Y + 4} -31.6 ${Y + 9} -31.3 ${Y + 16}C-31 ${Y + 25} -28.4 ${Y + H} -21 ${Y + H}`;
  const sideR = `L21 ${Y + H}C28.4 ${Y + H} 31 ${Y + 25} 31.3 ${Y + 16}C31.6 ${Y + 9} ${R + 2.1} ${Y + 4} ${R} ${Y}`;
  const body = fill(
    `M${-R} ${Y}${sideL}${sideR}A${R} ${RIM.ry} 0 0 0 ${-R} ${Y}Z`,
    url('tr-tea-egg-body'),
  );
  // 右側暗面：一道往外鼓的弧把鍋身切成亮暗兩塊
  const shade = fill(
    `M15.5 ${Y + 2}C19.5 ${Y + 12} 19.5 ${Y + 24} 15.5 ${Y + H}${sideR}Z`,
    url('tr-tea-egg-shade'),
    { w: W_FINE },
  );
  // 左側一道直立的反光（一整塊，有凸線）
  const gloss = fill(
    `M-23.5 ${Y + 9}C-21 ${Y + 8} -19.5 ${Y + 9} -19.6 ${Y + 12}L-20.2 ${Y + 25}C-20.4 ${Y + 27.5} -22.6 ${Y + 28} -24.6 ${Y + 26.5}C-26.2 ${Y + 21} -26.2 ${Y + 13} -23.5 ${Y + 9}Z`,
    tone(LANQUE, 0.76, 0.6),
    { w: W_FINE },
  );
  // 鍋肩：鍋口下面一圈，跟鍋身分開一階
  const shoulder = fill(
    `M${-R} ${Y}A${R} ${RIM.ry} 0 0 0 ${R} ${Y}L${R + 1.6} ${Y + 5.4}A${R + 1.6} ${RIM.ry} 0 0 1 ${-R - 1.6} ${Y + 5.4}Z`,
    url('tr-tea-egg-shoulder'),
    { w: W_FINE },
  );

  // ── 鍋口：一圈鍋緣＋滷汁，滷汁面上兩三點反光 ──
  const mouth =
    fill(ellipseD(R, RIM.ry, 0, Y), url('tr-tea-egg-rim')) +
    fill(ellipseD(BROTH.rx, BROTH.ry, 0, Y), url('tr-tea-egg-broth'), {
      w: W_FINE,
    }) +
    [
      [-1.6, Y - 4.6, 0.75],
      [19.4, Y - 2.4, 0.7],
    ]
      .map(([x, y, r]) =>
        fill(circle(r, x, y), tone(ZHUAN, 0.68, 0.7), { nl: true }),
      )
      .join('');

  // ── 三顆蛋泡在滷汁裡：大小錯落，不排成一列；四周露出滷汁。
  //    裂紋＝把殼沿裂紋分成兩片、其中一片深一階（色塊，不用開放的細線，免得讀成刻花的饅頭或一排字）。──
  const shardC = tone(ZHUAN, 0.5, 1);
  // 三道裂紋走向各不同（第八輪三顆都是一樣的五點鋸齒、幾乎水平，會讀成一排 W）：
  // 後面那顆斜裂、右下一片；右前小顆只在左端崩一小角；左前大顆近乎直裂、左邊一片。每段長短不一，每片至少 3 寬。
  const EGGS = [
    {
      x: 5.5,
      y: Y - 3.8,
      a: 14,
      rx: 7.4,
      ry: 5.2,
      t0: -60,
      t1: 100,
      mid: [
        [2.5, -2.7],
        [3, -0.9],
        [1.1, 0.5],
        [0.7, 2.9],
        [-0.5, 3.7],
      ],
    },
    {
      x: 15,
      y: Y + 3.6,
      a: -14,
      rx: 6.4,
      ry: 4.6,
      t0: 140,
      t1: 228,
      mid: [
        [-3.3, 1.9],
        [-2.1, 0.3],
        [-2.7, -1.5],
        [-2.9, -2.6],
      ],
    },
    {
      x: -8,
      y: Y + 2.6,
      a: -10,
      rx: 8.6,
      ry: 6,
      t0: 60,
      t1: 260,
      mid: [
        [3.1, 2.7],
        [1, 1.7],
        [1.7, -0.7],
        [-0.3, -2.4],
        [-0.8, -4.3],
      ],
    },
  ];
  const egg = ({ x, y, a, rx, ry, t0, t1, mid }) =>
    G(
      `translate(${x} ${y}) rotate(${a})`,
      fill(eggD(rx, ry), url('tr-tea-egg-shell')) +
        fill(shard(rx, ry, t0, t1, mid), shardC, { w: W_FINE }),
    );
  const eggs = EGGS.map(egg).join('');

  // ── 鍋緣前半（蓋住前排蛋的底，蛋才像泡在鍋裡）──
  const frontRim = fill(
    `M${-R} ${Y}A${R} ${RIM.ry} 0 0 0 ${R} ${Y}L${BROTH.rx} ${Y}A${BROTH.rx} ${BROTH.ry} 0 0 1 ${-BROTH.rx} ${Y}Z`,
    url('tr-tea-egg-rim'),
    { w: W_FINE },
  );

  // ── 開關：跨在鍋身與底座交界、往外凸的一支撥桿，旁邊一粒指示燈（不畫字、不畫面板，第一版的面板＋撥桿讀成字母 U）──
  const sw =
    fill(rrect(6.4, 4.6, 1.5, 4.5, Y + H - 0.4), tone(LANQUE, 0.8, 0.4), {
      w: W_FINE,
    }) +
    fill(circle(0.95, -5.5, Y + H + 2.6), tone(ZHUAN, 0.64, 1.3), { nl: true });

  return (
    g +
    G(
      `translate(${DX} ${DY})`,
      steam +
        handles +
        feet +
        base +
        body +
        shade +
        gloss +
        shoulder +
        mouth +
        eggs +
        frontRim +
        sw,
    )
  );
}

export default { name: '茶葉蛋電鍋', glaze: 'cream', draw };
