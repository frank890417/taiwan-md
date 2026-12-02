/**
 * triggers.ts — 站上各處「嵌入」按鈕要帶的屬性，一支函式一種內容。
 *
 * 觸發點是一個連到嵌入中心的普通連結（沒 JS 也能用），加上 data-embed-* 讓
 * EmbedPopover 在原地打開面板。文章頁的側欄分享、文末分享列、簽名分享區，
 * 詞條頁、資料台灣每個指標，全部從這裡拿屬性，殼頁路徑與高度跟登記表同一份。
 * 設計：reports/design-embed-modules-2026-12-02.md §十一
 */
import { CONTENT_EMBEDS, type ContentEmbedId } from './registry';

export interface EmbedTriggerAttrs {
  href: string;
  'data-embed-trigger': '';
  'data-embed-src': string;
  'data-embed-title': string;
  'data-embed-height': number;
  /** GA：沿用 EventTracker 的 content_click（section／label 已是註冊過的維度，不新增） */
  'data-ga-section': 'embed';
  'data-ga-label': string;
}

function attrs(
  kind: ContentEmbedId,
  query: string,
  centerQuery: string,
): EmbedTriggerAttrs {
  const k = CONTENT_EMBEDS.find((x) => x.id === kind)!;
  return {
    href: `/embed/?${centerQuery}`,
    'data-embed-trigger': '',
    'data-embed-src': `${k.path}?${query}`,
    'data-embed-title': k.snippetTitle,
    'data-embed-height': k.height,
    'data-ga-section': 'embed',
    'data-ga-label': `open_${kind}`,
  };
}

/**
 * 文章：傳頁面的 pathname（Astro.url.pathname，build 時已 percent-encode）。
 * 去掉頭尾斜線，殼頁的 parseArticleRef 會再解析一次。
 */
export function articleEmbedTrigger(pathname: string): EmbedTriggerAttrs {
  const p = pathname.replace(/^\/+|\/+$/g, '');
  return attrs('card', `p=${p}`, `p=${p}`);
}

export function termEmbedTrigger(id: string): EmbedTriggerAttrs {
  const q = encodeURIComponent(id);
  return attrs('term', `id=${q}`, `term=${q}`);
}

export function statEmbedTrigger(id: string, lang: string): EmbedTriggerAttrs {
  const l = lang === 'zh-TW' ? 'zh-TW' : 'en';
  return attrs(
    'stat',
    `id=${encodeURIComponent(id)}&lang=${l}`,
    `stat=${encodeURIComponent(id)}`,
  );
}
