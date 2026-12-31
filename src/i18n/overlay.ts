/**
 * overlay.ts — 專題與工具頁的譯文疊層（中文、英文以外的十一種語言）。
 *
 * 為什麼：專題頁（居住、醫療、薪資、產業、姓名、旅遊）與選舉子頁的文案只寫了 zh-TW 與 en
 * 兩份，散在 i18n 檔、資料 JSON 與元件裡，其他語言一律退回英文。讀者切到西班牙文，
 * 看到的是整頁英文。這一層讓「退回英文」的那一步先查譯文表。
 *
 * 怎麼用：
 *   tx('Source: ', lang, '來源：')     單句
 *   txTree(en, lang, zh)               整張文案表或資料物件（同形狀的 en／zh）
 *   pickLoc({ zh, en }, lang)          資料檔的雙欄文字
 *
 * 譯文住 data/page-i18n/{lang}.json，鍵是英文原句的雜湊；原句與中文對照住 _source.json。
 * 英文原句一改，雜湊就換，舊譯文自動不再使用（退回英文並被檢查抓到），不會默默顯示過期譯文。
 * 補譯：scripts/tools/page-i18n.mjs（收集、翻譯、檢查）。
 *
 * 只在建置時用。瀏覽器沒有 node:fs，這裡會安靜地回英文，所以別在 <script> 裡呼叫；
 * 要給瀏覽器的字先在 frontmatter 取好，再用 data-* 或 JSON 傳過去。
 */

type Table = Record<string, string>;

/** cyrb53：短、穩定、不需要 node:crypto。鍵寫進檔案了，不要改演算法。 */
export function overlayKey(s: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

const nodeFs = (): typeof import('node:fs') | undefined =>
  (globalThis as any).process?.getBuiltinModule?.('node:fs');

const tables = new Map<string, Table>();
const fileOf = (lang: string) => `data/page-i18n/${lang}.json`;
/**
 * 增量建置的頁面輸入帳（build-deps.ts）：下面兩層快取讓第二頁起不再讀檔，
 * 所以每次查表都要自己記一筆。沒開記帳時帳本不存在，這行什麼都不做。
 */
const noteUse = (lang: string) =>
  (globalThis as any).__twmdDeps?.note(fileOf(lang));
function tableOf(lang: string): Table {
  noteUse(lang);
  let t = tables.get(lang);
  if (t) return t;
  t = {};
  const fs = nodeFs();
  const file = fileOf(lang);
  if (fs?.existsSync(file)) t = JSON.parse(fs.readFileSync(file, 'utf8'));
  tables.set(lang, t!);
  return t!;
}

/** 收集模式：TWMD_I18N_COLLECT 指到一個檔時，把用到的原句逐行寫出去（一行一個 JSON）。 */
const seen = new Set<string>();
function collect(
  en: string,
  zh: string | undefined,
  lang: string,
  ex?: string,
  maybe?: boolean,
): void {
  const out = (globalThis as any).process?.env?.TWMD_I18N_COLLECT;
  if (!out) return;
  const id = `${lang}\u0000${en || zh}`;
  if (seen.has(id)) return;
  seen.add(id);
  nodeFs()?.appendFileSync(
    out,
    JSON.stringify({
      lang,
      en,
      zh,
      ex: ex === zh ? undefined : ex,
      maybe,
    }) + '\n',
  );
}

/** 不是給人讀的字：網址、路徑、色碼、日期、純數字符號、佔位。 */
export function isProse(s: string): boolean {
  const t = s.trim();
  // 整串沒有拉丁字母的（例如資料裡的中文鍵）不是英文原句
  if (!/[A-Za-z\u00c0-\u024f]{2,}/.test(t.replace(/\{[^}]*\}|<[^>]+>/g, ' ')))
    return false;
  if (/^(https?:|mailto:|tel:|\/|#|\.\/|[a-z]+:\/\/)/i.test(t)) return false;
  // 字典鍵（income.tax.page.source8.label）、網域
  if (/^[\w-]+(\.[\w-]+)+$/.test(t)) return false;
  if (/^[\w-]+\.(json|csv|md|astro|png|jpe?g|webp|svg)$/i.test(t)) return false;
  return true;
}

const isBase = (lang: string) =>
  !lang || lang === 'en' || lang === 'zh-TW' || lang === 'zh';

/** 英文原句 → 該語言。沒有譯文時回英文。前後空白留在外面，不進鍵。 */
export function tx(en: string, lang: string, zh?: string): string {
  if (lang === 'zh-TW' || lang === 'zh') return zh ?? en;
  if (isBase(lang) || !en || !isProse(en)) return en;
  const core = en.trim();
  collect(core, zh?.trim(), lang);
  const hit = tableOf(lang)[overlayKey(core)];
  return hit ? en.replace(core, () => hit) : en;
}

/**
 * 渲染後的一塊字 → 該語言。頁面上混著已經翻好的字與寫死的英文，單看一塊分不出來，
 * 所以收集時標 maybe：同一句在三種以上語言的頁面都出現，才當成寫死的英文（見 page-i18n.mjs）。
 */
export function txBlock(en: string, lang: string, ex?: string): string {
  if (isBase(lang) || !isProse(en)) return en;
  collect(en, undefined, lang, ex, true);
  return tableOf(lang)[overlayKey(en)] ?? en;
}

/** 該語言有沒有這一句的譯文（決定要不要標 lang="en" dir="ltr"）。 */
export function hasTx(en: string, lang: string): boolean {
  return isBase(lang) || !isProse(en) || !!tableOf(lang)[overlayKey(en.trim())];
}

/**
 * 只有中文原文的句子（頁面沒寫英文版）→ 該語言，沒有就退英文、再退中文。
 * 譯文檔同一份，鍵是中文原句的雜湊；en.json 只放這一類。例句 ex 是還沒遮數字的原文，
 * 給翻譯的人看上下文用。
 */
export function lookup(zh: string, lang: string, ex?: string): string {
  if (lang === 'zh-TW' || lang === 'zh' || !zh) return zh;
  collect('', zh, lang, ex);
  const k = overlayKey(zh);
  return tableOf(lang)[k] ?? tableOf('en')[k] ?? zh;
}

const cache = new WeakMap<object, Map<string, unknown>>();
/**
 * 整棵文案樹換成該語言。zh 給同形狀的中文樹：兩邊一樣的字串視為代號（id、色碼、機關
 * 縮寫），原樣留著；沒給 zh 時，單一個小寫英文字也視為代號。
 */
export function txTree<T>(en: T, lang: string, zh?: unknown): T {
  if (isBase(lang)) return en;
  // 整棵樹命中快取時不會走到 tableOf
  noteUse(lang);
  if (en && typeof en === 'object') {
    let per = cache.get(en as object);
    if (!per) cache.set(en as object, (per = new Map()));
    const hit = per.get(lang);
    if (hit) return hit as T;
    const out = walk(en, lang, zh);
    per.set(lang, out);
    return out as T;
  }
  return walk(en, lang, zh) as T;
}
function walk(en: any, lang: string, zh: any): any {
  if (typeof en === 'string') {
    if (typeof zh === 'string' ? zh === en : /^[a-z0-9_-]+$/.test(en))
      return en;
    return tx(en, lang, typeof zh === 'string' ? zh : undefined);
  }
  if (Array.isArray(en)) return en.map((v, i) => walk(v, lang, zh?.[i]));
  if (
    en &&
    typeof en === 'object' &&
    Object.getPrototypeOf(en) === Object.prototype
  )
    return Object.fromEntries(
      Object.entries(en).map(([k, v]) => [k, walk(v, lang, zh?.[k])]),
    );
  return en;
}

/**
 * 資料物件有沒有該語言自己的欄位。印尼文的代碼剛好是 id，跟資料的識別欄同名；
 * 物件裡沒有越南文或西班牙文欄位時，那個 id 就是識別碼，不是印尼文。
 */
export function hasOwnLang(o: Record<string, any>, lang: string): boolean {
  if (o?.[lang] == null) return false;
  return lang !== 'id' || 'vi' in o || 'es' in o;
}

/** 資料檔的 { zh, en, … }：該語言自己的欄位 → 英文譯文 → 英文 → 中文。 */
export function pickLoc(
  o: Record<string, any> | string | null | undefined,
  lang: string,
): string {
  if (o == null) return '';
  if (typeof o === 'string') return o;
  if (lang === 'zh-TW' || lang === 'zh')
    return o.zh ?? o['zh-TW'] ?? o.en ?? '';
  if (hasOwnLang(o, lang) && typeof o[lang] === 'string' && o[lang])
    return o[lang];
  const zh = o.zh ?? o['zh-TW'];
  return o.en ? tx(o.en, lang, zh) : (zh ?? '');
}

/** 年月日 → 該語言的寫法（月份名交給 Intl，數字一律西方數字）。iso 可以是 YYYY-MM 或 YYYY-MM-DD。 */
export function fmtDateFor(
  iso: string,
  lang: string,
  opts: Intl.DateTimeFormatOptions,
): string {
  const [y, m, d = 1] = iso.split('-').map(Number);
  const loc = lang === 'es' ? 'es-419' : lang === 'pt' ? 'pt-BR' : lang;
  return new Intl.DateTimeFormat(loc, {
    timeZone: 'UTC',
    numberingSystem: 'latn',
    ...opts,
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** 月份短名，i 從 0 起。 */
export function monthShort(i: number, lang: string): string {
  return fmtDateFor(`2026-${i + 1}-1`, lang, { month: 'short' });
}
