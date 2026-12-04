// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 主題磚的母題，一個主題一支檔：lib/craft/<slug>.mjs（export default { name, draw }）。
// 第二輪（12/04 16:20 起）照日治時期台灣市場花磚的畫法重畫三片（美食、自然、音樂），畫法寫在 DRAWING.md。
// 第三輪（12/04 17:3x 起）哲宇看了 Gemini 生的參考圖說「生圖的花磚也太好看」「你參考 Gemini 大幅度優化我們的花磚設計」，
//   十三片照參考圖的構圖與畫法全部重畫；參考圖只拿來構思，不進 repo（DRAWING.md §八）。
// 筆劃都從 lib/ornament.mjs 來。座標以磚心為原點、磚邊長 100。
// 可用的範圍是一個「十字」：四角 [25,50]² 是角花、四邊中點外側 12 是邊花，其餘都能畫。
// 預覽單片：node docs/brand/tile/craft-preview.mjs <slug> <輸出.png>
import history from './craft/history.mjs';
import geography from './craft/geography.mjs';
import culture from './craft/culture.mjs';
import food from './craft/food.mjs';
import art from './craft/art.mjs';
import music from './craft/music.mjs';
import technology from './craft/technology.mjs';
import nature from './craft/nature.mjs';
import people from './craft/people.mjs';
import society from './craft/society.mjs';
import economy from './craft/economy.mjs';
import lifestyle from './craft/lifestyle.mjs';
import politics from './craft/politics.mjs';

// icon：對應站上分類圖示（src/icons/taiwan-icons.mjs 的 categoryIcons），跟第一輪同名
export const CRAFT = {
  history: { icon: 'scroll', ...history },
  geography: { icon: 'contour', ...geography },
  culture: { icon: 'temple', ...culture },
  food: { icon: 'bowl', ...food },
  art: { icon: 'brush', ...art },
  music: { icon: 'music', ...music },
  technology: { icon: 'chip', ...technology },
  nature: { icon: 'leaf', ...nature },
  people: { icon: 'person', ...people },
  society: { icon: 'community', ...society },
  economy: { icon: 'coins', ...economy },
  lifestyle: { icon: 'scooter', ...lifestyle },
  politics: { icon: 'ballot', ...politics },
};
