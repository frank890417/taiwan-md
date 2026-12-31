// 用法：node scripts/tools/check-relative-article-links.mjs <文章.md...> | --all
// 使用文章渲染器共用的 Markdown lexer，只提示可能誤用中文篇名的連結。
import { existsSync, globSync, readFileSync, realpathSync } from 'node:fs';
import { basename, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { CATEGORY_FOLDERS } from '../../src/config/categories.mjs';
import { ENABLED_LANGUAGE_CODES } from '../../src/config/languages.mjs';
import { marked } from '../../src/utils/marked-cjk.mjs';

const KNOWLEDGE = fileURLToPath(new URL('../../knowledge/', import.meta.url));
const FRONTMATTER = /^\uFEFF?---[ \t]*\r?\n(?:[^\n]*\n)*?---[ \t]*(?:\r?\n|$)/;
const HAN = /\p{Script=Han}/u;

function listArticles(root, folder) {
  return globSync(`${folder}/[!_]*.md`, { cwd: root });
}

function buildTitleIndex() {
  const titles = new Map();
  for (const [category, folder] of Object.entries(CATEGORY_FOLDERS)) {
    for (const file of listArticles(KNOWLEDGE, folder)) {
      const title = basename(file, '.md');
      if (HAN.test(title)) {
        titles.set(title, titles.has(title) ? null : `/${category}/${title}/`);
      }
    }
  }
  return titles;
}

export function findRelativeArticleLinks(markdown, articlePaths) {
  const findings = [];
  const tokens = marked.lexer(markdown.replace(FRONTMATTER, ''));
  marked.walkTokens(tokens, (token) => {
    if (token.type !== 'link') return;
    const href = token.href;
    // Only a single path segment can match a Chinese article filename.
    const [segment] = href.split(/[?#]/, 1);
    if (/[/\\:]/.test(segment)) return;
    let title;
    try {
      title = decodeURIComponent(segment).replace(/\.md$/, '');
    } catch (error) {
      // Ignore invalid URL escapes and surface unexpected failures.
      if (!(error instanceof URIError)) throw error;
      return;
    }
    const route = articlePaths.get(title);
    if (route) findings.push({ href, route });
  });
  return findings;
}

function main(args) {
  const scanAll = args.length === 1 && args[0] === '--all';
  if (
    !scanAll &&
    (!args.length ||
      args.some((file) => file.startsWith('-') || !file.endsWith('.md')))
  ) {
    console.error(
      '用法：node scripts/tools/check-relative-article-links.mjs <文章.md...> | --all',
    );
    process.exitCode = 2;
    return;
  }

  const articlePaths = buildTitleIndex();
  const files = scanAll
    ? [
        ...Object.values(CATEGORY_FOLDERS).flatMap((folder) =>
          listArticles(KNOWLEDGE, folder),
        ),
        ...ENABLED_LANGUAGE_CODES.filter((lang) => lang !== 'zh-TW').flatMap(
          (lang) =>
            Object.values(CATEGORY_FOLDERS).flatMap((folder) =>
              listArticles(KNOWLEDGE, `${lang}/${folder}`),
            ),
        ),
      ]
        .sort()
        .map((file) => resolve(KNOWLEDGE, file))
    : args;

  let total = 0;
  let affectedFiles = 0;
  for (const file of files) {
    const findings = findRelativeArticleLinks(
      readFileSync(file, 'utf8'),
      articlePaths,
    );
    if (findings.length) affectedFiles += 1;
    for (const { href, route } of findings) {
      process.stdout.write(
        `${relative(process.cwd(), file)}: ${href} → ${route}\n`,
      );
      total += 1;
    }
  }
  process.stdout.write(
    `相對篇名連結：${total} 處，${affectedFiles} 篇文章。上列為中文路徑，請核對文章語版的網址。\n`,
  );
}

if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  main(process.argv.slice(2));
}
