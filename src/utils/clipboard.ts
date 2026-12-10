/**
 * clipboard.ts — 複製文字到剪貼簿（瀏覽器端）。
 *
 * 先試 navigator.clipboard（只在安全環境可用），失敗就選取傳進來的欄位（沒傳就借一個臨時
 * textarea）走 document.execCommand('copy')。兩條都失敗回 false，呼叫端顯示「請手動複製」。
 * 使用者：嵌入中心（/embed/）、工具頁的 EmbedSnippet、文章側欄與文末的複製連結／分享鈕。
 */
/**
 * 這一頁要分享出去的網址，一定是 ASCII：
 * 1. 元素自帶的 data-share-url（build 時由 src/utils/share-url.ts 算好，中文文章是英文別名）
 * 2. <link rel="canonical">（SEO.astro 輸出，已 percent-encode、有結尾斜線、不帶 query）
 * 3. location.origin + location.pathname（瀏覽器給的 pathname 本來就是編碼過的）
 * 刻意不用 location.href：它會帶上 ?utm_source=、?fbclid= 與 #段落，轉貼出去就一路傳下去。
 */
export function pageShareUrl(el?: HTMLElement | null): string {
  const fromEl = el?.dataset.shareUrl;
  if (fromEl) return fromEl;
  const canonical = document
    .querySelector<HTMLLinkElement>('link[rel="canonical"]')
    ?.getAttribute('href');
  if (canonical) return canonical;
  return location.origin + location.pathname;
}

export async function copyText(
  text: string,
  fallbackField?: HTMLTextAreaElement | HTMLInputElement | null,
): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* 走下面的退路 */
  }
  // 沒有現成欄位（複製連結鈕）就借一個臨時 textarea，用完拿掉。
  const temp = fallbackField ? null : document.createElement('textarea');
  const field = fallbackField ?? temp!;
  if (temp) {
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
  }
  field.focus();
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    temp?.remove();
  }
}
