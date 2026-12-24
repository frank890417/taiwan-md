/**
 * render-core.ts — 旅遊手冊（/travel/）事實標記的後處理，純函式、不碰 import.meta.glob，
 * node 可直接載入測試。讀檔與 widget 的 glob 在 facts.ts。
 *
 * 輸入：renderArticleHtml 出來的 HTML。
 *   - ```tw-fact 區塊 → <pre><code class="language-tw-fact">id1\nid2</code></pre>（內建，渲染成規則列）
 *   - ```tw-xxx 其他區塊 → 交給 widgets/ 註冊的 widget（見 widgets/README.md）；沒註冊的一律輸出空字串
 *   - 行內 {{fact:id}}／{{claim:id}} 原樣留在文字裡
 * 輸出：規則列、行內標記、widget，以及每個 <h2> 段落結尾的「來源（n）」收合區。
 * confidence 為 unverified、沒有 verifiedAt、或 id 不存在的條目，內容一個字都不輸出
 * （區塊裡直接省略，行內換成「請看官方頁」）。
 * 逾期判斷在瀏覽器（TravelStale.astro），這裡只把 data-verified／cadence／expires 帶出去。
 */
import { tx, txTree } from '../../i18n/overlay.ts';

export type Txt = string | { zh?: string; en?: string };

export interface TravelFact {
  id: string;
  claim: Txt;
  short?: Txt | null;
  sourceUrl: string;
  sourceName: Txt;
  sourceAnchor?: string;
  pageUpdated?: string | null;
  verifiedAt: string | null;
  verifiedBy?: string;
  cadence: string;
  tier: string;
  confidence: string;
  conflicts?: Array<{
    claim: Txt;
    sourceUrl: string;
    sourceName: Txt;
    sourceAnchor?: string;
  }>;
  expires?: string | null;
  note?: string;
  /** 節日等有日期的事實：ISO 日期（YYYY-MM-DD），區間給首尾兩天 */
  dates?: string[];
}

export type FactMap = Record<string, TravelFact>;

export interface VisaFree {
  sourceUrl: string;
  sourceName: Txt;
  pageUpdated?: string | null;
  verifiedAt: string | null;
  cadence: string;
  groups: Array<{
    days: number;
    label: Txt;
    conditions: Txt;
    countries: Array<{
      code: string;
      zh: string;
      en: string;
      note?: Txt | null;
    }>;
  }>;
  notes?: Array<{ zh: string; en: string; internal?: boolean }>;
}

/** 非事實 id 的來源（免簽名單、氣象署資料、站點表…）用 ctx.useSource 登記。 */
export interface SourceInput {
  url: string;
  name: Txt;
  verifiedAt: string | null;
  cadence?: string;
  expires?: string | null;
  single?: boolean;
  conflicts?: TravelFact['conflicts'];
}

export interface SourceRef {
  url: string;
  name: Txt;
  verifiedAt: string | null;
  cadence: string;
  expires: string;
  single: boolean;
  conflicts: NonNullable<TravelFact['conflicts']>;
}

/** 首頁章節入口卡用的資料，由模板提供。 */
export interface ChapterCard {
  c: string;
  href: string;
  title: string;
  blurb: string;
  icon: string;
  color: string;
  photo: { src: string; alt: string } | null;
}

export interface TravelWidgetCtx {
  lang: string;
  /** zh-TW 頁為 true，其他語言（讀英文散文）為 false */
  zh: boolean;
  byId: FactMap;
  isRenderable(f: TravelFact | undefined | null): f is TravelFact;
  /** {zh,en} 或字串 → 目前語言的字串 */
  pick(t: Txt | undefined | null): string;
  esc(s: string): string;
  /** 站上圖示的 inline svg；名稱不存在回空字串 */
  icon(name: string, label?: string): string;
  /** 行內短句（mode='fact'）或整句（'claim'）＋出處小圖示；不可渲染回空字串。會自動 use(id)。 */
  inline(id: string, mode?: 'fact' | 'claim'): string;
  /** data-verified／data-cadence／data-expires 屬性字串，給 widget 自己的列用，逾期時瀏覽器端會亮標 */
  staleAttrs(f: TravelFact): string;
  /** 登記本段用到的事實 id（來源收合區與頁首戳記用）。不可渲染的 id 會被忽略。 */
  use(id: string): void;
  /** 登記非事實 id 的來源 */
  useSource(s: SourceInput): void;
  visa: VisaFree | null;
  climate: any;
  transit: any;
  chapters: ChapterCard[];
}

export interface TravelWidget {
  /** 區塊語言名，例 'tw-answers' */
  kind: string;
  /** body 已解開 HTML entity，每行一列（空行略過）。回傳 HTML；沒東西可畫就回 ''。 */
  render(body: string, ctx: TravelWidgetCtx): string;
  /** 可選：瀏覽器端互動的 IIFE 原始碼。頁面用到這個 kind 時只輸出一次。要能在沒有它的情況下頁面照樣完整。 */
  clientScript?: string;
}

export interface RenderExtras {
  visa?: VisaFree | null;
  climate?: any;
  transit?: any;
  widgets?: TravelWidget[];
  icon?: (name: string, label?: string) => string;
  chapters?: ChapterCard[];
}

export interface RenderResult {
  html: string;
  usedIds: string[];
  oldestVerified: string | null;
  /** 本頁所有段落用到的不重複來源（以 sourceUrl 去重） */
  sources: SourceRef[];
  sourceCount: number;
}

export function isRenderable(
  f: TravelFact | undefined | null,
): f is TravelFact {
  return !!f && f.confidence !== 'unverified' && !!f.verifiedAt;
}

const STR = {
  'zh-TW': {
    single: '單一來源',
    conflict: '另一個官方頁寫法：',
    stale: '可能已變動',
    seeOfficial: '（請看官方頁）',
    sources: (n: number) => `來源（${n}）`,
    verified: '核對日',
  },
  en: {
    single: 'Single source',
    conflict: 'Another official page says: ',
    stale: 'May have changed',
    seeOfficial: '(see the official page)',
    sources: (n: number) => `Sources (${n})`,
    verified: 'Verified',
  },
};

export function travelStrings(lang: string) {
  return lang === 'zh-TW'
    ? STR['zh-TW']
    : {
        ...txTree(STR.en, lang, STR['zh-TW']),
        sources: (n: number) =>
          tx('Sources ({n})', lang, '來源（{n}）').replace('{n}', String(n)),
      };
}

export function pick(t: Txt | undefined | null, lang: string): string {
  if (t == null) return '';
  if (typeof t === 'string') return t;
  if (lang === 'zh-TW') return t.zh || t.en || '';
  return t.en ? tx(t.en, lang, t.zh) : t.zh || '';
}

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function unescapeHtml(s: string): string {
  return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');
}

function dataAttrs(
  verifiedAt: string | null,
  cadence: string,
  expires?: string | null,
): string {
  return (
    `data-verified="${esc(verifiedAt ?? '')}" ` +
    `data-cadence="${esc(cadence ?? '')}" ` +
    `data-expires="${esc(expires ?? '')}"`
  );
}

function safeUrl(u: string): string {
  return /^https?:\/\//i.test(u) ? u : '#';
}

function link(url: string, text: string): string {
  // 站上全域樣式已對 target=_blank 連結補 ::after「↗」，這裡不再自己加
  return `<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener">${esc(text)}</a>`;
}

const CADENCE_LIMIT: Record<string, number> = {
  monthly: 45,
  quarterly: 120,
  semiannual: 200,
  annual: 400,
};

function minDate(
  a: string | null,
  b: string | null | undefined,
): string | null {
  if (!b) return a;
  if (!a) return b;
  return b < a ? b : a;
}

/** 一個段落（或整頁）的來源收集器，以 sourceUrl 去重。 */
export class SourceCollector {
  map = new Map<string, SourceRef>();
  ids = new Set<string>();
  oldest: string | null = null;

  add(s: SourceInput) {
    if (!s.url) return;
    this.oldest = minDate(this.oldest, s.verifiedAt);
    const cur = this.map.get(s.url);
    if (!cur) {
      this.map.set(s.url, {
        url: s.url,
        name: s.name,
        verifiedAt: s.verifiedAt,
        cadence: s.cadence ?? '',
        expires: s.expires ?? '',
        single: !!s.single,
        conflicts: [...(s.conflicts ?? [])],
      });
      return;
    }
    cur.verifiedAt = minDate(cur.verifiedAt, s.verifiedAt);
    const lim = (c: string) => CADENCE_LIMIT[c] ?? 99999;
    if (s.cadence && lim(s.cadence) < lim(cur.cadence)) cur.cadence = s.cadence;
    if (s.expires && (!cur.expires || s.expires < cur.expires))
      cur.expires = s.expires;
    if (s.single) cur.single = true;
    for (const c of s.conflicts ?? [])
      if (
        !cur.conflicts.some(
          (x) =>
            x.sourceUrl === c.sourceUrl &&
            pickAny(x.claim) === pickAny(c.claim),
        )
      )
        cur.conflicts.push(c);
  }

  addFact(f: TravelFact) {
    this.ids.add(f.id);
    this.add({
      url: f.sourceUrl,
      name: f.sourceName,
      verifiedAt: f.verifiedAt,
      cadence: f.cadence,
      expires: f.expires,
      single: f.confidence === 'single',
      conflicts: f.conflicts,
    });
  }

  merge(o: SourceCollector) {
    for (const r of o.map.values()) this.add(r);
    for (const id of o.ids) this.ids.add(id);
  }

  list(): SourceRef[] {
    return [...this.map.values()];
  }
}

function pickAny(t: Txt): string {
  return typeof t === 'string' ? t : (t.en ?? t.zh ?? '');
}

function factDataAttrs(f: TravelFact): string {
  return dataAttrs(f.verifiedAt, f.cadence, f.expires);
}

/** 行內短句／整句＋出處小圖示（圖示只有 title／aria-label：機構名，沒有任何多餘文字）。 */
function inlineHtml(
  f: TravelFact,
  lang: string,
  mode: 'fact' | 'claim' = 'fact',
  nextChar = '',
): string {
  // {{fact:id}} 用短句（沒有短句退整句）；{{claim:id}} 一律用整句。
  let text =
    mode === 'claim'
      ? pick(f.claim, lang)
      : pick(f.short, lang) || pick(f.claim, lang);
  // 整句本身以句號結尾、散文又在標記後面接了標點，拿掉整句的句號，免得「。。」
  if (/^[。．.，,；;：:！!？?]/.test(nextChar))
    text = text.replace(/[。．.]\s*$/, '');
  const src = pick(f.sourceName, lang);
  return (
    `<span class="tv-inline" data-fact-id="${esc(f.id)}" ${factDataAttrs(f)}>${esc(text)}` +
    `<sup class="tv-ref"><a href="${esc(safeUrl(f.sourceUrl))}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup></span>`
  );
}

function ruleHtml(f: TravelFact, lang: string): string {
  const s = travelStrings(lang);
  const src = pick(f.sourceName, lang);
  return (
    `<li class="tv-rule" data-fact-id="${esc(f.id)}" data-tier="${esc(f.tier)}" ${factDataAttrs(f)}>` +
    `<span class="tv-rule-dot" aria-hidden="true"></span>` +
    `<span class="tv-rule-text">${esc(pick(f.claim, lang))}` +
    `<sup class="tv-ref"><a href="${esc(safeUrl(f.sourceUrl))}" target="_blank" rel="noopener" title="${esc(src)}" aria-label="${esc(src)}"></a></sup></span>` +
    `<span class="tv-fact-stale" hidden>${s.stale}</span>` +
    `</li>`
  );
}

/** 把一串 id 做成規則列清單（tw-fact 區塊用）。 */
export function renderFactList(
  ids: string[],
  lang: string,
  facts: FactMap,
  col?: SourceCollector,
): RenderResult {
  const used: string[] = [];
  const items: string[] = [];
  const local = col ?? new SourceCollector();
  for (const id of ids) {
    const f = facts[id];
    if (!isRenderable(f)) continue;
    items.push(ruleHtml(f, lang));
    used.push(f.id);
    local.addFact(f);
  }
  const sources = local.list();
  return {
    html: items.length ? `<ul class="tv-rules">${items.join('')}</ul>` : '',
    usedIds: used,
    oldestVerified: local.oldest,
    sources,
    sourceCount: sources.length,
  };
}

function sourcesHtml(col: SourceCollector, lang: string): string {
  const list = col.list();
  if (!list.length) return '';
  const s = travelStrings(lang);
  const zh = lang === 'zh-TW';
  const rows = list
    .map((r) => {
      const conflicts = r.conflicts
        .map(
          (c) =>
            `<span class="tv-src-conflict">${s.conflict}${esc(pick(c.claim, lang))}${zh ? '（' : ' ('}${link(c.sourceUrl, pick(c.sourceName, lang))}${zh ? '）' : ')'}</span>`,
        )
        .join('');
      return (
        `<li ${dataAttrs(r.verifiedAt, r.cadence, r.expires)}>` +
        `${link(r.url, pick(r.name, lang))}` +
        (r.verifiedAt
          ? `<span class="tv-src-date">${s.verified} ${esc(r.verifiedAt)}</span>`
          : '') +
        (r.single ? `<span class="tv-badge">${s.single}</span>` : '') +
        `<span class="tv-fact-stale" hidden>${s.stale}</span>` +
        conflicts +
        `</li>`
      );
    })
    .join('');
  return (
    `<details class="tv-sources"><summary>${s.sources(list.length)}</summary>` +
    `<ul class="tv-sources-list">${rows}</ul></details>`
  );
}

/**
 * 同源連續句子的出處圖示只留最後一個：下一個 tv-ref 的 href 相同、兩者之間沒有區塊邊界時，
 * 移除前一個 <sup class="tv-ref">（外層 span 與 data 屬性保留）。速查卡與撥號卡自有規則，整塊排除。
 */
function dedupeRefs(html: string): string {
  const keep: string[] = [];
  const guarded = html.replace(
    /<section class="tv-quick"[\s\S]*?<\/section>|<ul class="tv-dials"[\s\S]*?<\/ul>/g,
    (m) => `<!--TVKEEP${keep.push(m) - 1}-->`,
  );
  const tok =
    /(<sup class="tv-ref"><a href="([^"]*)"[^>]*><\/a><\/sup>)|<\/?(?:h[1-6]|div|section|table|figure|details|summary)[\s>]|<!--TVKEEP\d+-->/g;
  const drop: Array<[number, number]> = [];
  let last: { href: string; start: number; end: number } | null = null;
  for (const m of guarded.matchAll(tok)) {
    if (m[1]) {
      const start = m.index!;
      if (last && last.href === m[2]) drop.push([last.start, last.end]);
      last = { href: m[2], start, end: start + m[1].length };
    } else last = null;
  }
  let out = '';
  let pos = 0;
  for (const [a, b] of drop) {
    out += guarded.slice(pos, a);
    pos = b;
  }
  out += guarded.slice(pos);
  return out.replace(/<!--TVKEEP(\d+)-->/g, (_m, i) => keep[Number(i)]);
}

const FENCE_RE =
  /<pre><code class="language-(tw-[a-z0-9-]+)">([\s\S]*?)<\/code><\/pre>/g;
const INLINE_RE = /\{\{\s*(fact|claim):([A-Za-z0-9._-]+)\s*\}\}/g;

export function renderTravelHtml(
  html: string,
  lang: string,
  facts: FactMap,
  extras: RenderExtras = {},
): RenderResult {
  const s = travelStrings(lang);
  const zh = lang === 'zh-TW';
  const widgets = new Map<string, TravelWidget>();
  for (const w of extras.widgets ?? []) widgets.set(w.kind, w);
  const page = new SourceCollector();
  const scripts = new Map<string, string>();

  // 先依 <h2 切段：第一段是 h2 之前（章頭答案區），之後每個 h2 一段。每段各自收來源。
  const chunks = html.split(/(?=<h2[\s>])/);
  const out = chunks.map((chunk) => {
    const col = new SourceCollector();
    const ctx: TravelWidgetCtx = {
      lang,
      zh,
      byId: facts,
      isRenderable,
      pick: (t) => pick(t, lang),
      esc,
      icon: (name, label) => (extras.icon ? extras.icon(name, label) : ''),
      inline(id, mode = 'fact') {
        const f = facts[id];
        if (!isRenderable(f)) return '';
        col.addFact(f);
        return inlineHtml(f, lang, mode);
      },
      staleAttrs: factDataAttrs,
      use(id) {
        const f = facts[id];
        if (isRenderable(f)) col.addFact(f);
      },
      useSource: (src) => col.add(src),
      visa: extras.visa ?? null,
      climate: extras.climate ?? null,
      transit: extras.transit ?? null,
      chapters: extras.chapters ?? [],
    };

    let body = chunk.replace(FENCE_RE, (_m, kind: string, raw: string) => {
      const text = unescapeHtml(raw).replace(/\r/g, '');
      if (kind === 'tw-fact') {
        // 一行 `+ 標籤`：從下一行起的 id 收進原生 <details class="tv-more">（預設收合，內容仍在 HTML）
        const lines = text
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean);
        const mainIds: string[] = [];
        const more: Array<{ label: string; ids: string[] }> = [];
        for (const ln of lines) {
          if (ln.startsWith('+'))
            more.push({ label: ln.slice(1).trim(), ids: [] });
          else (more.length ? more[more.length - 1].ids : mainIds).push(ln);
        }
        let h = mainIds.length
          ? renderFactList(mainIds, lang, facts, col).html
          : '';
        for (const g of more) {
          const inner = renderFactList(g.ids, lang, facts, col).html;
          if (inner)
            h += `<details class="tv-more"><summary>${esc(g.label)}</summary>${inner}</details>`;
        }
        return h;
      }
      const w = widgets.get(kind);
      if (!w) return '';
      const h = w.render(text, ctx);
      if (h && w.clientScript && !scripts.has(kind))
        scripts.set(kind, w.clientScript);
      return h;
    });

    body = body.replace(
      INLINE_RE,
      (
        m,
        mode: 'fact' | 'claim',
        id: string,
        offset: number,
        whole: string,
      ) => {
        const f = facts[id];
        if (!isRenderable(f)) return s.seeOfficial;
        col.addFact(f);
        return inlineHtml(f, lang, mode, whole.charAt(offset + m.length));
      },
    );

    page.merge(col);
    return body + sourcesHtml(col, lang);
  });

  let result = dedupeRefs(out.join(''));

  // 其他語言頁顯示英文散文：手冊內的 /en/travel/ 連結換成本語言路徑，讀者留在自己的語言介面。
  // 其他站內文章（/en/food/… 這類）各語 slug 不同，維持英文版。
  if (lang !== 'zh-TW' && lang !== 'en')
    result = result.split('href="/en/travel/').join(`href="/${lang}/travel/`);

  for (const code of scripts.values())
    result += `<script>${code.replace(/<\/script/gi, '<\\/script')}</script>`;

  const sources = page.list();
  return {
    html: result,
    usedIds: [...page.ids],
    oldestVerified: page.oldest,
    sources,
    sourceCount: sources.length,
  };
}
