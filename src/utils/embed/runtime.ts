/**
 * runtime.ts — 內容小卡殼頁（/embed/card/、/embed/term/、/embed/stat/）的共用瀏覽器端零件。
 *
 * 三張殼頁的流程都一樣：讀建置時塞進頁面的 JSON → 依網址參數取資料 → 用 DOM 組卡 →
 * 把 EmbedLayout 底部「連回原頁」與出處換成這一張的 → 查無就顯示空狀態。
 * 共同的那幾步住這裡；新增第四種卡只要寫「取資料」與「組卡」兩段。
 *
 * 不用 innerHTML：資料雖然是我們自己的，卡片會被放進別人的網站，一律走 textContent。
 * 設計：reports/design-embed-modules-2026-12-02.md §5、§九
 */

/** 建一個元素；text 走 textContent。 */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

/** 讀殼頁裡 <script type="application/json" id="…"> 的資料。 */
export function readJson<T>(id: string): T {
  const node = document.getElementById(id);
  return JSON.parse(node?.textContent || '{}') as T;
}

/**
 * 嵌了這張卡的那個網站（iframe 的 document.referrer 是宿主頁）。拿不到就 'unknown'。
 * 只取主機名，不帶路徑與參數。
 */
export function hostSite(): string {
  try {
    return document.referrer ? new URL(document.referrer).hostname : 'unknown';
  } catch {
    return 'unknown';
  }
}

/**
 * 連回 Taiwan.md 的網址，帶 utm 讓 GA4 把「從嵌入小卡點進來的讀者」跟一般流量分開：
 *   utm_source=embed（自成一個來源）、utm_medium=card／card-today／term／stat（哪一種卡）、
 *   utm_campaign=embed-cards、utm_content=宿主網站主機名（哪個網站帶來的）。
 * 小卡本身不載 GA：不在別人網站設 cookie，也不讓嵌入曝光混進全站瀏覽數；曝光看 Cloudflare。
 */
export function trackedUrl(path: string, medium: string, hash = ''): string {
  const u = new URL(path, location.origin);
  u.searchParams.set('utm_source', 'embed');
  u.searchParams.set('utm_medium', medium);
  u.searchParams.set('utm_campaign', 'embed-cards');
  u.searchParams.set('utm_content', hostSite());
  if (hash) u.hash = hash;
  return u.toString();
}

/** 新分頁開啟的外連（卡片在 iframe 裡，原地導走會只換掉 iframe）。 */
export function externalLink(href: string, cls: string, text?: string) {
  const a = el('a', cls, text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

/** 卡片組好之後：換掉 EmbedLayout 底部連結、出處、分頁標題。 */
export function finishCard(
  root: HTMLElement,
  opts: {
    openHref?: string;
    source?: Node | string;
    title?: string;
    /** 嵌入中心要帶的參數（'p=…'、'term=…'、'stat=…'），給底部「嵌入到你的網站」 */
    selfQuery?: string;
    /** 底部「嵌入到你的網站」換成卡片語言的字 */
    selfLabel?: string;
  },
) {
  root.removeAttribute('aria-busy');
  const self = document.querySelector<HTMLAnchorElement>('[data-embed-self]');
  if (self) {
    if (opts.selfQuery)
      self.href = `${location.origin}/embed/?${opts.selfQuery}`;
    if (opts.selfLabel) self.textContent = `⧉ ${opts.selfLabel}`;
  }
  if (opts.openHref) {
    const open = document.querySelector<HTMLAnchorElement>('[data-embed-open]');
    if (open) open.href = opts.openHref;
  }
  if (opts.source != null) {
    const src = document.querySelector<HTMLElement>('[data-embed-source]');
    if (src) {
      src.replaceChildren(opts.source);
      src.closest('p')?.removeAttribute('hidden');
    }
  }
  if (opts.title) document.title = `${opts.title} — Taiwan.md`;
}

/** 查無或讀取失敗：顯示一句話，不留白畫面。 */
export function showEmpty(root: HTMLElement, message: string) {
  root.replaceChildren(el('p', 'emb-empty', message));
  root.removeAttribute('aria-busy');
}

/** 設定內嵌頁的語言與方向（卡片語言由內容決定，殼頁本身是中文路徑）。 */
export function setDocLang(lang: string, dir: string = 'ltr') {
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
}

/** 抓 JSON；非 2xx 或解析失敗回 null。 */
export async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// ── 通用尺寸（RWD）────────────────────────────────────────────────────────────
// 三種卡共用一套尺寸：小（側欄、手機）、中（文章欄）、大（寬版）。預設 auto：
// 依卡片實際寬度換版面，iframe 被放進多寬的欄位就長成哪一種。每種卡自己決定各尺寸
// 顯示多少內容（例如文章卡：小＝無封面＋兩行描述、中＝左圖右文＋三行、大＝封面在上＋四行）。
// 共用的顯示規則在 styles/embed-cards.css（.emb-s／.emb-m／.emb-l、.emb-hide-s 等）。

/**
 * s 小、m 中、l 大，加上 v 直式（上圖下文，2026-12-02 哲宇：手機上不一定都要橫式）。
 * v 只對有封面的文章卡有意義；用語卡、數據卡收到 v 當 s 處理（narrowAs 不設就不會出現）。
 */
export type EmbedSize = 's' | 'm' | 'l' | 'v';

/** auto 模式的斷點（卡片寬度，px）：< S_MAX 是小、< M_MAX 是中、其餘是大。 */
export const SIZE_BREAKPOINTS = { S_MAX: 360, M_MAX: 640 } as const;

/** 網址參數 → 尺寸。接受 s／m／l／v／auto，舊的 v=compact 視同 s。 */
export function sizeParam(params: URLSearchParams): EmbedSize | 'auto' {
  const v = (params.get('size') || '').toLowerCase();
  if (v === 's' || v === 'm' || v === 'l' || v === 'v') return v;
  if (params.get('v') === 'compact') return 's';
  return 'auto';
}

/**
 * 給卡片根節點掛上 emb-s／emb-m／emb-l／emb-v；auto 時跟著寬度變。
 * opts.narrowAs：auto 模式下窄寬（< S_MAX）要用哪一種。文章卡有封面時傳 'v'
 * （手機、側欄上圖下文），沒封面維持 's'。
 * opts.allowV：這張卡支不支援直式；不支援時明確指定的 v 退成 s。
 */
export function watchSize(
  root: HTMLElement,
  pref: EmbedSize | 'auto',
  opts: { narrowAs?: EmbedSize; allowV?: boolean } = {},
) {
  const narrow = opts.narrowAs ?? 's';
  const fixed: EmbedSize | 'auto' = pref === 'v' && !opts.allowV ? 's' : pref;
  const apply = () => {
    const w = root.getBoundingClientRect().width;
    const size: EmbedSize =
      fixed !== 'auto'
        ? fixed
        : w < SIZE_BREAKPOINTS.S_MAX
          ? narrow
          : w < SIZE_BREAKPOINTS.M_MAX
            ? 'm'
            : 'l';
    if (root.dataset.size === size) return;
    root.classList.remove('emb-s', 'emb-m', 'emb-l', 'emb-v');
    root.classList.add(`emb-${size}`);
    root.dataset.size = size;
  };
  apply();
  if (fixed === 'auto' && typeof ResizeObserver === 'function') {
    new ResizeObserver(apply).observe(root);
  }
}
