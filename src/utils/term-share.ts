import { readFileSync } from 'node:fs';
import { recordJsonKey, untracked } from './build-deps';
import { termOgKey } from './term-og.mjs';

const manifest = 'public/og-term/manifest.json';
let hashes: Record<string, string> | undefined;

export function termImage(lang: string, id?: string) {
  if (lang !== 'zh-TW' && lang !== 'en') return;
  const key = termOgKey(lang, id);
  // 缺圖也要登記，補圖後增量建置才會重產這頁。
  recordJsonKey(manifest, 'entries', key);
  if (!hashes) {
    try {
      hashes = untracked(
        'term-og',
        () => JSON.parse(readFileSync(manifest, 'utf8')).entries,
        { silentFileReads: true },
      );
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      hashes = {};
    }
  }
  const hash = hashes?.[key];
  return hash ? `/og-term/${encodeURIComponent(key)}.png?v=${hash}` : undefined;
}
