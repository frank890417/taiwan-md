// Batch candidates and publish the subset whose context was checked.
// Review candidates with --candidates, then record approved article keys in
// data/terminology-article-review.json. Approval never bypasses the score floor.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { CATEGORY_FOLDERS } from '../../src/config/categories.mjs';
import { articleHref, articleKey } from '../../src/utils/article-url.mjs';
import { loadTerminology } from '../../src/utils/terminology-load.mjs';

const minimumScore = 20;
const maxDocumentFrequency = 80;
const maxArticles = 3;
const stopWords = new Set(['台灣', '資料', '開始', '報導', '直接', '不會']);
const segmenter = new Intl.Segmenter('zh-TW', { granularity: 'word' });
const normalize = (value) =>
  String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .trim();

const terms = await loadTerminology(resolve('data/terminology'));
const variantsByTerm = new Map(
  terms.map(({ id, taiwan }) => [
    id,
    [...new Set(taiwan.split(/[/、]/).map(normalize))].filter(
      (word) => [...word].length >= 2 && !stopWords.has(word),
    ),
  ]),
);
const variants = [...new Set([...variantsByTerm.values()].flat())];
const hits = new Map(variants.map((word) => [word, []]));
const documents = new Map();

function searchableText(markdown) {
  // Strip footnote definitions (including continuations) and inline references
  // before lexing, so reference labels can never become searchable prose.
  const clean = markdown
    .replace(
      /^ {0,3}\[\^[^\]\n]+\]:[^\n]*(?:\n(?: {4}|\t)[^\n]*|\n(?=\n(?: {4}|\t)))*/gm,
      '',
    )
    .replace(/\[\^[^\]\n]+\]/g, '');
  const headings = [];
  const paragraphs = [];
  let excludedDepth = 0;
  const plain = (tokens = []) =>
    tokens
      .map((token) => {
        if (['image', 'html', 'codespan'].includes(token.type)) return '';
        return token.tokens ? plain(token.tokens) : (token.text ?? '');
      })
      .join('');
  for (const token of marked.lexer(clean)) {
    if (token.type === 'heading') {
      if (
        /^(?:參考(?:資料|文獻|來源|書目)|資料來源|延伸閱讀|註釋|腳註|references|sources)\s*[:：]?$/i.test(
          token.text.trim(),
        )
      ) {
        excludedDepth = excludedDepth
          ? Math.min(excludedDepth, token.depth)
          : token.depth;
        continue;
      }
      if (excludedDepth && token.depth > excludedDepth) continue;
      excludedDepth = 0;
      headings.push(plain(token.tokens));
    } else if (!excludedDepth && token.type === 'paragraph') {
      paragraphs.push(plain(token.tokens));
    }
  }
  return {
    headings: normalize(headings.join('\n')),
    body: normalize(paragraphs.join('\n')),
  };
}

function countWords(text) {
  let boundaries;
  return (word) => {
    if (!text.includes(word)) return 0;
    boundaries ??= new Set([
      ...Array.from(segmenter.segment(text), ({ index }) => index),
      text.length,
    ]);
    let count = 0;
    for (
      let start = text.indexOf(word);
      start !== -1;
      start = text.indexOf(word, start + word.length)
    ) {
      if (boundaries.has(start) && boundaries.has(start + word.length)) count++;
    }
    return count;
  };
}

for (const [category, folder] of Object.entries(CATEGORY_FOLDERS)) {
  const dir = join('knowledge', folder);
  for (const file of (await readdir(dir)).sort()) {
    if (file.startsWith('_') || !file.endsWith('.md')) continue;
    const slug = basename(file, '.md').normalize('NFC');
    const { data, content } = matter(await readFile(join(dir, file), 'utf8'));
    if (data.draft === true) continue;
    const key = articleKey('zh-TW', category, slug);
    const title = data.title || slug;
    documents.set(key, { title, href: articleHref('zh-TW', category, slug) });
    const tags = new Set(
      (Array.isArray(data.tags) ? data.tags : []).map(normalize),
    );
    const { headings, body } = searchableText(content);
    const countTitle = countWords(normalize(title));
    const countHeading = countWords(headings);
    const countBody = countWords(body);
    for (const word of variants) {
      const structure =
        20 * Number(countTitle(word) > 0) +
        20 * Number(tags.has(word)) +
        12 * Number(countHeading(word) > 0);
      const frequency = countBody(word);
      if (structure || frequency)
        hits.get(word).push({ key, structure, frequency });
    }
  }
}

const review = JSON.parse(
  await readFile('data/terminology-article-review.json', 'utf8'),
);
const index = {};
for (const term of terms) {
  const scores = new Map();
  for (const word of variantsByTerm.get(term.id)) {
    const matches = hits.get(word);
    if (matches.length > maxDocumentFrequency) continue;
    const idf = Math.log((documents.size + 1) / (matches.length + 1));
    for (const { key, structure, frequency } of matches) {
      const tfidf = frequency === 0 ? 0 : (1 + Math.log(frequency)) * idf;
      const score = structure + tfidf;
      if (score >= minimumScore && score > (scores.get(key) ?? 0))
        scores.set(key, score);
    }
  }
  const candidates = [...scores].sort(
    ([a, sa], [b, sb]) => sb - sa || (a < b ? -1 : 1),
  );
  if (process.argv.includes('--candidates') && candidates.length) {
    console.log(JSON.stringify({ id: term.id, term: term.taiwan, candidates }));
  }
  const approved = Object.hasOwn(review, term.id) ? review[term.id] : [];
  const articles = candidates
    .filter(([key]) => approved.includes(key))
    .slice(0, maxArticles)
    .map(([key]) => documents.get(key));
  if (articles.length)
    Object.defineProperty(index, term.id, {
      value: articles,
      enumerable: true,
    });
}

const covered = Object.keys(index).length;
console.error(
  `[terminology-articles] ${documents.size} 篇文章，${covered}/${terms.length} 個正式詞條有延伸閱讀（${((100 * covered) / terms.length).toFixed(2)}%）`,
);
if (!process.argv.includes('--candidates')) {
  await writeFile(
    'src/data/terminology-articles.json',
    JSON.stringify(index, null, 2) + '\n',
  );
}
