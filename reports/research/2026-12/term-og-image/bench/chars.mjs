import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
const root =
  '/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8';
const { loadTerminology } = await import(
  root + '/src/utils/terminology-load.mjs'
);
const W = await import(root + '/src/utils/terminology-wording.ts');
const entries = await loadTerminology(resolve(root, 'data/terminology'));
const out = entries.map((e) => {
  const s = W.scrubTermField;
  const f = {
    origin: s(e.origin),
    taiwanPath: s(e.taiwanPath),
    chinaPath: s(e.chinaPath),
    forkPoint: s(e.forkPoint),
    forkCause: s(e.forkCause),
    usageExample: s(e.usageExample),
    usageNote: s(e.usageNote),
  };
  const tp = e.taiwan.split(/\s*\/\s*/)[0];
  const tShort = tp.replace(/（[^）]*）|\([^)]*\)/g, '').trim() || tp;
  return {
    id: e.id,
    china: e.chinaClean,
    taiwan: tShort,
    bucket: W.termWordingBucket(e.forkKey, W.hasTermEvidence(f)),
    fork: e.forkKey,
  };
});
writeFileSync('terms.json', JSON.stringify(out));
const UI =
  '用語保存計畫兩岸對照中國說台灣說兩岸都用比較常說正在分歧有人回報來源待查證查證中這個詞是支語嗎？台灣怎麼說「」，。、・→' +
  'Taiwan.md taiwan.md/terminology 0123456789';
const chars = new Set(UI);
for (const t of out) for (const c of t.china + t.taiwan) chars.add(c);
writeFileSync('charset.txt', [...chars].join(''));
console.log(
  'terms',
  out.length,
  'charset',
  chars.size,
  'longest taiwan(after strip)',
  Math.max(...out.map((t) => [...t.taiwan].length)),
  'longest china',
  Math.max(...out.map((t) => [...t.china].length)),
);
