// 草稿檔的形狀（範例，不會被用到）：export default { name, draw }
import { K, fill, circle } from '../ornament.mjs';
const { tone, BUTTER } = K;
export default {
  name: '範例',
  draw: () => fill(circle(20), tone(BUTTER, 0.8)),
};
