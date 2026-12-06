/** widget-utils.ts — widgets 共用的小工具（不是 widget，放在 widgets/ 之外免得被 glob 掃到）。 */
import { esc } from './render-core';

/** body 每行以 | 分欄，空行與 # 以外的註解略過。 */
export function rows(body: string): string[][] {
  return body
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => l.split('|').map((x) => x.trim()));
}

/**
 * 文字裡第一組數字（含 NT$／US$ 前綴）包成 .tv-num，給答案卡放大。輸入是未跳脫的純文字。
 * 只有數字本身用 Mono；後面的空格與單位（天、%、°C…）留在外面用內文字體，免得 Mono 撐寬空格。
 */
export function emphasizeNumber(text: string): string {
  const re = /((?:NT\$|US\$|\$)?\d[\d,.:]*)/;
  const m = re.exec(text);
  if (!m) return esc(text);
  const i = m.index;
  return (
    esc(text.slice(0, i)) +
    `<span class="tv-num">${esc(m[0])}</span>` +
    esc(text.slice(i + m[0].length))
  );
}
