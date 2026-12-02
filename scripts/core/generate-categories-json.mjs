#!/usr/bin/env node
/**
 * generate-categories-json.mjs — 從 src/config/categories.mjs 產生 src/config/categories.json
 *
 * 為什麼要有 json：分類表的單一真相是 categories.mjs，但 Python 與 shell 工具讀不了 ES module。
 * 它們改讀這份 json（Python 經 scripts/tools/lib/categories.py，shell 經 node／python 一行讀）。
 * json 進 git，Python 工具不必先跑 node；兩份是否一致由 tests/shared-foundations.test.mjs
 * 每次 PR 檢查（比解析後的物件，不比位元組，prettier 會重排空白）。
 *
 * 用法：
 *   node scripts/core/generate-categories-json.mjs          # 重寫 json
 *   node scripts/core/generate-categories-json.mjs --check  # 只比對，不一致 exit 1
 *
 * 改分類的流程：改 categories.mjs → 跑本腳本 → 兩份一起 commit。
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CATEGORY_FOLDERS,
  CONTENT_CATEGORY_FOLDERS,
} from '../../src/config/categories.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = resolve(ROOT, 'src/config/categories.json');

export function buildCategoriesJson() {
  return {
    _generated:
      '由 scripts/core/generate-categories-json.mjs 從 src/config/categories.mjs 產生，勿手改',
    categoryFolders: { ...CATEGORY_FOLDERS },
    contentCategoryFolders: { ...CONTENT_CATEGORY_FOLDERS },
  };
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  const expected = buildCategoriesJson();
  if (process.argv.includes('--check')) {
    const actual = existsSync(OUT)
      ? JSON.parse(readFileSync(OUT, 'utf-8'))
      : null;
    // 鍵的順序也算：Python 與 shell 照 json 順序走資料夾
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      console.error(
        '❌ src/config/categories.json 跟 categories.mjs 不一致。跑 node scripts/core/generate-categories-json.mjs 重產後一起 commit。',
      );
      process.exit(1);
    }
    console.log('✅ categories.json 與 categories.mjs 一致');
  } else {
    writeFileSync(OUT, JSON.stringify(expected, null, 2) + '\n');
    console.log(`✅ 寫入 ${OUT}`);
  }
}
