/**
 * terminology-index.ts — 用語庫總覽頁（/terminology/）的分類與「最新入庫」規則。
 *
 * 住在模板外面，讓 tests/terminology-index.test.mjs 不用整站 build 就能驗。
 * 只決定「怎麼排給人看」，詞條資料（data/terminology/*.yaml）不動。
 */

/**
 * 主題：60 幾個子分類裡一半只有一兩個詞、還有約 500 個詞沒填，攤成按鈕沒人找得到東西。
 * 這裡收成七個主題，每個詞都有家。key 對應站上既有的文章分類，標籤直接用既有的多語字串
 * （contribute.form.category.*），不另外翻譯。
 */
export const TERM_TOPICS = [
  'lifestyle',
  'technology',
  'economy',
  'society',
  'food',
  'geography',
  'culture',
] as const;
export type TermTopic = (typeof TERM_TOPICS)[number];

const SUBCATEGORY_TOPIC: Readonly<Record<string, TermTopic>> = {
  軟體與程式開發: 'technology',
  網路與通訊: 'technology',
  數位生活: 'technology',
  人工智慧: 'technology',
  科技通用: 'technology',
  硬體與裝置: 'technology',
  網路: 'technology',
  設計與多媒體: 'technology',
  電子商務: 'economy',
  金融: 'economy',
  金融與支付: 'economy',
  商業: 'economy',
  職場與商業: 'economy',
  職場: 'economy',
  房地產: 'economy',
  消費購物: 'economy',
  教育: 'society',
  醫療: 'society',
  法律: 'society',
  政治與法律: 'society',
  政治與行政: 'society',
  社會福利: 'society',
  制度: 'society',
  論述: 'society',
  飲食: 'food',
  小吃與街食: 'food',
  餐飲: 'food',
  飲食文化: 'food',
  飲品與乳製品: 'food',
  食物: 'food',
  地名: 'geography',
  國名與地名: 'geography',
  文化: 'culture',
  遊戲: 'culture',
  網路與社群: 'culture',
  網路流行語: 'culture',
  網路用語: 'culture',
  社群文化: 'culture',
  媒體: 'culture',
  媒體與影音: 'culture',
  民俗與信仰: 'culture',
  休閒娛樂: 'culture',
  影視娛樂: 'culture',
  影視與娛樂: 'culture',
  譯名: 'culture',
};

/** 沒填子分類的詞看 category；表裡沒有的一律算生活。 */
const CATEGORY_TOPIC: Readonly<Record<string, TermTopic>> = {
  tech: 'technology',
  technology: 'technology',
  business: 'economy',
  finance: 'economy',
  education: 'society',
  medical: 'society',
  legal: 'society',
  food: 'food',
  names: 'geography',
  'proper-noun': 'culture',
  culture: 'culture',
  media: 'culture',
  slang: 'culture',
  internet: 'culture',
};

/** 同一個子分類永遠落在同一個主題（詞條頁的 ?subcat= 連結靠這一點）。 */
export function termTopic(category = '', subcategory = ''): TermTopic {
  if (subcategory) return SUBCATEGORY_TOPIC[subcategory] || 'lifestyle';
  return CATEGORY_TOPIC[category] || 'lifestyle';
}

/** 詞條的入庫日（yaml 的 added）→ YYYY-MM-DD；沒填、不是日期、在未來，都回空字串。 */
export function termAdded(raw: unknown, today: string): string {
  const s =
    raw instanceof Date ? raw.toISOString().slice(0, 10) : String(raw ?? '');
  const m = s.trim().match(/^\d{4}-\d{2}-\d{2}/);
  if (!m || Number.isNaN(Date.parse(m[0])) || m[0] > today) return '';
  return m[0];
}

export interface RecentBatch<T> {
  date: string;
  total: number;
  items: T[];
}

/**
 * 最新入庫：同一天進來的詞算一批，新的批次在前，取最近幾批、每批只列幾個。
 * 一次匯入幾百個詞時，那天也只佔一格，不會把其他日子擠掉。
 * 批次內照傳進來的順序（總覽頁把有說明的詞排前面）。只看 added，改寫用的 updated 不算。
 */
export function recentBatches<T extends { added: string }>(
  terms: readonly T[],
  batches = 3,
  perBatch = 4,
): RecentBatch<T>[] {
  const byDate = new Map<string, T[]>();
  for (const t of terms) {
    if (!t.added) continue;
    const list = byDate.get(t.added);
    if (list) list.push(t);
    else byDate.set(t.added, [t]);
  }
  return [...byDate.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .slice(0, batches)
    .map(([date, list]) => ({
      date,
      total: list.length,
      items: list.slice(0, perBatch),
    }));
}

/** 什麼時候分開：看詞源的 fork_point。邊界用 1945 終戰、1980、2000，標籤是年份，不用翻譯。 */
export const TERM_ERAS = [
  { key: 'pre1945', from: 0, label: '< 1945' },
  { key: 'from1945', from: 1945, label: '1945–1979' },
  { key: 'from1980', from: 1980, label: '1980–1999' },
  { key: 'from2000', from: 2000, label: '2000 +' },
] as const;
export type TermEra = (typeof TERM_ERAS)[number]['key'];

/** fork_point（「~1950s」「~1895（日治借詞）」…）→ 時期。看第一個年份，沒寫年份的回空字串。 */
export function termEra(forkPoint = ''): TermEra | '' {
  const m = forkPoint.match(/\d{4}/);
  if (!m) return '';
  return TERM_ERAS.findLast((e) => Number(m[0]) >= e.from)?.key ?? '';
}
