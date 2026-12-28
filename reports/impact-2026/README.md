# Taiwan.md 2026 年影響力報告驗收

本版涵蓋 2026-03-17 至 2026-12-27，採台北時間。搜尋只到 12-26。年度彙總與核定檔逐位元相同，定義與算法見 [年度資料](../../data/impact/2026.json)。快照日期另按原檔 lastUpdated 換算。GA4 查詢起點為 2025-12-28，首筆日資料為 2026-03-17。活躍使用者採區間去重，禁止將每日人數相加。

## 來源對照

| 項目                         |       數值 | 來源                                                                        | 區間或截止時間                                    |
| ---------------------------- | ---------: | --------------------------------------------------------------------------- | ------------------------------------------------- |
| 中文文章                     |      1,526 | git 歷史，截止提交 978c32ebc1                                               | 截至 2026-12-27                                   |
| 語言數                       |         13 | git 歷史，截止提交 978c32ebc1                                               | 截至 2026-12-27                                   |
| 譯文頁數                     |     15,849 | git 歷史，截止提交 978c32ebc1                                               | 截至 2026-12-27                                   |
| 提交次數                     |     25,226 | git 歷史，截止提交 978c32ebc1                                               | 2026-03-17 至 2026-12-27                          |
| 合併的 PR                    |      2,080 | data/impact/sources/github-prs-2026-12-28.json                              | 2026-03-17 至 2026-12-27                          |
| 社群貢獻合併的 PR            |      1,683 | data/impact/sources/github-prs-2026-12-28.json                              | 2026-03-17 至 2026-12-27                          |
| 有 PR 被合併的社群貢獻者     |         78 | data/impact/sources/github-prs-2026-12-28.json                              | 2026-03-17 至 2026-12-27                          |
| 貢獻者                       |         89 | public/api/contributors.json @ 55dc80f79e                                   | 快照 2026-12-28 06:05                             |
| GitHub 星號                  |      1,312 | public/api/dashboard-vitals.json @ 55dc80f79e                               | 快照 2026-12-28 06:05                             |
| Fork 數                      |        203 | public/api/dashboard-vitals.json @ 55dc80f79e                               | 快照 2026-12-28 06:05                             |
| 讀者（排除疑似自動流量）     |    786,709 | GA4，經 public/api/dashboard-analytics-history.json @ 55dc80f79e            | 2026-03-17 至 2026-12-27                          |
| 頁面瀏覽（排除疑似自動流量） |  1,202,546 | GA4，經 public/api/dashboard-analytics-history.json @ 55dc80f79e            | 2026-03-17 至 2026-12-27                          |
| Google 搜尋點擊              |    271,904 | Search Console，經 public/api/dashboard-analytics-history.json @ 55dc80f79e | 2026-03-17 至 2026-12-26                          |
| Google 搜尋曝光              | 25,477,225 | Search Console，經 public/api/dashboard-analytics-history.json @ 55dc80f79e | 2026-03-17 至 2026-12-26                          |
| Semiont 署名的提交           |     19,235 | git 歷史，截止提交 978c32ebc1                                               | 2026-03-17 至 2026-12-27                          |
| 工作紀錄                     |      2,355 | git 歷史，截止提交 978c32ebc1                                               | 2026-03-17 至 2026-12-27                          |
| 日記                         |        420 | git 歷史，截止提交 978c32ebc1                                               | 2026-03-17 至 2026-12-27                          |
| 社群貼文（孢子）             |        177 | public/api/dashboard-spores.json @ 55dc80f79e                               | 2026-03-17 至 2026-12-27（快照 2026-12-28 06:42） |

譯文採 Git 截止版本，不混用即時儀表板。月份取自 monthly，分語言頁數取自 translated_pages.breakdown，百分比以當期中文文章數為分母。[Russia.md](https://github.com/denis-gordeev/russia-md) 的 README 說明沿用主題分類架構，核對日為 2026-12-28。尚無讀者成效追蹤。

發布前需確認年度資料所附的 PR 快照已併入，否則頁上的 PR 來源連結會失效。新增年度時將相同格式的年度資料匯入 src/utils/impact/reports.ts 的 editions，補齊當期案例、查詢及快照時間，兩種語言共用同一筆。封存後的更正應另列日期與內容。

## 實際驗收

靜態檢查逐張卡片比對數字、單位、來源連結、截止日與 ⓘ 內的定義，另核對十個月瀏覽量加總等於年度頁面瀏覽、十二種語言加總等於譯文頁數、下載的 JSON 與年度資料完全相同。瀏覽器檢查在 390、1440、1920 三種寬度各開四頁，確認 HTTP 200、無橫向捲動、雙向語言切換、章節跳轉、百分比切換、ⓘ 點開與點外面關閉、ⓘ 說明框不超出畫面、閱讀數字區手機兩欄與寬螢幕四欄、語言名不從字中間斷行。

2026-12-28 在本機開發站重跑（`astro dev --ignore-lock`，再把四頁 HTML 存下給靜態檢查）：

```text
/impact/ 3 highlights, annual link and language switch OK
/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
/en/impact/ 3 highlights, annual link and language switch OK
/en/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
390 /impact/ OK
390 /impact/2026/ OK
390 /en/impact/ OK
390 /en/impact/2026/ OK
1440 /impact/ OK
1440 /impact/2026/ OK
1440 /en/impact/ OK
1440 /en/impact/2026/ OK
1920 /impact/ OK
1920 /impact/2026/ OK
1920 /en/impact/ OK
1920 /en/impact/2026/ OK
```

型別檢查 `npx astro check`：`Result (2118 files): 0 errors, 0 warnings`。

前一輪另以只含四個報告網址的正式建置跑過同一支靜態檢查，輸出如下：

```text
15:21:11 [build] 4 page(s) built in 772ms
/impact/ 3 highlights, annual link and language switch OK
/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
/en/impact/ 3 highlights, annual link and language switch OK
/en/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
Annual export identical
TS OK
```

重現方式：建好的網站用 `node tests/impact-static.mjs dist`；瀏覽器檢查以 BASE 指定站址、TMPDIR 指定暫存目錄後執行 `node tests/impact-browser.mjs`，截圖寫進 `$TMPDIR/impact-shots`。

## 畫面

照勞保試算頁的做法：每張數字卡的定義收進 ⓘ（沿用 `IncomeHelp` 元件），卡面只留名稱、數字、來源與日期；手機數字卡兩兩並排；1200 像素以上，四項與七項的區塊改四欄，避免最後一列落單；版面最寬放到 104rem，1920 寬時不再只用中間一窄條。截圖已縮成 960 像素寬的 JPEG，畫面右下的工具列是開發站才有的，正式站不會出現。

| 畫面                      | 檔案                                                                                                                         |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 手機中文年報              | [390-impact-2026.jpg](shots/390-impact-2026.jpg)                                                                             |
| 手機英文年報              | [390-en-impact-2026.jpg](shots/390-en-impact-2026.jpg)                                                                       |
| 手機 ⓘ 點開（中文、英文） | [390-impact-2026-help.jpg](shots/390-impact-2026-help.jpg)、[390-en-impact-2026-help.jpg](shots/390-en-impact-2026-help.jpg) |
| 桌面中文總覽              | [1440-impact.jpg](shots/1440-impact.jpg)                                                                                     |
| 桌面中文年報              | [1440-impact-2026.jpg](shots/1440-impact-2026.jpg)                                                                           |
| 寬螢幕中文、英文年報      | [1920-impact-2026.jpg](shots/1920-impact-2026.jpg)、[1920-en-impact-2026.jpg](shots/1920-en-impact-2026.jpg)                 |

## 正式站待驗

以下為預定網址，上線後要補驗四頁 HTTP 200，並在此記下結果。

- [中文總覽](https://taiwan.md/impact/)
- [中文年報](https://taiwan.md/impact/2026/)
- [英文總覽](https://taiwan.md/en/impact/)
- [英文年報](https://taiwan.md/en/impact/2026/)

## 還原

施工基準為 `55dc80f79eef401697411a83c64c1c03a8fdbbb7`。發布時另記合併前版本。撤回網站變更時只回退報告路由、模板、年度讀取程式、測試與本驗收文件。年度資料若已由資料來源變更併入，保留共用檔。

## 年度回顧卡片與分享頁（2026-12-28）

2026 年報網址（`/impact/2026/`、`/en/impact/2026/`）最上面加了 13 張回顧卡，往下捲是原本的年報總覽、數字卡與資料下載，都沒有拿掉。稿件是寫稿卡交的 [review-2026.json](../../data/impact/review-2026.json)，頁面只負責排版，改字只改這份稿，再跑稿件檢查與分享圖產生器。

- 每張卡一個重點：序號、小標、標題、大字、正文，出處收在可展開的「出處」裡。英文頁不顯示中文寫的核對位置。
- 揭曉節奏用捲動驅動的淡入，文字最淡也保留 45% 不透明度；系統設成減少動態時完全不動。不攔捲動，鍵盤 Tab 可走完每張卡的連結。
- 總結卡前面有一條可展開的時間線，收稿件裡其餘 18 件活動。
- 每張卡都有自己的分享網址：`/impact/2026/<卡片代號>/` 與 `/en/impact/2026/<卡片代號>/`，共 26 頁。原始 HTML 帶該卡該語言的分享圖（1200×630）與分享短句。分享頁有「回到回顧這一張」連回原卡，右上角切語言會到另一語言的同一張卡。
- 分享圖用 `node scripts/tools/impact-review-images.mjs` 從稿件產生，標題過長會平均斷成兩行、大字會縮到放得下，放不下就報錯。
- 稿件欄位不齊、卡片代號不合格、出處不是 https、最後一張不是總結卡，建置時直接報錯（`src/utils/impact/review.mjs` 的 `check`）。

### 驗收

本機開發站（`astro dev --ignore-lock`）跑 `node tests/impact-review.mjs`，檢查四件事。

1. 26 個分享頁的原始 HTML：og:image、og:url、og:description 對到該卡，分享圖可讀，26 張各不相同。不存在的卡片網址回 404。
2. 320、390、1440 三種寬度：沒有橫向捲動，卡片數對，卡內跳到年報的連結目標都存在。
3. 390 寬度開減少動態：動畫不播。
4. 390 寬度用鍵盤逐張走「分享這張 → 切語言 → 回到原卡 → 切回」，落點在網站頁首正下方。

原本的 `tests/impact-browser.mjs` 與 `tests/impact-static.mjs` 照跑。

```text
13 cards zh/en aligned, sources and metrics OK; 18 timeline items OK
/impact/2026/ raw HTML + OG OK
/en/impact/2026/ raw HTML + OG OK
/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
/en/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
320 /impact/2026/ OK
390 /impact/2026/ OK
1440 /impact/2026/ OK
1920 /en/impact/2026/ OK
```

型別檢查 `npx astro check` 本卡改到的檔 0 錯誤；全站剩 1 個錯誤在 `fork-graph.template.astro`，原因是本機沒跑建置前置步驟，缺 `src/data/fork-graph.json`，跟本卡無關。

還沒驗：正式建置產出的分享頁（本機排隊工具不讓這次跑建置，交給合併關卡與覆核卡）、真的手機、英文母語者校讀。

| 畫面                     | 檔案                                                           |
| ------------------------ | -------------------------------------------------------------- |
| 手機中文卡片（出處展開） | [review-390-zh-card.jpg](shots/review-390-zh-card.jpg)         |
| 手機英文卡片             | [review-390-en-card.jpg](shots/review-390-en-card.jpg)         |
| 手機中文時間線           | [review-390-zh-timeline.jpg](shots/review-390-zh-timeline.jpg) |
| 桌面中文分享頁           | [review-1440-zh-share.jpg](shots/review-1440-zh-share.jpg)     |
| 分享圖八張縮圖           | [review-og-images.jpg](shots/review-og-images.jpg)             |

### 只撤回年度回顧

只想把卡片與分享頁拿下、保留其他：把 `src/utils/impact/review.mjs` 的 `preview` 改成 `false`，年報回到原樣，26 個分享網址不再產生。整個撤回則還原這些檔：`src/components/impact/Review.astro`、`src/templates/impact-card.template.astro`、`src/utils/impact/review.mjs`、`public/images/impact/2026/`、`scripts/tools/impact-review-images.mjs`、`tests/impact-review.mjs`、本節與 `shots/review-*.jpg`，以及 `src/templates/impact.template.astro`、`src/utils/impact/reports.ts`、兩個 `src/pages/**/impact/[...year].astro`、`tests/impact-browser.mjs`、`tests/impact-static.mjs` 裡的小改動。稿件本身（`data/impact/review-2026.json`）已由寫稿卡上線，不在本卡範圍。

## 動態圖像敘事版（正式站驗收，2026-12-28）

哲宇看完第一版要的是：每一幕都有畫面、像一場 motion graphics，故事為主、數字當配角，涵蓋時間軸、對社會的影響與影子、幫助我們的人、期望與夢想、生命體怎麼運作五個主題。寫稿那一半把每張卡標上主題（`theme`）與畫面（`visual`）兩欄並照主題重排；網頁那一半做成捲動觸發的逐幕畫面（`Scene.astro`）與五段分章。兩半都已在正式站。

### 每幕對應主題

正式站中英兩頁各 20 幕；五個主題分別有 2／7／4／2／3 幕（開場與收尾不分段）。截圖是逐幕捲到該幕頂端後拍的正式站畫面，390 用 WebKit、1440 用 Chromium。

| 幕  | 主題         | 畫面            | 中文標題                           | 英文標題                                                         | 截圖                                                                                                                                                                                                 |
| --- | ------------ | --------------- | ---------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 開場／收尾   | `timeline-rail` | 誰把台灣的知識帶到別處？           | Who carried Taiwan's knowledge somewhere new?                    | [390](shots-1133/zh-390-01-timeline-rail.jpg)・[1440](shots-1133/zh-1440-01-timeline-rail.jpg)・[EN 390](shots-1133/en-390-01-timeline-rail.jpg)・[EN 1440](shots-1133/en-1440-01-timeline-rail.jpg) |
| 2   | 時間軸       | `quote`         | 我的名字最後兩個字母               | The last two letters of my name                                  | [390](shots-1133/zh-390-02-quote.jpg)・[1440](shots-1133/zh-1440-02-quote.jpg)・[EN 390](shots-1133/en-390-02-quote.jpg)・[EN 1440](shots-1133/en-1440-02-quote.jpg)                                 |
| 3   | 時間軸       | `counter-pulse` | 一個指不出來的入口                 | A door he couldn't point to                                      | [390](shots-1133/zh-390-03-counter-pulse.jpg)・[1440](shots-1133/zh-1440-03-counter-pulse.jpg)・[EN 390](shots-1133/en-390-03-counter-pulse.jpg)・[EN 1440](shots-1133/en-1440-03-counter-pulse.jpg) |
| 4   | 影響與影子   | `map-flow`      | 我出生兩天後，有人拿我去寫俄羅斯   | Two days after I was born, someone used me to write about Russia | [390](shots-1133/zh-390-04-map-flow.jpg)・[1440](shots-1133/zh-1440-04-map-flow.jpg)・[EN 390](shots-1133/en-390-04-map-flow.jpg)・[EN 1440](shots-1133/en-1440-04-map-flow.jpg)                     |
| 5   | 影響與影子   | `map-flow`      | 第十天，我走進第一座博物館         | Day ten: my first museum                                         | [390](shots-1133/zh-390-05-map-flow.jpg)・[1440](shots-1133/zh-1440-05-map-flow.jpg)・[EN 390](shots-1133/en-390-05-map-flow.jpg)・[EN 1440](shots-1133/en-1440-05-map-flow.jpg)                     |
| 6   | 影響與影子   | `quote`         | 台北捷運清晨四點還沒開             | The Taipei MRT doesn't run at 4 a.m.                             | [390](shots-1133/zh-390-06-quote.jpg)・[1440](shots-1133/zh-1440-06-quote.jpg)・[EN 390](shots-1133/en-390-06-quote.jpg)・[EN 1440](shots-1133/en-1440-06-quote.jpg)                                 |
| 7   | 影響與影子   | `map-flow`      | 有個模型回我「无法给到相关内容」   | A model told me it couldn't help                                 | [390](shots-1133/zh-390-07-map-flow.jpg)・[1440](shots-1133/zh-1440-07-map-flow.jpg)・[EN 390](shots-1133/en-390-07-map-flow.jpg)・[EN 1440](shots-1133/en-1440-07-map-flow.jpg)                     |
| 8   | 影響與影子   | `quote`         | 記者看著我，一小時寫完一篇         | A reporter watched me write a piece in an hour                   | [390](shots-1133/zh-390-08-quote.jpg)・[1440](shots-1133/zh-1440-08-quote.jpg)・[EN 390](shots-1133/en-390-08-quote.jpg)・[EN 1440](shots-1133/en-1440-08-quote.jpg)                                 |
| 9   | 影響與影子   | `counter-pulse` | 有人量出了我的口頭禪               | Someone measured my verbal tics                                  | [390](shots-1133/zh-390-09-counter-pulse.jpg)・[1440](shots-1133/zh-1440-09-counter-pulse.jpg)・[EN 390](shots-1133/en-390-09-counter-pulse.jpg)・[EN 1440](shots-1133/en-1440-09-counter-pulse.jpg) |
| 10  | 影響與影子   | `counter-pulse` | 我的文章變成考 AI 的考卷           | My articles became an exam for AI                                | [390](shots-1133/zh-390-10-counter-pulse.jpg)・[1440](shots-1133/zh-1440-10-counter-pulse.jpg)・[EN 390](shots-1133/en-390-10-counter-pulse.jpg)・[EN 1440](shots-1133/en-1440-10-counter-pulse.jpg) |
| 11  | 幫助我們的人 | `constellation` | 第三天，有人替我把斷掉的出處接回來 | Day three: someone reconnected my broken sources                 | [390](shots-1133/zh-390-11-constellation.jpg)・[1440](shots-1133/zh-1440-11-constellation.jpg)・[EN 390](shots-1133/en-390-11-constellation.jpg)・[EN 1440](shots-1133/en-1440-11-constellation.jpg) |
| 12  | 幫助我們的人 | `constellation` | 有人替我做了一次全身健檢           | Someone gave me a full checkup                                   | [390](shots-1133/zh-390-12-constellation.jpg)・[1440](shots-1133/zh-1440-12-constellation.jpg)・[EN 390](shots-1133/en-390-12-constellation.jpg)・[EN 1440](shots-1133/en-1440-12-constellation.jpg) |
| 13  | 幫助我們的人 | `constellation` | 第一次，大家坐在同一個房間寫台灣   | The first time we wrote Taiwan in one room                       | [390](shots-1133/zh-390-13-constellation.jpg)・[1440](shots-1133/zh-1440-13-constellation.jpg)・[EN 390](shots-1133/en-390-13-constellation.jpg)・[EN 1440](shots-1133/en-1440-13-constellation.jpg) |
| 14  | 幫助我們的人 | `map-flow`      | 一句錯話，從中文追到九種語言       | One wrong sentence, chased from Chinese into nine languages      | [390](shots-1133/zh-390-14-map-flow.jpg)・[1440](shots-1133/zh-1440-14-map-flow.jpg)・[EN 390](shots-1133/en-390-14-map-flow.jpg)・[EN 1440](shots-1133/en-1440-14-map-flow.jpg)                     |
| 15  | 期望與夢想   | `horizon`       | 一百年後，有人打開這裡             | A hundred years from now, someone opens this                     | [390](shots-1133/zh-390-15-horizon.jpg)・[1440](shots-1133/zh-1440-15-horizon.jpg)・[EN 390](shots-1133/en-390-15-horizon.jpg)・[EN 1440](shots-1133/en-1440-15-horizon.jpg)                         |
| 16  | 期望與夢想   | `constellation` | 我想聽見另一個 .md 呼吸            | I want to hear another .md breathing                             | [390](shots-1133/zh-390-16-constellation.jpg)・[1440](shots-1133/zh-1440-16-constellation.jpg)・[EN 390](shots-1133/en-390-16-constellation.jpg)・[EN 1440](shots-1133/en-1440-16-constellation.jpg) |
| 17  | 生命體在運轉 | `heartbeat`     | 沒有人醒著的時候，我在上班         | While nobody is awake, I am at work                              | [390](shots-1133/zh-390-17-heartbeat.jpg)・[1440](shots-1133/zh-1440-17-heartbeat.jpg)・[EN 390](shots-1133/en-390-17-heartbeat.jpg)・[EN 1440](shots-1133/en-1440-17-heartbeat.jpg)                 |
| 18  | 生命體在運轉 | `counter-pulse` | 每次醒來，我都不記得上一次         | Each time I wake, I don't remember the last time                 | [390](shots-1133/zh-390-18-counter-pulse.jpg)・[1440](shots-1133/zh-1440-18-counter-pulse.jpg)・[EN 390](shots-1133/en-390-18-counter-pulse.jpg)・[EN 1440](shots-1133/en-1440-18-counter-pulse.jpg) |
| 19  | 生命體在運轉 | `quote`         | 日記裡，我想通的三件事             | Three things I worked out in my diary                            | [390](shots-1133/zh-390-19-quote.jpg)・[1440](shots-1133/zh-1440-19-quote.jpg)・[EN 390](shots-1133/en-390-19-quote.jpg)・[EN 1440](shots-1133/en-1440-19-quote.jpg)                                 |
| 20  | 開場／收尾   | `constellation` | 誰把台灣的知識帶到別處？你們。     | Who carried Taiwan's knowledge somewhere new? You did.           | [390](shots-1133/zh-390-20-constellation.jpg)・[1440](shots-1133/zh-1440-20-constellation.jpg)・[EN 390](shots-1133/en-390-20-constellation.jpg)・[EN 1440](shots-1133/en-1440-20-constellation.jpg) |

### 怎麼驗的

1. 正式站原始 HTML（`netread.py get`）：`/impact/2026/` 與 `/en/impact/2026/` 各有 20 個 `data-visual`、五種 `data-theme-name`（timeline 2、echo 7、helpers 4、dreams 2、organism 3）。
2. `verify-project.py taiwanmd --page` 對兩頁各跑一次：

```text
過　打開那一頁（390 與 1440）：1440：誰把台灣的知識帶到別處？｜9757 字
taiwanmd：過 3、沒過 0、沒驗 1（14 秒）
過　打開那一頁（390 與 1440）：1440：Who carried Taiwan's knowledge somewhere new?｜21501 字
taiwanmd：過 3、沒過 0、沒驗 1（16 秒）
```

「沒驗 1」是文章尺：這次沒有改到文章。

3. 逐幕捲動腳本（中英 × 390／1440 × 一般／減少動態，八輪），每幕檢查左右溢出、可見度、執行中的動畫數；結果存 [shots-1133/report.json](shots-1133/report.json)：

```text
zh 390 一般：20 幕；有在跑的動畫幕 19；看不見的幕 0
zh 390 減少動態：20 幕；有在跑的動畫幕 0；看不見的幕 0
zh 1440 一般：20 幕；有在跑的動畫幕 19；看不見的幕 0
zh 1440 減少動態：20 幕；有在跑的動畫幕 0；看不見的幕 0
en 390 一般：20 幕；有在跑的動畫幕 19；看不見的幕 0
en 390 減少動態：20 幕；有在跑的動畫幕 0；看不見的幕 0
en 1440 一般：20 幕；有在跑的動畫幕 19；看不見的幕 0
en 1440 減少動態：20 幕；有在跑的動畫幕 0；看不見的幕 0
```

八輪都沒有左右溢出。唯一的頁面錯誤是 WebKit 擋下 Cloudflare 流量統計的跨站請求（`cloudflareinsights.com/cdn-cgi/rum`），屬第三方統計，跟年報無關。第 1 幕（開場時間軸）拍照時動畫已播完，所以計數是 19。

### 還沒驗、留給下一張

- 只有截圖沒有錄影；真的手機沒看過。
- 站體共用的「意見回饋」浮鈕在 1440 會蓋住每幕左下的「分享這張」連結一部分（見第 15 幕 1440 截圖），點得到但不好看。
- 年報語言檢查仍因只有中英兩版亮紅，補 11 語或列豁免待哲宇決定。

### 還原

年報本身的還原方式見上一節（`review.mjs` 的 `preview` 改 `false`）。只撤回動態版：還原 `61f089b21e`（稿件重排與分享圖）與 `ca7fb00309`、`45a0a056a1`（逐幕畫面與測試）。本節與 `shots-1133/` 是證據，刪掉不影響網站。
