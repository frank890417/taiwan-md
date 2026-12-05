# ext-06：大量報告與決策文件的「報告庫」介面——外部案例研究

> 擷取日期：2026-12-05。研究員：外部研究（Claude subagent）。
> 方法說明：頁面以 WebFetch 讀取，工具回傳的是「經小模型摘要的頁面內容」，不是原始 HTML。因此本報告的引句，只取自工具回傳中以引號標出的原文片段；工具只給意譯、沒給原文的地方，我寫成「意譯」且不加引號。凡是沒在頁面上看到的，一律放第五節。
> 範圍限制：只研究、不提方案、不決定要不要公開上站。

---

## 一、題目範圍

**問題**：一個靜態站、單一維護者，手上有上千篇 markdown 報告（Taiwan.md 的 `reports/`：頂層 344 篇、含子資料夾 1,607 篇；頂層約 56% 有 frontmatter、約 52% 有 `status`，詞彙不一）。要做成「可搜尋、可篩選、看得出狀態」的報告庫介面。

**拆成五個子問題**：

1. 狀態詞彙：決策類文件怎麼定義「草稿／採用／完成／被取代／放棄」，以及「被取代」怎麼標。（案例 1）
2. Facet：公部門研究與統計搜尋頁用哪些維度篩選、排序、露出什麼欄位。（案例 2）
3. 知識庫產品：同類「報告型內容」的索引頁怎麼排。（案例 3）
4. 無後端怎麼做 facet：Pagefind、Starlight、Docusaurus。（案例 4）
5. 列表一筆露出哪些欄位。（案例 5，由案例 1–4 的實證彙整）

**本專案現況對案例判讀的影響**：

- 沒有後端、Astro 靜態輸出、部署 Cloudflare，所以 facet 必須在建置期或瀏覽器端完成。
- 單一維護者，所以任何需要「每篇手填多欄位」的方案，成本會落在維護者身上；能由腳本推導的欄位（日期、路徑、類型）比手填欄位可靠。
- frontmatter 不齊，所以「缺欄位時的預設行為」比「欄位設計得多漂亮」更重要。
- 公開與否未決，所以第二節每個案例都附「公開／遮蔽」觀察，僅記錄，不下結論。

---

## 二、逐案例

### 案例 1：決策文件的狀態分類

#### 1-A　Python PEP（PEP 1 與 PEP 0 索引）

- **是什麼**：Python 語言與生態的提案文件系統；PEP 1 定義流程與狀態，PEP 0 是總索引。
- **網址**：
  - https://peps.python.org/pep-0001/
  - https://peps.python.org/ （索引）
  - https://peps.python.org/pep-0000/ （含 PEP Types Key／PEP Status Key）
- **狀態詞彙與定義**（PEP 0 的 Status Key，工具回傳之原文）：
  - Accepted：「Normative proposal accepted for implementation」
  - Active：「Currently valid informational guidance, or an in-use process」
  - Deferred：「Inactive draft that may be taken up again at a later time」
  - Draft（無代碼字母）：「Proposal under active discussion and revision」
  - Final：「Accepted and implementation complete, or no longer active」
  - Provisional：「Provisionally accepted but additional feedback needed」
  - Rejected：「Formally declined and will not be accepted」
  - Superseded：「Replaced by another succeeding PEP」
  - Withdrawn：「Removed from consideration by sponsor or authors」
- **類型（Type）與狀態分開**：Informational／Process／Standards Track 三種（PEP 0 Types Key），是另一條軸。意譯：同一個狀態詞可以用在不同類型上，例如 Active 只給「不打算完成」的 Informational／Process（PEP 1 本身即 Active）。
- **「已被取代」怎麼標**：PEP 1 說明標頭欄位 `Superseded-By`：工具回傳「Superseded-By: <pep number>」，新文件需有 `Replaces` 標頭指回舊的（意譯：雙向連結）。索引頁把「Rejected, Superseded, and Withdrawn PEPs」放進同一個終態分區（意譯，來自索引頁分區標題）。
- **列表露出欄位**：索引表格欄位為「狀態／類型的短代碼欄、PEP 編號、Title、Authors、以及部分表格末欄的 Python 版本」（意譯；末欄表頭未讀到）。
- **排序／分組**：「Index by Category」依狀態分區（Open、Accepted、Finished、Deferred、Rejected/Superseded/Withdrawn 等），另有 Numerical Index（依編號）與依主題（Governance、Packaging、Release、Typing）的索引。另提供「A JSON file with metadata for all published PEPs」（意譯，索引頁）。
- **證據**：
  - 狀態定義：https://peps.python.org/pep-0000/#pep-status-key ——「Replaced by another succeeding PEP」
  - Superseded-By：https://peps.python.org/pep-0001/ ——「PEPs can also be superseded by a different PEP, rendering the original obsolete.」（此句 14 字內以外為完整句，已在 25 字內）
  - 索引頁無搜尋框：https://peps.python.org/ ——工具回報「No search box or filter controls appear」之意譯：靜態分區頁、無篩選控制。
  - 擷取日期 2026-12-05。
- **對本專案的落地**：
  - 可學：狀態與類型是兩條獨立軸；每個狀態一句話定義；終態（Rejected/Superseded/Withdrawn）合併成一個「歷史」區；終態之間靠 `Superseded-By`/`Replaces` 雙向連結。
  - 成本：索引是由腳本從標頭產生（PEP 0 本身是產物，這點是意譯推論，頁面沒明說產生方式——見第五節）。對 Taiwan.md 來說對應的是現有 `reports/INDEX.md` 的產生腳本。
  - 限制：PEP 是「提案」專用，沒有「週報」「審稿紀錄」這類非決策文件；PEP 的 9 個狀態對 1,607 篇混雜文件太重。
  - 公開／遮蔽：PEP 全部公開，沒有遮蔽機制；不適用參考。

#### 1-B　Rust RFCs

- **是什麼**：Rust 語言的 RFC 流程，以 GitHub PR 為狀態機。
- **網址**：https://github.com/rust-lang/rfcs/blob/master/README.md ；模板 https://github.com/rust-lang/rfcs/blob/master/0000-template.md
- **做法（意譯為主）**：
  - 狀態不寫在檔案裡，而由「PR 是否合併」「是否關閉」「標籤」決定。合併＝RFC 檔進 repo；關閉可帶 `postponed` 標籤。
  - 「Active」：README 說 RFC 變成 active 後作者可實作，但「does mean that in principle all the major stakeholders have agreed to the feature」（工具回傳原文，句子偏長，此處僅引前半 ≤25 字：「in principle all the major stakeholders have agreed」）。
  - FCP（Final comment period）：十個日曆天，處置為 merge／close／postpone 三種（意譯）。
  - Postponed：意譯——團隊暫時不想評估或實作；若「會不會考慮」答案是否定，應直接 close。
  - 模板標頭欄位：Feature Name、Start Date、RFC PR、Rust Issue（原文欄位名，見模板頁）；章節含 Summary、Motivation、Rationale and alternatives、Prior art、Unresolved questions、Future possibilities。
  - 清單：README 頁首連到外部「Active RFC List」（rfcbot.rs）；該清單如何建立、顯示什麼，頁面沒說（第五節）。
- **「已被取代」怎麼標**：本次讀到的 README 與模板沒有 supersede 欄位。**沒查證到**，列第五節。
- **證據**：https://github.com/rust-lang/rfcs/blob/master/README.md ——「postponed」標籤與 FCP 十天（意譯）；模板頁欄位名見上。擷取 2026-12-05。
- **對本專案**：
  - 可學：模板的「Unresolved questions」「Prior art」是讓一篇報告的「還沒決定什麼」變成固定欄位；`RFC PR`/`Rust Issue` 把文件連到後續行動——對應「相關決策／相關 PR」欄位。
  - 限制：狀態靠 GitHub 平台機制，離開 GitHub 就沒有；Taiwan.md 報告不走 PR 審議，所以不能照搬「狀態＝PR 狀態」。
  - 公開／遮蔽：全公開。

#### 1-C　IETF Datatracker 與 RFC Editor

- **是什麼**：IETF 文件（Internet-Draft 與 RFC）的追蹤與搜尋系統。
- **網址**：https://datatracker.ietf.org/doc/search/ ；https://datatracker.ietf.org/doc/rfc9000/ ；https://www.rfc-editor.org/info/rfc2616
- **Facet（搜尋頁，工具回傳）**：
  - Document Type：RFC、Internet-Draft (active)、Internet-Draft (expired, replaced or withdrawn)，以及 Agenda、Charter、Minutes、Slides、Statement 等其他類型（意譯列舉）。
  - Author or Affiliation Name（自由文字）、WG、Area（7 個選項）、AD（Area Director）。
  - IESG State（如「IESG Evaluation」「RFC Published」）加 substate；IRTF State；Stream（Editorial、IAB、IETF、IRTF、ISE、Legacy）。
  - 該頁沒有日期過濾（工具回報：Date: No date filter appears）。
- **狀態詞彙**：RFC 頁以「RFC - Proposed Standard (May 2021)」標示（RFC 9000 頁，工具回傳原文）；RFC Editor 頁把 RFC 2616 標為「Draft Standard」。意譯：IETF 有「文件類型 × 標準等級 × 流程狀態」三層，彼此獨立。
- **「已被取代」怎麼標**：RFC Editor 的 RFC 2616 頁以橫幅顯示：「This RFC is now obsolete, see」後接 7230–7235 的連結；另有橫幅「This RFC was updated, see」後接更新它的 RFC（工具回傳原文）。意譯：obsoleted（整份被取代）與 updated（局部修改）是兩種不同關係，分開標。
- **一筆露出的欄位**：RFC 9000 頁有 Status／Email expansions／History 三個分頁（工具回傳）；「Was draft-ietf-quic-transport」顯示前身文件（原文片段）。
- **證據**：
  - https://www.rfc-editor.org/info/rfc2616 ——「This RFC is now obsolete, see」
  - https://datatracker.ietf.org/doc/rfc9000/ ——「RFC - Proposed Standard (May 2021)」
  - https://datatracker.ietf.org/doc/search/ ——「any state」（下拉預設值）。擷取 2026-12-05。
- **對本專案**：
  - 可學：「取代」與「局部更新」分兩種關係；被取代的頁面頂端加橫幅，連到新文件，而不是只改一個狀態標籤。
  - 限制：Datatracker 是有資料庫的後端系統；facet 數量多（約 9 個）對 1,607 篇內部報告過重。
  - 公開／遮蔽：Datatracker 有「Document Type」包含 Bluesheets、Chat log 等會議附件，且都公開；沒看到遮蔽機制。

#### 1-D　ADR 與 log4brains

- **是什麼**：ADR（Architecture Decision Record）是一份文件記一個架構決策；log4brains 把 ADR 以 markdown 管理並產生靜態站。
- **網址**：
  - https://adr.github.io/ （ADR 總覽）
  - https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions （Nygard 原文）
  - https://adr.github.io/madr/ （MADR 模板）
  - https://github.com/thomvaill/log4brains
  - https://thomvaill.github.io/log4brains/adr/ （log4brains 自己的 demo 站）
- **狀態詞彙與定義**：
  - Nygard 原文（工具回傳）：Proposed＝利害關係人「haven't agreed with」；Accepted＝同意後標記；Deprecated／Superseded＝後來的 ADR 改變或推翻。
  - MADR 模板 frontmatter（工具回傳）：`status`（proposed、rejected、accepted、deprecated，後接「superseded by ADR-0123」形式）、`date`（最後更新、YYYY-MM-DD）、`decision-makers`、`consulted`、`informed`；模板註明「These are optional elements」。
- **「已被取代」怎麼標**：
  - Nygard：「keep the old one around, but mark it as superseded」並附新決策的參照（工具回傳原文片段）。
  - log4brains demo 站：左側選單 "Decision log" 列出 ADR，每項有標題連結加大寫狀態標籤「ACCEPTED」「SUPERSEDED」，依月份分組、新的在上（工具回傳）。
- **facet／搜尋**：log4brains README 列出「Searchable」「Timeline menu」（工具回傳），未提過濾器。demo 站有 search bar。意譯：只有搜尋＋時間軸＋狀態標籤，**沒有狀態篩選**。
- **證據**：
  - https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions ——「mark it as superseded」
  - https://adr.github.io/madr/ ——「These are optional elements」
  - https://thomvaill.github.io/log4brains/adr/ ——「SUPERSEDED」（狀態標籤）
  - https://github.com/thomvaill/log4brains ——「Searchable」
  - 擷取 2026-12-05。
- **對本專案**：
  - 可學：MADR 的欄位全部可選，所以缺欄位的舊文件仍是合法文件；一個 ADR 的狀態只有一行，被取代只改狀態＋加指標。
  - 成本：log4brains 是獨立 Node 工具，預期結構是 `docs/adr/` 的 ADR；1,607 篇混雜報告無法直接餵。比較合理的是「借它的資訊架構」，不是「用它的工具」（這是判斷，非引句）。
  - 限制：只按月份排、沒有 facet，不足以應付「9 種類型」。
  - 公開／遮蔽：log4brains 假設團隊內網或 Pages 全公開；README 沒談遮蔽（未見）。

---

### 案例 2：GOV.UK 研究與統計搜尋頁

- **是什麼**：英國政府網站的「Research and statistics」finder，約 10 萬筆。
- **網址**：https://www.gov.uk/search/research-and-statistics ；https://www.gov.uk/government/statistics/announcements ；發佈指南 https://guidance.publishing.service.gov.uk/publish-update-retire-content/choose-content-type/
- **Facet 種類（工具回傳）**：
  - 文件類型：「All research and statistics」「Statistics (published)」「Statistics (upcoming)」「Statistics (cancelled)」「Research」。
  - Topic 與 Subtopic（約 20 個頂層主題，意譯）。
  - Organisation（長清單）、World location。
  - Updated after／Updated before（日期區間，格式範例 21/11/2014）。
  - 「Clear all filters」。
- **排序**：「Sort by Most viewed Relevance Updated (newest) Updated (oldest)」（工具回傳）；預設為 Updated (newest)。預告頁（announcements）的排序則是 Release date（latest／soonest）。
- **一筆露出欄位**：標題連結、短描述、Document type（如 Research、Official Statistics、Accredited official statistics）、Part of a collection（部分筆數）、Organisation（可多個，「and 1 others」）、Updated 日期（工具回傳意譯＋片段）。
- **狀態處理**：
  - 狀態就是文件類型 facet 的一部分：published／upcoming／cancelled（把「流程狀態」放進「類型」軸）。
  - 預告頁每筆有 State 欄位，值為「State: confirmed」或「State: provisional」（工具回傳原文）。
  - **列表結果不顯示 cancelled／upcoming 標籤**，只能靠過濾器分辨（工具回傳意譯）。
  - 「withdrawn」一詞沒出現在 finder 頁（工具回報）；發佈指南只提到內容類型錯誤可能被放進「history mode」，並未在該頁說明退役流程（工具回傳）——退役機制**沒查證到**，見第五節。
- **證據**：
  - https://www.gov.uk/search/research-and-statistics ——「Sort by Most viewed Relevance Updated (newest) Updated (oldest)」
  - https://www.gov.uk/government/statistics/announcements ——「State: provisional」
  - https://guidance.publishing.service.gov.uk/publish-update-retire-content/choose-content-type/ ——「Do not base your decision on how a content type looks.」（工具回傳原文）
  - 擷取 2026-12-05。
- **對本專案**：
  - 可學：「預設排序＝最近更新」「一筆 = 標題 + 一句描述 + 類型 + 機構 + 更新日」是成熟的最小列表欄位；把「尚未發布」也納入同一個庫，用 State 表示確定程度。
  - 成本：GOV.UK 靠 Rummager 這類後端搜尋服務（此點頁面未證實，勿採信為事實）；靜態站用 Pagefind 能做出相近的 facet 效果（見案例 4）。
  - 限制：他們的 metadata 是發佈系統強制填寫；本專案 frontmatter 不齊，facet 值會大量落入「未分類」。
  - 公開／遮蔽：官方統計本來就公開；「upcoming／cancelled」是**預告公開行為**，不是遮蔽內部文件。對本專案的啟示只有一個：把「尚未公開」當作可見狀態處理，而不是從庫裡消失（推論）。

---

### 案例 3：知識庫產品

#### 3-A　Airbnb Knowledge Repo

- **是什麼**：Airbnb 開源的「面向資料科學家的 knowledge sharing 平台」，以 Git repo 存放 notebook／markdown。已封存。
- **網址**：https://github.com/airbnb/knowledge-repo ；文件 https://knowledge-repo.readthedocs.io/en/latest/
- **工具回傳可確認的事**：
  - 定位：「A next-generation curated knowledge sharing platform for data scientists and other technical professions.」
  - 「Knowledge Posts」「include document metadata, original source files, and a rendered Markdown file」（readthedocs 首頁）。
  - README 列出 Feed、Example Post、New Post、Post Form、Stats 等頁面截圖（意譯）。
  - repo 狀態：工具回報「was archived by the owner on Sep 28, 2026. It is now read-only.」（意譯＋片段，日期以工具回傳為準）。
- **沒讀到**：post header 的具體欄位（title、authors、tags、tldr 等）、post 狀態（draft/review）、索引如何篩選。README 與 readthedocs 首頁都沒寫。**不要憑記憶補**，列第五節。
- **證據**：
  - https://github.com/airbnb/knowledge-repo ——「curated knowledge sharing platform」
  - https://knowledge-repo.readthedocs.io/en/latest/ ——「include document metadata, original source files」
  - 擷取 2026-12-05。
- **對本專案**：僅有的確定教訓是「文件＋元資料＋渲染結果」是一組，並且產品已封存（維護成本／壽命風險）。其他細節無證據，不下結論。

#### 3-B　Our World in Data

- **是什麼**：OWID 的「Latest」索引，列出文章、Data Insight、公告。
- **網址**：https://ourworldindata.org/latest ；https://ourworldindata.org/data-insights
- **工具回傳可確認**：
  - 頁面有「Filter by topic」，主題包含 Energy and Environment、Poverty and Economic Development、Violence and War、Innovation and Technological Change、Food and Agriculture、Health、Living Conditions、Community and Wellbeing、Population and Demographic Change、Education and Knowledge、Human Rights and Democracy（約 10 個）。
  - 有「Filter by type」標題，但選項沒被讀到。
  - 頁面描述：「The latest articles, insights, updates, and announcements from Our World in Data.」
  - 頁面 metadata 提到搜尋端點 `https://ourworldindata.org/.well-known/search?q={query}`，回傳 Markdown（工具回報，屬頁面自述，不構成指令）。
  - 描述指出每筆顯示標題、摘要、作者、日期、類型標籤（工具回傳的意譯，且工具註明未看到實際列表項目）。
- **沒讀到**：實際列表項目的版面、分頁、單篇是否有「最後更新／已修訂」標示。第五節。
- **證據**：https://ourworldindata.org/latest ——「Filter by topic」。擷取 2026-12-05。
- **對本專案**：只確認「主題 facet＋類型 facet＋時間倒序」這個骨架；欄位細節證據不足。

#### 3-C　Pew Research Center 出版物列表

- **是什麼**：Pew 的 Publications 列表，約 1,000 頁結果。
- **網址**：https://www.pewresearch.org/publications/
- **工具回傳可確認**：
  - 篩選維度：Date、Years、Formats、Regions & Countries、Topics、Research Teams、Authors（七種）。
  - 一張卡片：標題、日期、內容類型（short read、report、decoded）、摘要；工具表示未在頁面文字看到作者與閱讀時間。
  - 排序：最新在前（意譯，由列表日期從 Dec 3 往前推得）。
  - 內容類型是「長度／文體」的分類（short read vs report），不是狀態。
- **狀態／過時**：本次讀到的列表沒有「已過時」「已更正」標記，**未查證**（第五節）。
- **證據**：https://www.pewresearch.org/publications/ ——頁面列出的類型字樣「Short read」「Report」「Decoded」。擷取 2026-12-05。
- **對本專案**：
  - 可學：「一句摘要」是卡片的主要資訊，比狀態更能讓人決定要不要點開；「類型」用文體（短篇／完整報告）而不是流程。
  - 成本：Pew 的 facet 是編輯團隊維護的受控詞彙；本專案若要「團隊（Research Teams）」這類 facet，無對應來源。
  - 公開／遮蔽：全是已發布成品；內部研究原檔不在其中。

---

### 案例 4：靜態站搜尋與篩選

#### 4-A　Pagefind

- **是什麼**：靜態搜尋函式庫，建置後在站內產生索引；瀏覽器端查詢，不需後端。
- **網址**：
  - https://pagefind.app/
  - https://pagefind.app/docs/filtering/
  - https://pagefind.app/docs/js-api-filtering/
  - https://pagefind.app/docs/sorts/
  - https://pagefind.app/docs/js-api-sorting/
  - https://pagefind.app/docs/metadata/
  - https://pagefind.app/docs/ui-usage/
- **具體做法（工具回傳）**：
  - **Filter**：用屬性 `data-pagefind-filter` 把元素文字或屬性值登記成 filter；一個 key 可有多值（例如 `author: ["Pagefind", "Liam Bigelow"]`）；用逗號可一次宣告多個；也可寫 `filter_name:value` 內嵌固定值（必須在清單最後）。官方範例見 docs/filtering：`data-pagefind-filter="heading, tag[data-section], tag[data-category], author:Freeform text, captured to the end"`。
  - **Filter 計數**：JS API 要先呼叫 `pagefind.filters()`（「Filters are not initialized by default」）；搜尋結果含 `filters`（加上某條件後的計數）、`totalFilters`、`unfilteredResultCount`。
  - **組合邏輯**：預設多個 filter 為 AND；`all`、`any`、`none`、`not` 可改。搜尋詞可為 `null`，只過濾不搜尋。
  - **Sort**：用 `data-pagefind-sort` 登記；工具回傳：「If all values tagged by a given sort key can be parsed as numbers (integers or floats) then Pagefind will sort them numerically.」否則按字母序；日期以 `YYYY-MM-DD` 字串排序即可；沒有該 key 的頁面在套用該排序時被排除（意譯）。呼叫：`sort: { date: "asc" }`。
  - **Metadata**：`data-pagefind-meta` 把值附在每筆結果；工具回傳：「Metadata fields are searchable by default」；title 預設 5 倍加權，可用 `metaWeights` 調；同一 key 一頁只能一個值。
  - **預設 UI**：支援「basic filtering, sub results, and metadata」；官網註明 1.5.0 起以 Component UI 取代 Default UI。
  - **體積**：官網宣稱 10,000 頁網站全文搜尋「a total network payload under 300kB」，多數站「closer to 100kB」（意譯數字，原文已列出數字）。多語系：「Zero-config support for multilingual websites」；CJK 沒在該頁提到。
- **「已過時」怎麼標**：Pagefind 本身沒有狀態概念，狀態是你登記成 filter 的一個 key；排除舊文件用 `data-pagefind-ignore` 或不輸出。
- **證據**：
  - https://pagefind.app/docs/js-api-filtering/ ——「Filters are not initialized by default」
  - https://pagefind.app/docs/sorts/ ——見上方 sort 引句
  - https://pagefind.app/docs/metadata/ ——「Metadata fields are searchable by default」（意譯為主，引句僅供對照）
  - 擷取 2026-12-05。
- **對本專案**：
  - 可學：facet＝「建置期把 frontmatter 的值寫進 HTML 屬性」；缺欄位就是「該 key 沒有值」，facet 計數裡自然落入「無」，不會報錯。
  - 成本：每篇報告需要有 HTML 頁面（無論公開或內部）；filter／sort 值要在頁面裡出現；`data-pagefind-sort` 的 key 缺失會被排除，所以排序用的日期必須全部補齊（可由 `git log` 推導，專案已有類似工具，見 CLAUDE.md memory 的 wall-clock 條目）。
  - 限制：本次未讀到 CJK 分詞的官方說法（第五節）；專案已有 13 語言站，若內部報告庫與公開站共用同一個 Pagefind 索引，需要用 `pagefind` 的多索引或獨立索引避免混入（這是判斷，不是引句）。
  - 公開／遮蔽：Pagefind 只索引建置輸出的 HTML；**不輸出的頁面就不會進索引**。這是最硬的遮蔽手段；`data-pagefind-ignore` 只是搜尋層忽略，頁面本身仍公開（推論，頁面對此無專門說明）。

#### 4-B　Astro Starlight

- **是什麼**：Astro 官方文件主題；與本專案同一技術棧（Astro）。
- **網址**：
  - https://starlight.astro.build/reference/frontmatter/
  - https://starlight.astro.build/guides/site-search/
  - https://starlight.astro.build/guides/sidebar/
- **做法（工具回傳）**：
  - 搜尋：預設 Pagefind，「No configuration is required to enable search.」；`pagefind: false` 讓單頁不進索引；`data-pagefind-ignore` 排除頁面某區塊。搜尋在 build 後的輸出上運作。
  - frontmatter 欄位：`title`（必填）、`description`、`draft`（預設 false，「keep the page out of production builds」，意譯）、`lastUpdated`（可覆寫 Git 歷史日期）、`pagefind`、`sidebar.label`、`sidebar.order`、`sidebar.hidden`、`sidebar.badge`、`banner`（頁頂公告橫幅）。
  - Sidebar：`autogenerate: { directory: ... }` 自動從資料夾建側欄，預設依檔案 `id` 字母排序；群組可 `collapsed`。
  - Badge：`badge: { text: 'Stub', variant: 'caution' }`；內建 variant 為 note、tip、danger、caution、success；官方用途舉例「Outdated」「Stub」（工具回傳意譯）；多語站 `text` 可依 locale 提供。
  - Filtering／weighting：該搜尋頁**沒有**談 Pagefind filter 的設定（工具回報）。
- **「已過時」怎麼標**：用 `sidebar.badge`（側欄小標籤）加 `banner`（頁頂橫幅）；沒有內建 supersede 欄位。
- **證據**：
  - https://starlight.astro.build/reference/frontmatter/ ——「pagefind」欄位預設 true、`draft` 預設 false
  - https://starlight.astro.build/guides/sidebar/ ——`badge: { text: 'Stub', variant: 'caution' }`
  - https://starlight.astro.build/guides/site-search/ ——「No configuration is required to enable search.」
  - 擷取 2026-12-05。
- **對本專案**：
  - 可學：Starlight 用 frontmatter 的 `draft`／`pagefind`／`sidebar.hidden` 三個布林，達成「進不進建置／進不進搜尋／進不進導覽」三層可見度——這對「公開與遮蔽未決」是現成的語意拆法。
  - 成本：側欄 autogenerate 對 1,607 篇會是一棵巨樹，實用度低；Starlight 的重點是「結構導覽」，不是「facet 列表」。
  - 限制：沒有 facet UI；要做 facet 還是得回頭用 Pagefind filter 自建。

#### 4-C　Docusaurus

- **是什麼**：React 文件框架。
- **網址**：https://docusaurus.io/docs/create-doc ；#doc-tags 段落
- **做法（工具回傳）**：
  - tags 是 frontmatter 欄位，「introduce another dimension of categorization」（與側欄互補的第二維度）。
  - 可內嵌宣告或引用 `docs/tags.yml`（每個 tag 可設 `label`、`permalink`、`description`）。
  - 「Front matter is optional—Docusaurus will be able to infer all necessary metadata without the front matter.」
  - draft／unlisted／last_update 在該頁**未被說明**（工具回報）；工具指向 API 文件。
- **「已過時」怎麼標**：本次沒有讀到相關欄位，**未查證**。
- **證據**：https://docusaurus.io/docs/create-doc ——「Front matter is optional」。擷取 2026-12-05。
- **對本專案**：
  - 可學：「frontmatter 可選、系統自行推導」是同樣面對 frontmatter 不齊的專案最直接的先例；`tags.yml`＝受控詞彙表，防止 tag 拼法分裂。
  - 限制：tags 是單維度標籤頁，不是多 facet 組合篩選。

---

### 案例 5：卡片與列表的資訊密度（跨案例彙整，僅用已讀到的事實）

| 來源             | 列表一筆露出的欄位（證據見上）                           |
| ---------------- | -------------------------------------------------------- |
| PEP 索引         | 狀態／類型短代碼、編號、標題、作者、（部分表）版本       |
| log4brains demo  | 標題、狀態標籤（ACCEPTED／SUPERSEDED）、依月份分組       |
| GOV.UK finder    | 標題、短描述、文件類型、機構、更新日、（部分）所屬集合   |
| Pew              | 標題、日期、內容類型、摘要                               |
| OWID（頁面自述） | 標題、摘要、作者、日期、類型標籤（未見實際列表，證據弱） |
| Pagefind 預設 UI | 標題、excerpt、metadata（可自訂）、sub results           |

- **共通最小集**：標題＋日期＋類型。出現 3 次以上的第四欄是「一句摘要／描述」（GOV.UK、Pew、OWID 自述、Pagefind excerpt）。
- **狀態欄**：只有決策文件系統（PEP、ADR）把狀態放進列表；研究出版物（GOV.UK、Pew）把狀態折進「類型」或不顯示。
- **作者**：PEP、OWID（自述）、Pew facet 有；GOV.UK 用機構取代個人。
- **「相關決策」欄**：本次沒有任何案例在**列表**上露出，只有 PEP 的 Superseded-By／Replaces 與 RFC 模板的 RFC PR／Rust Issue 在**單篇頁**露出。要在列表放這欄，沒有先例可引。

---

## 三、建議的最小狀態詞彙與最小 frontmatter

> 這一節是依證據整理的「建議」，不是引句；每個詞都註明參考來源。

### 最小狀態詞彙（7 個）

1. `draft`：還在寫、結論可能改。〔PEP Draft「Proposal under active discussion and revision」；Starlight `draft`〕
2. `active`：目前有效、仍被引用或持續更新的文件（含持續性文件如週報模板、流程）。〔PEP Active「Currently valid informational guidance, or an in-use process」〕
3. `decided`：文件裡的提案或決策已被採用／已完成實作，不再變動。〔PEP Accepted＋Final；MADR accepted；現有詞彙 shipped／complete／final／canonical 皆可收進此類〕
4. `pending`：等待觀察者（哲宇）決策或外部輸入，擱置中。〔PEP Deferred「Inactive draft that may be taken up again」；GOV.UK `provisional`；現有 pending-observer-decision〕
5. `superseded`：被另一份文件取代，必須帶 `superseded_by`。〔PEP Superseded-By／Replaces；Nygard「mark it as superseded」；RFC Editor「This RFC is now obsolete, see」〕
6. `rejected`：評估後決定不做，保留為紀錄。〔PEP Rejected；MADR rejected〕
7. `archived`：歷史快照，不再維護、也不再被當成現況（包含單純過時但沒有繼任者的文件）。〔PEP Final 中「no longer active」；Starlight 的「Outdated」badge 概念；現有 archived〕

可選第 8 個：`withdrawn`（作者自己撤回）。PEP 有此詞，但對單一維護者與 `rejected`/`archived` 難以區分，建議不獨立設（判斷）。

**舊詞對照（僅供落地，依表面詞義，未逐篇核對）**：active→active；canonical／shipped／final／complete／implementing 的處置要看語意，implementing 較像 active，其餘像 decided；proposal／draft→draft；observation→active 或 archived（需人看）；pending-observer-decision→pending；archived→archived。這個對照表需要維護者過目，本研究未逐篇驗證。

### 最小 frontmatter 欄位

| 欄位                      | 必要？                               | 缺值時行為                    | 參考                                                   |
| ------------------------- | ------------------------------------ | ----------------------------- | ------------------------------------------------------ |
| `title`                   | 建議必填，缺則取檔案 H1              | 取 H1 → 取檔名                | Starlight `title` 必填；Docusaurus 可推導              |
| `description`（一句結論） | 建議必填                             | 取首段第一句                  | GOV.UK 短描述、Pew 摘要、Starlight `description`       |
| `type`                    | 必填，缺則由路徑／檔名推導           | 「未分類」                    | PEP Type 軸；GOV.UK 文件類型；現有 INDEX.md 的 9 類    |
| `status`                  | 必填，缺則「未標」                   | 顯示為「未標」，不當成 active | PEP；MADR（可選但預設缺）                              |
| `date`                    | 缺則由 `git log` 首次提交日推導      | git 推導                      | MADR `date`；GOV.UK Updated；Pagefind sort 需全部有值  |
| `updated`                 | 可選                                 | 取 git 最後提交日             | Starlight `lastUpdated`                                |
| `superseded_by`           | 僅 status=superseded 時必填          | —                             | PEP Superseded-By；Nygard                              |
| `replaces`                | 可選                                 | —                             | PEP Replaces                                           |
| `related`                 | 可選（報告、PR、issue 的路徑或連結） | 空                            | RFC 模板 RFC PR／Rust Issue                            |
| `visibility`              | 可選；預設值待決（公開與否未決）     | 預設值由維護者定              | Starlight `draft`/`pagefind`/`sidebar.hidden` 三層拆法 |
| `tags`                    | 可選                                 | 空                            | Docusaurus tags＋`tags.yml` 受控詞彙                   |

**原則（來自案例）**：缺值要有預設，不能讓缺欄位的舊文件在介面上消失或報錯（Docusaurus「optional」、MADR「optional」；Pagefind 缺 sort key 則被排除，所以 `date` 必須補全）。

---

## 四、常見失敗或反例

以下每條都標明依據；沒有直接證據的標「推論」。

1. **狀態詞彙過細又不定義**：PEP 為每個狀態寫一句定義（Status Key），沒有定義的詞彙會自然分叉。本專案現況已是（active 41、canonical 19、shipped 13…皆為作者各自取詞）。證據：PEP 0 Status Key 對照本專案統計（後者是題目給的事實，不是外部來源）。
2. **狀態只有標籤、沒有指向繼任者**：log4brains demo 的列表只顯示「SUPERSEDED」標籤（工具回傳），沒讀到列表層級指向新 ADR 的連結；單頁是否有，沒驗證。PEP 與 RFC Editor 則都提供雙向連結／橫幅。推論：只有標籤的庫，讀者看到「已取代」卻找不到現在該讀哪份。
3. **把流程狀態塞進類型軸**：GOV.UK 把 published／upcoming／cancelled 放進文件類型 facet，結果列表上看不到 upcoming／cancelled 標籤，只能靠過濾（工具回傳）。若類型要再細分，兩軸會爆炸。對照：PEP 與 IETF 把「類型」「狀態」分軸。
4. **facet 太多**：IETF 搜尋頁約 9 個維度（Document Type、Author、WG、Area、AD、IESG State、IRTF State、Stream…），對有專職流程管理人員的組織合理；對單一維護者是不可維護的負擔（推論）。
5. **sort key 缺值被排除**：Pagefind sorts 頁面說明沒有該 key 的頁面在套用排序時被排除（工具回傳意譯）。frontmatter 不齊的專案若直接用 `data-pagefind-sort="date"`，缺日期的報告在「按日期排序」時會憑空消失。
6. **平台綁定的狀態**：Rust RFC 的狀態來自 GitHub PR 機制；離開 GitHub 或離線打開檔案，狀態就沒了（推論；README 頁面本身未寫這點）。
7. **工具壽命風險**：Knowledge Repo 已被封存（工具回報 archived、read-only）。以第三方整套平台承載報告庫，有壽命依附。log4brains 本次沒查維護狀態，未驗證。
8. **索引頁只有分區、沒有搜尋**：PEP 索引頁沒看到搜尋與過濾控制（工具回報），靠分區與編號導覽。這在數千篇時效率低；PEP 因此另提供 JSON（工具回傳）給外部工具再加工。
9. **預設 UI 被取代**：Pagefind 1.5.0 起以 Component UI 取代 Default UI（官網說明）；若採用請以最新文件為準，別照舊教學（來源：https://pagefind.app/docs/ui-usage/ ，擷取 2026-12-05）。

### 公開與遮蔽的處理方式（只記錄）

- **Starlight**：三個獨立開關——`draft`（不進 production build）、`pagefind: false`（不進搜尋）、`sidebar.hidden`（不進導覽）。（https://starlight.astro.build/reference/frontmatter/）
- **Pagefind**：`data-pagefind-ignore` 排除區塊；不產生頁面則不進索引。（https://starlight.astro.build/guides/site-search/ ；Pagefind 對「不輸出就不索引」未專門說明，為推論）
- **GOV.UK**：以「upcoming／cancelled」讓尚未發布的內容在庫裡可見但不可讀（工具回傳；是否真的不可讀，未驗證）。
- **PEP／RFC／IETF／ADR**：預設全公開，未見遮蔽機制。
- **Pew／OWID**：只展示已發布成品；內部研究原檔不在索引中（觀察，非引句）。
- 因此外部案例**沒有**「內部報告一部分公開、一部分遮蔽數字」的現成先例；該問題只能由專案自己定義規則。

---

## 五、未驗證／開不成

以下項目本次沒有在官方頁面上讀到，**不採信、不補寫**：

1. **PEP 索引頁的 Type／Status 短代碼對應與完整表格**：索引頁第一次讀取被截斷；後來在 PEP 0 頁（偏移 100000 之後）讀到 Status Key（已用於案例 1-A）。末欄「Python 版本」的表頭未讀到。PEP 0 是否由腳本產生，頁面沒說，屬推論。
2. **Rust RFC**：沒有讀到「被取代」的機制；README 所稱 `Active RFC List`（rfcbot.rs）沒有開頁，因此不知道它如何建立、顯示什麼欄位。
3. **IETF Datatracker**：搜尋結果頁的欄位（工具只拿到查詢表單，沒有結果）；RFC 9000 頁的「Obsoletes／Updated by」關係沒有出現在被讀到的前 10 萬字元。RFC Editor 搜尋頁（rfc_search_detail.php）只有導覽與版本資訊，無 facet 說明。
4. **log4brains**：支援的 ADR 狀態清單、列表是否有狀態篩選（README 與 demo 站都沒說）；GitHub 上 `docs/adr/20200925-...md` 連結 404，故未讀到其 ADR 實際 frontmatter／狀態行；標籤顏色未讀到；專案維護狀態未查。
5. **ADR 總覽頁（adr.github.io）**：沒有列出狀態值；狀態值改引 Nygard 原文與 MADR 模板。
6. **Airbnb Knowledge Repo**：post header 欄位、post 狀態、索引篩選方式，README 與 readthedocs 首頁都沒有；其更深的文件頁沒有逐頁開。
7. **OWID**：實際列表項目的版面與欄位（工具只拿到篩選器與頁面描述）；文章是否有「更新／修訂」標示；`Filter by type` 的選項。`/data-insights` 頁亦沒有項目列表。
8. **Pew**：卡片是否顯示作者、閱讀時間（工具回報頁面文字沒有）；是否有「已過時」標示。
9. **GOV.UK**：withdrawn／history mode 的實際顯示方式（發佈指南頁只提到 history mode，連結的專頁沒開）；finder 背後的搜尋技術（頁面沒說，故前文只寫「推測勿採信」）。
10. **Pagefind**：CJK（中文）分詞的官方說法——首頁、ui-usage 頁都沒提到，對 13 語言站是重大未知；`/docs/sorting/` 與 `/docs/ui-usage/` 的細節只讀到部分（sorting 404，改用 `/docs/sorts/` 與 `/docs/js-api-sorting/`）。filter 計數僅讀文件文字，未實作驗證。
11. **Starlight**：未讀到 Pagefind filter 設定；本專案 Astro 版本與 Starlight 相容性未驗證。
12. **Docusaurus**：`draft`／`unlisted`／`last_update` 等欄位頁面沒寫；官方 API 文件沒有開。
13. **所有引句**：工具回傳的是經摘要處理的內容，原文引句只取工具以引號標出者；少數過長原句（如 Rust RFC 的 active 說明）僅引前段。若需要法律／發表等級的精確引用，建議逐頁人工再核一次。
14. **本專案自身數字**（344／1,607／56%／52%／各狀態次數）取自委託說明，沒有重新計算。

---

## 六、實際開過的網址清單（擷取日期 2026-12-05）

成功開啟（含部分讀取）：

1. https://peps.python.org/pep-0001/
2. https://peps.python.org/
3. https://peps.python.org/pep-0000/ （含 offset 100000 的 Status Key 段）
4. https://github.com/rust-lang/rfcs/blob/master/README.md
5. https://github.com/rust-lang/rfcs/blob/master/0000-template.md
6. https://datatracker.ietf.org/doc/search/
7. https://datatracker.ietf.org/doc/rfc9000/
8. https://www.rfc-editor.org/info/rfc2616
9. https://www.rfc-editor.org/search/rfc_search_detail.php
10. https://github.com/thomvaill/log4brains
11. https://thomvaill.github.io/log4brains/adr/
12. https://adr.github.io/
13. https://adr.github.io/madr/
14. https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
15. https://www.gov.uk/search/research-and-statistics
16. https://www.gov.uk/government/statistics/announcements
17. https://guidance.publishing.service.gov.uk/publish-update-retire-content/choose-content-type/ （由 gov.uk/guidance/content-design/content-types 301 轉址而來）
18. https://github.com/airbnb/knowledge-repo
19. https://knowledge-repo.readthedocs.io/en/latest/
20. https://ourworldindata.org/data-insights
21. https://ourworldindata.org/latest
22. https://www.pewresearch.org/publications/
23. https://pagefind.app/
24. https://pagefind.app/docs/filtering/
25. https://pagefind.app/docs/js-api-filtering/
26. https://pagefind.app/docs/js-api-sorting/
27. https://pagefind.app/docs/sorts/
28. https://pagefind.app/docs/metadata/
29. https://pagefind.app/docs/ui-usage/
30. https://starlight.astro.build/reference/frontmatter/
31. https://starlight.astro.build/guides/site-search/
32. https://starlight.astro.build/guides/sidebar/
33. https://docusaurus.io/docs/create-doc （含 #doc-tags）

開不成（HTTP 404）：

34. https://pagefind.app/docs/sorting/
35. https://github.com/thomvaill/log4brains/blob/master/docs/adr/20200925-use-markdown-architectural-decision-records.md

無關誤呼叫（已忽略其內容）：https://docs.github.com/en/rest?apiVersion=2022-11-28
