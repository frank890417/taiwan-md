/**
 * gallery-data.ts — 圖庫頁各語言的圖片清單（建置時）。
 *
 * 收錄與授權看中文原文（gallery-core.mjs），標題與連結用該語言的文章；
 * 還沒有譯文的文章不列，讀者不會點進另一種語言。
 */
import {
  dedupeByImage,
  loadGallery,
  summarizeGallery,
  type GalleryItem,
} from './gallery-core.mjs';
import { getAllArticles } from './articles-index';
import { recordGroup, untracked } from './build-deps';
import { CONTENT_CATEGORY_FOLDERS } from '../config/categories.mjs';

export interface GalleryGroup {
  category: string;
  items: GalleryItem[];
}

let _items: GalleryItem[] | null = null;
function zhItems(): GalleryItem[] {
  recordGroup('gallery');
  if (!_items) {
    const result = untracked('gallery', () => loadGallery());
    console.log(summarizeGallery(result));
    _items = result.items;
  }
  return _items;
}

export async function getGalleryGroups(lang: string): Promise<GalleryGroup[]> {
  let items = zhItems();
  if (lang !== 'zh-TW') {
    const bySource = new Map(
      (await getAllArticles(lang, 'about')).map((a) => [
        a.translatedFrom?.normalize('NFC'),
        a,
      ]),
    );
    items = items.flatMap((item) => {
      const a = bySource.get(item.key);
      // 中文的圖片描述不放進外語頁
      return a
        ? [
            {
              ...item,
              category: a.category,
              slug: a.slug,
              title: a.title,
              imageAlt: '',
            },
          ]
        : [];
    });
  }
  const collator = new Intl.Collator(lang);
  const unique = dedupeByImage(items);
  return Object.keys(CONTENT_CATEGORY_FOLDERS)
    .map((category) => ({
      category,
      items: unique
        .filter((i) => i.category === category)
        .sort((a, b) => collator.compare(a.title, b.title)),
    }))
    .filter((g) => g.items.length > 0);
}
