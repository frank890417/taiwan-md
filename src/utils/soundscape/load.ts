/**
 * load.ts — 聲景頁的資料讀取層（建置時）。
 *
 *   src/data/soundscape/batches/*.json   新格式，加檔就會出現在頁面上
 *   src/data/soundscape-data.ts          原有 28 個；batches 裡有同檔名的那筆時，以新格式為準
 *   src/data/soundscape/legacy-extra.json 原有 28 個的長度、波形與行政區（位置取行政區中心）
 *   src/data/soundscape/collections.json 主題選輯；檔案還沒有時頁面不顯示那一區
 */
import {
  categories,
  localize,
  type Localized,
} from '../../data/soundscape-data';
import legacyExtra from '../../data/soundscape/legacy-extra.json';
import { hasTx } from '../../i18n/overlay';
import type { Lang } from '../../types';
import { batchItems, mergeSounds, UNVERIFIED } from './core.mjs';

/** 有些欄位（地點、剪輯說明、來源名稱）可能只寫一個字串，也可能寫成各語言的物件。 */
export type MaybeLocalized = string | Localized | null | undefined;

export interface SoundRecord {
  id: string;
  file: string | null;
  embedUrl?: string | null;
  title: Localized;
  description?: Localized | null;
  category: string;
  tags?: string[];
  county: string | null;
  place?: MaybeLocalized;
  lat: number | null;
  lng: number | null;
  locationPrecision: 'exact' | 'approx' | 'county' | 'unknown';
  recordedAt: string | null;
  recordedTime: string | null;
  duration?: number | null;
  peaks?: number[] | null;
  author: string;
  authorUrl?: string | null;
  license: string;
  licenseUrl?: string | null;
  sourceName: MaybeLocalized;
  sourceUrl?: string | null;
  changes?: MaybeLocalized;
  verifiedAt?: string | null;
  articles?: string[];
}

export interface Collection {
  id: string;
  title: Localized;
  intro: Localized;
  sounds: { id: string; note?: Localized }[];
  articles?: string[];
}

const batchFiles = import.meta.glob('../../data/soundscape/batches/*.json', {
  eager: true,
  import: 'default',
});
const collectionFiles = import.meta.glob(
  '../../data/soundscape/collections.json',
  { eager: true, import: 'default' },
);

type Extra = {
  duration: number;
  county: string;
  lat: number | null;
  lng: number | null;
  peaks: number[];
};
const extras = legacyExtra as Record<string, Extra>;

/** 舊分類的文章路徑（/culture/台灣聲景）→ 新格式寫法（Culture/台灣聲景）。 */
const legacyArticle = (path: string) => {
  const [cat, slug] = path.replace(/^\//, '').split('/');
  return `${cat[0].toUpperCase()}${cat.slice(1)}/${slug}`;
};

const legacySounds: SoundRecord[] = categories.flatMap((cat) =>
  cat.sounds.map((s): SoundRecord => {
    const x = extras[s.file];
    const github = /^[\w-]+$/.test(s.contributor)
      ? `https://github.com/${s.contributor}`
      : null;
    return {
      id: s.file.replace(/\.\w+$/, ''),
      file: s.file,
      title: s.description,
      category: cat.id,
      county: x?.county ?? null,
      place: s.location,
      lat: x?.lat ?? null,
      lng: x?.lng ?? null,
      locationPrecision: x?.lat ? 'approx' : x?.county ? 'county' : 'unknown',
      recordedAt: s.date,
      recordedTime: null,
      duration: x?.duration ?? null,
      peaks: x?.peaks ?? null,
      author: s.contributor,
      authorUrl: s.contributorUrl ?? github,
      // 這批還沒逐筆確認授權，頁面標「授權確認中」，不算進合格數
      license: UNVERIFIED,
      sourceName: 'Taiwan.md',
      sourceUrl: `https://github.com/frank890417/taiwan-md/blob/main/public/assets/sounds/${s.file}`,
      articles: [legacyArticle(cat.article)],
    };
  }),
);

export const sounds: SoundRecord[] = mergeSounds(
  Object.keys(batchFiles)
    .sort()
    .flatMap((k) => batchItems(batchFiles[k])),
  legacySounds,
);

const known = new Set(sounds.map((s) => s.id));
export const collections: Collection[] = (
  Object.values(collectionFiles).flat() as Collection[]
)
  .map((c) => ({
    ...c,
    sounds: (c.sounds ?? []).filter((x) => known.has(x.id)),
  }))
  .filter((c) => c.sounds.length > 0);

const HAN = /\p{Script=Han}/u;

/**
 * 取這個語言的字。還沒有譯文時退回英文，並交代 lang／dir，讀屏與右到左排版才正確。
 * 只有中文、沒有英文可退的欄位，在其他語言回空字串，不露出中文。
 */
export function text(
  field: MaybeLocalized,
  lang: Lang,
): { text: string; attrs: { lang?: string; dir?: 'ltr' } } {
  if (!field) return { text: '', attrs: {} };
  if (typeof field === 'string')
    return {
      text: lang !== 'zh-TW' && HAN.test(field) ? '' : field,
      attrs: {},
    };
  const value = localize(field, lang);
  if (lang === 'zh-TW' || lang === 'en' || field[lang])
    return { text: value ?? '', attrs: {} };
  if (field.en)
    return {
      text: value,
      attrs: hasTx(field.en, lang) ? {} : { lang: 'en', dir: 'ltr' },
    };
  return { text: value && !HAN.test(value) ? value : '', attrs: {} };
}
