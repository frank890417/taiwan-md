# 外部研究 ext-02：產品分析、維運監控與開源健康儀表板的資訊安排

> 擷取日期：2026-12-05
> 範圍：資訊層次、時間範圍、比較、狀態語意、往下鑽。不提方案，只記觀察與可移植性。
> 方法說明：所有頁面經 WebFetch／WebSearch 讀取。該工具會先用小模型摘要頁面再回傳，因此「原文引句」是工具回傳的引文，
> 少數可能與頁面逐字有出入；凡無法確認是逐字的，下文標「（經摘要工具回傳）」。引句保留原文語言。

---

## 一、題目範圍

要回答的只有一題：成熟的產品分析、維運監控、狀態頁與開源健康工具，
如何安排「首屏放什麼、時間窗怎麼選、怎麼比較、狀態怎麼命名、怎麼從總覽下鑽、指標定義放哪」。

對照的現況（背景，不是方案）：Taiwan.md /dashboard 為單頁 16 段堆疊、各段皆當下快照、少趨勢、同列卡片混用 28 天與 7 天、
讀者含創辦人、貢獻者、研究者、好奇讀者與讀 JSON 的 AI／腳本；13 語系、靜態站、每日重生資料、單一維護者。

七個案例：GitHub Insights、Plausible、Vercel Analytics／Speed Insights、Grafana best practices、
狀態頁（Atlassian Statuspage／githubstatus.com／status.claude.com）、CHAOSS／OpenSSF Scorecard／LFX Insights、Observable Framework。

證據強度分級（本報告自行標記）：

- A：直接開到頁面且內容明確
- B：開到官方文件，但頁面本身（互動介面）沒親眼看到
- C：只拿到片段，列入第五節

---

## 二、逐案例

### 案例 1：GitHub Insights（Pulse／Contributors／Traffic／Code frequency）

- 是什麼：GitHub 每個 repo 的 Insights 分頁，左側欄切換子頁。
- 網址：
  - https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-a-summary-of-repository-activity
  - https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository
  - https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-a-projects-contributors
  - https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/analyzing-changes-to-a-repositorys-content
  - https://github.com/withastro/astro/pulse（只讀到側欄結構，Pulse 本體沒載入）
- 證據等級：B（文件）＋ A（側欄結構）

觀察到的設計做法：

1. 一個維度一頁，而不是一頁堆全部。公開 repo 的 Insights 側欄實際列出：
   Pulse、Contributors、Community standards、Commits、Code frequency、Dependency graph、Network、Forks
   （astro/pulse 頁側欄，2026-12-05 擷取；工具回傳側欄項目名稱）。
2. 時間範圍預設短、可切換，且每頁各自的預設不同：
   - Pulse 預設七天。引句：「By default, Pulse shows the last seven days of repository activity.」
     時間選擇器在右上：「Period dropdown」。文件沒列其他選項（見第五節）。
   - Contributors 用同一個 Period 控制，可選如最近三個月（經摘要工具回傳）。
   - Traffic 固定 14 天視窗：「visitors from the past 14 days」（經摘要工具回傳），沒有自選時間。
   - Code frequency 與 Commits 則是「每週」「整年依週」的固定顆粒：
     「The code frequency graph displays the content additions and deletions for each week in a repository's history.」
     「commits for the entire year by week」（經摘要工具回傳）。
3. 新鮮度標在文件裡而不是圖上：Traffic「Full clones and visitor information update hourly, while referring sites and popular content sections update daily」；
   Contributors 在強制推送或改寫歷史後「about 24 hours」才更新（經摘要工具回傳）。
4. 「資料不足／不適用」直接用規模門檻說明：某些 contributor、commit、code frequency 圖
   「only available for repositories that have fewer than 10,000 commits」。API 對應端點回 422。
5. 指標定義與排除規則寫在每頁文件：Contributors 圖不計 merge commit 與空 commit
   （「aren't counted as contributions for this graph」，經摘要工具回傳）、只顯示 top 100、只算預設分支。
6. 往下鑽：Pulse 是總覽（PR、issue、前 15 名 committer），細節靠側欄跳到別的子頁；
   Code frequency 與 Commits 圖提供「View as table」與「Download CSV」（經摘要工具回傳），也就是每張圖都附原始資料出口。
7. 權限也是語意的一部分：Traffic 只給有 push 權限者看：「Anyone with push access to a repository can view its traffic」。

可搬：

- 每個區塊各自標示「這塊的固定視窗」，而不是整頁假裝同一視窗。
- 每張圖「看表格／下載 CSV」的出口，對應靜態站已有的 JSON。
- 「某圖在某規模以上不提供」這種誠實的不適用標示，寫進圖說。
- Pulse 式的「預設最近 7 天」總覽加獨立子頁，對應把單頁拆成幾個路由。

搬不了：

- 時間選擇器需要伺服器端或前端查詢能力；靜態站只能預先烘焙有限幾個視窗（例如 7／28／90 天各一份 JSON）。
- Traffic 的權限分級，公開站沒有對應。

### 案例 2：Plausible Analytics（單頁分析儀表板，含公開分享）

- 是什麼：隱私導向的網站分析，主打單頁儀表板；可建分享連結讓無帳號者檢視。
- 網址：
  - https://plausible.io/docs/guided-tour
  - https://plausible.io/docs/compare-stats
  - https://plausible.io/docs/shared-links
  - https://plausible.io/docs/stats-api
  - https://plausible.io/docs/metrics-definitions
  - https://plausible.io/plausible.io（預期為 plausible.io 自家公開 stats；實際取回的是行銷首頁，見第五節）
- 證據等級：B（文件，沒親眼看到公開儀表板本體）

觀察到的設計做法：

1. 首屏由上往下固定三層：頂列（站名＋右上日期選擇器）→ 頂部圖（visitors、visits、pageviews、views per visit、bounce rate、visit duration）
   → 報表面板（Sources、Top Pages、Locations、Devices、Goals 等）（guided-tour，經摘要工具回傳）。
   整頁無子選單：「There are no sub-menus and no need to build custom reports.」（經摘要工具回傳）
2. 頂部圖的每個指標可點，點了切換圖形顯示該指標。頂部數字與圖是同一個控制面。
3. 時間範圍集中在右上日期選擇器，選項含 Realtime、Last 24 Hours、Month to Date，比較模式也在同一處開（經摘要工具回傳）。
4. 比較是一等功能，而且處理了「星期效應」：
   - 比較模式：previous period、year over year、custom period。
   - 對齊方式：「Match day of week」，文件說可「eliminate discrepancies due to weekend or weekday differences」；另有「Match exact date」（compare-stats，經摘要工具回傳）。
5. 篩選套用到整頁：點任一報表項目就把整個儀表板篩成該值，可疊加（guided-tour，經摘要工具回傳）。
   分享連結可預先鎖一個 segment，且「Viewers won't be able to remove that segment from the dashboard」；
   用途是「It prevents viewers from changing the base filters and seeing data you did not intend to share」（shared-links，經摘要工具回傳）。
6. 指標定義放在獨立的 metrics-definitions 文件，且直接寫出會誤導的邊界：
   - 「Visitors who only view one page are counted with a duration of 0 seconds rather than excluded.」
   - 「If a person visits from multiple devices or on multiple days, they are counted as separate visitors.」
   - Current Visitors 不受儀表板篩選影響（經摘要工具回傳）。這是「一個數字不吃全域篩選」的明文例外。
7. 「資料缺」的語意：用「(Not set)」標示無法辨識的維度值，文件註明預期只佔很小比例；沒有看到「not available」這個詞。
8. Stats API 以顯式 date_range 為必填：
   「`date_range` field is required」，預設集合為 7d、30d、month、year、all，並說明「Time buckets with no data return no values」，
   建議用 include.time_labels 補空桶（stats-api，經摘要工具回傳）。

可搬：

- 頂部圖加「點指標切換」＋單頁無子選單的簡單度，適合作為「首屏」原型。
- 「同一個時間窗套整頁」的原則；若做不到，就像 Current Visitors 那樣明文標出例外。
- 比較時對齊星期：這個 repo 每日資料有週節奏（貢獻、PR）時值得照辦。
- 指標定義獨立成一份文件並寫「容易誤讀處」，可直接做成 /dashboard 的 glossary，且可 13 語系化。
- API 對「沒有資料的桶」要補空值而不是省略：對讀 JSON 的腳本與 AI 很重要。

搬不了：

- 點擊即全頁篩選與動態日期選擇器需要執行期查詢；靜態站若要做，只能對預烘焙資料做前端篩選。
- 公開分享連結與 segment 鎖定屬帳號權限模型，不適用。

### 案例 3：Vercel Web Analytics 與 Speed Insights

- 是什麼：Vercel 的流量分析與真實使用者效能（RUM）儀表板。
- 網址：
  - https://vercel.com/docs/speed-insights/metrics
  - https://vercel.com/docs/speed-insights/using-speed-insights
  - https://vercel.com/docs/analytics/using-web-analytics
- 證據等級：B（官方文件全文讀到）

觀察到的設計做法：

1. 全頁控制在右上：時間範圍下拉＋環境下拉（Production／Preview／全部）。
   「Select the timeframe dropdown in the top-right of the page to choose a predefined timeframe. Alternatively, select the Calendar icon to specify a custom timeframe.」
   環境預設為 Production，且「Data that arrives without an environment is attributed to Production.」
2. 層次：頂部是分數（Real Experience Score，隨時間的線）→ 左欄選指標（LCP、CLS、INP、FCP、TTFB）
   → 下方 URL 視圖（Route 與 Path 兩個頁籤）→ 下方才是 Selectors、Countries。
   清單「organized by performance score and sorted by data points」，並有「View all」展開全部。
3. 分位數預設與可切換：「By default, the user experience percentile is set to P75」，其他分位（P90、P95、P99）在時間線圖上選。
   （文件對 P75 的白話解釋「fastest 75%」是原文如此，不是我改寫。）
4. 狀態語意是三段色碼與固定門檻：「0 to 49 (red): Poor」「50 to 89 (orange): Needs Improvement」「90 to 100 (green): Good」；
   各指標有目標值，例如 LCP「2.5 seconds or less」、CLS「0.1 or less」、INP「200 milliseconds or less」。
5. 同一指標的不同口徑被拆開而不是平均：Navigation Type 開關「All, Hard, or Soft」，
   原因是「Soft navigations have no TTFB data」，也就是「該口徑本來就沒有此指標」被明講。
6. 資料不足的處理是「功能分級」而不是留白：「Poor entries, country breakdowns, and element selectors are only available on Speed Insights Plus」。
   這是商業分級，不是資料不足，對本專案參考價值低。
7. 時區與時間戳：「The timestamps in the Speed Insights view are in local time (not UTC).」
8. 輸出：每個面板「Export as CSV」，「up to 250 entries from the panel」；另提供 CLI 與 API 取同一份指標。
9. 指標怎麼算放在 metrics 文件：分數如何由對照分布映射（「log-normal distribution」）、加權平均；與儀表板本體分開。

可搬：

- 「分數＝固定三段門檻」＋「門檻寫在頁面旁」：任何要上紅黃綠的指標都要附門檻值。
- 分位數思維：不只給平均。對本專案例如「文章更新距今天數」可給中位數與 P90。
- 把不同口徑拆開而非混算（All／Hard／Soft）：對應 28 天與 7 天混列的問題，至少要分開標示。
- 面板匯出 CSV 與 CLI／API 與頁面同源：與「JSON 給 AI 與腳本」同向。

搬不了：

- RUM 的資料收集與分位數需要大量真實樣本；Taiwan.md 的內容指標多為全量計數，不一定適用分位。
- 環境（Production／Preview）切換對靜態站意義不大。

### 案例 4：Grafana 官方 dashboard best practices

- 是什麼：Grafana 對如何建 dashboard 的官方建議。
- 網址：https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/
- 證據等級：A（文件全文經工具讀到）

觀察到的設計做法：

1. 兩個方法論當骨架：USE 針對資源（「Utilization - Percent time the resource is busy」），
   RED 針對服務（「RED dashboards are good for alerting and SLAs.」）。
   對應原則：「alert on symptoms rather than causes」，即首屏放症狀，原因放下層。
2. 層級：「Hierarchical dashboards with drill-downs to the next level.」並建議依資料流排序服務列（Order service rows to reflect data flow）。
3. 防 sprawl：「Avoid dashboard sprawl, meaning the uncontrolled growth of dashboards.」做法是用 template variable 與階層，並定期檢視、移除不必要的 dashboard。
4. 成熟度三級：低（沒有管理策略）、中（用變數與階層防 sprawl）、高（一致且有想法的策略）。
5. 命名與導覽：「When creating a new dashboard, make sure it has a meaningful name.」實驗用以 TEST／TMP 開頭；
   「Browsing is directed with links.」，且「Most dashboards should be linked to by alerts.」
6. 說明文件內嵌：用 Text panel 寫 dashboard 目的與使用說明，面板設定可加 description。
7. 面板數量沒有硬數字；最接近的建議是「Keep your graphs simple and focused on answering the question that you are asking.」

可搬：

- 一個面板回答一個問題；每個 dashboard（或段）頂部一行「這頁回答什麼」。
- 症狀在上、原因在下的順序：首屏放「站還活著嗎、資料新鮮嗎、有沒有壞」，細節往下。
- 下鑽用連結而非全部展開。
- 「定期檢視並移除」的紀律，對單一維護者特別有用：每段都該有存在理由。
- 每個面板加 description（指標定義就近放）。

搬不了：

- RED／USE 針對服務與資源，內容知識庫沒有請求率與錯誤率；只能類比於「排程與部署」那一段。
- Template variable 的動態切換需要執行期。

### 案例 5：狀態頁（Atlassian Statuspage、githubstatus.com、status.claude.com）

- 是什麼：對外公開的服務狀態頁，用元件狀態、90 天歷史條與事件時間線表達健康。
- 網址：
  - https://support.atlassian.com/statuspage/docs/show-service-status-with-components/
  - https://www.githubstatus.com/
  - https://status.claude.com/
- 證據等級：A（兩個實際狀態頁；頁面文字經工具回傳，圖形條本身工具看不到）

觀察到的設計做法：

1. 首屏順序：整體狀態橫幅（「All Systems Operational」）→ 元件清單（每個元件一行、一個狀態字）
   → 90 天歷史條 → 事件列表。訂閱入口（email、SMS、Slack、webhook、Atom／RSS）在頁面最上或最下，不搶狀態位置。
2. 狀態語彙固定五級：Operational、Degraded Performance、Partial Outage、Major Outage、Maintenance
   （githubstatus.com 與 status.claude.com 的色彩圖例）。Statuspage 文件列出的是 Operational、Partial outage、Degraded performance、Major outage、Under maintenance，
   **但文件沒有給各級定義**（工具原話：不定義任何一個），定義由營運者自行決定。
3. 時間窗固定且寫在標題：「Uptime over the past 90 days.」，每天一格，滑過顯示「No downtime recorded on this day.」。
   「沒事」是被明確寫出的狀態，而不是空白。
4. 兩個站在 2026-12-05 都沒有顯示 uptime 百分比（工具回報頁面文字中沒有）。這是設計選擇：用每日狀態格取代單一百分比。
   status.claude.com 另有「View historical uptime」入口。
5. 事件時間線：依日期倒序列出，沒事的日子也寫「No incidents reported.」（status.claude.com 回傳文字）；
   每個事件有標題、狀態（Resolved）、時間戳記更新。
6. 元件層級與事件綁定，但狀態變更與通知分離：「Component status changes do not trigger notifications.」（Statuspage 文件，經摘要工具回傳）；
   第三方元件跟隨其擁有者：「Third-party components are updated automatically on your page when the status changes on the owner's page.」
7. 地區拆分：githubstatus.com 另列 Australia、EU、Japan、US 四個區域站（針對 Enterprise Cloud），是以另外網址而不是同頁篩選處理。

可搬：

- 五級狀態詞彙固定，且「Maintenance」與「Outage」分開（排程暫停不是故障）。對應 14 條 cron routine：成功、延遲、失敗、排程暫停，各有固定詞與顏色。
- 「90 天每日一格」的歷史條，極適合每日排程的資料管線：一天一格，天生對齊。靜態站只需每日 JSON 多一個 status 欄位，前端用 CSS／SVG 畫條。
- 「沒事」也寫出來（No incidents reported），避免讀者分不清「沒事」與「沒資料」。
- 整體橫幅一句話＋元件清單，是現成的首屏。
- 事件時間線可直接用 git commit／PR 為來源，由人手寫標題即可。

搬不了：

- 即時探針與自動降級判斷需要外部監測；單一維護者若沒有 uptime 探測，只能做「排程是否產出新檔」這種推論式狀態（要明講是推論）。
- 訂閱通知機制（Slack、SMS）不必然需要。

### 案例 6：開源專案健康（CHAOSS、OpenSSF Scorecard、LFX Insights）

- 是什麼：CHAOSS 定義社群健康指標；Scorecard 對 repo 做安全實務評分；LFX Insights 做專案健康觀測與排行。
- 網址：
  - https://chaoss.community/kb-metrics-and-metrics-models/
  - https://chaoss.community/kb/metric-time-to-first-response/
  - https://github.com/ossf/scorecard
  - https://github.com/ossf/scorecard/blob/main/docs/checks.md
  - https://insights.linuxfoundation.org/
- 證據等級：B（CHAOSS 與 Scorecard 文件）；LFX 僅 C

觀察到的設計做法：

1. CHAOSS 一個指標回答一個問題：指標「meant to answer one single question about the health of the community」；
   多個指標組成 metrics model：「collections of metrics that are brought together to provide deeper context」（經摘要工具回傳）。
2. CHAOSS 指標定義的固定結構（以 Time to First Response 為例，經摘要工具回傳）：
   Question → Overview → 資料蒐集策略 → Filters → Visualizations → 補充（含資料倫理）。
   Question 本身是一句白話：「How long until someone responds to an activity that needs attention?」
3. CHAOSS 把「怎麼切」寫進定義：Filters 例如「Role of responder, e.g., only count maintainer responses」、
   「Automated responses, e.g., only count replies from real people by filtering bots」。
   並警告：「Make sure to exclude responses from bots or other automated systems when measuring genuine community engagement」。
4. CHAOSS 明講指標被誤用的風險：「The usage and dissemination of health metrics may lead to privacy violations」（經摘要工具回傳）。
5. Scorecard 的分數結構：每項 0 到 10，聚合是依風險加權平均；權重 Critical 10、High 7.5、Medium 5、Low 2.5（工具回傳）。
   每個 check 在 checks.md 都標 Risk 與評分規則，例如 Maintained：
   「If there is at least one commit per week during the previous 90 days, the project receives the highest score.」
   且「This check will only succeed if a GitHub project is >90 days old.」（經摘要工具回傳）
6. Scorecard 對單一分數的誤導有明文：聚合分數「tells you nothing about what individual behaviors a repository is or is not doing」（經摘要工具回傳）；
   「there are false positives and false negatives」；建議看個別 check 而非總分。
   評分方式為分級而非比例：「Scoring is leveled instead of proportional to make the check more predictable.」
7. Scorecard 的「無法判定」：CLI 以「?」顯示並排除於聚合，原因寫成如「no releases found」；文件也承認低分不一定有問題：
   小型工具可能本來就不需要持續維護（工具摘要）。
8. LFX Insights 首頁只讀到高層定位（「Evaluate the health and trustworthiness of 13,000+ open source projects」），
   具備排行榜與集合；詳細分頁與時間範圍沒讀到。

可搬：

- 每個指標一份定義卡：Question、Overview、Filters（含排除 bot 與自動提交）、已知誤讀。
  對本專案尤其重要：貢獻者與 commit 若含 bot、批次翻譯、routine 自動 commit，不排除就會灌水。
- 「不給單一總分，或給了就強制並列各分項」。若首屏要一個健康分，旁邊必須同時列分項與權重。
- 評分採分級門檻（leveled），讓讀者能預測自己離下一級多遠。
- 「無法判定」用專屬符號與原因，並排除於聚合；與 0 分區分。
- 每個指標標風險或「為何重要」一句話。

搬不了：

- Scorecard 評的是安全實務，Taiwan.md 的主題是內容品質與社群；只借結構，不借指標。
- CHAOSS 多數指標依賴 issue、PR、郵件列表的時間戳；本專案資料源不同。
- LFX 的跨專案排行與基準值需要大樣本。

### 案例 7：Observable Framework

- 是什麼：開源靜態站產生器，專做資料應用與儀表板；資料由 data loader 在建置時產出。
- 網址：
  - https://raw.githubusercontent.com/observablehq/framework/main/docs/data-loaders.md
  - https://raw.githubusercontent.com/observablehq/framework/main/docs/index.md
  - （observablehq.com/framework 本身兩次回 429，見第五節；以上為專案原始碼庫中的同名文件）
- 證據等級：B（原始碼庫文件，非官網渲染頁）

觀察到的設計做法：

1. 建置時計算：「data loaders run only during build」（經摘要工具回傳）。訪客不觸發查詢，也不需要資料倉儲存取權。
2. 靜態輸出：loader 寫出的結果存成靜態檔進建置輸出；專案描述為「data snapshots generated by data loaders」，
   輸出是純檔案，可放任何地方（工具摘要）。
3. loader 可用任何語言（SQL、Python、R），只要把結果寫到 stdout。
4. 只在被引用時才跑：「A loader runs only if a page references its output.」（經摘要工具回傳）
5. 快取規則：建置時只在輸出未被快取時才跑 loader，「Framework ignores modification times and only runs a data loader if its output is not cached」，
   所以 CI 可選擇性填快取來控制哪些 loader 重跑（經摘要工具回傳）。
6. 觀點：資料新鮮度＝建置頻率。這個模型下，儀表板的「最後更新時間」天然等於最後一次 build。

可搬：

- 與 Taiwan.md 現行做法同構（每日排程重生 JSON、靜態部署）。可借的是紀律：
  資料來源→loader→單一輸出檔的一對一關係；頁面只引用已算好的檔案，不在客戶端算。
- 「只在被引用時才跑」：沒有任何頁面用到的資料不再每天產。
- 把「最後建置時間」當一級資訊顯示，因為在這種架構下它就是新鮮度。
- 選擇性快取，可讓慢資料（GA4、Search Console）和快資料（git log）不同頻率更新，而且各自標示更新時間。

搬不了：

- Framework 的 reactive JS 與互動輸入在此專案已有自己的 Astro 元件；沒必要換框架。
- 其官網本身沒讀到（429），所以文件的呈現方式與範例儀表板沒看到。

---

## 三、跨案例歸納（10 條做法）

1. **首屏回答「現在好不好」，不是展示全部。**
   一句話整體狀態＋少量元件狀態，其餘往下。出自：案例 5（「All Systems Operational」＋元件清單）、案例 4（alert on symptoms）、案例 2（頂部圖六個指標即首屏）。

2. **每一塊自己標明時間窗，且不同窗不混在同一排。**
   GitHub 各子頁有各自固定窗（Pulse 7 天、Traffic 14 天、Code frequency 每週）；Vercel 以全頁下拉統一窗；
   狀態頁把「past 90 days」寫在標題。可行的靜態折衷是預烘焙 7／28／90 三份，並在每塊標題寫窗。
   出自：案例 1、3、5、2。

3. **比較要有對齊規則，並寫出來。**
   Plausible 有 previous period、year over year、match day of week；沒有基準的數字只是快照。
   對每日資料有週節奏的專案，對齊星期是必要的。出自：案例 2。

4. **狀態詞彙固定、數量少、色與字並用，並把「沒事」與「沒資料」分開。**
   五級（Operational 至 Maintenance）、Vercel 三段（Poor／Needs Improvement／Good）、Scorecard 的「?」與原因。
   「No downtime recorded on this day.」「No incidents reported.」都是把正常寫成明文。出自：案例 5、3、6。

5. **每日一格的歷史條，比單一百分比更誠實。**
   兩個狀態頁都在 2026-12-05 不顯示 uptime 百分比，只給 90 天每日格。對每日排程資料天然對齊。出自：案例 5；對應的短視窗規則也出現在案例 6（Maintained：週一次 commit、90 天）。

6. **指標定義獨立成卡，並寫「容易誤讀處」與排除規則。**
   Plausible 的 metrics-definitions、CHAOSS 的 Question／Filters、GitHub 的 Contributors 排除 merge commit、Scorecard 的 risk 與評分準則。
   定義就近（面板 description）加獨立詞彙頁。出自：案例 2、6、1、4。

7. **不靠單一分數；有分數就並列分項，並寫分數隨規則改變。**
   Scorecard 明文反對只看總分；Vercel 的 RES 是加權平均但分項並列於同頁；CHAOSS 以 metrics model 組多個指標。出自：案例 6、3。

8. **下鑽用連結與固定的層級，每張圖附資料出口。**
   Grafana 層級＋「Browsing is directed with links」；GitHub 側欄分頁＋「View as table／Download CSV」；Vercel 面板 CSV 與 CLI。
   對 AI 與腳本：資料出口與頁面同源。出自：案例 4、1、3。

9. **新鮮度是一級資訊，標在區塊上。**
   GitHub 文件逐項說明 hourly／daily／約 24 小時；Vercel 說明時區（local time，非 UTC）；
   Observable 模型下新鮮度即 build 時間。出自：案例 1、3、7。

10. **定期修剪。** Grafana 要求定期檢視與移除不必要的 dashboard；Pulse 只列前 15 名 committer，Contributors 只列前 100：
    預設就設上限，避免清單無限長。出自：案例 4、1。

---

## 四、常見失敗或反例

以下為從案例文件讀到的明文警告或可推得的反模式（推論處標明）：

1. **dashboard sprawl**：Grafana 把它列為要「Avoid」的狀況；把成熟度分成三級，最低一級是「no coherent dashboard management strategy」。
   對照：16 段單頁、1,205 列表格，是同一種風險的單頁版（推論）。
2. **總分遮蔽行為**：Scorecard 明說聚合分數不告訴你各個行為做了沒有，且有 false positives 與 false negatives。
3. **混窗**：Plausible 的 API 要求每次查詢必須有 date_range，說明這個工具把「時間窗是什麼」視為一定要明示的參數；
   Vercel 的 Navigation Type 要求分開 Hard 與 Soft。對照本專案同列混 28 天與 7 天（推論：這等於省略了必填參數）。
4. **bot 與自動提交灌水**：CHAOSS 在定義裡就要求排除 bot；GitHub Contributors 也排除 merge commit 與空 commit。
5. **把「沒事」留白**：讀者無法分辨正常與資料缺失；狀態頁特地寫「No downtime recorded on this day.」。
6. **全域篩選的隱藏例外**：Plausible 的 Current Visitors 不受篩選影響，必須在文件寫明，否則讀者會以為整頁一起變。
7. **以商業分級冒充資料不足**：Vercel 的 Poor entries 等只在 Plus 才有，頁面看起來像「沒有 Poor」。
   本專案若隱藏未計算的段落，要明示是「未計算」而不是「0」（推論）。
8. **指標失去適用範圍**：GitHub 對 10,000 commits 以上的 repo 不提供某些圖；若沒有明講，空白會被當成「沒有活動」。
9. **指標被當成績效**：CHAOSS 的資料倫理警示；Scorecard 說低分不一定是問題。把貢獻者排行當競賽，會有誘導風險（推論，延伸自 CHAOSS 警告）。

---

## 五、未驗證／開不成

1. **Plausible 公開儀表板本體**：`https://plausible.io/plausible.io` 取回的是行銷首頁而非儀表板（頁面 JS 渲染或網址不是公開 stats 路徑）。
   因此首屏的實際視覺、各面板順序、比較的實際外觀，皆未親眼看到，只靠 guided-tour 與 compare-stats 文件。
2. **GitHub Pulse 實頁**：`github.com/withastro/astro/pulse` 只取得導覽與側欄，頁面本文為「You can't perform that action at this time」，
   沒有任何 Pulse 數字或 Period 選項清單。文件也只說有 Period 下拉，沒列選項。
3. **GitHub Insights 其他頁的官方文件**：`viewing-commit-activity-and-code-frequency` 等猜測網址 404；
   Code frequency 的文字僅來自 analyzing-changes-to-a-repositorys-content 與搜尋摘要。Traffic 以外頁面未實測。
4. **Atlassian Statuspage 的元件狀態定義**：`what-are-the-different-component-statuses` 404；
   `show-service-status-with-components` 只列名稱、不定義。「各級定義由營運者自定」是工具對該頁的回報，未見他處佐證。
5. **status.claude.com 與 githubstatus.com 的 90 天條形圖本體**：工具只回傳文字，圖形條與 hover 內容為文字圖例回報；
   「兩站皆未顯示 uptime 百分比」是依工具回傳的頁面文字，圖形元素內若有百分比可能漏掉。
6. **LFX Insights 細節**：只讀到首頁高層描述；專案頁的分頁、時間範圍、基準比較**未驗證**。
7. **CHAOSS**：`metrics.chaoss.community` 取回 TLS 錯誤；只讀到 `chaoss.community/kb-metrics-and-metrics-models/` 與一個指標頁。
   工作群（working groups）定義、metrics 清單的分類結構**未驗證**。
8. **Observable Framework 官網**：`observablehq.com/framework/data-loaders` 與首頁皆回 HTTP 429；
   改讀其 GitHub 原始碼庫 `docs/*.md`，**不是官網渲染頁**，因此官網的實際儀表板範例與版面未見。
9. **Plausible 其他文件**：`/docs/filters`、`/docs/comparisons`、`/docs/top-stats`、`/docs/visitors-graph`、`/docs/filter-dashboard` 皆 404；
   一般篩選行為只靠 guided-tour 與搜尋結果摘要。
10. **Grafana RED／USE 完整解說**：只讀 best practices 文件；RED 三指標（Rate、Errors、Duration）的細節沒有在此頁被工具回傳，未寫入本報告。
11. **Vercel 的「P75」解釋**：文件原文把 P75 解釋為「fastest 75% of your users」；本報告只轉述，未驗證其統計正確性。
12. **所有引句**皆經 WebFetch 的摘要模型回傳；標「經摘要工具回傳」者可能與頁面逐字略有差異，引用前需回頁面核對。
13. 本報告**沒有**親開 Taiwan.md /dashboard 做逐段對照；對照句皆標「推論」，來源為任務背景描述。

---

## 六、實際開過的網址清單（2026-12-05）

成功取回內容：

- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-a-summary-of-repository-activity
- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository
- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-a-projects-contributors
- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/analyzing-changes-to-a-repositorys-content
- https://github.com/withastro/astro/pulse（僅殼）
- https://plausible.io/plausible.io（取回行銷首頁）
- https://plausible.io/docs/stats-api
- https://plausible.io/docs/shared-links
- https://plausible.io/docs/metrics-definitions
- https://plausible.io/docs/compare-stats
- https://plausible.io/docs/guided-tour
- https://vercel.com/docs/speed-insights/metrics
- https://vercel.com/docs/speed-insights/using-speed-insights
- https://vercel.com/docs/analytics/using-web-analytics
- https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/
- https://support.atlassian.com/statuspage/docs/show-service-status-with-components/
- https://www.githubstatus.com/
- https://status.claude.com/
- https://chaoss.community/kb-metrics-and-metrics-models/
- https://chaoss.community/kb/metric-time-to-first-response/
- https://github.com/ossf/scorecard
- https://github.com/ossf/scorecard/blob/main/docs/checks.md
- https://insights.linuxfoundation.org/
- https://raw.githubusercontent.com/observablehq/framework/main/docs/data-loaders.md
- https://raw.githubusercontent.com/observablehq/framework/main/docs/index.md

失敗（404／429／TLS）：

- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-commit-activity-and-code-frequency（404）
- https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-commit-activity-and-code-frequency-for-a-repository（404）
- https://plausible.io/docs/filters、/docs/comparisons、/docs/top-stats、/docs/visitors-graph、/docs/filter-dashboard（404）
- https://support.atlassian.com/statuspage/docs/what-are-the-different-component-statuses/（404）
- https://support.atlassian.com/statuspage/docs/how-is-uptime-calculated/（404）
- https://metrics.chaoss.community/（TLS 錯誤）
- https://observablehq.com/framework/data-loaders、https://observablehq.com/framework/（429）

搜尋（僅作找路，結論不依賴）：

- WebSearch：Plausible compare、GitHub code frequency docs、Plausible filters／segments
