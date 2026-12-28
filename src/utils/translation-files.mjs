import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { CATEGORY_FOLDERS } from '../config/categories.mjs';

// _translations.json 可能比檔案早到。先按分類列出實際會產頁的譯文，
// 讓建置與開發時的切換選單都不會把缺檔的記錄當成有效網址。
export async function translationFiles(root, languages) {
  const files = new Set();
  for (const lang of languages) {
    for (const folder of Object.values(CATEGORY_FOLDERS)) {
      const names = await readdir(join(root, lang, folder)).catch((err) => {
        if (err.code === 'ENOENT') return [];
        throw err;
      });
      for (const name of names) {
        if (name.endsWith('.md') && !name.startsWith('_'))
          files.add(`${lang}/${folder}/${name}`.normalize('NFC'));
      }
    }
  }
  return files;
}
