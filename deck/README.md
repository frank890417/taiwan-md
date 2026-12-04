# deck/：Taiwan.md 介紹簡報

線上看：<https://taiwan.md/deck/>（網站「關於」選單裡的「介紹簡報」）；英文版 <https://taiwan.md/deck/en/>（其他語言介面的選單連到這裡）。
任何人都可以拿這份簡報介紹 Taiwan.md：直接在網頁上播放，按 `P` 開講者模式（有講稿），
或用右上角選單下載成 HTML 帶去現場離線播。

這是一個 [open-slide](https://github.com/open-slide/open-slide) 專案（React，1920×1080 畫布）。
原始碼在這裡，建置結果放在 `../public/deck/`，跟著網站一起部署。

## 改簡報

```bash
cd deck
npm install
npm run dev      # 本機預覽，改 slides/taiwan-md/index.tsx 會即時更新
npm run build    # 建置到 ../public/deck/，commit 時兩邊一起進
```

- 每一頁是 `slides/taiwan-md/index.tsx` 裡的一個 `const Pxx: Page`，播放順序看檔尾的 `export default [...]`。
- 講稿在 `export const notes`，順序跟頁面一一對應；插頁或刪頁時兩邊要一起改。
- 圖在 `slides/taiwan-md/assets/`，一律 webp（長邊最多 2400px，已去掉 EXIF）。新增照片前先轉檔、去掉定位資訊。
- 樣式集中在檔案前段的 `css` 字串，全部限縮在 `.tmd-root` 底下。
- `npm run build` 會先跑 `scripts/sync-from-site.mjs`，從網站帶進兩份產物：識別系統色票（`identity.gen.ts`）
  和流量歷史快照（`analytics-history.snapshot.json`）。兩份都不要手改。

## 深色版與色票

右下角的按鈕、鍵盤 `T`、或網址加 `?theme=dark`／`?theme=light` 切換深淺。選擇存在瀏覽器裡（`twmd-deck-theme`），
講者模式的視窗會跟著同步。全螢幕播放和嵌入路由不顯示按鈕。

顏色只用變數，不寫死色碼：

- 第一層 `--id-*`（目前模式）與 `--idn-*`（深色組）從 `src/data/brand/identity.json` 產生，網站改色票，簡報下次建置就跟上。
- 第二層是頁面用的語意變數：`--paper`、`--surface`、`--panel`、`--ink`／`--ink-soft`／`--ink-fade`、`--line`、
  `--brand` 家族、`--signal` 家族（九重葛）、`--cat-*`（分類色，橙色＝紅磚橙）。淡色用 `-wash`、`-soft`、`-line` 或
  `color-mix(in srgb, var(--x) N%, transparent)`。
- `--night-*` 是不論深淺都維持深底的面（對應網站的夜色帶），上面的字用 `--night-ink` 系列。
- 嵌入的 taiwan.md 小卡加 `themed` 會帶上目前的 `?theme=`，卡片跟著簡報換色。

照片底板、陰影這類跟主題無關的顏色才可以寫死。

## 數字是活的

簡報裡標了 `<Live>` 的數字，播放時會讀 taiwan.md 的公開 JSON（`/api/*.json`，每次部署重新產生），
讀不到時顯示 `<Live>` 裡面寫的快照。在 taiwan.md 上同網域讀，在別處打開（下載的 HTML、本機 dev）就讀正式站。

新增一個活數字：

```tsx
<Live get={(d) => d.vitals.totalArticles}>1,198</Live>          // 1,198
<Live get={(d) => d.analytics.ga.totals.activeUsers} fmt={fmtWan}>17.9萬</Live>  // GA 近 28 天
```

`get` 取不到值（欄位改名、讀取失敗）時自動退回快照，不會出現 `undefined`。
接新欄位前先確認口徑跟畫面上那句話一致；口徑對不上的數字保留成標日期的快照，不要硬接。
常用的取值集中在 `L`（文章數、貢獻者、語言數、routine 條數、器官分數、流量、各家爬蟲）；
環圖、長條這類幾何要跟著數字走時用 `useLiveNumber`。快照數字請跟同一天的資料對齊，離線播放時才不會新舊混在一起。

講稿（`notes`）是純文字，不會即時更新：講稿裡不寫會變的數字，改成「看畫面上的數字」。

## 一年流量圖

GA、Search Console 兩頁畫上線以來每一天的讀者、曝光與點擊，資料是 `/api/dashboard-analytics-history.json`
（`scripts/tools/fetch-analytics-history.py`，每天早班資料刷新時更新）。讀不到時畫建置時帶進來的快照。

## 即時網頁

`<WebEmbed>` 只在播到那一頁時載入 iframe，其他時候（縮圖、講者模式的下一頁）顯示 `poster`。
`scale` 用比較大的視窗渲染網頁再縮小，小框裡也是桌機版面。點進 iframe 之後鍵盤焦點會自動還給簡報，方向鍵照樣翻頁。

`<SiteFigure>` 把 taiwan.md 某一頁裡的一個元素（例如 `/semiont/` 的生命體概念圖）單獨撐滿放進投影片：iframe 載入整頁後，
把其他部分藏起來，只留 `select` 指到的元素。只有同網域（簡報放在 taiwan.md/deck/）做得到；下載的 HTML 與本機 dev 顯示 `poster`。

## 文字版（給 AI 與搜尋引擎）

投影片全靠 JavaScript 畫出來，不跑 JavaScript 的爬蟲只看得到標題。`scripts/build.mjs` 建置時用
`scripts/deck-text.mjs` 解析原稿的語法樹（不執行程式），把每頁的分幕、標題、畫面文字、圖片說明與講稿輸出成
`/deck/outline.md`，同一份內容也放進播放頁的 `<noscript>`，`public/llms.txt` 有連結。
文字版裡的數字是原稿裡寫的快照，開頭一段另外寫建置當天從 `public/api/dashboard-vitals.json` 讀到的實際數字。
英文版的文字版在 `/deck/outline.en.md`。

## 英文版

繁中原稿是唯一來源，英文版在建置時產生，**不要手改 `slides/taiwan-md-en/`**（gitignored，每次建置重寫）。

- `i18n/en.json`：翻譯字典，key 是原稿裡的中文原句，value 是英文。行內標籤換成編號佔位（`<0>…</0>`、`<3/>`），
  翻譯時可以換順序，但每個編號要剛好出現一次；建置時對不上就停下來報錯。
- `scripts/i18n.mjs`：用 TypeScript 語法樹找出原稿裡所有畫面文字、圖片 alt、講稿，照字典換成英文，
  寫出 `slides/taiwan-md-en/index.tsx`。程式算出來的字（萬→K、月份、routine 時間）由原稿裡的 `LANG` 分支處理。
  英文版另外把字型換成 Source Serif 4／Source Sans 3（Noto Serif／Sans TC 的西文字形就是這兩套），
  英文標點才不會吃到中文字型的全形寬度。
- `i18n/en.css`：英文版專用的版面微調，只作用在 `.tmd-en`。英文平均比中文寬五成，能縮的字在字典裡縮，
  這裡只處理欄位本身太窄（例如一個中文字寬的標籤欄）。
- `i18n/en.links.json`：站內連結與內嵌頁的網址對照（原稿片段 → 英文站網址），在翻譯之前替換，原稿找不到某一條就停。
  沒有英文版的頁面不列：嵌入中心 `/embed/`、用語小卡（台灣說法對照，只有中文）、第 44 頁刻意示範的日文與阿拉伯文小卡。
  畫面上寫出來的網址文字（網址列、頁尾、程式碼範例）在 `en.json` 裡改。
- 原稿改了字或加了頁：`node scripts/i18n.mjs extract en` 列出還沒翻的句子（`i18n/en.todo.json`），
  翻好補進 `en.json` 再建置。沒翻到的句子會先顯示中文，建置時會提醒句數。
- 2026-12-03 第一版：992 句由 Claude 分身照術語表翻譯（台灣主權用語、黃魚鴞等專有名詞），再逐頁截圖比對版面、把撐破版面的句子縮短。

## 網址與路由

open-slide 用 history 路由，簡報本體在 `/deck/s/taiwan-md/?p=N`（英文版 `/deck/s/taiwan-md-en/?p=N`）。
Cloudflare 靜態站沒有「找不到就回 index.html」的設定，所以 `scripts/build.mjs` 把同一份 index.html 複製到
`s/<id>/`、`s/<id>/presenter/`、`s/<id>/embed/`，`/deck/`、`/deck/en/` 本身是轉址頁。

## 來源

2026-08 為 Generative AI 年會做的 Claude Design 簡報（「260818 Taiwan.md - GenAI」，2026-09-02 版），
2026-09-29 轉成 open-slide（逐頁像素比對 55/58 頁零差異），並加上天下決審時新增的四頁。
2026-12-03 搬進這個 repo：拿掉活動主辦封面、圖片轉 webp、數字改成即時讀取、加上三頁嵌入功能介紹與即時網頁、
色票改接識別系統並加上深色版、GA 與 Search Console 兩頁改成一年即時圖表、講稿重新對齊頁面。
從這裡開始直接維護 `index.tsx`，原本「Design 原稿 → open-slide」的轉換腳本已退役（會整個蓋掉手改的內容）。
