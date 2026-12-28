import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { loadTerminology } from '../../src/utils/terminology-load.mjs';

const directory = fileURLToPath(
  new URL('../../data/terminology/', import.meta.url),
);
export async function dictionary() {
  const entries = await loadTerminology(directory);
  const targets = new Map();
  for (const { chinaClean, taiwan } of entries) {
    if (!targets.has(chinaClean)) targets.set(chinaClean, new Set());
    targets.get(chinaClean).add(taiwan);
  }
  const rules = new Map();
  for (const entry of entries) {
    const {
      file,
      id,
      chinaClean: from,
      taiwan: to,
      usageNote,
      notes,
      origin,
    } = entry;
    const { detection, auto_convert } = parse(
      await readFile(directory + file, 'utf8'),
    );
    if (!['A', 'B'].includes(detection?.severity) || rules.has(from)) continue;
    const replace =
      detection.severity === 'A' &&
      auto_convert !== false &&
      targets.get(from).size === 1 &&
      /^[\p{Script=Han}]+$/u.test(to) &&
      !to.startsWith('無對應') &&
      !['內存', '地鐵站', '煤氣'].includes(from);
    rules.set(from, {
      id,
      from,
      to,
      replace,
      exceptions: (detection.false_positives || [])
        .map((x) => x.pattern)
        .filter(Boolean),
      note: (
        usageNote ||
        notes ||
        origin ||
        '請對照原句的意思，再決定哪個說法合適。'
      ).slice(0, 180),
    });
  }
  return { total: entries.length, rules: [...rules.values()] };
}
