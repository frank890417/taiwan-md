import { readFileSync, writeFileSync } from 'node:fs';
import { lines } from './layout.mjs';
const terms = JSON.parse(readFileSync('terms.json', 'utf8'));
const set = new Set();
for (const t of terms) {
  const l = lines(t);
  for (const k of ['eyebrow', 'pre', 'big', 'chip', 'foot'])
    for (const c of l[k]) set.add(c);
}
writeFileSync('charset.txt', [...set].join(''));
console.log('charset from rendered strings', set.size);
