// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚：早餐＝一杯封膜豆漿插細吸管（主角）、前面半個三角形早餐店三明治（白吐司、蛋、火腿、生菜），後面一枝茶葉。
// 奶油黃底。封膜留白、不畫字。照 Gemini 參考 t01 的構圖構思（reports/design-taiwan-travel-handbook-2026-12-06.md §18.7），形狀自己畫。
// 對應手冊「你會遇到的」早餐店一節、文章 Food/台灣早餐文化。
// 跟手搖飲那片（travel-drink，高杯珍奶）分得開：杯矮胖（高寬比約 1），沒有珍珠，吸管細，杯裡是豆漿的米白。
// 第一到第八輪畫的是一盤切段的蛋餅捲，乾淨分身八輪都讀成玉米、竹節、尺，主 session 決定拿掉，換成三明治（輪廓是三角形，最好認）。
// 第十輪盲讀：杯「確定」；三明治「相當確定」但第二印象是「一塊分層蛋糕」——火腿被生菜的波浪切成一排粉紅小圓齒，像奶油擠花；
// 杯身左邊那條亮光讀成「l」；三樣東西各自浮著、比主題磚稀。第十一輪：火腿一整條、生菜改成兩頭伸出吐司的皺邊、吐司切面兩頭加烤色，
// 杯身改成左亮右暗兩大塊、加豆漿面，茶葉從杯後長出來，三明治多壓住杯身。
import {
  K,
  G,
  fill,
  lgrad,
  url,
  defs,
  ellipseD,
  leafAt,
  along,
  ring2,
  f1,
  W_FINE,
} from '../ornament.mjs';
const { tone, QING, LANQUE, XIANGSI, ZHUAN, BUTTER, CREAM, JIUCHONG } = K;

// 整組的位置（量重心用的旋鈕；只能平移，不能縮放：縮放會把凸線一起放粗）
const DX = 0,
  DY = 0;

// 杯：杯口中心 x、杯口 y、杯口半寬、杯口橢圓的半高、杯底 y、杯底半寬、杯底弧的深度
const CUP = { cx: 8, top: -26, hwT: 18, ry: 4.6, bot: 10, hwB: 14, arc: 3 };
const MILK = CUP.top + 8.5; // 豆漿面：杯口到豆漿面之間是透明杯壁（第十一輪 +6 太淺，杯口兩側只露出兩個藍三角）
// 吸管：插進封膜的點（相對杯口中心）、離垂直的角度（往右傾）、露出封膜的長度、寬（手搖飲那片寬 5.6，這裡細）
const STRAW = { x: 3, ang: 22, len: 14, w: 2.6 };

// 三明治：斜邊（切口）中點、斜邊半長、三角形的高、切面厚度、整個轉的角度
const SW = { x: -9, y: 16, half: 21, h: 19, rot: -6 };
// 切面由上到下：上片吐司、生菜、火腿、蛋、下片吐司（厚度）
const LAYERS = [3, 2.4, 2.8, 3, 2.8];
const T = LAYERS.reduce((s, v) => s + v, 0);

function draw() {
  const { cx, top, hwT, ry, bot, hwB, arc } = CUP;
  const g = defs(
    // 豆漿：上亮下暗（杯身上下的深淺）
    lgrad(
      'tr-breakfast-milk',
      [0, MILK, 0, bot],
      [
        [0, tone(CREAM, 0.95, 0.8)],
        [0.45, tone(BUTTER, 0.89, 0.85)],
        [1, tone(ZHUAN, 0.74, 0.9)],
      ],
    ),
    // 吐司面：靠頂點白，往切口微微黃
    lgrad(
      'tr-breakfast-bread',
      [0, -SW.h, 0, 0],
      [
        [0, tone(CREAM, 0.99, 0.3)],
        [1, tone(CREAM, 0.94, 0.6)],
      ],
    ),
    // 吐司邊：烤過的金褐，外緣深一階
    lgrad(
      'tr-breakfast-crust',
      [0, -SW.h, 0, 0],
      [
        [0, tone(ZHUAN, 0.7, 1.8)],
        [1, tone(ZHUAN, 0.58, 1.9)],
      ],
    ),
    // 生菜：上淺下深
    lgrad(
      'tr-breakfast-lettuce',
      [0, LAYERS[0] - 0.6, 0, LAYERS[0] + LAYERS[1] + 1],
      [
        [0, tone(XIANGSI, 0.78, 2.2)],
        [1, tone(XIANGSI, 0.5, 2.3)],
      ],
    ),
  );

  // ── 一枝茶葉：從杯子左後方長出來，葉子貼著杯壁 ──
  const lt = tone(XIANGSI, 0.72, 2.0),
    dk = tone(XIANGSI, 0.42, 2.0);
  const lf = { pow: 0.7, serr: 0.1, teeth: 6 };
  const st = along([-2, -4], [-12, -12], [-15, -26], () => 0.8);
  const sprig =
    fill(ring2(st), tone(XIANGSI, 0.42, 1.5), { w: W_FINE }) +
    leafAt(-15, -25, -96, 13, 4.6, lt, dk, { ...lf, bend: -0.8 }) +
    leafAt(-12.5, -15.5, -152, 14.5, 4.9, lt, dk, { ...lf, bend: 1 }) +
    leafAt(-7.5, -9, -58, 12, 4.4, lt, dk, { ...lf, bend: -1 });

  // ── 豆漿杯 ──
  const hwAt = (y) => hwT + ((y - top) / (bot - top)) * (hwB - hwT);
  // 透明杯壁（整個杯身）
  const shell = `M${f1(cx - hwT)} ${top}L${f1(cx + hwT)} ${top}L${f1(cx + hwB)} ${bot}A${f1(hwB)} ${arc} 0 0 1 ${f1(cx - hwB)} ${bot}Z`;
  // 豆漿：豆漿面到杯底
  const mT = hwAt(MILK) - 1,
    mB = hwB - 1;
  const milk = `M${f1(cx - mT)} ${f1(MILK)}A${f1(mT)} 2.2 0 0 0 ${f1(cx + mT)} ${f1(MILK)}L${f1(cx + mB)} ${f1(bot - 0.6)}A${f1(mB)} ${f1(arc - 0.4)} 0 0 1 ${f1(cx - mB)} ${f1(bot - 0.6)}Z`;
  // 豆漿面：一個淺一階的扁橢圓
  const surf = ellipseD(mT, 2.2, cx, MILK);
  // 左邊受光的一大塊、右邊背光的一大塊（沿杯壁，都有凸線；第十輪只有一條細亮線，讀成字母 l）
  const panel = (side, y0, y1, inset, wide) => {
    const s = side;
    const p = (y, d) => f1(cx + s * (hwAt(y) - d));
    return `M${p(y0, inset)} ${f1(y0)}L${p(y1, inset)} ${f1(y1)}Q${p(y1, (inset + wide) / 2)} ${f1(y1 + 1.2)} ${p(y1, wide)} ${f1(y1 + 0.6)}L${p(y0, wide)} ${f1(y0 + 1.6)}Z`;
  };
  const light = panel(-1, MILK + 2.2, bot - 3.6, 1.6, 7.5);
  const shade = panel(1, MILK + 1.8, bot - 1.6, 1.2, 7);
  // 杯底一圈（深一階）
  const baseY = bot - 4.4,
    bB = hwAt(baseY) - 1;
  const base = `M${f1(cx - bB)} ${f1(baseY)}A${f1(bB)} ${arc} 0 0 0 ${f1(cx + bB)} ${f1(baseY)}L${f1(cx + mB)} ${f1(bot - 0.6)}A${f1(mB)} ${f1(arc - 0.4)} 0 0 1 ${f1(cx - mB)} ${f1(bot - 0.6)}Z`;
  // 吸管：從封膜中間斜插出來
  const a = (STRAW.ang * Math.PI) / 180,
    sx = cx + STRAW.x,
    sy = top - 0.6;
  const ex = sx + STRAW.len * Math.sin(a),
    ey = sy - STRAW.len * Math.cos(a);
  const nx = (STRAW.w / 2) * Math.cos(a),
    ny = (STRAW.w / 2) * Math.sin(a);
  const straw = `M${f1(sx - nx)} ${f1(sy - ny + 0.8)}L${f1(ex - nx)} ${f1(ey - ny)}L${f1(ex + nx)} ${f1(ey + ny)}L${f1(sx + nx)} ${f1(sy + ny + 0.8)}Z`;
  const cup =
    fill(shell, tone(LANQUE, 0.85, 0.5)) +
    fill(milk, url('tr-breakfast-milk'), { w: W_FINE }) +
    fill(surf, tone(CREAM, 0.97, 0.6), { w: W_FINE }) +
    fill(light, tone(CREAM, 0.97, 0.45), { w: W_FINE }) +
    fill(shade, tone(ZHUAN, 0.72, 1.0), { w: W_FINE }) +
    fill(base, tone(ZHUAN, 0.64, 1.0), { w: W_FINE }) +
    // 杯口封邊一圈
    fill(ellipseD(hwT + 0.6, ry + 0.6, cx, top), tone(LANQUE, 0.62, 0.8)) +
    // 封膜：留白，不畫字
    fill(ellipseD(hwT - 1.9, ry - 1.1, cx, top), tone(QING, 0.95, 0.4), {
      w: W_FINE,
    }) +
    fill(straw, tone(ZHUAN, 0.68, 1.1), { w: W_FINE });

  // ── 三明治：平躺、斜邊（切口）朝前，上面是三角形的吐司面，前面是切面 ──
  const { half, h } = SW;
  const tri = `M${-half} 0L0 ${-h}L${half} 0Z`;
  // 吐司邊：沿兩條直角邊的一條帶（斜邊是切口，沒有邊）
  const c = 3.4,
    k = c * Math.SQRT2;
  const crust = `M${-half} 0L0 ${-h}L${half} 0L${f1(half - k)} 0L0 ${f1(-h + k)}L${f1(-half + k)} 0Z`;
  // 切面各層：由下往上畫，上面一層蓋住下面一層的上緣，交界只有一條凸線
  const yAt = (i) => LAYERS.slice(0, i).reduce((s, v) => s + v, 0);
  const slab = (y0, y1, ext = 0) =>
    `M${f1(-half - ext)} ${f1(y0)}H${f1(half + ext)}V${f1(y1)}H${f1(-half - ext)}Z`;
  // 吐司切面兩頭的烤色（上下兩片各兩小塊）
  const box = (x0, x1, y0, y1) =>
    `M${f1(x0)} ${f1(y0)}H${f1(x1)}V${f1(y1)}H${f1(x0)}Z`;
  const caps = (y0, y1) =>
    fill(box(-half, -half + 2.2, y0, y1), tone(ZHUAN, 0.64, 1.7), {
      w: W_FINE,
    }) +
    fill(box(half - 2.2, half, y0, y1), tone(ZHUAN, 0.64, 1.7), {
      w: W_FINE,
    });
  // 火腿：一整條，兩頭垂出吐司一點、圓角
  const hY0 = yAt(2) - 0.6,
    hY1 = yAt(3),
    he = 1.4;
  const ham = `M${f1(-half - he + 1.2)} ${f1(hY0)}H${f1(half + he - 1.2)}Q${f1(half + he)} ${f1(hY0)} ${f1(half + he)} ${f1(hY0 + 1.4)}V${f1(hY1 - 0.4)}Q${f1(half + he)} ${f1(hY1 + 0.4)} ${f1(half + he - 1.4)} ${f1(hY1 + 0.4)}H${f1(-half - he + 1.4)}Q${f1(-half - he)} ${f1(hY1 + 0.4)} ${f1(-half - he)} ${f1(hY1 - 0.4)}V${f1(hY0 + 1.4)}Q${f1(-half - he)} ${f1(hY0)} ${f1(-half - he + 1.2)} ${f1(hY0)}Z`;
  // 生菜：下緣淺淺的波浪，兩頭伸出吐司、捲成皺邊（不再切出一排小圓齒）
  const lY = yAt(2);
  const n = 12,
    L0 = -half - 3,
    span = 2 * half + 6;
  const xs = (i) => L0 + (span * i) / n;
  let wave = '';
  for (let i = n - 1; i >= 0; i--)
    wave += `Q${f1((xs(i) + xs(i + 1)) / 2)} ${f1(lY + (i % 2 ? 1.4 : -0.2))} ${f1(xs(i))} ${f1(lY + 0.5 + (i === 0 ? 0.8 : 0))}`;
  const lettuce =
    `M${f1(-half + 0.5)} ${f1(LAYERS[0] - 0.4)}H${f1(half - 0.5)}` +
    `Q${f1(half + 2)} ${f1(LAYERS[0] - 1.6)} ${f1(half + 3)} ${f1(LAYERS[0] - 0.6)}Q${f1(half + 4.4)} ${f1(lY - 0.6)} ${f1(xs(n))} ${f1(lY + 1.3)}` +
    wave +
    `Q${f1(-half - 4.4)} ${f1(lY - 0.8)} ${f1(-half - 3)} ${f1(LAYERS[0] - 0.6)}Q${f1(-half - 2)} ${f1(LAYERS[0] - 1.6)} ${f1(-half + 0.5)} ${f1(LAYERS[0] - 0.4)}Z`;
  const cut =
    fill(slab(0, T), tone(BUTTER, 0.92, 0.6)) + // 下片吐司（整塊切面墊底）
    caps(yAt(4), T) +
    fill(slab(0, yAt(4)), tone(BUTTER, 0.86, 2.9), { w: W_FINE }) + // 蛋
    fill(ham, tone(JIUCHONG, 0.72, 1.6), { w: W_FINE }) + // 火腿
    fill(lettuce, url('tr-breakfast-lettuce'), { w: W_FINE }) + // 生菜
    fill(slab(0, yAt(1)), tone(BUTTER, 0.94, 0.55), { w: W_FINE }) + // 上片吐司
    caps(0, yAt(1));
  const sandwich = G(
    `translate(${SW.x} ${SW.y}) rotate(${SW.rot})`,
    cut +
      fill(tri, url('tr-breakfast-bread')) +
      fill(crust, url('tr-breakfast-crust'), { w: W_FINE }),
  );

  return g + G(`translate(${DX} ${DY})`, sprig + cup + sandwich);
}

export default { name: '豆漿與三明治', glaze: 'butter', draw };
