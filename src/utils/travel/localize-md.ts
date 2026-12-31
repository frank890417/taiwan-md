/**
 * localize-md.ts — 旅遊手冊英文散文（src/data/travel/chapters/en/*.md）逐句換成其他語言。
 *
 * 散文裡夾了段落標記、區塊語法與事實 id，不能整份丟去翻。這裡只取「給人讀的那幾種行」
 * 走譯文疊層，其餘原樣保留：
 *   - 一般段落行、## 標題文字（不含 {#…}）、### 標題、<summary>…</summary>
 *   - 區塊裡的「+ 小標」「# 小標」與用 | 分欄時的文字欄；事實 id、圖示名、中文文章路徑不動
 * 英文站內連結（/en/分類/slug）改成該語言版本；該語言沒有那一篇就留英文版。
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { tx } from '../../i18n/overlay.ts';

/** 各區塊第幾欄是文字（從 0 起）。沒列的區塊只看「+」「#」小標。 */
const TEXT_COLS: Record<string, number[]> = {
  'tw-ten': [0],
  'tw-prices': [2],
  'tw-steps': [2],
  'tw-answers': [2],
  'tw-dial': [3],
  'tw-quickcard': [0],
  'tw-transit-matrix': [0],
  'tw-articles': [1],
};

function localizeLinks(md: string, lang: string): string {
  return md.replace(/\(\/en\/([a-z-]+)\/([^)#\s]+)/g, (m, cat, slug) => {
    const folder = cat[0].toUpperCase() + cat.slice(1);
    const file = `knowledge/${lang}/${folder}/${slug.replace(/\/$/, '')}.md`;
    return existsSync(resolve(process.cwd(), file))
      ? `(/${lang}/${cat}/${slug}`
      : m;
  });
}

function fenceLine(line: string, kind: string, lang: string): string {
  const head = line.match(/^(\s*[+#]\s+)([^|]+)(.*)$/);
  if (head) return `${head[1]}${tx(head[2].trim(), lang)}${head[3]}`;
  if (!line.includes('|') && !line.includes('~')) return line;
  const cols = TEXT_COLS[kind] ?? [];
  return line
    .split('|')
    .map((c, i) => {
      if (cols.includes(i) && c.trim())
        return c.replace(c.trim(), () => tx(c.trim(), lang));
      // 對照表格子的「事實 id~短標」
      const m = c.match(/^(\s*[a-z0-9.-]+~)(.+?)(\s*)$/);
      return m ? `${m[1]}${tx(m[2], lang)}${m[3]}` : c;
    })
    .join('|');
}

export function localizeChapterMd(
  md: string | null,
  lang: string,
): string | null {
  if (!md || lang === 'zh-TW' || lang === 'en') return md;
  let kind: string | null = null;
  return md
    .split('\n')
    .map((line) => {
      const fence = line.match(/^\s*```(\S*)/);
      if (fence) {
        kind = kind === null ? fence[1] || 'text' : null;
        return line;
      }
      if (kind !== null) return fenceLine(line, kind, lang);
      if (!line.trim()) return line;
      const h = line.match(/^(#{2,4}\s+)(.+?)(\s*\{#[^}]*\})?\s*$/);
      if (h) return `${h[1]}${tx(h[2], lang)}${h[3] ?? ''}`;
      if (/^\s*</.test(line))
        return line.replace(
          /(<summary>)(.*?)(<\/summary>)/,
          (_, a, b, c) => a + tx(b, lang) + c,
        );
      return localizeLinks(tx(line, lang), lang);
    })
    .join('\n');
}
