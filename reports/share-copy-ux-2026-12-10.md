# 分享與複製連結：中文網址在社群平台斷掉的診斷與修補（2026-12-10）

## 一句話結論

站上自己的出口修好了，截圖那條路還開著。文章的 X／FB／LINE 分享鈕原本把**沒編碼的中文網址**交給平台，照 X 開源的連結辨識規則會在第一個中文字斷掉（由原始碼與第三方實測推得，沒在 X 上實際發文看過）；現在分享鈕、複製鈕、RSS 一律送出 ASCII 網址，中文文章用已經存在的英文別名（`taiwan.md/culture/taiwan-indigenous-mythology/`），別名頁補上卡片欄位並把社群來源交還 GA，另外補了一顆 Threads 分享鈕。但截圖那條字串（有結尾斜線、沒附標題的原始中文網址）不是舊分享鈕產的格式，比較可能來自瀏覽器網址列或手打；只要中文網址還是正本，這種斷鏈就會繼續在站外發生（§六、§七）。

## 起因

哲宇轉來一張 X 截圖：有人回文貼 `taiwan.md/culture/原住民神話/`，X 只把 `taiwan.md/culture/` 變成連結，中文那段變純文字，卡片抓到的是「文化 - Taiwan.md」分類頁。同一種斷法 2026-05-27 在 Threads／X 回覆裡也踩過（當時的結論是「中文 path 要 percent-encode」，只停在人工回覆的紀律，沒進到站上的按鈕）。

## 一、診斷

### 1. 站上所有分享／複製入口（改前）

| 入口                                           | 位置                                             | 送出去的網址                                                 | 問題                                                         |
| ---------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 側欄 X／FB／LINE                               | `src/components/ArticleSidebar.astro`            | `encodeURIComponent("https://taiwan.md/culture/原住民神話")` | **平台解碼一次就拿到原始中文網址**；也少結尾斜線，多一次 307 |
| 文末 X／FB／LINE                               | `src/templates/article.template.astro`（分享列） | 同上                                                         | 同上                                                         |
| 側欄「複製連結」                               | `ArticleSidebar.astro`                           | `window.location.href`                                       | 已編碼，但會帶上 `?utm_`／`?fbclid=`／`#段落`                |
| 文末複製鈕                                     | `article.template.astro`                         | `window.location.href`                                       | 同上                                                         |
| 文末簽名「分享這篇」（手機原生分享表）         | `article.template.astro`                         | `navigator.share({ url: location.href })`，桌機退回複製      | 同上                                                         |
| 用語頁「複製連結」                             | `src/pages/terminology/[id].astro`               | `location.origin + location.pathname`                        | 沒問題（編碼過、不帶 query）                                 |
| 嵌入碼複製                                     | `EmbedPopover.astro`、`tools/EmbedSnippet.astro` | 嵌入的 HTML 片段                                             | 不是分享網址，不在範圍                                       |
| `PageHero.astro`、`ArticleCard.astro`、`home/` | —                                                | 沒有分享或複製入口                                           | —                                                            |

最關鍵的是第一列。用 node 重現平台收到的值：

```
舊：url=encodeURIComponent("https://taiwan.md/culture/原住民神話")
    平台解碼後 → https://taiwan.md/culture/原住民神話       ← X 在「原」字前斷
新：url=encodeURIComponent("https://taiwan.md/culture/taiwan-indigenous-mythology/")
    平台解碼後 → https://taiwan.md/culture/taiwan-indigenous-mythology/
```

`location.href` 那幾個入口沒有斷鏈問題：瀏覽器依 [WHATWG URL 標準](https://url.spec.whatwg.org/)把路徑裡的中文 percent-encode。

**截圖那條字串從哪來，沒有查到。** 舊分享鈕送出的是「標題＋`https://taiwan.md/culture/原住民神話`」（沒有結尾斜線），截圖是有結尾斜線、沒有標題的純網址，形狀對不上。站上會吐出網址文字的出口逐一查過（build 產物）：

| 出口                                               | 輸出的網址                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------------- |
| `rss.xml`、`/api/articles.json`、`llms.txt`        | 已編碼                                                                     |
| **`feed.xml`**（另一份 RSS）                       | **原始中文、沒有結尾斜線**（96 條）。接 RSS 自動轉貼到社群的服務會原樣貼出 |
| CLI／MCP（`cli/src/commands/read.js`、`spore.js`） | 用 `URL`／`encodeURIComponent`，已編碼                                     |
| 嵌入碼（`src/utils/embed/runtime.ts`）             | 用 `URL` 組，已編碼                                                        |

這些都對不上截圖的形狀。剩下的候選是瀏覽器網址列複製（Safari、手機各家行為不同，沒有實測）、從 Google 搜尋結果的麵包屑抄、或手打。這條路站上管不到。

### 2. 全站哪些網址帶中文

抓正式站 sitemap（19,421 條），含 `%` 的 3,312 條，全部在沒有語言前綴的路徑：文章 1,187 條、用語頁 2,033 條、`/semiont/` 84 條、`/lifetree/` 8 條。十二個外語版的網址本來就是英文 slug，沒有這個問題。

### 3. 正式站實測（curl 換爬蟲 UA）

這只證明伺服器回什麼，不證明平台怎麼解析貼文文字。

| 網址                                                     | 回應                         | 卡片欄位                               |
| -------------------------------------------------------- | ---------------------------- | -------------------------------------- |
| 編碼後的中文網址                                         | 200                          | 正確（該文標題、逐篇分享圖）           |
| 原始中文位元組                                           | 307 → 編碼網址               | 跟到之後正確                           |
| 英文別名 `/culture/taiwan-indigenous-mythology/`（改前） | 200，1 KB 的 meta-refresh 殼 | **沒有任何 OG 欄位**                   |
| `taiwan.md/culture/`（被截斷的樣子）                     | 200                          | 「文化 - Taiwan.md」分類卡（截圖那張） |

五種 UA（facebookexternalhit、Twitterbot、Discordbot、TelegramBot、Slackbot）結果一致。

### 4. OG 卡片的數字

「1,200+ 篇文章／13 種語言／80+ 位寫作者」**已經是 build 時帶入**（[og-tile-share-2026-12-06.md](og-tile-share-2026-12-06.md)：`generate-default-og.mjs` 讀真實資料、無條件捨去）。今天的真實值是 1,212 篇、82 位，圖上數字成立，這次不動。canonical 與 og:url 也是對的：percent-encoded、有結尾斜線、不帶 query。

## 二、各平台怎麼處理中文網址

證據等級：**原始碼**＝讀過開源程式碼；**官方**＝平台文件；**實測文**＝第三方實測；**內部**＝我們自己踩過；**未驗**＝查不到可靠來源。

| 平台     | 貼文裡的原始中文網址會不會整段變連結                                                                                                                                                     | 預覽爬蟲跟不跟 meta-refresh                                                                                                                            | 證據               |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| X        | **不會**，斷在第一個中文字。[twitter-text 路徑字元集](https://github.com/twitter/twitter-text/blob/master/js/src/regexp/validGeneralUrlPathChars.js)只收英數、符號、西里爾與拉丁重音字母 | 不跟（[2021 實測](https://ws-dl.blogspot.com/2021/11/2021-11-19-html-meta-redirects.html)），只讀落地那頁自己的卡片欄位                                | 原始碼＋實測文     |
| Threads  | 不會，斷在第一個非 ASCII 字元                                                                                                                                                            | 未驗                                                                                                                                                   | 內部（2026-05-27） |
| Facebook | 未驗                                                                                                                                                                                     | 文件沒寫；以 og:url 為正本，分享數聚合到 og:url（[Meta 文件](https://developers.facebook.com/docs/sharing/webmasters/getting-started/versioned-link)） | 官方               |
| LINE     | 未驗                                                                                                                                                                                     | 只用 og:title／og:description／og:image，不看 og:url（[LINE FAQ](https://developers.line.biz/en/faq/tags/line-app/)）                                  | 官方               |
| Telegram | 會，整段（[TDLib 原始碼](https://github.com/tdlib/td/blob/master/td/telegram/MessageEntity.cpp)）                                                                                        | 未驗                                                                                                                                                   | 原始碼             |
| Discord  | 會，整段（[simple-markdown 的 url 規則](https://github.com/ariabuckles/simple-markdown/blob/master/src/index.js)，客戶端版本未證實）                                                     | 未驗                                                                                                                                                   | 原始碼             |
| Slack    | 未驗（[文件](https://docs.slack.dev/messaging/formatting-message-text)只說會自動轉連結）                                                                                                 | 未驗；爬蟲讀 OG／Twitter Card（[Slack robots](https://api.slack.com/robots)）                                                                          | 官方               |
| Plurk    | 未驗                                                                                                                                                                                     | 未驗                                                                                                                                                   | 未驗               |
| iMessage | 未驗                                                                                                                                                                                     | **不跟**、不執行 JS，跟伺服器端轉址（[Apple TN3156](https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages)）    | 官方               |
| Mastodon | 會（改用 Unicode [UTS #58](https://unicode.org/reports/tr58/) 偵測）                                                                                                                     | 未驗                                                                                                                                                   | 原始碼             |

兩件事可以下結論。第一，ASCII 網址（英文 slug 或 percent-encode）在每個平台都會整段變連結，原始中文網址至少在 X、Threads 會斷。第二，X 與 iMessage 不跟 meta-refresh，所以轉址殼本身必須帶卡片欄位，否則卡片是空的。

**沒驗到的**：Threads、LINE、Slack、Plurk、iMessage 貼文裡的自動連結行為，以及 Threads／Telegram／Discord 爬蟲遇到 meta-refresh 的反應。要真的驗，得在各平台實際發文或丟訊息，這次沒用任何人的帳號發東西。上線後最便宜的驗法：哲宇在 LINE 自己的聊天室、Threads 草稿各貼一次別名網址看卡片。

## 三、其他平台怎麼做

- **維基百科**：網址列複製得到編碼網址；另有官方短網址 `w.wiki` 與 QR code（[Wikimedia URL Shortener](https://meta.wikimedia.org/wiki/Wikimedia_URL_Shortener)），側欄「取得短網址」。
- **報導者**：文章網址是 ASCII slug（`/a/interview-barbara-demick`），從源頭避開。複製連結只複製 `location.href`、不附標題；分享鈕 FB／LINE／X，手機自己做分享選單、沒用 `navigator.share`（[原始碼](https://github.com/twreporter/twreporter-npm-packages/blob/master/packages/react-article-components/src/components/aside/mobile-tool-bar.js)）。
- **端傳媒**：同樣是 ASCII slug；分享鈕 X／FB／Telegram／LINE，沒有複製連結。
- **GitHub、Notion**：複製出去的都是純網址；GitHub 另有「永久連結」的概念（[GitHub 文件](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files)）。
- **NYT**：一般分享就是網址；付費牆另有「送禮連結」。
- **知乎、掘金**：攔截複製事件，在選取的文字後面附作者、連結與版權聲明（[掘金實作說明](https://juejin.cn/post/6844903653795446792)）。這種做法長期被批評，最常被引用的是 Daring Fireball〈[Tynt, the Copy/Paste Jerks](https://daringfireball.net/2010/05/tynt_copy_paste_jerks)〉：網站是你的，剪貼簿是讀者的。
- **Medium、關鍵評論網、天下**：頁面擋自動抓取，沒查到。

台灣兩家中文媒體都用 ASCII slug 解掉這題。Taiwan.md 的中文網址是刻意的（用台灣人的字命名），所以我們走另一條：網址維持中文，分享出去時換成同一篇的英文別名。

## 四、做了什麼

### 1. 共用的分享網址函式 `src/utils/share-url.ts`（build 時算）

- 中文文章有英文別名就用別名：`https://taiwan.md/culture/taiwan-indigenous-mythology/`。別名登記檔（`config/article-aliases.json`）是 7/25 為了接住「把 `/en/` 拿掉」的讀者而建的，只增不改、凍住，產生器註解本來就寫「凍住＝分享出去的網址永不死」。1,212 篇中 1,210 篇有別名（缺的兩篇檔名本來就是英文）。
- 其他情況（十二語譯文、沒有別名、檔名本來是 ASCII）送 canonical：跟 SEO.astro 的 og:url 逐字相同（先解碼再編碼一次，不會出現 `%25E5` 雙重編碼）。
- `PREFER_ALIAS` 一個開關，改成 `false` 就全站退回編碼網址（見 §六）。

### 2. 分享鈕與複製鈕

- 側欄與文末的 X／FB／LINE 改用上面的網址，再整段 `encodeURIComponent`；平台解碼一次拿到的是 ASCII 網址。
- **新增 Threads 分享鈕**（側欄與文末），用 Meta 官方的 [Threads Web Intent](https://developers.facebook.com/docs/threads/threads-web-intents)（`threads.com/intent/post?text=&url=`）。Threads 是 Taiwan.md 孢子的主場，原本卻沒有這顆鈕。13 語字串一起補（「分享到 Threads」「Share on Threads」⋯）。
- 三個複製／原生分享入口（側欄複製、文末複製、文末簽名分享）改讀按鈕上的 `data-share-url`，不再用 `location.href`，`?utm_`、`?fbclid=` 不會一路被轉傳下去。讀不到時退回 `<link rel=canonical>`，再退回 `origin + pathname`。
- **`feed.xml` 的 `<link>`** 改成跟 canonical 同形（編碼、有結尾斜線）；`<guid>` 刻意不動，改了訂閱器會把 96 篇全當新文章重推一次。
- `src/utils/clipboard.ts` 的 `copyText()` 沒傳備援欄位時改成自己借一個臨時 textarea，原本三份各寫一次的 execCommand 退路收成一份。

### 3. 別名頁補卡片欄位，並把社群來源交還 GA

- 別名殼（`src/pages/[category]/[slug].astro`）加上目標文章的 `og:title`、`og:description`、`og:image`（逐篇分享圖，沒有就用中文花磚預設圖）、`twitter:card` 等欄位；`og:url` 指回中文 canonical，Facebook 會把分享數併回正本。X、iMessage 不跟 meta-refresh，就讀殼上這組欄位。
- 跳轉時帶上原網址的 `?query` 與 `#段落`：別名網址上若帶 `utm_` 參數，不會在這一跳消失。
- 歸因：殼用 `location.replace` 跳轉，落地頁的 `document.referrer` 會變成別名頁自己，GA4 會把從 X／Threads 點進來的人記成直接流量。殼在跳轉前把外站來源存進 sessionStorage，`Layout.astro` 的 gtag 設定只在「這一頁的來源正是那個別名頁」時用 `page_referrer` 補回去，讀完即刪。

### 4. 刻意沒做的

- **選取文字複製時自動附出處**：不做。理由見 §三，讀者的剪貼簿是讀者的；Taiwan.md 的內容是 CC BY-SA，我們要的是被引用，不是在別人貼上時硬塞一段。
- **複製時同時寫入 HTML（標題＋連結）**：不做。貼進 Notion、Gmail 會變成好看的標題連結，但 Slack 等工具對「文字跟網址不同」的連結可能不展開預覽，風險換不到確定的好處。複製連結維持只有網址（跟報導者、GitHub、Notion 一致）；手機原生分享表本來就同時帶標題與網址。
- **用語頁、`/semiont/`、`/lifetree/`**：網址也有中文，但這次沒有別名可用。用語頁的複製鈕本來就輸出編碼網址，不會斷；只是長而難看（見 §六）。
- **canonical 改成英文**：不動。中文網址是正本，SEO 與 hreflang 都建在上面。

## 五、驗證

本機完整 `npm run build` 兩次（含 prebuild 與 postbuild 的 `check-url-contract --strict`）都通過：「1212 篇文章＋1210 條英文別名」、別名對外公告洩漏 0。以下都是對 build 產物或本機預覽量的，**還沒上正式站**。

| 檢查               | 怎麼量                                                                                                              | 結果                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 別名頁卡片欄位     | `dist/` 1,210 個別名頁，逐頁拿 og:title／og:description／og:image／og:url 跟它指向的中文文章頁比對                  | 1,210／1,210 逐字相同，0 不符                                                                                                             |
| 分享鈕 `url=` 參數 | 13 語〈原住民神話〉逐頁抓 intent 連結                                                                               | 全部是 ASCII 網址（zh 是別名，外語是各自的 slug）；全站 `%25E`（雙重編碼）0 頁                                                            |
| 三個複製／分享入口 | 預覽頁把網址改成 `?utm_source=threads&fbclid=abc#section`，攔下 `clipboard.writeText`                               | 側欄、文末、簽名三顆都寫入 `https://taiwan.md/culture/taiwan-indigenous-mythology/`，query 與 # 都沒帶走                                  |
| 手機原生分享表     | 攔下 `navigator.share`                                                                                              | 收到 `{ title: 文章標題, url: 別名網址 }`                                                                                                 |
| 別名跳轉與 GA 來源 | 從 `localhost:4391` 的頁面點 `localhost:4390` 的別名（模擬從外站點進來）                                            | 落地頁 `document.referrer` 是別名頁自己（不補就會掉成直接流量）；gtag config 帶到 `page_referrer: http://localhost:4391/`，暫存值讀完已刪 |
| 13 語 Threads 鈕   | 13 語各一頁                                                                                                         | 每頁兩顆（側欄＋文末），字串各自是該語言                                                                                                  |
| UI 語言閘門        | `node scripts/tools/check-ui-language.mjs`                                                                          | exit 0，新 key `article.sidebar.shareThreads` 13 語齊全                                                                                   |
| CI 會跑的檢查      | `npm run test:contracts`、`npm test`、`check-template-language`、`instrumentation-audit.py --static`、`check:types` | contracts 413 過 0 失敗；其餘 exit 0（型別檢查結果見下）                                                                                  |
| RSS                | `dist/feed.xml` 的 `<link>`                                                                                         | 原始中文網址 0 條（改前 96 條）；guid 照舊                                                                                                |
| 別名跳轉保留參數   | 別名殼的跳轉腳本                                                                                                    | `location.replace(目標 + location.search + location.hash)`                                                                                |

截圖（本機預覽）：

- 桌機側欄：[desktop-sidebar-share.png](share-copy-ux-2026-12-10/desktop-sidebar-share.png)
- 桌機文末分享列：[desktop-bottom-share-row.png](share-copy-ux-2026-12-10/desktop-bottom-share-row.png)
- 手機文末（中文／英文／阿拉伯文由右到左）：[mobile-zh-bottom-share.png](share-copy-ux-2026-12-10/mobile-zh-bottom-share.png)、[mobile-en-bottom-share.png](share-copy-ux-2026-12-10/mobile-en-bottom-share.png)、[mobile-ar-bottom-share.png](share-copy-ux-2026-12-10/mobile-ar-bottom-share.png)

沒驗到的：GA4 報表裡 `page_referrer` 實際有沒有把來源記成 X／Threads（要上線後看真資料）；各平台實際貼文的卡片長相（§二「未驗」）。

## 六、要哲宇決定的事

> **2026-12-10 下午哲宇回覆：「照你覺得最好的長期做法做完直接上線」。** 照下面的判斷上線：
>
> - **預設送英文別名**（`PREFER_ALIAS = true` 不變）。別名短、看得懂、在每個平台都完整變連結；殼上的卡片欄位與來源補法都已驗過。編碼網址留作沒有別名時的退路。
> - **不做 Worker 或短網址網域**。真 301 唯一多出來的好處是「所有爬蟲都跟」，而殼已經自帶卡片、來源也補回了；Worker 要在每一次文章請求前多跑一段程式、可能產生費用，短網址網域要另外買與維護，都屬經費決定，換到的增量很小。等哪天出現某個平台確定吃不到殼上卡片的證據，再回頭開這題。
> - **不改中文正本**。中文網址是「用台灣人的字說台灣」的一部分，改成英文 slug 要動 1,212 篇網址與整套 hreflang，換來的是讓站外網址列複製也不斷；這個代價現在不值得付。
> - 上線前補了一道測試（`tests/share-url.test.mjs`，接進 `npm run test:contracts`）：每一篇中文文章的分享網址都必須是 ASCII、有結尾斜線、沒有雙重編碼。第一次跑就抓到兩條帶空白的舊別名（`music/Taiwan Folk Music and Songs`、`nature/Taiwan Hot Springs and Geothermal Energy`），貼出去會在空白處斷；分享函式改成只收網址安全字元的別名，這兩篇退回送編碼網址。登記檔是只增不改的，要不要替這兩篇補一條乾淨的別名留給人決定。
>
> 以下是當時列給哲宇的選項，保留原文。

0. **先講白：這次修的是站上的出口，站外那條路不會因此消失。** 只要正本網址帶中文，讀者從網址列複製、從搜尋結果抄、手打，貼到 X／Threads 還是會在中文處斷。根治只有兩條：正本改成 ASCII slug（報導者、端傳媒的做法；會動到 1,212 篇的網址、SEO 與 hreflang，屬 §自主權邊界的大規模重構），或接受它、靠分享鈕把「正確的那條」交到讀者手上。這次走的是後者。
1. **預設送英文別名，還是送編碼網址？** 目前是別名（`PREFER_ALIAS = true`）。
   - 別名：短、看得懂、每個平台都完整變連結；代價是多一次轉址（殼 1 KB，在 head 裡立刻 `location.replace`），以及 GA 來源要靠 sessionStorage 補（補法上線後才量得到效果）。
   - 編碼網址：零轉址、零新機制，就是 canonical 本身；代價是長而難看（`taiwan.md/culture/%E5%8E%9F%E4%BD%8F%E6%B0%91%E7%A5%9E%E8%A9%B1/`），在 Threads 這種照字面顯示的平台尤其明顯。
   - 中文讀者在網址上看不到中文標題，這點兩個選項都一樣（編碼網址也看不到）。
2. **要不要做真的 301（短網址網域或 Worker）？** 別名殼是 meta-refresh。真 301 能讓所有爬蟲都跟、GA 來源自然保留，但 Cloudflare 靜態資產的 `_redirects` 上限是 2,000 條靜態＋100 條動態（[Cloudflare 文件](https://developers.cloudflare.com/workers/static-assets/redirects/)），現有規則加 1,210 條別名勉強放得下，文章每月還在長，撐不久。可行的路有兩條：在靜態資產前面加一支 Worker 查別名表回 301，或註冊一個短網址網域（例如 `twmd.tw/a/123`）。兩者都是新的基礎設施與費用決定。
3. **用語頁要不要也有英文別名或短碼？** 2,033 頁，中文 id。現在複製出去是編碼網址，不會斷但很長。

## 七、還沒做的

- **截圖那條原始中文網址的來源沒查到**（見 §一之1）。最可能是瀏覽器網址列複製，沒有實測各家瀏覽器（Safari、iOS、Android Chrome、各 App 內建瀏覽器）複製出來的是哪種寫法。
- 各平台實際發文驗證（§二「未驗」那幾格）。
- GA4 上線後看社群來源有沒有因為別名轉址掉成 direct（看 `page_referrer` 補法是否生效）。
- 首頁、分類頁、專題頁沒有分享列；這次沒加，等哲宇覺得需要再說。

## 八、第二輪：用語頁的英文別名與分享列（12-10 下午）

哲宇看完第一輪後回「用語頁也做別名＋進化分享功能」。§六第 3 條就此定案。

### 別名怎麼來

用語詞條頁的網址是中文 id（`/terminology/128位元/`），全站 2,308 頁（sitemap 裡帶中文的 2,033 條是其中一部分）。詞條 yaml 有人寫的 `english` 欄（231 條），其餘有翻譯產線產的英文釋義（`data/terminology/_i18n/en.json`），兩者都能轉成英文 slug：`/terminology/128-bits/`。新產生器 `scripts/core/generate-terminology-aliases.mjs` 照文章別名同一套紀律：

- 登記檔 `config/terminology-aliases.json` 只增不改，釋義之後改了別名也不動，分享出去的網址不會死。
- 詞條 id 本來就是 ASCII 的（`awsl`、`Android` 等 226 條）不發別名，網址本身就貼得出去。
- 別名不准跟真實詞條 id 或保留路徑（`converter`、`index`）相同，大小寫不分；同一個英文撞名就加 `-2`、`-3`（83 組、174 條）。
- 接進 `npm run prebuild:aliases`，新詞條每次 build 自動補；`--check` 模式可以在 CI 用。
- 首跑產生 2,082 條。

別名同樣不進 sitemap、不進 canonical／hreflang（`astro.config.mjs` 的 sitemap 過濾與 `check-url-contract.mjs` 的洩漏檢查都改成兩份登記檔一起讀），`_redirects` 產生器也對用語別名讓路。

### 別名頁跟文章共用一個元件

第一輪寫在文章路由裡的跳轉殼抽成 `src/components/AliasRedirect.astro`，文章與用語共用：卡片欄位跟正本逐字相同、og:url 指回正本、跳轉前保存外站來源、跳轉帶上 query 與 #。用語路由的寫法是 `src/components/AliasGate.astro` 包住整頁：有別名就只輸出跳轉殼，否則輸出原本的頁面（Astro 運算式裡不准有 `<!-- -->` 註解，用語頁通篇都是，包一層元件才不用改頁面本體）。

### 用語頁的分享列

原本只有一顆「🔗 複製連結」。換成新元件 `src/components/share/ShareLinks.astro`：Threads、X、Facebook、LINE 四顆平台鈕，一顆複製連結，以及只在手機（瀏覽器有 `navigator.share`）才出現的「分享」鈕叫系統分享表。送出的網址是英文別名，分享文字是該詞條的頁面標題。圖示抽成 `src/components/share/share-icons.ts`，往後其他頁要加分享列直接用這個元件。

### 防退化

`tests/share-url.test.mjs` 加兩項：2,308 個詞條頁的分享網址都必須是 ASCII、有結尾斜線、沒有雙重編碼；用語別名登記檔格式合法、不撞真實詞條、指向的詞條都存在。

### 第二輪驗證

本機完整 build 通過：「2308 個詞條＋2082 條英文別名」「1212 篇文章＋1210 條英文別名」，網址規則檢查追蹤別名 3,292 條、對外公告洩漏 0，sitemap 裡沒有任何別名。

| 檢查           | 結果                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 別名頁卡片欄位 | 用語 2,082／2,082、文章 1,210／1,210，og:title／description／image／url 跟正本頁逐字相同（第一輪的文章別名改用共用元件後重驗） |
| 用語頁分享參數 | 全部 2,308 頁的 `url=` 都是 ASCII，雙重編碼 0 頁；ASCII id 的頁（`/terminology/Android/`）送自己                               |
| 複製鈕         | 在帶 `?utm_source=x#a` 的頁面按複製，寫入 `https://taiwan.md/terminology/internet/`，狀態列顯示「已複製！」                    |
| 別名跳轉       | `/terminology/internet/` 落地在 `/terminology/網際網路/`                                                                       |
| 原生分享鈕     | 瀏覽器有 `navigator.share` 才出現；Chrome 桌機版（macOS／Windows）也支援，所以桌機 Chrome 也看得到，按下去叫系統分享表         |
| 測試與閘門     | `test:contracts`（含新增兩項）、`npm test`、UI／模板語言閘門、埋點稽核、別名登記檔 `--check` 皆通過                            |

截圖：[desktop-term-share.png](share-copy-ux-2026-12-10/desktop-term-share.png)、[mobile-term-share.png](share-copy-ux-2026-12-10/mobile-term-share.png)（〈網際網路〉詞條頁）。

用語別名的英文來自翻譯產線的釋義，品質跟釋義一樣：大多貼切，少數偏直譯（例：〈儲存格〉→ `storage-slot`）。別名凍住之後不會跟著釋義修正而變；覺得哪一條難看，手改登記檔、舊的那條留著不刪就好。
