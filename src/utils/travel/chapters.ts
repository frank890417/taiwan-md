/**
 * chapters.ts — 讀 src/data/travel/chapters/{zh,en}/<章>.md 的散文，以及各章的 hero 設定。
 * zh-TW 讀 zh，其他語言都讀 en。檔案不存在回 null，頁面顯示「這一章還在寫」。
 *
 * CHAPTER_META：每章的圖示、章色 class、章頭照片。照片與授權在 src/data/travel/media.json。
 * 新章或換照片只改這裡與 media.json，模板與 hero 元件自動套用。
 */
import mediaData from '../../data/travel/media.json';

const modules = import.meta.glob('../../data/travel/chapters/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function stripFrontmatter(md: string): string {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

export function getChapterMd(lang: string, chapter: string): string | null {
  const dir = lang === 'zh-TW' ? 'zh' : 'en';
  const key = `../../data/travel/chapters/${dir}/${chapter}.md`;
  const raw = modules[key];
  if (typeof raw !== 'string' || !raw.trim()) return null;
  return stripFrontmatter(raw);
}

export interface TravelPhoto {
  path: string;
  width: number;
  height: number;
  alt: { zh: string; en: string };
  credit: string;
  license: string;
  sourceUrl: string;
  /** 800px 寬的小圖（public/travel/cards/），首頁章卡與手機 hero 用；由 media.json 提供 */
  card?: string;
  cardWidth?: number;
  cardHeight?: number;
}

const photos = (mediaData as any).photos as Record<string, TravelPhoto>;

export interface ChapterMeta {
  /** 站上圖示名（src/icons/taiwan-icons.mjs） */
  icon: string;
  /** 章色 class，樣式在 src/styles/travel/hero.css */
  color: string;
  /** media.json photos 的 key；null 就不放照片（只有章色與圖示） */
  photo: string | null;
  /** 章號（01–04），首頁無號；用在 hero kicker 與章卡 */
  no: string;
}

export const CHAPTER_META: Record<string, ChapterMeta> = {
  index: {
    icon: 'island',
    color: 'tv-c-home',
    photo: 'shilin-night-market',
    no: '',
  },
  entry: {
    icon: 'id',
    color: 'tv-c-entry',
    photo: 'taoyuan-customs',
    no: '01',
  },
  'getting-around': {
    icon: 'train',
    color: 'tv-c-transit',
    photo: 'thsr-baguashan',
    no: '02',
  },
  'money-and-phone': {
    icon: 'coins',
    color: 'tv-c-money',
    photo: 'raohe-night-market',
    no: '03',
  },
  'when-to-go': {
    icon: 'calendar',
    color: 'tv-c-season',
    photo: 'pingxi-lanterns',
    no: '04',
  },
};

export function getChapterMeta(chapter: string): ChapterMeta {
  return CHAPTER_META[chapter] ?? CHAPTER_META.index;
}

/** 三項（作者、授權、來源）齊全才回照片，缺一項就當沒有。 */
export function getPhoto(key: string | null): TravelPhoto | null {
  if (!key) return null;
  const p = photos[key];
  if (!p || !p.path || !p.credit || !p.license || !p.sourceUrl) return null;
  return p;
}
