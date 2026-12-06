# 旅遊手冊 widgets

章節散文（`src/data/travel/chapters/{zh,en}/*.md`）裡的 ` ```tw-xxx ` 區塊，由這個資料夾裡同名的 widget 渲染成 HTML。設計脈絡：`reports/design-taiwan-travel-handbook-2026-12-06.md` §十六、§十七。

## 怎麼加一個 widget

1. 新增 `tw-xxx.ts`，`export default` 一個物件：

   ```ts
   import type { TravelWidget } from '../render-core';
   import { rows } from '../widget-utils';

   const widget: TravelWidget = {
     kind: 'tw-xxx',
     render(body, ctx) {
       // body：區塊內文，已解開 HTML entity；rows(body) 以 | 分欄
       return ''; // 沒東西可畫就回空字串，頁面不留殘骸
     },
     clientScript: undefined, // 可選：瀏覽器端互動 IIFE，頁面用到才輸出一次
   };
   export default widget;
   ```

2. `facts.ts` 用 `import.meta.glob('./widgets/*.ts', { eager: true })` 自動註冊，不用改別的檔。未註冊的 kind 輸出空字串。
3. 樣式放 `src/styles/travel/xxx.css`，模板自動載入整個資料夾。

## ctx 可以用的東西（定義在 `render-core.ts` 的 `TravelWidgetCtx`）

| 名稱                                     | 用途                                                                |
| ---------------------------------------- | ------------------------------------------------------------------- |
| `lang`、`zh`                             | 目前頁面語言；zh-TW 頁讀中文散文，其他 12 語讀英文散文              |
| `byId`、`isRenderable(f)`                | 事實表；**未驗證或不存在的 id 一律不畫**                            |
| `pick(t)`、`esc(s)`                      | 取目前語言的字串、HTML 跳脫                                         |
| `inline(id, mode)`                       | 行內短句（`'fact'`）或整句（`'claim'`）＋出處小圖示，會自動登記來源 |
| `use(id)`                                | 只登記來源、不輸出文字（自己排版事實時用）                          |
| `useSource({...})`                       | 登記非事實 id 的來源（免簽名單、氣象署資料、站點表）                |
| `staleAttrs(f)`                          | 逾期屬性字串，加在自己的列上，瀏覽器端會自動亮「可能已變動」        |
| `icon(name)`                             | 站上行線圖示（`src/icons/taiwan-icons.mjs`）                        |
| `visa`、`climate`、`transit`、`chapters` | `visa-free.json`、`climate.json`、`transit.json`、首頁章卡資料      |

## tw-fact 摺疊

`tw-fact` 區塊（每行一個事實 id）裡，一行 `+ 標籤` 表示從下一行起的 id 收進原生 `<details class="tv-more">`，預設收合、不靠 JS、內容仍在 HTML 裡。

## tw-checklist 清單

`tw-checklist` 區塊每行 `狀態 | 事實 id`，狀態是 `free`（免稅）、`limit`（有限量）、`declare`（要申報）、`no`（不能帶）、`fine`（罰則）、`info`（須知）；`# 組標題` 一行為可選的分組小標。每列是原生 `<details>`：summary 只有「圖示＋狀態文字＋事實 short（第一組數字放大）」，展開才是完整 claim。事實缺 `short` 時退回整句 claim，所以上這個 widget 的事實應先補 `short`。

## 三條規矩

1. **數字只從資料來**。widget 裡不寫死任何規定、價格、日期、數量；要的資料不在 JSON 就先補事實（走核對腳本），不要寫進程式或散文。
2. **預設全部看得見**（graph.md §三.9）：伺服器先把完整內容畫出來，JS 只做篩選、標亮、列印。關掉 JS 頁面照樣完整。
3. **照識別手冊**（/brand，v3.0）：顏色只用 `--id-*` token，資料圖用手冊的類別六色與序列五階；卡片 1 px 線、圓角 8 px、標籤 16 px、不加陰影；數字用 IBM Plex Mono；方向一律 inline-start／inline-end（阿拉伯文頁會翻轉）。

改完跑 `python3 scripts/tools/travel-fact-check.py`（會檢查所有 tw-\* 區塊裡的事實 id）。
