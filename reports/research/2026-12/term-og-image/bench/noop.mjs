import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
const root =
  '/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8';
const t0 = performance.now();
const { loadTerminology } = await import(
  root + '/src/utils/terminology-load.mjs'
);
const { lines } = await import('./layout.mjs');
const entries = await loadTerminology(resolve(root, 'data/terminology'));
const t1 = performance.now();
const m = {};
for (const e of entries) {
  const tp = e.taiwan.split(/\s*\/\s*/)[0];
  m[e.id] = createHash('sha1')
    .update(
      JSON.stringify(
        lines({ china: e.chinaClean, taiwan: tp, bucket: 'evidenced' }),
      ),
    )
    .digest('hex')
    .slice(0, 12);
}
const t2 = performance.now();
console.log(
  `no-op incremental check: load yaml ${(t1 - t0).toFixed(0)}ms + hash ${entries.length} entries ${(t2 - t1).toFixed(0)}ms`,
);
const txt = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="100%" height="100%" fill="#1a1a2e"/><g fill="#fff" font-family="Noto Sans TC" font-weight="700"><text x="72" y="92" font-size="28" opacity=".65">用語保存計畫 ・ 兩岸用語對照</text><text x="72" y="255" font-size="44" fill="#cbd5e1">中國說「寫字樓」，台灣說</text><text x="72" y="430" font-size="150">辦公大樓</text><text x="72" y="574" font-size="28" opacity=".65">taiwan.md/terminology</text></g></svg>`;
console.log('text-based SVG (no outlines) bytes:', Buffer.byteLength(txt));
