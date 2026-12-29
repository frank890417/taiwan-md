/**
 * terminology-paths.ts — 用語詞條頁（中文 /terminology/{id}、英文 /en/terminology/{id}）
 * 共用的 getStaticPaths 本體：讀詞條、挑相關詞與同類用語、組 props。
 *
 * 為什麼不放在頁面裡：分片建置（scripts/core/build-sharded.mjs）每一份只放自己負責的
 * src/pages 頂層項目，英文那份看不到 src/pages/terminology/，英文頁去 import 中文頁就
 * 會建置失敗（2026-12-29 bd86dd04cb，Deploy to Cloudflare 第 2 份 UNRESOLVED_IMPORT）。
 * 兩頁都從 src/utils 拿，各份都找得到。
 */
import { termTopic } from './terminology-index';
import { defineGroup, depsProp } from './build-deps';

// Props shape passed from getStaticPaths → body. Pre-flattened so the body does
// no digging into nested/legacy shapes.
export interface TermRef {
  id: string;
  taiwan: string;
  china: string;
}
export interface TermProps {
  id: string;
  taiwan: string; // display.taiwan verbatim (may contain " / " alternatives)
  china: string; // cleaned primary china term (slash/annotations stripped)
  chinaRaw: string; // original display.china (for verbatim display, e.g. "創口貼 / 創可貼")
  hongkong: string;
  english: string;
  category: string;
  subcategory: string;
  forkKey: string; // normalized A–F or ''
  origin: string;
  taiwanPath: string;
  chinaPath: string;
  forkPoint: string;
  forkCause: string;
  usageExample: string;
  usageNote: string;
  notes: string;
  /** notes 依空行分段（同一份字，只是保留原本的段落） */
  notesBlocks: string[];
  sources: string[];
  updated: string;
  /** data/terminology/ 底下的檔名；id 跟檔名不一定相同（video-conference ← 視訊會議.yaml） */
  file: string;
  related: TermRef[];
  more: TermRef[];
  prev?: TermRef;
  next?: TermRef;
  /** 有值＝這一頁是英文別名（值是別名 slug），渲染跳轉殼，p 是正本詞條的 props */
  aliasOf?: string;
}

export async function getTermPaths() {
  // 讀檔與收錄規則住 src/utils/terminology-load.mjs（/embed/term/ 用語小卡的分片也用它），
  // 這裡只拿結果。fileOfId 是頁面輸入帳（詞條 id → 來源 yaml 檔名）。
  const { resolve } = await import('path');
  const { loadTerminology } = await import('./terminology-load.mjs');
  const entries = await loadTerminology(
    resolve(process.cwd(), 'data/terminology'),
  );
  type Parsed = (typeof entries)[number];
  const fileOfId = new Map<string, string>(entries.map((e) => [e.id, e.file]));

  // 同細分類可能跨大分類，例如「黃皮」與「拔乾」。
  const bySub = new Map<string, Parsed[]>();
  for (const e of entries) {
    if (!e.subcategory) continue;
    if (!bySub.has(e.subcategory)) bySub.set(e.subcategory, []);
    bySub.get(e.subcategory)!.push(e);
  }
  for (const [sub, list] of bySub) {
    list.sort((a, b) => a.taiwan.localeCompare(b.taiwan, 'zh-TW'));
    defineGroup(
      `terminology-subcategory:${sub}`,
      list.map((o) => `data/terminology/${o.file}`),
    );
  }

  // Build a category → sorted-member index ONCE for deterministic related-term
  // picking (no Math.random; nearest neighbours by zh-TW collation of taiwan).
  const byCategory = new Map<string, Parsed[]>();
  for (const e of entries) {
    const key = e.category || '_uncategorized';
    if (!byCategory.has(key)) byCategory.set(key, []);
    byCategory.get(key)!.push(e);
  }
  for (const list of byCategory.values()) {
    list.sort((a, b) => a.taiwan.localeCompare(b.taiwan, 'zh-TW'));
  }

  // 相關詞（2026-12-25 改版）：原本取同分類排序上的前後鄰居，「內耗」旁邊只會是筆畫
  // 相近的詞。現在先挑跟它共用兩個字的（視頻會議 ↔ 視頻監視），再挑同子分類的，最後
  // 依序用同一種分歧、鄰居補滿。候選只在同分類裡找，頁面輸入帳的群組（terminology-category）不變。
  const bigrams = (s: string): string[] => {
    const out = new Set<string>();
    for (const run of s.match(/[\u4e00-\u9fff]+/g) || []) {
      for (let i = 0; i + 2 <= run.length; i++) out.add(run.slice(i, i + 2));
    }
    return [...out];
  };
  const grams = new Map<Parsed, string[]>(
    entries.map((e) => [e, bigrams(`${e.chinaClean} ${e.taiwan}`)]),
  );
  const posOf = new Map<Parsed, number>();
  const gramIndex = new Map<string, Map<string, Parsed[]>>();
  for (const [key, list] of byCategory) {
    const idx = new Map<string, Parsed[]>();
    list.forEach((e, i) => {
      posOf.set(e, i);
      for (const g of grams.get(e)!) {
        if (!idx.has(g)) idx.set(g, []);
        idx.get(g)!.push(e);
      }
    });
    gramIndex.set(key, idx);
  }
  const toRef = (e: Parsed): TermRef => ({
    id: e.id,
    taiwan: e.taiwan,
    china: e.chinaClean,
  });
  const RELATED_MAX = 6;

  // 有些原始分類只有三筆，扣掉前後詞後改用總覽所屬主題。
  const topics = new Map<string, Parsed[]>();
  const topicMembers = (topic: string) => {
    if (!topics.has(topic)) {
      const members = entries
        .filter((o) => termTopic(o.category, o.subcategory) === topic)
        .sort((a, b) => a.taiwan.localeCompare(b.taiwan, 'zh-TW'));
      defineGroup(
        `terminology-topic:${topic}`,
        members.map((o) => `data/terminology/${o.file}`),
      );
      topics.set(topic, members);
    }
    return topics.get(topic)!;
  };

  const paths: any[] = entries.map((e) => {
    const key = e.category || '_uncategorized';
    const sibs = byCategory.get(key)!;
    const pos = posOf.get(e)!;
    const prev = sibs[pos - 1];
    const next = sibs[pos + 1];
    const near = (a: Parsed, b: Parsed) =>
      Math.abs(posOf.get(a)! - pos) - Math.abs(posOf.get(b)! - pos) ||
      posOf.get(a)! - posOf.get(b)!;

    const shared = new Map<Parsed, number>();
    for (const g of grams.get(e)!) {
      for (const o of gramIndex.get(key)!.get(g)!) {
        if (o !== e) shared.set(o, (shared.get(o) || 0) + 1);
      }
    }
    const picked = new Set<Parsed>(
      [...shared.keys()]
        .sort((a, b) => shared.get(b)! - shared.get(a)! || near(a, b))
        .slice(0, RELATED_MAX),
    );
    // 先保留字詞直接相關的結果，再為頁尾留出同細分類的詞。
    // 不同 id 可能是同一個詞（例如洗面乳），按台灣主詞去重。
    const more: TermRef[] = [];
    const primary = (o: Parsed) => o.taiwan.split('/')[0].trim();
    const used = new Set(
      [e, prev, next, ...picked].filter(Boolean).map(primary),
    );
    const addMore = (o: Parsed) => {
      if (!o || used.has(primary(o)) || more.length >= 4) return;
      used.add(primary(o));
      more.push(toRef(o));
    };
    const fillNearby = (list: Parsed[], center = list.indexOf(e)) => {
      for (let d = 1; d < list.length && more.length < 4; d++) {
        addMore(list[center - d]);
        addMore(list[center + d]);
      }
    };
    const sub = bySub.get(e.subcategory);
    if (sub) fillNearby(sub);
    // 相關用語依同細分類、同分歧、同大分類補齊，最後才替頁尾補鄰近詞。
    const tiers: ((o: Parsed) => boolean)[] = [
      (o) => Boolean(e.subcategory) && o.subcategory === e.subcategory,
      (o) => Boolean(e.forkKey) && o.forkKey === e.forkKey,
      () => true,
    ];
    for (const ok of tiers) {
      for (let d = 1; d < sibs.length && picked.size < RELATED_MAX; d++) {
        for (const o of [sibs[pos - d], sibs[pos + d]]) {
          if (
            !o ||
            used.has(primary(o)) ||
            !ok(o) ||
            picked.size >= RELATED_MAX
          )
            continue;
          picked.add(o);
          used.add(primary(o));
        }
      }
    }
    fillNearby(sibs, pos);
    const fallbackTopic =
      more.length < 3 ? termTopic(e.category, e.subcategory) : null;
    if (fallbackTopic) fillNearby(topicMembers(fallbackTopic));
    const related = [...picked].map(toRef);

    const props: TermProps = {
      id: e.id,
      taiwan: e.taiwan,
      china: e.chinaClean,
      chinaRaw: e.chinaRaw,
      hongkong: e.hongkong,
      english: e.english,
      category: e.category,
      subcategory: e.subcategory,
      forkKey: e.forkKey,
      origin: e.origin,
      taiwanPath: e.taiwanPath,
      chinaPath: e.chinaPath,
      forkPoint: e.forkPoint,
      forkCause: e.forkCause,
      usageExample: e.usageExample,
      usageNote: e.usageNote,
      notes: e.notes,
      notesBlocks: e.notesBlocks,
      sources: e.sources,
      updated: e.updated,
      file: e.file,
      related,
      more,
      prev: prev && toRef(prev),
      next: next && toRef(next),
    };
    // 頁面輸入帳：自己的 yaml；同分類全部詞條是一個群組（相關詞條的挑法取決於同分類
    // 每一筆的 taiwan 與排序）；詞條清單（新增／刪除）看目錄清單。
    const catKey = e.category || '_uncategorized';
    defineGroup(
      `terminology-category:${catKey}`,
      (byCategory.get(catKey) || []).map(
        (s) => `data/terminology/${fileOfId.get(s.id)}`,
      ),
    );
    return {
      params: { id: e.id },
      props: {
        ...props,
        ...depsProp(
          `data/terminology/${fileOfId.get(e.id)}`,
          `@group:terminology-category:${catKey}`,
          ...(sub ? [`@group:terminology-subcategory:${e.subcategory}`] : []),
          ...(fallbackTopic
            ? [`@group:terminology-topic:${fallbackTopic}`]
            : []),
          '@dir:data/terminology',
        ),
      },
    };
  });

  return paths;
}
