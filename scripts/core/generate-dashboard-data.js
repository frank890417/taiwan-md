#!/usr/bin/env node
/**
 * Taiwan.md Dashboard Data Generator
 * Generates dashboard JSON data at build time from knowledge base SSOT.
 *
 * Usage: node scripts/generate-dashboard-data.js
 */

import { CATEGORY_FOLDERS } from '../../src/config/categories.mjs';
import fs from 'fs';
import { keyCoverage, coverage } from './lib/dashboard-coverage.mjs';
import { loadCensusMedia, mediaFields } from './lib/dashboard-media.mjs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { LANGUAGES } from '../../src/config/languages.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const GH_TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';

// GitHub repo stats (stars/forks) for the dashboard-vitals SSOT. https + token
// (匿名也能跑，rate-limited). 2026-06-13: was scattered in update-stats.sh via
// the `gh` CLI (no auth in CI → set -e abort → stats.json went None → about
// showed 0+). Folding it into the dashboard SSOT generator with soft-fail
// preserve makes stars/forks as reliable as the contributor count.
function fetchRepoStats() {
  return new Promise((resolve) => {
    const opts = {
      hostname: 'api.github.com',
      path: '/repos/frank890417/taiwan-md',
      headers: {
        'User-Agent': 'taiwan-md-dashboard/1.0',
        Accept: 'application/vnd.github+json',
      },
    };
    if (GH_TOKEN) opts.headers.Authorization = `Bearer ${GH_TOKEN}`;
    https
      .get(opts, (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          try {
            const j = JSON.parse(data);
            if (typeof j.stargazers_count === 'number')
              resolve({ stars: j.stargazers_count, forks: j.forks_count ?? 0 });
            else resolve(null);
          } catch {
            resolve(null);
          }
        });
      })
      .on('error', () => resolve(null));
  });
}

// Path configuration
const PROJECT_ROOT = path.join(__dirname, '../..');
const KNOWLEDGE_DIR = path.join(PROJECT_ROOT, 'knowledge');
const OUTPUT_DIR = path.join(PROJECT_ROOT, 'public/api');
const EDITORIAL_PATH = path.join(
  PROJECT_ROOT,
  'docs',
  'editorial',
  'EDITORIAL.md',
);
const QUALITY_BASELINE_PATH = path.join(
  PROJECT_ROOT,
  'scripts',
  'tools',
  '.quality-baseline.json',
);
// 2026-05-01 γ-late2：3-state truth source（fresh / stale / missing / orphan）
// 由 scripts/tools/lang-sync/status.py 產出；prebuild 鏈或 lang-sync run 時更新
const TRANSLATION_STATUS_PATH = path.join(
  KNOWLEDGE_DIR,
  '_translation-status.json',
);
// 暫不翻清單（OBSERVER-QUEUE #147 B）：{ articles: { 'Category/中文檔名.md': 'slug' } }，
// 不分語言。翻譯 summary 用它把 missing 拆成 onHold（刻意暫不翻）跟 missingActionable。
const SLUG_HOLD_PATH = path.join(KNOWLEDGE_DIR, '_slug-hold.json');

// dashboard-translations.json 頂層 definitions：每個 summary 欄位一句人話定義
// （定義／分母／單位）。2026-12-19 口徑校正時補上，前端與 llms.txt 讀數以這份為準。
export const TRANSLATION_DEFINITIONS = Object.freeze({
  zhTotal: `這個語言用的分母：knowledge/ 底下 ${Object.keys(CATEGORY_FOLDERS).length} 個分類資料夾的中文文章篇數，跟 dashboard-vitals.json 的 totalArticles 同一個數（不含 knowledge/resources/ 的資源頁）；zh-TW 那列是原文本身。單位：篇。`,
  total:
    '已經有譯文的篇數，等於 fresh＋metadataStale＋stale，不分新舊。單位：篇。',
  fresh:
    '譯文記錄的中文來源版本跟現在的中文版一致，而且腳註數、長度比例、佔位符殘留三道檢查都過，判為最新。單位：篇。',
  metadataStale:
    '中文版之後有改，但只改了文末延伸閱讀、參考資料這類尾段，正文沒變；譯文正文仍可用，只差尾段。單位：篇。',
  stale:
    '中文正文改過，或譯文少了腳註、被截斷、殘留未還原的佔位符、缺來源版本紀錄，需要重翻。單位：篇。',
  missing:
    '這個語言還沒有譯文的中文文章篇數，包含刻意暫不翻的（見 onHold）。單位：篇。',
  onHold:
    'missing 裡面列在 knowledge/_slug-hold.json 暫不翻清單的篇數（投稿先以進化中狀態上站，查核完才翻；清單不分語言）。單位：篇。',
  missingActionable: 'missing 減 onHold：可以翻、但還沒翻的篇數。單位：篇。',
  percentage:
    '覆蓋率，等於 total ÷ zhTotal × 100，只要有譯文就算、不分新舊。單位：%（小數一位）。',
  freshPct:
    '嚴格最新率，等於 fresh ÷ zhTotal × 100。單位：%（小數一位）。但書：版本對得上不代表內文完整，另有一批譯文缺章仍判為最新（待決）。',
  bodyFreshPct:
    '正文可用率，等於（fresh＋metadataStale）÷ zhTotal × 100，尾段落後但正文仍有效的也算。單位：%（小數一位）。',
  deficit:
    'zhTotal 減 total，距離每篇都有譯文還差幾篇；有翻譯狀態檔時等於 missing。單位：篇。',
  orphan:
    '中文原文已經不在、譯文還留著的篇數，直接取自 _translation-status.json 的全庫統計。單位：篇。',
});

/**
 * 讀暫不翻清單，回傳中文路徑 Set（'Category/中文檔名.md'）。讀不到回空 Set（soft-fail）。
 */
function loadSlugHoldSet(holdPath = SLUG_HOLD_PATH) {
  if (!fs.existsSync(holdPath)) return new Set();
  try {
    const raw = JSON.parse(fs.readFileSync(holdPath, 'utf8'));
    return new Set(Object.keys(raw?.articles || {}));
  } catch (e) {
    console.warn(
      `⚠️  Failed to parse _slug-hold.json: ${e.message} — onHold 一律算 0`,
    );
    return new Set();
  }
}

/**
 * 翻譯四態 summary（有 _translation-status.json 時用）。
 *
 * 分母只算 zhScope（本產生器自己掃的 14 個分類中文文章，跟 totalArticles／matrix／
 * missing 清單同一個母體），不直接搬 status.py 的 _meta.summary——status.py 掃
 * knowledge/*\/*.md，會多算 knowledge/resources/ 的資源頁，兩邊 totalZh 因此對不上
 * （2026-12-19：1455 vs 1453）。
 *
 * @param {object} p
 * @param {Map<string, Record<string, boolean>>} p.zhScope  中文路徑 → { lang: 譯文檔是否存在 }
 * @param {Record<string, any>} p.statusByArticle  _translation-status.json byArticle
 * @param {Record<string, any>|null} p.statusSummary  _translation-status.json _meta.summary（只拿 orphan）
 * @param {Set<string>} p.holdSet  暫不翻清單
 * @param {string[]} p.langs
 * @returns {{ summary: Record<string, object>, notInStatus: string[] }}
 */
export function buildTranslationSummary({
  zhScope,
  statusByArticle,
  statusSummary,
  holdSet,
  langs,
}) {
  const zhTotal = zhScope.size;
  const pct = (n) =>
    zhTotal > 0 ? parseFloat(((n / zhTotal) * 100).toFixed(1)) : 0;
  // 中文新文章還沒進狀態檔（status.py 沒重跑）：沒譯文算 missing，有譯文但不知新舊
  // 保守算 stale，並列在 scope.notInStatusFile 讓人看得見。
  const notInStatus = [...zhScope.keys()].filter((p) => !statusByArticle[p]);
  const summary = {};
  for (const lang of langs) {
    let fresh = 0;
    let metadataStale = 0;
    let stale = 0;
    let miss = 0;
    let onHold = 0;
    for (const [zhPath, translations] of zhScope) {
      const entry = statusByArticle[zhPath];
      const status = entry
        ? entry.translations?.[lang]?.status || 'missing'
        : translations?.[lang]
          ? 'stale'
          : 'missing';
      if (status === 'fresh') fresh++;
      else if (status === 'metadata-stale') metadataStale++;
      else if (status === 'missing') {
        miss++;
        if (holdSet.has(zhPath)) onHold++;
      } else stale++;
    }
    // total = fresh + metadata-stale + stale（所有已存在翻譯）
    const total = fresh + metadataStale + stale;
    summary[lang] = {
      total,
      percentage: pct(total),
      fresh,
      metadataStale, // 三色 widget 中色 (yellow): body valid + metadata changed
      stale, // 三色 widget 紅色 (red): true body drift, needs re-translate
      missing: miss,
      orphan: statusSummary?.[lang]?.orphan || 0,
      // deficit = 距 zh 完全覆蓋還差幾篇
      deficit: Math.max(0, zhTotal - total),
      // freshPct = 嚴格 fresh%（仍然作為 strict 真實健康度）
      freshPct: pct(fresh),
      // bodyFreshPct = effective 健康度（fresh + metadata-stale，body 仍 valid）
      bodyFreshPct: pct(fresh + metadataStale),
      onHold,
      missingActionable: miss - onHold,
      zhTotal,
    };
  }
  return { summary, notInStatus };
}

// 心臟「流量格」誠實化（reports/fortnight-deep-review-2026-09-05.md §2.5 / §4.2 E1）：
// articlesLast7Days／30Days 量的是「進庫存量」，投稿 PR 併入跟 Taiwan.md 自己走完
// REWRITE 產線寫完的文章不分。這支從 ARTICLE-DONE-LOG.md 的完成紀錄（Taiwan.md 自產
// 產線 SSOT，只有自己走完 pipeline 才會登記）算出自產篇數，讓「量的所有進庫文章」跟
// 「量自己做了什麼」分開顯示——不動 heartScore 公式，只加 metrics 欄位。
const ARTICLE_DONE_LOG_PATH = path.join(
  PROJECT_ROOT,
  'docs/semiont/ARTICLE-DONE-LOG.md',
);

/**
 * 從 ARTICLE-DONE-LOG.md 抓「### {標題} — YYYY-MM-DD ... 完成」這種 entry
 * 標題行的日期，回傳落在 [since, now] 窗口內的 entry 數。
 * 讀不到檔案或格式跑掉時回 0（soft-fail，不讓心臟分數生成整支掛掉）。
 */
function countSelfProducedSince(sinceDateStr, nowDateStr) {
  let text;
  try {
    text = fs.readFileSync(ARTICLE_DONE_LOG_PATH, 'utf8');
  } catch {
    return 0;
  }
  let count = 0;
  for (const line of text.split('\n')) {
    if (!line.startsWith('### ')) continue;
    if (!line.includes('完成')) continue; // 排除範本行與非完成類標題
    const m = line.match(/—\s*(\d{4}-\d{2}-\d{2})/);
    if (!m) continue;
    const dateStr = m[1];
    if (dateStr >= sinceDateStr && dateStr <= nowDateStr) count++;
  }
  return count;
}

// PascalCase category directories (zh-TW SSOT)
// 依字母排序，跟舊表同一個順序（dashboard 各表照這個順序列）
const CATEGORIES = Object.values(CATEGORY_FOLDERS).sort();

// Translation language directories — sourced from registry so adding a
// language only requires editing src/config/languages.json.
const TRANSLATION_LANGS = LANGUAGES.filter((l) => !l.isDefault).map(
  (l) => l.code,
);

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// ---------------------------------------------------------------------------
// Frontmatter parser (follows generate-api.js pattern)
// ---------------------------------------------------------------------------
function parseFrontmatter(content) {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {}, body: content };
  }

  const frontmatterText = match[1];
  const body = match[2];
  const frontmatter = {};

  const lines = frontmatterText.split('\n');
  let currentKey = null;
  let multiLineArray = null;

  for (const line of lines) {
    const trimmed = line.trim();

    // Multi-line YAML array item (lines starting with "  - ")
    if (multiLineArray !== null && /^\s+-\s+/.test(line)) {
      let val = line.replace(/^\s+-\s+/, '').trim();
      val = val.replace(/^['"]|['"]$/g, '');
      multiLineArray.push(val);
      continue;
    } else if (multiLineArray !== null) {
      // End of multi-line array
      frontmatter[currentKey] = multiLineArray;
      multiLineArray = null;
      currentKey = null;
    }

    if (!trimmed || trimmed.startsWith('#')) continue;

    const colonIndex = trimmed.indexOf(':');
    if (colonIndex === -1) continue;

    const key = trimmed.slice(0, colonIndex).trim();
    let value = trimmed.slice(colonIndex + 1).trim();

    // Empty value after colon -> start multi-line array
    if (value === '' || value === '') {
      currentKey = key;
      multiLineArray = [];
      continue;
    }

    // Remove quotes
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    // Handle inline array [tag1, tag2]
    if (Array.isArray(value)) {
      // already coerced
    } else if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map((v) => v.trim().replace(/['"]/g, ''))
        .filter((v) => v.length > 0);
    } else if (value === 'true' || value === 'false') {
      // YAML boolean coercion (was treating these as truthy strings, breaking
      // lastHumanReview: false detection — fix 2026-05-04 audit)
      value = value === 'true';
    }

    frontmatter[key] = value;
  }

  // Close any open multi-line array
  if (multiLineArray !== null && currentKey !== null) {
    frontmatter[currentKey] = multiLineArray;
  }

  return { frontmatter, body };
}

// ---------------------------------------------------------------------------
// Word count (Chinese characters count as 1 word each)
// ---------------------------------------------------------------------------
function countWords(text) {
  // Remove markdown syntax
  const plain = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/#+\s/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/^>\s*/gm, '')
    .replace(/[-*_]{3,}/g, '')
    .trim();

  let count = 0;

  // Chinese/CJK characters each count as 1 word
  const cjkMatches = plain.match(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g);
  if (cjkMatches) count += cjkMatches.length;

  // Non-CJK text: split by whitespace for English/other words
  const nonCjk = plain.replace(
    /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g,
    ' ',
  );
  const words = nonCjk
    .split(/\s+/)
    .filter((w) => w.length > 0 && /[a-zA-Z0-9]/.test(w));
  count += words.length;

  return count;
}

// ---------------------------------------------------------------------------
// Git helpers — batch cache (1 exec for all files, not N×2)
// ---------------------------------------------------------------------------
let _gitCache = null;

function buildGitCache() {
  if (_gitCache) return _gitCache;
  _gitCache = new Map();

  // Threshold: commits touching more than this many knowledge/ files are
  // considered "batch fixes" (format corrections, bulk link repairs, etc.)
  // and should NOT count as "last modified" for the Activity Feed.
  const BATCH_THRESHOLD = 50;

  try {
    const logOutput = execSync(
      'git log -z --name-only --format="COMMIT|%H|%aI|%an|%s" -- "knowledge/"',
      { cwd: PROJECT_ROOT, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 },
    );

    // --- Pass 1: parse all commits and their files ---
    const commits = []; // { hash, date, author, files: string[] }
    let cur = null;

    for (let token of logOutput.split('\0')) {
      token = token.replace(/^\n+/, '').trim();
      if (!token) continue;

      if (token.startsWith('COMMIT|')) {
        if (cur) commits.push(cur);
        const parts = token.split('|');
        cur = {
          hash: parts[1] || '',
          date: parts[2] || '',
          author: parts[3] || '',
          subject: parts[4] || '',
          files: [],
        };
      } else if (
        cur &&
        token.startsWith('knowledge/') &&
        token.endsWith('.md')
      ) {
        cur.files.push(token);
      }
    }
    if (cur) commits.push(cur);

    // --- Pass 2: build per-file cache, skipping batch commits for lastModified ---
    // Batch = touches many files AND is not a content rewrite
    const BATCH_SUBJECT_OK = /rewrite:|feat\(|feat:/i; // these are real content changes
    const batchHashes = new Set();
    for (const c of commits) {
      if (c.files.length > BATCH_THRESHOLD) {
        batchHashes.add(c.hash);
      } else if (c.files.length > 5 && !BATCH_SUBJECT_OK.test(c.subject)) {
        // 5-50 files: only skip if subject looks like batch fix/heal/evolve/cross-link
        batchHashes.add(c.hash);
      }
    }

    for (const c of commits) {
      const isBatch = batchHashes.has(c.hash);
      for (const file of c.files) {
        const key = path.resolve(PROJECT_ROOT, file);
        let entry = _gitCache.get(key);
        if (!entry) {
          entry = {
            lastModified: isBatch ? '' : c.date, // defer if batch
            commitHash: isBatch ? '' : c.hash.slice(0, 8),
            commitSubject: isBatch ? '' : c.subject,
            revisionCount: 0,
            contributors: [],
          };
          _gitCache.set(key, entry);
        } else if (!entry.lastModified && !isBatch) {
          // Fill in from the first non-batch commit
          entry.lastModified = c.date;
          entry.commitHash = c.hash.slice(0, 8);
          entry.commitSubject = c.subject;
        }
        // Always count revisions and contributors (batch or not)
        entry.revisionCount += 1;
        if (c.author && !entry.contributors.includes(c.author)) {
          entry.contributors.push(c.author);
        }
      }
    }
  } catch (e) {
    console.error('Git cache error:', e.message);
  }
  return _gitCache;
}

// 心臟「新進庫」與「有更新」分開量（2026-10-11 self-evolve，LESSONS
// `heart-counts-heals-as-contributed-births` vc=3，神經迴路同名條）：
// articlesLast7Days 用 lastModified 過濾，巡邏修補一篇就算一篇「近七天文章」，
// 10-02→10-08 三輪讀數 8→15→30→41 而同窗口 zh 新增檔案 0 篇。這裡用
// `--diff-filter=A -M` 取每個 zh 路徑真正被加進庫的日期（改名不算出生），
// 只加 metrics 欄位與一格不計分的影子分數，heartScore 公式不動（閾值屬 🔒，留哲宇）。
let _addedCache = null;
function buildAddedCache() {
  if (_addedCache) return _addedCache;
  _addedCache = new Map();
  try {
    const out = execSync(
      'git log -z -M --diff-filter=A --name-only --format="COMMIT|%aI" -- "knowledge/"',
      { cwd: PROJECT_ROOT, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 },
    );
    let date = '';
    for (let token of out.split('\0')) {
      token = token.replace(/^\n+/, '').trim();
      if (!token) continue;
      if (token.startsWith('COMMIT|')) {
        date = token.split('|')[1] || '';
        continue;
      }
      const m = token.match(/^knowledge\/([A-Z][A-Za-z]+)\/[^/]+\.md$/);
      if (!m || !CATEGORIES.includes(m[1])) continue;
      const base = path.basename(token);
      if (base.startsWith('_')) continue;
      // git log 新到舊：同一路徑刪了又加回時，留最新那次出生
      if (!_addedCache.has(token)) _addedCache.set(token, date.slice(0, 10));
    }
    for (const rel of [..._addedCache.keys()]) {
      if (!fs.existsSync(path.join(PROJECT_ROOT, rel))) _addedCache.delete(rel);
    }
  } catch (e) {
    console.error('Added-date cache error:', e.message);
  }
  return _addedCache;
}

function countAddedSince(sinceDateStr) {
  let n = 0;
  for (const d of buildAddedCache().values()) if (d && d >= sinceDateStr) n++;
  return n;
}

// 跟 heartScore 同一組門檻，套在「新進庫」上。只印不計分。
function shadowHeartScore(n) {
  if (n > 10) return 90;
  if (n > 5) return 70;
  if (n > 2) return 50;
  return 30;
}

function getGitInfo(filePath) {
  const resolved = path.resolve(filePath);
  return (
    buildGitCache().get(resolved) || {
      lastModified: '',
      commitHash: '',
      revisionCount: 0,
      contributors: [],
    }
  );
}

// ---------------------------------------------------------------------------
// Slug derivation from Chinese filename
// ---------------------------------------------------------------------------
// MUST preserve original case — Astro's [category]/[slug].astro uses
// `basename(file, '.md')` which preserves case. Lowercasing here produced
// broken dashboard links (TikTok → tiktok, Dcard → dcard, 台灣YouBike →
// 台灣youbike, etc.). Bug fix 2026-04-15 γ session: 32 files had uppercase
// in filename, ~20 were driving a significant chunk of the CF 404 rate.
// See PR #517 (Link1515) who identified the symptom.
function deriveSlug(fileName) {
  // fileName without .md extension
  return fileName
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9\u4e00-\u9fff\u3400-\u4dbf-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// ---------------------------------------------------------------------------
// Quality score cache (from quality-scan --json)
// ---------------------------------------------------------------------------
function loadQualityScores() {
  const scores = new Map();
  try {
    if (fs.existsSync(QUALITY_BASELINE_PATH)) {
      const data = JSON.parse(fs.readFileSync(QUALITY_BASELINE_PATH, 'utf8'));
      for (const f of data.files || []) {
        // f.file is like "People/郭婞淳.md" — match by filename
        scores.set(f.file, { score: f.score, reasons: f.reasons || '' });
      }
    }
  } catch (e) {
    console.error('Quality baseline load error:', e.message);
  }
  return scores;
}

// ---------------------------------------------------------------------------
// Scan zh-TW articles (SSOT)
// ---------------------------------------------------------------------------
function getZhTwArticles() {
  const articles = [];

  for (const category of CATEGORIES) {
    const categoryDir = path.join(KNOWLEDGE_DIR, category);
    if (!fs.existsSync(categoryDir)) continue;

    const files = fs.readdirSync(categoryDir);
    for (const file of files) {
      if (!file.endsWith('.md') || file.startsWith('_')) continue;
      const fullPath = path.join(categoryDir, file);
      const stat = fs.statSync(fullPath);
      if (!stat.isFile()) continue;

      articles.push({
        filePath: fullPath,
        relativePath: `${category}/${file}`,
        category: category.toLowerCase(),
        fileName: file,
      });
    }
  }

  return articles;
}

// ---------------------------------------------------------------------------
// Build translation lookup: lang -> Set of zh-TW relative paths that have translations
// ---------------------------------------------------------------------------
function buildTranslationMap() {
  const map = {}; // { lang: Set<relativePath> }

  for (const lang of TRANSLATION_LANGS) {
    const translatedFromSet = new Set();
    const langDir = path.join(KNOWLEDGE_DIR, lang);
    if (!fs.existsSync(langDir)) {
      map[lang] = translatedFromSet;
      continue;
    }

    for (const category of CATEGORIES) {
      const categoryDir = path.join(langDir, category);
      if (!fs.existsSync(categoryDir)) continue;

      const files = fs.readdirSync(categoryDir);
      for (const file of files) {
        if (!file.endsWith('.md') || file.startsWith('_')) continue;
        const fullPath = path.join(categoryDir, file);

        try {
          const content = fs.readFileSync(fullPath, 'utf8');
          const { frontmatter } = parseFrontmatter(content);

          if (frontmatter.translatedFrom) {
            translatedFromSet.add(frontmatter.translatedFrom);
          }
        } catch {
          // skip unreadable files
        }
      }
    }

    map[lang] = translatedFromSet;
  }

  return map;
}

// ---------------------------------------------------------------------------
// Count translation files per category per language (for matrix)
// ---------------------------------------------------------------------------
function countTranslationsByCategory() {
  const counts = {}; // { lang: { category: number } }

  for (const lang of TRANSLATION_LANGS) {
    counts[lang] = {};
    const langDir = path.join(KNOWLEDGE_DIR, lang);
    if (!fs.existsSync(langDir)) continue;

    for (const category of CATEGORIES) {
      const categoryDir = path.join(langDir, category);
      if (!fs.existsSync(categoryDir)) continue;

      const files = fs
        .readdirSync(categoryDir)
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'));
      counts[lang][category.toLowerCase()] = files.length;
    }
  }

  return counts;
}

// ---------------------------------------------------------------------------
// body-internal-links — 正文站內連結密度 (mirrors
// scripts/tools/lib/article_health/checks/body_internal_links.py, INFO-level
// plugin shipped 2026-09-05 per 哲宇拍板 OBSERVER-QUEUE #39 選 A「先量起來」)
// ---------------------------------------------------------------------------
// 正文 = body 扣掉「## 延伸閱讀」/「**延伸閱讀**：」或「## 參考資料」之後的
// 內容（互鏈幾乎都堆在文末延伸閱讀，而讀者滑不到那裡——6/14 埋點證實），
// 再扣掉腳註定義行 `[^N]: ...`（來源清單，不是內文連結）。同一把尺見 python
// plugin docstring；這裡是 JS 鏡像版（同檔案已有 hasOverview/hasReading/
// fnCount 走一樣的「lightweight inline mirror」慣例，見上方註解）。
const _RE_BIL_FURTHER = /^(?:##\s*延伸閱讀|\*\*延伸閱讀\*\*\s*[：:])/m;
const _RE_BIL_REFS = /^##\s*參考資料/m;
const _RE_BIL_FN_DEF = /^\[\^[^\]]+\]:.*$/gm;
const _RE_BIL_WIKILINK = /\[\[([^\]|\n]+?)(?:\|[^\]\n]+)?\]\]/g;
const _RE_BIL_MD_LINK = /\]\(\/([a-z0-9-]+)\/([^)\s#?]+?)\/?\)/g;
const _RE_BIL_CJK = /[一-鿿㐀-䶿]/g;
const _KNOWN_CATEGORIES_LOWER = new Set(CATEGORIES.map((c) => c.toLowerCase()));

function computeBodyInternalLinks(body) {
  const furtherM = body.match(_RE_BIL_FURTHER);
  const refsM = body.match(_RE_BIL_REFS);
  const cutoffs = [furtherM?.index, refsM?.index].filter(
    (i) => i !== undefined,
  );
  const cutoff = cutoffs.length ? Math.min(...cutoffs) : body.length;
  const main = body.slice(0, cutoff).replace(_RE_BIL_FN_DEF, '');

  const wikiCount = [...main.matchAll(_RE_BIL_WIKILINK)].length;
  let mdCount = 0;
  for (const m of main.matchAll(_RE_BIL_MD_LINK)) {
    if (_KNOWN_CATEGORIES_LOWER.has(m[1])) mdCount++;
  }
  const count = wikiCount + mdCount;
  const cjk = (main.match(_RE_BIL_CJK) || []).length;
  const density = cjk > 0 ? Math.round((count / cjk) * 1000 * 100) / 100 : 0;
  return { count, density, zero: count === 0 };
}

// ---------------------------------------------------------------------------
// EDITORIAL.md last modified date
// ---------------------------------------------------------------------------
function getEditorialLastModified() {
  try {
    const result = execSync(
      `git log -1 --format="%aI" -- docs/editorial/EDITORIAL.md`,
      {
        cwd: PROJECT_ROOT,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
      },
    );
    return result.trim() ? new Date(result.trim()) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const now = new Date();

  // Build translation lookup
  const translationMap = buildTranslationMap();

  // Load quality scores cache
  const qualityScores = loadQualityScores();

  // 封面／圖片／資訊模組讀數：join 普查儀器（prebuild 鏈裡排在本腳本前面）的
  // dashboard-census.json media。讀不到就全部填 null（未知），不落成 none / 0。
  const censusMedia = loadCensusMedia(
    path.join(OUTPUT_DIR, 'dashboard-census.json'),
  );
  if (!censusMedia) {
    console.warn(
      '⚠️  dashboard-census.json 不存在或沒有 media，文章的封面／圖片／模組欄位全部填 null（未知）',
    );
  }

  // Get all zh-TW articles
  const rawArticles = getZhTwArticles();

  // Process each article
  const articles = [];
  // 中文路徑 → { lang: 譯文檔是否存在 }；跟 articles 同一批（同一個 try 裡填），
  // 翻譯 summary 的分母就是 zhScope.size === articles.length。不放進 article 物件，
  // 免得多一個欄位進 dashboard-articles.json。
  const zhScope = new Map();
  for (const raw of rawArticles) {
    try {
      const content = fs.readFileSync(raw.filePath, 'utf8');
      const { frontmatter, body } = parseFrontmatter(content);

      const fileName = raw.fileName.replace(/\.md$/, '');
      const tags = Array.isArray(frontmatter.tags)
        ? frontmatter.tags
        : frontmatter.tags
          ? [frontmatter.tags]
          : [];

      const translations = {};
      for (const lang of TRANSLATION_LANGS) {
        translations[lang] = translationMap[lang].has(raw.relativePath);
      }

      const slug = frontmatter.slug || deriveSlug(fileName);
      const gitInfo = getGitInfo(raw.filePath);
      const revision = gitInfo.revisionCount;
      const commitHash = gitInfo.commitHash;
      const commitSubject = gitInfo.commitSubject || '';
      const lastModified = gitInfo.lastModified
        ? gitInfo.lastModified.slice(0, 10)
        : null;

      const wordCount = countWords(body);
      // 2026-08-04 fix: YAML 字串 'false'（~109 檔歷史變體）先前走 truthy 分支
      // 被誤算成已審核；統一收斂成 boolean。
      const lastHumanReview =
        frontmatter.lastHumanReview === true ||
        frontmatter.lastHumanReview === 'true';
      // 查證狀態三態（reports/design-curation-tier-2026-08-04.md）：
      // 'verified' | 'incubating' | null（一般文章）
      const curation =
        frontmatter.curation === 'verified' ||
        frontmatter.curation === 'incubating'
          ? frontmatter.curation
          : null;
      const featured =
        frontmatter.featured === true || frontmatter.featured === 'true';
      const tagCount = tags.length;
      const lastVerified = frontmatter.lastVerified || null;

      // Health score (0-100)
      let verifiedRecency = 365; // default: old
      if (lastVerified) {
        const verifiedDate = new Date(lastVerified);
        verifiedRecency = Math.floor(
          (now - verifiedDate) / (1000 * 60 * 60 * 24),
        );
      }
      const healthScore = Math.round(
        Math.min(wordCount / 3000, 1) * 25 +
          (lastHumanReview ? 25 : 0) +
          Math.min((revision || 0) / 5, 1) * 15 +
          (verifiedRecency <= 30 ? 15 : verifiedRecency <= 90 ? 10 : 5) +
          Math.min((tagCount || 0) / 5, 1) * 10 +
          (featured ? 10 : 0),
      );

      // Quality score from cached quality-scan baseline (keys are lowercase)
      const qKey = raw.relativePath.toLowerCase();
      const qData = qualityScores.get(qKey);
      const qualityScore = qData ? qData.score : 0; // 0 = passed (not in flagged list)

      // Format check (lightweight inline — mirrors format-check.sh core checks)
      const hasOverview =
        />\s*\*\*30\s*秒概覽|^## 30 秒概覽|>\s*\*\*30-Second Overview/m.test(
          body,
        );
      const hasReading = /^\*\*延伸閱讀\*\*/m.test(body);
      const hasRefHeading = /^## 參考資料/m.test(body);
      const fnCount = (body.match(/^\[\^[0-9a-zA-Z_-]+\]:/gm) || []).length;
      const formatIssues =
        (hasOverview ? 0 : 1) +
        (hasReading ? 0 : 1) +
        (fnCount > 0 && !hasRefHeading ? 1 : 0);
      // 0 = pass, 1 = warn, 2-3 = fail

      // body-internal-links — 2026-09-05 OBSERVER-QUEUE #39「先量起來」
      const bodyInternalLinks = computeBodyInternalLinks(body);

      articles.push({
        title: frontmatter.title || fileName,
        slug,
        category: raw.category,
        subcategory: frontmatter.subcategory || null,
        date: frontmatter.date || null,
        lastModified,
        lastVerified,
        lastHumanReview,
        curation,
        featured,
        wordCount,
        tagCount,
        tags,
        translations,
        revision,
        commitHash,
        commitSubject,
        description: frontmatter.description || '',
        healthScore,
        qualityScore,
        formatIssues,
        hasOverview,
        hasReading,
        fnCount,
        bodyInternalLinks: bodyInternalLinks.count,
        bodyInternalLinksZero: bodyInternalLinks.zero,
        ...mediaFields(censusMedia, raw.relativePath),
      });
      zhScope.set(raw.relativePath, translations);
    } catch (err) {
      console.error(`Error processing ${raw.filePath}: ${err.message}`);
    }
  }

  if (censusMedia) {
    const unknown = articles.filter((a) => a.cover === null).length;
    if (unknown > 0) {
      console.warn(
        `⚠️  ${unknown} 篇文章在 dashboard-census.json media 裡查不到，媒體欄位填 null（未知）`,
      );
    }
  }

  // Sort by lastModified descending (most recently changed first)
  articles.sort((a, b) => {
    if (!a.lastModified && !b.lastModified) return 0;
    if (!a.lastModified) return 1;
    if (!b.lastModified) return -1;
    return b.lastModified.localeCompare(a.lastModified);
  });

  // =========================================================================
  // dashboard-articles.json
  // =========================================================================
  // 保持 array 格式（backward compat for CLI + dashboard）。timestamp 共用
  // dashboard-vitals.json 的 lastUpdated（同批生成）。
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'dashboard-articles.json'),
    JSON.stringify(articles, null, 2),
    'utf8',
  );

  // =========================================================================
  // dashboard-vitals.json
  // =========================================================================
  // body-internal-links 全站彙總 — 2026-09-05 OBSERVER-QUEUE #39「先量起來」。
  // percentile() 用最近排序索引法（跟 python 端 reports/internal-links-top50
  // 產生腳本同一套算法，兩邊數字才能對得上）。
  function _percentile(sortedArr, p) {
    if (sortedArr.length === 0) return 0;
    const idx = Math.min(
      Math.floor(sortedArr.length * p),
      sortedArr.length - 1,
    );
    return sortedArr[idx];
  }
  const bilCounts = articles
    .map((a) => a.bodyInternalLinks)
    .sort((a, b) => a - b);
  const bodyInternalLinksSummary = {
    zero_count: articles.filter((a) => a.bodyInternalLinksZero).length,
    total: articles.length,
    median: _percentile(bilCounts, 0.5),
    p25: _percentile(bilCounts, 0.25),
  };

  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const sevenDaysStr = sevenDaysAgo.toISOString().slice(0, 10);
  const thirtyDaysStr = thirtyDaysAgo.toISOString().slice(0, 10);

  const articlesLast7Days = articles.filter(
    (a) => a.lastModified && a.lastModified >= sevenDaysStr,
  ).length;
  const articlesLast30Days = articles.filter(
    (a) => a.lastModified && a.lastModified >= thirtyDaysStr,
  ).length;

  // 自產 vs 投稿拆分（§2.5 / §4.2 E1）：articlesLast7Days／30Days 是「進庫存量」，
  // 不分投稿併入跟自己走完產線。selfProduced = ARTICLE-DONE-LOG 登記數；
  // contributed = 存量扣掉自產，不小於 0（避免 log 漏登記時出現負數）。
  const todayStr = now.toISOString().slice(0, 10);
  const selfProducedLast7Days = countSelfProducedSince(sevenDaysStr, todayStr);
  const selfProducedLast30Days = countSelfProducedSince(
    thirtyDaysStr,
    todayStr,
  );
  const contributedLast7Days = Math.max(
    0,
    articlesLast7Days - selfProducedLast7Days,
  );
  const newArticlesLast7Days = countAddedSince(sevenDaysStr);
  const newArticlesLast30Days = countAddedSince(thirtyDaysStr);
  const contributedNewLast7Days = Math.max(
    0,
    newArticlesLast7Days - selfProducedLast7Days,
  );

  const humanReviewedCount = articles.filter((a) => a.lastHumanReview).length;
  const featuredCount = articles.filter((a) => a.featured).length;
  // 查證狀態三態分佈——「incubating → verified」轉正速度是免疫器官的可觀測指標
  const curationVerifiedCount = articles.filter(
    (a) => a.curation === 'verified',
  ).length;
  const curationIncubatingCount = articles.filter(
    (a) => a.curation === 'incubating',
  ).length;
  const avgRevision =
    articles.length > 0
      ? parseFloat(
          (
            articles.reduce((sum, a) => sum + a.revision, 0) / articles.length
          ).toFixed(1),
        )
      : 0;

  // Language coverage: count total translation files per language
  const translationCategoryCounts = countTranslationsByCategory();
  const languageCoverage = { 'zh-TW': articles.length };
  for (const lang of TRANSLATION_LANGS) {
    const langCounts = translationCategoryCounts[lang];
    languageCoverage[lang] = Object.values(langCounts).reduce(
      (s, n) => s + n,
      0,
    );
  }

  // Contributor count — single SSOT = contributors.json (GitHub /contributors
  // API, filter bot). 2026-06-13: this was an independent `git log %aN | sort -u`
  // (counted 63 incl. bots + unmatched-email authors), diverging from
  // contributors.json's 52 — the number the about grid, README, and dashboard
  // leaderboard all show. Read the same SSOT so every surface agrees; fall back
  // to the git count if the JSON isn't ready (run-p race: contributors.json is
  // git-tracked, so a prior build's copy is present and close enough).
  let contributors = 0;
  try {
    const cj = JSON.parse(
      fs.readFileSync(path.join(OUTPUT_DIR, 'contributors.json'), 'utf8'),
    );
    if (cj?.totals?.contributors > 0) contributors = cj.totals.contributors;
  } catch {
    /* fall through to git distinct count */
  }
  if (!contributors) {
    try {
      const authorList = execSync('git log --format="%aN" | sort -u', {
        cwd: PROJECT_ROOT,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
      });
      contributors = authorList.trim().split('\n').filter(Boolean).length;
    } catch {
      contributors = 0;
    }
  }

  // Stars/forks — soft-fail preserve the git-tracked value so a rate-limited
  // anonymous CI fetch never zeroes them out (the about-page 0+ regression).
  let repoStats = await fetchRepoStats();
  if (!repoStats) {
    try {
      const prev = JSON.parse(
        fs.readFileSync(path.join(OUTPUT_DIR, 'dashboard-vitals.json'), 'utf8'),
      );
      repoStats = { stars: prev.stars ?? 0, forks: prev.forks ?? 0 };
    } catch {
      repoStats = { stars: 0, forks: 0 };
    }
  }

  const vitals = {
    lastUpdated: now.toISOString(),
    totalArticles: articles.length,
    contributors,
    stars: repoStats.stars,
    forks: repoStats.forks,
    articlesLast7Days,
    articlesLast30Days,
    humanReviewedPercent:
      articles.length > 0
        ? parseFloat(((humanReviewedCount / articles.length) * 100).toFixed(1))
        : 0,
    curation: {
      verified: curationVerifiedCount,
      incubating: curationIncubatingCount,
      unmarked:
        articles.length - curationVerifiedCount - curationIncubatingCount,
    },
    featuredPercent:
      articles.length > 0
        ? parseFloat(((featuredCount / articles.length) * 100).toFixed(1))
        : 0,
    avgRevision,
    languageCoverage,
    bodyInternalLinks: bodyInternalLinksSummary,
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'dashboard-vitals.json'),
    JSON.stringify(vitals, null, 2),
    'utf8',
  );

  // =========================================================================
  // dashboard-translations.json
  // =========================================================================
  const languages = ['zh-TW', ...TRANSLATION_LANGS];

  // 2026-05-01 γ-late2：讀 _translation-status.json 拿 fresh/stale/missing/orphan
  // 真實 truth（status.py 算的，比 file existence 嚴格）。如不存在就 fallback
  // 退化成 existence count（向後相容）。
  let statusByArticle = null;
  let statusSummary = null;
  let statusMeta = null;
  if (fs.existsSync(TRANSLATION_STATUS_PATH)) {
    try {
      const raw = JSON.parse(fs.readFileSync(TRANSLATION_STATUS_PATH, 'utf8'));
      statusByArticle = raw.byArticle || null;
      statusSummary = raw._meta?.summary || null;
      statusMeta = raw._meta || null;
    } catch (e) {
      console.warn(
        `⚠️  Failed to parse _translation-status.json: ${e.message} — falling back to existence count`,
      );
    }
  } else {
    console.warn(
      `⚠️  ${TRANSLATION_STATUS_PATH} not found — falling back to existence count (run lang-sync status to refresh)`,
    );
  }

  // Summary（含 3-state breakdown 與 deficit；有 status.json 則用真實，否則 fallback）
  // 2026-12-19 口徑校正：四態改成在本產生器自己的中文母體（zhScope，14 個分類，
  // = totalArticles）上逐篇數 byArticle，不再直接搬 status.py 的 _meta.summary
  // （那份多算 knowledge/resources/，分母 1455 vs totalArticles 1453）。差異列在
  // translationsData.scope。另加 onHold／missingActionable／zhTotal 三個新欄位。
  const holdSet = loadSlugHoldSet();
  const summary = {
    'zh-TW': {
      total: articles.length,
      percentage: 100,
      fresh: articles.length,
      stale: 0,
      missing: 0,
      deficit: 0,
      onHold: 0,
      missingActionable: 0,
      zhTotal: articles.length,
    },
  };
  const statusLangs = statusByArticle
    ? TRANSLATION_LANGS.filter((l) => statusSummary && statusSummary[l])
    : [];
  const { summary: statusLangSummary, notInStatus } = statusLangs.length
    ? buildTranslationSummary({
        zhScope,
        statusByArticle,
        statusSummary,
        holdSet,
        langs: statusLangs,
      })
    : { summary: {}, notInStatus: [] };
  for (const lang of TRANSLATION_LANGS) {
    if (statusLangSummary[lang]) {
      summary[lang] = statusLangSummary[lang];
    } else {
      const total = languageCoverage[lang];
      const fallbackMissing = Math.max(0, articles.length - total);
      let fallbackOnHold = 0;
      for (const [zhPath, translations] of zhScope) {
        if (holdSet.has(zhPath) && !translations[lang]) fallbackOnHold++;
      }
      fallbackOnHold = Math.min(fallbackOnHold, fallbackMissing);
      summary[lang] = {
        total,
        percentage:
          articles.length > 0
            ? parseFloat(((total / articles.length) * 100).toFixed(1))
            : 0,
        fresh: total, // unknown breakdown → assume all fresh (pre-status.json behaviour)
        stale: 0,
        missing: Math.max(0, articles.length - total),
        orphan: 0,
        deficit: Math.max(0, articles.length - total),
        freshPct:
          articles.length > 0
            ? parseFloat(((total / articles.length) * 100).toFixed(1))
            : 0,
        onHold: fallbackOnHold,
        missingActionable: fallbackMissing - fallbackOnHold,
        zhTotal: articles.length,
      };
    }
  }

  // Matrix: category -> { lang: { fresh, stale, missing, count }, zh-TW: count }
  const matrix = {};
  const zhCategoryCounts = {};
  for (const a of articles) {
    zhCategoryCounts[a.category] = (zhCategoryCounts[a.category] || 0) + 1;
  }
  // Build per-category 3-state if statusByArticle available
  // statusByArticle key shape: "Category/zh-filename.md"（PascalCase 來自 zh canonical 路徑）
  const categoryStateBuckets = {}; // { catLower: { lang: { fresh, stale, missing } } }
  if (statusByArticle) {
    for (const [zhPath, entry] of Object.entries(statusByArticle)) {
      const catRaw = zhPath.split('/')[0];
      const catLower = catRaw.toLowerCase();
      if (!categoryStateBuckets[catLower]) {
        categoryStateBuckets[catLower] = {};
      }
      for (const lang of TRANSLATION_LANGS) {
        const tdata = entry.translations?.[lang];
        if (!tdata) continue;
        const status = tdata.status || 'missing';
        if (!categoryStateBuckets[catLower][lang]) {
          categoryStateBuckets[catLower][lang] = {
            fresh: 0,
            stale: 0,
            missing: 0,
          };
        }
        if (status === 'fresh' || status === 'stale' || status === 'missing') {
          categoryStateBuckets[catLower][lang][status]++;
        }
      }
    }
  }

  for (const cat of Object.keys(zhCategoryCounts).sort()) {
    const zhCount = zhCategoryCounts[cat];
    matrix[cat] = { 'zh-TW': zhCount };
    for (const lang of TRANSLATION_LANGS) {
      const bucket = categoryStateBuckets[cat]?.[lang];
      if (bucket) {
        const fresh = bucket.fresh;
        const stale = bucket.stale;
        const miss = bucket.missing;
        matrix[cat][lang] = {
          count: fresh + stale, // backward-compat（template 舊版用）
          fresh,
          stale,
          missing: miss,
          deficit: Math.max(0, zhCount - fresh - stale),
        };
      } else {
        // fallback: existence count only
        const cnt = translationCategoryCounts[lang][cat] || 0;
        matrix[cat][lang] = {
          count: cnt,
          fresh: cnt,
          stale: 0,
          missing: Math.max(0, zhCount - cnt),
          deficit: Math.max(0, zhCount - cnt),
        };
      }
    }
  }

  // Missing translations per language
  const missing = {};
  for (const lang of TRANSLATION_LANGS) {
    const missingArticles = articles
      .filter((a) => !a.translations[lang])
      .map(
        (a) =>
          `${a.category.charAt(0).toUpperCase() + a.category.slice(1)}/${a.title}.md`,
      );
    if (missingArticles.length > 0) {
      missing[lang] = missingArticles;
    }
  }

  const translationsData = {
    lastUpdated: now.toISOString(),
    languages,
    summary,
    matrix,
    missing,
    // 2026-05-01 γ-late2：surfacing status.py 來源 + orphan list（healthy = []）
    statusSource: statusByArticle ? 'translation-status.json' : 'existence',
    orphans: statusMeta?.orphans || {},
    // 2026-12-19 口徑校正：summary 的中文母體跟 _translation-status.json 不同時，
    // 差在哪幾篇列在這裡（status.py 掃 knowledge/*/*.md，多算 knowledge/resources/）。
    scope: {
      zhTotal: articles.length,
      rule: `knowledge/ 底下 ${CATEGORIES.length} 個分類資料夾（src/config/categories.mjs）的中文文章，跟 dashboard-vitals.json totalArticles 同口徑`,
      statusFileTotalZh: statusMeta?.totalZh ?? null,
      outOfScopeInStatusFile: statusByArticle
        ? Object.keys(statusByArticle)
            .filter((p) => !zhScope.has(p))
            .sort()
        : [],
      notInStatusFile: notInStatus,
      holdListCount: holdSet.size,
      note: '_translation-status.json（scripts/tools/lang-sync/status.py）掃 knowledge/*/*.md，會把 knowledge/resources/ 的資源頁也算成中文文章；本檔 summary 只算分類資料夾（src/config/categories.mjs），所以 statusFileTotalZh 可能比 zhTotal 多，多出來的就是 outOfScopeInStatusFile。notInStatusFile 是狀態檔還沒收錄的新文章（沒譯文算 missing、有譯文保守算 stale）。',
    },
    definitions: TRANSLATION_DEFINITIONS,
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'dashboard-translations.json'),
    JSON.stringify(translationsData, null, 2),
    'utf8',
  );

  // =========================================================================
  // dashboard-organism.json
  // =========================================================================

  // Heart: based on articles added in last 7 days
  let heartScore;
  if (articlesLast7Days > 10) heartScore = 90;
  else if (articlesLast7Days > 5) heartScore = 70;
  else if (articlesLast7Days > 2) heartScore = 50;
  else heartScore = 30;

  const heartTrend =
    articlesLast7Days > 5 ? 'up' : articlesLast7Days > 2 ? 'stable' : 'down';

  // Immune: V2 score (6-dim weighted, per
  // reports/immune-score-redesign-2026-05-16.md §2.A) is the default since
  // 2026-06-10 (audit D-1 reconciliation): organism.json had been stuck at the
  // V1 human-review% formula for 8+ cycles while dashboard-immune.json carried
  // the canonical V2 value. Set IMMUNE_V1=1 to force the legacy formula.
  // V1 formula stays as fallback when dashboard-immune.json is absent/invalid.
  let immuneScore =
    articles.length > 0
      ? Math.round((humanReviewedCount / articles.length) * 100)
      : 0;
  let immuneVersion = 'v1';
  let immuneStatus = null;
  let immuneComponents = null;

  if (!process.env.IMMUNE_V1) {
    const immunePath = path.join(OUTPUT_DIR, 'dashboard-immune.json');
    if (fs.existsSync(immunePath)) {
      try {
        const immuneData = JSON.parse(fs.readFileSync(immunePath, 'utf8'));
        if (typeof immuneData.immuneScore === 'number') {
          immuneScore = immuneData.immuneScore;
          immuneVersion = immuneData.schemaVersion || 'v2';
          immuneStatus = immuneData.status || null;
          immuneComponents = immuneData.components || null;
        }
      } catch (e) {
        console.error(
          `⚠️  dashboard-immune.json invalid, falling back to V1 formula: ${e.message}`,
        );
      }
    } else {
      console.error(
        '⚠️  dashboard-immune.json missing, falling back to V1 formula. Run scripts/core/generate-dashboard-immune.py first.',
      );
    }
  }
  const immuneTrend = immuneScore > 50 ? 'up' : 'stable';

  // DNA: EDITORIAL.md last modified
  const editorialDate = getEditorialLastModified();
  let dnaScore = 60;
  if (editorialDate) {
    const daysSinceEditorial = Math.floor(
      (now - editorialDate) / (1000 * 60 * 60 * 24),
    );
    if (daysSinceEditorial < 7) dnaScore = 95;
    else if (daysSinceEditorial < 30) dnaScore = 80;
    else dnaScore = 60;
  }
  const dnaTrend = dnaScore >= 80 ? 'up' : 'stable';

  // Skeleton: always 90
  const skeletonScore = 90;

  // Breath (CI/CD): check if GitHub Actions workflows exist and are configured
  const workflowDir = path.join(PROJECT_ROOT, '.github/workflows');
  const workflowCount = fs.existsSync(workflowDir)
    ? fs.readdirSync(workflowDir).filter((f) => f.endsWith('.yml')).length
    : 0;
  const breathScore = workflowCount >= 3 ? 85 : workflowCount >= 1 ? 60 : 20;

  // Reproduce (community): 2026-04-18 δ-late — data-driven from dashboard-spores.json
  // 原 v1: 純 git contributors count → 忽略孢子播撒 + 放大效應 + 互動率
  // v2: contributor (40%) × spore activity (35%) × engagement quality (25%)
  let recentContributors = 0;
  try {
    const shortlog = execSync('git shortlog -sn --since="30 days ago" HEAD', {
      cwd: PROJECT_ROOT,
      encoding: 'utf8',
    });
    recentContributors = shortlog.trim().split('\n').filter(Boolean).length;
  } catch {}
  const contributorScore =
    recentContributors >= 5
      ? 40
      : recentContributors >= 2
        ? 28
        : recentContributors >= 1
          ? 18
          : 5;

  // Read dashboard-spores.json if present (2026-04-18 δ-late, generate-dashboard-spores.py 產出)
  let sporeActivityScore = 0;
  let engagementScore = 0;
  let reproduceMetrics = { recentContributors };
  try {
    const sporePath = path.join(
      PROJECT_ROOT,
      'public/api/dashboard-spores.json',
    );
    if (fs.existsSync(sporePath)) {
      const s = JSON.parse(fs.readFileSync(sporePath, 'utf8'));
      // Spore activity 35 分: 最近 7 天發過 spore + 近 4 週 pulse 健康度
      const weeks = s.weeklyPulse || [];
      const recentPublish = weeks
        .slice(-2)
        .reduce((a, w) => a + w.published, 0);
      sporeActivityScore =
        recentPublish >= 4
          ? 35
          : recentPublish >= 2
            ? 25
            : recentPublish >= 1
              ? 15
              : 5;

      // Engagement quality 25 分: Top 5 平均 views_7d + 是否有 ≥ 1 則超過 50K
      const tops = (s.topPerformers || []).slice(0, 5);
      const hasBlockbuster = tops.some((t) => (t.views || 0) >= 50000);
      const avgTopViews =
        tops.length > 0
          ? tops.reduce((a, t) => a + (t.views || 0), 0) / tops.length
          : 0;
      engagementScore =
        hasBlockbuster && avgTopViews >= 30000
          ? 25
          : hasBlockbuster
            ? 18
            : avgTopViews >= 5000
              ? 12
              : avgTopViews > 0
                ? 6
                : 0;

      reproduceMetrics = {
        recentContributors,
        recentSpores: recentPublish,
        topPerformerCount: tops.length,
        topPerformerAvgViews: Math.round(avgTopViews),
        hasBlockbuster,
      };
    }
  } catch (err) {
    // Fallback: use contributor-only scoring
  }

  const reproduceScore = Math.min(
    contributorScore + sporeActivityScore + engagementScore,
    100,
  );

  // Senses (perception): check if GA4, social links, issues templates exist
  const hasGA = fs.existsSync(
    path.join(PROJECT_ROOT, 'src/layouts/Layout.astro'),
  );
  const hasIssueTemplates = fs.existsSync(
    path.join(PROJECT_ROOT, '.github/ISSUE_TEMPLATE'),
  );
  const sensesScore = (hasGA ? 40 : 0) + (hasIssueTemplates ? 30 : 0) + 20; // base 20 for git stars

  // Translation coverage as a 4-dimensional score per language
  // Dimensions: UI strings | i18n pages | Hub coverage | Article coverage
  // Each dimension weighted: UI 15% | Pages 25% | Hub 20% | Articles 40%
  const I18N_PAGE_FILES = [
    'about',
    'contribute',
    'dashboard',
    'data',
    'map',
    'resources',
    'changelog',
    'assets',
  ];
  const I18N_DIR = path.join(PROJECT_ROOT, 'src', 'i18n');

  function measureI18nPageCoverage(lang) {
    const details = I18N_PAGE_FILES.map((page) => ({
      page,
      ...keyCoverage(
        fs.readFileSync(path.join(I18N_DIR, `${page}.ts`), 'utf8'),
        lang,
      ),
    }));
    return {
      ...coverage(
        details.reduce((n, d) => n + d.filled, 0),
        details.reduce((n, d) => n + d.total, 0),
      ),
      kind: 'explicit-key-presence',
      qualityVerified: false,
      details,
    };
  }

  function measureHubCoverage(lang) {
    const langDir = path.join(KNOWLEDGE_DIR, lang);
    const total = CATEGORIES.filter((cat) => cat !== 'About').length;
    if (!fs.existsSync(langDir)) return coverage(0, total);
    let hubCount = 0;
    for (const cat of CATEGORIES) {
      if (cat === 'About') continue; // About is not a content category
      const catDir = path.join(langDir, cat);
      if (!fs.existsSync(catDir)) continue;
      const hubs = fs
        .readdirSync(catDir)
        .filter((f) => f.startsWith('_') && f.endsWith('.md'));
      if (hubs.length > 0) hubCount++;
    }
    return {
      filled: hubCount,
      total,
      pct: Math.round((hubCount / total) * 100),
    };
  }

  const langHealthDetails = {};
  for (const lang of TRANSLATION_LANGS) {
    const pageCov = measureI18nPageCoverage(lang);
    const hubCov = measureHubCoverage(lang);
    const articleCount = languageCoverage[lang] || 0;
    const articlePct =
      articles.length > 0
        ? Math.round((articleCount / articles.length) * 100)
        : 0;

    const uiCov = keyCoverage(
      fs.readFileSync(path.join(I18N_DIR, 'ui.ts'), 'utf8'),
      lang,
    );
    const uiPct = uiCov.pct;

    // Weighted score: UI 15% + Pages 25% + Hub 20% + Articles 40%
    const weightedScore = Math.round(
      uiPct * 0.15 + pageCov.pct * 0.25 + hubCov.pct * 0.2 + articlePct * 0.4,
    );

    langHealthDetails[lang] = {
      ui: uiCov,
      pages: pageCov,
      hubs: hubCov,
      articles: { count: articleCount, pct: articlePct },
      score: Math.min(weightedScore, 100),
    };
  }

  // Overall translation score: weighted average across enabled languages only.
  // Preview languages (enabled:false in src/config/languages.ts) have content
  // but no UI/routes, so they'd drag the score down artificially. Bug fix
  // 2026-04-15: fr landing 403 preview articles dropped score 78→67 overnight.
  const enabledCodes = new Set(
    LANGUAGES.filter((l) => l.enabled && !l.isDefault).map((l) => l.code),
  );
  const activeLangs = TRANSLATION_LANGS.filter(
    (l) => enabledCodes.has(l) && (languageCoverage[l] || 0) > 0,
  );
  const translationScore =
    activeLangs.length > 0
      ? Math.round(
          activeLangs.reduce((sum, l) => sum + langHealthDetails[l].score, 0) /
            activeLangs.length,
        )
      : 0;
  const translationPct = translationScore; // backward compat

  const organism = {
    lastUpdated: now.toISOString(),
    organs: [
      {
        id: 'heart',
        name: 'Heart',
        nameZh: '心臟',
        metaphor: '內容引擎',
        emoji: '🫀',
        score: heartScore,
        trend: heartTrend,
        metrics: {
          articlesLast7Days,
          articlesLast30Days,
          totalArticles: articles.length,
          // §2.5 / §4.2 E1：量的分開顯示——自產（自己走完 REWRITE 產線）
          // vs 投稿（存量扣掉自產）。heartScore 公式不變，只加這三格。
          selfProducedLast7Days,
          selfProducedLast30Days,
          contributedLast7Days,
          // 2026-10-11：上面兩格把巡邏修補算成「近七天文章」與「投稿」。
          // newArticles* = git 首次加入日（改名不算），contributedNew = 新進庫扣自產。
          // shadowScore = 同門檻套新進庫，不計分，給哲宇決定公式時對照。
          newArticlesLast7Days,
          newArticlesLast30Days,
          contributedNewLast7Days,
          updatedNotNewLast7Days: Math.max(
            0,
            articlesLast7Days - newArticlesLast7Days,
          ),
          shadowScoreNewOnly: shadowHeartScore(newArticlesLast7Days),
        },
      },
      {
        id: 'immune',
        name: 'Immune',
        nameZh: '免疫系統',
        metaphor: '品質防禦',
        emoji: '🛡️',
        score: immuneScore,
        trend: immuneTrend,
        version: immuneVersion,
        metrics: {
          humanReviewedCount,
          totalArticles: articles.length,
          humanReviewedPercent: vitals.humanReviewedPercent,
          ...(immuneStatus ? { v2Status: immuneStatus } : {}),
          ...(immuneComponents ? { v2Components: immuneComponents } : {}),
        },
      },
      {
        id: 'dna',
        name: 'DNA',
        nameZh: '遺傳密碼',
        metaphor: '品質基因',
        emoji: '🧬',
        score: dnaScore,
        // 這個分數只量 EDITORIAL.md 距今幾天沒改（<7 天 95、<30 天 80、其餘 60），
        // 沒有量品質基因本身。DNA 是底層，不改才是常態；分數掉下來不代表生病，
        // 也不該為了拉分數去動 EDITORIAL（REFLEXES #82：年齡是替身）。
        scoreKind: 'recency-indicator',
        scoreBasis:
          'Days since EDITORIAL.md was last modified; not quality health',
        trend: dnaTrend,
        metrics: {
          editorialLastModified: editorialDate
            ? editorialDate.toISOString()
            : null,
        },
      },
      {
        id: 'skeleton',
        name: 'Skeleton',
        nameZh: '骨骼系統',
        metaphor: '技術架構',
        emoji: '🦴',
        score: skeletonScore,
        scoreKind: 'capability-indicator',
        scoreBasis: 'Static architecture indicator; not runtime health',
        trend: 'stable',
        metrics: {},
      },
      {
        id: 'breath',
        name: 'Breath',
        nameZh: '呼吸系統',
        metaphor: '自動化循環',
        emoji: '🫁',
        score: breathScore,
        scoreKind: 'capability-indicator',
        scoreBasis:
          'Workflow file count; execution health requires routine receipts',
        trend: 'stable',
        metrics: { workflowCount },
      },
      {
        id: 'reproduce',
        name: 'Reproduce',
        nameZh: '繁殖系統',
        metaphor: '社群繁殖力',
        emoji: '🧫',
        score: reproduceScore,
        trend:
          reproduceMetrics.hasBlockbuster || recentContributors >= 3
            ? 'up'
            : 'stable',
        metrics: reproduceMetrics,
      },
      {
        id: 'senses',
        name: 'Senses',
        nameZh: '感知器官',
        metaphor: '外部感知',
        emoji: '👁️',
        score: sensesScore,
        trend: 'stable',
        metrics: { hasGA, hasIssueTemplates },
      },
      {
        id: 'translation',
        name: 'Translation',
        nameZh: '語言器官',
        metaphor: '多語言複製',
        emoji: '🌐',
        score: translationScore,
        trend: translationPct >= 90 ? 'up' : 'stable',
        metrics: {
          languageCoverage,
          translationPct,
          langHealthDetails,
        },
      },
    ],
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'dashboard-organism.json'),
    JSON.stringify(organism, null, 2),
    'utf8',
  );

  // =========================================================================
  // Summary
  // =========================================================================
  const totalTranslations = TRANSLATION_LANGS.reduce(
    (sum, lang) => sum + languageCoverage[lang],
    0,
  );

  console.log(
    `Dashboard data generated: ${articles.length} articles, ${totalTranslations} translations`,
  );
}

// Execute — 只在直接執行時跑（`node scripts/core/generate-dashboard-data.js`）；
// 測試 import buildTranslationSummary／TRANSLATION_DEFINITIONS 時不重生 public/api。
const isDirectRun = (() => {
  try {
    return (
      Boolean(process.argv[1]) &&
      fs.realpathSync(process.argv[1]) === fs.realpathSync(__filename)
    );
  } catch {
    return false;
  }
})();
if (isDirectRun) {
  main().catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });
}
