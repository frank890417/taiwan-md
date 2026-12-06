/**
 * chapters.ts — 讀 src/data/travel/chapters/{zh,en}/<章>.md 的散文。
 * zh-TW 讀 zh，其他語言都讀 en。檔案不存在回 null，頁面顯示「這一章還在寫」。
 */
const modules = import.meta.glob('../../data/travel/chapters/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function stripFrontmatter(md: string): string {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

export function getChapterMd(lang: string, chapter: string): string | null {
  const dir = lang === 'zh-TW' ? 'zh' : 'en';
  const key = `../../data/travel/chapters/${dir}/${chapter}.md`;
  const raw = modules[key];
  if (typeof raw !== 'string' || !raw.trim()) return null;
  return stripFrontmatter(raw);
}
