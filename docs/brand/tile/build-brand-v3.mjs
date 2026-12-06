// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 識別 v3（花磚）→ /brand 識別手冊的資料與素材產線。
// 2026-12-04 哲宇 14:38：「現在顏色可以，幫我把整個cid手冊做完」；14:4x：「完整更新 https://taiwan.md/brand/ 先做一版完整跟我對過我們快速迭代」；
// 14:4x：「你可能需要有預先渲染＋存圖機制」→ three.js 只在 bake 時跑一次，/brand 讀存好的圖。
//
// 這支只產生「可重建的上游」，不跑瀏覽器：
//   docs/brand/tile/brand/tex/*.svg     渲染用貼圖（顏色、只有色塊、高度）
//   docs/brand/tile/brand/scenes.json   場景清單＋每個場景要存哪些檔（bake.mjs 讀）
//   src/data/brand/tile.json            /brand 讀的資料（色票、向量標誌、文法數字、渲染檔尺寸）
//   public/brand/tile/*.svg|json        向量下載檔
// 渲染：node docs/brand/tile/bake.mjs（只重渲輸入有變的場景）→ public/brand/tile/render/*
// 用法：node docs/brand/tile/build-brand-v3.mjs && node docs/brand/tile/bake.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './lib/tile-core.mjs';
import {
  PAL,
  PALS,
  CORNERS,
  tileTexture,
  bigWall,
  wallStats,
} from './build-r6.mjs';
import {
  DULL,
  glaze,
  mapPal,
  fillOnly,
  recolor,
  LIGHT,
  DARK,
  spec,
} from './lib/v3-palette.mjs';
import {
  CATEGORY_ORDER,
  CATEGORY_NAMES,
  CATEGORY_GLAZE,
  GLAZE_NAMES,
  categoryTile,
} from './lib/category-tiles.mjs';
import { MOTIFS } from './lib/motifs.mjs';
import { categoryBlock, familyLine, deepWall } from './lib/family-wall.mjs';
import { CRAFT } from './lib/motifs-craft.mjs';
// 旅途母題磚（12/06 旅遊手冊第二次改版）：另一組登記，場景與貼圖都接在最後，既有輸出不動
import { TRAVEL, TRAVEL_ORDER } from './lib/travel-craft.mjs';
import { travelTile } from './lib/travel-tiles.mjs';
// 旅遊手冊封面的花磚牆（12/06）：格位與貼圖在 travel-wall.mjs（模組頂層不畫牆，流水號不會位移）
import { TRAVEL_WALLS, travelWallSvg } from './travel-wall.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const TEX = path.join(HERE, 'brand/tex');
const PUB = path.join(ROOT, 'public/brand/tile');
const { toOklch, contrast, tokens, coast, CREAM } = K;
const LT = tokens.modes.light.tokens;
const DT = tokens.modes.dark.tokens;

// ── 釉組 ───────────────────────────────────────
const glazed = (k) => mapPal(PAL[k], glaze);
// 同模換釉：同一個模子（玫瑰角花、冰裂島、有葉），八種釉
const MOLD = [
  ['標誌・淺', LIGHT],
  ['標誌・深', DARK],
  ...[
    ['藍鵲', 'lanque'],
    ['紅磚', 'zhuan'],
    ['九重葛', 'jiu'],
    ['相思', 'xiangsi'],
    ['奶油黃', 'butter'],
    ['苦楝', 'kulian'],
  ].map(([n, k]) => [n, glazed(k)]),
];
// 可變主視覺：種子 → 一片（規則照 build-r6.mjs 的 variant，換成上過釉的顏色）
const FILLS = ['兩色', '鱗', '脈', '裂'];
function mulberry(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function variant(seed) {
  const r = mulberry(seed * 7919);
  const pal = PALS[Math.floor(r() * PALS.length)].key;
  const corner = Object.keys(CORNERS)[Math.floor(r() * 4)];
  const x = r(),
    fill = x < 0.4 ? '兩色' : FILLS[1 + Math.floor((x - 0.4) / 0.2)];
  const leaves = corner !== 'leafx' && r() < 0.6;
  return { seed, pal, corner, fill, leaves };
}
const SEEDS = [3, 8, 11, 14, 19, 23, 27, 31, 36, 42, 47, 53];
const GRAMMAR = SEEDS.map(variant);

// ── 貼圖 ───────────────────────────────────────
// 多片拼成一張貼圖：每片是獨立的一個模子（角花不跨片），磚縫由渲染時的 gap 切
const comp = (tiles, cols) => {
  const rows = Math.ceil(tiles.length / cols);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cols * 1024}" height="${rows * 1024}" viewBox="0 0 ${cols * 100} ${rows * 100}">${tiles
    .map((s, i) =>
      s
        .replace(/ width="\d+" height="\d+"/, ' width="100" height="100"')
        .replace(
          '<svg ',
          `<svg x="${(i % cols) * 100}" y="${Math.floor(i / cols) * 100}" `,
        ),
    )
    .join('')}</svg>`;
};
const CLOSE = { i0: 2, j0: 0, w: 9, h: 5 }; // 跟 r6/render.html 的近看同一塊
// 手冊第一章的 4×4（12/04 21:3x 哲宇：「這邊可以先放一片漂亮的4x4萬花磚」）：從同一面 20×8 牆截一塊，八種釉色都在、含一片島磚
const PANEL = { i0: 13, j0: 1, w: 4, h: 4 };
// PANEL 正中那一朵角花（牆上第 15 欄、第 3 列的交會）
const JUNCTION = { i0: 14, j0: 2, w: 2, h: 2 };
// JUNCTION 右上那片奶白磚（藍色四瓣花）
const FLAW = { i0: 15, j0: 2, w: 1, h: 1 };
// 牆的左半，跟 PANEL 不重疊
const FIELD = { i0: 1, j0: 2, w: 8, h: 6 };
// 手冊〈花磚怎麼燒出來〉：PANEL 左上的 2×2（酒紅磚、兩片奶白磚、島），六個步驟都拍這一塊
const STEPS = { i0: 13, j0: 1, w: 2, h: 2 };
const T = {};
T['mark-light-color'] = tileTexture(spec(LIGHT), 'color');
T['mark-dark-color'] = tileTexture(spec(DARK), 'color');
T['mark-height'] = tileTexture(spec(LIGHT), 'height');
T['wall-color'] = recolor(bigWall({ mode: 'color', ppt: 320 }), glaze);
T['wall-height'] = bigWall({ mode: 'height', ppt: 320 });
T['close-color'] = recolor(
  bigWall({ ...CLOSE, mode: 'color', ppt: 640 }),
  glaze,
);
T['close-height'] = bigWall({ ...CLOSE, mode: 'height', ppt: 640 });
const moldTiles = MOLD.map(([, p]) => tileTexture(spec(p), 'color'));
T['mold-color'] = comp(moldTiles, 4);
T['mold-fill'] = comp(moldTiles.map(fillOnly), 4);
T['mold-height'] = comp(
  MOLD.map(([, p]) => tileTexture(spec(p), 'height')),
  4,
);
const gramSpec = (v) => ({ ...v, pal: glazed(v.pal) });
const gramTiles = GRAMMAR.map((v) => tileTexture(gramSpec(v), 'color'));
T['grammar-color'] = comp(gramTiles, 6);
T['grammar-fill'] = comp(gramTiles.map(fillOnly), 6);
T['grammar-height'] = comp(
  GRAMMAR.map((v) => tileTexture(gramSpec(v), 'height')),
  6,
);
for (const k of ['mark-light', 'mark-dark', 'wall', 'close'])
  T[k + '-fill'] = fillOnly(T[k + '-color']);
fs.mkdirSync(TEX, { recursive: true });
for (const [k, v] of Object.entries(T))
  fs.writeFileSync(path.join(TEX, k + '.svg'), v);

// ── 場景（r6/glaze.js 的格式）＋每個場景存哪些檔 ─────────
const MAT = { gv: 2, flaws: true }; // 精緻版＋正常燒製的瑕疵（縮釉關著）
const OBL = { fov: 27, pos: [42, 215, 202], look: [-2, -6, 2] }; // 接得到左上柔光箱倒影的斜看
const ONE = {
  cols: 1,
  rows: 1,
  ppt: 3072,
  seg: 768,
  gap: 0,
  grout: false,
  shadow: 110,
  map: 4096,
  height: 'mark-height',
  ...MAT,
};
const sizes = (name) =>
  [1024, 512, 256, 192, 180, 128, 64, 32].map((w) => ({
    file: `${name}-${w}.png`,
    fmt: 'png',
    w,
  }));
const SCENES = [
  // 標誌母片：正交、正上方、剛好框住磚面，透明底
  {
    key: 'mark-light',
    tex: 'mark-light',
    line: LIGHT.line,
    ...ONE,
    w: 2048,
    h: 2048,
    icon: true,
    cams: [],
    out: [
      { file: 'mark-light.webp', fmt: 'webp', q: 0.92, w: 1024 },
      ...sizes('mark-light'),
    ],
  },
  {
    key: 'mark-dark',
    tex: 'mark-dark',
    line: DARK.line,
    ...ONE,
    w: 2048,
    h: 2048,
    icon: true,
    cams: [],
    out: [
      { file: 'mark-dark.webp', fmt: 'webp', q: 0.92, w: 1024 },
      ...sizes('mark-dark'),
    ],
  },
  // 斜看（看得到釉的反光與厚度）
  {
    key: 'hero-light',
    tex: 'mark-light',
    line: LIGHT.line,
    ...ONE,
    w: 1600,
    h: 1600,
    cams: [{ ...OBL, vp: [0, 0, 1600, 1600] }],
    out: [{ file: 'hero-light.webp', fmt: 'webp', q: 0.9 }],
  },
  {
    key: 'hero-dark',
    tex: 'mark-dark',
    line: DARK.line,
    ...ONE,
    w: 1600,
    h: 1600,
    cams: [{ ...OBL, vp: [0, 0, 1600, 1600] }],
    out: [{ file: 'hero-dark.webp', fmt: 'webp', q: 0.9 }],
  },
  // 近拍：左下角的玫瑰和葉
  {
    key: 'macro',
    tex: 'mark-light',
    line: LIGHT.line,
    ...ONE,
    w: 1600,
    h: 1200,
    cams: [
      {
        fov: 26,
        pos: [-4, 64, 84],
        look: [-33, 0, 33],
        vp: [0, 0, 1600, 1200],
      },
    ],
    out: [{ file: 'macro.webp', fmt: 'webp', q: 0.9 }],
  },
  // 20×8 花磚牆：整面（正上方）
  {
    key: 'wall',
    cols: 20,
    rows: 8,
    ppt: 320,
    seg: 12,
    disp: false,
    gap: 1.6,
    grout: true,
    shadow: 1150,
    map: 4096,
    w: 4800,
    h: 1920,
    tex: 'wall',
    whole: true,
    height: 'wall-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 10,
        pos: [0, 4920, 0],
        up: [0, 0, -1],
        look: [0, 0, 0],
        near: 4000,
        far: 6000,
        vp: [0, 0, 4800, 1920],
      },
    ],
    out: [
      { file: 'wall-4800.webp', fmt: 'webp', q: 0.9 },
      { file: 'wall-2400.webp', fmt: 'webp', q: 0.88, w: 2400 },
    ],
  },
  // 牆的近看（斜）
  {
    key: 'wall-close',
    cols: CLOSE.w,
    rows: CLOSE.h,
    ppt: 640,
    seg: 256,
    gap: 1.6,
    grout: true,
    shadow: 350,
    map: 4096,
    w: 2400,
    h: 1200,
    tex: 'close',
    whole: true,
    height: 'close-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 30,
        pos: [-105, 225, 320],
        look: [50, -10, 45],
        vp: [0, 0, 2400, 1200],
      },
    ],
    out: [{ file: 'wall-close.webp', fmt: 'webp', q: 0.88 }],
  },
  // 同模換釉：4×2
  {
    key: 'mold',
    cols: 4,
    rows: 2,
    ppt: 1024,
    seg: 256,
    gap: 3,
    grout: true,
    shadow: 300,
    map: 4096,
    w: 2400,
    h: 1200,
    tex: 'mold',
    whole: true,
    height: 'mold-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 20,
        pos: [0, 700, 0],
        up: [0, 0, -1],
        look: [0, 0, 0],
        near: 450,
        far: 950,
        vp: [0, 0, 2400, 1200],
      },
    ],
    out: [{ file: 'mold.webp', fmt: 'webp', q: 0.9 }],
  },
  // 可變主視覺：12 個種子，6×2
  {
    key: 'grammar',
    cols: 6,
    rows: 2,
    ppt: 768,
    seg: 192,
    gap: 3,
    grout: true,
    shadow: 400,
    map: 4096,
    w: 2700,
    h: 900,
    tex: 'grammar',
    whole: true,
    height: 'grammar-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 18,
        pos: [0, 740, 0],
        up: [0, 0, -1],
        look: [0, 0, 0],
        near: 500,
        far: 1000,
        vp: [0, 0, 2700, 900],
      },
    ],
    out: [{ file: 'grammar.webp', fmt: 'webp', q: 0.9 }],
  },
  // 手冊第一章：4×4，正上方正交，剛好框住十六片
  {
    key: 'panel',
    cols: PANEL.w,
    rows: PANEL.h,
    ppt: 640,
    seg: 256,
    gap: 1.6,
    grout: true,
    shadow: 300,
    map: 4096,
    w: 1600,
    h: 1600,
    tex: 'panel',
    whole: true,
    height: 'panel-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        ortho: [PANEL.w * 50, PANEL.h * 50],
        pos: [0, 600, 0],
        up: [0, 0, -1],
        look: [0, 0, 0],
        near: 100,
        far: 1200,
        vp: [0, 0, 1600, 1600],
      },
    ],
    out: [
      { file: 'panel-1600.webp', fmt: 'webp', q: 0.9 },
      { file: 'panel-800.webp', fmt: 'webp', q: 0.88, w: 800 },
    ],
  },
  // 手冊第一章的配圖（12/04 21:37 哲宇：「這裡都沒有圖，幫我穿插適合可以用的」）
  // 同一塊 4×4 斜看：釉的反光、凸線的厚度
  {
    key: 'panel-oblique',
    cols: PANEL.w,
    rows: PANEL.h,
    ppt: 640,
    seg: 256,
    gap: 1.6,
    grout: true,
    shadow: 300,
    map: 4096,
    w: 2400,
    h: 1500,
    tex: 'panel',
    whole: true,
    height: 'panel-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 24,
        pos: [-150, 230, 330],
        look: [20, -10, 20],
        vp: [0, 0, 2400, 1500],
      },
    ],
    out: [{ file: 'panel-oblique.webp', fmt: 'webp', q: 0.88, w: 1600 }],
  },
  // 四片磚交會的那一朵：從牆上截 2×2，正交只取交會處
  {
    key: 'junction',
    cols: JUNCTION.w,
    rows: JUNCTION.h,
    ppt: 1024,
    seg: 256,
    gap: 1.6,
    grout: true,
    shadow: 200,
    map: 4096,
    w: 1400,
    h: 1400,
    tex: 'junction',
    whole: true,
    height: 'junction-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        ortho: [68, 68],
        pos: [0, 600, 0],
        up: [0, 0, -1],
        look: [0, 0, 0],
        near: 100,
        far: 1200,
        vp: [0, 0, 1400, 1400],
      },
    ],
    out: [{ file: 'junction.webp', fmt: 'webp', q: 0.9 }],
  },
  // 釉面的瑕疵特寫（12/04 21:4x 哲宇：「釉面上的瑕疵 -> 這個可以有特寫」）：交會處右上那片奶白磚，開片、鐵點、積釉
  {
    key: 'flaw',
    cols: 1,
    rows: 1,
    ppt: 3072,
    seg: 768,
    gap: 0,
    grout: false,
    shadow: 110,
    map: 4096,
    w: 1600,
    h: 1200,
    tex: 'flaw',
    whole: true,
    height: 'flaw-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 15,
        pos: [11, 40, 64],
        look: [-19, 0, 15],
        vp: [0, 0, 1600, 1200],
      },
    ],
    out: [{ file: 'flaw.webp', fmt: 'webp', q: 0.9 }],
  },
  // 《島嶼釉記》牆上的 8 × 6，跟 panel-oblique 同方向、拉遠一倍
  // （12/04 21:49 哲宇看整面牆低角度那張：「顏色怪怪的」→ 整面牆的貼圖每片只有 320 px、低角度又把柔光箱整片反白；改截一塊、每片 640 px，跟 panel 一樣；512 時深色釉上會冒白色細點）
  {
    key: 'field',
    cols: FIELD.w,
    rows: FIELD.h,
    ppt: 640,
    seg: 128,
    gap: 1.6,
    grout: true,
    shadow: 500,
    map: 4096,
    w: 3600,
    h: 2250,
    tex: 'field',
    whole: true,
    height: 'field-height',
    line: glaze(CREAM),
    ...MAT,
    cams: [
      {
        fov: 24,
        pos: [-300, 470, 660],
        look: [40, -10, 40],
        near: 300, // 預設 near 1 在距離上千時深度精度不夠，釉層與坯體打架成白點
        far: 2000,
        vp: [0, 0, 3600, 2250],
      },
    ],
    out: [{ file: 'field.webp', fmt: 'webp', q: 0.88, w: 1600 }],
  },
];
// 手冊第一章〈花磚怎麼燒出來〉（12/04 21:4x 哲宇：「花磚手冊裡面提到演算法的時候可以加一個section說明花磚怎麼燒出來跟拆分階段的圖說明～」）
// 同一塊 2×2 的六個步驟，每一步都是產線上真的有的中間產物：
//   1 線稿＝高度圖貼圖、2 原色＝上釉前的顏色貼圖、3 降彩＝DULL 之後的顏色貼圖（前三步是平面，flat：瀏覽器直接把貼圖畫成圖）
//   4 凸線＝three.js 只吃顏色與高度（不開 gv）、5 上釉＝gv 2 不加瑕疵、6 燒成＝gv 2＋瑕疵（跟其他渲染同一套 MAT）
const STEP_FLAT = (key, flat, file) => ({
  key,
  flat,
  w: 1200,
  h: 1200,
  out: [{ file, fmt: 'webp', q: 0.9, w: 800 }],
});
const STEP_3D = (key, file, mat) => ({
  key,
  cols: STEPS.w,
  rows: STEPS.h,
  ppt: 1024,
  seg: 256,
  gap: 1.6,
  grout: true,
  shadow: 200,
  map: 4096,
  w: 1200,
  h: 1200,
  tex: 'steps',
  whole: true,
  height: 'steps-height',
  line: glaze(CREAM),
  ...mat,
  cams: [
    {
      ortho: [100, 100],
      pos: [0, 600, 0],
      up: [0, 0, -1],
      look: [0, 0, 0],
      near: 100,
      far: 1200,
      vp: [0, 0, 1200, 1200],
    },
  ],
  out: [{ file, fmt: 'webp', q: 0.9, w: 800 }],
});
SCENES.push(
  STEP_FLAT('steps-line', 'steps-height', 'steps-1-line.webp'),
  STEP_FLAT('steps-color', 'steps-raw-color', 'steps-2-color.webp'),
  STEP_FLAT('steps-dull', 'steps-color', 'steps-3-dull.webp'),
  STEP_3D('steps-relief', 'steps-4-relief.webp', {}),
  STEP_3D('steps-glaze', 'steps-5-glaze.webp', { gv: 2, flaws: false }),
  STEP_3D('steps-fired', 'steps-6-fired.webp', MAT),
);
// 主題磚（12/04 15:57 哲宇：「先把首頁的十三大主題，每個主題各燒一塊方形的花磚給他們」）
// 一片一個場景，正上方正交、透明底，跟標誌母片同一套設定；seed 讓每片的斑駁落在不同位置（r6/glaze.js 的 T0）。
// 首頁卡片顯示約 96 px，只存 256 與 512 兩個尺寸。
CATEGORY_ORDER.forEach((s, k) =>
  SCENES.push({
    key: `cat-${s}`,
    tex: `cat-${s}`,
    line: glaze(CREAM),
    ...ONE,
    height: `cat-${s}-height`,
    seed: 101 + k * 7,
    w: 1024,
    h: 1024,
    icon: true,
    cams: [],
    out: [
      { file: `cat-${s}.webp`, fmt: 'webp', q: 0.92, w: 512 },
      { file: `cat-${s}-256.webp`, fmt: 'webp', q: 0.92, w: 256 },
    ],
  }),
);
// 同色系的變體牆（12/04 18:44 哲宇：「我是說用類別的做變體，整片都是那個類別的顏色～」；
// 18:5x：「首頁的綠色背景我也想要做一塊整個幾乎都是綠色的花磚牆變體」）。lib/family-wall.mjs。
// 燒的是「可以一直往外接」的一塊：外圈多燒一片，正交相機只取中間，網頁上用 background-repeat 鋪。
// 主題頁 header 用 hub-<slug>（8×4，每片 200 px）。首頁的綠牆（home-green）20:03 他說「首頁不要綠色牆」，不燒。
const BLOCK_PX = 200;
const block = (key, cols, rows, lineKey, seed, out) => ({
  key,
  tex: key,
  height: `${key}-height`,
  cols: cols + 2,
  rows: rows + 2,
  ppt: 400,
  seg: 12,
  disp: false,
  gap: 1.6,
  grout: true,
  shadow: (Math.max(cols, rows) + 2) * 60,
  map: 4096,
  w: cols * BLOCK_PX,
  h: rows * BLOCK_PX,
  whole: true,
  seed,
  line: glaze(familyLine(lineKey)),
  ...MAT,
  cams: [
    {
      ortho: [cols * 50, rows * 50],
      pos: [0, 600, 0],
      up: [0, 0, -1],
      look: [0, 0, 0],
      near: 100,
      far: 1200,
      vp: [0, 0, cols * BLOCK_PX, rows * BLOCK_PX],
    },
  ],
  out,
});
CATEGORY_ORDER.forEach((s, k) =>
  SCENES.push(
    block(`hub-${s}`, 8, 4, CATEGORY_GLAZE[s], 301 + k * 7, [
      { file: `hub-${s}.webp`, fmt: 'webp', q: 0.84 },
    ]),
  ),
);
// 首頁主視覺的深色漸層牆（12/05 試作，哲宇挑之前不上站）。lib/family-wall.mjs 的 deepWall。
// 跟 wall 同一個相機、同一組燈與釉（MAT），畫布直接是 wall 的 1.5 倍（7200×2880，每片約 334 px）；lodP 釘 320，釉粒跟大牆一樣。
// 素坯與磚縫換深色（r6/glaze.js 的 bodyColor、groutColor），不給 line：凸線的顏色跟著每一排的貼圖走。
const DEEP_SCENE = (key, q = 0.9) => ({
  key,
  cols: 20,
  rows: 8,
  ppt: 480,
  lodP: 320,
  seg: 12,
  disp: false,
  gap: 1.6,
  grout: true,
  groutColor: '#0a1511',
  bodyColor: '#13251f',
  shadow: 1150,
  map: 4096,
  w: 7200,
  h: 2880,
  tex: key,
  whole: true,
  height: `${key}-height`,
  ...MAT,
  cams: [
    {
      fov: 10,
      pos: [0, 4920, 0],
      up: [0, 0, -1],
      look: [0, 0, 0],
      near: 4000,
      far: 6000,
      vp: [0, 0, 7200, 2880],
    },
  ],
  out: [{ file: `${key}.webp`, fmt: 'webp', q }],
});
// 第一次燒照首頁漸層原色上釉（#0e2018 → #1a3c34），量出來每排中位數暗了 0.01–0.03（OKLab L）、偏綠一點、彩度多一成
// （燈與釉把顏色往下推）。照「燒出來 ≈ 0.8 × 上釉 + 0.034」反推，上釉改成下面兩個，燒出來才落在首頁漸層上。
const DEEP_GLAZE = { top: '#13251f', bottom: '#25443d' };
// 12/05 試過把花紋收淡（lift 0.055、0.03）與「字底下素面磚」兩種，13:2x 哲宇看第一版說「字會跟後面打架」、
// 素面那版說「再想別的」；13:38 選了「沉進夜色」（一排一排淡進首頁漸層，hero-wall.mjs 做成品圖）：牆本身照第一版
const DEEP_TAKES = {
  'hero-deep': { ...DEEP_GLAZE },
};
for (const k of Object.keys(DEEP_TAKES)) SCENES.push(DEEP_SCENE(k));
// 旅途母題磚（12/06 哲宇：「旅遊手冊header要用花磚來做…其他地方也要用識別手冊來延伸花磚系列的識別」）。
// 設定照主題磚（cat-*）：一片一個場景、正上方正交；輸出 512／256，HI 再出 @2x 1024。
// 接在場景表最後：既有場景的設定不變，bake.mjs 算出來的雜湊就不變，不會重燒。
TRAVEL_ORDER.forEach((s, k) =>
  SCENES.push({
    key: `travel-${s}`,
    tex: `travel-${s}`,
    line: glaze(CREAM),
    ...ONE,
    height: `travel-${s}-height`,
    seed: 503 + k * 7,
    w: 1024,
    h: 1024,
    icon: true,
    cams: [],
    out: [
      { file: `travel-${s}.webp`, fmt: 'webp', q: 0.92, w: 512 },
      { file: `travel-${s}-256.webp`, fmt: 'webp', q: 0.92, w: 256 },
    ],
  }),
);
// 旅遊手冊封面的花磚牆（12/06 哲宇：「旅遊手冊header要用花磚來做 就像我剛給你的書的封面的感覺要引人入勝～」）。
// 設定照同色系的牆（block）：外圈多燒一片、正上方正交只取中間，牆邊的磚縫與陰影跟牆裡面一樣；凸線釉白（同大牆）。
// 每片在畫布上 200 px（貼圖 400 px／片）。桌機 12×4 出 1200 寬（≤250 KB）與 @2x 2400 寬；手機 6×3 出 960 寬（≤120 KB）。
// 接在旅途單片之後：既有場景與旅途單片的設定不變，雜湊不變。檔名是介面契約第 2 節定的（TravelCover.astro 讀）。
const TRAVEL_WALL_PX = 200;
const travelWallScene = (key, def, seed, out) => ({
  key,
  tex: key,
  height: `${key}-height`,
  cols: def.cols + 2,
  rows: def.rows + 2,
  ppt: 400,
  seg: 12,
  disp: false,
  gap: 1.6,
  grout: true,
  shadow: (Math.max(def.cols, def.rows) + 2) * 60,
  map: 4096,
  w: def.cols * TRAVEL_WALL_PX,
  h: def.rows * TRAVEL_WALL_PX,
  whole: true,
  seed,
  line: glaze(CREAM),
  ...MAT,
  cams: [
    {
      ortho: [def.cols * 50, def.rows * 50],
      pos: [0, 600, 0],
      up: [0, 0, -1],
      look: [0, 0, 0],
      near: 100,
      far: 1200,
      vp: [0, 0, def.cols * TRAVEL_WALL_PX, def.rows * TRAVEL_WALL_PX],
    },
  ],
  out,
});
SCENES.push(
  travelWallScene('travel-wall', TRAVEL_WALLS['travel-wall'], 601, [
    { file: 'travel-wall.webp', fmt: 'webp', q: 0.9, w: 1200 },
    { file: 'travel-wall@2x.webp', fmt: 'webp', q: 0.88 },
  ]),
  travelWallScene('travel-wall-m', TRAVEL_WALLS['travel-wall-m'], 607, [
    { file: 'travel-wall-m.webp', fmt: 'webp', q: 0.88, w: 960 },
  ]),
);
// ── 手冊用圖出 2x（12/04 22:4x 哲宇：「識別手冊裡面的圖有沒有辦法再升級2x解析度啊....我螢幕上看有一點糊」）──
// 量法：檔案像素 ÷ 手冊上的顯示寬（CSS px）要 ≥ 2，Retina 才不糊（docs/brand/tile/check-res.mjs）。
// f：畫布放大幾倍（vp 跟著放大）。原本的檔名照舊、寬度不變，只是改從大畫布縮下來；另出一張 @2x，/brand 用 srcset 挑。
// ppt：貼圖每片幾像素，要跟得上畫布上每片的像素，不然貼圖被拉大、凸線邊緣變糊。
// 加大 ppt 時 lodP 釘住原本的 ppt：釉粒、開片、鐵點、氣孔的淡出照舊，外觀跟哲宇看過的一樣（r6/glaze.js lodOf）。
// seg：網格每片幾格，近拍放大後一格超過約 4 px 就加。
const HI = {
  panel: { f: 2, ppt: 1024 },
  'panel-oblique': { f: 1.5, ppt: 1024 },
  junction: { f: 2, ppt: 2048, seg: 512 },
  flaw: { f: 2, ppt: 6144, seg: 1536 },
  macro: { f: 2, ppt: 6144, seg: 1536 },
  'hero-light': { f: 2 },
  'hero-dark': { f: 2 },
  'wall-close': { f: 1.5, ppt: 960 },
  field: { f: 1 },
  'steps-line': { f: 4 / 3 },
  'steps-color': { f: 4 / 3 },
  'steps-dull': { f: 4 / 3 },
  'steps-relief': { f: 4 / 3 },
  'steps-glaze': { f: 4 / 3 },
  'steps-fired': { f: 4 / 3 },
  // 首頁用圖（12/05 哲宇：「首頁有用到花磚的地方看起來解析度不夠」；同日定「不要單獨渲染好了，我喜歡磚縫的細節」，
  // 所以牆照舊整面燒、只是燒大）。展廳封面在 1920 寬 Retina 只有 1.15 倍、2560 寬 0.87 倍。
  // 牆：畫布 1.5 倍（7200×2880，每片約 334 px），wall-4800 改從大畫布縮下來；cover-crop 從 wall-4800 裁出 wall-cover@2x。
  // 不另出 @2x（wall-4800 本身就是 wall-2400 的兩倍）。
  wall: { f: 1.5, ppt: 480, no2x: true },
  // 主題磚：畫布 2048，512／256 照舊從大畫布縮下來，另出 1024 的 @2x 給首頁 srcset（256 不出 @2x，512 就是它的兩倍）。
  ...Object.fromEntries(CATEGORY_ORDER.map((s) => [`cat-${s}`, { f: 2 }])),
  // 旅途母題磚：同主題磚
  ...Object.fromEntries(TRAVEL_ORDER.map((s) => [`travel-${s}`, { f: 2 }])),
};
const at2x = (file) => file.replace(/(\.\w+)$/, '@2x$1');
for (const [i, sc] of SCENES.entries()) {
  const o = HI[sc.key];
  if (!o) continue;
  const { f, ppt = sc.ppt, seg = sc.seg } = o;
  const w0 = sc.w;
  const W = Math.round(sc.w * f),
    H = Math.round(sc.h * f);
  SCENES[i] = {
    ...sc,
    w: W,
    h: H,
    ...(sc.flat ? {} : { ppt, seg }),
    ...(ppt !== sc.ppt ? { lodP: sc.ppt } : {}),
    ...(sc.cams
      ? {
          cams: sc.cams.map((c) => ({
            ...c,
            vp: c.vp.map((v) => Math.round(v * f)),
          })),
        }
      : {}),
    // panel-800 之類本來就是給手機的小檔，不另出 @2x（大檔已經是它的 2x）
    out: sc.out.flatMap((x) => {
      const w1 = x.w || w0;
      const one = { ...x, w: w1 };
      return o.no2x || /-800\.|-256\./.test(x.file)
        ? [one]
        : [one, { ...x, file: at2x(x.file), w: Math.min(w1 * 2, W) }];
    }),
  };
}
fs.writeFileSync(
  path.join(HERE, 'brand/scenes.json'),
  JSON.stringify(SCENES, null, 2),
);
// bake 頁：只渲 ?only= 指定的場景
fs.writeFileSync(
  path.join(HERE, 'brand/bake.html'),
  `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Taiwan.md 識別 v3：預先渲染</title>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
<style>body{margin:0;background:#888}canvas{display:block;max-width:100%;height:auto;margin:0 0 8px}</style></head><body>
<script type="module">
import { renderScenes } from '../r6/glaze.js';
const all = await (await fetch('scenes.json')).json();
const only = new URLSearchParams(location.search).get('only');
const list = only ? all.filter((s) => only.split(',').includes(s.key)) : all;
for (const s of list) { const c = document.createElement('canvas'); c.id = 'c-' + s.key; c.width = s.w; c.height = s.h; document.body.append(c); }
renderScenes(list, 'tex/');
</script></body></html>
`,
);

// ── 向量標誌（平塗）與下載檔 ─────────────────────
const sized = (svg, px) =>
  svg.replace(/ width="\d+" height="\d+"/, ` width="${px}" height="${px}"`);
const INK = LT['ink-1'],
  PAPER = '#ffffff';
const MONO = mapPal(LIGHT, (c) => (c === LIGHT.ground ? INK : PAPER));
MONO.line = INK;
// 小尺寸凍結版：只有底和島；32 有描邊，16 沒有
const flatIcon = (p, px) => {
  const k = px >= 28 ? 1.2 : 1.26,
    sw = px >= 28 ? 3.6 : 0;
  return `<svg viewBox="0 0 100 100" width="${px}" height="${px}" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" rx="4" fill="${p.ground}"/><g transform="translate(50 50) scale(${k}) translate(-50 -50)"><path d="${coast}" fill="${p.island[0]}" ${sw ? `stroke="${p.line === p.island[0] ? p.petal : p.line}" stroke-width="${sw}"` : ''} stroke-linejoin="round"/></g></svg>`;
};
const VEC = {
  'taiwanmd-tile-light.svg': sized(tileTexture(spec(LIGHT), 'color'), 512),
  'taiwanmd-tile-dark.svg': sized(tileTexture(spec(DARK), 'color'), 512),
  'taiwanmd-tile-mono.svg': sized(tileTexture(spec(MONO), 'color'), 512),
  'taiwanmd-tile-32.svg': flatIcon(LIGHT, 32),
  'taiwanmd-tile-32-dark.svg': flatIcon(DARK, 32),
  'taiwanmd-tile-16.svg': flatIcon(LIGHT, 16),
  'taiwanmd-tile-16-dark.svg': flatIcon(DARK, 16),
};
fs.mkdirSync(path.join(PUB, 'render'), { recursive: true });
for (const [k, v] of Object.entries(VEC))
  fs.writeFileSync(path.join(PUB, k), v);

// ── 色票（兩個預設）＋對比 ───────────────────────
const ROLES = [
  ['ground', '釉底', '磚的底色，標誌最大的一塊'],
  ['island', '島身', '島的冰裂格（兩格）', 0],
  ['island2', '島的第二色', '島的冰裂格（一格）', 1],
  ['petal', '花瓣', '四角的玫瑰、島的第三色'],
  ['petal2', '花心外圈', '玫瑰的花心外圈'],
  ['core', '花心', '玫瑰的花心'],
  ['leaf', '葉', '角落的葉'],
  ['line', '凸線', '所有凸起的線'],
];
const colorOf = (p, [k, , , ix]) =>
  k === 'island' || k === 'island2' ? p.island[ix] : p[k];
const okStr = (c) => {
  const [L, C, h] = toOklch(c);
  return `${L.toFixed(3)} ${C.toFixed(3)} ${(((h * 180) / Math.PI + 360) % 360).toFixed(0)}`;
};
const roleTable = (p) =>
  ROLES.map((r) => ({
    key: 'tile-' + r[0],
    name: r[1],
    use: r[2],
    hex: colorOf(p, r),
    oklch: okStr(colorOf(p, r)),
  }));
const SURF = {
  light: tokens.modes.light.surface || '#ffffff',
  dark: tokens.modes.dark.surface,
};
const TOK = {
  name: 'Taiwan.md 識別 v3 花磚釉色',
  version: '3.0',
  dull: DULL,
  modes: {
    light: {
      surface: SURF.light,
      tokens: Object.fromEntries(roleTable(LIGHT).map((r) => [r.key, r.hex])),
    },
    dark: {
      surface: SURF.dark,
      tokens: Object.fromEntries(roleTable(DARK).map((r) => [r.key, r.hex])),
    },
  },
  // 非文字圖形對底 3:1（WCAG 1.4.11）：標誌的底對頁面底
  text_pairs: [['tile-ground', 'surface', 'large']],
};
fs.writeFileSync(
  path.join(PUB, 'taiwanmd-tile-tokens.json'),
  JSON.stringify(TOK, null, 2) + '\n',
);

// ── /brand 讀的資料 ─────────────────────────────
const dims = (sc, o) => {
  const w = o.w || sc.w;
  return { w, h: Math.round((sc.h * w) / sc.w) };
};
const renders = {};
for (const sc of SCENES)
  for (const o of sc.out)
    renders[o.file.replace(/\.\w+$/, '')] = {
      src: `/brand/tile/render/${o.file}`,
      ...dims(sc, o),
    };
const WS = wallStats();
const data = {
  version: '3.0',
  date: '2026-12-04',
  dull: DULL,
  presets: {
    light: {
      name: '淺色預設',
      bg: SURF.light,
      roles: roleTable(LIGHT),
      groundContrast: +contrast(LIGHT.ground, SURF.light).toFixed(2),
    },
    dark: {
      name: '深色預設',
      bg: SURF.dark,
      roles: roleTable(DARK),
      groundContrast: +contrast(DARK.ground, SURF.dark).toFixed(2),
    },
  },
  vector: {
    light: sized(tileTexture(spec(LIGHT), 'color'), 240),
    dark: sized(tileTexture(spec(DARK), 'color'), 240),
    mono: sized(tileTexture(spec(MONO), 'color'), 240),
    flat32: flatIcon(LIGHT, 32),
    flat32dark: flatIcon(DARK, 32),
    flat16: flatIcon(LIGHT, 16),
    flat16dark: flatIcon(DARK, 16),
  },
  grammar: {
    glazes: PALS.length,
    corners: Object.keys(CORNERS).length,
    fills: FILLS.length,
    leaves: 2,
    combos: PALS.length * Object.keys(CORNERS).length * FILLS.length * 2,
    cornerNames: Object.values(CORNERS).map((c) => c.name),
    fillNames: FILLS,
    seeds: GRAMMAR.map((v) => ({
      seed: v.seed,
      glaze: PAL[v.pal].name || v.pal,
      corner: CORNERS[v.corner].name,
      fill: v.fill,
      leaves: v.leaves,
    })),
  },
  mold: MOLD.map(([n]) => n),
  // 主題磚（/brand「主題磚」一節）：round 2＝照實物花磚的畫法重畫過（DRAWING.md），1＝第一輪
  categories: CATEGORY_ORDER.map((s) => ({
    slug: s,
    name: CATEGORY_NAMES[s],
    motif: MOTIFS[s].name,
    glaze: GLAZE_NAMES[CATEGORY_GLAZE[s]],
    round: CRAFT[s] ? 2 : 1,
  })),
  wall: { cols: 20, rows: 8, tiles: WS.tiles ?? 160, kinds: WS.kinds ?? null },
  // 組合比例（以標準字大寫高 X 為單位）：磚是正方形，比 v2 細長的行島矮，所以標誌高從 1.9 X 收到 1.7 X
  lockup: { markToCap: 1.7, gapToCap: 0.45, clearToCap: 0.5, minCapPx: 10 },
  renders,
  downloads: Object.keys(VEC).concat(['taiwanmd-tile-tokens.json']),
};
fs.writeFileSync(
  path.join(ROOT, 'src/data/brand/tile.json'),
  JSON.stringify(data, null, 2) + '\n',
);
console.log(
  `ok tex ${Object.keys(T).length} · scenes ${SCENES.length} · vec ${Object.keys(VEC).length} · DULL ${DULL}`,
  'wall',
  JSON.stringify(WS).slice(0, 160),
);
// 主題磚的貼圖放在最後才產生：wallSvg 每呼叫一次流水號加一，放前面會讓既有貼圖與向量下載檔的 class 名稱全部位移
for (const s of CATEGORY_ORDER) {
  const color = recolor(categoryTile(s, 'color'), glaze);
  fs.writeFileSync(path.join(TEX, `cat-${s}-color.svg`), color);
  fs.writeFileSync(path.join(TEX, `cat-${s}-fill.svg`), fillOnly(color));
  fs.writeFileSync(
    path.join(TEX, `cat-${s}-height.svg`),
    categoryTile(s, 'height'),
  );
}
console.log(`主題磚貼圖 ${CATEGORY_ORDER.length * 3} 張`);
// 同色系的牆的貼圖：一樣放最後（理由同上）。外圈多一片：margin 1
const blockTex = (key, f) => {
  const color = recolor(f('color'), glaze);
  fs.writeFileSync(path.join(TEX, `${key}-color.svg`), color);
  fs.writeFileSync(path.join(TEX, `${key}-fill.svg`), fillOnly(color));
  fs.writeFileSync(path.join(TEX, `${key}-height.svg`), f('height'));
};
for (const s of CATEGORY_ORDER)
  blockTex(`hub-${s}`, (mode) =>
    categoryBlock(s, { cols: 8, rows: 4, margin: 1, mode, ppt: 400 }),
  );
console.log(`同色系的牆貼圖 ${CATEGORY_ORDER.length * 3} 張`);
// 手冊第一章的 4×4：一樣放最後（理由同上），從同一面牆截 PANEL 那一塊
blockTex('panel', (mode) => bigWall({ ...PANEL, mode, ppt: 640 }));
console.log('手冊第一章 4×4 貼圖 3 張');
blockTex('junction', (mode) => bigWall({ ...JUNCTION, mode, ppt: 1024 }));
blockTex('flaw', (mode) => bigWall({ ...FLAW, mode, ppt: 2048 }));
blockTex('field', (mode) => bigWall({ ...FIELD, mode, ppt: 640 }));
// 〈花磚怎麼燒出來〉的貼圖：一樣放最後。另存一張上釉前的顏色（第 2 步），其餘跟其他場景同一套
blockTex('steps', (mode) => bigWall({ ...STEPS, mode, ppt: 1024 }));
fs.writeFileSync(
  path.join(TEX, 'steps-raw-color.svg'),
  bigWall({ ...STEPS, mode: 'color', ppt: 1024 }),
);
console.log('手冊〈花磚怎麼燒出來〉貼圖 4 張');
// 首頁主視覺的深色漸層牆的貼圖：一樣放最後（理由同上）
for (const [k, o] of Object.entries(DEEP_TAKES))
  blockTex(k, (mode) => deepWall({ ...o, mode, ppt: 480 }));
console.log(`首頁深色漸層牆貼圖 ${Object.keys(DEEP_TAKES).length * 3} 張`);
// 旅途母題磚的貼圖：一樣放最後（理由同上）。之後要加旅遊牆的貼圖，接在這段後面
for (const s of TRAVEL_ORDER) {
  const color = recolor(travelTile(TRAVEL[s], 'color'), glaze);
  fs.writeFileSync(path.join(TEX, `travel-${s}-color.svg`), color);
  fs.writeFileSync(path.join(TEX, `travel-${s}-fill.svg`), fillOnly(color));
  fs.writeFileSync(
    path.join(TEX, `travel-${s}-height.svg`),
    travelTile(TRAVEL[s], 'height'),
  );
}
console.log(`旅途母題磚貼圖 ${TRAVEL_ORDER.length * 3} 張`);
// 旅遊手冊封面的花磚牆貼圖：接在旅途母題磚之後（理由同上）。之後再加旅途單片，這段的流水號會位移、牆要重燒（預期內）
for (const [k, def] of Object.entries(TRAVEL_WALLS))
  blockTex(k, (mode) => travelWallSvg(def, { mode, ppt: 400 }));
console.log(`旅遊封面牆貼圖 ${Object.keys(TRAVEL_WALLS).length * 3} 張`);
