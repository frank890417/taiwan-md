// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：天燈＝夜空裡升起的天燈，前面一盞大的、後面小的，燈底開口透出暖光。燈面不寫祈福字。
// 苦楝深底當夜色。照 Gemini 參考 t07 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫。
// 對應手冊封面花磚牆、「你會遇到的」天燈卡，文章 Culture/天燈。
import {
  K,
  G,
  fill,
  lgrad,
  rgrad,
  url,
  defs,
  ellipseD,
  f1,
  W_EDGE,
  W_FINE,
} from '../ornament.mjs';
const { tone, ZHUAN, BUTTER } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 0,
  DY = 0;

// 一盞天燈，局部座標的原點在燈身中間，s＝尺寸（座標自己乘，不用 scale）。
// 看的角度：燈在頭頂上方，從下往上看。看得到兩個面（左面背光、右面迎光）與底部整圈開口；
// 開口的上緣是靠近我們的竹圈，前面那條稜線落在那裡。燈頂是封起來的弧頂，不畫杯口那種橫線。
// o.edge／o.fine：外輪廓與細部的凸線；o.detail：大燈才畫的細部（兩側轉暗的紙、兩層火）。小燈畫不下，只畫兩面與開口
function lantern(id, s, o = {}) {
  const T = -26 * s, // 燈頂（肩膀的高度）
    dome = 4.5 * s, // 弧頂拱起（紙被熱氣撐圓）
    TW = 19 * s, // 上寬的一半
    r = 8 * s, // 肩膀的圓角
    B = 22 * s, // 開口中心
    BW = 13 * s, // 下寬的一半（＝開口的半徑）
    RY = 5.4 * s, // 開口的扁度
    bulge = 1.4 * s, // 側邊的紙微微鼓出
    sxT = -4 * s, // 稜線上端
    sxB = -2.6 * s, // 稜線下端
    xa = TW - r - 1.5 * s, // 兩側暗紙在弧頂上的起點（|x|）
    wt = 4.6 * s, // 暗紙上端的寬
    wb = 3.2 * s; // 暗紙下端的寬
  const edge = o.edge ?? W_EDGE,
    fine = o.fine ?? W_FINE;

  // 弧頂：|x| ≤ TW − r 之間是一段拋物線。取樣點落在同一組格子上，燈身、左面、暗紙三塊共用的那段才會疊成一條線
  const topY = (x) => T - dome * (1 - (x / (TW - r)) ** 2);
  const step = 0.5 * s;
  const topPts = (x0, x1) => {
    const dir = Math.sign(x1 - x0),
      xs = [x0];
    for (let k = Math.ceil(x0 / step); dir * (k * step - x1) < 0; k += dir)
      if (dir * (k * step - x0) > 0) xs.push(k * step);
    xs.push(x1);
    return xs.map((x) => `L${f1(x)} ${f1(topY(x))}`).join('');
  };
  const lQ = `Q${f1(-TW)} ${f1(T)} ${f1(-TW + r)} ${f1(topY(-TW + r))}`;
  const lShoulder = `M${f1(-TW)} ${f1(T + r)}` + lQ;
  const rShoulder = `Q${f1(TW)} ${f1(T)} ${f1(TW)} ${f1(T + r)}`;
  // 側邊的控制點（左右對稱）；暗紙內緣的控制點往內收
  const sc = (k) => `${f1(k * ((TW + BW) / 2 + bulge))} ${f1((T + r + B) / 2)}`;
  const ic = (k) =>
    `${f1(k * ((TW + BW) / 2 + bulge - (wt + wb) / 2))} ${f1((T + r + B) / 2)}`;

  // 整個燈身（右面的顏色）：左肩 → 弧頂 → 右肩 → 右邊 → 開口下緣 → 左邊
  const body =
    lShoulder +
    topPts(-TW + r, TW - r) +
    rShoulder +
    `Q${sc(1)} ${f1(BW)} ${f1(B)}A${f1(BW)} ${f1(RY)} 0 0 1 ${f1(-BW)} ${f1(B)}` +
    `Q${sc(-1)} ${f1(-TW)} ${f1(T + r)}Z`;
  // 左面：同一條左肩與弧頂走到稜線，順稜線下到開口，再沿同一條左邊回去（開口那段會被開口蓋住）
  const left =
    lShoulder +
    topPts(-TW + r, sxT) +
    `L${f1(sxB)} ${f1(B)}L${f1(-BW)} ${f1(B)}` +
    `Q${sc(-1)} ${f1(-TW)} ${f1(T + r)}Z`;
  // 兩側轉過去的紙比較暗：外緣跟燈身同一條線，內緣往內收一條
  const rShade =
    `M${f1(xa)} ${f1(topY(xa))}` +
    topPts(xa, TW - r) +
    rShoulder +
    `Q${sc(1)} ${f1(BW)} ${f1(B)}L${f1(BW - wb)} ${f1(B)}` +
    `Q${ic(1)} ${f1(TW - wt)} ${f1(T + r)}Q${f1(TW - wt)} ${f1(T)} ${f1(xa)} ${f1(topY(xa))}Z`;
  const lShade =
    `M${f1(-BW)} ${f1(B)}Q${sc(-1)} ${f1(-TW)} ${f1(T + r)}` +
    lQ +
    topPts(-TW + r, -xa) +
    `Q${f1(-TW + wt)} ${f1(T)} ${f1(-TW + wt)} ${f1(T + r)}Q${ic(-1)} ${f1(-BW + wb)} ${f1(B)}Z`;

  const V = [0, T, 0, B];
  const g = defs(
    // 迎光面：上面是紙的淡黃，往下被燈火映成橘。最淺只到 0.91：再淺就跟奶油色凸線連成一片、讀成空心（坑 5）
    lgrad(`tr-lantern-${id}-r`, V, [
      [0, tone(BUTTER, 0.91, 1.05)],
      [0.45, tone(BUTTER, 0.9, 1.7)],
      [1, tone(ZHUAN, 0.8, 1.4)],
    ]),
    // 背光面：暖色用紅磚調亮，不把奶油黃壓暗（§五.3）
    lgrad(`tr-lantern-${id}-l`, V, [
      [0, tone(ZHUAN, 0.84, 1.05)],
      [0.5, tone(ZHUAN, 0.8, 1.4)],
      [1, tone(ZHUAN, 0.76, 1.6)],
    ]),
    // 兩側暗紙：各比自己那一面深一階；黃色只壓到 0.85（§五.3）
    o.detail
      ? lgrad(`tr-lantern-${id}-rs`, V, [
          [0, tone(BUTTER, 0.86, 1.5)],
          [0.5, tone(BUTTER, 0.85, 2.1)],
          [1, tone(ZHUAN, 0.74, 1.6)],
        ]) +
          lgrad(`tr-lantern-${id}-ls`, V, [
            [0, tone(ZHUAN, 0.76, 1.3)],
            [0.5, tone(ZHUAN, 0.71, 1.6)],
            [1, tone(ZHUAN, 0.66, 1.8)],
          ])
      : '',
    // 開口裡：看進燈肚，被火照成一片金黃，只在竹圈左右兩端暈成橘。比燈身下緣（0.76–0.8 的橘）亮，
    // 光才像從燈底透出來；第八輪整圈壓成深橘，96 px 看是一道暗邊、像杯底
    // 中心也只到 0.905：開口是這片最大的淺色塊，再亮會跟奶油凸線連成一圈白、讀成杯口（坑 5）
    rgrad(
      `tr-lantern-${id}-in`,
      [0, B, BW * 0.85],
      [
        [0, tone(BUTTER, 0.905, 2)],
        [0.55, tone(BUTTER, 0.88, 2.3)],
        [1, tone(ZHUAN, 0.7, 1.9)],
      ],
    ),
  );
  // 火：外層紅橘、內層黃。第七輪底下另壓一小疊金紙，600 px 看像一間小屋，拿掉
  const drop = (h, w, y0) =>
    `M0 ${f1(y0 - h)}C${f1(w)} ${f1(y0 - h * 0.25)} ${f1(w * 0.85)} ${f1(y0 + h * 0.45)} 0 ${f1(y0 + h * 0.45)}C${f1(-w * 0.85)} ${f1(y0 + h * 0.45)} ${f1(-w)} ${f1(y0 - h * 0.25)} 0 ${f1(y0 - h)}Z`;
  const fire = o.detail
    ? fill(drop(6.4 * s, 3.9 * s, B + 1.2 * s), tone(ZHUAN, 0.68, 2), {
        w: fine,
      }) +
      fill(drop(3.6 * s, 2.1 * s, B + 1.4 * s), tone(BUTTER, 0.95, 1.8), {
        w: fine,
      })
    : '';
  return (
    g +
    fill(body, url(`tr-lantern-${id}-r`), { w: edge }) +
    fill(left, url(`tr-lantern-${id}-l`), { w: edge }) +
    (o.detail
      ? fill(rShade, url(`tr-lantern-${id}-rs`), { w: fine }) +
        fill(lShade, url(`tr-lantern-${id}-ls`), { w: fine })
      : '') +
    fill(ellipseD(BW, RY, 0, B), url(`tr-lantern-${id}-in`), { w: edge }) +
    fire
  );
}

// 四角星：凹邊的十字星（直徑大於 2，要描線），星心亮、尖端暈深。漸層以星心為原點，四顆共用
const star = (x, y, R, rot = 0) => {
  const k = 0.22 * R;
  return G(
    `translate(${f1(x)} ${f1(y)}) rotate(${rot})`,
    fill(
      `M0 ${f1(-R)}Q${f1(k)} ${f1(-k)} ${f1(R)} 0Q${f1(k)} ${f1(k)} 0 ${f1(R)}Q${f1(-k)} ${f1(k)} ${f1(-R)} 0Q${f1(-k)} ${f1(-k)} 0 ${f1(-R)}Z`,
      url('tr-lantern-star'),
      { w: W_FINE },
    ),
  );
};

function draw() {
  const g = defs(
    rgrad(
      'tr-lantern-star',
      [0, 0, 4],
      [
        [0, tone(BUTTER, 0.97, 1.1)],
        [1, tone(BUTTER, 0.87, 2)],
      ],
    ),
  );
  // 後面兩盞小的先畫：右邊一盞在中段、左上更遠一盞更小（大小、高低都錯開，不排成一列）
  const far = G(
    'translate(-21 -29) rotate(4)',
    lantern('c', 0.24, { edge: W_FINE }),
  );
  const mid = G('translate(22 -20) rotate(7)', lantern('b', 0.38));
  const main = G(
    'translate(-2 5) rotate(-3)',
    lantern('a', 1.05, { detail: true }),
  );
  const stars =
    star(29, 5, 4.2) +
    star(-31, 6, 2.6, 15) +
    star(22, 26, 3.4, -10) +
    star(3, -32, 2.3, 8);
  // 第五輪試過左下加一朵如意雲：擠在燈底旁邊、雲裡的漩渦在 96 px 像一個 c，拿掉（星星就夠說是夜空）
  return g + G(`translate(${DX} ${DY})`, far + mid + stars + main);
}

export default { name: '天燈', glaze: 'kulian', draw };
