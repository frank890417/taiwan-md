---
title: 'Mini Taiwan Pulse 能搬進 Taiwan.md 的東西，與 tw-map 模組規格'
description: 'EVOLVE Mode 4 設計報告：盤點 Mini Taiwan Pulse 星系哪些視覺化、資料管線、互動元件可以進站，比較移植、資料層重畫、iframe 嵌入三條路的授權與 AI 可讀性代價；定案新增 tw-map（點擊才載入的外部互動地圖，DOM 內自帶標題、視角清單與來源），並嵌入四到五篇文章實測。'
date: 2026-12-02
type: 'design-report'
session: '2026-12-02-090033-pulse-embed'
status: 'implementing'
related:
  - 'docs/editorial/graph.md'
  - 'reports/design-viz-adoption-2026-08-02.md'
  - 'reports/viz-module-evolution-2026-07-16.md'
  - 'knowledge/Technology/mini-taiwan-pulse.md'
---

# Mini Taiwan Pulse 能搬進 Taiwan.md 的東西

## 〇、一句話結論

Mini Taiwan Pulse 星系裡真正為「被別人嵌入」而做的只有一個入口：`/embed`。它用 MapLibre 加自託管底圖，對所有來源開放框架（`frame-ancestors *`），零 Mapbox 費用，網址參數有版本閘門，還會用 `postMessage` 回報相機位置。其餘的東西要嘛禁止框架、要嘛沒有授權檔、要嘛資料授權不歸 Migu 管。所以定案是新增一個 `tw-map` 模組：網址由 renderer 依白名單組，預設不載入任何外部資源，讀者按下才載入互動地圖；標題、視角清單、來源一律在 DOM 裡，地圖本身只當增強層。第一批嵌入 Pulse 那篇加上三到四篇交通與能源文章。

## 一、目標解析

哲宇原話：「深度研究目前的 mini taiwan pulse 有哪些可以內嵌到我們網站裡面的模組跟東西，並升級 viz 模組」，執行中追加「也找幾篇文章嘗試嵌入」。

拆成三件事：

1. 盤點：Pulse 有哪些東西「可以」進站，每一樣卡在哪裡（技術、授權、成本、AI 可讀性）。
2. 升級 viz：站上模組系統長出一個新能力，而且有真實文章用它（2026-08-02 量過十九個模組裡七個零使用，新模組沒有 dogfood 就是再多一個零）。
3. 嵌入：挑幾篇文章實際放進去，在瀏覽器看過。

方向是「外面的東西嵌進來」。母 session 在做反方向（Taiwan.md 嵌到別人網站，`src/pages/embed/`、`*-embed.template.astro`），本設計刻意避開那個命名空間：模組叫 `tw-map`，不叫 `tw-embed`。

## 二、現況盤點（2026-12-02 實測）

### 2.1 Mini Taiwan 星系，每一樣能不能進站

用 GitHub API 抓 license 欄位、`curl -I` 看框架政策、讀 README 與 `docs/features/`：

| 專案                                                              |      ★ | 程式碼授權                                       | 線上可嵌入？                            | 判讀                                                                                                                                                 |
| ----------------------------------------------------------------- | -----: | ------------------------------------------------ | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| mini-taiwan-pulse `/embed`                                        |    551 | MIT                                              | ✅ `frame-ancestors *`，200             | **唯一為嵌入設計的入口**。145 個靜態圖層＋7 個 CDN 化設施圖層＋航班／船舶／鐵道三層歷史回放（需 `date=`）。35 個站主限定圖層一律擋掉，連資料都不下載 |
| mini-taiwan-pulse 主站 `/`                                        |      — | MIT                                              | ❌ `frame-ancestors 'self'`＋SAMEORIGIN | 只能連結。深連結參數與 `/embed` 相同，所以「在 Pulse 開啟」可以帶同一個視角                                                                          |
| mini-taiwan-pulse `/card/<slug>`                                  |      — | MIT                                              | 未測                                    | Agent 產的分析卡，30 天後失效、可撤銷。會過期的東西不能嵌進要活一百年的文章                                                                          |
| flight-arc-graph                                                  |     63 | MIT                                              | 無線上版                                | 機場「指紋」弧線圖。要進站得自己部署或重畫                                                                                                           |
| taiwan-weather-timelapse                                          |      3 | MIT                                              | ❌ README 的 demo 網址回 404            | —                                                                                                                                                    |
| mini-taiwan-info                                                  |      4 | 無                                               | ❌ SAMEORIGIN                           | 只能連結                                                                                                                                             |
| satellite-arc、mini-taiwan-learning-project                       | 6、191 | README 寫 MIT，API 回 NONE，repo 沒有 LICENSE 檔 | —                                       | 授權不明確，不搬任何程式碼                                                                                                                           |
| tw-ship-viz、mini-tw-cctv、mini-tw-tra-atlas、gis-data-collectors |      — | 無                                               | —                                       | 預設保留所有權利，不搬                                                                                                                               |

Pulse 的 `docs/features/viz-library/` 是 Agent 分析結果的呈現規格（配色、十種樣式、分析卡），綁在他的 MCP 與 Supabase 上，對我們的靜態站沒有可直接搬的部分；值得借的只有「規格單一出處＋契約測試鎖兩邊位元組相同」這個作法，我們的 `VIZ_STRINGS` 已經是同一個想法。

**資料授權跟程式碼授權是兩回事**：Pulse README 明寫資料「依各來源規定」，來源包括 FlightRadar24、AIS 船舶訊號、OpenStreetMap（ODbL）。所以「把他的資料抓下來在我們站上重畫」這條路，航班與船舶基本上走不通（FR24 的條款限制再散布），OSM 衍生的設施圖層要帶 ODbL 署名並且讓衍生資料庫同授權，跟我們的 CC BY-SA 4.0 不能直接混。透過 iframe 嵌入，資料仍由他的站提供、署名在他的畫面裡，責任邊界清楚。

### 2.2 `/embed` 的契約（Pulse `docs/features/embeddable-map/README.md`）

- 參數：`v=1`（缺了整組不解析）、`lng`／`lat`／`z`、`pitch`／`bearing`、`layers`（逗號分隔）、`date`＋`h`（回放日期與起始小時）、`theme`、`rsys`（鐵道營運者／路線碼）、`p.<key>`。
- 回放資產已上 CDN 並實測存在：`/embed-snapshots/{flights,ships,rail}/2026-08-06.json.gz`、`/embed-rail/rail-manifest.json` 皆 206。
- 相機事件：地圖載入完成與每次 `moveend` 後送 `{type:'mini-taiwan-pulse:camera', version:1, camera:{lng,lat,zoom,pitch,bearing}}`，接收端要驗 `event.source` 與 `event.origin`。
- 包體：嵌入版 gzip 約 505 KB，底圖用 HTTP range 讀 297 MB 的 PMTiles；回放層才額外載 three.js。

### 2.3 站上既有的 viz 與它的禁令

`src/utils/article-render.ts` 的 `renderTwModule()` 有二十個 `tw-*` 模組（數量以 graph.md §四為準），全部 build 時產生語意 HTML 或 inline SVG，自帶資料表 fallback。graph.md 對外部互動有三條硬規定：

- §二 禁區、§六.5：圖片型、D3、Canvas 視覺化是 AI 爬蟲的黑洞，禁用。
- §三.9：重要資訊預設全部看得見，不藏在點擊後面。
- §一：關鍵數值也要寫進正文。

WebGL 地圖正好是 Canvas 黑洞。所以任何嵌入方案都只能當「增強層」：讀者與爬蟲不按按鈕也要拿得到標題、看的是什麼、資料從哪來、怎麼打開完整版。

ANATOMY §資源地圖沒有外部嵌入的條目；`reports/` 裡沒有人提過 iframe 地圖模組（grep 只撞到母 session 方向相反的嵌出工作）。站上沒有全域 CSP，iframe 不會被擋。

## 三、發散方案

| 方案                             | 做法                                                                                        | AI 可讀                                   | 授權                                          | 效能／隱私                                | 維護                                         | 外部主機掛掉時                          |
| -------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------- | ----------------------------------------- | -------------------------------------------- | --------------------------------------- |
| **A. 移植元件**                  | 把 Pulse 的 Three.js 回放／MapLibre 圖層搬成 `tw-*`                                         | ❌ Canvas 黑洞，違反 §六                  | 主 repo MIT 可搬，但資料仍不是我們的          | ❌ 每篇多 0.5–1.5 MB JS                   | ❌ 跟著他的引擎改版                          | 我們自己的程式碼還在，資料沒了          |
| **B. 資料層接入、站內重畫**      | build 時抓他公開的 CDN JSON（如風機、光電場、地熱井），算成縣市率值餵 `tw-tiles`／`tw-bars` | ✅ 完全進 DOM                             | ⚠️ OSM 衍生是 ODbL；航班與船舶走不通          | ✅ 零外部請求                             | ⚠️ 他改檔名或結構，我們的 build 要能優雅降級 | build 用快取值，不影響                  |
| **C. iframe 嵌入（點擊才載入）** | 新模組 `tw-map`，renderer 依白名單組 `/embed` 網址，DOM 內放標題、視角清單、來源、外連      | ✅ 文字層全在 DOM；地圖本身不承載必要資訊 | ✅ 用他刻意開放的入口，資料由他的站提供並署名 | ✅ 按下前零外部請求；按下後由讀者自己選擇 | ✅ 只依賴一份有版本閘門的網址契約            | fallback 文字與連結仍在，地圖區顯示外連 |
| **D. 維持現狀**                  | 文末專案連結清單                                                                            | ✅                                        | ✅                                            | ✅                                        | ✅                                           | ✅                                      |

判準錨點：

- graph.md §六 AI 可讀性與 MANIFESTO §主權的巴別塔（數據進 DOM 才能被每個語言、每個爬蟲讀到）→ A 出局。
- REFLEXES #73 查證先於建造：Pulse 自己已經把「可嵌入」做成產品，重做一份是重造輪子 → A 出局，C 優先。
- graph.md §九「先有真實需求才擴模組」（2026-08-02 七個模組零使用）→ 這次只做一個模組，而且當場嵌入四到五篇。B 寫成候選並附觸發條件。
- REFLEXES #38 混維度：`tw-map` 承載的是「讓讀者自己逛的空間脈絡」，不是「回答一個資料關係」。它不能取代 `tw-tiles` 或 `tw-bars`；文章裡有率值要比較時，仍然用磚圖。graph.md 型錄要把它放在獨立一列，寫清楚何時不用。

### 為什麼 B 延後

B 是唯一能讓 Pulse 的資料「真的變成我們的文字」的路，但三件事還沒到位：(1) 逐層的上游授權要一層一層查（manifest 的 `upstream` 欄位在他的站上才看得到）；(2) 他的 CDN JSON 檔名沒有承諾為公開 API，我們的 build 依賴它要先跟 Migu 談；(3) 目前沒有一篇文章明確需要「各縣市風機數」這類率值。**觸發條件：有一篇文章的投影階段標出需要 Pulse 獨有、且授權可再散布的率值，或 Migu 同意提供穩定的資料端點。**

## 四、定案：`tw-map` 規格

### 4.1 語法（位置式，跟其他資料模組同一套共通約定）

````
```tw-map
一天之內，天空、海洋、軌道同時在動
全台一日：航班、船舶、列車 | flights,ships,rail | 120.9,23.6,6.4 | 2026-08-06 8
北台灣軌道近景 | rail | 121.52,25.05,10.6,50 | 2026-08-06 8 | rsys=trtc,tymc,ntm
來源：Mini Taiwan Pulse（Migu，MIT）；交通部 TDX、AIS、FlightRadar24
```
````

- 第一列不含 `|`：模組標題，照 graph.md §三.1 寫成斷言句（共用 `TITLED` 規則）。
- 視角列：`名稱 | 圖層 | 經度,緯度,縮放[,傾角[,方位]] | (日期 [小時]) | (選項)`。一個區塊 1–4 個視角。
- 選項欄只收 `rsys=` 與 `theme=dark|light`。
- `來源：` 列照共通約定抽成來源 caption。
- 全部欄位是 ASCII 或作者寫的自然語言；babel 只會翻名稱與標題，幾何與參數原樣保留（已量過 `tw-arc` 的 `過半：57` 在 en／ja／ar／ru 都原樣）。

### 4.2 安全邊界（貢獻者 PR 也能寫 markdown）

- **host 寫死** `https://mini-taiwan-pulse.itsmigu.com`，renderer 自己組網址，作者寫不進任意 iframe src。
- 每個欄位用嚴格格式驗：圖層 key `^[A-Za-z][A-Za-z0-9]{1,40}$`、最多 6 個；座標數值範圍檢查；日期 `YYYY-MM-DD`、小時 0–23；`rsys` 限 `[a-z0-9,-]`。任一不合格整列丟棄，整塊都不合格就不渲染（viz-health 會在發布前叫出來）。
- `plaActivity`（共機活動）擋在 renderer 外：涉兩岸軍事，放進哪篇、怎麼框，先過哲宇（MANIFESTO §自主權邊界）。
- iframe 帶 `sandbox="allow-scripts allow-same-origin allow-popups"`、`referrerpolicy="strict-origin-when-cross-origin"`、`allow="fullscreen"`。`postMessage` 只接受 `origin` 等於 host 且 `source` 等於本 iframe 的訊息。

### 4.3 呈現

- 預設態（零外部請求）：標題、一塊 16:10 的地圖區（顯示「互動地圖・Mini Taiwan Pulse」、目前視角名稱、「載入互動地圖」按鈕、一行「載入後會連到外部網站 mini-taiwan-pulse.itsmigu.com」）、視角清單（每個視角是一條連到 Pulse 主站同視角的真連結，附圖層數與日期）、來源 caption。
- 沒有 JS、RSS、llms.txt：按鈕不出現，視角清單仍是可點的連結，內容不會變成空殼。
- 有 JS：按鈕載入 iframe；點視角名稱切換地圖（Ctrl／⌘ 點擊照常開新分頁）；收到相機事件後，顯示「目前視角：經緯度、縮放」並把「在 Mini Taiwan Pulse 開啟」更新成讀者自己移到的位置。
- UI 字串進 `VIZ_STRINGS` 十三語。
- 樣式全用 tokens，深色模式自動；手機上地圖區改 4:5，按鈕夠大。

### 4.4 為什麼點擊才載入

1. 效能：每篇多 505 KB＋底圖 range 請求，長文讀者多數不會用到。
2. 讀者隱私：未經讀者同意不把他的 IP 送到第三方主機。
3. 對方主機：Migu 的站是個人維運，我們的流量不該在他不知情時無條件打過去。
4. 跟 graph.md §三.9 不衝突：必要資訊全在 DOM，地圖是讀者主動選的增強。

## 五、候選模組清單與優先序

| 序  | 候選                                                        | 狀態         | 觸發條件／理由                                                 |
| --- | ----------------------------------------------------------- | ------------ | -------------------------------------------------------------- |
| 1   | `tw-map`（Pulse `/embed`）                                  | **本次實作** | 唯一技術、授權、成本都通的入口                                 |
| 2   | 文章嵌入四到五篇                                            | **本次實作** | dogfood；見 §六                                                |
| 3   | B：Pulse 設施資料 → `tw-tiles` 率值                         | 候選         | §三「為什麼 B 延後」                                           |
| 4   | flight-arc 機場指紋 → 站內靜態 SVG                          | 候選         | MIT 可搬；觸發：有一篇寫機場或航空的文章需要「每座機場的形狀」 |
| 5   | `tw-map` 擴充第二個 host（如 TGOS、國土測繪中心的嵌入地圖） | 候選         | 觸發：有文章需要、且該站明確開放框架；白名單加一筆即可         |
| 6   | 資料台灣 /data 指標接 Pulse                                 | 不做         | /data 是率值與時序，Pulse 是空間逛遊，維度不同（#38）          |
| 7   | `/card/<slug>` 分析卡嵌入                                   | 不做         | 30 天失效、可撤銷，不適合長存文章                              |

## 六、實作清單

1. `src/utils/article-render.ts`：`tw-map` 分支＋`TITLED` 加入＋`VIZ_STRINGS` 十三語新增字串。
2. `src/styles/article-modules.css`：`.tw-map*` 樣式（tokens、深色、手機）。
3. `src/components/ArticleProse.astro`：一段小 script（只在頁面有 `.tw-map` 時做事），負責載入、切換視角、相機回報。
4. `scripts/tools/lib/article_health/checks/viz_health.py`：`tw-map` 列格式與來源檢查。
5. 契約測試 `tests/article-map.test.mjs`：合格列、host 寫死、注入字串被丟、`plaActivity` 被擋、zh 以外語言 UI 字串。
6. `docs/editorial/graph.md`：§二 型錄加「空間脈絡」一列、§四 語法、§六 補「iframe 只當增強層」、§九 邊界，版本 v3.4。
7. `knowledge/About/視覺化模組型錄.md`：加一節活範例。
8. 嵌入文章（每篇先數模組，一般文章上限 4、精選上限 8）：
   - `Technology/mini-taiwan-pulse`（現有 3 → 4）：五脈一日回放＋北台灣軌道近景。
   - `Lifestyle/台灣交通系統`（精選，0 → 1）：全台鐵道一日。
   - `Lifestyle/台灣捷運發展史`（精選，0 → 1）：台北、桃園、台中、高雄四個捷運系統並列視角。
   - `Economy/台灣離岸風電`（0 → 1）：離岸風場區塊＋陸上風機。
   - `Nature/台灣溫泉與地熱`（0 → 1）：地熱井位置。
     每篇放在正文已經用文字講過那件事的段落後面，不寫「如下圖」。
9. 驗收：`npm run build` 通過；dev server 看預設態、載入態、手機、深色；`viz-shot` 截圖逐張看。
10. ANATOMY §資源地圖補一列。

## 七、驗收

- 五篇文章在 zh 頁渲染出 `tw-map`，預設態零外部請求（瀏覽器網路面板驗）。
- 按下載入後 iframe 指向 `mini-taiwan-pulse.itsmigu.com/embed?v=1&…`，參數與作者寫的一致。
- 不合格列（亂寫 host、注入 `"><script>`）不會出現在 HTML。
- viz-health 對五篇皆 0 hard。
- 截圖：預設態、載入態、手機、深色至少各一。內建瀏覽器若沒有 WebGL，地圖空白要先分清是環境還是程式。

## 八、風險

| 風險                                               | 處置                                                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 動 zh 正文讓五篇的十二語譯文變 stale，babel 要重翻 | 每篇只加一個區塊，babel 走補丁路徑；名稱與標題會被翻，幾何不動。在 memory 記下這五篇，下一班 babel 觀察 |
| Migu 改版 `/embed` 參數                            | 他的網址有 `v=1` 版本閘門，舊碼不會整組失效；renderer 也只寫有文件的參數                                |
| 他的站停機                                         | 預設態本來就不依賴他；載入後空白時讀者仍有外連與文字                                                    |
| 回放日期 2026-08-06 的快照被清掉                   | 文件寫明快照 `1y immutable`；viz-health 不驗遠端存在（不在 build 打外部網路），列為下一輪可加的週期檢查 |
| 我們長期吃他的主機流量                             | 點擊才載入壓到最低；是否知會 Migu、要不要請他把 taiwan.md 列為正式嵌入方，屬對外溝通，交哲宇            |

## 九、給哲宇的待決（不阻塞實作）

1. ~~**要不要知會 Migu**~~ 已決（2026-12-02 哲宇：「可以開 PR 到他的 repo 說明」）：[ianlkl11234s/mini-taiwan-pulse#1345](https://github.com/ianlkl11234s/mini-taiwan-pulse/pull/1345)，在他的 embed 文件補「外部嵌入實例」，PR 內文問流量顧慮、署名偏好、回放快照是否保留。
2. **共機活動圖層**：renderer 先擋。若要在兩岸或國防文章使用，怎麼框由你決定。
3. **候選 B 的資料端點**：要不要跟 Migu 談一個穩定的公開資料端點。

## 十、順手看到、沒有動的

- Pulse 文章正文寫 375 顆星，現在是 551；`resources/mini-taiwan-pulse` 條目停在 3 月的「23 個圖層」，現在是 2,448 個圖層 key。兩者屬內容更新，留給下一次走 REWRITE 的班。

## 後記

實作當天（2026-12-02）補記，照實寫。

**1. 地圖推翻了兩篇的初稿標題。** 實作清單第 8 項當時寫好的模組標題，有兩句是憑印象寫的空間斷言。載入地圖後，地熱那篇的點明顯集中在宜蘭，不在原標題寫的大屯山；改讀 Pulse 圖層背後的 CDN 資料（`/static-rpc/get_geothermal_wells.json`）數座標：36 口地熱探井，宜蘭 20 口（清水 11、仁澤 4、土場 2、其他 3），台東 7、大屯山區 4、南投廬山 3、花蓮瑞穗 2。原標題的「斷層帶」是地圖驗不了的地質斷言，一起拿掉。離岸風電同法：`get_offshore_wind_zones.json` 共 36 區、從新北排到屏東外海、彰化外海 21 區。交通系統那篇的「船舶擠在海峽與高雄外海」也沒有驗，改成只陳述地圖呈現什麼。這條寫進 graph.md §四 tw-map 的紀律：標題的空間斷言要對得上地圖背後的資料。

**2. prose 樣式蓋過模組。** 文章正文的 scoped `ol`／`li`／`a` 規則特異度高於模組 class，視角清單一開始被畫成編號列表。跟 `tw-article` 同一招，用 `.prose figure.tw-map …` 前綴拉回來。

**3. 外連箭頭重複。** 站上外部連結 CSS 會自動加 ↗，renderer 自己又印一個，變成兩個；拿掉 renderer 那個。

**4. dev server 不會即時同步 `knowledge/`。** `npm run dev` 只在啟動時跑一次 `sync.sh`，之後改 `knowledge/` 不會反映到頁面，手動複製到 `src/content/` 也被 Astro 的內容快取擋住。驗證視角構圖時改用 JS 直接換 iframe 的 src，最終以全站 build 為準。

**5. 驗證到的行為**（內建瀏覽器，1280×900）：預設態對 `itsmigu.com` 零請求；按下載入後 iframe 指向 `/embed?v=1&…`，參數與作者寫的一致；`postMessage` 相機事件收得到（「目前視角 · 23.700, 120.900 · z6.6」），開啟連結隨之更新；點第二個視角會切換並帶上 `rsys=`，台北軌道近景渲染出各線車站與列車。底圖在這個環境要 20–30 秒才出來（297 MB PMTiles 的 range 讀取），pane 隱藏時更慢，這是環境不是程式。

**6. 第二輪複核（推送前）又抓到三件。** 其一，離岸風電讀過資料後我寫成「36 個離岸風場區塊」，但 JSON 的 `zone_type` 36 筆全是「離岸風電潛力場址」，讀者會讀成 36 座已建風場，四處（文章、型錄頁、graph.md、VIZ-RECIPES 範例）改成「潛力場址」。其二，Pulse 文與交通系統的標題寫列車「照真實紀錄重播」，但 Pulse 文件寫明鐵道是時刻表推算，改成「航班與船舶照真實航跡，列車照時刻表」。同一條紀律在寫完它之後的一小時內又被我自己踩了兩次。其三，viz-health 的 tw-map 檢查原本插在「只跑 zh」的 return 之後，譯文壞列不會被抓，移到前面並用一份暫時的壞譯文過正控制（`flights，ships` 全形逗號 → HARD）。

**7. build 與部署。** 全站 build 本體 9 分鐘完成，六頁都渲染出 `tw-map`、預設態 0 個 iframe。postbuild 的 `check-url-contract --strict` 在本機 exit 1，原因是 `/ja/technology/Computex/` 大小寫；main 上同一版本的 Cloudflare 部署是成功的，判定為 macOS 檔案系統不分大小寫的本機假象。

**8. 截圖與驗證範圍。** 預設態（桌機）、一日回放載入態、台北軌道近景、離岸風電、手機深色預設態各一張，送給哲宇。高雄、台中、交通系統的航班船舶三個視角畫面沒驗到（內建瀏覽器 pane 隱藏時 WebGL 被節流），改在資料層確認 2026-08-06 快照含高雄捷運、高雄輕軌、台中捷運、北捷系統、台鐵、高鐵六組時刻表，船舶 12,305 筆、航班 4,463 筆。

**沒做的**：`viz-shot` 逐模組三變體截圖（它截的是預設態海報，地圖層要人工按）；五篇的十二語譯文要等 babel 補丁後才會出現 `tw-map`。
