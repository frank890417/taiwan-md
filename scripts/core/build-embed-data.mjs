/**
 * build-embed-data.mjs — 嵌入式模組的分片資料（public/api/embed/，gitignored，prebuild 重生）
 *
 *   cards/{lang}/{category[-n]}.json  文章小卡（大分類再切，見 shard.mjs CARD_SPLIT）：{ slug: { t, d, img, rt, cur, cr } }
 *   today/{lang}.json              「今天的台灣」候選池（非進化中、有描述的文章路徑）
 *   terms/{00–31}.json             用語小卡：{ id: { tw, cn, cnRaw, hk, en, cat, sub, fk, ... } }
 *   manifest.json                  產生時間與筆數（嵌入中心與健檢用）
 *
 * 為什麼分片：/embed/card/?p=… 與 /embed/term/?id=… 是一張殼頁靠網址參數決定內容，
 * 資料在瀏覽器端讀。articles.json 16MB 抓不動，所以按「語言×分類」與「詞條 id 雜湊」
 * 切成幾十 KB 的小片，殼頁從參數就算得出要抓哪一片（規則住 src/utils/embed/shard.mjs）。
 *
 * 用語卡只放原始欄位：「算不算中國用語」那句話由殼頁呼叫 terminology-wording.ts 現算，
 * 跟 /terminology/{id} 同一支函式，四層說法只有一個家（OBSERVER-QUEUE #76 C）。
 * 收錄規則也跟詞條頁共用 src/utils/terminology-load.mjs。
 *
 * 非致命：任何錯誤只印警告，不擋 build（殼頁抓不到分片會顯示空狀態）。
 * 設計：reports/design-embed-modules-2026-12-02.md
 */
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, join, basename } from 'node:path';
import matter from 'gray-matter';
import { ENABLED_LANGUAGE_CODES } from '../../src/config/languages.mjs';
import {
  CARD_CATEGORIES,
  TERM_SHARDS,
  cardShard,
  termShard,
} from '../../src/utils/embed/shard.mjs';
import { loadTerminology } from '../../src/utils/terminology-load.mjs';
import {
  normalizeCuration,
  normalizeCurationReason,
  resolveCuration,
} from '../../src/utils/article-summary-core.mjs';

const ROOT = process.cwd();
const OUT = resolve(ROOT, 'public/api/embed');

const str = (v) => (v == null ? '' : String(v)).trim();

// ── 文章小卡 ────────────────────────────────────────────────────────────────

async function readFrontmatter(file) {
  try {
    return matter(await readFile(file, 'utf-8')).data ?? {};
  } catch {
    return null;
  }
}

async function buildCards() {
  // zh 的查證狀態（'People/李昂' → 自己標的欄位），給譯文繼承用。
  // ENABLED_LANGUAGE_CODES 第一個就是 zh-TW，所以讀譯文時這張表已經滿了。
  const zhCuration = new Map();
  if (ENABLED_LANGUAGE_CODES[0] !== 'zh-TW') {
    throw new Error(
      'build-embed-data 假設 zh-TW 排第一（譯文要繼承它的查證狀態）',
    );
  }
  let total = 0;
  for (const lang of ENABLED_LANGUAGE_CODES) {
    const todayPool = []; // 「今天的台灣」只從非進化中的文章抽（未審初稿不每天推到別人網站）
    for (const [catSlug, folder] of Object.entries(CARD_CATEGORIES)) {
      const dir =
        lang === 'zh-TW'
          ? resolve(ROOT, 'knowledge', folder)
          : resolve(ROOT, 'knowledge', lang, folder);
      let files;
      try {
        files = (await readdir(dir)).sort();
      } catch {
        continue;
      }
      const shards = {}; // shard name → { slug: entry }
      for (const f of files) {
        if (!f.endsWith('.md') || f.startsWith('_')) continue;
        const fm = await readFrontmatter(join(dir, f));
        if (!fm) continue;
        const slug = basename(f, '.md').normalize('NFC');
        // 查證狀態：跟站上卡片同一條繼承規則（article-summary-core resolveCuration）
        const own = {
          curation: normalizeCuration(fm.curation),
          curationReason: normalizeCurationReason(fm.curationReason),
        };
        const { curation: cur, curationReason: cr } =
          lang === 'zh-TW'
            ? resolveCuration(own)
            : resolveCuration(
                own,
                typeof fm.translatedFrom === 'string'
                  ? fm.translatedFrom
                  : undefined,
                (key) => zhCuration.get(key),
              );
        if (lang === 'zh-TW') zhCuration.set(`${folder}/${slug}`, own);
        const t = str(fm.title);
        if (!t || t.length < 2) continue; // 壞掉的 frontmatter（如 title: ','）不出卡
        const entry = { t, d: str(fm.description) };
        const img = str(fm.image);
        if (img) entry.img = img;
        const rt = Number(fm.readingTime);
        if (Number.isFinite(rt) && rt > 0) entry.rt = Math.round(rt);
        if (cur) entry.cur = cur;
        if (cr) entry.cr = cr;
        (shards[cardShard(catSlug, slug)] ??= {})[slug] = entry;
        if (cur !== 'incubating' && catSlug !== 'about' && entry.d) {
          todayPool.push(`${catSlug}/${slug}`);
        }
        total++;
      }
      if (!Object.keys(shards).length) continue;
      const outDir = join(OUT, 'cards', lang);
      await mkdir(outDir, { recursive: true });
      for (const [name, shard] of Object.entries(shards)) {
        await writeFile(join(outDir, `${name}.json`), JSON.stringify(shard));
      }
    }
    await mkdir(join(OUT, 'today'), { recursive: true });
    await writeFile(
      join(OUT, 'today', `${lang}.json`),
      JSON.stringify({ pool: todayPool.sort() }),
    );
  }
  return total;
}

// ── 用語小卡 ────────────────────────────────────────────────────────────────
// 收錄規則與 YAML 解析住 src/utils/terminology-load.mjs（跟 /terminology/{id} 同一份）。

async function buildTerms() {
  const entries = await loadTerminology(resolve(ROOT, 'data/terminology'));
  const shards = Array.from({ length: TERM_SHARDS }, () => ({}));
  for (const t of entries) {
    const e = { tw: t.taiwan, cn: t.chinaClean };
    if (t.chinaRaw !== t.chinaClean) e.cnRaw = t.chinaRaw;
    const put = (k, v) => {
      if (v) e[k] = v;
    };
    put('hk', t.hongkong);
    put('en', t.english);
    put('cat', t.category);
    put('sub', t.subcategory);
    put('fk', t.forkKey);
    put('origin', t.origin);
    put('twPath', t.taiwanPath);
    put('cnPath', t.chinaPath);
    put('forkPoint', t.forkPoint);
    put('forkCause', t.forkCause);
    put('ex', t.usageExample);
    put('note', t.usageNote);
    put('upd', t.updated);
    shards[Number(termShard(t.id))][t.id.normalize('NFC')] = e;
  }
  const outDir = join(OUT, 'terms');
  await mkdir(outDir, { recursive: true });
  await Promise.all(
    shards.map((s, i) =>
      writeFile(
        join(outDir, `${String(i).padStart(2, '0')}.json`),
        JSON.stringify(s),
      ),
    ),
  );
  return entries.length;
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  const [cards, terms] = await Promise.all([buildCards(), buildTerms()]);
  await writeFile(
    join(OUT, 'manifest.json'),
    JSON.stringify({
      _generated: new Date().toISOString(),
      cards,
      terms,
      termShards: TERM_SHARDS,
    }),
  );
  console.log(
    `✓ embed data: ${cards} article cards across ${ENABLED_LANGUAGE_CODES.length} langs, ${terms} terms in ${TERM_SHARDS} shards`,
  );
}

main().catch((e) => {
  console.error('build-embed-data.mjs failed (non-fatal):', e.message);
});
