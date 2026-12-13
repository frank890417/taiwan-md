// 共用版面參數：三種渲染法畫同一張圖，才能比大小與速度
export const W = 1200,
  H = 630;
export const BG = '#1a1a2e';
export function lines(t) {
  const big = t.taiwan;
  const n = [...big].length;
  const bigSize = Math.min(150, Math.floor(980 / Math.max(n, 1)));
  let pre,
    chip = '';
  if (t.bucket === 'same-word') pre = `「${t.china}」兩岸都用，台灣比較常說`;
  else if (t.bucket === 'unverified') {
    pre = `有人回報：中國說「${t.china}」，台灣說`;
    chip = '來源待查證';
  } else pre = `中國說「${t.china}」，台灣說`;
  return {
    eyebrow: '用語保存計畫 ・ 兩岸用語對照',
    pre,
    big,
    bigSize,
    chip,
    foot: 'taiwan.md/terminology',
  };
}
