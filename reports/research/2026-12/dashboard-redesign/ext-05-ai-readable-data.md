# ext-05：讓儀表板與統計數字給 AI 與程式「讀得懂、讀得對」的語意化資料做法

> 外部研究，擷取日期 2026-12-05。所有引句為原文（英文），均為本次以 WebFetch 實際讀到的內容；網址見各節與第六節。
> 注意：WebFetch 回傳的是「小模型整理過的頁面內容」，引句已盡量取其轉述的原文，但屬二手擷取，文末「未驗證」列出限制。
> 本檔只記規格與取捨，不提方案。

---

## 一、題目範圍

要回答的問題：一個數字（例如「28 天文章瀏覽量」「已驗證文章數」）要附帶哪些機器可讀資訊，AI 與程式才不會誤讀？

Taiwan.md 現況的三種斷裂（來自委託說明，非外部事實）：

1. 同一支 JSON 兩組 `totals`，一組 28 天、一組沒標視窗 -> 缺「時間窗」。
2. 「已驗證」「免疫」在不同檔案定義不同 -> 缺「指標定義與唯一識別」。
3. 欄位無單位、JSON 無 schema 與版本承諾 -> 缺「單位」「契約」「版本」。

下面逐面向看外部規格如何處理這三類問題，並記落地成本。分類上，外部做法大致落在四層：

| 層     | 回答什麼                     | 代表規格                                                      |
| ------ | ---------------------------- | ------------------------------------------------------------- |
| 發現層 | 這站有哪些資料集、在哪下載   | schema.org Dataset/DataCatalog、DCAT、llms.txt、MCP resources |
| 結構層 | 每個欄位型別、單位、必填     | JSON Schema、Table Schema、CSVW、OpenAPI                      |
| 語意層 | 這個指標「是什麼」「怎麼算」 | StatisticalVariable、dbt metric                               |
| 出處層 | 誰、何時、從什麼算出來       | PROV-O、Data Commons facet、OWID metadata                     |

---

## 二、逐面向

### 2.1 schema.org：Dataset / DataCatalog / DataDownload / Observation / StatisticalVariable

**Dataset 與時間窗、變數**

- `temporalCoverage`：
  > "The temporalCoverage of a CreativeWork indicates the period that the content applies to"
  > 來源：https://schema.org/Dataset（2026-12-05）
- `variableMeasured`：
  > "The variableMeasured property can indicate (repeated as necessary) the variables that are measured in some dataset"
  > 來源：https://schema.org/Dataset（2026-12-05）
- `distribution`：
  > "A downloadable form of this dataset, at a specific location, in a specific format."
  > 來源：同上
- `version`、`dateModified`、`isBasedOn`（衍生自哪份資料）、`license` 都是 CreativeWork 通用屬性，同頁可查。`isBasedOn`：
  > "A resource from which this work is derived or from which it is a modification or adaptation."
- `measurementTechnique`：
  > "A technique, method or technology used in an Observation, StatisticalVariable or Dataset"
  > 來源：同上

**Google Dataset Search 的要求**（https://developers.google.com/search/docs/appearance/structured-data/dataset，2026-12-05）

- 必填只有兩個：`name`、`description`。description：
  > "must be between 50 and 5000 characters long"
- 建議欄位：`temporalCoverage`、`variableMeasured`、`version`、`license`、`creator`、`identifier`、`isAccessibleForFree`、`keywords`、`measurementTechnique`、`includedInDataCatalog`、`hasPart`/`isPartOf`。
- `temporalCoverage` 用 ISO 8601：單一年 `"2008"`、區間 `"1950-01-01/2013-12-18"`、開放尾端 `"2013-12-19/.."`。
- `variableMeasured` 說明的是「量了什麼」而非數值本身，可用 `Text` 或 `PropertyValue`；頁面標示 `measurementTechnique` 與 `variableMeasured` 皆「pending standardization」。
- 下載：`distribution.contentUrl`（必填）、`distribution.encodingFormat`（建議）。頁面明講落地頁網址不是下載位置。

**DataCatalog**（https://schema.org/DataCatalog，2026-12-05）：

> "A collection of datasets."
> 並等同 `dcat:Catalog`；Dataset 以 `includedInDataCatalog` 指回。

**Observation**（https://schema.org/Observation，2026-12-05）

- 屬性：`measuredProperty`（通常經由 StatisticalVariable）、`observationDate`（Date 或 DateTime）、`observationPeriod`（Text，格式 `P[0-9]*[Y|M|D|h|m|s]`，例 `P1Y`、`P3h`）、`marginOfError`（QuantitativeValue）、`value`。
- `observationPeriod`：
  > "The length of time an Observation took place over."
  > 這正是「28 天」要放的位置：`observationPeriod: "P28D"`（此為依格式推論，頁面範例只有 P1Y、P3h）。
- 頁面 intro 提到 `statType`、`observationAbout` 為 Observation 主要屬性，但屬性表沒有詳述；Observation 本身是 QuantitativeValue 子類，單位可走 `unitCode`／`unitText`（此點本次未單獨查證，見第五節）。

**StatisticalVariable**（https://schema.org/StatisticalVariable，2026-12-05）：

> "represents any type of statistical metric that can be measured at a place and time."

欄位：`measuredProperty`、`populationType`、`statType`（「kind of statistic … e.g. mean, count etc.」）、`measurementMethod`、`measurementQualifier`（例如 GDP 是名目或實質）、`measurementDenominator`（

> "Identifies the denominator variable when an observation represents a ratio or percentage."
> ）、`measurementTechnique`、`constraintProperty`、`numConstraints`。

**Data Commons 用法**（https://docs.datacommons.org/glossary.html，2026-12-05）

- Observation：
  > "A measurement of a variable for a particular place and time."
- Unit：
  > "The unit of measurement."
- Observation period：ISO 8601 duration。
- Facet：
  > "Metadata on properties of the data and its provenance."
  > 含來源、measurement method、time span、單位；一個變數有多個 facet 時標一個 preferred facet。

**對 Taiwan.md 的成本與取捨**

- 一次性：把 `/data` 現有 Dataset JSON-LD 補上 `temporalCoverage`、`variableMeasured`（PropertyValue）、`version`、`dateModified`、`isBasedOn`。每個儀表板 JSON 對應一個 Dataset 節點。
- 每日維護：`dateModified`、`temporalCoverage` 末端要隨 build 自動寫入（可由 build script 產生，不應手改）。
- 取捨：StatisticalVariable/Observation 是 Data Commons 導向，Google 官方頁並不要求；對「給 AI 與程式讀」有價值，對「被 Google 收錄」沒有額外加分。Google 只認 Dataset 一層。

### 2.2 W3C：DCAT v3、CSVW、PROV-O

**DCAT v3**（https://www.w3.org/TR/vocab-dcat-3/，2026-12-05；全文 356k 字元，只讀到前 100k，見第五節）

- Dataset：
  > "collection of data, published or curated by a single agent"
- DataService（對應「API 端點」）：
  > "a collection of operations accessible through an interface (API)"
- Distribution：
  > "represents an accessible form of a dataset such as a downloadable file"
- Catalog：
  > "A curated collection of metadata about resources"（為 Dataset 的子類）
- `dcat:hasVersion`：
  > "This resource has a more specific, versioned resource"
- `dcat:temporalResolution`：
  > "The temporal resolution, which describes the minimum spacing of items within the dataset"
  > （這是「資料點間距」，不是「統計窗」；兩者別混）
- `dcterms:accessRights` 說明存取限制。
- DCAT 3 的新增含版本支援（intro 提到 "addition of properties for supporting versioning"）。

**CSVW**（https://www.w3.org/TR/tabular-data-primer/，2026-12-05；只讀到前 100k）

- 以一個 JSON metadata 檔描述 CSV：
  > "You can give information about the columns in a CSV file through a table schema"
- `titles` 是欄名註記：
  > "Column titles are a type of annotation on a column, not part of the data itself"
- `datatype`；未寫時視為字串。可用 `{"base":"number","minimum":"-90","maximum":"90"}` 形式。
- `propertyUrl` 可把欄位綁到 schema.org 之類的詞彙：
  > "You can also use the propertyUrl property to supply a prefixed name or a URL for the property"
- 單位：primer 中有 units of measure 一節，但本次擷取被截斷，未能引用（見第五節）。

**PROV-O**（https://www.w3.org/TR/prov-o/，2026-12-05；只讀前 100k）

- Entity / Activity / Agent 三核心；Activity：
  > "something that occurs over a period of time and acts upon or with entities"
- `wasGeneratedBy`、`wasDerivedFrom`（
  > "A derivation is a transformation of an entity into another"
  > ）、`wasAttributedTo`、`used`、`generatedAtTime`。
- 對映：每天的 JSON 是 Entity，產生它的排程腳本是 Activity，GA4／GitHub API 是被 `used` 的來源 Entity。

**成本與取捨**

- DCAT：Dataset/DataService/Distribution 三分法對應「一份數據／端點／檔案」，概念成本低，但完整 DCAT RDF 對靜態站偏重；schema.org 已有對等詞（`DataCatalog`≈`dcat:Catalog`）。
- CSVW：只在對外 CSV（如 `taiwan-indicators.csv`）才有直接價值；對 JSON 端點用不到。一次性寫一份 `.csv-metadata.json`，欄位變動才維護。
- PROV-O：完整本體太重；實用的是借其「三個詞」放進 JSON（`generatedAt`、`generatedBy`、`sources[]`）。每天維護成本為零，build 時自動帶。

### 2.3 Frictionless Data：Data Package / Table Schema

**Table Schema**（https://specs.frictionlessdata.io/table-schema/，2026-12-05）

- Field descriptor：
  > "The field descriptor MUST contain a `name` property."
- 其他：`title`、`description`、`type`、`format`、`constraints`、`rdfType`（指向 RDF Class 的 URI）、`example`。`type` 缺省視為 string。
- `missingValues` 是 table 層級，不是欄位層級：
  > "`missingValues` dictates which string values should be treated as `null` values."
- number 型別選項：`decimalChar`（預設 "."）、`groupChar`、`bareNumber`（預設 true）。
- 規格內**沒有 unit 欄位**（此為擷取結果對「是否定義 unit」的回答；如要單位須用 `rdfType` 或自訂屬性）。

**Data Package**（https://specs.frictionlessdata.io/data-package/，2026-12-05）

- 唯一必填：
  > "The `resources` property is required, with at least one resource."
- `name`（
  > "A short url-usable (and preferably human-readable) name of the package."
  > ）、`version`（建議 Semantic Versioning）、`profile`、`licenses`、`sources`（每筆需 `title`）、`created`（RFC 3339）、`contributors`。

**成本與取捨**

- 一個 `datapackage.json` 可同時涵蓋多支 JSON/CSV 的欄位表，工具鏈（frictionless validate）現成。
- 缺點：規格沒有 unit 與「統計窗」；只解決型別與必填。要補單位須自訂擴充，社群互通性降低。
- 成本：一次性寫 schema；欄位變動時要同步。可由程式從 JSON 範例推導，再人工補描述。

### 2.4 JSON Schema 與 OpenAPI：靜態端點的契約

**JSON Schema 2020-12 validation**（https://json-schema.org/draft/2020-12/json-schema-validation，2026-12-05）

- 註解類關鍵字：`title`、`description`、`default`、`deprecated`、`readOnly`、`writeOnly`、`examples`。
- 棄用：
  > "applications SHOULD refrain from usage of the declared property"
  > （`deprecated: true` 時）；缺省等同 false。
- `examples` 必為陣列。
- `format`：`date-time`（RFC 3339）、`duration`（ISO 8601 ABNF 衍生），可直接用 `duration` 表達 `P28D`。
- 注意：這些註解「not assertions」，不影響驗證結果，只給工具與人讀。
- 規格**沒有內建單位關鍵字**；單位只能放在 `description` 或自訂關鍵字（JSON Schema 允許未知關鍵字，但本次未查證其處理規則，見第五節）。

**OpenAPI 3.1**（https://spec.openapis.org/oas/v3.1.0.html，2026-12-05；只讀前 100k）

- `info.version` 必填，且
  > "The version of the OpenAPI document (which is distinct from the OpenAPI Specification version"
  > 即「你的 API 文件版本」與「OpenAPI 規格版本」分開。
- `deprecated`（Operation 層）：
  > "Declares this operation to be deprecated. Consumers _SHOULD_ refrain from usage of the declared operation."
- Schema Object 以 JSON Schema 2020-12 為基礎，`jsonSchemaDialect` 設預設 `$schema`。
- 擴充欄位：
  > "The field name MUST begin with `x-`, for example, `x-internal-id`."
  > （`x-oai-`、`x-oas-` 保留給 OAI。）單位、時間窗可用 `x-unit`、`x-window` 之類自訂欄位承載（此為使用規格擴充機制的推論，非規格明文建議）。
- `example` 與 `examples` 互斥。

**成本與取捨**

- JSON Schema：一次性。每支 JSON 一份 `*.schema.json`，CI 用 ajv 驗；每日 build 後驗證即可擋掉「欄位漂移」。維護成本：新增欄位時改 schema。
- OpenAPI：靜態端點全是 GET，用 OpenAPI 主要換到「一份索引文件」與 `deprecated`、`info.version`；若只要 schema 則 JSON Schema 已足。
- 單位與時間窗在兩者都沒有一等公民欄位，需自訂，這是兩者的共同缺口。

### 2.5 指標層（semantic layer）：dbt / MetricFlow

**metric 欄位**（https://docs.getdbt.com/docs/build/metrics-overview，2026-12-05；頁面為 dbt v1.12+ 語法）

- `name`：
  > "This name must be a unique metric name and can consist of lowercase letters, numbers, and underscores."
- `type`：
  > "Define the type of metric, which can be `conversion`, `cumulative`, `derived`, `ratio`, or `simple`."
- `label`：
  > "Defines the display value in downstream tools."
- `description`（選填）、`filter`（任一 metric 類型可加）、`config`（`meta`、`group`、`tags`、`enabled`）。
- `window`（cumulative／conversion）：
  > "If no period is specified, the window will accumulate the simple metric over all of the recorded time period."
  > 即「沒寫視窗＝累積全期」，預設行為有明確定義。
- 簡單 metric 用 `agg`（如 sum）與 `expr`；時間維度要有欄位層級的 `granularity`（例 day）。

**semantic model**（https://docs.getdbt.com/docs/build/semantic-models，2026-12-05）

- 每個 semantic model 對應一個 dbt model；`entities`（primary/foreign/unique/natural）、`dimensions`（time 或 categorical）。
- `agg_time_dimension`：
  > "`agg_time_dimension` represents the default time dimensions for simple metrics."
- 時間維度：
  > "Time dimensions require a column-level granularity."
- 舊版 `measures`、`type_params`、`non_additive_dimension` 在此頁已換成新語法，未讀到舊語法細節（見第五節）。

**ratio metric**（https://docs.getdbt.com/docs/build/ratio，2026-12-05）

- 必須明確寫 `numerator` 與 `denominator`，各可帶 `name`、`filter`、`alias`：
  > "Ratio metrics allow you to create a ratio between two metrics."
- 對本案意義：「已驗證率」之類比率，分子分母各是哪個指標、各自濾條件，被強制寫出，不能只給一個百分比。

**成本與取捨**

- 好處：同一個詞只有一個定義，被所有消費者重用，直接解決「已驗證／免疫」多義。
- 成本：不需引入 dbt 本身。只需借其欄位模型，自寫一份 `metrics.yaml`／JSON（`name`、`label`、`description`、`type`、`agg`／`expr` 或 `numerator`／`denominator`、`filter`、`window`、`granularity`、`owner`）。一次性盤點，之後每新增指標才維護；真正的每日成本是「改了定義要同步所有 JSON」，需靠生成而非手寫。
- 風險：dbt 並無內建「單位」欄位（本次未在 metric 欄位清單看到），單位須放 `config.meta` 或自行加欄。

### 2.6 實例：Our World in Data、Wikimedia

**OWID Chart API**（https://docs.owid.io/projects/etl/api/chart-api/，2026-12-05）

- 三種端點：`/grapher/{slug}.csv`、`/grapher/{slug}.metadata.json`、`/grapher/{slug}.zip`（CSV＋metadata＋README 同包）。
- CSV 前幾欄為 Entity、Code、Year（或 Day）。
- 參數：`csvType`（`full` 預設；`filtered` 只回圖上顯示的資料）、`time`（例 `?csvType=filtered&time=1980..2000`）、`useColumnShortNames`（預設 false；長名如 "Period life expectancy at birth - Sex: all - Age: 0"，短名如 `life_expectancy_0__sex_all__age_0`）。
- metadata：`columns.<name>` 底下有 `unit`、`shortUnit`、`timespan`（例 `1543-2021`）、`citationShort`、`citationLong`；`chart.citation`；頂層 `dateDownloaded`。
- 重點觀察：資料與 metadata 以**同一個 slug 相鄰網址**提供，單位、涵蓋時間、引用都在欄位層級，不在整份檔層級。
- 上層索引頁（https://docs.owid.io/projects/etl/api/）說明 data APIs 仍在開發中，並由 `owid.catalog` Python 函式庫包裝。

**Wikimedia Analytics API（AQS）**

- 路徑結構（https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html）：
  > "https://wikimedia.org/api/rest_v[version number]/metrics/"
  > 範例 `.../pageviews/aggregate/en.wikipedia.org/all-access/all-agents/monthly/2023010100/2024010100`。**維度（project／access／agent／granularity）與時間範圍直接編進路徑**，起訖時間 `YYYYMMDDHH`。回傳 JSON。
- 資料起點（https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/reference/page-views.html）：
  > "These endpoints serve data starting on July 1, 2015."
- 定義寫進概念文件（https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/concepts/page-views.html）：
  - spider：
    > "receive the `spider` category"
    > （user agent 自我標示為 bot）
  - automated：
    > "based on a set of heuristics"
  - access：`text/html` 為 web；`application/json` 為 mobile app。
  - 本次擷取未見對 `user` 的明確定義（見第五節）。
- 觀察：每個「容易被誤用的詞」（agent 類別）在**固定的概念頁**定義，端點只引用詞。

**成本與取捨**

- OWID 模式（資料＋`.metadata.json` 成對）對靜態站最便宜：每支 `x.json` 旁多一支 `x.meta.json`，由同一個 build 產生。
- Wikimedia 模式（維度編進路徑）需要伺服器端計算，靜態站只能預產幾個組合；但「概念頁定義詞」可直接採用。
- 兩者都沒有正式 schema.org 或 DCAT 標記，靠固定命名慣例與文件。

### 2.7 llms.txt 與 MCP resources

**llms.txt**（https://llmstxt.org/，2026-12-05）

- 位置：`/llms.txt`，或子路徑。
- 結構（依序）：可選 BOM；H1（
  > "This is the only required section."
  > ）；blockquote 摘要；可選 `Base URL:` 行；零或多個細節區塊（H1/H2 保留）；零或多個 H2 區段，內含檔案清單。
- 清單項格式 `[name](url)`，後可接 `:` 與說明。
- 本次擷取的版本未見「Optional」區段之定義（見第五節）。
- 規格只管「導覽」，沒有任何欄位表達單位、視窗、版本。對數據的建議只能是：把資料集的 canonical 說明頁與機器端點列為連結，並在連結說明寫清楚視窗與單位。

**MCP resources**（https://modelcontextprotocol.io/specification/2025-06-18/server/resources，2026-12-05）

- 資源：`uri`、`name`、`title`、`description`、`mimeType`、`size`。
- 以 URI 識別：
  > "Each resource is uniquely identified by a URI"
- 註解（annotations）：`audience`（user／assistant）、`priority`（0.0–1.0）、`lastModified`（ISO 8601）。
- `resources/list`、`resources/read`、resource templates（RFC 6570 URI template）、`subscribe`／`listChanged`。
- resources 是「應用程式驅動」，而 tools 是「模型驅動」：
  > "designed to be **application-driven**"
- 對 `https://` URI 的建議：
  > "SHOULD use this scheme only when the client is able to fetch and load the resource directly"

**MCP tools 與 outputSchema**（https://modelcontextprotocol.io/specification/2025-06-18/server/tools，2026-12-05）

- Tool 欄位：`name`、`title`、`description`、`inputSchema`、`outputSchema`、`annotations`。
- 結構化回傳放 `structuredContent`；若宣告 `outputSchema`：
  > "Servers **MUST** provide structured results that conform to this schema."
  > 並建議同時回傳序列化文字。
- 範例的 outputSchema 在屬性 `description` 裡寫單位（"Temperature in celsius"）——規格本身沒有單位欄位，單位仍靠 description。

**成本與取捨**

- llms.txt：一次性；每日只需維持連結有效。價值是「讓 AI 找到資料集索引」，不是「讓 AI 讀對數字」。
- MCP：現有 `taiwanmd_stats` 等工具若補 `outputSchema`，則回傳形狀被契約約束；把單位與視窗放進 schema 的 `description` 及 `structuredContent` 欄位。成本在每個工具一次性補 schema，之後與 JSON Schema 共用同一份可降低重複。
- 資料以 resources 暴露（每支 `/api/*.json` 一個 `uri`，`mimeType: application/json`，`lastModified` 取 build 時間）是低成本的對映，但本次未看到規格對「數據語意」另有建議（見第五節）。

---

## 三、一個指標「定義清楚」最少要有的欄位清單

下表是把各來源的欄位交叉後的最小集合；「出處」欄為本次讀到的原始位置。這是研究整理，不是任何單一規格的原文清單。

| #   | 欄位（概念）                                                                       | 為何必要                   | 出處                                                                                                |
| --- | ---------------------------------------------------------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------- |
| 1   | 唯一識別 `name`（小寫、底線、全域唯一）                                            | 避免同詞多義               | dbt metric："must be a unique metric name"；Frictionless field "MUST contain a `name`"              |
| 2   | 顯示名稱 `label`／`title`                                                          | 人讀用，與識別分離         | dbt `label`；MCP `title`；Table Schema `title`                                                      |
| 3   | 白話定義 `description`（含包含什麼、排除什麼）                                     | 解決「已驗證」類歧義       | dbt `description`；JSON Schema `description`；Google：description 50–5000 字元                      |
| 4   | 類型／統計種類 `type`／`statType`（count、ratio、mean、cumulative…）               | 決定能否相加、能否平均     | dbt `type`；schema.org `statType`                                                                   |
| 5   | 計算式：`agg`＋`expr`，或比率的 `numerator`／`denominator`                         | 可重算、可稽核             | dbt simple 與 ratio；schema.org `measurementDenominator`                                            |
| 6   | 篩選條件 `filter`（母體界定）                                                      | 「已驗證」＝對誰、什麼條件 | dbt `filter`；schema.org `populationType`／`constraintProperty`                                     |
| 7   | 時間窗 `window`／`observationPeriod`（ISO 8601 duration，如 P28D；缺省行為要寫明） | 直接解決兩組 totals        | schema.org `observationPeriod`；dbt `window`（未寫＝全期）；Data Commons observation period         |
| 8   | 時間粒度 `granularity`（day、month）                                               | 資料點間距 vs 統計窗要分開 | dbt `granularity`；DCAT `temporalResolution`                                                        |
| 9   | 涵蓋範圍 `temporalCoverage`（ISO 8601 區間，開放尾端 `/..`）                       | 知道資料從哪到哪           | Google Dataset 文件；schema.org Dataset                                                             |
| 10  | 單位 `unit`（＋短單位）                                                            | 規格多半缺，要自補         | OWID `unit`／`shortUnit`；Data Commons "The unit of measurement."；Frictionless 與 dbt 皆無一等欄位 |
| 11  | 資料型別與可空 `type`／`missingValues`                                             | 程式解析                   | Table Schema；CSVW `datatype`                                                                       |
| 12  | 量測方法／來源 `measurementMethod`／`sources`                                      | 是計數、估計還是推論       | Data Commons "The technique used for measuring a variable."；Frictionless `sources`                 |
| 13  | 產生時間 `generatedAt`／`dateModified`＋產生者                                     | 新鮮度與可追溯             | PROV-O `generatedAtTime`、`wasGeneratedBy`；schema.org `dateModified`；MCP `lastModified`           |
| 14  | 版本 `version`（SemVer）與棄用 `deprecated`（含取代者）                            | 契約承諾                   | Data Package `version`；JSON Schema `deprecated`；OpenAPI `deprecated`                              |
| 15  | 負責人／聯絡 `owner`／`creator`                                                    | 有人可問                   | dbt `config.meta`（owner 為其範例）；Google `creator`                                               |
| 16  | 引用 `citation`、授權 `license`                                                    | 外部引用                   | OWID `citationShort`／`citationLong`；Google `license`                                              |

欄位 7、10 是 Taiwan.md 已知問題的直接對應；欄位 1、3、6 對應「已驗證／免疫」多義。

---

## 四、常見失敗或反例（從本次讀到的規格與文件推得）

1. 只寫整份檔層級的時間資訊，欄位層級沒有：OWID 把 `timespan`、`unit` 放在每個 column 底下，反面就是整份檔只有一個 `generatedAt`，無法知道各欄各自的窗。
2. 把「資料點間距」當成「統計窗」：DCAT `temporalResolution` 的定義是
   > "the minimum spacing of items within the dataset"
   > 而 schema.org `observationPeriod` 才是每筆觀察「took place over」的長度。兩者混用會讓 P28D 與 daily 互相掩蓋。
3. 預設行為不寫明：dbt 明講 `window` 未指定即累積全期；若自家 JSON 的「沒標視窗」沒有同等聲明，消費者只能猜。
4. 把規格當單位解法：Frictionless、dbt、JSON Schema 都沒有一等 unit 欄位（本次擷取結果）；以為套了規格就有單位，實際仍是空的。
5. 註解被當成約束：JSON Schema 的 `title`／`description`／`deprecated` 為註解，不影響驗證通過；沒有額外的 lint 或 CI，棄用標記不會擋任何人。
6. 在落地頁而非下載位置標資料：Google 文件明說落地頁網址不是下載位置，`contentUrl` 要指向實體檔。
7. 詞彙散在各端點：Wikimedia 把 spider／automated 的定義放在概念頁、端點只引用；反例即在每個 JSON 裡各自重新定義「已驗證」。
8. 結構化 outputSchema 與實際回傳不一致：MCP 規定宣告後 "MUST" 符合，但沒有 CI 就沒人檢查。
9. 比率只給結果不給分母：dbt ratio 強制 numerator／denominator；schema.org 有 `measurementDenominator`。只給 `0.87` 無法判斷是 87/100 或 870/1000。
10. 版本只放在文件而不放在資料裡：OpenAPI 的 `info.version` 是文件版本，並非端點資料版本，需自行在 payload 加 `schemaVersion`（此為推論）。

---

## 五、未驗證／開不成

以下為本次未查證、擷取被截斷、或只拿到二手轉述的項目。全部不可當作已驗證事實。

- **WebFetch 性質**：所有內容經小模型整理，引句可能有輕微改寫；正式採用前須回原文逐字核對。
- **DCAT v3**：頁面共 356,100 字元，只讀到前 100,000。`dcat:version`、`dcat:inSeries` 的定義未讀到；`dcat:temporalResolution` 與 `spatialResolutionInMeters` 只在範例區看到，非屬性定義段。
- **CSVW primer**：只讀前 100,000 / 143,388 字元，「units of measure」一節未讀到。CSVW 是否有單位機制，**未驗證**。
- **PROV-O**：只讀前 100,000 / 263,673 字元；`generatedAtTime` 的正式定義未讀到。
- **OpenAPI 3.1**：只讀前 100,000 / 157,963 字元。Schema Object 方言段落與 `x-` 之外的擴充細節未讀；`x-` 規則另以 `#specification-extensions` 取得，但 `x-unit` 之類用法純屬推論。
- **JSON Schema**：`$schema`／`$id` 在 validation 文件中不定義，未查 core 文件；「未知關鍵字如何處理」未驗證。
- **schema.org**：`unitCode`／`unitText` 對 Observation 的適用性未單獨查證；`observationPeriod` 的 `P28D` 是依格式推論。`statType` 在 Observation 頁無詳述。
- **dbt**：頁面為 v1.12+ 新語法，舊版 `measures`、`type_params`、`non_additive_dimension` 未讀；是否有 metric 層級的「單位」欄位，只能說在讀到的欄位清單裡沒有，未做全文檢索。
- **OWID**：`.metadata.json` 的完整欄位表未取得，只有擷取摘要列出的 key；`https://docs.owid.io/projects/etl/api/` 本身沒有細節，細節在 chart-api 子頁。
- **Wikimedia AQS**：
  - `https://wikitech.wikimedia.org/wiki/Data_Platform/AQS/Pageviews` 只是軟轉址（"This page is a soft redirect."），無內容。
  - 概念頁沒有明文定義 `user` agent；`all-agents`、`user` 的完整定義、資料延遲、rate limit、User-Agent 要求**皆未取得**。
  - 資料起點 2015-07-01 僅針對 reference 頁所指的 page-views 端點。
- **llms.txt**：未見「Optional」區段的定義；未查是否有擴充版本（如 llms-full.txt）及業界採用情形。
- **MCP**：只讀 2025-06-18 版 resources 與 tools；較新版本規格（2026 年）是否有變動**未查**。未見規格對「給 AI 讀的數據」的專門建議，第 2.7 節的建議為整理自欄位與註解機制，非規格原文建議。
- **Google Dataset Search**：未查其實際收錄行為、限額、或對 `variableMeasured` 的實際使用。
- 未讀：Data Commons 的 StatVar 命名與 DCID 規則、schema.org `MeasurementMethodEnum`、Croissant（ML 資料集 metadata，與本題相關但未列入委託面向）、W3C Data Cube（QB）詞彙。
- **本專案現況**：未開啟 repo 內任何 JSON 或程式碼；第一節的現況皆取自委託說明。

---

## 六、實際開過的網址清單（擷取日期 2026-12-05）

成功讀到內容：

1. https://schema.org/Dataset
2. https://developers.google.com/search/docs/appearance/structured-data/dataset
3. https://schema.org/Observation
4. https://schema.org/StatisticalVariable
5. https://schema.org/DataCatalog
6. https://docs.datacommons.org/glossary.html
7. https://www.w3.org/TR/vocab-dcat-3/（部分，前 100k 字元）
8. https://www.w3.org/TR/tabular-data-primer/（部分）
9. https://www.w3.org/TR/prov-o/（部分）
10. https://specs.frictionlessdata.io/table-schema/
11. https://specs.frictionlessdata.io/data-package/
12. https://spec.openapis.org/oas/v3.1.0.html（部分）
13. https://spec.openapis.org/oas/v3.1.0.html#specification-extensions（第二段 offset 內容）
14. https://json-schema.org/draft/2020-12/json-schema-validation
15. https://docs.getdbt.com/docs/build/metrics-overview
16. https://docs.getdbt.com/docs/build/semantic-models
17. https://docs.getdbt.com/docs/build/ratio
18. https://docs.owid.io/projects/etl/api/chart-api/
19. https://docs.owid.io/projects/etl/api/（內容少，指向 chart-api）
20. https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html
21. https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/reference/page-views.html（只取得資料起點）
22. https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/concepts/page-views.html
23. https://llmstxt.org/
24. https://modelcontextprotocol.io/specification/2025-06-18/server/resources
25. https://modelcontextprotocol.io/specification/2025-06-18/server/tools

開不成或無內容：

- https://wikitech.wikimedia.org/wiki/Data_Platform/AQS/Pageviews（軟轉址，無內容）
- https://docs.getdbt.com/docs/build/ratio-metrics（HTTP 404，改用 /ratio 成功）
