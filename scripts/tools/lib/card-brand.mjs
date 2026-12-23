// 孢子圖（方圖與 IG 輪播）共用的標誌素材：花磚深色版＋標準字，內嵌成 data URI。
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const BRAND_DIR = join(
  resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..'),
  'public',
  'brand',
);
export const dataUri = (buf, mime) =>
  `data:${mime};base64,${Buffer.from(buf).toString('base64')}`;

/** 標誌與標準字。手冊：磚 64 px 以上用渲染版，以下用平塗版；深底、白底各有一版。 */
export function brandAssets(theme = 'dark') {
  const dark = theme === 'dark';
  let wordmark = readFileSync(join(BRAND_DIR, 'taiwanmd-wordmark.svg'), 'utf8');
  if (dark)
    wordmark = wordmark
      .replace(/#13222a/gi, '#f4f0ea')
      .replace(/#007864/gi, '#00d4aa');
  const tile = `tile/render/mark-${dark ? 'dark' : 'light'}-256.png`;
  return {
    tile: dataUri(readFileSync(join(BRAND_DIR, tile)), 'image/png'),
    wordmark: dataUri(wordmark, 'image/svg+xml'),
  };
}
