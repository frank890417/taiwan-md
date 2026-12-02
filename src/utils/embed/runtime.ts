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

/** 連回 Taiwan.md 的網址，帶 utm 讓 GA4 分得出從哪一種小卡來。 */
export function trackedUrl(path: string, medium: string, hash = ''): string {
  const u = new URL(path, location.origin);
  u.searchParams.set('utm_source', 'embed');
  u.searchParams.set('utm_medium', medium);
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
