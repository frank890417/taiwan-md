/**
 * terminology-load.mjs — 讀 data/terminology/*.yaml、套收錄規則，回傳上站的詞條清單。
 *
 * 使用者：
 *   - src/pages/terminology/[id].astro getStaticPaths（每詞一頁，約 2,250 頁）
 *   - scripts/core/build-embed-data.mjs（/embed/term/ 用語小卡的分片）
 * 在這之前兩處各寫一份同樣的規則，註解互相提醒「要同步」；規則改一邊，另一邊的
 * 小卡就會跟詞條頁對不上。現在規則只住這裡。
 *
 * INCLUSION RULE（對齊轉換器約 1,800 組規則）：
 *   display.taiwan 非空；display.china 清洗後（去括號註解、取 / 前第一個）非空、
 *   不等於台灣說法、不是 N/A／（無…）；id 不是保留字；同 id 先到先贏（檔名排序）。
 *
 * 純 JS（不是 TS）：node 腳本與 Astro getStaticPaths 都能直接 import。
 * 「算不算中國用語」的說法不在這裡，在 src/utils/terminology-wording.ts。
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';

/** /terminology/ 底下的保留路徑，詞條 id 不能蓋掉它們。 */
export const RESERVED_TERM_IDS = new Set([
  'converter',
  'extension',
  'index',
  'quiz',
]);

/** 中國說法清洗：去全形／半形括號註解，有 / 取第一個。 */
export function cleanChina(raw) {
  if (!raw || raw.startsWith('N/A') || raw.startsWith('（無')) return raw;
  let s = raw;
  s = s.replace(/（[^）]*）/g, '');
  s = s.replace(/\([^)]*\)/g, '');
  if (s.includes('/')) s = s.split('/')[0];
  return s.trim();
}

/** fork_type 正規化成 A–F；舊值 semantic→C、orthographic→D；其餘空字串。 */
export function normForkKey(raw) {
  const v = (raw || '').trim();
  if (['A', 'B', 'C', 'D', 'E', 'F'].includes(v)) return v;
  if (v === 'semantic') return 'C';
  if (v === 'orthographic') return 'D';
  return '';
}

const flat = (s) =>
  String(s ?? '')
    .split('\n')
    .join(' ')
    .trim();
/**
 * 補充欄依空行分段，句子結束處的換行也算一段；段內折行接回去（兩側都是中日韓字就不留空白）。字一個不少。
 * notes 那格維持單行（flat），結構化資料與嵌入小卡讀它。
 */
const CJK = '[\\u3000-\\u303f\\u4e00-\\u9fff\\uff00-\\uffef]';
const CJK_BREAK = new RegExp(`(${CJK})\\s*\\n\\s*(?=${CJK})`, 'g');
const blocks = (s) =>
  String(s ?? '')
    .split(/\n\s*\n|(?<=[。！？：])[ \t]*\n/)
    .map((b) =>
      b
        .trim()
        .replace(CJK_BREAK, '$1')
        .replace(/\s*\n\s*/g, ' '),
    )
    .filter(Boolean);
const str = (s) => (s == null ? '' : String(s)).trim();

/** 總覽收錄每個有台灣說法的詞檔，包含沒有獨立頁與 id 相同的列。 */
export async function loadTerminologyOverview(termDir) {
  const files = (await readdir(termDir)).sort();
  const entries = [];
  for (const file of files) {
    if (!file.endsWith('.yaml') || file.startsWith('_')) continue;
    let d = null;
    try {
      d = parseYaml(await readFile(join(termDir, file), 'utf-8'));
    } catch {
      continue; // 壞掉的 YAML 跳過
    }
    if (!d) continue;

    const taiwan = flat(d.display?.taiwan ?? d.taiwan);
    if (!taiwan) continue;
    const china = flat(d.display?.china ?? d.china);
    // 不 trim：連到詞條頁時沿用原始 slug。
    const id = String(d.id || file.replace(/\.yaml$/, ''));
    entries.push({ file, id, taiwan, china, data: d });
  }
  return entries;
}

/**
 * @param {string} termDir data/terminology 的絕對路徑
 * @returns {Promise<Array<{
 *   id: string, file: string, taiwan: string, chinaClean: string, chinaRaw: string,
 *   hongkong: string, english: string, category: string, subcategory: string,
 *   forkKey: string, origin: string, taiwanPath: string, chinaPath: string,
 *   forkPoint: string, forkCause: string, usageExample: string, usageNote: string,
 *   notes: string, notesBlocks: string[], sources: string[], updated: string
 * }>>}
 */
export async function loadTerminology(termDir) {
  const entries = [];
  const seen = new Set();
  for (const { file, data: d, id } of await loadTerminologyOverview(termDir)) {
    const taiwan = str(d.display?.taiwan ?? d.taiwan);
    const chinaRaw = str(d.display?.china ?? d.china);
    if (!taiwan || !chinaRaw || chinaRaw === taiwan) continue;
    const chinaClean = cleanChina(chinaRaw);
    if (!chinaClean || chinaClean === taiwan) continue;
    if (chinaClean.startsWith('N/A') || chinaClean.startsWith('（無')) continue;

    if (RESERVED_TERM_IDS.has(id) || seen.has(id)) continue;
    seen.add(id);

    entries.push({
      id,
      file,
      taiwan,
      chinaClean,
      chinaRaw,
      hongkong: str(d.display?.hongkong),
      english: str(d.english),
      category: str(d.category),
      subcategory: str(d.subcategory),
      forkKey: normForkKey(d.fork_type || d.type || ''),
      origin: flat(d.etymology?.origin),
      taiwanPath: flat(d.etymology?.taiwan_path),
      chinaPath: flat(d.etymology?.china_path),
      forkPoint: flat(d.etymology?.fork_point),
      forkCause: flat(d.etymology?.fork_cause),
      usageExample: flat(d.usage?.example),
      usageNote: flat(d.usage?.note || d.usage?.exceptions),
      notes: flat(d.notes),
      notesBlocks: blocks(d.notes),
      sources: (d.sources ?? []).filter(Boolean).map((s) => String(s)),
      updated: str(d.updated ?? d.added),
    });
  }
  return entries;
}
