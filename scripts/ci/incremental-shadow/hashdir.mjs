// 用法：node hashdir.mjs <dir> <out.tsv> [排除的頂層目錄,逗號分隔]
import { readdirSync, readFileSync, writeFileSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const [dir, out, ex = ''] = process.argv.slice(2);
const skip = new Set(ex.split(',').filter(Boolean));
const rows = [];
(function walk(d, rel) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const r = rel ? rel + '/' + e.name : e.name;
    if (!rel && skip.has(e.name)) continue;
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p, r);
    else if (e.isFile())
      rows.push(
        createHash('sha1').update(readFileSync(p)).digest('hex') +
          '\t' +
          lstatSync(p).size +
          '\t' +
          r,
      );
  }
})(dir, '');
rows.sort((a, b) => (a.split('\t')[2] < b.split('\t')[2] ? -1 : 1));
writeFileSync(out, rows.join('\n') + '\n');
console.log(`${rows.length} files → ${out}`);
