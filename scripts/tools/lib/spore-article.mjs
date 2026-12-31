// 發文圖的文字來源：knowledge/ 的 frontmatter，並跟線上那一版核對。
import { globSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { FOLDER_TO_CATEGORY } from '../../../src/config/categories.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

/** 網址 /category/slug/ → knowledge/ 的檔案。別名與譯文不收，發文圖一律從中文原文出。 */
export function readArticle(pathname) {
  const [cat, slug] = decodeURIComponent(pathname).split('/').filter(Boolean);
  const folder = Object.keys(FOLDER_TO_CATEGORY).find(
    (f) => FOLDER_TO_CATEGORY[f] === cat,
  );
  const file = globSync(`${REPO}/knowledge/${folder}/*.md`).find((f) =>
    f.normalize('NFC').endsWith(`/${slug?.normalize('NFC')}.md`),
  );
  if (!folder || !file)
    throw new Error(`knowledge/ 找不到 ${cat}/${slug}（要給中文網址路徑）`);
  return matter(readFileSync(file, 'utf8')).data;
}

/** 發布圖要跟線上那一版同字：線上還是舊文字就代表部署還沒到。 */
export async function assertLive(page, { title, desc }) {
  const live = await page.evaluate(() => ({
    title: document.querySelector('.hero-title')?.textContent ?? '',
    desc: document.querySelector('meta[name="description"]')?.content ?? '',
  }));
  const flat = (x) => x.replace(/\s+/g, '');
  if (title && flat(live.title) !== flat(title))
    throw new Error(
      `線上標題跟 knowledge/ 不同，先等部署：「${live.title.trim()}」`,
    );
  if (desc && live.desc && flat(live.desc) !== flat(desc))
    throw new Error('線上說明跟 knowledge/ 不同，先等部署');
}

/** 在頁面裡量真字寬，回傳 { serif, sans }：字串 → em。 */
export async function measure(page, title, desc) {
  const em = await page.evaluate(
    async ([t, s]) => {
      await document.fonts.load('400 30px "Noto Sans TC"', s);
      const c = document.createElement('canvas').getContext('2d');
      const widths = (font, text) => {
        c.font = font;
        return Object.fromEntries(
          [...new Set(text)].map((x) => [x, c.measureText(x).width / 100]),
        );
      };
      return {
        serif: widths(
          `600 100px 'rixingsong-semibold','Noto Serif TC',serif`,
          t,
        ),
        sans: widths(`400 100px 'Noto Sans TC',sans-serif`, s),
      };
    },
    [title, desc],
  );
  return Object.fromEntries(
    Object.entries(em).map(([k, m]) => [
      k,
      (s) => [...s].reduce((n, c) => n + (m[c] ?? 1), 0),
    ]),
  );
}
