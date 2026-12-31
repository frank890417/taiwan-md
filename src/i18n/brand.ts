/**
 * brand.ts — /brand 識別手冊的字串 loader（頁面專用，刻意不併入全站 ui.ts）。
 *
 * 每個語言一個檔：brand-zh-TW.ts（canonical）、brand-en.ts⋯，形狀都是
 * `export const brandXx = { 'xx': { 'brand.…': '…' } } as const;`。
 * 新增語言＝寫 brand-<lang>.ts（key 跟 zh-TW 一個不少），然後在下面各加一行：
 *   import { brandJa } from './brand-ja';      ← 一行 import
 *   ...brandJa,                                 ← tables 裡一行 spread
 * 路由另開 src/pages/<lang>/brand.astro：`<BrandTemplate lang="<lang>" />`。
 *
 * 缺字時照全站同一條 fallback 鏈（getFallbackChain：vi/id/hi/ar/ru/de → en、
 * pt → es → en、ja/ko → zh-TW），跟 soundscape-data.ts 的 localize() 同一套。
 */
import { tx } from './overlay.ts';
import type { Lang } from '../types';
import { getFallbackChain } from './utils';
import { brandZhTW } from './brand-zh-TW';
import { brandEn } from './brand-en';
import { brandEs } from './brand-es';
import { brandPt } from './brand-pt';
import { brandFr } from './brand-fr';
import { brandDe } from './brand-de';
import { brandHi } from './brand-hi';
import { brandAr } from './brand-ar';
import { brandVi } from './brand-vi';
import { brandId } from './brand-id';
import { brandJa } from './brand-ja';
import { brandKo } from './brand-ko';
import { brandRu } from './brand-ru';

const zh = brandZhTW['zh-TW'];
export type BrandKey = keyof typeof zh;
type Table = { readonly [K in BrandKey]?: string };
type Vars = Record<string, string | number>;

const tables: Partial<Record<Lang, Table>> = {
  ...brandZhTW,
  ...brandEn,
  ...brandEs,
  ...brandPt,
  ...brandFr,
  ...brandDe,
  ...brandHi,
  ...brandAr,
  ...brandVi,
  ...brandId,
  ...brandJa,
  ...brandKo,
  ...brandRu,
};

const zhLookup = zh as Readonly<Record<string, string>>;
const zhKeys = Object.keys(zh) as BrandKey[];

const fill = (s: string, vars?: Vars) =>
  vars
    ? s.replace(/\{(\w+)\}/g, (m, k: string) =>
        k in vars ? String(vars[k]) : m,
      )
    : s;

export function brandT(lang: Lang) {
  const chain = getFallbackChain(lang);
  const lookup = (key: BrandKey): string => {
    if (lang !== 'zh-TW' && !tables[lang]?.[key] && tables.en?.[key])
      return tx(tables.en[key]!, lang, zh[key]);
    for (const code of chain) {
      const v = tables[code]?.[key];
      if (v !== undefined && v !== '') return v;
    }
    // 中文本身就是空字串的 key（例如只給譯本用的「引句譯自中文」）回傳空字串
    return zh[key] ?? key;
  };
  /** 取字並代入 `{name}`。 */
  const t = (key: BrandKey, vars?: Vars) => fill(lookup(key), vars);
  /**
   * 資料檔帶來、有穩定 id 的中文（色票角色 key、主題 slug、圖示名）：
   * 字串表裡這個 key 的中文跟資料一致才翻譯；上游改了字就原樣顯示資料裡的中文，
   * 不拿過期的譯文頂替。
   */
  const data = (key: string, source: string) =>
    zhLookup[key] === source ? t(key as BrandKey) : source;
  /**
   * 資料檔帶來、只有中文名沒有 id 的詞（釉名、角花、島的切法、資料用色）：
   * 在 prefix 底下找中文完全相同的 key；找不到就原樣顯示中文。
   */
  const term = (prefix: string, source: string) => {
    const k = zhKeys.find((k) => k.startsWith(prefix) && zh[k] === source);
    return k ? t(k) : source;
  };
  return Object.assign(t, { data, term });
}
