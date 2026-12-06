// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：垃圾車＝一台整台鵝黃色的後裝式壓縮垃圾車（側面、車頭朝右、圓弧駕駛室），車尾張開的料斗口、一包打結的垃圾袋坐在料斗唇上，上方飄三個八分音符（〈給愛麗絲〉）。
// 藍鵲底。車身不寫字、不畫市徽、不畫車牌，袋子不畫字、不畫專用袋圖樣。照 Gemini 參考 t06 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫；
// 參考圖的已知問題不抄：車斗整個白（這裡整台黃）、駕駛室方的（這裡圓弧）、車斗板線多（這裡用色塊不用線）。
// 對應手冊「你會遇到的」垃圾車卡、行前十件事第 10 條，文章 Lifestyle/台灣垃圾車音樂。
//
// 讀錯的紀錄（12/06 整合者烘好後兩個乾淨分身盲讀）：第九輪是直角方箱＋左端一塊豎板＋細油壓缸，
// 讀成「黃色箱型貨車／送貨車／搬家車／冰淇淋車」，豎板當成後門。改成：車尾上緣往後上方翹、
// 張開一大塊深色的料斗口（裡面是空的、可以丟東西進去）、一包袋子正要進口、一包靠在車尾地上；
// 車斗頂微拱、後段往後收、側面兩道橫肋，跟貨車的直角方箱分開；油壓缸拿掉。第二次盲讀（第十三輪）讀成垃圾車，
// 但判斷全靠袋子，100 px 口裡那包讀成「小白人／鬼」、地上那包縮成灰點：見下面垃圾袋那段。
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
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, JIUCHONG, ZHUAN, BUTTER, CREAM } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放）
const DX = 1.5,
  DY = 6;

// 輪子：後輪、前輪的中心與半徑
// 垃圾袋的大小（直接乘進座標，不用 scale，坑 8）
const BK = 0.85;

const WY = 10,
  WR = 8.2,
  RX = -13,
  FX = 22;

function draw() {
  // 黃色的暗面明度不低於 0.85（坑 6：0.82 就偏橄欖綠），再暗就往紅磚色暈
  const g = defs(
    // 車斗側面：上亮下濃
    lgrad(
      'tr-trash-truck-face',
      [0, -22, 0, 5],
      [
        [0, tone(BUTTER, 0.96, 1.8)],
        [0.6, tone(BUTTER, 0.92, 2.2)],
        [1, tone(BUTTER, 0.88, 2.5)],
      ],
    ),
    // 車斗前緣的立柱：轉角，往紅磚色暈
    lgrad(
      'tr-trash-truck-post',
      [5.4, 0, 8.6, 0],
      [
        [0, tone(BUTTER, 0.88, 2.4)],
        [1, tone(ZHUAN, 0.8, 1.3)],
      ],
    ),
    // 後擋板（料斗）：比車斗深一階
    lgrad(
      'tr-trash-truck-gate',
      [0, -23, 0, 5],
      [
        [0, tone(BUTTER, 0.9, 2.4)],
        [0.6, tone(BUTTER, 0.87, 2.5)],
        [1, tone(ZHUAN, 0.78, 1.4)],
      ],
    ),
    // 料斗口裡：暗的墨綠，上面最暗（不用黑：彩度 0.5 跟輪胎一樣烘成黑，往機車最深的綠 QING 0.34×1.5 靠；藍灰在藍鵲底上會讀成破洞）
    lgrad(
      'tr-trash-truck-mouth',
      [0, -21, 0, 1],
      [
        [0, tone(QING, 0.32, 1.2)],
        [1, tone(QING, 0.4, 1.3)],
      ],
    ),
    // 駕駛室
    lgrad(
      'tr-trash-truck-cab',
      [0, -13.4, 0, 5.2],
      [
        [0, tone(BUTTER, 0.95, 1.9)],
        [0.55, tone(BUTTER, 0.9, 2.3)],
        [1, tone(ZHUAN, 0.84, 1.2)],
      ],
    ),
    // 車頭圓弧的那一面：轉過去、暗一階
    lgrad(
      'tr-trash-truck-nose',
      [30.4, 0, 33.2, 0],
      [
        [0, tone(BUTTER, 0.88, 2.4)],
        [1, tone(ZHUAN, 0.78, 1.4)],
      ],
    ),
    lgrad(
      'tr-trash-truck-glass',
      [18, -11, 29, -2],
      [
        [0, tone(LANQUE, 0.9, 0.45)],
        [1, tone(LANQUE, 0.72, 0.75)],
      ],
    ),
    // 頭燈
    rgrad(
      'tr-trash-truck-lamp',
      [31.4, 2.1, 2.4],
      [
        [0, CREAM],
        [1, tone(BUTTER, 0.9, 1.6)],
      ],
    ),
    // 油箱、保險桿：圓筒，上亮下暗
    lgrad(
      'tr-trash-truck-tank',
      [0, 3.4, 0, 9.4],
      [
        [0, tone(ZHUAN, 0.92, 0.16)],
        [0.5, tone(ZHUAN, 0.8, 0.22)],
        [1, tone(ZHUAN, 0.6, 0.3)],
      ],
    ),
    lgrad(
      'tr-trash-truck-bumper',
      [0, 4.6, 0, 8.8],
      [
        [0, tone(ZHUAN, 0.92, 0.16)],
        [1, tone(ZHUAN, 0.66, 0.26)],
      ],
    ),
    // 輪圈（以輪心為原點：輪子畫在 translate 裡，坑 10）
    rgrad(
      'tr-trash-truck-rim',
      [0, 0, WR * 0.6, -1, -1.4],
      [
        [0, tone(ZHUAN, 0.95, 0.14)],
        [0.7, tone(ZHUAN, 0.84, 0.2)],
        [1, tone(ZHUAN, 0.68, 0.26)],
      ],
    ),
    // 垃圾袋：藍灰的垃圾袋色，不用純白（以袋底中心為原點，畫在 translate 裡）
    lgrad(
      'tr-trash-truck-bag',
      [-4 * BK, -15 * BK, 4 * BK, 0],
      [
        [0, tone(LANQUE, 0.8, 0.4)],
        [1, tone(LANQUE, 0.68, 0.45)],
      ],
    ),
  );

  // 深色（輪胎、大樑、輪拱）用暖黑：藍鵲深色在藍底上會沉進底裡，機車的輪胎也烘成過藍紫（DRAWING §九.3）
  const tyreC = tone(ZHUAN, 0.22, 0.3),
    darkC = tone(ZHUAN, 0.26, 0.3);

  // ── 底盤：大樑、兩輪之間的油箱 ──
  const chassis = fill('M-24 2.6H31V7.6H-24Z', darkC, { w: W_FINE });
  const tank =
    fill(
      'M-1 3.4H10C11 3.4 11.6 4.4 11.6 6.4C11.6 8.4 11 9.4 10 9.4H-1C-2 9.4 -2.6 8.4 -2.6 6.4C-2.6 4.4 -2 3.4 -1 3.4Z',
      url('tr-trash-truck-tank'),
      { w: W_FINE },
    ) +
    // 油箱蓋（直徑 < 2 的點）
    fill(circle(0.8, 8.4, 4.9), tone(ZHUAN, 0.5, 0.3), { nl: true });

  // ── 車斗：頂微拱、後段往後收（往車尾低下去），側面兩道橫肋，前緣立柱深一階 ──
  const box =
    fill(
      'M-18.6 5.2V-19.2C-12 -21.6 -2 -22.4 5 -21.6C7.4 -21.4 8.6 -20.6 8.6 -19V5.2Z',
      url('tr-trash-truck-face'),
    ) +
    fill('M-18.6 -12.2H5.4V-9.8H-18.6Z', tone(BUTTER, 0.86, 2.5), {
      w: W_FINE,
    }) +
    fill('M-18.6 -3.8H5.4V-1.4H-18.6Z', tone(BUTTER, 0.86, 2.5), {
      w: W_FINE,
    }) +
    fill(
      'M5.4 -21.6C7.4 -21.4 8.6 -20.6 8.6 -19V5.2H5.4Z',
      url('tr-trash-truck-post'),
      { w: W_FINE },
    );

  // ── 料斗（後擋板）：上緣往後上方翹成一個尖，下緣是往後伸的料斗唇；中間張開一大塊深色的口 ──
  const hopper =
    fill(
      'M-18.6 -19.2C-22 -19.6 -27 -21.8 -31 -23.6C-33.2 -24.4 -35 -23.4 -34.6 -21.6L-35.8 1.2C-35.7 2.4 -35.4 4.8 -33.6 5.2H-18.6Z',
      url('tr-trash-truck-gate'),
    ) +
    fill(
      'M-34.4 -20.8C-30.4 -18.6 -26.4 -16 -24.6 -12L-23.4 -2C-23.4 -0.4 -24.4 0.2 -26 0.2L-35.4 0.8Z',
      url('tr-trash-truck-mouth'),
      { w: W_FINE },
    );

  // ── 垃圾袋：一包坐在料斗唇上。袋身下寬上窄、袋口打結張出兩隻明顯的耳朵、兩道深一階的皺褶。原點＝袋底中心 ──
  // 第十三輪懸在口裡的那包小、偏白，100 px 讀成「小白人／鬼」；地上那包縮成灰點。改成這一包放大坐在唇上、藍灰色、加皺褶，地上那包拿掉。
  // 袋子離口壁與車尾外緣各留約 2.5：跟口壁並排太近會夾出兩道平行凸線（DRAWING §三.5）。
  const P = (x, y) => `${f1(x * BK)} ${f1(y * BK)}`;
  const bagD = `M${P(-4.4, 0)}C${P(-6, 0)} ${P(-6.4, -1.4)} ${P(-6.2, -3.2)}C${P(-6, -5.6)} ${P(-4.6, -7.4)} ${P(-2.4, -8.6)}C${P(-1.4, -9.2)} ${P(-1, -9.6)} ${P(-0.9, -10.2)}L${P(-4.2, -12)}C${P(-5.4, -12.8)} ${P(-5, -15.4)} ${P(-3.4, -15.2)}C${P(-2.4, -15)} ${P(-1.2, -13.4)} ${P(-0.3, -11.9)}L${P(0.3, -11.9)}C${P(1.2, -13.4)} ${P(2.4, -15)} ${P(3.4, -15.2)}C${P(5, -15.4)} ${P(5.4, -12.8)} ${P(4.2, -12)}L${P(0.9, -10.2)}C${P(1, -9.6)} ${P(1.4, -9.2)} ${P(2.4, -8.6)}C${P(4.6, -7.4)} ${P(6, -5.6)} ${P(6.2, -3.2)}C${P(6.4, -1.4)} ${P(6, 0)} ${P(4.4, 0)}Z`;
  const foldC = tone(LANQUE, 0.58, 0.5);
  const bag = G(
    'translate(-31.4 0.5)',
    fill(bagD, url('tr-trash-truck-bag'), { w: W_FINE }) +
      // 背光的右半邊：從袋口往下攤開的一大片皺褶
      fill(
        `M${P(0.7, -9.6)}C${P(2.6, -7.6)} ${P(3.4, -4.2)} ${P(3, 0)}L${P(4.4, 0)}C${P(6, 0)} ${P(6.4, -1.4)} ${P(6.2, -3.2)}C${P(6, -5.6)} ${P(4.6, -7.4)} ${P(2.4, -8.6)}C${P(1.6, -9)} ${P(1.1, -9.4)} ${P(0.7, -9.6)}Z`,
        foldC,
        { w: W_FINE },
      ) +
      // 左邊一道窄的皺褶
      fill(
        `M${P(-1.2, -9.2)}C${P(-2.8, -7.4)} ${P(-4, -4.6)} ${P(-4, -1.6)}C${P(-2.4, -2.8)} ${P(-1.2, -5.8)} ${P(-0.2, -8.6)}Z`,
        foldC,
        { w: W_FINE },
      ),
  );

  // ── 駕駛室：比車斗矮一截，車頂往前圓下來；車頭那一面暗一階 ──
  const cab =
    fill(
      'M11.6 -13.4H22.8C28.4 -13.4 32 -9.8 32.6 -4.6L33.2 5.2H11.6Z',
      url('tr-trash-truck-cab'),
    ) +
    fill(
      'M30.5 -9.9Q31.9 -8.4 32.6 -4.6L33.2 5.2H30.6C30.9 0 30.9 -5.4 30.5 -9.9Z',
      url('tr-trash-truck-nose'),
      { w: W_FINE },
    );
  const glass = fill(
    'M17.8 -11H23.2C26.4 -11 28.6 -9.2 29.2 -6L29.5 -2.6H17.8Z',
    url('tr-trash-truck-glass'),
    { w: W_FINE },
  );
  // 門把（直徑 < 2 的點）
  const handle = fill(circle(0.75, 19.2, 0.4), tone(ZHUAN, 0.5, 0.4), {
    nl: true,
  });
  // 頭燈、保險桿
  const lamp = fill('M29.4 0.4H33L33.1 3.4H29.4Z', url('tr-trash-truck-lamp'), {
    w: W_FINE,
  });
  const bumper = fill(
    'M25.6 4.6H34.4C35.4 4.6 35.8 5.4 35.8 6.4V7C35.8 8.2 35.4 8.8 34.4 8.8H25.6Z',
    url('tr-trash-truck-bumper'),
    { w: W_FINE },
  );

  // ── 輪拱（深色半圓）與輪子：胎、輪圈（放射漸層）、輪轂、五顆螺帽 ──
  const arch = (cx) =>
    fill(
      `M${f1(cx - WR - 1.8)} ${WY}A${f1(WR + 1.8)} ${f1(WR + 1.8)} 0 0 1 ${f1(cx + WR + 1.8)} ${WY}Z`,
      darkC,
      { w: W_FINE },
    );
  const wheel = (cx, rot) => {
    let nuts = '';
    for (let i = 0; i < 5; i++) {
      const a = ((rot + i * 72) * Math.PI) / 180;
      nuts += fill(
        circle(0.5, 3 * Math.cos(a), 3 * Math.sin(a)),
        tone(ZHUAN, 0.45, 0.3),
        { nl: true },
      );
    }
    return G(
      `translate(${f1(cx)} ${WY})`,
      fill(circle(WR), tyreC) +
        fill(circle(WR * 0.6), url('tr-trash-truck-rim'), { w: W_FINE }) +
        fill(circle(1.9), tone(ZHUAN, 0.62, 0.28), { w: W_FINE }) +
        nuts,
    );
  };

  // ── 音符：一個單獨的八分音符（左、高一點）＋一對連桁的八分音符（右，在駕駛室上方）。兩邊一樣粗：粉紅單音符小了，100 px 會縮成一條小曲線 ──
  // 重複的小單位要錯落、數量少，不排成一列（坑 4、簡報補充 22:59）。不用 scale：大小直接算進座標，凸線粗細才不會變（坑 8）
  const head = (x, y, rx, ry, c) =>
    G(
      `translate(${f1(x)} ${f1(y)}) rotate(-22)`,
      fill(ellipseD(rx, ry), c, { w: W_FINE }),
    );
  // 單獨的八分音符：符桿＋符尾一整塊（符桿寬 2，烘出來中間才看得到顏色），符頭蓋在符桿下端
  const single = (x, y, rot, rx, ry, h, k, c) => {
    const sx = rx * 0.45,
      X = (v) => f1(sx + v * k),
      Y = (v) => f1(-h + v * k);
    return G(
      `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`,
      fill(
        `M${f1(sx)} -0.4V${f1(-h)}H${f1(sx + 2)}C${X(2.5)} ${Y(2.4)} ${X(5.2)} ${Y(3.4)} ${X(6.4)} ${Y(6)}C${X(7.2)} ${Y(7.8)} ${X(6.9)} ${Y(9.8)} ${X(5.8)} ${Y(11)}C${X(6)} ${Y(8.6)} ${X(4.8)} ${Y(6.8)} ${f1(sx + 2)} ${Y(6)}V-0.4Z`,
        c,
        { w: W_FINE },
      ) + head(-0.4, 0, rx, ry, c),
    );
  };
  // 連桁的一對：兩根符桿與一條粗桁連成一塊
  const pair = (x, y, rot, rx, ry, h, dx, dy, c) => {
    const sx = rx * 0.45,
      bt = 3.2,
      top = (u) => -h - (dy * (u - sx)) / (dx + 2);
    return G(
      `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`,
      fill(
        `M${f1(sx)} -0.4V${f1(top(sx))}L${f1(dx + sx + 2)} ${f1(top(dx + sx + 2))}V${f1(-dy - 0.4)}H${f1(dx + sx)}V${f1(top(dx + sx) + bt)}L${f1(sx + 2)} ${f1(top(sx + 2) + bt)}V-0.4Z`,
        c,
        { w: W_FINE },
      ) +
        head(-0.4, 0, rx, ry, c) +
        head(dx - 0.4, -dy, rx, ry, c),
    );
  };
  const notes =
    pair(9, -28, -8, 3.7, 2.7, 13.8, 9.4, 2.6, tone(QING, 0.8, 1.0)) +
    single(-15, -32, 10, 3.7, 2.7, 13.8, 1.05, tone(JIUCHONG, 0.78, 1.0));

  const truck =
    chassis +
    tank +
    box +
    hopper +
    cab +
    glass +
    handle +
    lamp +
    bumper +
    arch(RX) +
    arch(FX) +
    wheel(RX, 14) +
    wheel(FX, 50) +
    bag;

  return g + G(`translate(${DX} ${DY})`, notes + truck);
}

export default { name: '垃圾車', glaze: 'lanque', draw };
