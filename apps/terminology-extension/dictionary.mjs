import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { loadTerminology } from '../../src/utils/terminology-load.mjs';

const directory = fileURLToPath(
  new URL('../../data/terminology/', import.meta.url),
);
// 斷詞抓不到的專名與動詞用法，只影響插件，不寫回詞條。
export const extraExceptions = {
  視頻: ['民視頻', '公視頻', '華視頻', '中視頻', '台視頻', '臺視頻', '衛視頻'],
  操作系統: ['操作系統性', '操作系統化', '操作系統設', '操作系統整'],
  // 物理與醫學的 mass，台灣也這樣說。
  質量: ['身體質量', '質量指數', '質量阻尼', '質量與重量', '質量塊'],
  寬帶: ['寬帶涼鞋', '寬帶子', '寬帶狀'],
};
// 後面常接別的字、但本身不會斷錯的詞，不受斷詞影響。
const solid = new Set(['公交車']);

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
      ...(solid.has(from) && { solid: true }),
      exceptions: [
        ...(detection.false_positives || [])
          .map((x) => x.pattern)
          .filter(Boolean),
        ...(extraExceptions[from] || []),
      ],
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
