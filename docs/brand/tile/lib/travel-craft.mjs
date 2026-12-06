// 《萬花磚》Myriad Tiles v1.0 · © 2026 吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。
// Taiwan.md 專案範圍內自由使用，範圍外請先聯繫作者。完整聲明：docs/brand/tile/NOTICE.md
// 旅途母題磚的燒製清單（build-brand-v3.mjs 讀）。畫磚的分身不改這支；整合者把畫好、評過的母題接進來。
// 只能往後加：順序決定每片的 seed（斑駁落點）與貼圖產生的先後，插在前面會讓後面已經燒好的磚換斑駁、整片重燒。
// 預覽與重心不讀這支（travel-preview.mjs 直接讀 lib/craft/travel-<slug>.mjs）。
import breakfast from './craft/travel-breakfast.mjs';
import sweetPotato from './craft/travel-sweet-potato.mjs';
import teaEgg from './craft/travel-tea-egg.mjs';
import trashTruck from './craft/travel-trash-truck.mjs';
import lantern from './craft/travel-lantern.mjs';
import hotSpring from './craft/travel-hot-spring.mjs';
import drink from './craft/travel-drink.mjs';
import transit from './craft/travel-transit.mjs';
import umbrella from './craft/travel-umbrella.mjs';

export const TRAVEL = {
  breakfast,
  'sweet-potato': sweetPotato,
  'tea-egg': teaEgg,
  'trash-truck': trashTruck,
  lantern,
  'hot-spring': hotSpring,
  drink,
  transit,
  umbrella,
};
export const TRAVEL_ORDER = Object.keys(TRAVEL);
