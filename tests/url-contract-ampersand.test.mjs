// 網址裡的 & 在 HTML 屬性與 sitemap XML 裡寫成 &amp;。對賬器要先還原再比，
// 否則檔名帶 & 的文章會被判成死網址、整個部署停下（2026-12-31〈小梅&穿穿〉）。
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

const SCRIPT = resolve('scripts/tools/check-url-contract.mjs');

test('檔名帶 & 的頁面不算死網址', () => {
  const dir = mkdtempSync(join(tmpdir(), 'url-contract-'));
  mkdirSync(join(dir, 'culture/a&b'), { recursive: true });
  const url = 'https://taiwan.md/culture/a&amp;b/';
  writeFileSync(
    join(dir, 'culture/a&b/index.html'),
    `<head><link rel="canonical" href="${url}"></head>`,
  );
  writeFileSync(
    join(dir, 'sitemap-0.xml'),
    `<urlset><url><loc>${url}</loc></url></urlset>`,
  );
  execFileSync(process.execPath, [SCRIPT, dir, '--strict'], { stdio: 'pipe' });
});
