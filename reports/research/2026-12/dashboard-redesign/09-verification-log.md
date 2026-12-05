---
title: '/dashboard 改版研究：主 session 對外部說法的逐頁查證紀錄'
date: 2026-12-05
status: 原檔
---

# 查證紀錄（2026-12-05，草稿 commit 14:08:24 前完成）

分身回件是線索。進報告、撐論點的外部說法，主 session 用 `curl` 抓一手頁面、去標籤後以 regex 找原句，逐條對過。下表「原句」是頁面上的文字（節錄），不是摘要工具轉述。

| #   | 說法                                                        | 來源                                                                                               | 原句（節錄）                                                                                                            | 結果                                                             |
| --- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Lighthouse DOM 大小門檻 800／1,400                          | https://developer.chrome.com/docs/lighthouse/performance/dom-size                                  | "Warns when the body element has more than ~800 nodes. Errors when the body element has more than ~1,400 nodes."        | ✓                                                                |
| 2   | INP 良好 ≤200ms、差 >500ms                                  | https://web.dev/articles/inp                                                                       | "An INP below or at 200 milliseconds means a page has good responsiveness" / "above 500 milliseconds … poor"            | ✓                                                                |
| 3   | 總傳輸量目標 1,600 KiB、5,000 KiB 被標記                    | https://developer.chrome.com/docs/lighthouse/performance/total-byte-weight                         | "Aim to keep your total byte size below 1,600 KiB." / "flags pages whose total network requests exceed 5,000 KiB"       | ✓                                                                |
| 4   | 狀態頁用 90 天每日格，「沒事」與「沒資料」分開寫            | https://www.githubstatus.com/                                                                      | "Uptime over the past 90 days." / "No downtime recorded on this day." / "No data exists for this day."                  | ✓                                                                |
| 5   | Plausible 比較：前期、去年同期、對齊星期                    | https://plausible.io/docs/compare-stats                                                            | "Previous period — compares against the period immediately before" / "Match day of the week or match exact date"        | ✓                                                                |
| 6   | Grafana 把 dashboard 蔓生列為要防的狀況                     | https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/ | "Prevent sprawl by using template variables."                                                                           | ✓                                                                |
| 7   | OpenSSF Scorecard 總分是各項依風險加權的平均，各項 0–10 分  | https://raw.githubusercontent.com/ossf/scorecard/main/README.md                                    | "Each individual check returns a score of 0 to 10" / "a weight-based average of the individual checks weighted by risk" | ✓                                                                |
| 8   | Shneiderman 的視覺資訊搜尋口訣                              | https://webspace.science.uu.nl/~telea001/uploads/VACourse/Shneiderman96.pdf（pdftotext）           | "Overview first, zoom and filter, then details-on-demand."                                                              | ✓                                                                |
| 9   | Few 儀表板陷阱 #1 超出單屏、#2 缺脈絡                       | https://www.perceptualedge.com/articles/Whitepapers/Common_Pitfalls.pdf（pdftotext）               | "Pitfall #1: Exceeding the Boundaries of a Single Screen" / "Compared to what? Is this good or bad?"                    | ✓                                                                |
| 10  | WCAG 1.4.11 圖形元件對背景 3:1                              | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html                                 | "Ensure meaningful visual cues achieve 3:1 against the background."                                                     | ✓                                                                |
| 11  | OWID 圖表頁頭固定欄位                                       | https://ourworldindata.org/grapher/life-expectancy                                                 | "Unit years Date range 1543-2023 Last updated 2025-10-22 Next expected update 2027-01-05 Managed by …"                  | ✓                                                                |
| 12  | OWID 同一 slug 的 `.metadata.json` 欄位層級帶單位與時間範圍 | https://ourworldindata.org/grapher/life-expectancy.metadata.json                                   | columns 內有 `unit`、`shortUnit`、`timespan`、`lastUpdated`、`nextUpdate`、`citationShort`（實際 JSON 鍵）              | ✓                                                                |
| 13  | OWID 敘事頁與圖表頁數字不同步（71 vs 73）                   | https://ourworldindata.org/life-expectancy ／ /grapher/life-expectancy                             | "By 2021 this had more than doubled to 71 years." ／ "By 2023, this had more than doubled to 73 years."                 | ✓                                                                |
| 14  | PEP 有「被取代」與「延後」狀態                              | https://peps.python.org/pep-0001/                                                                  | "PEPs can also be superseded by a different PEP, rendering the original obsolete." / "marked as Deferred"               | ✓                                                                |
| 15  | Pagefind 在建置期用 HTML 屬性登記篩選                       | https://pagefind.app/docs/filtering/                                                               | "An element tagged with data-pagefind-filter will associate that page with the filter name"                             | ✓                                                                |
| 16  | 深色模式的覆寫狀態存 localStorage                           | https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dark-mode-toggle        | "The UI uses the dark theme regardless of the system color scheme. This state is usually stored in localStorage"        | ✓（只證到「覆寫存 localStorage」，「預設跟系統」一句沒抓到原句） |

## 沒有複查、只引分身的說法

報告引用時標「分身原檔」：

- NN/g 行動版表格（橫捲提示、鎖第一欄）、Datawrapper 少欄：ext-04
- W3C `dir="rtl"` 不用 CSS 設基礎方向、Wikimedia Codex 圖表鏡像原則、`Intl.NumberFormat` 的 `ar-EG` 東阿拉伯數字：ext-04
- schema.org `observationPeriod`、dbt `window` 預設累積全期、Data Commons `unit`：ext-05
- Wikimedia 預設把機器流量算進總數的說明字串、11 月 automated 約 29.5%：ext-01（分身自算，報告不引數字）
- GitLab Pajamas、Carbon 的深淺兩套配色：ext-03
- Observable Framework 的建置期 data loaders：ext-02（官網 429，分身讀 GitHub repo）

## 方法

`curl -sL` 抓頁，Python 去 `<script>`／`<style>` 與標籤、`html.unescape`、壓空白後 `re.search`。PDF 用 `pdftotext`。抓下的檔放 scratchpad，不進 repo。
