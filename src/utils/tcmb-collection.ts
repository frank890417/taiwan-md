/**
 * 文章「延伸館藏」資料讀取：國家文化記憶庫開放館藏。
 *
 * SSOT 是 src/data/tcmb/collections.json，由 scripts/tools/tcmb-collection.mjs
 * 從開放資料集與單筆頁抓取（授權以單筆頁為準）。這裡只讀、不改。
 * 館藏題名與說明都是中文，目前只在 zh-TW 頁顯示。
 */
import collections from '../data/tcmb/collections.json';
import { recordJsonKey } from './build-deps';

export interface TcmbLicense {
  raw: string;
  code: string;
  name: string;
  version: string;
  versionNote?: string;
  url: string;
}

export interface TcmbItem {
  id: string;
  indexCode: string;
  title: string;
  note: string;
  alt: string;
  createDept: string;
  creator: string;
  tcmbUrl: string;
  imageLicense: TcmbLicense;
  image: { src: string; width: number; height: number };
  modified: boolean;
  modifications: string[];
  checkedAt: string;
}

type Store = {
  articles: Record<string, { items: Partial<TcmbItem>[] }>;
};

const store = collections as unknown as Store;

/** 只回傳已經抓取完整（有圖、有授權）的館藏，半成品不上頁面。 */
export function getTcmbCollection(
  lang: string,
  category: string,
  slug: string,
): TcmbItem[] {
  if (lang !== 'zh-TW') return [];
  const key = `${category}/${slug}`.normalize('NFC');
  // 增量建置記帳：本頁只依賴自己那一個 key，其他文章的館藏變動不觸發重產
  recordJsonKey('src/data/tcmb/collections.json', 'articles', key);
  const entry = store.articles[key];
  if (!entry) return [];
  return entry.items.filter(
    (it): it is TcmbItem =>
      !!it.image?.src && !!it.imageLicense?.url && !!it.tcmbUrl && !!it.title,
  );
}
