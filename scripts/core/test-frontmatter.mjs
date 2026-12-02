/**
 * Frontmatter YAML validation for Taiwan.md
 *
 * Scans all .md files in knowledge/ and validates:
 * - YAML parses without error (gray-matter)
 * - Required fields exist: title, description, date, tags
 * - tags is an array (not string)
 * - date is a valid date
 * - No duplicate slugs within a category
 * - File naming conventions (no spaces in en/, lowercase)
 *
 * Run: node scripts/test-frontmatter.mjs
 * Exit 1 = validation failed (block commit/deploy)
 */

import { CATEGORY_FOLDERS } from '../../src/config/categories.mjs';
import { readdir, readFile } from 'node:fs/promises';
import { resolve, join, basename } from 'node:path';
import matter from 'gray-matter';
import { ALL_LANGUAGE_CODES } from '../../src/config/languages.mjs';

const KNOWLEDGE = resolve(process.cwd(), 'knowledge');
// 分類資料夾：src/config/categories.mjs；Resources 不是文章分類，只在這裡補
const CATEGORIES = [...Object.values(CATEGORY_FOLDERS), 'Resources'];
const LANGS = ALL_LANGUAGE_CODES.map((code) => (code === 'zh-TW' ? '' : code));

const STRICT = process.argv.includes('--strict');
const CI_MODE = process.argv.includes('--ci');
const STAGED_MODE = process.argv.includes('--staged');
// Default: YAML parse errors are hard errors, missing fields are warnings
// --strict: everything is an error
// --ci: only validate changed files (git diff HEAD~1)
// --staged: only validate staged files (git diff --cached, for pre-commit hook)

let errors = [];
let warnings = [];
let totalFiles = 0;
let passedFiles = 0;

// In CI/staged mode, get list of changed .md files in knowledge/
let changedFiles = null;
// Explicit-file mode (2026-07-05): TWMD_VALIDATE_FILES = 白/換行分隔的 knowledge/ 路徑。
// PR frontmatter gate 用這條——workflow 自己算好精確的 PR changed-file 清單（3-dot
// merge-base + fork fallback）餵進來，比讓本檔自己 git diff 準（避開「main 領先」的
// 2-dot 誤判，per .github/workflows/pr-review.yml PR #582 post-mortem）。優先於 --ci/--staged。
const EXPLICIT_FILES = process.env.TWMD_VALIDATE_FILES;
if (process.env.TWMD_VALIDATE_FILES_JSON !== undefined) {
  const manifest = JSON.parse(
    await readFile(process.env.TWMD_VALIDATE_FILES_JSON, 'utf8'),
  );
  const files = Array.isArray(manifest) ? manifest : manifest.all_kn;
  if (
    !Array.isArray(files) ||
    files.some(
      (f) =>
        typeof f !== 'string' ||
        !f.startsWith('knowledge/') ||
        !f.endsWith('.md'),
    )
  ) {
    throw new Error('Invalid explicit-file JSON manifest');
  }
  changedFiles = new Set(files);
} else if (EXPLICIT_FILES !== undefined) {
  changedFiles = new Set(
    EXPLICIT_FILES.split(/[\s\n]+/)
      .map((f) => f.trim())
      .filter((f) => f && f.startsWith('knowledge/') && f.endsWith('.md')),
  );
  if (changedFiles.size === 0) {
    console.log(
      '🔍 Explicit-file mode: no knowledge/ .md paths in TWMD_VALIDATE_FILES, skipping.\n',
    );
    process.exit(0);
  }
  console.log(
    `🔍 Explicit-file mode: validating ${changedFiles.size} PR file(s)\n`,
  );
} else if (CI_MODE || STAGED_MODE) {
  try {
    const { execFileSync } = await import('node:child_process');
    const ciBase = process.env.TWMD_DIFF_BASE || 'HEAD~1';
    const args = STAGED_MODE
      ? [
          'diff',
          '--cached',
          '--name-only',
          '-z',
          '--diff-filter=ACMR',
          '--',
          'knowledge/',
        ]
      : [
          'diff',
          '--name-only',
          '-z',
          '--diff-filter=ACMR',
          ciBase,
          '--',
          'knowledge/',
        ];
    const diff = execFileSync('git', args, { encoding: 'utf8' });
    changedFiles = new Set(diff.split('\0').filter(Boolean));
    const mode = STAGED_MODE ? 'Staged' : 'CI';
    if (changedFiles.size === 0) {
      console.log(
        `🔍 ${mode} mode: no knowledge/ .md files changed, skipping.\n`,
      );
      process.exit(0);
    }
    console.log(`🔍 ${mode} mode: checking ${changedFiles.size} file(s)\n`);
  } catch {
    console.error('Could not get git diff; validation cannot be skipped.');
    process.exit(1);
  }
}

// ── Helpers ──

function isValidDate(val) {
  if (!val) return false;
  const d = new Date(val);
  return !isNaN(d.getTime());
}

function isArrayOfStrings(val) {
  return Array.isArray(val) && val.every((v) => typeof v === 'string');
}

// ── Title format rules removed 2026-05-04 SSOT Phase 10 ──
//
// Migrated to scripts/tools/lib/article_health/checks/frontmatter_title.py
// (see PR migrating Phases 3-7).
//
// Pre-commit hook now calls `article-health.py --profile=pre-commit` which
// includes `frontmatter-title` plugin. JS-side validation here keeps
// frontmatter STRUCTURAL checks (YAML parse, required fields, dup slugs,
// tags type, date validity, English filename convention, translatedFrom).
//
// Title-format CONTENT checks (vague adjectives / half-width punct /
// People colon sandwich / length) are now Python-only.
//
// Parity tests in tests/article_health/test_frontmatter_title_parity.py
// guarded the swap during Phases 3-9 (verified the JS and Python
// implementations agreed on 8 fixture titles before this rip).

// ── Scan ──

for (const lang of LANGS) {
  const languageDir = lang ? join(KNOWLEDGE, lang) : KNOWLEDGE;
  const allowedCategories = new Set(
    CATEGORIES.map((name) => name.toLowerCase()),
  );
  let actualCategories = [];
  try {
    actualCategories = (await readdir(languageDir, { withFileTypes: true }))
      .filter(
        (entry) =>
          entry.isDirectory() &&
          allowedCategories.has(entry.name.toLowerCase()),
      )
      .map((entry) => entry.name);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  for (const cat of actualCategories) {
    const dir = lang ? join(KNOWLEDGE, lang, cat) : join(KNOWLEDGE, cat);
    let files;
    try {
      files = (await readdir(dir)).filter(
        (f) => f.endsWith('.md') && !f.startsWith('_'),
      );
    } catch {
      // Category doesn't exist for this language — OK
      continue;
    }

    const slugs = new Map(); // slug → filename (duplicate detection)

    for (const file of files) {
      const filePath = join(dir, file);
      const relPath = lang
        ? `knowledge/${lang}/${cat}/${file}`
        : `knowledge/${cat}/${file}`;
      const label = lang ? `${lang}/${cat}/${file}` : `${cat}/${file}`;
      const slug = basename(file, '.md');

      // In CI mode, skip unchanged files
      if (changedFiles && !changedFiles.has(relPath)) continue;

      totalFiles++;

      // 1. Read & parse YAML
      let fm;
      try {
        const raw = await readFile(filePath, 'utf-8');
        const parsed = matter(raw);
        fm = parsed.data;
      } catch (err) {
        // YAML parse errors are always critical — they crash getStaticPaths
        errors.push(
          `${label}: YAML parse error — ${err.message.split('\n')[0]}`,
        );
        continue;
      }

      // 2. Required fields (warnings in relaxed mode, errors in strict)
      const report = STRICT ? (m) => errors.push(m) : (m) => warnings.push(m);
      if (!fm.title || typeof fm.title !== 'string') {
        report(`${label}: missing or invalid 'title'`);
      }
      // Title-format content checks now in article-health.py
      // `frontmatter-title` plugin; see SSOT Phase 10 strip note above.
      if (!fm.description || typeof fm.description !== 'string') {
        report(`${label}: missing or invalid 'description'`);
      }
      if (!fm.date) {
        report(`${label}: missing 'date'`);
      } else if (!isValidDate(fm.date)) {
        errors.push(`${label}: invalid date '${fm.date}'`);
      }
      if (!fm.tags) {
        warnings.push(`${label}: missing 'tags' (should be an array)`);
      } else if (!isArrayOfStrings(fm.tags)) {
        errors.push(
          `${label}: 'tags' must be an array of strings, got ${typeof fm.tags}: ${JSON.stringify(fm.tags).slice(0, 80)}`,
        );
      }

      // subcategory check（2026-04-25 β7 新增，2026-05-04 promoted to HARD
      // per user request — missing subcategory breaks knowledge-graph
      // clustering + Hub navigation, so block instead of grandfather）
      // - zh-TW（default lang）: 強制必填 → 用 docs/taxonomy/SUBCATEGORY.md 對應分類
      // - 翻譯檔：跳過（subcategory 在原文 SSOT 已定義）
      // - About 分類：免（沒有 subcategory 概念）
      // - _Hub.md / _ 開頭檔案：filter 已排除，不會到這
      if (!lang && cat !== 'About' && !fm.subcategory) {
        errors.push(
          `${label}: missing 'subcategory' (見 docs/taxonomy/SUBCATEGORY.md 對應 ${cat} 子分類表)`,
        );
      }

      if (
        lang &&
        (!fm.translatedFrom || typeof fm.translatedFrom !== 'string')
      ) {
        errors.push(
          `${label}: missing or invalid 'translatedFrom' (例如 'Music/原中文檔名.md')`,
        );
      }

      // 譯文的分類目錄要跟 translatedFrom 指的中文原文同一個（2026-10-01
      // semiont-heartbeat 新增，LESSONS translation-gates-check-a-file-against-
      // itself-never-against-its-source）。其他檢查都只驗譯文跟自己一致：三個
      // 投稿 PR 把譯文放進錯的分類目錄、frontmatter category 卻寫對，CI 全綠；
      // 照原路徑合併，該語言會多一篇分在錯分類的重複檔。存量 en×4／es×1 是
      // 投稿者照抄的範本，同一個 commit 一起搬回原位。
      if (lang && typeof fm.translatedFrom === 'string') {
        const sourceCat = fm.translatedFrom.split('/')[0];
        if (sourceCat && sourceCat.toLowerCase() !== cat.toLowerCase()) {
          errors.push(
            `${label}: 放在 ${cat}/，但中文原文 '${fm.translatedFrom}' 在 ${sourceCat}/——譯文要放進跟原文同一個分類目錄（knowledge/${lang}/${sourceCat}/${file}）`,
          );
        }
      }

      // 3. Duplicate slug detection
      if (slugs.has(slug)) {
        errors.push(
          `${label}: duplicate slug '${slug}' (also: ${slugs.get(slug)})`,
        );
      }
      slugs.set(slug, file);

      // 4. English file naming convention
      if (lang === 'en' && /[A-Z]/.test(slug) && slug !== slug.toLowerCase()) {
        warnings.push(`${label}: English slug has uppercase characters`);
      }

      // 5. Tags copy-paste detection (different title but identical tags to another file — heuristic)
      // Skipped for now: needs cross-file comparison after scan

      passedFiles++;
    }
  }
}

// Explicit paths must be consumed by the validator, never silently skipped.
if (changedFiles) {
  const eligible = [...changedFiles].filter(
    (f) => f.endsWith('.md') && !basename(f).startsWith('_'),
  );
  if (totalFiles !== eligible.length)
    errors.push(
      `Selected ${eligible.length} article(s), scanned ${totalFiles}; check paths/category registry`,
    );
}

// ── Report ──

console.log(`\n📋 Frontmatter validation: ${totalFiles} files scanned\n`);

if (warnings.length > 0) {
  console.log(`⚠️  ${warnings.length} warning(s):`);
  warnings.slice(0, 20).forEach((w) => console.log(`   - ${w}`));
  if (warnings.length > 20)
    console.log(`   ... and ${warnings.length - 20} more`);
  console.log('');
}

if (errors.length > 0) {
  console.log(`🔴 ${errors.length} error(s):`);
  errors.slice(0, 30).forEach((e) => console.log(`   - ${e}`));
  if (errors.length > 30) console.log(`   ... and ${errors.length - 30} more`);
  console.log(
    `\n❌ Frontmatter validation FAILED (${errors.length} errors in ${totalFiles} files)`,
  );
  process.exit(1);
} else {
  console.log(
    `✅ Frontmatter validation passed: ${passedFiles}/${totalFiles} files OK${warnings.length ? ` (${warnings.length} warnings)` : ''}`,
  );
}
