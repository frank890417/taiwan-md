#!/usr/bin/env node
// compare-search-index.mjs — 比對兩份搜尋索引產物（兩個資料夾裡的
// search-minisearch*.json 與 search-index.json）。
//
// 用法：node scripts/tools/compare-search-index.mjs <舊資料夾> <新資料夾> [--queries=300]
//
// 每個檔依序檢查：
//   1. 逐位元組相同 → IDENTICAL
//   2. 不同的話：拿掉 documentIds（文件編號）後結構是否完全相同，
//      而且新舊編號是不是同一個對應（同一筆文件、編號只差一個固定位移）
//   3. 兩份各自載入 MiniSearch，跑一組查詢（從文件標題、描述取的中文雙字詞與
//      英文詞），每個查詢的結果順序、網址、分數都要一樣
// 任何一檔在 2、3 不過 → 結束碼 1。
//
// 由來：2026-12-03 搜尋索引快取把每語言 shard 的編號改成各自從 0 起
// （scripts/core/build-search-index.mjs），要證明搜尋結果的內容與排序沒變。

import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import MiniSearch from 'minisearch';

const [oldDir, newDir] = process.argv
  .slice(2)
  .filter((a) => !a.startsWith('--'));
const qArg = process.argv.find((a) => a.startsWith('--queries='));
const QUERIES_PER_FILE = qArg ? Number(qArg.split('=')[1]) : 300;
if (!oldDir || !newDir) {
  console.error(
    '用法：compare-search-index.mjs <舊資料夾> <新資料夾> [--queries=300]',
  );
  process.exit(2);
}

// 跟 build-search-index.mjs 與 Layout.astro 同一組設定
const OPTIONS = {
  idField: 'id',
  fields: ['title_bigram', 'desc_bigram', 'tags_bigram'],
  storeFields: ['t', 'd', 'u', 'tags', 'lang', 'c', 'm'],
  tokenize: (text) => text.split(/\s+/).filter(Boolean),
  searchOptions: {
    boost: { title_bigram: 6, tags_bigram: 4, desc_bigram: 2 },
    prefix: true,
  },
};

const isCJK = (ch) => /[㐀-鿿豈-﫿぀-ヿ가-힣]/.test(ch);
function queryFrom(text, k) {
  const s = String(text || '')
    .toLowerCase()
    .normalize('NFKC');
  const chars = [...s];
  const cjk = [];
  for (let i = 0; i + 1 < chars.length; i++) {
    if (isCJK(chars[i]) && isCJK(chars[i + 1]))
      cjk.push(chars[i] + chars[i + 1]);
  }
  if (cjk.length) return cjk.slice(k % 3, (k % 3) + 2).join(' ');
  const words = s.match(/[\p{L}\p{N}]{3,}/gu) || [];
  return words.slice(k % 2, (k % 2) + 1).join(' ');
}

function withoutIds(obj) {
  const { documentIds, ...rest } = obj;
  return JSON.stringify(rest);
}

const files = (await readdir(oldDir))
  .filter((f) => /^search-(minisearch.*|index)\.json$/.test(f))
  .sort();
let failed = 0;
for (const f of files) {
  let a, b;
  try {
    [a, b] = await Promise.all([
      readFile(join(oldDir, f)),
      readFile(join(newDir, f)),
    ]);
  } catch (e) {
    console.log(`MISSING  ${f}: ${e.message}`);
    failed++;
    continue;
  }
  if (a.equals(b)) {
    console.log(`IDENTICAL ${f}`);
    continue;
  }
  if (f === 'search-index.json') {
    console.log(`DIFFERENT ${f}（純陣列備援檔不該有差異）`);
    failed++;
    continue;
  }
  const A = JSON.parse(a.toString('utf-8'));
  const B = JSON.parse(b.toString('utf-8'));
  const restSame = withoutIds(A) === withoutIds(B);
  const shortIds = Object.keys(A.documentIds);
  const offsets = new Set(
    shortIds.map((k) => A.documentIds[k] - B.documentIds[k]),
  );
  const sameKeys =
    shortIds.length === Object.keys(B.documentIds).length &&
    shortIds.every((k) => k in B.documentIds);
  const idsOk = sameKeys && offsets.size === 1;

  const ma = MiniSearch.loadJSON(a.toString('utf-8'), OPTIONS);
  const mb = MiniSearch.loadJSON(b.toString('utf-8'), OPTIONS);
  const stored = Object.values(A.storedFields);
  let queries = 0;
  let mismatch = null;
  let totalHits = 0;
  for (let k = 0; k < QUERIES_PER_FILE && stored.length; k++) {
    const doc = stored[Math.floor((k * stored.length) / QUERIES_PER_FILE)];
    const q = queryFrom(k % 2 ? doc.d : doc.t, k);
    if (!q) continue;
    queries++;
    const ra = ma.search(q, { prefix: true });
    const rb = mb.search(q, { prefix: true });
    totalHits += ra.length;
    const sa = JSON.stringify(ra.map((r) => [r.u, r.score]));
    const sb = JSON.stringify(rb.map((r) => [r.u, r.score]));
    if (sa !== sb) {
      mismatch = q;
      break;
    }
  }
  const ok = restSame && idsOk && !mismatch;
  if (!ok) failed++;
  console.log(
    `${ok ? 'SAME-EXCEPT-IDS' : 'DIFFERENT'} ${f}: 拿掉編號後${restSame ? '相同' : '不同'}；` +
      `編號位移 ${[...offsets].slice(0, 3).join('/')}${idsOk ? '（固定）' : '（不固定）'}；` +
      `${queries} 個查詢、共 ${totalHits} 筆結果${mismatch ? `，查詢「${mismatch}」結果不同` : '，順序與分數全同'}`,
  );
}
console.log(
  failed ? `\n${failed} 個檔不一致` : `\n${files.length} 個檔全部通過`,
);
process.exit(failed ? 1 : 0);
