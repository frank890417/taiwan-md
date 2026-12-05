---
title: '/dashboard 改版研究：THINK 盤點原檔'
date: 2026-12-05
session: dashboard 改版研究線（主線派工）
status: 原檔（報告的證據層；報告本體在 reports/design-dashboard-redesign-2026-12-05.md）
---

# /dashboard 現況盤點（2026-12-05 13:47 起，草稿 commit 14:08:24 前完成）

> 量測方法：Playwright（repo 內 `node_modules/playwright`，headless Chromium）開 https://taiwan.md/dashboard/ 。
> 任務指定「內建瀏覽器」，內建瀏覽器只用來開頁確認，截圖與量測改用 Playwright，因為要落檔、要能重跑同一把尺。
> 三支腳本在 `tools/`：`01-shots-4up.mjs`（四張首屏＋整頁）、`02-dark-and-metrics.mjs`（深色重拍＋效能／段落量測）、`03-sections-and-text.mjs`（逐段截圖＋頁面文字）。
> 效能數字是**單次、桌機、快網路的實驗室值**，不是真實使用者的 field data。
> 截圖帶英文切換橫幅，是 headless 語系（en-US）觸發的，真實台灣讀者不一定看到。

## 1. 截圖

| 檔案                                          | 說明                                        |
| --------------------------------------------- | ------------------------------------------- |
| `screens/desktop-1440-light-{fold,full}.webp` | 桌機 1440×900 淺色，整頁 24,398px           |
| `screens/desktop-1440-dark-{fold,full}.webp`  | 桌機深色（`localStorage tw-md-theme=dark`） |
| `screens/mobile-390-light-{fold,full}.webp`   | 手機 390×844 淺色，整頁 31,455px            |
| `screens/mobile-390-dark-{fold,full}.webp`    | 手機深色                                    |
| `screens/sections/01…16-*.webp`               | 桌機逐段截圖（deviceScaleFactor 0.6）       |

檔案格式：拍完後全部轉 WebP（quality 55）控制 repo 大小，6.7MB → 2.0MB。整頁圖高度超過 WebP 上限 16,383px，等比縮到該高度（桌機約 967px 寬、手機約 203px 寬），細節以逐段截圖為準。

方法註記：第一次只設 Playwright `colorScheme: dark`，截出來仍是淺色。本站深色由讀者設定面板寫 `localStorage tw-md-theme` 決定。全站預設淺色是哲宇的決定（`HeadInlineScripts.astro` 註解有原話），讀者可選「跟隨系統」。所以系統設深色的讀者第一次來看到淺色頁是刻意結果，本次改版不處理（審稿必改 3 更正）。

## 2. 架構

- 入口：`src/pages/dashboard.astro` + 12 個語系各一支（共 13 支，每支 5 行）→ `src/templates/dashboard.template.astro`（90 行，純組裝）
- 段落元件：`src/components/dashboard/` 18 支（Hero、QuickNav、16 個 Section），1,089 行
- 前端渲染：`src/scripts/dashboard-client.js`（112 行 orchestrator，fetch 8 支 JSON）＋ `src/scripts/dashboard/*.js` 17 支，2,942 行
- 樣式：`src/styles/dashboard/*.css` 17 支，2,605 行；**寫死色碼 212 處**（grep `#xxxxxx|rgba?(`）
- Hero 是紫色漸層 `#1a1a2e → #2d1b69`（`DashboardHero.astro:33`），12/02 全站換「臺灣青」後沒跟上
- 外部依賴：d3@7.9.0 + d3-cloud（jsDelivr CDN，只為一張文字雲）
- 檔案數：頁 13 + 模板 1 + 元件 18 + 腳本 18 + 樣式 17 = **67 檔**，全面改寫會踩 MANIFESTO §自主權邊界「>50 檔重構」

## 3. 十六段面板 × 資料 × 新鮮度 × 篇幅

段高為桌機 1440 實測 px；整頁 24,398px ≈ 27 個螢幕高。

| #   | 段落（id）                            | 資料來源                                                           | 產生器                                                    | 顯示的新鮮度            | 段高  |
| --- | ------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------- | ----------------------- | ----- |
| —   | Hero（1204 文章／13 語言／82 貢獻者） | dashboard-vitals.json                                              | generate-dashboard-data.js（prebuild）                    | 無                      | 407   |
| 1   | 生命徵象 vitals                       | dashboard-vitals.json                                              | 同上                                                      | 13:30（19 分鐘前）      | 280   |
| 2   | 最近活動 activity                     | dashboard-articles.json                                            | 同上                                                      | 13:30                   | 384   |
| 3   | 文章總覽表 registry                   | dashboard-articles.json（**1.99MB 解壓／397KB 傳輸**）             | 同上 + lib/dashboard-media.mjs                            | 13:30                   | 1,420 |
| 4   | 健康分布                              | dashboard-articles.json                                            | 同上                                                      | 13:30                   | 492   |
| 5   | 器官解剖 organism                     | dashboard-organism.json                                            | generate-dashboard-data.js                                | 13:30                   | 745   |
| 6   | 翻譯覆蓋 translation                  | dashboard-translations.json + vitals                               | generate-dashboard-data.js（讀 translation-status.json）  | 13:30                   | 1,724 |
| 7   | 介面字串翻譯覆蓋                      | dashboard-i18n.json                                                | i18n-coverage-audit.sh                                    | 13:29                   | 1,587 |
| 8   | 免疫系統 immune                       | dashboard-articles.json + vitals（**不是** dashboard-immune.json） | —（前端現算）                                             | 13:30                   | 1,306 |
| 9   | 繁殖系統：孢子                        | dashboard-spores.json                                              | generate-dashboard-spores.py                              | 13:29                   | 1,595 |
| 10  | 貢獻者排行榜                          | contributors.json                                                  | generate-contributors-data.js                             | 13:30                   | 2,106 |
| 11  | 成長時間軸                            | dashboard-articles.json                                            | —                                                         | 13:30                   | 419   |
| 12  | 內容成長分析                          | dashboard-articles.json                                            | —                                                         | 13:30                   | 773   |
| 13  | 營運狀態 ops-status                   | dashboard-status.json + bench-results.json（**build 時讀檔**）     | generate-dashboard-status.mjs                             | **無時間戳**            | 2,175 |
| 14  | 即時脈搏 analytics                    | dashboard-analytics.json                                           | fetch-sense-data.sh / generate-dashboard-analytics.py     | 06:03（7 小時前）       | 4,163 |
| 15  | 贊助 supporters                       | dashboard-supporters.json（build 時讀檔）                          | generate-supporters-data.js ← fetch-portaly-supporters.py | **無時間戳**、**無 H2** | 2,259 |
| 16  | 下一步 next-steps                     | articles + translations                                            | —（前端現算）                                             | 無                      | 445   |

三種最長的段落（analytics 4,163、supporters 2,259、ops-status 2,175）都在頁面後半，加總 8,597px，比前八段加總還長。

## 4. 效能基線（單次實驗室值，桌機 1440，2026-12-05 13:55）

| 指標                        | 值                                                         |
| --------------------------- | ---------------------------------------------------------- |
| DOM 節點                    | **54,070**（Lighthouse 警戒 800 起警告、1,400 以上判過大） |
| 其中文章總覽表              | 1,205 列 × 全部渲染，3,989 個 SVG 圖示                     |
| 資源數                      | 41                                                         |
| 傳輸／解壓                  | 1,077 KB／4,363 KB                                         |
| dashboard-articles.json     | 397 KB 傳輸／1,996 KB 解壓（全頁最大）                     |
| DOMContentLoaded／load／LCP | 1,445／1,459／1,580 ms                                     |
| networkidle                 | 2,603 ms                                                   |
| 整頁高                      | 桌機 24,398px；手機 31,455px（≈ 37 個 844px 螢幕）         |

## 5. 誰在看（GA4，`scripts/tools/ga-query.py`，查詢日 2026-12-05，到昨天為止）

- **`/dashboard/`（中文）近 90 天**：331 次瀏覽、247 位使用者、互動 13,419 秒 → **約 54 秒／人**
- **近 28 天**：100 次瀏覽、74 位、2,690 秒 → **約 36 秒／人**（LONGINGS 寫的「76 秒」是別的視窗，引用要標視窗）
- 12 個語系版 90 天合計約 270 次瀏覽；其中 `/de/dashboard/` 104 次、109 位、共 147 秒（每人約 1.3 秒），**疑似機器流量**，不可把 13 語系加總當讀者數
- 對照同期（90 天）：`/about/` 3,492、`/data/` 1,294、`/semiont/` 970、`/semiont/newsroom/` 228、`/bench/` 210、`/changelog/` 180、`/semiont/speciation/` 65 次瀏覽
- 全站同期（GA 28 天）活躍使用者 179,180 → `/dashboard/` 是全站約 0.04% 的人
- 來源：google 新訪客 96 人、直接新訪客 67、回訪約 60 人；github.com 13 人
- 前一頁：`/about/` 48、`/` 36、`/contribute/` 32、`/semiont/` 25；另有 `http://localhost:4322/dashboard/` 7 次 → **開發流量混進 GA**
- 裝置：桌機 Taiwan 224／手機 Taiwan 34，手機約 13%。手機版頁高 31,455px，這個比例可能是倖存者偏差，不能推論成「手機不重要」
- **段落層級沒有任何 GA 事件**（grep `gtag|track(|data-ga` 於 `src/scripts/dashboard`、`src/components/dashboard` 為 0）→ 每個面板誰在看，目前**看不到**（REFLEXES #85）
- 機器讀者：`dashboard-vitals.json` 被首頁、about、explore、semiont 圖解、文章內嵌引用；`dashboard-organism.json` 被首頁 OrganismPreview、about、semiont landing 讀；wake-context、consciousness-snapshot、weekly-checkup、MCP `taiwanmd_organs/stats` 都讀這批 JSON。**JSON 層的讀者比頁面多**

## 6. 頁面上互相對不起來的數字（已回線上 JSON 與原始碼查證）

> 審稿後註：這十七項混了不同性質的問題，報告 §2.5 改分三類（標籤與量不符 B、C、D；時間窗與口徑不明 A、G、H、I；空狀態與沒警示 F、N、O），不拿項數當基線。下表 A、B、I、O 四列已依審稿更正。

線上 JSON 於 13:52 以 curl 抓到 scratchpad 比對；本機 `public/api/*.json` 是 12-04 22:06 的舊產物（1,199 篇），**線上才是 1,204 篇**，比對一律用線上。

| #   | 現象                                                                                                                       | 查證                                                                                                                                                                                                                                                                                                                                                 | 對應條文                |
| --- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| A   | 翻譯：翻譯段 English「93.7% 完整最新 1144/1204」；營運狀態段巴別塔 English「100%」                                         | `dashboard-translations.json` en：fresh 1130、metadataStale 57、stale 14、missing 5，加總 1,206，也就是翻譯狀態檔的 `_meta.totalZh`（產生器用它當分母），文章清單是 1,204，差 2 篇待查；93.7% = 1130/1206，旁邊的 1144 = fresh+stale，分母寫 1204，「(-5)」只算缺譯；巴別塔的 100% 又是一種。14:08 重生後變 94.5%（1140/1206）與 1153/1204，結構不變 | #38、§12 透明度         |
| B   | 免疫：生命徵象「免疫力 16.3%」、器官解剖「免疫系統 59」、免疫段「人工審閱 16% 196/1204」、最近事件「review_coverage=17.2」 | 59 是 `dashboard-immune.json` 六維加權；16.3% 是 humanReviewedPercent，跟免疫段的 16%（196/1204 = 16.28）是同一個量；免疫段在前端從 articles 現算，**沒接 dashboard-immune.json**。「免疫」這個名字對到三種量                                                                                                                                        | #38、#82                |
| C   | 「已驗證 100%（1203/1204）」                                                                                               | 前端用 `lastVerified` 欄位計；vitals 的 `curation.verified` 是 **3**。同一個詞兩種意思                                                                                                                                                                                                                                                               | #38                     |
| D   | 孢子「Top5 總觸及 1.5M」                                                                                                   | `spores.js:18` 把 `topPerformers` 全部 8 筆加總（430K+360K+140K+136K+129K+110K+100K+71K ≈ 1.48M），前五相加約 1.2M。**標籤錯**                                                                                                                                                                                                                       | #82                     |
| E   | 孢子「發過 172」vs 平台表 Threads 64 + X 74 = 138；最新編號 #182                                                           | totals 按平台是 threads 87、x 77；平台表只算有成效數字的。編號有跳號。三個數都沒說口徑                                                                                                                                                                                                                                                               | #38                     |
| F   | 孢子週節律 W34 直接跳 W49；「GA 放大倍數：尚未累積資料」空面板                                                             | weeklyPulse 只有 8 週；amplification 是空陣列                                                                                                                                                                                                                                                                                                        | #85（空的要說為什麼空） |
| G   | 即時脈搏 KPI 列：活躍使用者 179,180（GA 28 天）、搜尋點擊 21,132（SC 7 天）、AI 爬取 314,063（CF 7 天）並排                | 一列混三個時間窗，卡片上沒標                                                                                                                                                                                                                                                                                                                         | #38                     |
| H   | 「21,132 次點擊，其中 0% 分類為品牌詞」；SC 區塊「品牌 26/226、非品牌 9,134/1,136,974」                                    | brand+nonBrand = 9,160 點擊，總 21,132；差額 11,972 是 Google 匿名化查詢，頁面沒說明。26/21,132 四捨五入成「0%」                                                                                                                                                                                                                                     | #38、#59                |
| I   | `dashboard-analytics.json` 有兩組 totals                                                                                   | 頂層 `totals.activeUsers` 84,386，`ga.totals.activeUsers` 179,180（28 天）。頁面用後者；頂層 `totals`、`topPages`、`countries`、`cloudflare24h` 從 2026-04-10 起內容沒變（產生器併入舊檔、保留舊鍵），`lastUpdated` 卻每天更新。09-05 Muse 報告引用的「流量 84,386」就是這個凍結值                                                                   | #38（機器讀者）         |
| J   | 邊緣流量地理 Taiwan 13,419,841                                                                                             | Cloudflare 請求數，沒標單位，緊鄰 GA「使用者」                                                                                                                                                                                                                                                                                                       | #38                     |
| K   | 貢獻者：AgendaLu 排行榜 12 次、「依主要貢獻領域／系統」31；ceruleanstring 翻譯欄 161 卻不在前 20                           | 排行榜是 commits 總數，領域欄是 breakdown 子項（另一種單位），兩欄並排沒說明                                                                                                                                                                                                                                                                         | #38                     |
| L   | 器官解剖心臟「自產 0／投稿 163（近 7 天）」                                                                                | 163 是近 7 天新增＋更新文章數，被歸成「投稿」，待查產生器口徑                                                                                                                                                                                                                                                                                        | #82（待細查）           |
| M   | 介面字串 contribute 355/354、semiont 128/127                                                                               | 譯文鍵比中文多，代表有孤兒鍵，頁上顯示成「超過 100%」                                                                                                                                                                                                                                                                                                | —                       |
| N   | 巴別塔 worker haiku1/2/3 都是 0✓ 5–6✗，`worker:?` 0✓ 20✗                                                                   | 頁面沒有任何警示                                                                                                                                                                                                                                                                                                                                     | §12 透明度              |
| O   | **線上警報漏了唯一的紅燈**                                                                                                 | 本機 `dashboard-alerts.json`（12-04 22:09）6 筆含 🔴 `outbound-resend-dead`；線上（CI 產生，13:30）只有 5 筆黃燈。`generate-dashboard-alerts.mjs:439-459` 跑 `outbound-channel-check.py` 需要本機憑證，CI 沒有。**依設計不點燈**，原註解：「量不到」不等於「壞了」。問題在頁面分不出沒事與沒檢查（#85）                                              | #82、§12                |
| P   | 贊助：「NT$9,300 · 21 筆交易 · 15 位支持者（其中 15 筆每月定額）」，下方「每月定額 15／一次性 6」                          | 「15 位支持者」與「15 筆每月定額」撞數；月柱少 2026-08、09（零月不畫），時間軸被壓縮                                                                                                                                                                                                                                                                 | #38                     |
| Q   | 介面字串段落文字露出開發指令（`Re-generate: bash scripts/tools/i18n-coverage-audit.sh …`）                                 | 對讀者是內部語                                                                                                                                                                                                                                                                                                                                       | MANIFESTO §11           |

## 7. 有資料、沒上儀表板

| 資料                                                                                | 現在在哪                                     | 儀表板狀態                                     |
| ----------------------------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------- |
| `dashboard-alerts.json`（警報層）                                                   | wake-context、consciousness-snapshot、週體檢 | 只有 ops-status「最近事件」轉述，且漏紅燈（O） |
| `dashboard-immune.json`（免疫六維 v2/v3）                                           | `/semiont` StrandbeestPlate                  | 免疫段沒接，只顯示 59 這個總分                 |
| `dashboard-analytics-history.json`（感知歷史，60KB）                                | 無頁面                                       | 沒有任何趨勢線；即時脈搏全是單點快照           |
| `dashboard-build-perf.json`                                                         | 無頁面                                       | 沒上                                           |
| `dashboard-census.json`（文章普查，228KB）                                          | changelog feed、dashboard-media              | 沒上                                           |
| `dashboard-forks.json`（子代普查）                                                  | `/semiont/speciation`、about 文章            | 沒上（wake-context 說 17 forks／3 active）     |
| `dashboard-newsroom.json`（共享編輯台）                                             | `/semiont/newsroom`                          | 沒連結                                         |
| `babel-live.json`                                                                   | 無頁面                                       | 沒上                                           |
| `reports/`（頂層 342 篇、全部 1,607 個 .md，盤點時查；`reports/INDEX.md` 自動索引） | GitHub                                       | 沒有入口                                       |
| `docs/semiont/` 器官（CONSCIOUSNESS、UNKNOWNS、LONGINGS…）                          | `/semiont/*` 各頁                            | 只有 Hero 一條「前往認知層」連結               |
| 資料台灣 66 指標新鮮度                                                              | `/data`                                      | 只在警報文字裡出現                             |

## 8. 行動版與外觀

- 手機首屏：快速導覽變成橫向捲動條，下面留一大段空白（約 150px）才接到「生命徵象」
- 浮動按鈕（「意見回饋」「Aa」「.md」）蓋住第一排卡片的數字與標籤（桌機的修訂深度卡、手機的心跳卡）
- 寬表（翻譯 13 欄矩陣、介面字串 13 欄矩陣、文章總覽表）在 390 寬只能橫捲；待補拍確認
- 深色模式：卡片與底色有分，但 Hero 紫色漸層在深淺兩色都一樣

## 9. 補查（草稿 commit 14:08 前）

- **手機寬表**（`tools/04-mobile-wide-tables.mjs`，390 寬，容器 356px）：文章總覽表 1,359px、翻譯矩陣 924px、介面字串矩陣 1,130px，全靠橫捲；翻譯段 13 個甜甜圈在手機排成兩欄七列。截圖 `screens/sections/m390-*.webp`
- **心臟「自產 0／投稿 163」（L）**：`generate-dashboard-data.js:811–828`，contributed = 近 7 天新增＋更新（163）− ARTICLE-DONE-LOG 自產數（0）。修補過的舊文也算「投稿」。神經迴路已有同名教訓 `heart-counts-heals-as-contributed-births`（vc=3），這是已知病，儀表板仍照原口徑顯示
- **OBSERVER-QUEUE #113（待決，10-23 起）**：326 份機器譯文比中文少一節以上，抽 8 份有 7 份是整章不見，「儀表板說它們是最新的」。翻譯段的「最新」只看版本號對上，不看內容完整，是 #82 替身指標的現成案例
- **已決 #26（08-04）**：查證狀態三態（verified／incubating／unmarked）已上線，dashboard 三態也上了。所以 vitals 的 `curation.verified=3` 是 #26 定義的「已查證」，免疫段的「已驗證 1203」是另一個欄位 `lastVerified`，兩者撞名（C）
- **即時脈搏段**：資料新鮮度一行直接印 ISO 時間字串（`擷取 2026-12-04T22:03:42.076044+00:00`），是給機器看的格式；150 個關鍵字用文字雲呈現，字級編碼讀不出量
- **營運狀態段**：標題靠右、圖示靠左，跟其他段的標題排法不同；routine 列有 14 格 uptime 條（07-24 設計報告照 status.claude.com 做的），這是全頁唯一有「歷史」的元件
- **既有報告可直接沿用的原則**：`reports/muse-dashboard-optimization-2026-09-05.md`（Muse 現況鏡）提出「存量＋十四天流量＋預期基線」、「每格標新鮮度、來源停更就變灰」、「慢性病獨立一格」、「缺席與時鐘」、「今天要哲宇做的事」五件事，當時對象是 Muse 側的鏡子，/dashboard 本身沒有套用
- **既有對外資料介面**：`/data` 已有 schema.org `Dataset` JSON-LD＋`taiwan-indicators.csv/json`；`public/api/README.md` 只記 dashboard JSON 中的 `dashboard-analytics-history.json` 一支；`reports/INDEX.md` 由 `generate-reports-index.py` 每天重生，9 類型桶 × 月份
- **reports/ frontmatter**：頂層 344 篇（審稿時重查為 345，含報告本身），有 frontmatter 193（56%）、有 `status` 179、`type` 174、`description` 126；status 用詞至少 12 種（active 41、canonical 19、shipped 13、draft 7、archived 6、proposal 5、pending-observer-decision 4…）
