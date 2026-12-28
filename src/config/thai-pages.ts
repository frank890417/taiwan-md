// 泰文尚未啟用。靜態頁和語言選單共讀這份清單，避免把任意網址當成已翻譯。
import { getLanguage } from './languages.ts';
import { CONTENT_CATEGORY_FOLDERS } from './categories.mjs';

export const thaiPages = [
  '',
  'search',
  'explore',
  'latest',
  'gallery',
  'timeline',
  'changelog',
  'halls',
] as const;

export function hasThaiPage(path: string) {
  const key = path.replace(/^\/|\/$/g, '');
  return (
    getLanguage('th')?.enabled === true &&
    (thaiPages.some((page) => page === key) ||
      Object.hasOwn(CONTENT_CATEGORY_FOLDERS, key) ||
      /^halls\/[1-4]$/.test(key))
  );
}
