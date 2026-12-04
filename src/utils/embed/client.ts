/**
 * client.ts — 嵌入式小卡殼頁的純函式（瀏覽器端用，也給 node 測試直接載入）。
 *
 * 設計：reports/design-embed-modules-2026-12-02.md §5.1
 */
import { CARD_CATEGORIES, cardShard, fnv1a } from './shard.mjs';
import { articleHref as buildArticleHref } from '../article-url.mjs';

export interface ArticleRef {
  lang: string;
  cat: string;
  slug: string;
}

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/**
 * 把使用者貼進來的東西解析成文章座標。接受：
 *   people/林宥嘉、/people/%E6%9E%97…/、en/people/lin-yu-chia、
 *   https://taiwan.md/history/二二八事件/?x=1#y
 * 回傳 null 表示看不懂（分類不存在、段數不足）。
 */
export function parseArticleRef(
  input: string,
  langs: readonly string[],
): ArticleRef | null {
  let s = String(input || '').trim();
  if (!s) return null;
  s = s.replace(/^[a-z]+:\/\/[^/]+/i, ''); // 去掉網域
  s = s.replace(/[?#].*$/, '');
  const segs = s
    .split('/')
    .filter(Boolean)
    .map((x) => safeDecode(x).normalize('NFC'));
  let lang = 'zh-TW';
  if (segs.length && segs[0] !== 'zh-TW' && langs.includes(segs[0])) {
    lang = segs.shift()!;
  } else if (segs[0] === 'zh-TW') {
    segs.shift();
  }
  if (segs.length < 2) return null;
  const cat = segs[0].toLowerCase();
  if (!(cat in CARD_CATEGORIES)) return null;
  const slug = segs[1].replace(/\.md$/, '');
  if (!slug) return null;
  return { lang, cat, slug };
}

/** 站內文章路徑（給連結用，slug 會 percent-encode；寫法住 src/utils/article-url.mjs）。 */
export function articleHref(ref: ArticleRef): string {
  return buildArticleHref(ref.lang, ref.cat, ref.slug);
}

/** 分片網址。 */
export function cardShardUrl(ref: ArticleRef): string {
  return `/api/embed/cards/${ref.lang}/${cardShard(ref.cat, ref.slug)}.json`;
}

/** 台北時間的日期字串 YYYY-MM-DD（「今天的台灣」每天換一篇的種子）。 */
export function taipeiDay(now: Date = new Date()): string {
  const t = new Date(now.getTime() + 8 * 3600 * 1000);
  return t.toISOString().slice(0, 10);
}

/**
 * 從「今天的台灣」候選池（build-embed-data.mjs 產生的 today/{lang}.json）挑今天那一篇。
 * 同一天、同一語言，所有嵌了這張卡的網站看到同一篇。池子已排序，回傳 'cat/slug'。
 */
export function pickDaily(
  pool: readonly string[],
  lang: string,
  day: string,
): string | null {
  if (!pool.length) return null;
  return pool[fnv1a(`${day}|${lang}`) % pool.length];
}
