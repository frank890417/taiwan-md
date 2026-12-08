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

App 現在的內容本身已經是 `knowledge/` 的投影（同一支 `renderArticleHtml` 產內容包），真正會讓它變成「兩套維護」的只有一處：**文章樣式 CSS 被編進 App 本體**，網站一加新模組，App 要重新建置送審才跟得上。把樣式搬進內容包、把產包從每月改成每天，App 就能在不送審的情況下跟網站同步。推播卡在另一件事：**repo 裡現在沒有「精選文章出來」這個事件**（孢子 9–11 月停擺、`featured` 三個月只多 1 篇），要先決定誰、多久挑一次，推播技術反而是小事。收藏同步可以完全不碰帳號。

## 三個最關鍵的建議

1. **樣式跟著內容包走，不跟著 App 走。** `tokens.css`、`article-modules.css` 改成內容包裡的一張表，App 只保留讀取器外殼與 `reader.js`。CSS 不是可執行程式碼，不牴觸審查條款 2.5.2，JS 留在 App 本體。做完之後網站改版，App 不用動。
2. **先建立「每週精選」這個策展動作，再決定怎麼送。** 網站多一支 `api/app-feed.json`，每週放 1–2 篇精選。送法有取捨：App 背景更新＋本機通知零後端、零識別碼，但 iOS 不太給少開的 App 背景時間，叫不回已經流失的常客，只服務本來就常開的人（跟 Widget 重疊）。要真的把人叫回來就得上 APNs，而同一支 Cloudflare Worker 也能送 Web Push 給 Android 與桌機讀者，一份精選訊號、全平台共用。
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

`ReaderDocument.swift` 把 `tokens.css`＋`article-modules.css`＋`reader.css` 內嵌進每篇文章。前兩支由 `tools/sync-web-assets.sh` 從網站複製進來，跟著 App 二進位送審。

- `tools/testflight.sh` 第一步就會跑 `sync-web-assets.sh`，所以每次出版本時樣式會跟網站對齊。網站樣式 12/03 之後沒有再改，1.0.1（12/04–05 建置）**推論**已經帶著當時的網站樣式、含 12/02 新增的 `tw-map`。
- 但同步出來的檔從來沒 commit：repo 裡的 `apps/ios/App/Resources/Web/` 還停在 11/02 版本，跟網站差 `article-modules.css` 172 行、`tokens.css` 138 行。主工作區那三個未 commit 檔（12/07 15:19 修改）就是建置留下的副產品，每出一次版就髒一次主樹。
- 結構問題不變：網站只要新增一個 `tw-*` 模組，下一次月包就會帶著 App 沒有樣式的 HTML，直到有人重新建置、送審、讀者更新 App。**內容一套自動，樣式一套綁在送審節奏上。**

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

- 這 28 天含 11/28 九合一選舉夜，台灣讀者比 11 月研究多一倍，iPhone 進站最多的是首頁（10,911 次）與選舉頁（候選人頁 2,674、選舉首頁 1,249），整體的 47 秒被這些短停留頁拉低。
- **只看知識文章頁**（14 個分類路徑）：iPhone 每人 73 秒、Android 手機 119 秒、Windows 140 秒、Mac 125 秒。同樣是手機，iPhone 比 Android 少四成，差距仍在。這可能是 iPhone Safari 上真的讀得比較淺，也可能是 GA 在 iOS Safari 的停留時間量測偏低，App 上線改版後要另外驗，目前只當假設。
- 回訪讀者 7,406 人，佔台灣讀者約 11%，iPhone 回訪約 9%。App 的目標讀者就是這一小群。
- 台灣工作階段來源：自然搜尋 62%、直接造訪 19%、推薦連結 14%、AI 助理 374 次。
- iOS 讀者國家：台灣 28,890、日本 3,454、美國 2,400，其後澳洲、新加坡、英國、香港、越南、德國、加拿大各 500–800。海外台灣人與日本讀者是第二群。
- 推薦來源裡出現 `web.toddleapp.com`（學校教學平台）26 次，以及多個 `officeapps.live.com`（在 Word 裡點連結）來源。量很小，但它說明「老師備課、學生寫報告時引用」這個情境是真的，而且發生在桌機與網頁上。

結論跟 11 月研究一致：多數人從搜尋進來讀一篇就走，App 不是拉新管道。它服務的是會回來的那一成常客、海外與日本讀者，以及想在手機上留一份不受網路過濾影響的副本的人。

### 1.6 精選在 repo 裡是什麼

- `featured: true` 是一個旗標，用於首頁展間與 App「精選」列（`pack.py` 已帶進內容包）。zh 篇數 9/01 是 178、10/01 是 178、11/01 是 179、12/08 是 179：**三個多月只多 1 篇**。它幾乎是靜態名單，不能當「新精選出來」的訊號。
- 孢子（`docs/factory/spore-log.json`）按月：4 月 54、5 月 49、6 月 40、7 月 11、8 月 12、**9–11 月 0**、12 月 6。12 月那 6 筆都是 `category: meta` 的產品公告（嵌入式小卡、品牌識別），沒有一筆是文章。
- 每週日的週報（BCC 給近 90 天共生圈，12/07 起改走 Cloudflare Email Service）是目前唯一固定節奏的對外策展動作。
- 新文章本身流量很大：`public/api/latest.json` 每天產出各語最新 30 篇，vitals 7 天 +164。

**結論：repo 裡沒有現成的「精選文章出來」事件流。** 推播之前要先長出一個策展動作，§四提出做法。

### 1.7 登入現況

- Supabase 已上線，網站回報掛件的 repo 變數 `PUBLIC_FEEDBACK_PROVIDERS` 是 `google,github,email`（2026-06-01 設定），`twmd-feedback-triage` 每天把回報轉成 issue。
- 11/02 那班遇到 92 筆回報裡 74 筆是用 Taiwan.md 自己 SOP 用語偽裝的提示注入（要求貼出 service key）。任何新的寫入入口都會吃到同一批攻擊。
- `article_confirmations`（讀者複核轉正）的表還沒建（ROUTINE.md 註 ²⁷）。

---

## 二、App 存在的理由

| 情境                       | 網站（含加到主畫面）夠嗎             | App 才做得到的                 |
| -------------------------- | ------------------------------------ | ------------------------------ |
| 搜尋進來讀一篇             | 夠，而且比較快                       | 無                             |
| 常客想知道有新文章         | 可以，但要先做 PWA（見下）           | 通知、Widget、「今日一篇」     |
| 通勤、飛機、山區離線讀     | 弱（網站沒有 service worker）        | 13 語全文＋全文搜尋整包離線    |
| 網路被過濾的環境           | 做不到                               | 裝置上的完整副本（主權保存）   |
| 收藏、讀到哪、跨裝置接著讀 | 要帳號                               | iCloud 同步，不需帳號          |
| 老師備課、學生寫報告       | 夠（實際發生在桌機與 Word 裡，§1.5） | 一鍵複製引用、Spotlight 找收藏 |
| 外國讀者旅行前讀           | 夠                                   | 離線包，旅途中不用網路         |

關於 PWA：iOS 16.4 起，加到主畫面的網頁可以收 Web Push，走的就是 APNs，不需要 Apple 開發者帳號（WebKit 官方公告）。但 taiwan.md 目前沒有 web manifest、也沒有 service worker，而且 Web Push 只在讀者主動「加到主畫面」後才有，iPhone 上這一步很少人會做。所以「通知」這件事，網站做得到但門檻在讀者身上，App 的門檻比較低。

直說：**一次性讀者用網站就好**，App 不要去搶這群人。App 的投資報酬集中在：把常客叫回來、離線副本、以及（待驗證的假設）iPhone 上讀得比 Safari 舒服。改版都往這幾件事加碼，其餘照抄網站即可。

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
3. **每日產包**：排到 mouhouse 的 launchd（今天剛搬過去的 routine 宿主），或 GitHub Actions 排程（11 月規劃 §八原案）。產包全量不到 30 秒，失敗就不上傳、App 繼續用舊包。先找到 Mac Studio 上那條每月 1 號的排程停掉，免得兩邊互相覆蓋。
   - **代價要先處理**：`pack.py` 把產生時間寫進包裡的 `meta`，所以就算內容沒變，每天的 sha256 也會不同，每台裝置每天整包重下（9–13 MB）。改成「時間只寫在 `index.json`、包本身可重現」，內容沒變就不換 sha。
4. **增量更新**：每語整包約 9–13 MB，每天整包下載會吃掉讀者的行動數據。產包時同時產 `delta-{lang}-{日期}.json`（只含 `contentHash` 變了的篇），App 有 delta 就套 delta，落後太多才抓整包。
5. **App 首頁「最新」列**：有網路時直接讀 `api/latest.json` 顯示標題，點進去若本機包還沒有這篇，就先用網路版 HTML 顯示（同一支渲染器產的），下次產包再收進離線包。

6. **補一道產包閘門**：樣式進包之後，送審前就不再有人看 App 版面。產包時檢查包內 HTML 用到的每個 `tw-*` class 都在包內樣式找得到規則，找不到就擋下不上傳（MANIFESTO §14：能機械化的交給儀器）。

做完之後，網站改版 App 不用動，只有「讀取器外殼本身要新能力」才需要發新版。

---

## 四、推播

### 4.1 推什麼

§1.6 查到現有訊號都不能直接用，有三個選項：

| 選項                     | 怎麼產生                                                                                     | 優點                       | 缺點                             |
| ------------------------ | -------------------------------------------------------------------------------------------- | -------------------------- | -------------------------------- |
| A. 新增 `featured: true` | 有人把新文章標成精選，App 比對新舊包就知道                                                   | 不用新檔案                 | 三個月只多 1 篇，等於沒有推播    |
| **B. 每週精選**（推薦）  | 每週日週報流程從當週新文挑 1–2 篇（已過編輯室審、非 `incubating`），寫進 `api/app-feed.json` | 有固定節奏、跟週報同一動作 | 多一個策展判斷，要決定誰有權挑   |
| C. 恢復孢子、孢子即推播  | 孢子發布流程多寫一行                                                                         | 已有發布授權               | 孢子停了三個月，App 推播會跟著停 |

`api/app-feed.json` 的形狀：最近 30 則精選（文章 key、各語標題、一句為什麼值得讀），跟網站一起部署。

### 4.2 誰來送：取捨

| 做法                                                                                 | 要的基礎設施                          | 誰收得到                                            | 隱私                                           |
| ------------------------------------------------------------------------------------ | ------------------------------------- | --------------------------------------------------- | ---------------------------------------------- |
| P1. App 背景更新（`BGAppRefreshTask`）抓 `app-feed.json`，有新條目就發本機通知       | 無                                    | 只有本來就常開 App 的人                             | 不送任何識別碼，隱私標籤不用改                 |
| P2. APNs：Cloudflare Worker 存裝置 token 與訂閱分類（D1），週報流程呼叫 Worker 發送  | Worker＋D1＋APNs 金鑰（.p8）          | 所有開了通知的 App 讀者，含很久沒開的人             | 要存裝置 token，隱私標籤與政策要更新（待確認） |
| P2＋. 同一支 Worker 也送 Web Push（網站做成可加到主畫面＋桌機與 Android 瀏覽器訂閱） | 上面＋網站 manifest 與 service worker | 加上 Android 與桌機讀者（台灣讀者 54% 不在 iPhone） | 同上                                           |

P1 的限制是 iOS 決定背景更新何時跑：Apple 開發者論壇的官方回覆說，時機主要看裝置狀態與使用習慣，常開的 App 拿到較多次、很少開的 App 可能完全拿不到（見參考資料）。推播最想叫回的正是「很少開」的人，所以 **P1 叫不回流失的讀者**，它的作用跟 Widget、「今日一篇」重疊。

建議：P1 可以順手做（成本低、零隱私代價），但不要把它當成推播已解決。若哲宇要的是「精選出來時把人叫回來」，要直接規劃 P2，而且一起考慮 P2＋，讓一份精選訊號同時送到 App 與網站讀者，符合「不要兩套」。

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

- 挑選：週報流程（WEEKLY-REPORT-PIPELINE，每週日）多一步「從當週新文挑 1–2 篇，寫進 `app-feed`」。不需要新 routine，週報本來就會讀整週的產出。
- P1：網站部署後 App 自己會抓到。
- P2：同一步再呼叫 Worker 發送。發送是對外動作，屬 MANIFESTO §自主權邊界「對外溝通」。哲宇已授權孢子內容 OK 即發（2026-06-14），推播要不要比照是 §六 的決策題。
- 週報 12/07 才剛因為寄信服務被停用而改道，推播若掛在週報流程上，週報那一步壞掉時推播也會一起停，要有自己的失敗告警（接既有 `dashboard-alerts`）。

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

網站回報掛件在 Supabase 上已經開了 Google、GitHub、Email 三種登入。App 加 Apple 登入後，Supabase 預設就會把同一個 email 的不同登入方式自動連到同一個使用者（官方文件 Identity Linking），不用另外設定。手動綁定預設關閉，需要時再開。Sign in with Apple 若讀者選「隱藏我的 email」，會拿到中繼 email，自動連結就對不上網站帳號，這點要在登入頁說清楚，不強求。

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

| 階段          | 內容                                                                         | 工作量（估）            | 要送審   | 最有感的地方                     |
| ------------- | ---------------------------------------------------------------------------- | ----------------------- | -------- | -------------------------------- |
| 0（本週可做） | 包改成可重現（時間只寫 index）、停 Mac Studio 每月排程、改每日排程，不動 App | 1 天                    | 否       | 讀者從等一個月變成隔天就有新文   |
| 1（1.1 版）   | 樣式進包＋`tw-*` 對賬閘門＋readerContract 退化、首頁「最新」列、delta 增量   | 3–5 天                  | 是，一次 | 之後網站改版 App 不用跟          |
| 2（1.2 版）   | 週報流程產 `app-feed.json`、本機通知（P1）、iCloud 同步收藏與進度、Spotlight | 4–6 天                  | 是       | 常開的人看到精選、換手機收藏還在 |
| 3（看決策）   | APNs＋Worker＋D1、訂閱分類（P2），可選同一支 Worker 送 Web Push（P2＋）      | 3–4 天，P2＋另加 3–5 天 | 是       | 精選出來時把久沒開的人叫回來     |
| 4（1.3 版）   | Sign in with Apple＋App 內回報勘誤＋讀者確認、帳號刪除                       | 4–6 天＋Supabase        | 是       | App 讀者變成共寫者               |

### 6.2 要哲宇決定的事

1. 產包頻率改每天，跑在 mouhouse launchd 還是 GitHub Actions？（推薦 Actions：不佔週額度、不依賴某台機器開著）
2. 「精選」由誰、多久挑一次？選項：A 新增 `featured`、B 週報流程每週挑 1–2 篇（推薦）、C 恢復孢子並把孢子當推播。
3. 推播目標是「讓常開的人看到」還是「把流失的人叫回來」？前者 P1 就夠，後者要 P2（存裝置 token）。要不要連網站讀者一起（P2＋）？
4. 推播要不要比照孢子「內容 OK 即發」的授權，還是每則要你按？
5. 登入只做 Sign in with Apple，不在 App 放 Google／GitHub，可以嗎？
6. 讀者確認（`article_confirmations`）要不要跟 App 登入一起做？這會動到 curation 轉正規則。
7. 主樹那三個 iOS 檔是 `testflight.sh` 同步出來的副產品，每出一版就會再出現。短期：commit 一次讓 repo 跟上架版本一致，或在 `.gitignore` 排除。階段 1 做完後這三檔就不再需要。

### 6.3 要你親手做的

- Apple Developer：iCloud／CloudKit container（階段 2）、App ID 開 Push Notifications（階段 3）、Sign in with Apple capability（階段 4）。
- APNs 認證金鑰 .p8（階段 3），放進 Cloudflare Worker secret。
- Supabase：開 Apple provider（階段 4，只做 iOS 原生登入可以不設 Services ID）。
- App Store Connect：每次送審、App 隱私問卷更新（階段 3、4 可能要改「收集的資料」，送審前確認）。
- 若要知道 App 真實留存：在 App Store Connect 網頁看「App 分析」（Apple 匿名彙總，不用在 App 裡加追蹤）。

---

## 七、限制

- 工作量都是估算，以一個熟 SwiftUI 的開發者計。
- App 本身沒有任何使用數據，§1.4 的裝置數是從 Release 下載次數推的量級，不是安裝數。若想知道 App 真實留存，可以在 App Store Connect 網頁開「App 分析」（Apple 匿名彙總、不需在 App 裡加追蹤），現有 API 金鑰讀不到。
- 業界資料多是 2014–2019 年的報導，或推播廠商自家客戶的統計，只當方向參考。Apple 條款會改版，送審前對照當時的 App Review Guidelines 原文。
- 2.5.2 的條文原文本次沒有直接讀到（搜尋只拿到開發者論壇的轉述），「樣式表可以下載、JS 不行」的判斷依據是條文精神與 11 月規劃的既有論證，送 1.1 版時在審查備註寫清楚內容包只有 HTML 與 CSS。
- 存 APNs 裝置 token 要不要在隱私標籤申報、申報成哪一類，本次沒有查證，階段 3 送審前確認。
- 「iPhone 讀得比較淺」來自 GA 停留秒數，可能有量測偏差，列為假設。
- 甦醒只讀了 wake-context 的 MANIFESTO 身份核心、handoff、現況段，沒有讀完全份到 `wake:END`，跟 BECOME §1.3 的完整讀取規則不符，照實記下。

## 八、參考資料

Apple 條款與平台行為：

- App Review Guidelines（4.2、4.5.4、4.8、2.5.2）：<https://developer.apple.com/app-store/review/guidelines/>
- 5.1.1(v) 帳號刪除：<https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/>
- 推廣推播要先同意：<https://developer.apple.com/app-store/subscriptions/>
- 背景更新的頻率由系統決定：<https://developer.apple.com/forums/thread/729824>、<https://developer.apple.com/forums/thread/725675>
- CloudKit 私有資料庫算讀者容量：<https://developer.apple.com/documentation/cloudkit/ckcontainer/privateclouddatabase>、<https://developer.apple.com/forums/thread/80756>
- 2.5.2 論壇轉述：<https://developer.apple.com/forums/thread/52161>
- iOS 16.4 起主畫面網頁可收 Web Push：<https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/>

登入：

- Supabase 原生 Sign in with Apple：<https://supabase.com/docs/guides/auth/social-sign-in/auth-apple?platform=swift>、<https://supabase.com/docs/reference/swift/auth-signinwithidtoken>
- nonce 不一致的已知問題：<https://github.com/supabase/auth-js/pull/603>
- Supabase 同 email 自動連結：<https://supabase.com/docs/guides/auth/auth-identity-linking>

閱讀與新聞 App：

- 維基百科閱讀清單同步是選擇加入、要登入，使用者沒同意前不存伺服器：<https://www.mediawiki.org/wiki/Wikimedia_Apps/Synced_Reading_Lists>、<https://apps.apple.com/us/app/wikipedia/id324715238>
- Readwise Reader 讓讀者選哪些分類離線快取，Feed 預設不快取以免 App 膨脹：<https://docs.readwise.io/reader/docs/faqs>
- 紐約時報推播團隊：<https://digiday.com/media/inside-new-york-times-new-push-notifications-team/>、<https://www.niemanlab.org/2015/08/push-it-a-look-behind-the-scenes-of-a-new-york-times-notification/>
- 推播數量越來越多，出版者轉向精準推送（含美聯社主題開關少有人用）：<https://digiday.com/media/push-notifications-pile-publishers-look-get-targeted>
- Pushwoosh 2025 新聞 App 推播研究（廠商資料）：<https://www.pushwoosh.com/blog/push-notifications-news-apps/>
- 11 月研究的同類 App 比較（Wikipedia、Kiwix、Readwise、Artifact、Apple News、報導者、《海上的島》）：`reports/ios-app-research-2026-11-02.md` §四

🧬

---

_v1.1 | 2026-12-08 ios-app-redesign-research — 審閱後修正：1.0.1 建置時已同步樣式、精選訊號在 repo 裡不存在、P1 本機通知叫不回流失讀者、知識頁停留秒數改用 73 秒並降為假設、Supabase 預設自動連結_
_v1.0 | 2026-12-08 ios-app-redesign-research — 補 GA4 28 天數據、Apple 條款與業界出處_
_v0.1 | 2026-12-08 ios-app-redesign-research — 主線派工的研究報告初稿_
