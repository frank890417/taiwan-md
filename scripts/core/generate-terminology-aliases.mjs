#!/usr/bin/env node
/**
 * generate-terminology-aliases.mjs — 用語頁的英文別名 registry 維護器
 *
 * ── 為什麼有這支工具 ────────────────────────────────────────────────────────
 * 用語頁的網址是中文詞條 id（`/terminology/影片/`）。中文網址貼到 X、Threads
 * 會在第一個中文字斷掉（reports/share-copy-ux-2026-12-10.md），編碼後又長得像
 * 亂碼（`/terminology/%E5%BD%B1%E7%89%87/`）。文章頁 7/25 起有英文別名
 * （generate-article-aliases.mjs），用語頁 2026-12-10 比照：每個中文詞條一個英文
 * 別名網址，分享鈕與複製鈕送它，別名頁自帶卡片欄位、0 秒跳回中文正本。
 *
 * ── 規則（跟文章別名同一套紀律）──────────────────────────────────────────
 * 1. **只增不改**。別名一旦進 registry 就凍住，英文釋義之後改了也不動——分享
 *    出去的網址永不死。要改某條是人的決定，手改這個檔，不是工具的權限。
 * 2. **registry 是 SSOT**，進 git，不是 cache。
 * 3. **永不對外公告**。別名不進 sitemap（astro.config.mjs serialize）、不做站內
 *    連結、canonical 永遠指回中文網址；check-url-contract.mjs 機械斷言。
 *
 * ── 別名怎麼來 ────────────────────────────────────────────────────────────
 * 英文來源：詞條 yaml 的 `english` 欄（人寫的）優先，沒有就用
 * data/terminology/_i18n/en.json 的 `gloss`（翻譯產線產的釋義）。轉成小寫、
 * 只留英數與連字號、最長 60 字元。撞到別的別名就加 -2、-3。
 * 詞條 id 本來就是 ASCII（awsl、Android⋯）的不發別名，網址本身就貼得出去。
 * 別名不准跟任何真實詞條 id 或保留路徑（converter、index）相同，大小寫不分。
 *
 * 輸入：data/terminology/*.yaml（收錄規則同 /terminology/{id} 頁：
 *       src/utils/terminology-load.mjs）、data/terminology/_i18n/en.json、
 *       config/terminology-aliases.json（既有 registry）
 * 輸出：config/terminology-aliases.json
 *       { "terminology/<alias-slug>": "<詞條 id>" }
 *
 * Usage:
 *   node scripts/core/generate-terminology-aliases.mjs          # 補新條目並寫檔
 *   node scripts/core/generate-terminology-aliases.mjs --check  # 唯讀，有缺漏/衝突 exit 1
 */
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadTerminology,
  RESERVED_TERM_IDS,
} from '../../src/utils/terminology-load.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '../..');
const TERM_DIR = join(REPO, 'data/terminology');
const EN_GLOSS_PATH = join(TERM_DIR, '_i18n/en.json');
const REGISTRY_PATH = join(REPO, 'config/terminology-aliases.json');
const PREFIX = 'terminology/';
const MAX_LEN = 60;
const CHECK_ONLY = process.argv.includes('--check');

const ASCII_ID = /^[\x21-\x7E]+$/;

/** 英文 → 網址安全的 slug；做不出來回空字串。 */
export function toSlug(text) {
  let s = String(text || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (s.length > MAX_LEN) {
    s = s.slice(0, MAX_LEN);
    const cut = s.lastIndexOf('-');
    if (cut > 20) s = s.slice(0, cut);
  }
  return s;
}

async function main() {
  const entries = await loadTerminology(TERM_DIR);
  const ids = new Set(entries.map((e) => e.id));
  const enGloss = existsSync(EN_GLOSS_PATH)
    ? JSON.parse(await readFile(EN_GLOSS_PATH, 'utf-8'))
    : {};

  /** @type {Record<string,string>} */
  let registry = {};
  if (existsSync(REGISTRY_PATH)) {
    registry = JSON.parse(await readFile(REGISTRY_PATH, 'utf-8'));
  }

  // 佔用表（小寫比較）：真實詞條 id、保留路徑、既有別名。
  const taken = new Set([
    ...[...ids].map((id) => id.toLowerCase()),
    ...[...RESERVED_TERM_IDS].map((r) => r.toLowerCase()),
    ...Object.keys(registry).map((k) => k.slice(PREFIX.length).toLowerCase()),
  ]);
  const aliased = new Set(Object.values(registry));

  const added = [];
  const skippedNoEnglish = [];
  for (const e of [...entries].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    if (ASCII_ID.test(e.id) || aliased.has(e.id)) continue;
    const base = toSlug(e.english || enGloss[e.id]?.gloss);
    if (!base) {
      skippedNoEnglish.push(e.id);
      continue;
    }
    let slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    taken.add(slug);
    aliased.add(e.id);
    added.push([`${PREFIX}${slug}`, e.id]);
  }

  const next = { ...registry };
  for (const [k, v] of added) next[k] = v;
  const sorted = Object.fromEntries(
    Object.entries(next).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  );

  // fail-loud：別名不能撞真實詞條或保留路徑。指向已不存在的詞條只警告不刪
  // （詞條可能只是暫時不符收錄規則；砍掉等於讓分享出去的連結死掉，人來判）。
  const problems = [];
  const stale = [];
  const idLower = new Set([...ids].map((id) => id.toLowerCase()));
  for (const [alias, target] of Object.entries(sorted)) {
    const slug = alias.slice(PREFIX.length);
    if (!alias.startsWith(PREFIX) || !/^[a-z0-9-]+$/.test(slug))
      problems.push(`別名格式不對: ${alias}`);
    if (idLower.has(slug) || RESERVED_TERM_IDS.has(slug))
      problems.push(`別名撞到真實詞條或保留路徑: /${alias}`);
    if (!ids.has(target)) stale.push(`/${alias} → ${target}`);
  }

  console.log('🔗 terminology-aliases');
  console.log(`   用語頁            ${entries.length}`);
  console.log(
    `   registry          ${Object.keys(registry).length} → ${Object.keys(sorted).length}（新增 ${added.length}）`,
  );
  if (skippedNoEnglish.length)
    console.log(`   跳過（沒有英文）   ${skippedNoEnglish.length}`);
  if (stale.length) {
    console.log(
      `   ⚠️  別名指向已不在的詞條 ${stale.length} 條（保留，待人判）`,
    );
    for (const s of stale.slice(0, 10)) console.log(`        ${s}`);
  }
  if (problems.length) {
    console.error('❌ terminology-aliases selftest 失敗：');
    for (const p of problems.slice(0, 20)) console.error('   ' + p);
    process.exit(1);
  }
  if (CHECK_ONLY) {
    if (added.length) {
      console.error(
        `❌ registry 缺 ${added.length} 條別名（跑 node scripts/core/generate-terminology-aliases.mjs 補上並 commit）`,
      );
      process.exit(1);
    }
    console.log('✅ registry 是最新的');
    return;
  }
  await writeFile(REGISTRY_PATH, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`✅ 寫入 config/terminology-aliases.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
