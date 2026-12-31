/**
 * hall-data.ts — 四展廳的結構與精選文章。首頁（大廳）與展廳頁共用。
 *
 * 2026-11-19 首頁第二期：精選文章的挑法原本寫在 home.template.astro 的
 * frontmatter 裡，逐行搬過來（門檻、排序、同一廳去重都沒有改），多了一層
 * 依語言的快取：13 個語言的首頁加上 65 個展廳頁都要用，一個語言只掃一次。
 */
import matter from 'gray-matter';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { recordGroup, untracked } from '../../utils/build-deps';
import { resolve, join, basename } from 'node:path';
import { normalizeShortTitle } from '../../utils/article-summary-core.mjs';
import type { HallId } from '../../data/halls';
import { CONTENT_CATEGORY_FOLDERS } from '../../config/categories.mjs';

export interface PickArticle {
  title: string;
  /** 短標題（frontmatter shortTitle，選填） */
  shortTitle?: string;
  href: string;
  /** 分類代碼（geography…） */
  category: string;
  footnotes: number;
  readingTime: number;
  description: string;
  image: string;
  featured?: boolean;
  /** 小方形縮圖：封面的 160px 版（scripts/tools/article-thumbs.mjs 產生）；
   *  沒有封面或還沒產生時是那個分類的花磚 */
  thumb: string;
  /** thumb 是分類花磚（不是文章自己的圖） */
  thumbIsTile: boolean;
}

// 縮圖路徑規則跟 scripts/tools/article-thumbs.mjs 的 thumbPathOf 一樣，兩邊要一起改
const RASTER = /\.(webp|jpe?g|png|avif|gif)$/i;
function thumbOf(image: string, category: string) {
  if (image.startsWith('/article-images/') && RASTER.test(image)) {
    const thumb = image
      .replace(/^\/article-images\//, '/article-images/_thumbs/')
      .replace(RASTER, '.webp');
    if (existsSync(resolve(process.cwd(), 'public', thumb.slice(1))))
      return { thumb, thumbIsTile: false };
  }
  return {
    thumb: `/brand/tile/render/cat-${category}-256.webp`,
    thumbIsTile: true,
  };
}

/**
 * 每一廳的散文講哪三個分類（也是精選文章同廳去重的分組）。
 * 展廳頁「分類」那一區列的分類另外看 HALL_CATEGORY_LIST：第四廳多一個政治，
 * 政治沒有對應的散文段落，也不參與精選。
 */
export const HALL_PROSE_CATEGORIES: Record<HallId, readonly string[]> = {
  1: ['geography', 'nature', 'lifestyle'],
  2: ['history', 'culture', 'society'],
  3: ['people', 'art', 'music'],
  4: ['technology', 'economy', 'food'],
};

// 精選只看有散文段落的 12 類：about 不是內容分類，政治沒有散文段落、不參與精選（見上方註解）
const categoryFolders: Record<string, string> = Object.fromEntries(
  Object.entries(CONTENT_CATEGORY_FOLDERS).filter(
    ([slug]) => slug !== 'politics',
  ),
);

const picksMemo = new Map<string, Record<string, PickArticle[]>>();

/**
 * 每個分類最多 max 篇精選（預設兩篇；首頁書頁的延伸閱讀取五篇，2026-12-04 哲宇
 * 「延伸閱讀可以每個有三篇」→「五篇好了」）：腳註 15 則以上（標成 featured 的 8 則以上），
 * featured 優先、再依腳註數；同一廳裡標題前四個字相同的只留一篇。
 */
export function getHallPicks(
  lang: string,
  max = 2,
): Record<string, PickArticle[]> {
  const memoKey = `${lang}:${max}`;
  // 頁面輸入帳：這裡把整個語言的文章讀一遍再快取。讀到的檔記在群組裡，用到的每一頁
  // 都記這個群組；否則只有第一個觸發的頁有帳，其餘用到的頁（展廳頁、首頁）會漏。
  recordGroup(`hall-picks:${memoKey}`);
  const cached = picksMemo.get(memoKey);
  if (cached) return cached;
  const built = untracked(`hall-picks:${memoKey}`, () =>
    buildHallPicks(lang, max),
  );
  picksMemo.set(memoKey, built);
  return built;
}

function buildHallPicks(
  lang: string,
  max: number,
): Record<string, PickArticle[]> {
  const isZh = lang === 'zh-TW';
  const langUrlPrefix = isZh ? '' : `/${lang}`;
  const topPicks: Record<string, PickArticle[]> = {};

  for (const [slug, folder] of Object.entries(categoryFolders)) {
    // Lang-aware folder: zh reads knowledge/{Cat}/, others knowledge/{lang}/{Cat}/
    const dir = isZh
      ? resolve(process.cwd(), 'knowledge', folder)
      : resolve(process.cwd(), 'knowledge', lang, folder);
    const picks: PickArticle[] = [];
    try {
      const files = readdirSync(dir).filter(
        (f) => f.endsWith('.md') && !f.startsWith('_'),
      );
      for (const file of files) {
        const raw = readFileSync(join(dir, file), 'utf-8');
        const { data } = matter(raw);
        const fnCount = (raw.match(/^\[\^\d+\]:/gm) || []).length;
        // Two-tier threshold: featured articles at ≥8fn, others at ≥15fn
        const threshold = data.featured ? 8 : 15;
        if (fnCount >= threshold) {
          const image = typeof data.image === 'string' ? data.image : '';
          picks.push({
            title: data.title || basename(file, '.md'),
            shortTitle: normalizeShortTitle(data.shortTitle, data.title),
            href: `${langUrlPrefix}/${slug}/${encodeURIComponent(basename(file, '.md'))}`,
            category: slug,
            footnotes: fnCount,
            readingTime: data.readingTime || 10,
            description: data.description || '',
            image,
            featured: data.featured || false,
            ...thumbOf(image, slug),
          });
        }
      }
    } catch {}
    // Featured first, then by footnotes
    topPicks[slug] = picks
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.footnotes - a.footnotes;
      })
      // 多留候補，同廳去重刪掉的位置才補得回來（max=2 時跟原本一樣留 3 篇，其他頁不變）
      .slice(0, max === 2 ? 3 : max + 3);
  }

  // Hall-level dedup: remove near-duplicate titles across categories in same hall
  for (const cats of Object.values(HALL_PROSE_CATEGORIES)) {
    const seen = new Set<string>();
    for (const cat of cats) {
      topPicks[cat] = (topPicks[cat] || [])
        .filter((p) => {
          const prefix = p.title.slice(0, 4);
          if (seen.has(prefix)) return false;
          seen.add(prefix);
          return true;
        })
        .slice(0, max); // max per category within a hall
    }
  }

  return topPicks;
}

/* ── 展廳頁「分類」那一區 ───────────────────────────────────────────── */

/**
 * 每一廳底下的分類。前三個跟散文的段落一一對應；政治原本不在任何展廳，
 * 第二期放進第四廳（規格 3.1）。13 個分類剛好各出現一次。
 */
export const HALL_CATEGORY_LIST: Record<HallId, readonly string[]> = {
  1: ['geography', 'nature', 'lifestyle'],
  2: ['history', 'culture', 'society'],
  3: ['people', 'art', 'music'],
  4: ['technology', 'economy', 'food', 'politics'],
};

/* ── 住戶：每一廳底下的專區、工具、視覺化頁 ───────────────────────────── */

export type ResidentKind = 'topic' | 'tool' | 'interactive' | 'data';

export interface Resident {
  /** 追蹤用的代碼（data-ga-label），也是字串鍵 home.hall.res.{id}.name／.desc 的一段 */
  id: string;
  /** 不含語言前綴的路徑。連結一律過 resolveStaticHref：該語言沒有這一頁就退回中文路徑 */
  path: string;
  kind: ResidentKind;
  /** src/icons/taiwan-icons.mjs 的圖示名 */
  icon: string;
}

/** 住戶分配照規格 3.1 的表。順序就是頁面上的順序。 */
export const HALL_RESIDENTS: Record<HallId, readonly Resident[]> = {
  1: [
    { id: 'taiwan_shape', path: '/taiwan-shape', kind: 'data', icon: 'island' },
    { id: 'map', path: '/map', kind: 'interactive', icon: 'map' },
    {
      id: 'soundscape',
      path: '/soundscape',
      kind: 'interactive',
      icon: 'headphones',
    },
  ],
  2: [
    { id: 'timeline', path: '/timeline', kind: 'interactive', icon: 'clock' },
    { id: 'terminology', path: '/terminology', kind: 'data', icon: 'book' },
    {
      id: 'converter',
      path: '/terminology/converter',
      kind: 'tool',
      icon: 'language',
    },
  ],
  3: [
    { id: 'lifetree', path: '/lifetree', kind: 'interactive', icon: 'branch' },
    { id: 'names', path: '/names', kind: 'topic', icon: 'id' },
  ],
  4: [
    {
      id: 'companies',
      path: '/companies',
      kind: 'interactive',
      icon: 'chart',
    },
    { id: 'budget', path: '/budget', kind: 'interactive', icon: 'coins' },
    { id: 'industry', path: '/industry', kind: 'topic', icon: 'network' },
    { id: 'elections', path: '/elections/2026', kind: 'topic', icon: 'ballot' },
    { id: 'health', path: '/health', kind: 'topic', icon: 'medical' },
    { id: 'income', path: '/income', kind: 'topic', icon: 'briefcase' },
    { id: 'housing', path: '/housing', kind: 'topic', icon: 'home' },
    { id: 'data', path: '/data', kind: 'data', icon: 'archive' },
  ],
};
