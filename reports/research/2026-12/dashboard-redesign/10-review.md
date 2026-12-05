---
title: '/dashboard 改版研究：審稿意見'
date: 2026-12-05
status: 原檔
reviewer: '乾淨脈絡審稿人，未參與寫作'
target: 'reports/design-dashboard-redesign-2026-12-05.md（HEAD b832f3b4a1，加上審稿時工作樹裡作者對 §2.4 同期對照一行的改動）'
---

# 審稿意見

## 一、總評

報告的骨架站得住：數字大多對得回來（五十多個抽查點裡，GA、效能、孢子、免疫、分頁數、檔案數、外部引文都對），「先定義數字、再談版面」的主張也有道理。但有四處會誤導決策：把一個刻意的設計（CI 不點警報燈）寫成漏洞；說器官分數「沒有歷史可畫」，實際 git 裡有三百多筆；把創辦人明令的預設淺色寫成待修缺陷；風險章漏掉會被第 0、2 期直接弄壞的讀者。另有一個數字範圍寫錯（驗收表 628–20,589px）、翻譯口徑的成因講錯、「十七處」混進不是數字對不上的項目。方案三的檔案量只算單期，累計超過報告自己引用的 50 檔紅線。

必改共十條，建議改十三條。

## 二、必改

### 必改 1：「唯一的紅燈在線上消失」把刻意設計寫成漏洞，並漏掉公開曝光的決定

- 位置：§2.5 第 3 處；第 0 期「警報」條；§7 指標「線上與本機警報一致」；決定表缺題。
- 問題：
  1. `generate-dashboard-alerts.mjs` 的註解白紙黑字寫著設計意圖：「沒有 key 的機器（CI、貢獻者）與連不上都不亮，『量不到』不等於『壞了』」。這是作者當時為了避免 CI 誤報而做的選擇。報告沒提這段，讀者會以為是無人發現的漏洞。報告要主張的其實是「這個選擇違反 #85，因為頁面沒有第三種狀態」，這個主張成立，但要把原設計講出來並說明為何要推翻。
  2. §7 的目標「一致，或線上明示『CI 檢查不到』」前半句做不到：CI 沒有 Resend key，所以線上永遠不可能跟本機一致。只有後半句可驗收。
  3. 這盞紅燈的內容是「對外通道 resend 的憑證不能用（服務拒絕這把 key：This API key is suspended）」，要創辦人到服務後台處理。把它搬到公開頁，等於公開寫出「寄信金鑰被停用」。灰燈「CI 檢查不到」沒問題，但「要不要把本機才看得到的憑證類警報公開」是創辦人的決定（對外溝通與資安姿態），決定表沒有這題。
- 證據：
  - `sed -n 439,441p scripts/core/generate-dashboard-alerts.mjs` 輸出：`// 才撞到。這裡每次 prebuild 轉發 outbound-channel-check.py 的讀數：服務明確拒絕才亮燈。沒有 key 的機器（CI、貢獻者）與連不上都不亮，「量不到」不等於「壞了」。`
  - `python3 scripts/tools/outbound-channel-check.py --json` 輸出：`{"channels": [{"channel": "resend", "status": "dead", "http": 403, "errorName": "suspended_api_key", ...}]}`，今天仍是 dead。
  - 本機 `public/api/dashboard-alerts.json`：count 6，含 `outbound-resend-dead red`；線上 `curl -s https://taiwan.md/api/dashboard-alerts.json`：count 5，全黃。這部分報告說對了。
- 建議改法：§2.5 第 3 處改寫為「CI 沒有憑證，設計上不點這盞燈（原註解的理由是『量不到不等於壞了』），但頁面因此無法區分『沒事』與『沒檢查』」。§7 把第一句目標拿掉，只留「線上對憑證類檢查顯示灰燈」。決定表加一題「憑證類警報要不要在公開頁露出，露出到什麼細節」，推薦預設為公開頁只顯示「有 N 項檢查在 CI 無法執行」，細節留在本機。

### 必改 2：「想畫趨勢也沒有歷史可畫」不成立，git 裡有三百多筆快照

- 位置：§2.6 末段；決定表第 4 題乙案「需要每日快照（第 1 期）」；第 1 期「每日快照」條；第 2 期「14 天迷你趨勢線（流量先有，其他等第 1 期快照累積）」。
- 問題：這些 JSON 本身就進 git，每天由 refresh 流程 commit，歷史已經存在。報告要求「從第 1 期起開始累積」，其實可以用 `git log -p` 或 `git show <commit>:public/api/...` 一次回填，第 2 期不必等。需要補一句的是口徑漂移（免疫量尺 7/10 重建過，翻譯加過 metadata_stale），回填的序列要標斷點。
- 證據（`git ls-files public/api | grep dashboard` 確認 15 支都在版控，下列為各檔提交次數與首次提交日）：
  ```
  vitals 365 2026-03-28   organism 366 2026-03-28   translations 334 2026-03-28
  immune 232 2026-05-16   spores 411 2026-04-18      alerts 225 2026-06-10
  ```
- 建議改法：§2.6 改成「只有流量有現成日序列，其餘有 git 歷史，可回填，但口徑有斷點」。第 1 期把「每日快照 append」改成「回填腳本＋之後每日 append」，第 2 期趨勢線不必等。順手重新估第 1 期檔數。

### 必改 3：把「淺色預設」寫成缺陷，其實是創辦人明令

- 位置：§1 不在範圍條（「全站深色模式跟不跟系統設定，這頁只是受害者之一」）；§2.7 末段第 3 條；§3.4 深色模式條；盤點原檔 §1 方法註記。
- 問題：`HeadInlineScripts.astro` 寫明預設淺色，附創辦人原話「全部網站都預設用亮色模式 除非特別切換暗色模式」；而且有 `auto` 選項，選了就跟系統。所以「不跟系統設定」不完全對，「第一次來、系統設深色的人看到淺色頁」是刻意結果。報告把它列成發現，並拿 web.dev 的建議對照，讀者會以為是待修缺陷。
- 證據：`sed -n 123,135p src/components/HeadInlineScripts.astro`：`// Default = light（哲宇明確要求：「全部網站都預設用亮色模式 除非特別切換暗色模式」）` 與 `saved === 'auto' ? (prefersDark ? 'dark' : 'light') : 'light'`。
- 建議改法：三處都改成「全站預設淺色是創辦人決定，讀者可在設定選『跟隨系統』。這頁不處理」。盤點原檔 §1 的「不跟系統」也要改。§3.4 外部做法可保留，標「與本站決定不同，僅供參考」。

### 必改 4：風險 1 自相矛盾，且漏掉會被弄壞的讀者

- 位置：§8 風險 1；第 0 期「頂層 `totals` 改名或標視窗」；第 2 期「`dashboard-articles.json` 拆成摘要與明細兩支」。
- 問題：風險 1 立下「只能新增欄位，不改舊欄位」，第 0 期與第 2 期卻都改舊欄位或拆舊檔。讀者清單也不全：
  - `cli/`（npm 套件 `taiwanmd` 0.8.1）的 `random.js`、`quiz.js`、`list.js` 等共 10 處讀 `dashboard-articles.json`；`stats.js`、`organs.js` 讀 vitals 與 organism。
  - `workers/mcp/src/index.js` 執行期 fetch 線上 `dashboard-organism.json`。
  - `.claude/skills/twmd-spore-pick`、`scripts/tools/article-depth-audit.py`、`scripts/core/lib/dashboard-media.mjs` 讀 articles。
  - Muse 現況鏡（2026-09-05 那份報告）引用的「流量 84,386」就是頂層 `totals.activeUsers`，改名會弄壞 Muse。
  - 前端自己：`analytics.js:188` 是 `ga.totals || data.totals`，頂層 totals 是它的後備。
  - `scripts/tools/counts-drift-lint.py` 的 `check_dashboard_json` 會數 `public/api/dashboard-*.json` 的檔案數並對 `docs/pipelines/DASHBOARD-PIPELINE.md` 的宣稱。新增 `dashboard-metrics.json` 會讓這條 lint 報漂移。
  - 報告全篇沒提 `docs/pipelines/DASHBOARD-PIPELINE.md`（canonical，寫 8 器官、5 JSON、11 section，已落後現況），改版必須同步它。
  - 測試四支：`tests/dashboard-*.test.mjs`、`tests/test_dashboard_immune_review_split.py`。
- 證據：
  ```
  grep -n "dashboard-articles" cli/src/commands/*.js | wc -l   → 10
  sed -n 188p src/scripts/dashboard/analytics.js               → const t = ga.totals || data.totals || {};
  grep -n "dashboard-\*.json\|glob" scripts/tools/counts-drift-lint.py → line 110
  grep -n "流量 84,386" reports/muse-dashboard-optimization-2026-09-05.md → line 36
  ```
- 建議改法：風險 1 補上述讀者表。頂層 `totals` 一律不改名，另加 `window` 欄位，或在新檔給明確命名，舊欄位標棄用。articles 拆檔改成「新增 `dashboard-articles-summary.json`，舊檔保留」。第 1 期工作清單加「改 DASHBOARD-PIPELINE.md 與 counts-drift-lint 的對賬」。CLI 與 MCP worker 是獨立部署（npm 發版、wrangler deploy），要列為獨立成本。

### 必改 5：「十七處對不起來的數字」是一把混了四種東西的尺

- 位置：標題 description、§2.5、第 0 期第一條、§7「17 處 → 0」、方案比較表第一列。
- 問題：盤點 §6 的 A 到 Q，實際可分成：
  - 兩個口徑對不上的數字（A、B 的 59 對 16.3、C、D、E、G、H、I、K、P）。
  - 不是數字對不上：F（空面板與週次跳號）、N（巴別塔失敗無警示）、O（警報漏燈）、Q（指令露在頁面）、M（孤兒鍵顯示超過 100%）。
  - 自己標「待查」的：L（盤點寫「待細查」，後補查才確認是舊教訓）。
  - 站不太住的：B 的「四個數」裡 16.3% 與 16%（196/1204 = 16.28）是同一個量，只差進位。真正的問題是標籤「免疫力」配到人工審閱率，而「免疫系統 59」是另一個綜合分數。J 的 Taiwan 13,419,841 所在區塊標題就寫「邊緣流量地理（近 7 天）」，單位問題沒盤點寫得嚴重。
    所以「17 處」當成基線與驗收數（「17 → 0；lint 擋新增」）不合適：數字依盤點者的分法而定，lint 沒辦法機械判斷「兩個數字口徑對不上」。
- 證據：`sed -n 336,352p live-page-text-2026-12-05.txt`：人工審閱 `16%` `196 / 1204`；`python3 -c "print(196/1204)"` = 0.1628。`curl` 線上 vitals：`humanReviewedPercent 16.3`。
- 建議改法：不要用「十七處」當計數單位。改成「三類問題」：標籤與量不符（B、C、D）、時間窗與口徑不明（A、G、H、I）、空狀態與沒警示（F、N、O），其餘列為雜項。§7 把「17 → 0」換成可機械檢查的條件，例如「每個顯示名稱唯一對到一個登記簿 id」。

### 必改 6：翻譯口徑的成因講錯，且漏掉「(-5)」

- 位置：§2.5 第 2 處；第 0 期「翻譯口徑對齊」。
- 問題：報告說「93.7% 是 1,130 篇最新除以 1,206（各狀態加總，比中文多 2 篇）」。1,206 不是各狀態加總的衍生值，而是 `knowledge/_translation-status.json` 的 `_meta.totalZh`（中文文章數，狀態檔算出 1,206），產生器用它當分母；而 vitals 與前端用的 `articles.length` 是 1,204。兩邊差 2 的原因才是 bug 候選，報告只說「比中文多 2 篇」，沒追原因。照報告的描述去「對齊」，會改錯地方。另外，頁面同一格還顯示扣除額 `(-5)`（只算 missing），而 1,204 − 1,144 = 60，這是第四個口徑，報告沒列。
- 證據：
  ```
  sed -n 977,1003p scripts/core/generate-dashboard-data.js
    → const totalZh = s.total_zh || articles.length; total = fresh+metadataStale+stale; freshPct = fresh/totalZh
  python3: json.load(open('knowledge/_translation-status.json'))['_meta']['totalZh'] → 1206
  curl 線上 dashboard-translations.json en: fresh 1130 metadataStale 57 stale 14 missing 5, total 1201, freshPct 93.7
  Playwright 開 https://taiwan.md/ja/dashboard/（14:08 更新後）：「94.5% English 完整最新 1153 / 1204 (-5)」
  ```
- 建議改法：§2.5 第 2 處改寫為「分母用中文檔的狀態檔計數 1,206，頁面其他處用 1,204，差 2 篇原因待查；『完整最新』分子有兩種（fresh 或 fresh+stale）；『-5』只算缺譯」。第 0 期先加一條「查出 1,206 與 1,204 差在哪兩篇」。

### 必改 7：驗收表第 5 列的基線範圍寫錯

- 位置：§7 表格「找得到」列，「628–20,589px」。
- 問題：六題的位置依序是 14,138、4,231、16,369、1,406、22,905、20,589。範圍應是 1,406–22,905px。628 是生命徵象段的位置，不是任何一題的答案位置；最大值漏了第 5 題（下一步，22,905）。
- 證據：`live-metrics-2026-12-05.txt` 的 secs：vitals top 628、registry 1406、translation 4231、ops-status 14138、analytics 16369、supporters 20589、next-steps 22905。
- 建議改法：改成「1,406–22,905px」。另外「我可以做什麼貢獻」的答案放在「下一步」段是作者的判斷，改版前沒有人實測過，可在驗收說明裡註明。

### 必改 8：方案三的檔案量只算單期，累計超過 50 檔紅線

- 位置：決定表第 1 題成本欄；§4 方案三；§4 比較表「§自主權邊界 >50 檔」列；§5 理由 3。
- 問題：第 0 期 12–18、第 1 期 10–15、第 2 期 20–30、第 3 期 10–15，加總 52–78 檔，不含第 4 期。報告列「每期 10–30 檔，不碰」，並用它跟方案二的 90–130 檔對照，但方案一只要 25–35 檔。方案三實質是「方案一（第 0、2 期）再加一份登記簿（第 1 期）與報告庫（第 3 期）」，總量比方案一大。MANIFESTO 的 >50 檔紅線是看一次重構的範圍，拆成四期回避不了。這是報告自己指出的「§自主權邊界」，不能對自己放寬。
  同時，方案一被寫成「沒有防止再長的機制」，是因為定義上排除了登記簿。方案一加一份登記簿一樣可行，兩案真正的差別只是「登記簿要不要在重排前做」。方案二的 13 倍則來自本專案「每個語系一支 5 行殼」的慣例，這個前提報告應該講明，否則讀者以為是實質工作量。
  可逆性「高」也偏樂觀：新增公開 `dashboard-metrics.json`，加上 `llms.txt`、MCP、CLI 都指到它，一旦有人依賴就不能撤，跟報告用來扣方案二分的「路由一開就有外部連結」是同一種性質。
- 證據：`ls src/pages/en/dashboard.astro && cat`，內容 5 行 `<DashboardTemplate />`；決定表成本欄與 §6 各期檔數（上列加總）。
- 建議改法：決定表成本欄寫成「三：四期累計約 52–78 檔（第 4 期另計）」，並在 §8 說明「分期不是迴避紅線的理由，第 1 期開始前事先回報創辦人」。比較表新增一欄「方案一＋登記簿」，或在方案一壞處加一句「也可搭配登記簿，差別是順序」。方案二的成本欄寫「約 78 支 5 行殼＋模板與字串」。

### 必改 9：13 語系沒有被實際檢視，成本與風險都低估

- 位置：§4 比較表「13 語系成本」列；決定表第 3 題；§8 風險 7；§2 全篇只量中文頁。
- 問題：前端腳本裡有 170 處 `isEn ? '…' : '…'`，只有中文與英文兩版。其他十一個語系的頁面，靜態標題會翻，JS 渲染的標籤、時間字串、翻譯卡片仍是中文。報告所有截圖與頁面文字只拍中文版，沒發現這件事，所以寫出「13 語系成本只有新字串」（方案一、三）是錯的：每個新卡片、每個既有卡片要真正在 13 語系可用，要先把 170 處三元式搬進字串表。決定表第 3 題的「約 40 條 × 13 語系」也沒計入這筆。
- 證據：
  ```
  grep -c "isEn" src/scripts/dashboard/*.js → 合計 170
  Playwright locale=ja-JP 開 https://taiwan.md/ja/dashboard/ ，#vitals 文字：
    「資料更新 2026-12-05 14:08 (3 分鐘前)」「13 語言」「English 完整最新」「1153 / 1204」
  ```
  同日 `reports/design-dashboard-status-section-2026-07-24.md:102` 明寫營運狀態段「zh/en 雙語（沿 isEn 模式）」，是既定做法。
- 建議改法：§2 新增「2.9 十三語系現況」，列出各語系 JS 渲染段哪些仍是中文（至少抽 ja、ar 兩種，ar 順便驗 RTL）。第 0 期加「把 isEn 三元式搬進 `src/i18n/dashboard.ts`」，並重估檔數與字串量。決定表第 3 題的成本欄跟著改。

### 必改 10：驗收指標有三項是替身指標（REFLEXES #82）

- 位置：§7 表格。
- 問題：
  - 「有單位、時間窗、來源、新鮮度的數字比例，目標 100%（登記簿必填）」：必填欄位填滿就是 100%，量的是「欄位有沒有填」，不是「數字有沒有被讀者看懂」。基線還寫「未量」，與目標之間沒有任何可能失敗的路徑。
  - 「dashboard JSON 有 schema 與欄位說明的比例」：同理，量「有沒有 schema 檔」，沒有量任何人或機器因此讀對。基線 0／15 的分母也對不起來：`ls public/api/dashboard-*.json | wc -l` 是 16，加上 `contributors.json` 是 17。
  - 「有資料表替代的圖表比例」「段落層級事件」：量存在，不量有用。
  - 「六題任務測試」用捲動距離當「找得到」的代理，沒有真人，也沒有「答對率」。
    報告前面大量引 #82，驗收卻犯同一條。
- 證據：`ls public/api/dashboard-*.json | wc -l` = 16。`grep -n "0／15" 報告`：§7 一行，盤點原檔沒有出處。
- 建議改法：每個替身指標配一個對本體的量。例如：登記簿欄位「定義」改成抽樣十個數字，請一位沒看過這頁的人說出每個數字量什麼，答對率當指標；JSON schema 改成「用 schema 驗證線上檔，通過率」；六題任務加「找到且答對」。分母 0／15 改成實數並註明算法。

## 三、建議改

1. **機器讀者的規模沒有量測。** §2.4 與 §5 理由 2 說「機器讀者每天都在讀」，但清單裡的讀者（wake-context、意識快照、週體檢、MCP、首頁建置）幾乎都是專案自己的流程。外部機器讀者是否存在、多少，沒有查 Cloudflare 對 `/api/dashboard-*.json` 的請求數。建議補一次查詢，否則理由 2 的前提是推測。
2. **§5 理由 2「一個月約一百人」。** GA 查的是 100 次瀏覽、74 人。風險 4 寫「約一百次瀏覽」才對。用我自己跑的 `ga-query.py`：近 28 天 `/dashboard/` 100 次、74 人、2,690 秒（與報告相符）。
3. **第 4 期的判準事實上不可達。** 8 週約 200 次瀏覽（還含機器與開發流量），分到十六段沒有統計意義。風險 4 承認了，但決定表仍把「子頁等數據證明有人用再拆」當一個活的選項。建議直接寫「以創辦人與維護者實際使用為準，數據只當參考」，或把第 4 期改成「創辦人到時決定」。
4. **登記簿要說明方向，否則違反 #17／#24。** 報告把定義、算式、來源都放進登記簿，同時各產生器仍各自計算。若登記簿只是描述，算法仍在 A、定義在 B，正是 #24 的共同祖先「規則在 A 定義算法在 B 複寫」。要講清楚是「登記簿驅動產生器」還是「產生器輸出時順便寫登記簿」，並建議後者從一支產生器試做。
5. **第 0 期先決定了定義，登記簿卻要在第 1 期才建。** 「翻譯口徑對齊」「品牌詞改分母」「已驗證改名」都是在決定「這個名詞算什麼」，是創辦人層級的口徑決定，決定表沒有，順序上也先於登記簿。建議把這三項併入第 1 期，或在決定表加一題「翻譯、免疫、已驗證各採哪個口徑」。
6. **lint 只能擋 id 重複，擋不了「同一個詞配兩個量」。** 免疫的四個數在登記簿裡會是四個不同 id。要加一條「顯示名稱唯一」，才擋得到 B、C。
7. **GA、Search Console、Cloudflare 的視窗不齊，連報告自己的「7 天」都不是 7 天。** `searchConsole7d` 是 11-27 到 12-03（7 天），`cloudflare7d` 是 11-27 到 12-04（8 天）。§2.5 第 5 處只說三種視窗，可以補一句「連同標 7 天的兩種也差一天」，這正是需要登記簿「時間窗」欄存起訖日而不只存天數的實例。
8. **「頂層 totals」沒有查出它是什麼。** 盤點 I 說「沒標視窗」，沒有說明 84,386 對應哪一段。看 `generate-dashboard-analytics.py` 只有 `ga.totals` 一支寫出，頂層是舊快取路徑的殘留，報告若查出來可以直接建議「刪或標舊」，不用先猜。
9. **12-05 wake-context 的 counts-drift「56 處有 50 處對不上」是弱證據。** 我重跑 `counts-drift-lint.py`，其中大量是「本機 vitals 1,199 對線上 1,204」這類本機落後，並非文件裡的寫死數字腐爛。不能拿來類比 OWID 敘事頁落後。
10. **決定表漏題。** 另需創辦人決定：憑證類警報公開與否（必改 1）；翻譯、免疫、已驗證各採何口徑（建議 5）；第 2 題乙案的排除清單（現寫「先定排除清單」，但推薦預設已先選乙，順序倒了。排除清單沒定，就不該先推乙）；報告庫要不要把本報告這類含內部觀察的檔案收進去。
11. **第 4 題與第 3 題的選項不互斥度。** 第 3 題乙、丙在成本欄寫「同乙」，實質上乙與丙只差主標用白話指標名、器官名留不留，建議各用一句具體例子（例：「免疫力 16.3%」改成「人工審閱率 16.3%」）。
12. **跟其他工作撞檔。** 風險 6 只提 tile-identity-r1。我查 `git diff --name-only main...tile-identity-r1`，該分支沒有碰任何 dashboard 檔，只動 `HeroSection.astro` 與 `tile.json`，所以撞的是 token 而不是檔。另外工作樹有未提交的 `apps/ios/.../tokens.css`，若改 Hero token 的命名要注意。建議風險 6 寫成「無檔案衝突，僅 token 命名要對齊」。
13. **小數字與文字。**
    - 報告 §2.7「傳輸 1,077KB、解壓 4,363KB」，原始量測是 1,103,488 與 4,468,584 位元組，換算是 KiB（1,077.6、4,363.8）。§3.4 拿來跟 Lighthouse 的 1,600 KiB 比，單位要統一寫 KiB。
    - 盤點 §7 寫 `reports/` 頂層 342 篇，§9 與報告寫 344，今天實查 345（含本報告）。報告 §2.6 的 344 可加「截至查詢時」。
    - 報告自己 frontmatter 的 `status: 'proposal'` 不在第 3 期要收斂的七個狀態裡，建議改成其中之一（草稿）。
    - 「理由在 §5」用阿拉伯數字，報告章節是中文數字「五」，統一。
    - 作者在審稿期間已修了 §2.4 第二點的「同期對照」混窗問題（0.04% 的分母改標 74 人），這條我不重提。

## 四、書寫問題

整體很乾淨：全文 `——` 為 0 處，「不是 X 而是 Y」類句型在報告本文沒有實際命中（`grep` 出的「不是」「只是」多為正常敘述）。以下是殘留：

1. **內部術語沒有第一次出現就解釋。** 「班」（audience 欄「之後接手 dashboard 實作的班」）、「分身」、「ext-01」、「#38／#82／#85」只給條號，沒有一句白話，創辦人以外的人讀不懂。建議第一次出現時寫「REFLEXES #82（量到替身沒量到本體）」，後面再簡寫；「班」改「session」或「接手的人」。
2. **晶晶體殘留。** 「lint」「token」「schema」「fallback」「hreflang」「baseline」雖有些是技術專名（MANIFESTO 例外：API、PR、SSOT 等），但「lint」可寫「檢查腳本」，「token」寫「設計變數」，「fallback」寫「後備」，「schema」可寫「欄位規格」。「Top5」「Hero」可保留，是頁面上的實際名詞。
3. **暴力隱喻。** 「止血」（第 0 期標題）、「擋新增」「砍」類。「止血」建議改「先修最影響判讀的」，「lint 擋新增」可寫「檢查腳本不讓新增」。
4. **電報腔與長句。** `article-health.py --check=prose-health` 對本報告給 score 9（≤ 3 為合格），主要訴求：連續 bullet 七行、分號五個、後段清單堆砌 46%、稀薄段落八個。§2.2 與 §3.5 的長串列（一行 73 到 87 字、16 到 20 個停頓）宜拆成兩三句。決定表的成本欄以「、」「×」「＋」堆積，可拆成兩行。
5. **全形分號。** 決定表第 2、3 題與 §2.1、§7 兩處共五個「；」，prose-health 標 warn，換成句號。
6. **零腳註。** prose-health 標「引用荒漠（零腳註）」。報告有大量連結，但沒有腳註格式。報告類不一定要，但 §2.5 的程式碼與檔案位置若用腳註列，正文會輕很多。

## 五、我查過、確認沒問題的數字

查法縮寫：JSON＝`curl -s https://taiwan.md/api/<檔>.json`；GA＝`python3 scripts/tools/ga-query.py`；LM＝`live-metrics-2026-12-05.txt`；LP＝`live-page-text-2026-12-05.txt`。

| 數字                                                                                 | 查法與結果                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 67 支相關檔（13＋1＋18＋18＋17）                                                     | `ls src/pages/*/dashboard.astro src/pages/dashboard.astro \| wc -l` = 13；`ls src/components/dashboard \| wc -l` = 18；`ls src/scripts/dashboard \| wc -l` = 17 加 `dashboard-client.js`；`ls src/styles/dashboard \| wc -l` = 17；模板 1。合計 67 |
| 桌機整頁 24,398px、約 27 螢幕、手機 31,455px 約 37 螢幕                              | LM `scrollH` = 24398；24398/900 = 27.1；31455/844 = 37.3                                                                                                                                                                                           |
| 營運狀態從 14,138px、「第 16 個螢幕」                                                | LM ops-status top = 14138；14138/900 = 15.7                                                                                                                                                                                                        |
| 即時脈搏 4,163、贊助 2,259、營運 2,175                                               | LM 各段 h                                                                                                                                                                                                                                          |
| DOM 54,070、約為錯誤線 38 倍                                                         | LM `domNodes` = 54070；54070/1400 = 38.6                                                                                                                                                                                                           |
| 傳輸 1,077KB、解壓 4,363KB（實為 KiB）、JSON 約 430KB（8 支）                        | LM `totalTransfer` 1103488、`totalDecoded` 4468584；八支 api 的 `t` 相加 = 428,176                                                                                                                                                                 |
| DCL 1.4 秒、LCP 1.6 秒                                                               | LM `nav.dcl` 1445、`lcp` 1580                                                                                                                                                                                                                      |
| 文章總覽 1,205 列、3,989 SVG                                                         | LM registry rows 1205、svgs 3989                                                                                                                                                                                                                   |
| GA `/dashboard/` 90 天 331 次、247 人、54 秒／人                                     | GA `--start 90daysAgo --end yesterday`：331、247、13419；13419/247 = 54.3                                                                                                                                                                          |
| GA 28 天 100 次、74 人、36 秒／人                                                    | GA 28 天：100、74、2690；2690/74 = 36.4                                                                                                                                                                                                            |
| `/about/` 3,492                                                                      | GA `pagePath=/about/` 90 天 = 3492                                                                                                                                                                                                                 |
| 前一頁 `/about/` 48、首頁 36、`/contribute/` 32、`/semiont/` 25、localhost:4322 7 次 | GA `--dims pageReferrer` 同值                                                                                                                                                                                                                      |
| 桌機約 87%                                                                           | GA `deviceCategory` activeUsers：desktop 216、mobile 32、tablet 1；216/249 = 86.7%                                                                                                                                                                 |
| 12 個語系版約 270 次瀏覽、`/de/` 104 次且 147 秒                                     | GA `pagePath~dashboard`：各語系相加 = 269；de 104 次、109 人、147 秒                                                                                                                                                                               |
| 全站 28 天活躍使用者 179,180、0.04%                                                  | JSON analytics `ga.totals.activeUsers` = 179180；74/179180 = 0.041%                                                                                                                                                                                |
| Top5 總觸及 1.5M 實為八筆加總、前五約 1.2M                                           | JSON spores `topPerformers` 八筆 views 加總 1,476,895、前五 1,195,895                                                                                                                                                                              |
| 孢子 172／平台表 138、W34 跳 W49、amplification 空                                   | JSON spores `totals.count` 172；`platformComparison` threads 64 ＋ x 74 = 138；`weeklyPulse` 最後兩週 W34、W49；`amplification` = `[]`                                                                                                             |
| 免疫 59、review_coverage 17.2、16.3%                                                 | JSON immune `immuneScore` 59；JSON alerts 訊息含 `review_coverage=17.2`；JSON vitals `humanReviewedPercent` 16.3                                                                                                                                   |
| 已驗證 3 篇 vs `lastVerified` 1,203                                                  | JSON vitals `curation.verified` = 3；LP 免疫段「已驗證 1203 / 1204」                                                                                                                                                                               |
| 本機警報 6 筆含紅燈、線上 5 筆全黃                                                   | 本機 `public/api/dashboard-alerts.json` count 6（含 `outbound-resend-dead red`）；JSON alerts count 5                                                                                                                                              |
| 即時脈搏三種時間窗、SC 21,132、AI 爬取 314,063                                       | JSON analytics：`ga` 28 天；`searchConsole7d.totals.clicks` 21132；`cloudflare7d.aiCrawlers.detectedRequests` 314063                                                                                                                               |
| 品牌 26／226、非品牌 9,134、匿名差額                                                 | JSON analytics `brandBreakdown`：26、9134；21132 − (26 + 9134) = 11,972                                                                                                                                                                            |
| 兩組 totals：84,386 與 179,180                                                       | JSON analytics 頂層 `totals.activeUsers` 84386；`ga.totals.activeUsers` 179180                                                                                                                                                                     |
| 貢獻者領域欄與次數欄單位不同                                                         | JSON contributors AgendaLu：`commits` 12，`breakdown` content 10、system 31、translation 14                                                                                                                                                        |
| 介面字串 dashboard 模組 168 條                                                       | JSON dashboard-i18n `modules[dashboard]` 各語系 168                                                                                                                                                                                                |
| 心臟「自產 0／投稿 163」口徑                                                         | `sed -n 805,832p scripts/core/generate-dashboard-data.js`：contributed = 近 7 天新增加更新 − 自產；JSON vitals `articlesLast7Days` 163                                                                                                             |
| 外部說法 16 項 ✓                                                                     | 未重抓外頁，查了 `09-verification-log.md` 的原句與結果欄，格式與標示一致；Lighthouse 800／1,400、INP 200／500、總傳輸 1,600 KiB 與報告 §3.4 引用相符                                                                                               |
| `reports/` frontmatter 約 56%、status 約 52%、詞彙雜                                 | 自行 python 統計：頂層 345 篇、有 frontmatter 194、有 status 178；status 值共 71 種                                                                                                                                                                |
| 文章總覽、翻譯、營運、即時脈搏、贊助、下一步的段落位置                               | LM secs 與報告 §7 六題位置對照，除必改 7 的範圍外一致                                                                                                                                                                                              |
| 色碼寫死約 212 處                                                                    | 我自己的算法 `grep -oE "#[0-9a-fA-F]{6}\b\|rgba?\("` 得 214，同量級，差在 regex                                                                                                                                                                    |

查證時發現、報告原本沒寫的事實，已在必改裡使用：JS 的 `isEn` 170 處、`HeadInlineScripts.astro` 的淺色預設、`_translation-status.json` 的 `totalZh` 1,206、git 歷史提交次數、`cli/` 與 `workers/mcp` 讀者。
