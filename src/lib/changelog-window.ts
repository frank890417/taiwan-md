/**
 * /changelog 的視窗切法（issue #2174、OBSERVER-QUEUE #142 選項 A）。
 *
 * 一頁渲染全部歷史已經不可行：9,999 筆時單頁 17MB，main 上有一萬九千多筆，
 * 每個月還多兩、三千筆。所以伺服器只渲染「最近一段」，更早的按月份由瀏覽器讀
 * `/api/changelog/{YYYY-MM}.json`（src/pages/api/changelog/[month].json.ts）。
 *
 * 切法一律用 commit 日期字串當 key（`date.slice(0, 10)`，作者時區的 YYYY-MM-DD，
 * 跟頁面按日分組用的是同一個 key），不用陣列位置。git log 照 committer date
 * 排序，author date 不保證單調，用位置切會讓同一天的 commit 一半在伺服器、
 * 一半在月檔，或兩邊都有。
 *
 * 視窗對齊月份：從「最新一天往前 CHANGELOG_MIN_WINDOW_DAYS 天」那天所在月份的
 * 1 號開始渲染。這樣伺服器渲染的月份都是整月，瀏覽器每按一次就載入一個完整的
 * 月份，左欄不會出現「同一個月一半在、一半不在」。代價是視窗長度在
 * MIN 天到 MIN+30 天之間浮動。
 */

/** 伺服器至少渲染最近幾天（再往前對齊到那天所在月份的 1 號）。 */
export const CHANGELOG_MIN_WINDOW_DAYS = 14;

export interface DatedCommit {
  date: string;
}

export interface ChangelogMonthSummary {
  /** YYYY-MM */
  key: string;
  /** 這個月在全部歷史裡的筆數 */
  total: number;
  /** 這個月沒有被伺服器渲染、要由瀏覽器載入的筆數 */
  unloaded: number;
}

export interface ChangelogSplit<T> {
  /** 伺服器渲染日 key >= cutoffDay 的 commit；空歷史時為空字串 */
  cutoffDay: string;
  windowCommits: T[];
  /** 全部月份，新到舊 */
  months: ChangelogMonthSummary[];
}

export function dayKey(date: string): string {
  return date.slice(0, 10);
}

export function monthKey(date: string): string {
  return date.slice(0, 7);
}

/**
 * 最新一天往前推 (minDays - 1) 天，取那天所在月份的 1 號。
 * 用 UTC 做日期運算，只處理日期字串，不受建置機器時區影響。
 */
export function windowCutoffDay(
  newestDay: string,
  minDays = CHANGELOG_MIN_WINDOW_DAYS,
): string {
  const ms = Date.parse(`${newestDay}T00:00:00Z`);
  if (Number.isNaN(ms)) return '';
  const back = new Date(ms - Math.max(minDays - 1, 0) * 86_400_000);
  return `${back.toISOString().slice(0, 7)}-01`;
}

/**
 * 把全部歷史切成「伺服器渲染的視窗」與「按月載入的其餘部分」。
 *
 * 最新一天取第一筆的日期（git log 的第一筆是最新的 commit）。不取全部日期的
 * 最大值：作者機器時鐘錯成未來日期的一筆 commit 會把整個視窗推走。
 */
export function splitChangelog<T extends DatedCommit>(
  commits: T[],
  minDays = CHANGELOG_MIN_WINDOW_DAYS,
): ChangelogSplit<T> {
  if (!commits.length) return { cutoffDay: '', windowCommits: [], months: [] };

  const cutoffDay = windowCutoffDay(dayKey(commits[0].date), minDays);
  const windowCommits = commits.filter((c) => dayKey(c.date) >= cutoffDay);

  const byMonth = new Map<string, ChangelogMonthSummary>();
  for (const c of commits) {
    const key = monthKey(c.date);
    let m = byMonth.get(key);
    if (!m) {
      m = { key, total: 0, unloaded: 0 };
      byMonth.set(key, m);
    }
    m.total++;
    if (dayKey(c.date) < cutoffDay) m.unloaded++;
  }

  const months = [...byMonth.values()].sort((a, b) =>
    b.key.localeCompare(a.key),
  );
  return { cutoffDay, windowCommits, months };
}

/** 月檔給瀏覽器時的同一條規則：只留伺服器沒渲染的那幾天。 */
export function commitsBeforeCutoff<T extends DatedCommit>(
  commits: T[],
  cutoffDay: string,
): T[] {
  return commits.filter((c) => dayKey(c.date) < cutoffDay);
}

/** 按 YYYY-MM 分組（月檔的產出單位），保留原本順序。 */
export function groupByMonth<T extends DatedCommit>(
  commits: T[],
): Map<string, T[]> {
  const out = new Map<string, T[]>();
  for (const c of commits) {
    const key = monthKey(c.date);
    const list = out.get(key);
    if (list) list.push(c);
    else out.set(key, [c]);
  }
  return out;
}
