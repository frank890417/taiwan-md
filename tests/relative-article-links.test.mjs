import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

import { findRelativeArticleLinks } from '../scripts/tools/check-relative-article-links.mjs';

const articlePaths = new Map([['阿滴', '/people/阿滴/']]);

test('finds actual Markdown links after code blocks and inline examples', () => {
  const body = [
    '-   ```md',
    '    [範例](阿滴.md)',
    '    <!--',
    '    ```',
    '',
    '100. ~~~md',
    '     [範例](阿滴.md)',
    '     ~~~',
    '',
    '<pre>',
    '[範例](阿滴.md)',
    '</pre>',
    '',
    '<div title="[範例](阿滴.md)"></div>',
    '',
    '`[指令](阿滴.md)`、[正文](阿滴.md) 和 [角括號](<阿滴> "連結標題")。',
    '> [引用中的連結](%E9%98%BF%E6%BB%B4.md?key=value#段落)',
  ].join('\n');

  assert.deepEqual(findRelativeArticleLinks(body, articlePaths), [
    { href: '阿滴.md', route: '/people/阿滴/' },
    { href: '阿滴', route: '/people/阿滴/' },
    { href: '%E9%98%BF%E6%BB%B4.md?key=value#段落', route: '/people/阿滴/' },
  ]);
});

test('skips frontmatter, malformed URL escapes, and unrelated destinations', () => {
  const body = [
    '---',
    'description: |',
    '  [欄位](阿滴.md)',
    '---',
    '[無效](阿滴%ZZ) [文件](README.md) ![圖片](阿滴.md)',
    '[遠端](https://example.com/阿滴.md) [站內](/people/阿滴/) [相對路徑](../阿滴)',
    '[錨點](#阿滴) [重名](同名) [正文](阿滴)',
  ].join('\n');
  const routes = new Map([...articlePaths, ['同名', null]]);

  assert.deepEqual(findRelativeArticleLinks(body, routes), [
    { href: '阿滴', route: '/people/阿滴/' },
  ]);
});

test('CLI reports article and route without failing on known links', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'twmd-relative-links-test-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const article = join(temp, 'article.md');
  writeFileSync(
    article,
    '[維基百科](維基百科) 和 [記憶庫](國家文化記憶庫)。\n',
  );
  const script = join(temp, 'check-relative-article-links.mjs');
  symlinkSync(
    resolve('scripts/tools/check-relative-article-links.mjs'),
    script,
  );
  const output = execFileSync(process.execPath, [script, article], {
    encoding: 'utf8',
  });
  assert.match(output, /article\.md:/);
  assert.match(output, /維基百科 → \/technology\/維基百科\//);
  assert.match(output, /國家文化記憶庫 → \/technology\/國家文化記憶庫\//);
});
