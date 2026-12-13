---
title: '用語頁分享預覽圖（og:image）怎麼產：現況、平台規格、三種產圖法實測'
date: 2026-12-14
session: term-og-research（總管 pr-chief 派工，哲宇 12-14 凌晨提問）
status: research（哲宇拍板前不動站上程式）
related:
  - reports/og-tile-share-2026-12-06.md
  - scripts/core/generate-og-images.mjs
  - scripts/core/generate-default-og.mjs
  - src/pages/terminology/[id].astro
  - src/utils/terminology-wording.ts
---

# 用語頁分享預覽圖：研究筆記

哲宇的問題：怎麼用最精簡的方式替用語頁產生 og 預覽圖，像文章一樣批次渲染，或用檔案小的 SVG。目標是小、輕、好重新產生、極快，別人分享「這是支語嗎」的時候直接看得到預覽。

所有數字在 2026-12-14 凌晨量的，機器是本機 Mac（Node 22.23.4），不是 CI runner。量測腳本、樣張與平台原始查證都放在 [`term-og-image/`](term-og-image/)。

## 一、先校正規模

派工寫「約數百條」，實際是：

| 項目                             | 數量  | 說明                                                                          |
| -------------------------------- | ----- | ----------------------------------------------------------------------------- |
| 逐詞頁 `/terminology/{id}/`      | 2,316 | `loadTerminology()` 收錄規則下的詞條                                          |
| 英文別名頁                       | 2,082 | `config/terminology-aliases.json`，頁面沿用正本 props，分享列送的就是別名網址 |
| 其中「未查證」（零佐證）         | 1,703 | 佔 73.5%，頁首說「有人回報…這一條還沒查證來源」（OBSERVER-QUEUE #76 C）       |
| 有佐證（A/B/C/D 且有詞源或用例） | 310   | 頁首說「是中國大陸的用法，在台灣通常說…」                                     |
| E 正在分歧                       | 266   |                                                                               |
| F 同詞不同語感                   | 37    | main 上 37 條，`queue-exec-1213` 的 F 類新句型（`c0481c9ed8`）還沒上 main     |
| 其他語言的逐詞頁                 | 0     | `src/pages/{lang}/terminology/` 只有 index，逐詞頁只有中文                    |

詞條兩邊的說法共用到 2,119 個不同字元。圖上最長的台灣說法（拿掉括號註記後）12 個字，最長的中國說法 10 個字。

## 二、現況：有預覽，但兩千多頁共用同一張

線上〈辦公大樓〉（2026-12-14 curl 實測）：

```
og:image      https://taiwan.md/images/og/zh-TW.jpg   （12-06 的花磚預設圖，106,550 bytes）
og:title      「寫字樓」台灣怎麼說？台灣用語是「辦公大樓」 | Taiwan.md
twitter:card  summary_large_image
robots        沒有 max-image-preview（Google 照預設大小處理）
```

路徑：`[id].astro` 呼叫 `<Layout>` 時不傳 `image`，`SEO.astro` 的逐篇圖判斷只認 `type === 'article'`，最後落到 12-06 加的「沒有逐篇圖就用該語花磚圖」。別名頁的 `aliasStub.image` 寫死 `/images/og/zh-TW.jpg`。所以今天在 LINE、Threads、X 分享任何一條用語，卡片都是同一張花磚，詞本身只出現在標題文字。

哲宇附的截圖是 Google 搜尋結果，Google 文件寫明搜尋結果的預覽圖是全自動挑的，`og:image` 與 `primaryImageOfPage` 是「指定偏好」的提示（[Google Images SEO](https://developers.google.com/search/docs/appearance/google-images)）。逐詞圖能讓 Google 有一張跟這頁相關的圖可挑，**不保證**它會顯示縮圖，社群分享卡則是一定看得到。這點要分開講。

## 三、文章的批次產線怎麼做（可以沿用的部分）

`scripts/core/generate-og-images.mjs` v4（2026-05-03）：

- 一個 inline HTML 模板，Playwright 開 4 個 page、各 `setContent` 一次、字型載一次，之後每篇只用 JS 換字再截圖成 JPG q85。註解寫 CI 上約 30 秒產 2,754 張。
- 輸出 `public/og-images/{lang}/{cat}/{slug}.jpg`，**gitignore**，在 CI 用 `actions/cache` restore／save 保存（約 186MB）。快取鍵是產生器本身與 favicon 的雜湊，所以**改這支檔案會讓 5,394 張文章圖全部重畫**（12-06 花磚預設圖另開一支就是這個原因，用語圖也要另開）。
- `deploy.yml` 的 `Detect OG-relevant changes` 只看 `knowledge/**/*.md`、diary、產生器、favicon，沒變就整段跳過 Playwright 安裝。那一步在 2026-06-18 一天內讓 CI 壞過兩次。
- `og-rename-sync.mjs` 把改名文章的舊圖搬到新路徑，避免改名就重畫。
- `SEO.astro` 用 `existsSync` 檢查圖在不在，不在就退回預設圖，產圖失敗不擋部署。

本機 `public/og-images/` 現有 5,394 張，平均 72KB（中位 77KB、最大 121KB），共 383MB。

`generate-default-og.mjs`（12-06）多了兩道閘門：用 CDP `getPlatformFontsForNode` 查每個字實際用了哪支字型（擋靜默退回系統字），以及文字對比 ≥ 4.5:1。

## 四、平台收不收 SVG

結論：**沒有任何平台把 SVG 列在 og:image 可接受的格式裡**，也還沒有人（包括我）在這九個平台實測過 SVG。證據等級分開標：

| 平台        | 收 SVG？             | 官方列出的格式                         | 尺寸                                  | 上限         | 快取怎麼刷新                             | 證據等級                 |
| ----------- | -------------------- | -------------------------------------- | ------------------------------------- | ------------ | ---------------------------------------- | ------------------------ |
| Facebook    | 未列                 | `image/jpeg`、`image/gif`、`image/png` | 最小 200×200，建議 1200×630（1.91:1） | 8 MB         | 依圖片網址快取，換網址，分享偵錯工具重抓 | 我親自開過原文           |
| Discord     | 未列                 | png、gif、jpg、jpeg、webp、avif        | 建議寫 og:image:width/height          | —            | 約 30 分鐘，網址加 `?v=2`                | 我親自開過原文           |
| Google 搜尋 | og:image 段未列格式  | `<img>` 收錄格式含 SVG（不等於縮圖）   | 避免極端長寬比，Discover 要 ≥1200 寬  | —            | 重新爬                                   | 我親自開過原文           |
| X           | 二手來源寫「不支援」 | JPG、PNG、WEBP、GIF（二手）            | 約 2:1                                | 5 MB         | 約 7 天（二手）                          | 官方頁抓不到，只有二手   |
| Slack       | 未列                 | 官方無清單                             | —                                     | —            | 全站快取約 30 分鐘                       | 子代理開過官方 robots 頁 |
| iMessage    | 未提                 | 未列格式                               | 寬 ≥ 900，< 150 可能當圖示            | 資源共 10 MB | 未提                                     | 子代理讀 TN3156          |
| LINE        | 查無官方文件         | 查無                                   | 查無                                  | 查無         | Page Poker（只有 2022 部落格）           | 查無                     |
| Threads     | 查無官方文件         | 查無                                   | 查無                                  | 查無         | 一說跟 FB 共用爬蟲（推論）               | 查無                     |
| Telegram    | 查無官方文件         | 查無                                   | 查無                                  | 查無         | @WebpageBot（第三方說法）                | 查無                     |

原始引文與網址：[`term-og-image/platform-evidence.md`](term-og-image/platform-evidence.md)。台灣最主要的分享場景 LINE 恰好查無文件，拍板後實測時可以順手貼一張 SVG 版給自己看，把「查無」變成「實測」。

另一個從表裡讀出來的取捨：WebP 比 JPG 小，但 Facebook 官方清單沒有 WebP，PNG 三家都列。

## 五、SVG 到底能多小：實測

這題用數字回答比用文件回答更有說服力。同一張版面（深色底、四行字），2,316 條全量：

| 格式                           | 平均大小    | 全部加總    | 備註                                                |
| ------------------------------ | ----------- | ----------- | --------------------------------------------------- |
| SVG，字用 `<text>`，不帶字形   | 510 B       | ~1 MB       | 讀圖的那一方要有思源黑體，爬蟲端沒有 → 方塊或替代字 |
| SVG，字轉成路徑（satori 輸出） | 35.7 KB     | 78.8 MB     | gzip 後 10–14 KB                                    |
| JPG q85（Chromium 截圖編碼）   | 46.1 KB     | 107 MB      | 方案 A 原樣                                         |
| JPG q85（sharp 一般編碼）      | 44.3 KB     | 97.8 MB     |                                                     |
| JPG q85（mozjpeg）             | 33.1 KB     | 73.1 MB     |                                                     |
| WebP q85                       | 22.3 KB     | 49.3 MB     | FB 官方清單沒有                                     |
| **PNG 8-bit 調色盤（64 色）**  | **14.8 KB** | **32.6 MB** | p95 18.8 KB、最大 24 KB，三家清單都有               |

SVG 的小來自不帶字形。中文字形是複雜的曲線，一張圖二、三十個不同的字轉成路徑，檔案就跟 JPG 差不多大。要讓陌生的爬蟲把字畫對，字形一定得帶著走，所以「能被平台正確顯示的 SVG」並不比點陣圖小。這種「純色底＋字」的圖，8-bit 調色盤 PNG 反而最小，因為整張只有幾十種顏色。

SVG 可以留在它擅長的位置：當**模板與中間產物**（satori 把版面排成 SVG，每條只要 3.2 ms），最後一步才轉成點陣圖給平台。

## 六、三種產圖法實測

樣本：〈辦公大樓〉（有佐證 B）、〈AWSL〉（E）、〈串流〉（F）、〈128位元〉（未查證）、〈賽博對賬〉（最長的台灣說法）、〈影片／視頻〉。全量都跑 2,316 條。

| 方案                                              | 全量時間（本機）                                                               | 單張大小                             | CI 冷啟動                                                             | 字型                                                        | 增量                                       | 出錯退路              |
| ------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------ | --------------------- |
| **A 沿用文章那條**：Playwright 單頁模板換字截圖   | 20.1 s（4 page，8.6 ms／條）                                                   | JPG 46 KB，轉 8-bit PNG 可到約 15 KB | 要裝 Chromium 與系統套件，偵測清單得加 `data/terminology/`            | woff2 子集內嵌，缺字會**靜默**退回系統字，要搬 CDP 字型閘門 | 依字串雜湊比對 manifest，未變不畫          | SEO.astro 退回花磚圖  |
| **B 同樣批次，換掉瀏覽器**：satori→resvg→sharp    | 46.1 s（4 執行緒，8-bit PNG），只產 SVG 10.7 s                                 | **PNG 8-bit 14.8 KB**                | 不需要瀏覽器，多兩個 npm 套件（satori、@resvg/resvg-js），sharp 已在  | 子集 OTF，缺字畫成方塊，可在畫之前用 opentype 查字形先擋    | 同 A，無變更時檢查 1.07 s（讀 YAML）+ 7 ms | 同 A                  |
| **E 邊緣即時產圖**：Worker 收到請求才畫，結果快取 | 不用全量產，首次請求單張 CPU p50 30 ms、p95 37 ms（Node 上跑 wasm 的代理量測） | PNG 37 KB（未調色盤）                | 正式站現在是只有靜態資產的 Worker，沒有程式，要新增 Worker 程式與路由 | 子集字型 1,150 KB 要打包或從靜態資產讀                      | 不需要，靠 HTTP 快取與網址版本號           | Worker 出錯時回花磚圖 |

細節：

- **B 的時間花在哪**：satori 排版 3.2 ms＋resvg 畫成點陣 14 ms，其餘是編碼。mozjpeg 與調色盤 PNG 各約 20 ms／條（4 執行緒的牆鐘），一般 JPG 8.3 ms／條但大三成。
- **「一張共用底圖只換字」**不再另做：satori 排版只佔 3.2 ms，把固定文字先烤進底圖省不到什麼，輸出仍是一整張圖。
- **位元組穩定**：同 40 條各跑兩次，8-bit PNG 與 mozjpeg 都逐位元相同。Cloudflare 部署只傳有變的檔，所以全量重產也不會重傳沒變的圖。方案 A 的截圖沒驗這點。
- **字型兩個坑（實際踩到的）**：
  1. 第一版字集漏了全形冒號「：」，satori 版直接畫成方塊，Playwright 版同樣的缺字會靜默換成系統字，截圖看起來正常。字集要從**實際要畫的字串**算，再加一道缺字閘門。
  2. 174 個簡體字（中國說法欄位有寫簡體的，如「脑」「书」）不在 Noto Sans TC 裡，Google Fonts 的 Noto Sans TC 也沒有，要加 Noto Sans SC 當備援。補上後只剩 1 個字缺：〈道瓊指數〉中國說法用了 U+2024「․」，這是資料上的小錯，閘門會擋下來。
  3. 子集大小：TC 2,119 字 571 KB（OTF）／456 KB（woff2），SC 備援 607 KB。
- **E 的前提沒查完**：Workers 免費方案每個請求 CPU 只有 10 ms，30 ms 需要付費方案，帳號目前是哪個方案我查不到，要問哲宇。Worker 程式大小上限也要對照（字型 1.15 MB 加 wasm）。

## 七、對 build 與 repo 的影響

- **repo**：照文章圖的做法 gitignore＋CI 快取，repo 增加 0。若 commit 進 git，8-bit PNG 全量 32.6 MB，每次改模板再加 32.6 MB 歷史，不建議。
- **部署**：Cloudflare 靜態資產檔數上限 10 萬，11-28 搬遷時約 3.2 萬，加 2,316 張沒問題。若哪天要十三語各一張，約再加 3 萬，仍在上限內但要列進儀表板警示（搬遷規劃已寫）。
- **CI 時間**：用語 YAML 變動頻繁（12-13 一天十幾個 commit）。增量只畫改到的詞，通常幾秒。全量（改模板或字型時）本機 46 s，CI 4 核 x86 預估慢 2–3 倍。
- **SEO.astro 要改的地方**：`og:image:type` 寫死 `image/jpeg`，換成 PNG 要跟著改，別名頁 `aliasStub.image` 要指向同一張逐詞圖（X 與 iMessage 不跟 meta-refresh，分享鈕送的又是別名網址）。

## 八、我的建議（待哲宇拍板）

1. **架構照文章那條**：批次、增量、gitignore＋CI 快取、`SEO.astro` 找不到圖就退回花磚。另開一支 `scripts/core/generate-term-og.mjs`，不碰文章產生器的快取鍵。
2. **渲染器換成 satori＋resvg（方案 B）**：用語 commit 不需要安裝瀏覽器，缺字能在畫之前用字形表擋下，比 CDP 查法單純。
3. **輸出 1200×630 的 8-bit PNG**：實測最小（14.8 KB），三家官方清單都有。SVG 留在模板層。
4. **圖上文字只從 `termWording()` 取**：跟頁首、JSON-LD、meta 同一個函式，圖不會說出頁面沒說的話。這代表 F 類新句型（`queue-exec-1213`）要先上 main 或一起上。
5. **邊緣即時產圖先不做**：要新增 Worker 程式、要付費方案的 CPU 額度，換來的「不用批次」在這個規模（全量一分鐘內）不划算。

## 九、待跟哲宇討論的題目（訪談順序）

1. 未查證的 1,703 條（73.5%）圖上寫什麼。
2. 圖的版面：放哪幾行字、要不要依 E／F／有佐證／未查證分樣式、要不要用花磚品牌元素。
3. 渲染器：沿用文章的 Playwright，還是換 satori。
4. 產圖放 build 還是邊緣。
5. 十二語：目前逐詞頁只有中文，要不要一起規劃。
6. 要不要替用語頁加 `max-image-preview:large`，讓 Google 有機會顯示大圖。

## 附帶發現（不在本題範圍）

- `data/terminology/串流.yaml` 的中國說法寫「（數據）流 / 流媒體」，清洗後剩「流」，頁面標題因此是「「流」台灣怎麼說？」。
- `data/terminology/道瓊指數.yaml` 中國說法用了 U+2024「․」當間隔號。

🧬
