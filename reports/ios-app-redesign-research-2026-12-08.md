---
title: 'iOS App 改版研究：內容永遠最新、精選推播、登入'
date: 2026-12-08
type: 'research-decision'
status: 'v1.0（限制見 §七）'
related:
  - 'reports/ios-app-research-2026-11-02.md'
  - 'reports/ios-app-implementation-plan-2026-11-02.md'
  - 'reports/feedback-login-system-design-2026-06-01.md'
---

# iOS App 改版研究：內容永遠最新、精選推播、登入

> 給哲宇。研究＋決策報告，沒有改 app 程式碼。
> 現況數字來自 repo、App Store Connect API、GitHub Release、GA4 唯讀查詢（皆 2026-12-08）。業界與 Apple 條款出處列在 §八。

## 一句話結論

App 現在的內容本身已經是 `knowledge/` 的投影（同一支 `renderArticleHtml` 產內容包），真正會讓它變成「兩套維護」的只有一處：**文章樣式 CSS 被編進 App 本體**，網站一加新模組，App 要送審才跟得上。把樣式搬進內容包、把產包從每月改成每天、再加一條「精選訊號」檔，App 就能在不送審的情況下跟網站同步，推播與同步收藏都可以先不碰帳號。

## 三個最關鍵的建議

1. **樣式跟著內容包走，不跟著 App 走。** `tokens.css`、`article-modules.css` 改成內容包裡的一張表，App 只保留讀取器外殼與 `reader.js`。CSS 不是可執行程式碼，不牴觸審查條款 2.5.2，JS 留在 App 本體。做完之後網站改版，App 不用動。
2. **推播先做「不需要伺服器的推播」。** 網站多產一支 `api/app-feed.json`（精選＝已發孢子的文章＋週報），App 用背景更新抓它，有新的就發本機通知。零裝置識別碼、零後端，符合 App 現在「不收集任何資料」的隱私標籤。等需要準時送達再上 APNs＋Cloudflare Worker。
3. **登入不是好用的前提。** 收藏與閱讀進度用 iCloud（CloudKit 私有資料庫）同步，不經過我們的伺服器、也不用帳號。只有「回報勘誤」「讀者確認」這類要對外留下身份的動作，才請讀者用 Sign in with Apple 登入，接到現有 Supabase。

---

## 一、現況盤點（一手證據）

### 1.1 App 版本與上架

- 1.0 於 11/07 上架，1.0.1（花磚圖示）12/04 送出，目前兩版都是 `READY_FOR_SALE`（App Store Connect API 唯讀查詢，2026-12-08）。
- App Store 評論：0 則。
- 11 月實作規劃 §十三排的 v1.1（Spotlight、App Intents、iCloud 同步、地圖、歷史上的今天、產包改每日排程）**一項都還沒做**（`apps/ios` 原始碼 grep `CoreSpotlight`／`CloudKit`／`AppIntent`／`BGTaskScheduler`／`UNUserNotification` 皆 0）。

### 1.2 內容怎麼進 App

```text
knowledge/**.md（SSOT）
   │ scripts/app/render.mjs（網站同一支 renderArticleHtml）
   │ scripts/app/pack.py → 每語一個 SQLite＋LZMA
   ▼
GitHub Release「app-packs」：index.json ＋ pack-{13 語}.sqlite.lzma
   ▼
App：每 6 小時最多抓一次 index.json，sha256 不同才整包下載替換
     內建 zh-TW／en／ja 三包（tools/seed-packs.sh）
```

- 產包頻率：Release 資產最後更新 **2026-12-01 04:12（台北）**，跟 11/10 記憶寫的「每月 1 號由 Mac Studio 排程」一致。排程不在 repo 裡（11 月全面盤點也找不到），12-07 已把 App 文案「每天同步」改成「定期更新」（`eb9d5bb063`）。
- 意思是：網站每天長十幾篇新文（vitals 7 天 +164），App 讀者最慢要等一個月才看到。

### 1.3 會過期的地方：樣式編在 App 本體

`ReaderDocument.swift` 把 `tokens.css`＋`article-modules.css`＋`reader.css` 內嵌進每篇文章。前兩支是 `tools/sync-web-assets.sh` 從網站複製進來、跟著 App 二進位送審的。

實測 1.0.1 內建樣式跟網站 `origin/main` 的差距：

| 檔案                  | App 內建 | 網站現行 | diff 行數 |
| --------------------- | -------- | -------- | --------- |
| `article-modules.css` | 1,567 行 | 1,739 行 | 172       |
| `tokens.css`          | 296 行   | 390 行   | 138       |

12/02 網站新增 `tw-map` 模組，下一次產包的文章 HTML 會帶這個模組，但 App 1.0.1 沒有它的樣式。主工作區那三個未 commit 的檔（OBSERVER-QUEUE #140）就是有人跑了 `sync-web-assets.sh` 想追上，要發 1.0.2 送審才會到讀者手上。**這就是「兩套維護」的實際樣子：內容一套自動、樣式一套要人記得同步再送審。**

### 1.4 誰在用（能拿到的數據）

App 刻意不收任何分析資料（`PrivacyInfo.xcprivacy` 收集類型為空），App Store Connect 分析 API 對現有金鑰回 403。目前唯一的使用量代理是 Release 資產下載次數（12/01 重新上傳後歸零起算，到 12/08）：

| 資產                     | 下載 |
| ------------------------ | ---- |
| `index.json`（更新檢查） | 214  |
| zh-TW 包                 | 46   |
| en 包                    | 21   |
| ja 包                    | 5    |
| ko、de                   | 各 3 |
| fr、es                   | 各 2 |
| ar                       | 1    |
| hi、id、pt、ru、vi       | 0    |

推論：一週內拿到 12 月內容的裝置大約是幾十台的量級，中文為主、英文次之。zh-TW、en、ja 是內建包，這裡的下載數只算「已安裝且有開 App 的人拿到更新」，不是新安裝。

### 1.5 網站讀者（GA4，2026-11-10 → 12-07，28 天）

台灣讀者 60,991 人（中國 95,480 人裡多數是 11 月研究已辨識的自動流量，這裡不採用）。

| 台灣讀者的平台 | 人數   | 比例  | 每人互動 | 每人頁數 |
| -------------- | ------ | ----- | -------- | -------- |
| iPhone         | 28,025 | 46.0% | 47 秒    | 1.37     |
| Android 手機   | 14,011 | 23.0% | 87 秒    | 1.56     |
| Windows 桌機   | 13,803 | 22.6% | 128 秒   | 1.74     |
| Mac            | 3,854  | 6.3%  | 113 秒   | 2.48     |
| iPad           | 868    | 1.4%  | 104 秒   | 1.52     |

- iPhone 從 11 月的 35.9% 升到 46.0%，仍是台灣最大平台，但**每人只停 47 秒，是所有平台最短**（11 月是 71 秒）。長文在 iPhone Safari 上讀得最淺，這是 App 閱讀體驗唯一有大量人口可以爭取的地方。
- 回訪讀者 7,406 人，佔台灣讀者約 11%，iPhone 回訪約 9%。App 的目標讀者就是這一小群。
- 台灣工作階段來源：自然搜尋 62%、直接造訪 19%、推薦連結 14%、AI 助理 374 次。
- iOS 讀者國家：台灣 28,890、日本 3,454、美國 2,400，其後澳洲、新加坡、英國、香港、越南、德國、加拿大各 500–800。海外台灣人與日本讀者是第二群。
- 推薦來源裡出現 `web.toddleapp.com`（學校教學平台）26 次，以及多個 `officeapps.live.com`（在 Word 裡點連結）來源。量很小，但它說明「老師備課、學生寫報告時引用」這個情境是真的，而且發生在桌機與網頁上。

結論跟 11 月研究一致：多數人從搜尋進來讀一篇就走，App 不是拉新管道。它服務的是會回來的那一成常客、海外與日本讀者，以及想在手機上留一份不受網路過濾影響的副本的人。

### 1.6 精選在 repo 裡是什麼

- `featured: true` 是一個旗標，zh 有 179 篇，用於首頁展間與 App「精選」列。它沒有「何時被選上」的時間點，不能直接當推播訊號。
- 真正有時間點的策展訊號是**孢子**：`docs/factory/spore-log.json` 174 筆，近幾個月每月 6–12 支，每支對應一篇被挑出來推的文章。
- 另外有每週日的週報（BCC 給近 90 天共生圈，12/07 起改走 Cloudflare Email Service）。
- `public/api/latest.json` 已經每天產出各語最新 30 篇。

### 1.7 登入現況

- Supabase 已上線，網站回報掛件支援 Google、GitHub、Email magic link（`src/scripts/feedback/backend.ts`），`twmd-feedback-triage` 每天把回報轉成 issue。
- 11/02 那班遇到 92 筆回報裡 74 筆是用 Taiwan.md 自己 SOP 用語偽裝的提示注入（要求貼出 service key）。任何新的寫入入口都會吃到同一批攻擊。
- `article_confirmations`（讀者複核轉正）的表還沒建（ROUTINE.md 註 ²⁷）。

---

## 二、App 存在的理由

| 情境                       | 網站（含加到主畫面）夠嗎             | App 才做得到的                 |
| -------------------------- | ------------------------------------ | ------------------------------ |
| 搜尋進來讀一篇             | 夠，而且比較快                       | 無                             |
| 常客想知道有新文章         | 弱（要自己記得回來）                 | 通知、Widget、「今日一篇」     |
| 通勤、飛機、山區離線讀     | 弱（PWA 快取不可控）                 | 13 語全文＋全文搜尋整包離線    |
| 網路被過濾的環境           | 做不到                               | 裝置上的完整副本（主權保存）   |
| 收藏、讀到哪、跨裝置接著讀 | 要帳號                               | iCloud 同步，不需帳號          |
| 老師備課、學生寫報告       | 夠（實際發生在桌機與 Word 裡，§1.5） | 一鍵複製引用、Spotlight 找收藏 |
| 外國讀者旅行前讀           | 夠                                   | 離線包，旅途中不用網路         |

直說：**一次性讀者用網站就好**，App 不要去搶這群人。App 的投資報酬集中在三件事：iPhone 上讀得比 Safari 舒服（47 秒那一格）、把常客叫回來、離線副本。改版都往這三件事加碼，其餘照抄網站即可。

---

## 三、內容永遠最新、不維護兩套

### 3.1 方案比較

| 方案                                        | 網站改版時 App 要動嗎 | 新內容要送審嗎 | 離線         | 評語                                     |
| ------------------------------------------- | --------------------- | -------------- | ------------ | ---------------------------------------- |
| A. 現況：內容包＋樣式編在 App               | 加模組就要            | 樣式要         | 完整         | 內容一套、樣式一套                       |
| **B. 內容包帶樣式＋每日產包＋增量**（推薦） | 不用                  | 不用           | 完整         | 單一產線，App 只剩外殼                   |
| C. 直接拉 `public/api` JSON 逐篇抓          | 不用                  | 不用           | 只有讀過的篇 | 少一條產線，但離線與搜尋承諾破掉         |
| D. WebView 直接開 taiwan.md                 | 不用                  | 不用           | 幾乎沒有     | 審查 4.2 風險最高，也失去 App 存在的理由 |

### 3.2 方案 B 怎麼做

1. **樣式進包**：`pack.py` 多一張 `assets(name, body, sha256)`，放 `tokens.css`、`article-modules.css`。`ReaderDocument` 改成優先讀包內樣式，讀不到才用 App 內建版。`sync-web-assets.sh` 退役，主樹那三個未 commit 檔就不用再處理。`reader.js` 留在 App 本體：條款 2.5.2 不允許下載會新增或改變功能的程式碼，樣式表只改外觀，JS 會改行為，兩者要分開放。
2. **包裡記讀取器契約版本**：`meta` 加 `readerContract`。網站若出現需要新 JS 才能動的模組（例如互動圖表），產包時偵測到超出 App 能力的模組，HTML 退成靜態卡片加「在網站開啟」連結，不會出現壞掉的區塊。
3. **每日產包**：排到 mouhouse 的 launchd（今天剛搬過去的 routine 宿主），或 GitHub Actions 排程（11 月規劃 §八原案）。產包全量不到 30 秒，失敗就不上傳、App 繼續用舊包。
4. **增量更新**：每語整包約 9–13 MB，每天整包下載會吃掉讀者的行動數據。產包時同時產 `delta-{lang}-{日期}.json`（只含 `contentHash` 變了的篇），App 有 delta 就套 delta，落後太多才抓整包。
5. **App 首頁「最新」列**：有網路時直接讀 `api/latest.json` 顯示標題，點進去若本機包還沒有這篇，就先用網路版 HTML 顯示（同一支渲染器產的），下次產包再收進離線包。

做完之後，網站改版 App 不用動，只有「讀取器外殼本身要新能力」才需要發新版。

---

## 四、推播

### 4.1 推什麼

- 訊號來源：孢子發出去的文章（`spore-log.json` 新增一筆＝一則候選），加上每週日週報。不用 `featured` 旗標，它沒有時間點。
- 網站新增 `api/app-feed.json`：最近 30 則精選事件（文章 key、各語標題、原因：「本週孢子」「週報」），由孢子發布流程與週報流程各寫一行，跟網站一起部署。

### 4.2 誰來送：分兩階段

| 階段 | 做法                                                                                | 要的基礎設施                 | 隱私                                     |
| ---- | ----------------------------------------------------------------------------------- | ---------------------------- | ---------------------------------------- |
| P1   | App 背景更新（`BGAppRefreshTask`）抓 `app-feed.json`，有新條目就發本機通知          | 無                           | 不送任何識別碼，隱私標籤不用改           |
| P2   | APNs：Cloudflare Worker 存裝置 token 與訂閱分類（D1），孢子發布流程呼叫 Worker 發送 | Worker＋D1＋APNs 金鑰（.p8） | 要收裝置 token，隱私標籤要改、政策要更新 |

P1 的限制是 iOS 決定背景更新何時跑：Apple 開發者論壇的官方回覆說，時機主要看裝置狀態與使用習慣，常開的 App 拿到較多次、固定時段開的 App 會在那之前先更新、很少開的 App 可能完全拿不到（見參考資料）。所以通知會晚，對很少開 App 的人甚至不會來。對「精選文章」這種不追時效的內容，晚半天可以接受，所以建議先做 P1，等真的有「選舉開票夜」這種追時效的需求再上 P2。

### 4.3 不打擾的原則

- 預設關閉，第一次讀完一篇文章後才問要不要開，不在首次啟動就跳權限窗。
- 每週最多 2 則，22:00–08:00 不發。
- 可以只訂某幾個分類，或只收週報。
- 通知點進去直接開那篇文章，不開首頁。
- 條款 4.5.4：推播不能是 App 運作的必要條件，帶推廣性質的推播要先在 App 內明確同意、也要能在 App 內關掉。精選文章推播比較接近推廣，照這個標準做。

業界參照：

- 紐約時報 2014 年起讓讀者訂主題推播，由專職編輯團隊決定推什麼，主要看兩個數字：點開率與取消訂閱率。他們觀察到讀者沒點開某主題的推播，下一則就不該再推同主題。另一個提醒是美聯社提供十幾個主題開關，實際去調的人很少，所以分類開關做三四個就好。
- 推播廠商 Pushwoosh 2025 年分析 213 個新聞 App，發推頻率跟取消率幾乎無相關，iOS 推播同意率約五成。這份資料來自推播廠商自家客戶，只當參考。新聞 App 平均一天 8 則的節奏不適合我們：Taiwan.md 不是即時新聞，一週兩則以內才符合「策展」的身份。

### 4.4 跟 routine 飛輪怎麼接

- P1：孢子發布流程（SPORE-PUBLISH-PIPELINE）多一步「append `app-feed` 一行」，週報流程 Stage 5 同樣一行。網站部署後 App 自己會抓到，不需要新 routine。
- P2：同一步改成「append 一行＋呼叫 Worker」。發送是對外動作，屬 MANIFESTO §自主權邊界「對外溝通」。哲宇已授權孢子內容 OK 即發（2026-06-14），推播要不要沿用這份授權是 §六 的決策題。

---

## 五、使用者體驗與登入

### 5.1 登入要解決的問題，各有不用帳號的解法

| 問題                 | 需要帳號嗎   | 建議                                                         |
| -------------------- | ------------ | ------------------------------------------------------------ |
| 收藏、閱讀進度同步   | 不需要       | CloudKit 私有資料庫，資料在讀者自己的 iCloud                 |
| 回報勘誤             | 需要身份     | Sign in with Apple → Supabase `signInWithIdToken`            |
| 讀者確認（複核轉正） | 需要獨立帳號 | 同上，每個 Apple ID 一票，對接未建的 `article_confirmations` |
| 推播偏好             | 不需要       | 存本機，P2 才跟著 token 存 Worker                            |

維基百科 App 是反面參照：閱讀清單同步要登入維基帳號，設計上是選擇加入、沒同意就不存伺服器，但自建同步後端仍是它的事故高發區（11 月研究引用的 T431140，有使用者一千多筆收藏消失）。我們沒有人力維護同步後端，CloudKit 把這件事交給 Apple，也讓我們的伺服器碰不到讀者的閱讀紀錄。

### 5.2 跟網站帳號怎麼通

網站回報掛件在 Supabase 上已經開了 Google、GitHub、Email 三種登入。App 加 Apple 登入後，同一個 email 在 Supabase 會是兩個 identity，需要開 Supabase 的「同 email 自動連結」或在設定頁提供手動綁定。Sign in with Apple 若讀者選「隱藏我的 email」，會拿到中繼 email，就連不上網站帳號，這點要在登入頁說清楚，不強求。

### 5.3 審查與隱私

- App 內若提供 Google 登入，條款 4.8 要求同時提供一個有隱私保護的登入選項，而且登入要在 App 內完成，不能把人丟到外部瀏覽器。建議 App 只放 Apple 登入，最單純。
- 有帳號就必須在 App 內提供刪除帳號（5.1.1(v)）。只有停用不算數，用 Sign in with Apple 的話刪除時要呼叫 Apple 的 REST API 撤銷 token，而且這條全球適用，不只在法律要求的地區。
- Supabase 官方建議 iOS 用原生 Sign in with Apple 拿 ID token，再呼叫 `signInWithIdToken`，不走網頁 OAuth 跳轉。只做 iOS 可以不設 Services ID。常見失敗是 nonce 不一致（送 Apple 的要雜湊、送 Supabase 的要原文）。Apple 只在第一次登入時給名字，要當下存起來。
- iCloud 同步：CloudKit 私有資料庫的資料算在讀者自己的 iCloud 容量裡，開發者不付費，我們也讀不到內容。讀者 iCloud 滿了會同步失敗，要在 App 內提示。
- 登入只在送出回報或確認時觸發（延用網站設計的「先寫再登入」），讀、搜、收藏永遠不要求登入。
- 新入口會吃到 11/02 那批提示注入：App 送出的回報走同一條 triage 管線，`page_kind`、`category` 這類欄位要由 App 端填固定值，不讓使用者自由輸入。

### 5.4 主權視角

- 閱讀紀錄與收藏留在讀者的裝置與 iCloud，我們的伺服器不知道誰讀了什麼。
- 唯一會離開裝置的是讀者主動送出的回報、確認，與（P2 才有的）推播 token。
- 內容包同時放 GitHub Release。若要多一個不在美國單一供應商上的副本，Cloudflare R2 鏡像是 11 月規劃已列的退路。

---

## 六、路線圖與決策清單

### 6.1 分階段

| 階段          | 內容                                                                         | 工作量（估）     | 要送審   | 最有感的地方                   |
| ------------- | ---------------------------------------------------------------------------- | ---------------- | -------- | ------------------------------ |
| 0（本週可做） | 產包改每日排程（mouhouse launchd 或 Actions），不動 App                      | 0.5 天           | 否       | 讀者從等一個月變成隔天就有新文 |
| 1（1.1 版）   | 樣式進包＋readerContract 退化、首頁「最新」列讀 `latest.json`、delta 增量    | 3–5 天           | 是，一次 | 之後網站改版 App 不用跟        |
| 2（1.2 版）   | `app-feed.json`＋背景更新本機通知、iCloud 同步收藏與進度、Spotlight 收錄收藏 | 4–6 天           | 是       | 常客會被叫回來、換手機收藏還在 |
| 3（1.3 版）   | Sign in with Apple＋App 內回報勘誤＋讀者確認、帳號刪除                       | 4–6 天＋Supabase | 是       | App 讀者變成共寫者             |
| 4（看需求）   | APNs＋Worker＋D1、訂閱分類                                                   | 3–4 天           | 是       | 追時效的事件（選舉夜）準時送達 |

### 6.2 要哲宇決定的事

1. 產包頻率改每天，跑在 mouhouse launchd 還是 GitHub Actions？（推薦 Actions：不佔週額度、不依賴某台機器開著）
2. 推播的「精選」就是孢子＋週報嗎？還是要另外有人工挑選的推播清單？
3. 推播要不要沿用孢子「內容 OK 即發」的授權，還是每則要你按？
4. 登入只做 Sign in with Apple，不在 App 放 Google／GitHub，可以嗎？
5. 讀者確認（`article_confirmations`）要不要跟 App 登入一起做？這會動到 curation 轉正規則。
6. 主樹那三個 iOS 未 commit 檔（OBSERVER-QUEUE #140）：建議不發 1.0.2 追樣式，直接等階段 1 一次解決，那三檔可以丟掉。

### 6.3 要你親手做的

- Apple Developer：App ID 開 Push Notifications（階段 4）、iCloud／CloudKit container（階段 2）、Sign in with Apple capability（階段 3）。
- APNs 認證金鑰 .p8（階段 4），放進 Cloudflare Worker secret。
- Supabase：開 Apple provider，填 Services ID 與金鑰（階段 3）。
- App Store Connect：每次送審、App 隱私問卷更新（階段 3、4 會改「收集的資料」）。

---

## 七、限制

- 工作量都是估算，以一個熟 SwiftUI 的開發者計。
- App 本身沒有任何使用數據，§1.4 的裝置數是從 Release 下載次數推的量級，不是安裝數。若想知道 App 真實留存，可以在 App Store Connect 網頁開「App 分析」（Apple 匿名彙總、不需在 App 裡加追蹤），現有 API 金鑰讀不到。
- 業界資料多是 2014–2019 年的報導，或推播廠商自家客戶的統計，只當方向參考。Apple 條款會改版，送審前對照當時的 App Review Guidelines 原文。
- 2.5.2 的條文原文本次沒有直接讀到（搜尋只拿到開發者論壇的轉述），「樣式表可以下載、JS 不行」的判斷依據是條文精神與 11 月規劃的既有論證，送 1.1 版時在審查備註寫清楚內容包只有 HTML 與 CSS。
- 甦醒只讀了 wake-context 的 MANIFESTO 身份核心、handoff、現況段，沒有讀完全份到 `wake:END`，跟 BECOME §1.3 的完整讀取規則不符，照實記下。

## 八、參考資料

Apple 條款與平台行為：

- App Review Guidelines（4.2、4.5.4、4.8、2.5.2）：<https://developer.apple.com/app-store/review/guidelines/>
- 5.1.1(v) 帳號刪除：<https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/>
- 推廣推播要先同意：<https://developer.apple.com/app-store/subscriptions/>
- 背景更新的頻率由系統決定：<https://developer.apple.com/forums/thread/729824>、<https://developer.apple.com/forums/thread/725675>
- CloudKit 私有資料庫算讀者容量：<https://developer.apple.com/documentation/cloudkit/ckcontainer/privateclouddatabase>、<https://developer.apple.com/forums/thread/80756>
- 2.5.2 論壇轉述：<https://developer.apple.com/forums/thread/52161>

登入：

- Supabase 原生 Sign in with Apple：<https://supabase.com/docs/guides/auth/social-sign-in/auth-apple?platform=swift>、<https://supabase.com/docs/reference/swift/auth-signinwithidtoken>
- nonce 不一致的已知問題：<https://github.com/supabase/auth-js/pull/603>

閱讀與新聞 App：

- 維基百科閱讀清單同步是選擇加入、要登入，使用者沒同意前不存伺服器：<https://www.mediawiki.org/wiki/Wikimedia_Apps/Synced_Reading_Lists>、<https://apps.apple.com/us/app/wikipedia/id324715238>
- Readwise Reader 讓讀者選哪些分類離線快取，Feed 預設不快取以免 App 膨脹：<https://docs.readwise.io/reader/docs/faqs>
- 紐約時報推播團隊：<https://digiday.com/media/inside-new-york-times-new-push-notifications-team/>、<https://www.niemanlab.org/2015/08/push-it-a-look-behind-the-scenes-of-a-new-york-times-notification/>
- 推播數量越來越多，出版者轉向精準推送（含美聯社主題開關少有人用）：<https://digiday.com/media/push-notifications-pile-publishers-look-get-targeted>
- Pushwoosh 2025 新聞 App 推播研究（廠商資料）：<https://www.pushwoosh.com/blog/push-notifications-news-apps/>
- 11 月研究的同類 App 比較（Wikipedia、Kiwix、Readwise、Artifact、Apple News、報導者、《海上的島》）：`reports/ios-app-research-2026-11-02.md` §四

🧬

---

_v1.0 | 2026-12-08 ios-app-redesign-research — 補 GA4 28 天數據、Apple 條款與業界出處_
_v0.1 | 2026-12-08 ios-app-redesign-research — 主線派工的研究報告初稿_
