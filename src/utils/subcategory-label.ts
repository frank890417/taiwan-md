/**
 * 子分類的顯示文字。
 *
 * frontmatter 的 subcategory 存的是 zh-TW 原值（分類頁拿它完全比對分群，譯文也必須沿用，
 * 見 subcategory-translation-parity），所以各語言要顯示的文字一律查 src/data/subcategory-i18n.json。
 *
 * 查不到對照時：值裡沒有漢字（本來就是目標語言）照用；有漢字就回 undefined，
 * 讓呼叫端自己決定要不要顯示——文章頁麵包屑直接省略那一格，分類頁分群標題退回原值。
 * 2026-12-04 起文章頁也走這支；之前麵包屑直接印 frontmatter，12 個語言的文章都露出中文子分類。
 */
import subcatJson from '../data/subcategory-i18n.json';

const MAP: Record<string, Record<string, string>> = (
  subcatJson as { map?: Record<string, Record<string, string>> }
).map ?? {};
const HAN = /[㐀-鿿]/;

export function subcategoryLabel(
  value: string | undefined | null,
  lang: string,
): string | undefined {
  if (!value) return undefined;
  if (lang === 'zh-TW') return value;
  const t = MAP[value]?.[lang];
  if (t) return t;
  return HAN.test(value) ? undefined : value;
}
