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

只建置四個報告網址，沿用網站 Layout，未複製全站靜態資產。靜態檢查可用 `node tests/impact-static.mjs dist` 重現。

```text
15:21:11 [build] 4 page(s) built in 772ms
/impact/ 3 highlights, annual link and language switch OK
/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
/en/impact/ 3 highlights, annual link and language switch OK
/en/impact/2026/ 18 metrics, sources, dates, 10 months, 12 languages, JSON and anchors OK
Annual export identical
TS OK
```

## 畫面與正式站待驗

預覽工具在選取本機連接埠時中止，尚無截圖。

```text
s.bind(('127.0.0.1', 0))
PermissionError: [Errno 1] Operation not permitted
```

在可開本機預覽的環境以 BASE 指定本機站址、TMPDIR 指定暫存目錄，執行 `node tests/impact-browser.mjs`。檢查 390 與 1440 像素寬度、雙向切換、章節跳轉與百分比切換，逐張核對 impact-shots 內的畫面後在此補圖。

以下為預定網址，尚未驗證正式站 HTTP 狀態。

- [中文總覽](https://taiwan.md/impact/)
- [中文年報](https://taiwan.md/impact/2026/)
- [英文總覽](https://taiwan.md/en/impact/)
- [英文年報](https://taiwan.md/en/impact/2026/)

## 還原

施工基準為 `55dc80f79eef401697411a83c64c1c03a8fdbbb7`。發布時另記合併前版本。撤回網站變更時只回退報告路由、模板、年度讀取程式、測試與本驗收文件。年度資料若已由資料來源變更併入，保留共用檔。
