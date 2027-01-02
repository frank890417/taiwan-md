import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Converter } from 'opencc-js';
import { parse } from 'yaml';
import { loadTerminology } from '../../src/utils/terminology-load.mjs';
import {
  dropHints,
  hintExceptions,
  keepHints,
  reviewedHints,
} from './hints.mjs';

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
const solid = new Set(['公交車', '牛逼']);
const toTraditional = Converter({ from: 'cn', to: 'tw' });
// 台灣說法一格常寫好幾個：「吊車尾 / 後段班」「奧步（台語…）」。
const forms = (text) =>
  text
    .replace(/（[^）]*）|\([^)]*\)/g, '')
    .split(/\s*[/、，,；;]\s*/)
    .map((form) => form.trim())
    .filter(Boolean);
// 提示先講詞義：補充欄多半是編輯紀錄（「2026-12-13 支語海巡…」「來源：…」），
// 放最後，也跳過這類段落。
const explain = ({ usageNote, notesBlocks, origin, chinaPath, taiwanPath }) =>
  (
    [
      usageNote,
      origin,
      chinaPath,
      taiwanPath,
      notesBlocks.find((b) => !/^(\d{4}-\d{2}|來源[:：]|誠信標註)/.test(b)),
    ].find(Boolean) || '請對照原句的意思，再決定哪個說法合適。'
  ).slice(0, 180);

export async function dictionary() {
  const entries = await loadTerminology(directory);
  const targets = new Map();
  for (const { chinaClean, taiwan } of entries) {
    if (!targets.has(chinaClean)) targets.set(chinaClean, new Set());
    targets.get(chinaClean).add(taiwan);
  }
  const taiwanWords = new Set(entries.flatMap((e) => forms(e.taiwan)));
  const rules = new Map();
  const hints = new Map();
  // 沒收進來的詞與原因，給建置紀錄和量尺看。
  const skipped = new Map();
  const skip = (from, reason) => {
    if (!skipped.has(from)) skipped.set(from, reason);
  };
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
    if (!['A', 'B'].includes(detection?.severity)) {
      // 沒有 detection 的詞只提示，不換；「接口、端口」這種一格多詞拆開。
      for (const word of from.split(/[、，,]/).map((w) => w.trim())) {
        if (!word || hints.has(word) || skipped.has(word)) continue;
        const traditional = toTraditional(word);
        const reason =
          [...word].length < 2
            ? '單字詞'
            : /^\d+位$/.test(word)
              ? '數字加「位」在台灣最常是數人頭，不是位元'
              : taiwanWords.has(word)
                ? '跟台灣說法同形'
                : traditional !== word && taiwanWords.has(traditional)
                  ? '簡體字形，轉成正體就是台灣說法'
                  : auto_convert === false && !keepHints.has(word)
                    ? '詞條設了 auto_convert: false'
                    : dropHints[word];
        if (reason) {
          skip(word, reason);
          continue;
        }
        hints.set(word, {
          id,
          from: word,
          to,
          replace: false,
          ...(solid.has(word) && { solid: true }),
          exceptions: [
            // 台灣說法本身含這個詞，例如手電筒裡的手電。
            ...[...taiwanWords].filter((t) => t !== word && t.includes(word)),
            ...(hintExceptions[word] || []),
          ],
          note: explain(entry),
        });
      }
      continue;
    }
    if (rules.has(from)) continue;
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
  // 有 detection 的規則優先，同一個詞不再另列提示。提示詞裡含可換的詞時，
  // 換完就是台灣說法的（Google視頻）交給可換規則；換完不對的（視頻會議換成
  // 影片會議）留下提示，長詞優先，就不會只換半個詞。
  const swaps = [...rules.values()]
    .filter((r) => r.replace)
    .sort((a, b) => b.from.length - a.from.length);
  const added = new Set();
  for (const [from, rule] of hints) {
    const swapped = swaps.reduce((s, r) => s.split(r.from).join(r.to), from);
    if (rules.has(from)) skip(from, '已有偵測規則');
    else if (swapped !== from && forms(rule.to).includes(swapped))
      skip(from, '裡面的詞可換，換完就是台灣說法');
    else {
      rules.set(from, rule);
      added.add(from);
    }
  }
  return {
    total: entries.length,
    rules: [...rules.values()],
    hints: added,
    skipped,
    reviewed: new Set([...reviewedHints, ...Object.keys(hintExceptions)]),
  };
}
