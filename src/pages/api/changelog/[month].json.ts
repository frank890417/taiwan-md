/**
 * /api/changelog/{YYYY-MM}.json — /changelog 按月載入的月檔
 * （issue #2174、OBSERVER-QUEUE #142 選項 A）。
 *
 * /changelog 伺服器只渲染最近一段（src/lib/changelog-window.ts），更早的月份由
 * 瀏覽器按「載入更早的更新」或左欄月份讀這裡。資料跟頁面是同一份全歷史
 * （fetchCommitFeed() 不帶上限，production build 共用一次 git log），所以頁首總數、
 * 左欄每月筆數跟月檔內容出自同一次計算。
 *
 * type／icon 在這裡用 commits.ts 同一組函式算好再交給瀏覽器，前端不再寫第二份
 * commit 分類規則。每個月一個檔、不分語言（commit 訊息本來就不翻譯），十三個
 * 語言的 /changelog 共用。
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import {
  commitIcon,
  commitType,
  fetchCommitFeed,
  type Commit,
} from '../../../lib/commits';
import { groupByMonth } from '../../../lib/changelog-window';
import { recordDep } from '../../../utils/build-deps';

export const getStaticPaths = (async () => {
  const { commits } = await fetchCommitFeed();
  return [...groupByMonth(commits)]
    .filter(([month]) => /^\d{4}-\d{2}$/.test(month))
    .map(([month, list]) => ({ params: { month }, props: { list } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ list: Commit[] }> = ({ params, props }) => {
  // 頁面輸入帳：資料是 getStaticPaths 算好帶進來的（當下不屬於任何頁），在這裡補記
  recordDep('src/data/changelog-feed.json');
  const body = JSON.stringify({
    month: params.month,
    count: props.list.length,
    commits: props.list.map((c) => ({
      hash: c.hash,
      date: c.date,
      author: c.author || '',
      message: c.message,
      type: commitType(c.message),
      icon: commitIcon(c.message),
      articles: c.articles || [],
    })),
  });
  return new Response(body, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
