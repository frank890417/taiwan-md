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
