# ext-04：資料密集頁面的行動版、多語（含 RTL）與效能做法

> 外部研究，擷取日期 2026-12-05。只做研究，不提方案；「落地」欄只回答「對 /dashboard 適不適用、成本、限制」。
> 引句說明：引句皆來自我實際開過的頁面，由 WebFetch 抽取工具回傳（原文語言＝英文），長度均在 25 字內。抽取工具可能略改標點，驗收前建議對原頁複核一次。
> 規則：所有門檻數字都來自開過的頁；沒開成、沒查證的放第五節。

---

## 一、題目範圍

專案現況（由委託方提供，非我量測）：

- /dashboard 單頁 16 段；手機（390 寬）頁高 31,455px。
- DOM 54,070 節點；文章總覽表一次渲染 1,205 列（含 3,989 個 SVG 圖示）。
- 前端 fetch 8 支 JSON，最大一支解壓 1.99MB（傳輸 397KB）。
- 圖表為手寫 JS 產生 DOM／SVG；另從 CDN 載 d3 只為一張文字雲。
- 13 欄寬翻譯矩陣；13 種語言含阿拉伯文 RTL；深色模式只讀 localStorage。
- 實驗室桌機快網路單次：DCL 1.4s、LCP 1.6s。

本研究涵蓋四個面向：

1. 效能（DOM 大小、INP、長表格、JSON 拆檔、Astro islands）
2. 行動版資料呈現（寬表、儀表板段落）
3. 多語與 RTL（圖表鏡像、Intl、數字系統、logical properties）
4. 主題（localStorage 與 prefers-color-scheme）

---

## 二、逐面向

### 面向 1：效能

#### 1.1 DOM 大小門檻（Lighthouse）

- **做法或門檻**
  - body 元素節點數超過約 800 個：警告。
  - 超過約 1,400 個：錯誤。
  - Lighthouse 也回報最大 DOM 深度與最大子元素數，但該頁沒有給這兩者的數字門檻（我不補記憶中的數字）。
  - 該頁註明此稽核在 Lighthouse 13 已併入「Optimize DOM size」insight。
- **為什麼（原文理由）**
  - 載入：大型 DOM 常含首屏看不到的節點。
  - 執行：大 DOM 加複雜樣式規則會嚴重拖慢 rendering。
  - 記憶體：可能不自覺持有大量節點參考。
- **證據**
  - https://developer.chrome.com/docs/lighthouse/performance/dom-size ，2026-12-05
  - 「Warns when the body element has more than ~800 nodes.」
  - 「Errors when the body element has more than ~1,400 nodes.」
  - 「A large DOM tree in combination with complicated style rules can severely slow down rendering.」
- **落地**
  - 現況 54,070 節點，約為錯誤線 1,400 的 38.6 倍（算術：54,070 ÷ 1,400 ≈ 38.6）。
  - 這條線對「單頁 16 段、含 1,205 列表」的儀表板幾乎不可能全頁達標；實務上是用分頁、虛擬化、按需渲染把「首屏即時存在的節點」壓低，而不是把整頁壓到 1,400。
  - 成本：中到高（要改表格與各區塊的渲染時機）。限制：該稽核以 body 節點總數計，折疊內容若仍在 DOM 內就照算。

#### 1.2 DOM 大小如何影響互動（INP）

- **做法**
  - 減少 DOM 深度是主要手段；用 framework 的 fragment 減層。
  - 首次不輸出隱藏區塊（lazy load HTML）。
  - 用 `content-visibility` 延後畫面外渲染。
- **證據**
  - https://web.dev/articles/dom-size-and-interactivity ，2026-12-05
  - 「Large DOM sizes have more of an effect on interactivity than you might think.」
  - 「the principal way to reduce DOM size is to reduce DOM depth.」
  - 「lazy load HTML by omitting those parts of the DOM on startup.」
  - https://web.dev/articles/optimize-inp ，2026-12-05
  - 「a large DOM can cause rendering updates to be very expensive」
  - 「rendering work tends to scale with increasing DOM size」
- **落地**
  - 儀表板互動（切語言、排序、篩選表格）會觸發對大 DOM 的樣式與版面重算，INP 風險集中在「表格操作」與「切 section」。
  - 成本：低到中（先量測再決定）。限制：這兩頁是指引而非量測工具，不能代替實機 INP 數據。

#### 1.3 INP 門檻

- **門檻**
  - 良好：≤ 200ms。
  - 需改善：> 200ms 且 ≤ 500ms。
  - 差：> 500ms。
  - 評估百分位：欄位資料第 75 百分位，分手機與桌機。
- **證據**
  - https://web.dev/articles/inp ，2026-12-05
  - 「An INP below or at 200 milliseconds means a page has good responsiveness.」
  - 「An INP above 500 milliseconds means a page has poor responsiveness.」
- **落地**
  - 委託方的實驗室數字只有 DCL／LCP，沒有 INP；INP 本質是欄位指標，要靠 RUM（例如 CrUX 或自己的 web-vitals 上報）才有第 75 百分位。
  - 成本：低（加一支 web-vitals 上報）。限制：低流量頁面沒有足夠欄位樣本。

#### 1.4 長任務與讓出主執行緒

- **門檻與做法**
  - 超過 50ms 的任務是 long task；超出 50ms 的部分是 blocking period。
  - 用 yielding 把長任務拆小；`scheduler.yield()` 是專為此設計的 API。
- **證據**
  - https://web.dev/articles/optimize-long-tasks ，2026-12-05
  - 「Any task that takes longer than 50 milliseconds is a long task.」
  - 「scheduler.yield() is an API specifically designed for yielding to the main thread in the browser.」
- **落地**
  - 手寫 JS 一次生成 1,205 列 ×（含 SVG）屬於典型單一大任務；拆批渲染或改分頁都能避免。
  - 成本：低到中。限制：`scheduler.yield()` 的瀏覽器支援度我沒有在本次查到，使用前需另查（見第五節）。

#### 1.5 長表格：虛擬化、分頁、content-visibility

- **虛擬化**
  - 只渲染可視範圍的項目，使渲染的元素數量與視窗大小相關，而與資料總量無關。
  - 證據：https://web.dev/articles/virtualize-long-lists-react-window ，2026-12-05
  - 「Loading every single item on such a list can affect performance significantly.」
  - 「This keeps the number of all rendered elements specific to the size of the window.」
  - 該文以 React 的 react-window 為例；原理可用於手寫 JS，但要自己處理列高、鍵盤與輔助技術（該頁未談）。
- **分頁（Datawrapper 的建議）**
  - 證據：https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables ，2026-12-05
  - 「Consider pagination for long tables.」
- **content-visibility: auto**
  - 畫面外元素的後代不渲染；仍留在 DOM 與可及性樹內；用 `contain-intrinsic-size` 佔位，降低版面位移。
  - web.dev 文章實驗數字：初次載入渲染時間從 232ms 到 30ms（該文稱 7 倍）。
  - 證據：https://web.dev/articles/content-visibility ，2026-12-05
  - 「In short, if the element is off-screen its descendants are not rendered.」
  - 「contain-intrinsic-size acts as a placeholder size in lieu of rendered content.」
  - 證據（MDN）：https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility ，2026-12-05
  - 「Off-screen content within a `content-visibility: auto` property remains in the document object model and the accessibility tree.」
  - 「The `contain-intrinsic-size` property is included to represent the content size.」
  - 範例：`content-visibility: auto; contain-intrinsic-size: auto 500px;`（MDN 範例）。
- **落地**
  - `content-visibility: auto` 成本最低（幾行 CSS），適合 16 段各自包一層。
  - 限制：它只省「渲染」不省「DOM 建立」與記憶體；Lighthouse 的節點計數不會因此下降（該稽核以節點數計，這點是我的推論，未見官方明說）。
  - 1,205 列表格最乾淨的做法是分頁或虛擬化；content-visibility 對「單一超長 table」效果有限，因為 table 列的跳過需自行驗證（本次未查到官方說法，列入未驗證）。

#### 1.6 大 JSON：拆檔、預先聚合、按需載入

- **能引用到的一手證據**
  - Lighthouse 對總傳輸量的建議：總請求超過 5,000 KiB 才被標記；建議目標總大小低於 1,600 KiB；HTTP Archive 中位數 1,700–1,900 KiB。
  - 證據：https://developer.chrome.com/docs/lighthouse/performance/total-byte-weight ，2026-12-05
  - 「Aim to keep your total byte size below 1,600 KiB.」
  - 「Minify and compress network payloads.」
  - 該頁沒有談 JSON 拆檔或預聚合；那部分我沒有一手來源，列入第五節。
- **落地**
  - 現況最大 JSON 傳輸 397KB，本身遠低於 1,600 KiB 目標；問題比較像「解壓 1.99MB 後的解析與前端現算」而非傳輸量，這是推論，需實測。
  - 「建置時算好 vs 前端現算」本次沒有查到可引用的官方文章。

#### 1.7 Astro islands 與延遲 hydration

- **官方說法**
  - islands 是「快速靜態 HTML＋小塊 JS」；預設不輸出元件的客戶端 JS。
  - 指令：`client:load`（立即）、`client:idle`（頁面初次載入完成後）、`client:visible`（進入視口後）、`client:only`（跳過伺服器渲染，只在客戶端渲染）。
- **證據**
  - https://docs.astro.build/en/concepts/islands/ ，2026-12-05
  - 「fast, static HTML with smaller "islands" of JavaScript」
  - https://docs.astro.build/en/reference/directives-reference/ ，2026-12-05
  - 「Load and hydrate the component JavaScript once the component has entered the user’s viewport.」
  - 「skips HTML server rendering, and renders only on the client.」
- **落地**
  - 儀表板圖表屬於「首屏下方才需要」的島嶼，`client:visible` 與其吻合；d3 文字雲可只在那座島載入，不必在整頁載。
  - 成本：中（要把手寫 JS 圖表包成元件，或用 `<script>` 搭配 IntersectionObserver 達成同等效果；後者非 Astro 官方指令，本次未查）。限制：Astro 的 hydration 指令針對框架元件（React、Svelte 等），純 `.astro` 元件沒有 hydration（我沒有在這兩頁看到此句的原文，列入未驗證）。

---

### 面向 2：行動版資料呈現

#### 2.1 寬表在窄螢幕的做法

- **橫捲**
  - NN/g：橫向捲動對大表「somewhat acceptable」，但必須讓使用者看得出橫向還有資料；第一欄建議鎖定；欄標題建議 sticky。
  - 證據：https://www.nngroup.com/articles/mobile-tables/ ，2026-12-05
  - 「it must be apparent that there is more data beyond the horizontal fold」
  - 「should be locked in place, so users can see the necessary labels at all times.」
  - 「sticky column headers help users know what they are looking at.」
- **讓使用者選欄**
  - 證據（同頁）：「lets users focus on the subset of data that is of interest to them.」
- **accordion 摘要＋細節**
  - NN/g 該頁提到用 accordion 讓行動使用者看總覽並直接進入細節（我只有轉述，無完整原句，故不引句）。
- **卡片化**
  - NN/g 該頁沒有討論卡片，抽取工具明確回報此點。
  - Datawrapper 部落格：預設橫向可捲動，可改成 cards（Mobile fallback）。
  - 證據：https://www.datawrapper.de/blog/new-table-tool-barcharts-fixed-rows-responsive/ ，2026-12-05
  - 「horizontally scrollable on mobile」（原文為此詞組，並說可選 cards）
- **只留關鍵欄**
  - Datawrapper：表格在桌機與行動都能用的主要因素是欄數；可在行動版隱藏較不重要欄位。
  - 證據（同頁）：「the main factor in making tables work on both desktop and mobile is the number of columns.」
  - 證據：https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables ，2026-12-05
  - 「the fewer columns your table has, the more readable it becomes (especially on mobile phones).」
  - 「Consider structuring your data so that your table has more rows than columns.」
- **GOV.UK**
  - GOV.UK 表格元件頁提供 `govuk-table--small-text-until-tablet`：小螢幕縮小字級讓大量資料有較多留白；該頁沒有談橫捲。
  - 證據：https://design-system.service.gov.uk/components/table/ ，2026-12-05
  - 「Use the table component to let users compare information in rows and columns.」
  - 「reduces the size of the text on small screens so large amounts of data has more empty space around it.」
- **落地（13 欄翻譯矩陣）**
  - 13 欄＝13 語言，無法「隱藏次要欄」而不失去內容意義；較合適的是「轉置」（每篇文章一張小卡，列出各語言有或無）或「sticky 第一欄＋橫捲」。
  - 轉置與卡片化沒有找到「設計系統一手文章明確推薦轉置」的來源；轉置為我的推論，非引文。
  - 成本：低（sticky＋橫捲）到中（卡片化）。限制：橫捲必須有可見提示（NN/g）。

#### 2.2 儀表板在手機上的段落與焦點

- **一手文章**
  - NN/g：儀表板聚焦單一任務；應讓使用者快速吸收資訊。
  - 證據：https://www.nngroup.com/articles/dashboards-preattentive/ ，2026-12-05
  - 「with a minimum of interaction or cognitive processing.」
  - 「an at-a-glance, single-screen view of the data that they monitor.」
- **落地**
  - 16 段的儀表板與「單螢幕一眼」的原則有張力：能引用的只有這個原則，「手機 16 段如何收合與跳轉」的具體做法（accordion、錨點目錄、sticky 導覽）本次沒有找到可引用的一手文章；僅 NN/g 的 accordion 提示可佐證「總覽加細節」。
  - 成本：中。限制：本節證據薄，列為未驗證缺口。

---

### 面向 3：多語與 RTL

#### 3.1 方向屬性與 logical properties

- **dir 屬性**
  - W3C：整份文件為 RTL 時，在 `html` 加 `dir="rtl"`；不要用 CSS 設基礎方向，因為方向資訊該屬於標記。
  - 證據：https://www.w3.org/International/questions/qa-html-dir ，2026-12-05
  - 「If the overall document direction is right-to-left, add `dir="rtl"` to the `html` tag.」
  - 「Do _not_ use CSS to apply base direction in HTML pages.」
- **混向文字**
  - 阿拉伯文頁內的數字、英文標籤容易亂序；`dir="auto"` 與 `bdi` 可處理。
  - 證據：https://www.w3.org/International/articles/inline-bidi-markup/ ，2026-12-05
  - 「Whenever an opposite-direction phrase occurs, things can go wrong.」
  - 「Without a `dir` attribute, the `bdi` element behaves as if `dir="auto"` had been applied.」
- **CSS logical properties**
  - 以 inline／block 軸取代 left／right；`inline-start`、`inline-end` 隨書寫方向自動對應。
  - 證據：https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values ，2026-12-05
  - 「Logical properties define direction‐relative equivalents to their corresponding physical properties.」
  - 「Properties that once only accepted physical values (top, bottom, left, right) now also accept flow-relative logical values」
  - 注意：該頁 135,874 字，我只讀到前 100,000 字。
- **落地**
  - 表格、卡片、sticky 第一欄、浮動按鈕位置（現況浮動按鈕蓋住卡片）都應改用 logical properties（例如 `inset-inline-end`、`padding-inline-start`）；成本中（全站 CSS 掃一遍），一次到位對 13 語言都有益。
  - 限制：手寫圖表以 JS 算 SVG 座標，logical properties 管不到 SVG 內的座標，需要程式處理（見 3.2）。

#### 3.2 圖表在 RTL 是否鏡像

- **Wikimedia Codex 設計系統**
  - 圖表只有在鏡像不影響資料詮釋時才鏡像；數值不鏡像；與時間相關的元件（例如影片播放器內的時間軸）不鏡像。
  - 證據：https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html ，2026-12-05
  - 「Charts and graphs if mirroring could impact data interpretation.」
  - 「Mirror progress elements when they relate to time, such as the timeline within a video player.」（屬於「不要做」清單）
  - 「Mirror numerical values.」（屬於「不要做」清單）
  - 注意：抽取工具把清單的語境（do／don't）轉述給我，上面兩句後面我標註為「不要做」，原頁複核時請確認清單歸屬。
- **Material／Adobe／Mozilla 的說法**
  - 我只在 WebSearch 結果摘要看到（Material 稱圖表不鏡像、時間舊指引由右往左；Mozilla 與 Material 舊版一致；Adobe 與 Wikimedia 說時鐘圖示不鏡像）。
  - Material 頁面本身 WebFetch 回傳空內容，沒有開成，故這些說法不列為已驗證。
- **落地**
  - 一手可驗證的只有 Wikimedia 的條件式說法：時間序列圖的 X 軸方向（左舊右新）是否鏡像，取決於「鏡像是否改變資料詮釋」，業界沒有一致答案（搜尋摘要稱各家不同，未驗證）。
  - 實務選擇留給設計決策：(a) 圖形內部維持 LTR（資料軸不動），外框、圖例、標題用 RTL；(b) 阿拉伯語使用者習慣由右至左讀時間軸時鏡像。兩者都需在地使用者測試。
  - 成本：(a) 低；(b) 高（每張手寫圖表要有鏡像分支）。

#### 3.3 Intl：數字、日期、相對時間

- **NumberFormat**
  - `Intl.NumberFormat("ar-EG").format(123456.789)` 輸出 `١٢٣٤٥٦٫٧٨٩`（東阿拉伯數字）。
  - `Intl.NumberFormat("en-IN")` 輸出 `1,23,456.789`（lakh／crore 分組）。
  - 可用 locale 的 `nu` 擴充鍵或 `numberingSystem` 選項指定數字系統；兩者並存時選項優先；預設隨 locale 而定。
  - 證據：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat ，2026-12-05
  - 「Arabic in most Arabic speaking countries uses real Arabic digits」
  - 「India uses thousands/lakh/crore separators」
  - 證據：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat ，2026-12-05
  - 「the default is locale dependent.」
  - 「if both are provided, this options property takes precedence.」
  - MDN 該頁沒有 `ar`（不帶國家）與 `hi-IN` 的範例輸出；抽取工具明說「請在目標 runtime 實測」。
- **DateTimeFormat**
  - 可獨立指定 calendar 與 numberingSystem；同一日期在不同 locale 的順序不同。
  - 證據：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat ，2026-12-05
  - 「The used calendar and numbering formats can also be set independently via `options` arguments:」
  - 「make sure to specify that language (and possibly some fallback languages) using the `locales` argument」
- **RelativeTimeFormat**
  - 「yesterday」這類自然詞彙用 `numeric: "auto"`；預設 `"always"`。
  - 證據：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat ，2026-12-05
  - 「The **`Intl.RelativeTimeFormat`** object enables language-sensitive relative time formatting.」
  - 該頁對 `numeric: "auto"` 無散文說明，只在範例註解中出現。
- **W3C 一般原則**
  - 證據：https://www.w3.org/International/questions/qa-i18n ，2026-12-05
  - 「Separating localizable elements from source code or content」
  - 頁面列出「日期與時間格式、在地曆法、數字格式與數字系統」屬 i18n 範疇。
- **阿拉伯數字 vs 東阿拉伯數字、印地文數字的產品決策**
  - 這是產品決策，本次沒有找到 W3C 或其他單位「應該用哪一種」的一手指引。MDN 只證明 `ar-EG` 預設會輸出東阿拉伯數字、`nu`／`numberingSystem` 可覆寫。
  - 印地文（hi）使用天城文數字的預設行為，MDN 該頁沒有說；需實測（未驗證）。
- **落地**
  - 儀表板現有的數字（文章數、覆蓋率、百分比）若用手寫字串拼接，換成 `Intl.NumberFormat(locale)` 是低成本改動；13 語言各傳入 BCP 47 tag。
  - 風險：圖表軸標籤與 SVG 文字內若混用拉丁數字與東阿拉伯數字，同一頁會不一致；需統一政策（全站 `nu-latn` 或跟 locale）。
  - 成本：低；限制：不同瀏覽器的 ICU 資料可能略有差異（MDN 該頁暗示「依 runtime 而定」）。

---

### 面向 4：主題（localStorage、prefers-color-scheme）

- **prefers-color-scheme 的定義**
  - 用來偵測使用者要求淺色或深色；使用者可藉作業系統或 user agent 設定表達；`light` 值也涵蓋「沒有表達偏好」。
  - 證據：https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme ，2026-12-05
  - 「is used to detect if a user has requested light or dark color themes.」
  - 「Indicates that user has notified that they prefer an interface that has a light theme, or has not expressed an active preference.」
- **web.dev 的建議模式**
  - 先遵循瀏覽器訊號，再允許使用者覆寫。
  - 證據：https://web.dev/articles/prefers-color-scheme ，2026-12-05
  - 「A great pattern is to initially adhere to the signal the browser sends through `prefers-color-scheme`」
  - 「but to then optionally allow users to override their system-level setting.」
  - 該文沒有提到 localStorage（抽取工具明說），只描述切換後重新整理仍記得。
- **Chrome 的 dark mode toggle 指引**
  - 預設跟系統；覆寫值存 localStorage（回到系統預設時移除該項）；用 inline script 緊接在 `<meta name="color-scheme">` 之後套用，避免閃一下錯誤主題。
  - 證據：https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dark-mode-toggle ，2026-12-05
  - 「Follow the system preference by default」
  - 「Persist the override in `localStorage`; remove the entry when returning to the system default.」
  - 「placed immediately after the `<meta>` element.」（指 inline script 的位置）
- **對專案的意義**
  - 網站「只讀 localStorage、不跟 prefers-color-scheme」，與上述一般建議相反：沒有儲存值的新訪客（包含用深色系統的手機使用者）會固定得到預設主題，而非系統偏好。
  - 落地：改成「localStorage 有值就用，沒有就跟 `prefers-color-scheme`」，並把讀取放進 `<head>` 的同步 inline script；成本低；限制：現有 CSS 的深淺色變數若由 JS class 切換，要再接上 `matchMedia`。
  - 圖表若是 JS 產生的 SVG 且寫死顏色，主題切換需重繪或改用 CSS 變數（此條為我的推論，非引文）。

---

## 三、可直接拿來當驗收指標的條目

1. body 節點數：警告線約 800、錯誤線約 1,400（Lighthouse，https://developer.chrome.com/docs/lighthouse/performance/dom-size）。目標：首屏載入時 body 內節點數盡量逼近此線，至少不再有單表 1,205 列的靜態輸出。
2. INP 第 75 百分位 ≤ 200ms 為良好，> 500ms 為差（https://web.dev/articles/inp）；手機與桌機分開看。
3. 任何單一 JS 任務 ≤ 50ms，超過者視為 long task（https://web.dev/articles/optimize-long-tasks）；表格與圖表渲染需分批或讓出。
4. 總傳輸量低於 1,600 KiB 為目標、5,000 KiB 會被 Lighthouse 標記（https://developer.chrome.com/docs/lighthouse/performance/total-byte-weight）；以 /dashboard 全部請求合計驗。
5. 畫面外區塊使用 `content-visibility: auto` 並搭配 `contain-intrinsic-size`（https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility）；驗收＝每段都有此規則且捲動時無明顯版面跳動（跳動檢查方法為我的建議，非引文）。
6. 長表格採分頁或虛擬化，使同時渲染的列數與視窗大小相關而非總列數（https://web.dev/articles/virtualize-long-lists-react-window）。
7. 橫向捲動的表格必須有「還有更多資料」的視覺提示（NN/g，https://www.nngroup.com/articles/mobile-tables/）。
8. 寬表的第一欄在橫捲時固定、欄標題 sticky（同上 NN/g）。
9. 行動版表格欄數盡量少，次要欄在手機隱藏（Datawrapper，https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables）。
10. 圖表／文字雲等首屏下方元件用 `client:visible` 類延遲載入（https://docs.astro.build/en/reference/directives-reference/）；驗收＝d3 CDN 請求在滾到該段之前不發生。
11. RTL 頁的 `<html>` 帶 `dir="rtl"`，不靠 CSS 設基礎方向（https://www.w3.org/International/questions/qa-html-dir）。
12. 混向文字（阿拉伯文句中的英文、數字標籤）使用 `bdi` 或 `dir="auto"`（https://www.w3.org/International/articles/inline-bidi-markup/）。
13. 版面間距、對齊、浮動按鈕位置使用 logical properties（`inline-start`／`inline-end`），不再寫死 left／right（https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values）。
14. 數字一律經 `Intl.NumberFormat(locale)` 輸出；`ar-EG` 預期輸出東阿拉伯數字 `١٢٣٤٥٦٫٧٨٩`，`en-IN` 預期 `1,23,456.789`（https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat）。可作自動測試的期望值。
15. 日期、相對時間用 `Intl.DateTimeFormat`／`Intl.RelativeTimeFormat`，並明確決定 numberingSystem 政策（https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat）。
16. 圖表在 RTL 的鏡像決策需寫成明文：資料軸是否鏡像取決於「鏡像是否影響資料詮釋」，數值與時間元件不鏡像（https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html）。
17. 主題：預設跟 `prefers-color-scheme`，localStorage 只存使用者的明確覆寫（https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dark-mode-toggle）。驗收＝清空 localStorage 後，以深色系統開頁得到深色。
18. 主題套用的 inline script 放在 `<head>` 內 `<meta name="color-scheme">` 之後，避免錯誤主題閃爍（同上 Chrome 指引）。
19. 儀表板首屏應能一眼看到關鍵資訊，不需先互動（NN/g，https://www.nngroup.com/articles/dashboards-preattentive/）；驗收＝390px 寬首屏內可見 KPI 摘要（此項為依原則推導的檢查方式）。
20. 實驗室 LCP 目前 1.6s 為單次桌機快網路，驗收需補手機節流環境的重測（此為方法建議，本研究無對應引文）。

---

## 四、常見失敗或反例

1. **把整張表一次輸出到 DOM**：Lighthouse 明說大 DOM 加複雜樣式會嚴重拖慢 rendering（https://developer.chrome.com/docs/lighthouse/performance/dom-size ，「can severely slow down rendering」）。1,205 列加近 4,000 個 SVG 屬此類。
2. **以為 content-visibility 會讓節點變少**：MDN 明說畫面外內容仍留在 DOM 與可及性樹（https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility）；它省的是渲染，不是節點數。
3. **只量 DCL／LCP 就宣稱互動沒問題**：web.dev 說大 DOM 對互動的影響比想像大（https://web.dev/articles/dom-size-and-interactivity）；INP 要看欄位第 75 百分位。
4. **橫捲表格沒有提示**：NN/g 要求必須讓人看出橫向還有資料（https://www.nngroup.com/articles/mobile-tables/）。
5. **在 CSS 設 RTL 基礎方向**：W3C 明確說不要用 CSS 設基礎方向（https://www.w3.org/International/questions/qa-html-dir）。
6. **混向文字沒隔離**：W3C 指出相反方向片語出現時容易出錯（https://www.w3.org/International/articles/inline-bidi-markup/）；數字與英文縮寫在阿拉伯文句中最常見。
7. **鏡像會改變詮釋的圖表**：Wikimedia 只在不影響資料詮釋時才鏡像圖表（https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html）。
8. **只存 localStorage、不看系統偏好**：與 web.dev 與 Chrome 的「先遵循系統、再允許覆寫」相反（https://web.dev/articles/prefers-color-scheme）。
9. **useEffect 等晚期讀取造成主題閃爍**：這句我只在 WebSearch 摘要看到（DEV Community 文章），未開過原文，列入未驗證；有一手對應的是 Chrome 指引的「inline script 緊接 meta」。
10. **把 hydration 指令當成萬用解**：Astro 的指令針對框架元件；純靜態島嶼不需要 hydration，反過來手寫 JS 圖表也不會因加上指令而自動延遲（後半句為我的推論，未見官方原文）。
11. **數字系統不一致**：同頁 `ar-EG` 數字是東阿拉伯、SVG 文字內又是拉丁數字，會讓讀者困惑（推論，無引文）。

---

## 五、未驗證／開不成

**開不成或內容為空**

- Material Design 雙向性頁面：https://m2.material.io/design/usability/bidirectionality.html 、https://m3.material.io/foundations/layout/understanding-layout/bidirectionality-rtl 、https://m2.material.io/go/design-bidirectionality ，WebFetch 回傳僅有標題（SPA 沒有內文）。因此「Material 稱圖表不鏡像、時間由右往左」只出現在 WebSearch 摘要，未驗證。
- Datawrapper 部落格 https://www.datawrapper.de/blog/mobile-friendly-tables 與 https://www.datawrapper.de/blog/tables-mobile/ ：404。
- https://web.dev/articles/baseline-in-action-dark-mode ：404。
- https://w3c.github.io/wai-mobile-intro/mobile/responsive-tables ：404。

**只在 WebSearch 摘要看到，未開過原頁**

- Datawrapper 文件稱 Mobile fallback 在小於 450px 的螢幕把每列變成卡片。（我開過的是部落格頁，只確認有 cards 選項，沒有看到 450px。）
- Adobe Spectrum、Mozilla Firefox RTL guidelines、Microsoft mirroring、AG Charts RTL 文件、PatternFly RTL handbook、W3C i18n 評論（Gantt／timeline）、兩篇 VIS RTL 論文：僅出現在搜尋結果，未開啟。
- DEV Community 關於主題閃爍、useEffect 造成閃爍的文章：未開啟，不屬一手來源。

**沒有查到一手來源的題目**

- 建置時預先聚合 vs 前端現算、大 JSON 拆檔與按需載入：沒有找到可引用的官方文章。
- 手機儀表板 16 段的收合與跳轉（錨點目錄、sticky 導覽）：除 NN/g 的 accordion 提示外沒有一手文章；FT、GOV.UK 對儀表板的文章沒有開到。
- GOV.UK 對寬表橫捲的做法：該頁沒提。
- 表格轉置（transpose）作為行動版做法：沒有一手來源。
- `scheduler.yield()` 的瀏覽器支援度：本次沒查。
- `content-visibility` 對 `<table>` 列的實際行為、與 Lighthouse 節點計數的關係：沒有官方說法，我的結論為推論。
- Astro 純 `.astro` 元件無 hydration、`client:visible` 對非框架 `<script>` 的替代做法：未見原文。
- `hi-IN` 在 MDN 頁沒有範例；`Intl.NumberFormat("ar")`（不帶國家）、`hi` 的實際輸出需在目標 runtime 實測。
- 東阿拉伯數字 vs 拉丁數字、天城文數字該用哪個：沒有找到 W3C 等單位的一手建議。
- Lighthouse 的最大 DOM 深度與最大子元素數的具體門檻：該頁未給數字，我不補記憶中的數字。
- 抽取工具（WebFetch 內建小模型）回傳的引句可能有標點差異；MDN logical properties 與 prefers-color-scheme 兩頁各只讀了前 100,000 字。

---

## 六、實際開過的網址清單（均擷取於 2026-12-05）

成功取得內容：

1. https://developer.chrome.com/docs/lighthouse/performance/dom-size
2. https://web.dev/articles/inp
3. https://web.dev/articles/content-visibility
4. https://docs.astro.build/en/concepts/islands/
5. https://docs.astro.build/en/reference/directives-reference/
6. https://web.dev/articles/virtualize-long-lists-react-window
7. https://www.nngroup.com/articles/mobile-tables/
8. https://design-system.service.gov.uk/components/table/
9. https://www.w3.org/International/questions/qa-html-dir
10. https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values （前 100,000 字）
11. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
12. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat
13. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat
14. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat
15. https://web.dev/articles/prefers-color-scheme
16. https://web.dev/articles/optimize-long-tasks
17. https://web.dev/articles/optimize-inp
18. https://web.dev/articles/dom-size-and-interactivity
19. https://www.w3.org/International/articles/inline-bidi-markup/
20. https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme （前 100,000 字）
21. https://www.w3.org/International/questions/qa-i18n
22. https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility （前 100,000 字）
23. https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dark-mode-toggle
24. https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html
25. https://www.datawrapper.de/blog/new-table-tool-barcharts-fixed-rows-responsive/
26. https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables
27. https://developer.chrome.com/docs/lighthouse/performance/total-byte-weight
28. https://www.nngroup.com/articles/dashboards-preattentive/
29. https://web.dev/articles/rendering-performance （內容與題目關聯弱，未採用為論據）

開了但無內文或 404：

30. https://www.datawrapper.de/blog/mobile-friendly-tables （404）
31. https://www.datawrapper.de/blog/tables-mobile/ （404）
32. https://material.io/design/usability/bidirectionality.html → https://m2.material.io/design/usability/bidirectionality.html （無內文）
33. https://m3.material.io/foundations/layout/understanding-layout/bidirectionality-rtl （無內文）
34. https://m2.material.io/go/design-bidirectionality （無內文）
35. https://web.dev/articles/baseline-in-action-dark-mode （404）
36. https://w3c.github.io/wai-mobile-intro/mobile/responsive-tables （404）

僅 WebSearch 結果（未視為已開）：RTL 鏡像、Datawrapper 行動表格、dark mode 閃爍三組搜尋。
