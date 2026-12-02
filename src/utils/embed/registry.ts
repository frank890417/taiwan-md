/**
 * registry.ts — 站上所有「可以嵌進別人網站」的東西，一張登記表。
 *
 * 兩種來源：
 *   1. 內容小卡（本檔 CONTENT_EMBEDS）：一張殼頁服務一整類內容，靠網址參數決定是哪一篇。
 *   2. 互動工具內嵌板（專題登記檔 src/data/topics/*.json 的 tools[].embedPath）：每個工具一張。
 * 嵌入中心（/embed/）從這裡長出分頁與選單；新增第四種卡＝這裡加一筆＋寫一張殼頁。
 * 工具內嵌板不在這裡重列，由 listToolEmbeds() 從專題登記檔讀，專題加了工具就自動出現。
 *
 * 設計：reports/design-embed-modules-2026-12-02.md §九
 */
import { getAllTools, pickText } from '../topics/registry';

export type ContentEmbedId = 'card' | 'term' | 'stat';

export interface ContentEmbed {
  id: ContentEmbedId;
  /** 殼頁路徑 */
  path: string;
  /** 嵌入中心分頁名 */
  label: string;
  /** iframe title（無障礙名稱，寫進給別人的程式碼） */
  snippetTitle: string;
  /** 還沒收到高度訊息前的初始高度 */
  height: number;
}

export const CONTENT_EMBEDS: readonly ContentEmbed[] = [
  {
    id: 'card',
    path: '/embed/card/',
    label: '文章小卡',
    snippetTitle: 'Taiwan.md 文章小卡',
    // auto 尺寸在一般文章欄（360–640px）是左圖右文，實際高度約 200–260，收到高度訊息會再調
    height: 260,
  },
  {
    id: 'term',
    path: '/embed/term/',
    label: '用語小卡',
    snippetTitle: 'Taiwan.md 台灣用語小卡',
    height: 300,
  },
  {
    id: 'stat',
    path: '/embed/stat/',
    label: '數據小卡',
    snippetTitle: 'Taiwan.md 台灣數據小卡',
    height: 300,
  },
];

export interface ToolEmbed {
  /** 'housing/mortgage-calculator' */
  key: string;
  path: string;
  title: string;
  topic: string;
  height: number;
}

/** 互動工具內嵌板清單（中文標題；沒有 embedPath 的工具不列）。 */
export function listToolEmbeds(lang = 'zh-TW'): ToolEmbed[] {
  return getAllTools()
    .filter((t) => t.embedPath)
    .map((t) => ({
      key: `${t.topic.id}/${t.slug}`,
      path: t.embedPath,
      title: pickText(t.title, lang),
      topic: pickText(t.topic.title, lang),
      height: 640,
    }));
}
