// 誤判量尺：node apps/terminology-extension/corpus.mjs
// 拿 knowledge/ 的正體中文正文（台灣人寫的文章）跑一遍擴充的比對，列出「看語境」
// 提示詞在台灣正文裡的命中。命中多代表台灣也這樣說，或常出現在別的詞中間。
// 沒看過的詞命中兩篇以上就以結束碼 1 結束；看過的決定寫在 hints.mjs。
import { readdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dictionary } from './dictionary.mjs';

const createMatcher = createRequire(import.meta.url)('./engine.js');
const root = fileURLToPath(new URL('../../knowledge/', import.meta.url));
// 專門討論兩岸用語的文章會大量引用中國說法，不算台灣用例。
const quoting = new Set([
  '支語誤判學',
  '飲食詞彙錯位',
  '台灣華語的演化',
  '台灣外來語與語言接觸',
  '生活詞彙地圖',
  '台灣口語特色',
]);

const { rules, hints, skipped, reviewed } = await dictionary();
const match = createMatcher(rules);
const found = new Map();
const started = performance.now();
let characters = 0;
// 中文文章在大寫開頭的分類資料夾，小寫的是各語言譯文。
for (const folder of await readdir(root, { withFileTypes: true })) {
  if (!folder.isDirectory() || !/^[A-Z]/.test(folder.name)) continue;
  for (const file of await readdir(root + folder.name)) {
    const title = file.replace(/\.md$/, '');
    if (title === file || quoting.has(title)) continue;
    const text = (await readFile(`${root}${folder.name}/${file}`, 'utf8'))
      .replace(/^---\n[\s\S]*?\n---\n/, '')
      .replace(/https?:\/\/\S+/g, '');
    for (const line of text.split('\n')) {
      characters += line.length;
      if (!match.test(line)) continue;
      for (const { start, end, rule, replace } of match(line)) {
        if (!hints.has(rule.from)) continue;
        const item = found.get(rule.from) ?? {
          hits: 0,
          titles: new Set(),
          at: [],
        };
        item.hits++;
        item.titles.add(title);
        if (item.at.length < 2)
          item.at.push(
            `${title}｜${line.slice(Math.max(0, start - 12), end + 12)}`,
          );
        found.set(rule.from, item);
      }
    }
  }
}
const rows = [...found]
  .map(([word, item]) => ({ word, ...item, reviewed: reviewed.has(word) }))
  .sort((a, b) => b.titles.size - a.titles.size || b.hits - a.hits);
const unseen = rows.filter((row) => !row.reviewed);
const reasons = new Map();
for (const reason of skipped.values())
  reasons.set(reason, (reasons.get(reason) ?? 0) + 1);

console.log(
  `新收的提示詞 ${hints.size} 個；正文 ${characters.toLocaleString()} 字，` +
    `${Math.round(performance.now() - started)} ms。`,
);
console.log(
  `在台灣正文命中的提示詞 ${rows.length} 個，其中沒看過的 ${unseen.length} 個。`,
);
for (const row of unseen)
  console.log(
    `  待看 ${row.word}：${row.titles.size} 篇 ${row.hits} 處　${row.at.join('　')}`,
  );
console.log('沒收進來的詞：');
for (const [reason, count] of [...reasons].sort((a, b) => b[1] - a[1]))
  console.log(`  ${count}　${reason}`);
if (unseen.some((row) => row.titles.size >= 2)) process.exitCode = 1;
