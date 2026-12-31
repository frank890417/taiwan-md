import { defineCollection } from 'astro:content';
import { ALL_LANGUAGE_CODES } from '../config/languages';
import { z } from 'astro/zod';

// YAML 不加引號的日期會解析成 Date，加引號是字串，兩種都收。
const perspectiveDate = z.union([z.string(), z.date()]).optional();

const perspectiveSchema = z.object({
  author: z.union([z.string(), z.number()]),
  text: z.string(),
  dimension: z.string().optional(),
  kind: z
    .enum([
      'factcheck',
      'official',
      'research',
      'stance',
      'firsthand',
      'reader',
    ])
    .optional(),
  role: z.string().optional(),
  sourceName: z.string().optional(),
  // 舊欄位：內部編輯紀錄（哪則留言、觸發了哪次修正），元件不顯示
  source: z.string().optional(),
  url: z.string().optional(),
  date: perspectiveDate,
});

// Shared schema for all language collections — they have identical shape.
const articleSchema = z.object({
  title: z.string(),
  // 列表頁與卡片用的短標題（#316／#615）。選填：沒填就顯示 title。文章頁的大標、
  // 網頁標題、搜尋與分享圖一律用 title。讀法統一在 article-summary-core.mjs 的
  // normalizeShortTitle。
  shortTitle: z.string().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  date: z.date().optional(),
  // 2026-06-07 SEO freshness: explicit "last meaningful edit" override. Set by
  // EVOLVE-PIPELINE on a substantive rewrite. When absent, dateModified falls
  // back to git last-meaningful-commit (content-dates.json) → frontmatter.date.
  modified: z.date().optional(),
  draft: z.boolean().optional(),
  category: z.string().optional(),
  author: z.string().optional(),
  readingTime: z.number().optional(),
  featured: z.boolean().optional(),
  // 2026-08-04 查證狀態分層（reports/design-curation-tier-2026-08-04.md）：
  // 'verified' = 走過 REWRITE/FACTCHECK 深度查證；'incubating' = 社群貢獻待深度查證
  // （文章頁顯示 🌱 進化中說明條）；缺省 = 一般文章，維持現狀。
  curation: z.enum(['verified', 'incubating']).optional(),
  // 2026-11-04 全站普查 §五.5：incubating 的說明條種類。'unverified' = 待查證（預設，
  // 缺欄位的舊文也當這個）；'thin' = 待擴寫（腳註與引用都在，只是內容單薄）。
  curationReason: z.enum(['unverified', 'thin']).optional(),
  // 免疫器官既有欄位（dashboard human-reviewed% 資料源）；進 schema 讓 template
  // 能讀（zod 會 strip 未宣告欄位）——🔎 徽章條件之一。歷史檔存在字串
  // 'true'/'false' 變體（~148 檔），寬容收下並統一轉 boolean。
  lastHumanReview: z
    .union([z.boolean(), z.string()])
    .optional()
    .transform((v) => v === true || v === 'true'),
  // 多元觀點區塊（src/components/Perspectives.astro）。文章頁直接讀 knowledge/
  // 的 frontmatter，這裡宣告是讓 collection 驗得到形狀、不被 strip。每一條可自帶
  // 出處與性質標籤；kind 清單跟 src/utils/perspectives.mjs 的 PERSPECTIVE_KINDS
  // 同一份。寫法：docs/editorial/graph.md §多元觀點區塊。
  perspectives: z.array(perspectiveSchema).optional(),
  perspectivesMeta: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      sourceName: z.string().optional(),
      url: z.string().optional(),
      date: perspectiveDate,
    })
    .optional(),
});

// Generate one collection per registered language. Adding a language to
// languages.ts automatically gets a content collection here — no edits needed.
export const collections = Object.fromEntries(
  ALL_LANGUAGE_CODES.map((code) => [
    code,
    defineCollection({ type: 'content', schema: articleSchema }),
  ]),
);
