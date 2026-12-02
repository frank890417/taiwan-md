/**
 * clipboard.ts — 複製文字到剪貼簿（瀏覽器端）。
 *
 * 先試 navigator.clipboard（只在安全環境可用），失敗就選取傳進來的欄位走
 * document.execCommand('copy')。兩條都失敗回 false，呼叫端顯示「請手動複製」。
 * 使用者：嵌入中心（/embed/）、工具頁的 EmbedSnippet。
 */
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
  if (!fallbackField) return false;
  fallbackField.focus();
  fallbackField.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  }
}
