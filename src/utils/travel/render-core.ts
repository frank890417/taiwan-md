/**
 * render-core.ts — 旅遊手冊（/travel/）事實標記的後處理，純函式、不碰 import.meta.glob，
 * node 可直接載入測試。讀檔那層在 facts.ts。
 *
 * 輸入：renderArticleHtml 出來的 HTML。
 *   - ```tw-fact 區塊 → <pre><code class="language-tw-fact">id1\nid2</code></pre>
 *   - 行內 {{fact:id}} 原樣留在文字裡
 * 輸出：事實卡清單與行內標記。confidence 為 unverified、沒有 verifiedAt、或 id 不存在的條目，
 * 內容一個字都不輸出（區塊裡直接省略，行內換成「請看官方頁」）。
 * 逾期判斷在瀏覽器（見 template 頁尾 script），這裡只把 data-verified／cadence／expires 帶出去。
 */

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
}

export type FactMap = Record<string, TravelFact>;

export interface RenderResult {
  html: string;
  usedIds: string[];
  oldestVerified: string | null;
}

export function isRenderable(
  f: TravelFact | undefined | null,
): f is TravelFact {
  return !!f && f.confidence !== 'unverified' && !!f.verifiedAt;
}

const STR = {
  'zh-TW': {
    checked: '核對於',
    source: '來源：',
    prevails: '以官方頁面為準',
    single: '單一來源',
    conflict: '另一個官方頁寫法：',
    stale: '此條可能已變動，請以官方頁為準',
    seeOfficial: '（請看官方頁）',
    inlineTitle: (d: string | null, s: string) =>
      d ? `核對於 ${d} · 來源：${s}` : `來源：${s}`,
  },
  en: {
    checked: 'Checked',
    source: 'Source:',
    prevails: 'The official page prevails',
    single: 'Single source',
    conflict: 'Another official page says: ',
    stale: 'This may have changed; check the official page',
    seeOfficial: '(see the official page)',
    inlineTitle: (d: string | null, s: string) =>
      d ? `Checked ${d} · Source: ${s}` : `Source: ${s}`,
  },
};

export function travelStrings(lang: string) {
  return lang === 'zh-TW' ? STR['zh-TW'] : STR.en;
}

function pick(t: Txt | undefined | null, lang: string): string {
  if (t == null) return '';
  if (typeof t === 'string') return t;
  return (lang === 'zh-TW' ? t.zh || t.en : t.en || t.zh) || '';
}

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function dataAttrs(f: TravelFact): string {
  return (
    `data-verified="${esc(f.verifiedAt ?? '')}" ` +
    `data-cadence="${esc(f.cadence ?? '')}" ` +
    `data-expires="${esc(f.expires ?? '')}"`
  );
}

function safeUrl(u: string): string {
  return /^https?:\/\//i.test(u) ? u : '#';
}

function link(url: string, text: string): string {
  // 站上全域樣式已對 target=_blank 連結補 ::after「↗」，這裡不再自己加
  return `<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener">${esc(text)}</a>`;
}

function cardHtml(f: TravelFact, lang: string): string {
  const s = travelStrings(lang);
  const parts: string[] = [];
  if (f.tier !== 'T3') parts.push(`${s.checked} ${esc(f.verifiedAt!)}`);
  parts.push(`${s.source} ${link(f.sourceUrl, pick(f.sourceName, lang))}`);
  parts.push(s.prevails);
  const badge =
    f.confidence === 'single'
      ? ` <span class="tv-badge">${s.single}</span>`
      : '';
  const conflicts = (f.conflicts ?? [])
    .map(
      (c) =>
        `<p class="tv-fact-conflict">${s.conflict}${esc(pick(c.claim, lang))}${lang === 'zh-TW' ? '（' : ' ('}${link(c.sourceUrl, pick(c.sourceName, lang))}${lang === 'zh-TW' ? '）' : ')'}</p>`,
    )
    .join('');
  return (
    `<li class="tv-fact" data-fact-id="${esc(f.id)}" data-tier="${esc(f.tier)}" ${dataAttrs(f)}>` +
    `<p class="tv-fact-claim">${esc(pick(f.claim, lang))}${badge}</p>` +
    `<p class="tv-fact-meta">${parts.join(' · ')}</p>` +
    conflicts +
    `<p class="tv-fact-stale" hidden>${s.stale}</p>` +
    `</li>`
  );
}

function inlineHtml(
  f: TravelFact,
  lang: string,
  mode: 'fact' | 'claim' = 'fact',
  nextChar = '',
): string {
  const s = travelStrings(lang);
  // {{fact:id}} 用短句（沒有短句退整句）；{{claim:id}} 一律用整句。
  let text =
    mode === 'claim'
      ? pick(f.claim, lang)
      : pick(f.short, lang) || pick(f.claim, lang);
  // 整句本身以句號結尾、散文又在標記後面接了標點，拿掉整句的句號，免得「。。」
  if (/^[。．.，,；;：:！!？?]/.test(nextChar))
    text = text.replace(/[。．.]\s*$/, '');
  const src = pick(f.sourceName, lang);
  const title = s.inlineTitle(f.tier === 'T3' ? null : f.verifiedAt, src);
  return (
    `<span class="tv-inline" data-fact-id="${esc(f.id)}" ${dataAttrs(f)}>${esc(text)}` +
    `<sup class="tv-ref"><a href="${esc(safeUrl(f.sourceUrl))}" target="_blank" rel="noopener" title="${esc(title)}" aria-label="${esc(title)}"></a></sup></span>`
  );
}

function minDate(
  a: string | null,
  b: string | null | undefined,
): string | null {
  if (!b) return a;
  if (!a) return b;
  return b < a ? b : a;
}

/** 把一串 id 做成事實卡清單（首頁緊急資訊框、tw-fact 區塊共用）。 */
export function renderFactList(
  ids: string[],
  lang: string,
  facts: FactMap,
): RenderResult {
  const used: string[] = [];
  let oldest: string | null = null;
  const items: string[] = [];
  for (const id of ids) {
    const f = facts[id];
    if (!isRenderable(f)) continue;
    items.push(cardHtml(f, lang));
    used.push(f.id);
    oldest = minDate(oldest, f.verifiedAt);
  }
  return {
    html: items.length ? `<ul class="tv-facts">${items.join('')}</ul>` : '',
    usedIds: used,
    oldestVerified: oldest,
  };
}

// ── 免簽名單表（入境章 ```tw-visa-free 區塊）────────────────────────────
// 資料：src/data/travel/visa-free.json。名單外的國籍一律同一句通用說明，不為個別國籍另寫
// （中國籍、港澳居民怎麼寫要創辦人決定，2026-12-06 報告決定表第 4 題）。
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

const VF_STR = {
  'zh-TW': {
    caption: '免簽入境的國籍（外交部領事事務局名單）',
    conditions: '共同條件：',
    notListed:
      '名單上沒有你的國籍：入境前要先申請簽證或電子簽證，請看外交部領事事務局的簽證頁。',
    notes: '注意事項',
  },
  en: {
    caption:
      'Nationalities that can enter visa-free (Bureau of Consular Affairs list)',
    conditions: 'Conditions for all: ',
    notListed:
      'Not on the list? You need a visa or an eVisa before you travel. See the Bureau of Consular Affairs visa pages.',
    notes: 'Notes',
  },
};

export function renderVisaFree(
  v: VisaFree | null | undefined,
  lang: string,
): string {
  if (!v || !v.verifiedAt || !Array.isArray(v.groups) || v.groups.length === 0)
    return '';
  const zh = lang === 'zh-TW';
  const s = travelStrings(lang);
  const t = zh ? VF_STR['zh-TW'] : VF_STR.en;
  const name = (c: { zh: string; en: string }) => (zh ? c.zh : c.en);
  let mark = 0;
  const foot: string[] = [];
  const rows = v.groups
    .map((g) => {
      const list = g.countries
        .map((c) => {
          if (!c.note) return esc(name(c));
          mark += 1;
          foot.push(
            `<li value="${mark}">${esc(name(c))}${lang === 'zh-TW' ? '：' : ': '}${esc(pick(c.note, lang))}</li>`,
          );
          return `${esc(name(c))}<sup>${mark}</sup>`;
        })
        .join(zh ? '、' : ', ');
      return `<tr><th scope="row">${esc(pick(g.label, lang))}</th><td>${list}</td></tr>`;
    })
    .join('');
  const cond = pick(v.groups[0].conditions, lang);
  const notes = (v.notes ?? [])
    .filter((n) => !n.internal)
    .map((n) => `<li>${esc(zh ? n.zh : n.en)}</li>`)
    .join('');
  return (
    `<div class="tv-visa" data-verified="${esc(v.verifiedAt)}" data-cadence="${esc(v.cadence)}" data-expires="">` +
    `<div class="bp-tbl-wrap"><table class="tv-visa-table"><caption>${t.caption}</caption><tbody>${rows}</tbody></table></div>` +
    (foot.length ? `<ol class="tv-visa-foot">${foot.join('')}</ol>` : '') +
    (cond
      ? `<p class="tv-visa-cond"><b>${t.conditions}</b>${esc(cond)}</p>`
      : '') +
    (notes
      ? `<p class="tv-visa-notes-h"><b>${t.notes}</b></p><ul class="tv-visa-notes">${notes}</ul>`
      : '') +
    `<p class="tv-visa-not-listed">${esc(t.notListed)}</p>` +
    `<p class="tv-fact-meta">${s.checked} ${esc(v.verifiedAt)} · ${s.source} ${link(v.sourceUrl, pick(v.sourceName, lang))} · ${s.prevails}</p>` +
    `<p class="tv-fact-stale" hidden>${s.stale}</p>` +
    `</div>`
  );
}

const VISA_RE =
  /<pre><code class="language-tw-visa-free">[\s\S]*?<\/code><\/pre>/g;

const BLOCK_RE =
  /<pre><code class="language-tw-fact">([\s\S]*?)<\/code><\/pre>/g;
const INLINE_RE = /\{\{\s*(fact|claim):([A-Za-z0-9._-]+)\s*\}\}/g;

export function renderTravelHtml(
  html: string,
  lang: string,
  facts: FactMap,
  visa?: VisaFree | null,
): RenderResult {
  const s = travelStrings(lang);
  const used: string[] = [];
  let oldest: string | null = null;

  let out = html.replace(VISA_RE, () => {
    const h = renderVisaFree(visa, lang);
    if (h) oldest = minDate(oldest, visa!.verifiedAt);
    return h;
  });
  out = out.replace(BLOCK_RE, (_m, body: string) => {
    const ids = body
      .replace(/&#39;|&quot;|&amp;|&lt;|&gt;/g, '')
      .split(/\r?\n/)
      .map((x) => x.trim())
      .filter(Boolean);
    const r = renderFactList(ids, lang, facts);
    used.push(...r.usedIds);
    oldest = minDate(oldest, r.oldestVerified);
    return r.html;
  });

  out = out.replace(
    INLINE_RE,
    (m, mode: 'fact' | 'claim', id: string, offset: number, whole: string) => {
      const f = facts[id];
      if (!isRenderable(f)) return s.seeOfficial;
      used.push(f.id);
      oldest = minDate(oldest, f.verifiedAt);
      return inlineHtml(f, lang, mode, whole.charAt(offset + m.length));
    },
  );

  // 其他語言頁顯示英文散文：手冊內的 /en/travel/ 連結換成本語言路徑，讀者留在自己的語言介面。
  // 其他站內文章（/en/food/… 這類）各語 slug 不同，維持英文版。
  if (lang !== 'zh-TW' && lang !== 'en')
    out = out.split('href="/en/travel/').join(`href="/${lang}/travel/`);

  return { html: out, usedIds: [...new Set(used)], oldestVerified: oldest };
}
