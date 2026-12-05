# ext-01：世界級公開數據站與公共儀表板怎麼組織資訊

> 擷取日期：2026-12-05。研究員：外部研究（只讀，不提方案）。
> 證據規則：每個論點附網址與原文短引句；數字只用我實際開過的頁。
> 取證方式註記：
>
> - 【原始碼】= 用 curl 直接抓到的 HTML、JSON 或 JS bundle，引句是逐字的。
> - 【WebFetch 摘要】= 由工具轉述的二手內容，只在原始碼取不到時使用，且已標明。
> - 沒有開過瀏覽器 viewport，所以「行動版表現」一律進文末未驗證。

---

## 一、題目範圍

**題目**：世界級公開數據站與公共儀表板，怎麼組織資訊、怎麼讓人「找到數字、信任數字、取走數字」。
**拆成六個子題**（後面每個案例都按這六項記）：

1. 資訊架構與導覽：數字放在哪一層，讀者怎麼走到
2. 圖表／表格／地圖的呈現切換
3. 新鮮度標示：資料到哪天、頁面何時更新、下次何時更新
4. 定義與方法說明：每個指標的口徑寫在哪裡、改口徑時怎麼處理
5. 下載與 API：人拿 CSV，機器拿 JSON
6. 機器流量與人的區分、資料品質的自我揭露
   **刻意不處理**：Taiwan.md 的方案設計、視覺風格、技術實作。只回答「哪些做法可搬、哪些不可搬」。
   **對照用的 Taiwan.md 現況事實**（來自任務背景，非我查證）：Astro 靜態站、13 語系含 RTL、每天重生 JSON、單一維護者、/dashboard 為 16 段單頁堆疊，讀者含人與 AI／腳本。下文「可搬／不可搬」的判斷都以這幾條為準。
   **案例清單與實際開成的狀況**：

| #   | 案例                                               | 開頁結果                                                                         |
| --- | -------------------------------------------------- | -------------------------------------------------------------------------------- |
| 1   | Our World in Data（grapher、topic、Data Explorer） | 三種頁型都開成，用原始碼取證                                                     |
| 2   | Wikimedia Statistics（stats.wikimedia.org）        | 站本身是 SPA，HTML 空殼；改從前端 bundle 的 i18n 字串與官方 REST API、定義頁取證 |
| 3a  | 英國 ONS 統計公報                                  | 開成，原始碼完整                                                                 |
| 3b  | 英國 UKHSA data dashboard                          | 開成（首頁是串流式 HTML，另用頁面內嵌資料取字串）                                |
| 3c  | 台灣政府資料開放平臺 data.gov.tw                   | 首頁開成；資料集詳情頁是動態載入，改用它自己的前台 JSON 端點取欄位               |
| 3d  | 美國 CDC COVID Data Tracker                        | **原網址已 404**，這件事本身就是證據（見案例 3d）                                |
| 4   | 大型開源專案健康頁：CNCF DevStats（Kubernetes 等） | 首頁開成；dashboard 內頁是 Grafana SPA，內容未渲染，只取到首頁                   |

---

## 二、逐案例

### 案例 1：Our World in Data（OWID）

**是什麼**：英國非營利 Global Change Data Lab 運營的研究與資料出版站。每個圖表是一個獨立可引用、可下載的「資料頁」；圖表被主題文章引用。
**網址**：

- grapher 資料頁：https://ourworldindata.org/grapher/life-expectancy
- 主題頁：https://ourworldindata.org/life-expectancy
- Data Explorer：https://ourworldindata.org/explorers/covid （實際轉到 https://ourworldindata.org/grapher/covid）

#### 1.1 資訊架構：三層，圖是最小單位

- 頂層導覽只有五個入口。【原始碼】`ourworldindata.org/grapher/life-expectancy` 的導覽依序是：「Browse by topic」「Data」「Latest」「Resources」「About」。
- **主題頁**把敘事與圖表串起來，分段錨點為「Introduction」「Key Insights」「Research & Writing」「Charts」（來源：https://ourworldindata.org/life-expectancy ，頁首目錄）。
- 主題頁底有全量索引：「All Charts on Life Expectancy」，括號註明「(66 charts)」（同上頁）。也就是：敘事裡只放精選圖，全部圖在底下可數、可點。
- **Key Insights 用結論句當標題**。同頁條目如：「Life expectancy has increased across the world」「Women tend to live longer than men, but this gap has changed over time」。讀者不進圖就拿到論點。
- 主題頁內嵌的圖，網址帶 `tab=chart` 或 `tab=map`（原始碼計數：`tab=chart` 8 次、`tab=map` 10 次），所以「這張圖預設開哪個分頁」是由敘事決定的，不是統一預設。
- 每個 grapher 頁底有「Related charts」（Child mortality rate、Literacy rate、Population 等五張），每張旁邊就一個「Download options」。【原始碼】

#### 1.2 chart／table／map 分頁

- 我**無法從靜態 HTML 驗證**分頁列的標籤文字，grapher 是前端渲染。能驗證的只有：主題頁圖表連結帶 `tab=chart`、`tab=map`；Data Explorer 的設定 JSON 內含 `"tab": "map"`（https://ourworldindata.org/explorers/covid 的內嵌 JSON）。table 分頁的存在列入文末「未驗證」。
- **Data Explorer 是「參數化圖表」**：同一頁內嵌 85 個 view 設定（原始碼 `"config": {` 出現 85 次），維度為 `"metric": "xm"`、`"interval": "cum"`、`"relative": "relative"`。讀者切選項，等於在 85 張預先定義好的圖之間切換，而不是自由拼裝。

#### 1.3 新鮮度：頁首一組欄位，含「下次預期更新」

- grapher 頁首有一組 metadata 欄位，標籤依序為：「Unit」「Date range」「Last updated」「Next expected update」「Managed by」。實測值：Date range 1543-2023、Last updated 2025-10-22、Next expected update 2027-01-05、Managed by 為一位具名維護者。【原始碼】`ourworldindata.org/grapher/life-expectancy`
- 每個資料來源各自有「Retrieved on」（例如 October 22, 2025）與「Retrieved from」（附原始下載 URL）。
- **新鮮度有兩層**：整張圖的「Last updated」，與每個上游來源的「Retrieved on」。兩者不同日期。

#### 1.4 定義與方法：Sources and processing 是獨立區塊

- 資料頁底有「Frequently asked questions」，其中固定問題「How did Our World in Data process this data?」，其下接「Notes on our processing step for this indicator」（逐指標的處理說明，例：1950 年前用 HMD、1950 年後用 UN WPP）。【原始碼】
- 「Data sources」逐來源列：說明、「Retrieved on」「Retrieved from」「Citation」，其中「Citation」前有一句界定「This is the citation of the original data」，意思是區分「上游原始引用」與「OWID 加工後的引用」。
- 頁首的「Data source」欄位直接寫處理程度：「with major processing by Our World in Data」。加工強度在第一屏就標出來。
- **敘事與資料頁會不同步**：主題頁正文寫「By 2021 this had more than doubled to 71 years」，而 grapher 資料頁寫「By 2023, this had more than doubled to 73 years」。兩頁都是同站同題材，一頁停在 2021、一頁已到 2023。（來源：https://ourworldindata.org/life-expectancy 與 https://ourworldindata.org/grapher/life-expectancy，2026-12-05 取）。這是主題敘事裡寫死數字的代價。

#### 1.5 引用格式：兩種，各自用途明確

- 「How to cite this page」：頁面整體引用，含作者、年份、存檔網址。實測存檔網址形式為 `archive.ourworldindata.org/20261203-231106/grapher/life-expectancy.html`，並註明「(archived on December 3, 2026)」。
- 「How to cite this data」：兩層，先是「abbreviated in-line citation」（給版面小的場合，例：「with major processing by Our World in Data」收尾），再是「Full citation」。
- 授權：資料頁底寫 CC BY（頁尾「Our charts, articles, and data are licensed under CC BY」），並對第三方資料另外聲明「subject to the license terms from the original providers」。

#### 1.6 下載與 API：給人給機器同一個入口

- 「Download」面板有「Quick download」（ZIP：CSV + JSON metadata + README），兩個選項：「Download full data」（說明「Includes all entities and time points」）、「Download displayed data」（說明「Includes only the entities and time points currently visible」）。
- 「Data API」區塊直接給 URL 與範例：
  - Data URL（CSV）：`https://ourworldindata.org/grapher/life-expectancy.csv?v=1&csvType=full&useColumnShortNames=false`
  - Metadata URL（JSON）：`https://ourworldindata.org/grapher/life-expectancy.metadata.json?v=1&csvType=full&useColumnShortNames=false`
  - 程式碼範例涵蓋 Excel / Google Sheets（`IMPORTDATA`）、Python Pandas、R、Stata。
- URL 帶 `v=1` 版本參數。圖本身就是 API 端點：同一個圖的網址加 `.csv`、`.metadata.json` 即資料。

#### 1.7 可搬／不可搬

**可搬**（單人維護、靜態站也做得到）：

- 每個「指標」一頁，頁首固定欄位：單位、日期範圍、最後更新、下次預期更新、負責人。純 JSON 欄位 + 模板。
- 指標 URL + `.csv` / `.metadata.json` 的 API 慣例。靜態站直接預生成檔案，不需要後端。
- 「引用這份資料」的兩種格式（短內文引用、完整引用）。
- 主題頁「Key Insights（結論句）→ 精選圖 → 全量索引」三段，且索引標註總數。
- 「處理程度」一行標籤。
  **不可搬或代價高**：
- 85 view 的 Data Explorer 與動態分頁渲染：依賴前端圖表執行階段；單人維護 + 13 語系下，每個 view 的標題與註解都要翻譯。
- 逐來源的 Retrieved on／Citation 人工策展：OWID 有專職資料團隊，單一維護者規模不同；只有「上游真的有外部來源」的指標才適用。
- 主題頁手寫數字會與資料頁脫節（見 1.4 實例）。搬的時候要接受它，或讓敘事數字從資料綁定。

---

### 案例 2：Wikimedia Statistics（Wikistats 2）

**是什麼**：維基媒體基金會的公開統計站，涵蓋所有 Wikimedia 專案。
**網址**：

- 主站：https://stats.wikimedia.org/
- Analytics API 文件：https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/
- 頁面瀏覽定義：https://meta.wikimedia.org/wiki/Research:Page_view
- 編輯指標定義：https://meta.wikimedia.org/wiki/Research:Wikistats_metrics
  **取證限制**：主站 HTML 只有空殼，`<div id="wikistats-app"></div>`，內容全靠 JS 渲染（原始碼，https://stats.wikimedia.org/ ）。因此下列「介面字串」取自它自己的前端 bundle：`https://stats.wikimedia.org/assets-v2/main.bundle.2.13.0.en.js`（i18n 字典，逐字）。

#### 2.1 三大家族：Reading / Contributing / Content，外加 All Metrics

- bundle 字典定義四個「area」：`"areas-reading":"Reading"`、`"areas-contributing":"Contributing"`、`"areas-content":"Content"`、`"areas-all_metrics":"All Metrics"`。
- 首頁另有「Monthly overview」（`"dashboard-monthly_overview"`）和「Explore topics」（`"topic_explorer-explore_topics"`），後者的預設描述是：「Search or Browse questions and pick one to see answers」。也就是同一站有三種進入點：按家族、按月度總覽、按「問題」。
- 家族對應的指標示例（來自 bundle 的指標鍵）：Total page views、Unique devices（Reading）；Active editors、Edits、New pages（Contributing）；Content pages 一類（Content）。我沒有逐個驗證歸屬關係，只確定指標名稱存在。

#### 2.2 每個指標的定義：字典內建「一句話定義」，tooltip 解釋每個選項

指標描述（bundle 逐字）：

- Active editors：「The count of editors with five or more edits, including on redirect pages」
- Edits：「The count of edits (or revisions), including edits on redirects」
- New pages：「The count of new pages created, excluding pages being redirects」
- Unique devices：「How many distinct devices we have visiting a project in a given time period」
  每個 breakdown 選項都有 tooltip，例如：
- Access method：Desktop「The site intended for desktop devices (may be viewed on mobile devices)」；Mobile App「Any of the Wikimedia native mobile apps」
- 編輯者類型：Anonymous「A user that has not logged in」；Group Bot「A bot that is registered and part of the bot user group」
  **定義有 document of record**：Research:Page_view 頁寫「acts as the document of record for the definitions」，並說明「Since summer 2015, this set of pages is being regularly updated with any modifications to the definitions」。也就是：定義變更歷史住在 wiki 頁面（有版本歷史），不是住在儀表板上。
  **定義會被明文限縮**：Research:Wikistats_metrics 頁寫明時間邊界「Time boundaries include the start date but exclude the end date, commonly denoted as [start, end)」，並列出共通詞：Time granularity（daily／monthly）、Project、Editor Type、Page Type、Activity Level（「1..4, 5..24, 25..99, 100...」）。

#### 2.3 時間範圍與 breakdown 控制

- 時間粒度：bundle 有 `"granularities-daily":"daily"`、`"granularities-monthly":"monthly"`。
- 摘要欄位：「last 12 months」「12 month average」「total」（bundle 字串 `general-*`）。
- breakdown 列在指標之下（Access method、Agent type、Page type、Editor type、Activity level）。每個 breakdown 以「值＋tooltip」形式提供。

#### 2.4 「機器流量 vs 人」：預設不分，但必須顯式告知

- 指標描述（Total page views，bundle 逐字）：「By default, this data shows page views from automated traffic as well as human traffic」，並指示用 Agent type filter 看人
- Agent type 三值：User／Spider／Automated。tooltip：
  - User：「A registered, logged in user for editing metrics; a human user in reading metrics」
  - Spider：「A computer program that crawls through sites to index them, generally web search engines」
  - Automated：「A user agent that has been determined by heuristics to actually be a computer program」
- API 文件對應說明：「Page views associated with user agents that self-identify as bots receive the spider category」，其他以啟發式判定的歸 automated（https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/concepts/page-views.html ）。
- **實測數字**（我自己呼叫公開 API，2026-12-05）。端點格式：`https://wikimedia.org/api/rest_v1/metrics/pageviews/aggregate/en.wikipedia/all-access/{user|automated}/monthly/{起}/{迄}`：
  | 月份（en.wikipedia, all-access） | user 頁面瀏覽 | automated 頁面瀏覽 | automated 占（user+automated） |
  | --- | --- | --- | --- |
  | 2026-09 | 6,058,815,147 | 1,917,183,775 | 約 24.0% |
  | 2026-10 | 5,988,536,879 | 2,195,394,155 | 約 26.8% |
  | 2026-11 | 5,603,132,753 | 2,344,036,099 | 約 29.5% |
  （占比是我用上列兩欄自算；spider 未納入計算。）三個月內 automated 占比往上走，而 user 往下，這說明「不分人機直接加總」會得出不同的趨勢。

#### 2.5 下載與 API

- Analytics API 首頁自述：「Open access to data about Wikipedia and other Wikimedia projects」，並列出可以做的事，例如「Get the number of devices that visited Wikipedia in a given month」（https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/ ）。
- 文件結構：Documentation（Getting started／Access policy／Stability policy／Clients／Troubleshooting）、Concepts（Page views／Unique devices／Bytes changed／Country data）、Examples、Tutorials、API reference。特別有 **Stability policy** 與 **Access policy** 兩頁，把「資料會不會變」「能打多快」明講。
- 主站本身是這支 API 的第一個使用者：文件首頁「Featured apps」列出 Wikimedia Statistics。dog-fooding 在公開文件裡。
- 我在 API 上遇到錯誤訊息：「no full months between dates」（HTTP 400）。粒度與日期邊界有硬規則，錯誤訊息直說。

#### 2.6 可搬／不可搬

**可搬**：

- **每個指標「一句話定義」＋ 每個篩選選項「一句 tooltip」放進 i18n 字典**。這與 13 語系的靜態站結構同構：定義字串跟著語系檔走。
- 「預設含機器流量，要看人請篩 Agent type」這種預設值的明文揭露。Taiwan.md 的 GA4／Cloudflare 流量段落有同樣的「人 vs 機器」問題（Cloudflare 流量含 bot），可借其揭露句型。
- 定義放在可版本控制的文件頁，作為「document of record」。Taiwan.md 的 docs/ 是 git 管的，結構相容。
- 家族 + 月度總覽 + 問題式三種進入點。
  **不可搬或代價高**：
- 一整套 AQS 後端與 Hadoop 資料源；Taiwan.md 只有每日重生的靜態 JSON。
- 即時的 breakdown 組合查詢：要預先算好所有組合，檔案數會爆量。
- SPA 渲染本身：頁面無資料給不跑 JS 的讀者（見第四節反例，AI 與腳本抓不到內容）。

---

### 案例 3a：英國 ONS 統計公報

**是什麼**：英國國家統計局的「統計公報」頁，是一份有固定欄位結構的長文件，而非互動儀表板。
**網址**：https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/gdpfirstquarterlyestimateuk/latest （內容為 2026 年 7 至 9 月季度估算，發布日 2026-11-12）

#### 3a.1 資訊架構：公報頁＝固定目錄

- 頁面目錄共 13 節（原始碼逐字）：Main points、Headline GDP figures、Output、Expenditure、Income、Real GDP per head、Revisions to GDP、International comparisons、Data on GDP first quarterly estimate、Glossary、Data sources and quality、Related links、Cite this statistical bulletin。
- 第一節永遠是「Main points」，每節末尾有「Back to table of contents」。
- 導覽上方有四個全站入口：「Release calendar」「Methodology」「Media」「About」（頁面導覽列）。

#### 3a.2 新鮮度與狀態：發布日、下次發布日、「是不是最新」

- 頁首三行：「Release date: 12 November 2026」「Next release: 22 December 2026」，並寫「This is the latest release.」以及連結「View previous releases」。
- 有「accredited official statistics」標章（圖片 alt：「These are accredited official statistics. Click for information about types of official statistics.」）。
- 頁面內嵌 JSON-LD（`schema.org` Article），含 `datePublished`、`dateModified`、`license`（Open Government Licence v3.0）。機器讀得到發布時間與授權。

#### 3a.3 定義、方法、修訂

- 第 11 節「Data sources and quality」放方法與限制。我沒逐段審讀，只確認該節存在於目錄；細節（如季調方法）是 WebFetch 摘要，列入未驗證。
- 修訂是獨立的第 7 節「Revisions to GDP」。本期寫：「There are no revisions to previously published GDP data in this quarterly release」，並指向政策頁「National Accounts Revisions Policy」。
- 修訂風險寫在第 2 節的第一屏：「Early estimates of GDP are subject to revision (positive or negative)」，並附歷史修訂統計（「mean revision of positive 0.08 percentage points between the first estimate and the final one」）。**讀者在看到數字的同一頁就知道它會被修**。
- 圖表標題是**完整結論句**，不是名詞：「Figure 1: Real GDP is estimated to have increased by 0.7% in Quarter 3 2026」「Figure 2: The implied price of GDP increased by 2.3% in Quarter 3 2026 compared with the same quarter a year ago」。

#### 3a.4 下載

- 每張圖與表各自有「Download this chart」「Download this table」，提供 `.csv`、`.xls`；圖另有圖片下載（`aria-label` 例：「Download Figure 1: … as csv」）。
- 頁首有「Download as PDF」「Print this」與「View all data used in this Statistical bulletin」。
- 「Cite this statistical bulletin」節給完整引用，格式為「Office for National Statistics (ONS), released 12 November 2026, ONS website, statistical bulletin, GDP first quarterly estimate, UK: July to September 2026」。

#### 3a.5 可搬／不可搬

**可搬**：

- **「這是最新一期／上一期／下一期預計日」三件套**。每日重生資料的站可以對每個「快照」標「本次生成時間、下次預期」。
- **修訂政策獨立一節＋第一屏就講**。Taiwan.md 的 GA4／Search Console 數字也會事後修正（延遲回補），可借。
- 圖表標題寫結論句。
- 引用格式內含「released 日期」，使引用可重現。
  **不可搬**：
- 認證標章與正式修訂政策依賴機構地位。
- 一期一份冷凍公報的模式與 Taiwan.md「每天覆寫」的資料模型相反；ONS 靠「期」切版本，每日站要靠「快照日期」或歸檔檔案切版本。

---

### 案例 3b：英國 UKHSA data dashboard

**是什麼**：英國衛生安全局的公共儀表板，涵蓋呼吸道病毒、抗藥性、血液傳染病等主題，有公開 API。
**網址**：

- 首頁：https://ukhsa-dashboard.data.gov.uk/
- About：https://ukhsa-dashboard.data.gov.uk/about/
- What's new：https://ukhsa-dashboard.data.gov.uk/whats-new/
- Metrics documentation：https://ukhsa-dashboard.data.gov.uk/metrics-documentation/
- Access our data：https://ukhsa-dashboard.data.gov.uk/access-our-data/

#### 3b.1 資訊架構：主題 → 卡片（一個標題指標）→ 詳情頁

- 頂部導覽：Home、About、Health topics、API、Metrics documentation（【WebFetch 摘要】）。我用原始碼確認首頁含字串「Popular topics」「Understanding the data」「Access our data」「Metrics documentation」。
- 首頁分「Popular topics」與完整「Health topics」兩區；What's new 紀錄寫：「The landing page now features a Popular Topics section and a complete list of Health Topics that can be filtered and searched.」（https://ukhsa-dashboard.data.gov.uk/whats-new/ ）。
- 每個主題卡片只放**一個標題指標的小圖**，點進去才是主題詳情頁（【WebFetch 摘要】，卡片層級為二手；「Popular topics」字串為原始碼）。
- 首頁標有「Beta」，文案為「This is a new service - your feedback will help us to improve it.」（原始碼含 `new service`）。

#### 3b.2 新鮮度：每張卡片標「資料到哪天」，另有全站「資料刷新節奏」與「報告延遲」

- 卡片以「資料截止日」標示，原始碼逐字：「Up to 25 Nov 2026」。這是**資料涵蓋到哪一天**，不是「網頁更新時間」。
- 延遲被明講：圖表附註「The data reporting lag has greatest impact on the most recent 4 weeks.」（首頁原始碼）。
- 站級節奏：What's new 首句寫「changes that have happened outside of the weekly data refresh」→ 有一個固定的「weekly data refresh」，變更紀錄只記刷新之外的改動。
- 頁面級「Last updated」也有：About 頁「Last updated on Wednesday, 26 August 2026 at 12:35pm」，Access our data 頁「Last updated on Thursday, 21 March 2024 at 02:40pm」，Metrics documentation 頁「Last updated on Friday, 5 July 2024 at 02:01pm」。**這些是「說明頁」的更新日，不是資料日**，且彼此相差兩年以上。

#### 3b.3 定義與方法：指標文件是獨立的 22 頁目錄

- Metrics documentation 頁標題為「Metrics documentation (page 1 of 22)」。每個指標欄位含 Metric title、Metric description、Category、Topic、API name（【WebFetch 摘要】；原始碼可確認 API name 字串：`COVID-19_cases_casesByDay`、`COVID-19_headline_cases_7DayTotals` 等，共 20 筆在第一頁）。
- 指標名稱本身就帶範圍與方法，例如 `…_7DayChange`、`…_countRollingMean`、`…_rateRollingMean`。API name 就是機器可讀的口徑字典。
- About 頁定義了**納入與移除主題的標準**：「Criteria for adding a new topic include:」，並寫「data may be removed from the dashboard if these conditions are no longer met」。
- About 頁聲明地理範圍：「Most of the dashboard's data are from England and may include other UK nations」。

#### 3b.4 處理指標或主題退役：封存下載

- Access our data 頁有「COVID-19 archive downloads」連結（原始碼），也就是 COVID 不再日更後，轉為封存下載，而不是讓頁面消失。

#### 3b.5 下載與 API

- 「How to use our API (Swagger documentation)」與一段說明：「designed to support developers and other users to easily extract and save data」。授權：「Open Government Licence v3.0」（每頁頁尾）。
- 結論：**頁面上的每個數字，都能在 API 上以 metric 名稱取回**。

#### 3b.6 可搬／不可搬

**可搬**：

- **卡片標「資料截止日」而不是「頁面更新日」**，並把報告延遲窗口明講（最近 N 週不穩定）。Taiwan.md 的 GA4／Search Console 有 2–3 天的回補延遲，同構。
- **What's new 只記「刷新之外的變更」**：資料自動日刷新，變更日誌只記人為改動。
- 指標字典頁（title／description／category／topic／API name），以 `主題_類別_名稱` 命名 API name。
- 主題退役時留「封存下載」。
- 納入／移除標準寫在 About。
  **不可搬**：
- 主題列表的「篩選與搜尋」：需要前端搜尋元件；但靜態站可用預生成索引替代。
- 22 頁的指標文件量級：UKHSA 是約數百個指標；Taiwan.md 只需要幾十個。

---

### 案例 3c：台灣政府資料開放平臺（data.gov.tw）

**是什麼**：數位發展部營運的政府資料集目錄。重點不在圖表，而在**資料集 metadata 做得多完整**。
**網址**：

- 首頁：https://data.gov.tw/
- 資料集詳情（前台 JSON 端點，用資料集 6564「政府資料開放平臺資料集清單」取樣）：https://data.gov.tw/api/front/dataset/detail?nid=6564

#### 3c.1 首頁分層

- 導覽列（原始碼文字）：資料集、高應用價值主題專區、資料故事館、互動專區、消息專區、諮詢小組、授權條款、關於平臺。
- 首頁內容依序：搜尋框（含進階搜尋）→「資料集服務分類」（以**生活事件**分類：生育保健、出生及收養、求學及進修、服兵役、求職及就業、開創事業、婚姻、投資理財、休閒旅遊、交通及通訊、就醫、購屋及遷徙、選舉及投票、生活安全及品質、退休、老年安養、生命禮儀、公共資訊）→「每日異動資料集」→「熱門資料集」。
- 「每日異動資料集」旁有「下載每日異動資料」，**變動清單本身也是可下載的資料**。
- 頁尾「統計資料」區：網站使用統計、資料分類統計、各部會資料開放情形、機關資料品質情形、標籤雲、各部會及地方政府統計。**平台自己的營運與品質統計是公開入口**。
- 我嘗試直接開 `https://data.gov.tw/stat/dataset` 與 `https://data.gov.tw/stat/quality`（路徑是我猜的），皆回 HTTP 500（「This page is temporarily unavailable.」），故這幾個統計頁的內容**未驗證**。

#### 3c.2 單一資料集的 metadata 欄位（實測 JSON）

來源：`https://data.gov.tw/api/front/dataset/detail?nid=6564`（2026-12-05 取）。欄位與值（逐字）：

| 欄位                                    | 值                                 | 用途                     |
| --------------------------------------- | ---------------------------------- | ------------------------ |
| `updatefreq_desc`                       | 每1日                              | 宣告更新頻率             |
| `resources[0].description`              | 每日凌晨1時更新                    | 檔案層的更新說明         |
| `resources[0].last_update_time`         | 2025-09-05 15:06:32                | 檔案最後更新（機器欄位） |
| `quality_badge_type`                    | 金                                 | 資料品質章               |
| `quality_check_time`                    | 2026-12-01 08:24:39                | 品質檢測時間             |
| `license_name`                          | 政府資料開放授權條款-第1版         | 授權                     |
| `dataset_type_name`                     | 原始資料                           | 資料型態                 |
| `coverage_temporal_start`               | 2014-01-01                         | 時間涵蓋起點             |
| `coverage_spatial`                      | 臺灣                               | 空間涵蓋                 |
| `data_fields`（22 筆）                  | 每欄 `name`、`desc`、`uri`         | 欄位字典                 |
| `dataset_view_times`                    | 80159                              | 瀏覽次數                 |
| `resource_download_times`               | 12823                              | 下載次數                 |
| `resources[0].file_format` / `encoding` | CSV／UTF-8                         | 格式與編碼               |
| `resources[0].quality_download`         | csv／xlsx／ods／xml／json 五種     | 品質檢測報告的下載格式   |
| `tags`                                  | 例：AI-Ready Data 詮釋資料框架指標 | 新增的 AI 可讀性標籤     |
| `liaison_*`                             | 聯絡窗口                           | 責任歸屬                 |

**觀察**：同一筆資料裡，宣告「每1日」「每日凌晨1時更新」，但檔案層 `last_update_time` 是 2025-09-05，品質檢測時間卻是 2026-12-01。三個「時間」意義不同且彼此不一致。我不確定 `last_update_time` 的確切語意（可能是 metadata 變更時間而非檔案內容時間），所以只能說：**同一筆資料有多個時間欄位而讀者看不出差別**，這是新鮮度標示的雷區。

#### 3c.3 搜尋

- 進階搜尋可依：資料集ID、提供機關（可選含下層機關）、資料集名稱、資料集描述、關鍵字、檔案格式、標章類型、服務分類，多條件 AND／OR 組合（【WebFetch 摘要】）。

#### 3c.4 可搬／不可搬

**可搬**：

- **欄位字典（`data_fields`：name／desc）**。Taiwan.md 的 8 支 JSON 每支可附欄位字典，AI 與腳本才知道欄位意義。
- **「宣告頻率」與「實際最後更新」兩欄並列，且各標清楚是什麼**。要避開 3c.2 的混淆，需在欄位名稱上區分「資料截止日」「檔案生成時間」「品質檢測時間」。
- 品質章（金）+ 檢測時間 + 檢測報告下載：把「資料健康」本身當成產品。
- 「每日異動」清單可下載。
  **不可搬**：
- 生活事件分類 18 類：這是政府服務視角，與知識庫主題分類不同。
- 瀏覽次數、下載次數、評分（`vote_average_ori`、`vote_quantity`）需要使用者行為後端。
- 與跨機關治理綁定的「各部會資料開放情形」統計。

---

### 案例 3d：美國 CDC COVID Data Tracker（作為「儀表板退役」的反例）

**是什麼**：疫情期間的標誌性儀表板。
**網址與觀察**：

- `https://covid.cdc.gov/covid-data-tracker/` → **HTTP 404**（2026-12-05，curl 實測，回應內容「Not Found」）。同站 `/covid-data-tracker/index.html` 亦 404。
- 改查 CDC 說明頁：https://www.cdc.gov/covid/php/surveillance/index.html 。curl 回 403，改由 WebFetch 讀取【WebFetch 摘要，二手】：頁面列出七個外部資料來源（含 COVID-NET、NWSS 廢水監測、Variants and Genomic Surveillance），並稱其他視覺化「previously on the COVID Data Tracker」已移至資源區；頁面標「Updated: August 7, 2026」「Published: July 16, 2024」「Reviewed: July 6, 2026」。同摘要稱頁面沒有下載或方法連結。
  **意義**：
- 原儀表板網址已經不存在，內容拆散到多個子系統。我**沒有驗證**其中任何一個的保留程度。
- 頁面把「Updated／Published／Reviewed」分開標（來源是二手摘要），是三個不同的日期語意。
  **可搬／不可搬**：
- 可搬的只有「退役時留說明頁而非純 404」這個**反面教訓**；UKHSA 的「COVID-19 archive downloads」是比較好的對照。
- CDC 本案例沒有足夠一手證據支持「首頁怎麼分層」，這項要求**未達成**，已列未驗證。

---

### 案例 4：CNCF DevStats（大型開源專案健康頁）

**是什麼**：用 GH Archive 資料為 CNCF 專案（含 Kubernetes）產生貢獻與社群指標的 Grafana 儀表板集合。
**網址**：https://devstats.cncf.io/ ；Kubernetes 的 dashboard 目錄：https://k8s.devstats.cncf.io/d/12/dashboards?orgId=1
**取證限制**：k8s.devstats 是 Grafana SPA，我取到的 HTML 只有載入動畫，**沒有渲染 dashboard 內容**。以下只來自首頁。

#### 4.1 觀察

- 首頁開頭就是一則資料品質警示，原始碼逐字：「Data accuracy warning」，內文稱 GH Archive「is missing a significant number of GitHub events」、貢獻數據被低估，並附 issue 編號 `cncf/devstats#147` 供追蹤。
- 首頁自我定位：「This is a toolset to visualize GitHub archives using HA Postgres databases and Grafana dashboards.」與「Everything is open source so that it can be used by other CNCF and non-CNCF open source projects.」
- 專案按成熟度分組並給總數：「Projects: (Graduated: 41, Incubating: 38, Sandbox: 162, Archived: 27, Merged: 1)」。

#### 4.2 可搬／不可搬

**可搬**：

- **頁首置頂「資料已知缺陷」警示＋追蹤 issue 連結**。這對 Taiwan.md 的 GA4／Cloudflare／Search Console 的取樣、延遲、缺值特別對應。
- 把儀表板本身開源、讓人 fork 的定位寫在首頁。與 Taiwan.md 的 fork 友好層同方向。
- 按「成熟度」分組並直接給各組數量。
  **不可搬**：
- 整套 Postgres + Grafana：Taiwan.md 是靜態站。
- 我沒看到 dashboard 內頁，所以「每個 dashboard 怎麼分指標」**無法評論**。

---

## 三、跨案例歸納（8 條）

**1. 「一個指標一個頁（或一張卡）」是最小單位，而且頁首固定欄位。**
出自：案例 1（grapher 頁首：Unit／Date range／Last updated／Next expected update／Managed by）、案例 3b（metrics documentation 每指標 5 欄）、案例 3c（資料集 metadata 欄位表）。
共通點：欄位集合固定，讀者與機器都知道去哪找。
**2. 新鮮度至少分三種，並且分開標。**
出自：案例 1（Last updated 與逐來源 Retrieved on）、案例 3b（卡片「Up to 25 Nov 2026」＝資料截止日；說明頁「Last updated on…」＝頁面日；What's new 的「weekly data refresh」＝刷新節奏）、案例 3a（發布日／下次發布日）、案例 3c（宣告頻率、檔案更新、品質檢測三個時間並存）。
三種：資料涵蓋到哪天、檔案何時生成、下一次預期何時更新。做得好的案例明確標籤，做不好的（3c.2）讓讀者自己猜。
**3. 預設值與已知缺陷要在數字旁邊明講。**
出自：案例 2（「By default, this data shows page views from automated traffic as well as human traffic」）、案例 3b（「reporting lag has greatest impact on the most recent 4 weeks」）、案例 3a（第一屏即講「subject to revision」）、案例 4（置頂 Data accuracy warning）。
**4. 機器流量與人分開，並給篩選而非只給總數。**
出自：案例 2（User／Spider／Automated，tooltip 逐項定義；實測 11 月 automated 約占 29.5%）。其他案例沒有同類問題，這條是 Wikimedia 獨有，但 Taiwan.md 的流量區（含 Cloudflare）有同構需求。
**5. 定義放在「有版本歷史的文件」，介面只放一句話＋連結。**
出自：案例 2（Research:Page_view 為「document of record」；介面 tooltip 一句話）、案例 3b（22 頁 metrics documentation，API name 即口徑）、案例 3a（獨立 Glossary 與 Data sources and quality 節）、案例 1（Notes on our processing step for this indicator）。
**6. 同一個數字，人讀頁、機器讀 API，兩者共用同一個識別碼。**
出自：案例 1（grapher URL + `.csv`／`.metadata.json`）、案例 2（Analytics API，站本身是其使用者）、案例 3b（API name 與頁面指標一一對應）、案例 3a（每張圖表附 .csv／.xls，並以 JSON-LD 標發布日期與授權）。
**7. 結論句標題＋精選圖＋全量索引（敘事層與資料層分開）。**
出自：案例 1（Key Insights 以結論句為標題；「All Charts on Life Expectancy (66 charts)」）、案例 3a（圖表標題寫成完整句）、案例 3b（卡片只放一個標題指標，詳情在下一層）。
對照：案例 1 也示範這個分層的副作用，敘事寫死數字就會落後（71 vs 73）。
**8. 變更與退役要有地方放：變更日誌、封存下載、修訂政策。**
出自：案例 3b（What's new 只記刷新之外變更；COVID-19 archive downloads；移除主題標準）、案例 3a（獨立「Revisions to GDP」節與政策連結）、案例 2（Stability policy／Access policy 頁）。
對照：案例 3d（CDC 原網址 404）是沒做好的結果。
**9. 儀表板自身的「營運與品質」可以成為公開資料。**
出自：案例 3c（機關資料品質情形、品質章「金」、每日異動清單可下載）、案例 4（成熟度分組計數與已知缺陷公開）。

> 以上 9 條中，第 1、2、3、5、6、8 條對「每日重生 JSON、靜態站、單人維護、13 語系」的移植成本最低（只需欄位約定與文字）；第 7 條中的資料綁定、第 4 條的分流計算，需要額外的資料預處理。

---

## 四、常見失敗或反例（本次實際撞到的）

| #   | 反例                                                                                                                                                                      | 證據                                                                                                                                                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **敘事與資料頁數字不同步**：同站同主題一頁寫 71 歲（2021），一頁寫 73 歲（2023）。                                                                                        | https://ourworldindata.org/life-expectancy 的「By 2021 this had more than doubled to 71 years」vs https://ourworldindata.org/grapher/life-expectancy 的「By 2023, this had more than doubled to 73 years」 |
| 2   | **一筆資料三個互不一致的時間欄位**，宣告「每1日」、檔案時間是 2025-09-05、品質檢測是 2026-12-01，讀者無法判斷「到底新不新」。（我不確定欄位語意，僅陳述欄位並列的事實。） | https://data.gov.tw/api/front/dataset/detail?nid=6564                                                                                                                                                      |
| 3   | **說明頁日期遠落後於資料頁**：Access our data 頁標 2024-03-21、Metrics documentation 頁標 2024-07-05，而首頁卡片資料截至 2026-11-25。                                     | https://ukhsa-dashboard.data.gov.uk/access-our-data/ 、https://ukhsa-dashboard.data.gov.uk/metrics-documentation/                                                                                          |
| 4   | **儀表板原網址 404**，內容被拆散。                                                                                                                                        | https://covid.cdc.gov/covid-data-tracker/ ，curl 回 404                                                                                                                                                    |
| 5   | **整站是純 SPA，HTML 無內容**：不跑 JS 的讀者（含 AI、腳本）看到空殼。Wikistats 靠官方 REST API 補救；Grafana 型的 DevStats 內頁亦同。                                    | https://stats.wikimedia.org/ 的 `<div id="wikistats-app"></div>`；https://k8s.devstats.cncf.io/d/12/dashboards?orgId=1 只有載入動畫                                                                        |
| 6   | **預設把機器流量混入總數**，若讀者不看描述，會把趨勢誤讀。（站方有警告，不算失敗；但需要讀者讀。）                                                                        | 案例 2.4 的三個月實測占比由約 24.0% 升到約 29.5%                                                                                                                                                           |
| 7   | **統計子頁 500**：data.gov.tw 的統計入口（我猜的路徑）回「temporarily unavailable」，我無法確認它們目前是否正常。                                                         | `https://data.gov.tw/stat/dataset` 、`/stat/quality`                                                                                                                                                       |
| 8   | **資料源缺漏導致整站低估**，置頂警示是補救；說明開源工具的資料基礎本身不完整。                                                                                            | https://devstats.cncf.io/ 的 Data accuracy warning                                                                                                                                                         |

---

## 五、未驗證／開不成

以下**我沒有實際看到**，不能當事實用。
**開不成**

- `https://covid.cdc.gov/covid-data-tracker/`：404，無法看到原首頁的分層與資料更新標示。
- `https://www.cdc.gov/covid/php/surveillance/index.html`：curl 403；其內容僅來自 WebFetch 摘要（二手）。包含「Updated: August 7, 2026」等日期與「沒有下載或方法連結」的說法，都未經原始碼確認。
- `https://k8s.devstats.cncf.io/...`：只取到載入畫面，看不到 Kubernetes 專案的 dashboard 內容。
- `https://chaoss.community/kb/`：curl 403，沒取到。
- `https://data.gov.tw/stat/dataset`、`/stat/quality`：500（且路徑為我猜的，不是從頁面連結取得）。
- `https://meta.wikimedia.org/wiki/Wikistats_2/Metrics`、`https://www.mediawiki.org/wiki/Wikimedia_Product/Wikistats_2`：404（我猜的路徑）。
  **沒查證到**
- **OWID 的 chart／table／map 分頁列標籤文字**：grapher 是前端渲染，靜態 HTML 沒有分頁列。僅驗證到主題頁連結帶 `tab=chart`／`tab=map` 與 Explorer 設定含 `"tab": "map"`。table 分頁、也沒驗證「Sources」分頁的存在與否。
- **Wikistats 的實際版面**：家族與指標的歸屬、預設時間範圍、圖表類型（折線／長條）、時間範圍選擇器的實際樣貌、資料延遲標示。我只看到 i18n 字串與 API，沒有看到渲染後的畫面。
- **Wikistats 是否在畫面上顯示資料最後更新時間**：未見證據。
- **ONS**：第 11 節「Data sources and quality」的內容細節（季調方法、平衡調整）、第 5 節以下各節的互動，我只確認目錄與第 2、7 節文字。ONS 的「View all data used」連結頁面沒有進去看。
- **UKHSA**：主題詳情頁（`/topics/covid-19` 約 19.7 MB，過大未拆）的 tab、下載按鈕與「About the data」區塊未驗證；卡片「一圖一指標」的呈現來自 WebFetch 摘要，未用原始碼逐一確認。Access our data 頁的 API 端點細節（參數、速率）未讀。
- **data.gov.tw**：進階搜尋條件來自 WebFetch 摘要；「網站使用統計／機關資料品質情形」頁的內容未見；首頁數字（資料集總數）我沒有取到。
- **行動版表現**：所有案例都**沒有**用 viewport 實測，無法對手機版做任何論斷。
- **多語言做法**：OWID 與 UKHSA 的多語（UKHSA 僅有 ONS 的 Cymraeg 切換連結，來自 ONS 頁面原始碼，未測其內容是否完整）、Wikistats 的 UI 語言（bundle 中的 `__availableLocales` 列了 50+ 個語系碼，包含 `ar`、`zh-hans`、`zh-hant`；但每個語系的指標描述是否都已翻譯未驗證）。
- **「專案健康」類別的第二個案例**（例如 Apache、OpenSSF Scorecard、GitHub Insights）沒有開成或沒有時間深入，不足以歸納。
- **OWID 的 `Last updated` 與引用存檔日不一致**：資料頁寫「Last updated 2025-10-22」而同頁引用存檔日為 2026-12-03。可能是指標更新日與頁面存檔日不同語意，我未查證。

---

## 六、實際開過的網址清單（2026-12-05）

**Our World in Data**

- https://ourworldindata.org/grapher/life-expectancy
- https://ourworldindata.org/life-expectancy
- https://ourworldindata.org/explorers/covid （轉到 https://ourworldindata.org/grapher/covid）
  **Wikimedia**
- https://stats.wikimedia.org/
- https://stats.wikimedia.org/assets-v2/main.bundle.2.13.0.en.js
- https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/
- https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/concepts/page-views.html
- https://meta.wikimedia.org/wiki/Research:Page_view
- https://meta.wikimedia.org/wiki/Research:Wikistats_metrics
- https://meta.wikimedia.org/wiki/Wikistats
- https://wikimedia.org/api/rest_v1/metrics/pageviews/aggregate/en.wikipedia/all-access/user/monthly/2026090100/2026110100
- https://wikimedia.org/api/rest_v1/metrics/pageviews/aggregate/en.wikipedia/all-access/automated/monthly/2026090100/2026110100
- https://wikimedia.org/api/rest_v1/metrics/pageviews/aggregate/en.wikipedia/all-access/automated/monthly/2026110100/2026120100
  **英國**
- https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/gdpfirstquarterlyestimateuk/latest
- https://ukhsa-dashboard.data.gov.uk/
- https://ukhsa-dashboard.data.gov.uk/about/
- https://ukhsa-dashboard.data.gov.uk/whats-new/
- https://ukhsa-dashboard.data.gov.uk/metrics-documentation/
- https://ukhsa-dashboard.data.gov.uk/access-our-data/
- https://ukhsa-dashboard.data.gov.uk/topics/covid-19 （下載成功但過大，僅做字串搜尋）
  **台灣**
- https://data.gov.tw/
- https://data.gov.tw/dataset/6564 （頁面為動態載入，無內文）
- https://data.gov.tw/api/front/dataset/detail?nid=6564
- https://data.gov.tw/stat/dataset （500）
- https://data.gov.tw/stat/quality （500）
- https://www.ndc.gov.tw/ （curl 403，未取得內容）
  **美國**
- https://covid.cdc.gov/covid-data-tracker/ （404）
- https://www.cdc.gov/covid/php/surveillance/index.html （curl 403；內容來自 WebFetch）
  **開源專案健康**
- https://devstats.cncf.io/
- https://k8s.devstats.cncf.io/d/12/dashboards?orgId=1 （僅載入畫面）
- https://chaoss.community/kb/ （403）
- https://projects.apache.org/ （取得 HTML，未納入分析）
