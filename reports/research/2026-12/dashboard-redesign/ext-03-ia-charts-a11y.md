# ext-03：儀表板資訊架構、圖表設計與可近用性原則（外部研究）

> 擷取日期：2026-12-05。研究員：外部研究（只做這一題，不提方案）。
> 取證說明：Shneiderman 1996 與 Few 2006、Few 子彈圖規格，是把 PDF 下載後用 `pdftotext` 讀全文，引句為逐字。其餘網頁以 WebFetch 讀取，引句為工具回傳的原文片段，個別引句可能經工具節錄；凡只看到搜尋摘要、沒親開頁面的，一律在「未驗證」節標明，正文不當一手證據用。
> 引句皆為原文語言，25 字以內。

---

## 一、題目範圍

### 1.1 要回答的問題

一個單頁、16 段由上往下堆疊、多語（13 種，含 RTL 與印地文）、深淺兩色主題的公開儀表板，在資訊架構、圖表設計、指標誠實與可近用性上，外部權威文件說了什麼，哪些原則適用、哪些有限制。

### 1.2 現況事實（只用來判斷適用性）

- 單頁 16 段堆疊；多數是大數字卡＋長條或表格；幾乎沒有趨勢線。
- 同一列卡片混用 GA 28 天、Search Console 7 天、Cloudflare 7 天。
- 「免疫」一詞對應四個不同定義的數字。
- 寫死色碼 212 處；一張 1,205 列全展開表格。
- 讀者四類：創辦人與維護者、貢獻者、研究者、好奇讀者。

### 1.3 研究邊界

- 不提設計方案；每項只記「原則內容、證據、落地與限制」。
- 五個面向：資訊架構；指標定義與誠實；公部門圖表指南；圖表可近用性；深淺主題配色。

### 1.4 一個先講的結構性張力

## Few 對 dashboard 的定義是「一屏」；Shneiderman 的 mantra 是先總覽再細節。Taiwan.md 現況是「16 段長捲動」，兩者並不直接相容。外部文獻給的是「總覽層要一屏、細節放下一層」，不是「把 16 段都塞進一屏」。見 2.1 的限制欄。

## 二、逐面向

### 面向 1：資訊架構

#### 1.1 Shneiderman 的 mantra（原始出處）

- 原則內容：1996 年 IEEE Symposium on Visual Languages 論文提出 Visual Information-Seeking Mantra：先總覽，再縮放與過濾，最後才是按需細節。論文同時列七個任務：Overview、Zoom、Filter、Details-on-demand、Relate、History、Extract。
- 證據：
  - 網址：https://webspace.science.uu.nl/~telea001/uploads/VACourse/Shneiderman96.pdf（下載後 pdftotext 全文；另有 UMD DRUM 條目 https://drum.lib.umd.edu/handle/1903/466）
  - 引句：「Overview first, zoom and filter, then details-on-demand.」（摘要與 §2 皆出現）
  - 引句：「Overview: Gain an overview of the entire collection.」
  - 引句：「Details-on-demand: Select an item or group and get details when needed.」
  - 引句（作者自限）：「But this is only a starting point」
  - 擷取：2026-12-05
- 落地：
  - 一頁分三層：頂部總覽（少量核心指標＋狀態）、中段按主題展開（可過濾的圖）、底部或抽屜放明細表。
  - 1,205 列表格屬 Details-on-demand 層：預設收合或分頁、可搜尋、可過濾，不是第一屏內容。
  - Overview 與 Details 之間要有清楚的入口（連結或展開鈕），而非靠讀者一路捲到底。
- 限制：
  - 該論文是 1996 年針對資訊視覺化介面（一維到樹狀網路資料）的分類，不是網頁儀表板規範；是設計動線的心智模型，不是驗收標準。
  - 論文自己說只是 starting point，不能當成「必須恰好三層」。

#### 1.2 Few：一屏、一眼可讀

- 原則內容：Few 2005/2006 的白皮書把 dashboard 定義為「一屏、可一眼監看」，並列 13 個常見陷阱。與本專案最相關者：#1 超出單屏、#2 缺乏脈絡、#3 過度細節或精度、#5 選錯呈現媒介、#6 無意義的變化（為了多樣而換圖型）、#9 資料排列不佳、#10 沒有有效強調重點、#12 濫用色彩。
- 證據：
  - 網址：https://www.perceptualedge.com/articles/Whitepapers/Common_Pitfalls.pdf（下載後 pdftotext 全文）
  - 定義：「A dashboard is a visual display of the most important information needed to achieve one or more objectives」
  - 一屏：「consolidated and arranged on a single screen so the information can be monitored at a glance.」
  - #1 理由：「Something critical is sacrificed when the viewer must lose sight of some data in order to scroll」
  - #1 的記憶負荷論據：「we can only hold a few chunks of information at a time in short-term memory」
  - #3：「dashboards should never display information that is more detailed or precise than necessary」
  - #5：「If you must read the numbers to determine how the slices of a pie chart relate」（接「you might as well use a table instead」）
  - #6：「consistency in the means of display whenever appropriate allows viewers to use the same perceptual strategy」
  - #9：「The most important data ought to be prominent.」
  - #12：「It is best to keep colors subdued and neutral, except when you are using color to highlight」
  - 擷取：2026-12-05
- 落地：
  - 「一屏」只約束總覽層。Few 自己說明單屏顯示「need not be comprehensive in and of itself」（原文），但「should provide an easy gateway」到更多資訊（意旨；原句為 "ideally should provide an easy gateway to any additional information"）。
  - 同類指標用同一種圖型（#6），16 段不必每段換一種視覺。
  - 數字取整（#3）：例如以 3.8M 而非 3,848,305。
- 限制：
  - 白皮書寫於 2005/2006 年，針對企業 BI 儀表板；「不准捲動」是針對即時監控場景。一個以閱讀與探索為主的公開頁面，可以捲動，但總覽仍應在首屏完成。這是我對適用性的判斷，不是 Few 原文。
  - Few 反對 gauge、反對圓餅；該文章中的 #5 是以圓餅為例，不是全面禁止。

#### 1.3 漸進揭露（progressive disclosure）

- 原則內容：把進階或少用的功能延後到次要畫面；先露最重要的幾項。
- 證據：
  - 網址：https://www.nngroup.com/articles/progressive-disclosure/
  - 引句（頁面摘錄）：設計「beyond two levels」通常可用性低（工具節錄的是文意，字面以頁面為準）；另有「Getting the split right is critical」之類的警告
  - 摘要重點：常用功能放前面；通往次要選項的路徑要明顯；層級限兩層；避免多條路通往同一個次要畫面
  - 擷取：2026-12-05
- 落地：
  - 總覽層→主題層→明細層恰好是兩次揭露；超過兩層就簡化。
  - 摺疊區標題要寫出裡面是什麼（例如「完整文章清單（1,205 筆）」），不是只寫「更多」。
- 限制：
  - NN/g 原文談的是功能與選項，不是資料表；把它延伸到資料明細是類比。
  - 摺疊內容若是多語站的重要資料，要確認搜尋引擎與螢幕閱讀器仍可讀取（原則上用 `<details>` 或可聚焦的按鈕，是工程判斷，非該文內容）。

#### 1.4 KPI 卡片配 sparkline、delta、比較基準

- 原則內容：單一數字沒有脈絡就沒有意義；要附目標、歷史或同期；要附一眼可判斷的狀態。
- 證據：
  - Few 2006 #2：「Compared to what? Is this good or bad? How good or bad? Are we on track?」（網址同 1.2）
  - Few 2006 #2：「providing one or more comparative measures, such as a target or some history」
  - Few 子彈圖規格（2013 修訂）：「support the comparison of the featured measure to one or more related measures」
    網址：https://www.telerik.com/docs/default-source/blogs-docs/bullet_graph_design_spec-pdf（Perceptual Edge 版權的規格 PDF，經 pdftotext 讀取）
  - 子彈圖定位：「developed to replace the meters and gauges that are often used on dashboards」
  - Tufte 對 sparkline：「a small intense, simple, word-sized graphic with typographic resolution」；「Placed in the relevant context, a single number gains meaning.」
    網址：https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/
  - 擷取：2026-12-05
- 落地：
  - 一張 KPI 卡至少三件事：現值、比較基準（上期或目標）、迷你趨勢；缺一要有明說理由。
  - 同列卡片的時間窗要一致，否則比較基準失去意義（見面向 2）。
- 限制：
  - 我沒有找到 Few 本人談 sparkline 的一手頁面（只有 Tufte 的定義頁，見未驗證）。
  - 四個定義不同的「免疫」數字，不是卡片設計能解決，是命名與定義問題（面向 2）。

---

### 面向 2：指標的定義與誠實

#### 2.1 單一綜合分數的風險

- 原則內容：綜合指標（composite indicator）把大量資訊壓成易懂數字，同時有方法上的困難，可能被誤讀或被操弄。
- 證據：
  - 網址：https://www.oecd.org/en/publications/composite-indicators-of-country-performance_405566708255.html（僅見搜尋結果摘要，我沒有親開該頁；OECD 兩個 handbook 頁面 WebFetch 回 403，JRC 的 PDF 下載失敗）
  - 摘要所述（未逐字驗證）：construction of composites suffers from many methodological difficulties，可能 misleading and easily manipulated。
  - 因此此項歸入未驗證，正文不作為一手引句。
- 落地（若日後驗證）：
  - 綜合分數旁必須同時列出組成項與權重；分數不能取代分項。
  - 若站上有「免疫力」一類綜合數字，需有一個定義頁（見 2.3）。
- 限制：OECD handbook 針對國家層級政策指標；套用到單站內容健康度屬類比。

#### 2.2 存量 vs 流量

- 原則內容：存量是某一時點的量，流量是一段時間的量；兩者單位不同，不能直接相加或比較。
- 證據：
  - 網址：https://en.wikipedia.org/wiki/Stock_and_flow（僅見搜尋摘要，未親開；屬二手百科，不是設計系統）
  - 摘要所述：stock 是特定時點的量；flow 是區間量。
  - 歸入未驗證。
- 落地：「文章總數」（存量）與「本週新增」（流量）要視覺上分組，不同列；卡片標題要含時間語詞（總計／近 7 天）。
- 限制：我沒有找到把「存量 vs 流量」寫進儀表板設計指南的一手文件；這條只是通用概念。

#### 2.3 比較基準與時間窗標示

- 原則內容：圖表標題講結論，副標題寫「統計量、地理範圍、時間區間」。
- 證據：
  - 網址：https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text
  - 引句：「The chart title should describe the main trend you want the chart to show to the user.」
  - 引句：「Use the chart subtitle to provide a specific description of the data used in the chart.」
  - 副標內容順序（頁面摘要）：統計量、地理涵蓋、時間期間
  - 英國 Analysis Function 同旨：標題講訊息，副標題講資料、地理與期間。網址：https://analysisfunction.civilservice.gov.uk/government-analytical-profession-resources/data-visualisation-charts/
  - 引句（Analysis Function）：「titles should be in the body of the page or document, as opposed to within the image.」
  - 擷取：2026-12-05
- 落地：
  - 每張卡片或圖都帶副標「來源 · 時間窗 · 更新時間」；同列混用 28 天與 7 天時，至少在卡內顯示窗長。
  - 標題寫成陳述句（結論），副標寫口徑，這與多語化相容（兩層字串）。
- 限制：這兩份是統計機構的靜態出版物規範；即時儀表板的「更新時間」屬 Few 的 #2 脈絡概念，不在 ONS 頁面內。

#### 2.4 「資料不足／不適用」怎麼表示

- 原則內容：單元格不得空白；用明確符號區分「沒收集、不適用、不可靠、機密、預估、暫定」。
- 證據一（英國政府種族事實與數據站 Data style guide）：
  - 網址：https://www.ethnicity-facts-figures.service.gov.uk/style-guide/data-style-guide
  - 引句：「There should not be any empty cells in charts, tables and data downloads.」
  - 符號：`!` 機密保留；`?` 樣本太小不可靠；`-` 未收集或不可得；`N/A` 不適用。系統自動加註腳。
- 證據二（Analysis Function 符號指南）：
  - 網址：https://analysisfunction.civilservice.gov.uk/policy-store/symbols-in-tables-definitions-and-help/
  - 引句：「We do not recommend using 'NA' to describe cells with no data.」（與證據一相左，見限制）
  - 建議簡寫（方括號）：[x] 不可得、[z] 不適用、[e] 預估、[c] 機密、[f] 預測、[p] 暫定。
  - 另：星號與劍號「hard to see and can be missed by screen readers」（頁面摘要，文意）。
  - 擷取：2026-12-05
- 落地：
  - 儀表板需自己定一組狀態：有值／預估／暫定／不可得／不適用，各配固定標記與一句說明，並在頁面一處列出圖例。
  - 數字取不到時，顯示標記而非 0 或空白；0 與缺值是不同事。
- 限制：
  - 兩份英國文件對 NA 的用法不一致（一個用 N/A 表示不適用，一個建議 [z]），可見這是各機構自己的約定，沒有單一標準；本站要自己定義並一致。
  - 這兩份針對表格與試算表；圖上的缺值（折線斷點）我沒有找到一手規範。

---

### 面向 3：公部門圖表指南

#### 3.1 英國 Analysis Function：data visualisation charts

- 原則內容：圖表對應統計關係；一張圖一個訊息；少用圓餅；不單靠顏色；標題置於正文；表格是合法替代；資料下載。
- 證據：
  - 網址：https://analysisfunction.civilservice.gov.uk/government-analytical-profession-resources/data-visualisation-charts/
  - 引句：「Use bar charts to show data ranked in ascending or descending order.」
  - 引句：「if several categories are a similar size, use a bar chart instead」
  - 引句：「If you expect a non-disabled user to read the data from the chart, give a table.」
  - 引句：「a well structured table can often be as powerful as a chart.」
  - 引句：「All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.」
  - 摘要：避免陰影、3D、粗格線；格線用淺灰；每圖至少一個標題，兩個為佳；在圖下提供可存取的資料下載，連結文字寫「Download the data for Figure 1」類的具體標籤。
  - 擷取：2026-12-05
- 落地：
  - 長條圖用於排名（本站多數圖已是長條，方向吻合）；趨勢用折線。
  - 每圖下方放「資料表」與「下載 CSV」連結。
- 限制：以靜態出版為主；沒有談互動、動畫、深色主題。

#### 3.2 英國 Analysis Function：圖表色彩

- 原則內容：圖形必要部分對白底及相鄰色至少 3:1；文字最好 4.5:1；類別最多約四類；折線超過兩條通常難以達到 3:1。
- 證據：
  - 網址：https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/
  - 引句：「all adjacent colours need at least a 3 to 1 contrast ratio.」
  - 引句：「We recommend a limit of four categories as best practice for basic data visualisations.」
  - 摘要：兩條以上折線難以滿足 3:1，改用小倍數、焦點圖或直接標籤；灰階列印也要看得出。
  - 深色模式：該頁沒有提到，設計為白底。
  - 擷取：2026-12-05
- 落地：同一張圖類別數上限 4；超過就改小倍數或直接標籤。
- 限制：只針對白底；深色主題要另找依據（面向 5）。

#### 3.3 ONS 服務手冊：data visualisation 區

- 原則內容：ONS 資料視覺化分「About、Guidance、Chart types、Colours、Build specifications」五部分；圖文規範有字數與格式約定。
- 證據：
  - 網址：https://service-manual.ons.gov.uk/data-visualisation/
  - 引句：「Conventions and considerations for anyone creating a chart or other type of visualisation for the ONS.」
  - 網址：https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text
  - 引句：「A chart alt text sentence should be between 100 and 200 characters and always end with a full stop.」
  - 引句：「Each chart must include the source of the data directly after the chart.」
  - 引句：「Always shorten and simplify excessively long category labels.」
  - 格式：alt 文字用「A [chart type] showing that [chart title].」；標題 15 字內，前置重點，主動語態。
  - 擷取：2026-12-05
- 落地：
  - 每圖固定三件：標題（結論）、副標（口徑）、alt（一句、點出結論）；來源緊貼圖後。
  - 標籤縮短，對 13 種語言（尤其德文式長詞、印地文）有直接價值。
- 限制：
  - ONS 的 Colours 與 Chart types 子頁我只看到入口頁，沒有逐頁讀。
  - 字數限制是英文字元數；中文、阿拉伯文、印地文要自己換算，原文不涵蓋。

#### 3.4 USWDS（美國政府）

- 原則內容：圖表簡單、不依賴互動才能懂；提供文字等價；SVG 圖搭配隱藏資料表。
- 證據：
  - 網址：https://designsystem.digital.gov/components/data-visualizations/
  - 引句：「Your audience shouldn't be required to interact with a visualization to understand its message.」
  - 引句：「It is important to use discrete, high contrast colors or textured fill.」
  - 摘要：折線圖 y 軸從零開始，除非明確標註；無法用高對比色時，用虛線樣式或不同資料點標記；螢幕閱讀器對 SVG 支援不佳，可提供 `usa-sr-only` 資料表並把圖設為 `aria-hidden="true"`，但複雜資料集未必足夠。
  - 擷取：2026-12-05
- 落地：
  - 「滑過才看到數字」不可作為唯一資訊路徑；主要訊息要直接印在圖上或圖旁。
  - 折線以線型＋端點標記區分。
- 限制：USWDS 該頁自己承認資料表替代對複雜資料不一定夠；它也不處理深色主題。

#### 3.5 GOV.UK Design System

- 狀態：GOV.UK Design System 本身沒有圖表元件；我沒有找到對應頁面，Analysis Function 就是英國政府圖表的對口文件。因此本節以 3.1–3.3 取代，不另引。

---

### 面向 4：圖表可近用性

#### 4.1 WCAG 2.2：1.4.1 Use of Color

- 原則內容：顏色不能是傳達資訊的唯一視覺手段。
- 證據：
  - 網址：https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  - 引句：「Color is not used as the only visual means of conveying information」
  - 頁面中的圖表例：Failure F13 描述「a chart that conveys information by color」，而文字替代未涵蓋顏色資訊。
  - 擷取：2026-12-05
- 落地：
  - 狀態（好壞、免疫程度）除顏色外要加文字、圖示或形狀；圖例顏色對應改為直接標籤。
- 限制：此頁沒有對「圖表」作獨立章節，只有 F13 一個失敗例。

#### 4.2 WCAG 2.2：1.4.11 Non-text Contrast

- 原則內容：理解內容所需的圖形部分，對相鄰色至少 3:1；若每個圖形都有可見標籤與數值，則該圖形不再是理解必需。
- 證據：
  - 網址：https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
  - 引句：「Parts of graphics required to understand the content」
  - 引句：「The lines should have 3:1 contrast against their background.」（折線圖例）
  - 頁面對圓餅圖：若每個扇形都有可見標籤與數值，扇形對比就不再是必需（頁面摘要，文意）。
  - 擷取：2026-12-05
- 落地：
  - 長條填色、折線、圖例色塊、格線用於定位的部分都要對背景 ≥3:1；直接在長條上印數值可降低對填色對比的依賴。
  - 格線若只是輔助且資訊已有標籤，可淡。
- 限制：「必需」的判定有主觀成分；稽核時要逐圖判斷。

#### 4.3 WCAG 2.2：1.1.1 Non-text Content

- 原則內容：非文字內容要有等價的文字替代；圖表屬複雜圖像，需短替代加長描述，必要時提供資料表。
- 證據：
  - 網址：https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  - 引句：「All non-text content that is presented to the user has a text alternative that serves the equivalent purpose」
  - 頁面對圖表（摘要）：短替代與長描述並用，可行時同時提供底層資料表。
  - 擷取：2026-12-05
- 落地：每圖：`figure` ＋ `figcaption`（結論）＋ 一句 alt ＋ 可展開資料表。
- 限制：長描述放哪裡由實作決定；該頁列出相鄰、連結或另置三種做法。

#### 4.4 WCAG 2.2：2.3.3 Animation from Interactions 與 prefers-reduced-motion

- 原則內容：由互動觸發的動態可被關閉；CSS `prefers-reduced-motion` 是被列為充分技術的做法。
- 證據：
  - 網址：https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
  - 引句：「Motion animation triggered by interaction can be disabled.」
  - 該頁把 `prefers-reduced-motion` 列為 sufficient technique（C39）。
  - 網址：https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
  - 引句：「minimize the amount of non-essential motion.」
  - MDN：`no-preference` 與 `reduce` 兩值；動畫可能「trigger discomfort for those with vestibular motion disorders」（文意）。
  - 擷取：2026-12-05
- 落地：
  - 長條生長、數字滾動、卡片進場等裝飾性動畫，在 `reduce` 下改為直接顯示終態。
  - 2.3.3 是 AAA；本站是否要達標由專案決定。
- 限制：WCAG 條款談的是「互動觸發」的動畫；頁面載入動畫是否算在內，要看另一條（2.2.2），我沒有讀該條，不在此下結論。

#### 4.5 Chartability

- 原則內容：Frank Elavsky 的圖表可近用性稽核框架；七原則 POUR+CAF（Perceivable、Operable、Understandable、Robust、Compromising、Assistive、Flexible）；共 50 項啟發式，其中 14 項為關鍵。
- 證據：
  - 網址：https://chartability.fizz.studio/
  - 引句：「These seven principles are used to focus explicitly on inclusive data experiences」
  - 14 項關鍵清單（取自 EU 資料視覺化指南對 Chartability 的整理）：https://data.europa.eu/apps/data-visualisation-guide/intermediate-accessibility-audit-with-chartability
    - Low contrast：「geometries and large text must have a contrast ratio bigger than 3:1 against background」
    - No table：「a table must be provided that contains a human-readable version of the data the chart is based on」
    - Data density is inappropriate：「data must be presented at an appropriate density」
    - 視覺不得有紅色閃爍的癲癇風險；僅靠滑鼠操作需另提供鍵盤；無標題／摘要／說明；小字（螢幕 12px 以下）；不尊重使用者樣式。
  - 擷取：2026-12-05
- 落地：把「14 項關鍵」當成稽核清單的起點，逐圖打勾。
- 限制：
  - 官方首頁沒有逐條列出 50 項；逐條文字在 workbook（我嘗試 /workbook 得到 404），所以細項以 EU 指南整理為準，屬二手轉述。
  - 「資料不足」在關鍵 14 項中沒有對應條目（EU 頁面明說 source does not include）。

#### 4.6 Datawrapper

- 原則內容：圖表作者可寫 alt、系統自動提供鍵盤導覽、提供「Get the data」連結、色盲模擬與自動檢查、深色背景的對比自動調整。
- 證據：
  - 網址：https://www.datawrapper.de/docs/how-we-make-sure-our-charts-maps-and-tables-are-accessible
  - 引句：「For every Datawrapper chart, map, or table, you can write alternative text descriptions that screen readers will read out.」
  - 引句：「Keyboard users can then use the arrow keys」（鍵盤使用者可用方向鍵在資料點間移動）
  - 該頁沒有提到圖樣填滿（patterns）或 reduced motion。
  - 擷取：2026-12-05
- 落地：這些是工具實作；可借其規格（alt、資料下載、鍵盤）寫驗收條目。
- 限制：Datawrapper 的 `/blog/accessible-data-visualization` 與 `/blog/colorblind-friendly-colors` 兩頁開不成（404）。

#### 4.7 Highcharts

- 原則內容：accessibility module 提供鍵盤導覽、螢幕閱讀器支援、資料表檢視。
- 證據：
  - 網址：https://www.highcharts.com/docs/accessibility/accessibility-module
  - 引句：「You are also able to navigate the chart with a keyboard.」
  - 該頁沒有談圖樣或 reduced motion（工具回報）。
  - 擷取：2026-12-05
- 落地：若不用 Highcharts，僅取「鍵盤、讀屏、資料表」三項作為對照。
- 限制：本站是 Astro 靜態輸出，未必使用該庫；文件頁內容簡短。

---

### 面向 5：深淺兩色主題下的圖表配色

#### 5.1 GitLab Pajamas：深淺兩套步階，各自驗 3:1

- 原則內容：同一調色盤，淺色介面與深色介面各取不同步階，並對各自底色驗證 3:1。
- 證據：
  - 網址：https://design.gitlab.com/data-visualization/color
  - 淺色：步階 500–950 對 `color.neutral.0`（#ffffff）達 3:1；序列色 500（低）到 950（高），數值越高越深。
  - 深色：步階 50–500 對 `color.neutral.950`（#18171d）達 3:1；序列色 500（低）到 50（高），數值越高越亮。
  - 引句（頁面摘錄）：「Every palette step is evaluated for 3:1 against」背景預設色（工具節錄，字面以頁面為準）
  - 相鄰元素：至少 1px 的間隙或邊框，以表面色分隔。
  - 色盲：序列同時交替色相與明度；成功／失敗不用紅綠，建議 green 500 搭 magenta 600（深色用 400）。
  - 非顏色提示：不單靠顏色；Pajamas 不支援圖樣填滿，因為「pattern fills … cognitive accessibility issues」（文意）。
  - 擷取：2026-12-05
- 落地：把圖表色定義成「語意 token × 主題」兩張表，每格都記錄對背景的對比值；主題切換只換 token，不換元件。
- 限制：GitLab 的選擇是「不用 pattern」；這與 USWDS「用 textured fill」相左，可見業界沒有共識（見第四節）。

#### 5.2 Carbon：類別與警示色分深淺，發散色不分

- 原則內容：類別與警示調色盤分別提供淺與深兩組；序列調色盤在深色主題反轉（最深色代表最大值→最亮色代表最大值）；發散色不分主題。
- 證據：
  - 網址：https://carbondesignsystem.com/data-visualization/color-palettes/
  - 引句：「diverging palettes do not differentiate between light and dark themes」
  - 頁面沒有給具體對比值，也沒談色盲（工具回報）。
  - 擷取：2026-12-05
- 落地：序列色在深色底的方向要反轉，否則「越高越暗」會讓重點消失。
- 限制：Carbon 頁面不提供對比比值，不能當作驗收的數字依據；只能當設計方向。

#### 5.3 Datawrapper：不是反相，是重新計算

- 原則內容：深色模式下每個元素對背景維持相同對比；文字與格線由演算法調整；自訂主題可指定深色版調色盤。
- 證據：
  - 網址：https://www.datawrapper.de/blog/dark-mode-for-embedded-visualizations
  - 引句：「the color contrast of each element against the background is always the same」
  - 引句（歐盟指南轉述）：Datawrapper「changes the colours of all elements on the chart in dark mode」，網址 https://data.europa.eu/apps/data-visualisation-guide/dark-mode
  - 擷取：2026-12-05
- 落地：「對比維持不變」可直接當驗收原則：每色在兩主題下對背景的對比值都記錄並 ≥3:1。
- 限制：部落格是產品說明，不是規範。

#### 5.4 英國 Analysis Function 的界線

- 該圖表色彩頁明說調色盤針對白底設計，沒有深色指引；因此本站深色主題的色彩不能只引 Analysis Function 為依據。

---

## 三、可直接當驗收清單的條目

每條一句，附出處（短網址，詳見第六節）。

1. 總覽層（首屏）只放少量最重要指標，明細（含 1,205 列表）預設收合或分頁。出處：Shneiderman 1996（webspace.science.uu.nl 的 Shneiderman96.pdf）；Few 2006（perceptualedge.com Common_Pitfalls.pdf）。
2. 摺疊或展開入口要寫明內容（例：「完整清單（1,205 筆）」），揭露層級不超過兩層。出處：nngroup.com/articles/progressive-disclosure/。
3. 同一列卡片使用同一時間窗；若不能，卡內必須顯示窗長。出處：Few 2006 #2（「Compared to what?」）與 ONS chart-text（副標含時間期間）。
4. 每個 KPI 都附比較基準（上期、目標或歷史）與迷你趨勢，缺哪一項需有理由。出處：Few 2006 #2；Few 子彈圖規格（telerik.com 的 bullet_graph_design_spec）；Tufte sparkline 頁。
5. 數字取整到讀者決策所需的精度。出處：Few 2006 #3。
6. 同類指標用同類圖型，不為變化而變化。出處：Few 2006 #6。
7. 每張圖標題寫結論，副標寫「統計量・範圍・時間」，來源緊貼圖後。出處：service-manual.ons.gov.uk/data-visualisation/guidance/chart-text。
8. 同一名詞只對應一個定義；有多個口徑就改名並在定義頁列出。出處：Few 2006 #2（脈絡）；此條的「改名」為本研究推論，非原文。
9. 缺值用明確標記並說明意義，不留空白、不用 0 代替；標記集合在頁面一處列出。出處：ethnicity-facts-figures.service.gov.uk/style-guide/data-style-guide；analysisfunction.civilservice.gov.uk 的 symbols 頁。
10. 不單靠顏色傳達狀態，加文字、形狀或線型。出處：WCAG 1.4.1（w3.org/WAI/WCAG22/Understanding/use-of-color.html）；USWDS data-visualizations 頁。
11. 傳達資訊的圖形（長條、折線、圖例色塊）對相鄰色及背景 ≥3:1。出處：WCAG 1.4.11（non-text-contrast.html）；Analysis Function 色彩頁。
12. 每圖有一句 alt（100–200 字元量級，可換算為各語言），並附可展開資料表與資料下載連結。出處：WCAG 1.1.1（non-text-content.html）；ONS chart-text；Analysis Function 圖表頁。
13. 單張圖的類別色不超過 4 種；折線超過 2 條改用小倍數或直接標籤。出處：Analysis Function 色彩頁。
14. 主要訊息不依賴滑過或點擊才出現。出處：USWDS 頁（「Your audience shouldn't be required to interact…」）。
15. 圖表可用鍵盤導覽，且不覆蓋使用者的樣式設定。出處：Chartability 關鍵 14 項（EU 指南整理頁）。
16. 裝飾性動畫在 `prefers-reduced-motion: reduce` 下關閉。出處：MDN 該 media feature 頁；WCAG 2.3.3 Understanding 頁。
17. 圖表色定義為「語意 token × 主題」；兩主題各自驗證對背景 ≥3:1，不用反相。出處：design.gitlab.com/data-visualization/color；datawrapper.de/blog/dark-mode-for-embedded-visualizations。
18. 序列色在深色主題的方向要反轉（高值更亮）。出處：carbondesignsystem.com/data-visualization/color-palettes/。
19. 相鄰色塊以 ≥1px 的底色間隙或邊框分隔。出處：design.gitlab.com/data-visualization/color。
20. 顏色不得寫死於元件；所有圖表顏色出自單一 token 來源。出處：本條為本研究由 5.1、5.3 推出的實作條件（兩份文件談的是調色盤分主題，沒有一句原文寫「禁止寫死」）；與 212 處色碼現況直接相關。

---

## 四、常見失敗或反例

- 一屏 vs 捲動：Few 把「超出單屏」列為頭號陷阱（#1）；長捲動頁面若沒有總覽層，就是此陷阱的典型。
- 沒有脈絡的大數字：Few #2 以 $736,502 為例，「Compared to what?」是它的核心問句。
- 不同色代表無意義的差異：Few #12 的例子是每條長條各一色；本站「每段各自上色」若無語意，同理。
- 為了變化而變化：Few #6，「variety gone amok」（原圖說明為 Figure 9 的 dashboard 例）。
- 圓餅必須讀數字才懂：Few #5；Analysis Function 也說類別接近就改長條。
- 把紅綠當好壞：Few #12 提到色盲比例（約男 10%、女 1%）；GitLab 建議改 green 與 magenta。
- 多條折線：Analysis Function 指出超過兩條通常無法達 3:1。
- 圖樣填滿的歧見：USWDS 建議「textured fill」，GitLab 因認知可近用性疑慮不支援 pattern；沒有共識，需專案自己決定並測試。
- 缺值寫法不一：ethnicity-facts-figures 用 `-`、`N/A`，Analysis Function 建議 `[x]`、`[z]` 並反對「NA」，兩份英國文件都不同。
- 把 SVG 圖當唯一內容：USWDS 提醒讀屏對 SVG 支援不佳，需隱藏資料表；且承認複雜資料集不一定夠。
- 深色背景直接反相：歐盟 Chameleon 論文與 Datawrapper 都反對簡單反相（前者僅見搜尋摘要，見未驗證）。
- 白底調色盤直接搬到深色底：Analysis Function 的調色盤只為白底驗證；GitLab 則分深淺兩套步階。

---

## 五、未驗證／開不成

### 5.1 開不成

- https://www.datawrapper.de/blog/accessible-data-visualization：404。
- https://www.datawrapper.de/blog/colorblind-friendly-colors：404。
- https://chartability.fizz.studio/workbook：404（逐條 50 項啟發式原文沒看到）。
- https://www.oecd.org/en/publications/handbook-on-constructing-composite-indicators-methodology-and-user-guide_9789264043466-en.html：403。
- https://knowledge4policy.ec.europa.eu/sites/default/files/jrc47008_handbook_final.pdf：下載得到的不是有效 PDF（pdftotext 報錯）。
- https://m2.material.io/design/usability/bidirectionality.html：只回傳標題，沒有內文，無法取得 RTL 圖表鏡像規範。
- https://primer.style/product/getting-started/design/data-visualization/：該頁沒有資料視覺化內容。

### 5.2 只看到搜尋摘要，沒有親開頁面（正文未作一手證據）

- OECD「composite indicators 可能誤導、易被操弄」：僅來自 OECD composite-indicators-of-country-performance 頁的搜尋摘要。
- 存量／流量定義：僅來自 Wikipedia Stock_and_flow 的搜尋摘要；未找到儀表板設計指南談這一點。
- Chameleon（arXiv 2512.00516）談深色模式色盤適配、不用反相：僅搜尋摘要。
- American Express、Wikimedia Codex、Apple HIG 的深色或資料視覺化頁：只出現在搜尋結果，未開。
- Tufte 的 sparkline：已開頁，但 Few 本人談 sparkline 的一手頁沒找到。

### 5.3 沒有找到或沒有查證的題目

- 「倒金字塔」（inverted pyramid）寫作結構：本輪沒有取得一手來源。
- 「KPI 卡片配 delta」的專門設計系統規範：沒找到一份明確寫 delta 呈現規則（箭頭、顏色、正負）的設計系統頁。
- 圖表在 RTL 語言下的鏡像規範（時間軸方向、數字方向）：沒有取得一手來源。這對阿拉伯文版很關鍵，仍是缺口。
- 印地文等字體對長標籤與數字顯示的影響：沒有取得一手來源。
- Highcharts 與 Datawrapper 對 patterns、reduced motion 的處理：兩頁都沒寫（工具回報），不代表產品沒有，但沒有證據。
- WCAG 2.2.2 Pause, Stop, Hide（自動更新或自動播放內容）：沒讀，未下結論。
- GOV.UK Design System 本身沒有圖表元件，故未引用。
- ONS Colours 與 Chart types 子頁：只讀了入口頁。

### 5.4 對 WebFetch 引句的提醒

## WebFetch 由小模型從頁面抽取，個別引句可能是節錄或改寫。本檔標「頁面摘錄／文意」者尤其如此，正式放進規範前應回頁面核字。Shneiderman、Few 白皮書、Few 子彈圖規格三者為 pdftotext 全文逐字，可信度較高。

## 六、實際開過的網址清單

成功讀到內容：

1. https://webspace.science.uu.nl/~telea001/uploads/VACourse/Shneiderman96.pdf（pdftotext 全文）
2. https://www.perceptualedge.com/articles/Whitepapers/Common_Pitfalls.pdf（pdftotext 全文）
3. https://www.telerik.com/docs/default-source/blogs-docs/bullet_graph_design_spec-pdf（Few 子彈圖規格，pdftotext）
4. https://analysisfunction.civilservice.gov.uk/government-analytical-profession-resources/data-visualisation-charts/
5. https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/
6. https://analysisfunction.civilservice.gov.uk/policy-store/symbols-in-tables-definitions-and-help/
7. https://service-manual.ons.gov.uk/data-visualisation/
8. https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text
9. https://www.ethnicity-facts-figures.service.gov.uk/style-guide/data-style-guide
10. https://designsystem.digital.gov/components/data-visualizations/
11. https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
12. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
13. https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
14. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
15. https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion（讀前 100,000 字元）
16. https://chartability.fizz.studio/
17. https://data.europa.eu/apps/data-visualisation-guide/intermediate-accessibility-audit-with-chartability
18. https://data.europa.eu/apps/data-visualisation-guide/dark-mode
19. https://www.nngroup.com/articles/progressive-disclosure/
20. https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/
21. https://www.highcharts.com/docs/accessibility/accessibility-module
22. https://www.datawrapper.de/docs/how-we-make-sure-our-charts-maps-and-tables-are-accessible
23. https://www.datawrapper.de/blog/dark-mode-for-embedded-visualizations
24. https://design.gitlab.com/data-visualization/color
25. https://carbondesignsystem.com/data-visualization/color-palettes/

開過但沒有可用內容或失敗：

26. https://www.cs.umd.edu/~ben/papers/Shneiderman1996eyes.pdf（掃描影像 PDF，無文字層）
27. https://www.datawrapper.de/blog/accessible-data-visualization（404）
28. https://www.datawrapper.de/blog/colorblind-friendly-colors（404）
29. https://chartability.fizz.studio/workbook（404）
30. https://www.oecd.org/en/publications/handbook-on-constructing-composite-indicators-methodology-and-user-guide_9789264043466-en.html（403）
31. https://knowledge4policy.ec.europa.eu/sites/default/files/jrc47008_handbook_final.pdf（非有效 PDF）
32. https://m2.material.io/design/usability/bidirectionality.html（無內文）
33. https://primer.style/product/getting-started/design/data-visualization/（無資料視覺化內容）

僅出現於搜尋結果（未親開）：Wikipedia Stock_and_flow、OECD composite-indicators-of-country-performance、arXiv 2512.00516、American Express、Wikimedia Codex、Apple HIG dark mode。
