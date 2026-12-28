// 從網站總覽產生 App 內建詞庫。更新內容時跑 node --experimental-strip-types apps/ios/tools/seed-terminology.mjs。
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { loadTerminologyOverview } from '../../../src/utils/terminology-load.mjs';
import {
  scrubTermField,
  scrubTermNotes,
} from '../../../src/utils/terminology-wording.ts';

const terms = await loadTerminologyOverview(
  fileURLToPath(new URL('../../../data/terminology/', import.meta.url)),
);
const text = (value) => String(value ?? '').trim();
const snapshot = terms.map(({ file, taiwan, china, data }) => {
  const etymology = data.etymology ?? {};
  return {
    id: file.replace(/\.yaml$/, ''),
    taiwan,
    china: china === taiwan ? '' : china,
    hongkong: text(data.display?.hongkong).replace(/^[—–-]$/, ''),
    english: text(data.english),
    origin: scrubTermField(text(etymology.origin)),
    taiwanPath: scrubTermField(text(etymology.taiwan_path)),
    chinaPath: scrubTermField(text(etymology.china_path)),
    forkPoint: scrubTermField(text(etymology.fork_point)),
    forkCause: scrubTermField(text(etymology.fork_cause)),
    example: text(data.usage?.example),
    note: text(data.usage?.note || data.usage?.exceptions),
    notes: scrubTermNotes(text(data.notes)),
  };
});
if (snapshot.length === 0) throw new Error('總覽沒有可打包的詞條');
await writeFile(
  new URL('../App/Resources/Data/terminology.json', import.meta.url),
  '[\n' +
    snapshot.map((term) => '  ' + JSON.stringify(term)).join(',\n') +
    '\n]\n',
);
console.log(`用語保存：打包 ${snapshot.length} 筆總覽詞條`);
