---
title: '孢子發佈與收成：有沒有比瀏覽器自動化更穩的接法'
description: 'Threads、X、Instagram 三平台的發文、讀留言、成效指標，比較官方 API、第三方排程服務、給 agent 用的 MCP 與統一 API、強化版瀏覽器自動化四類路線，附 2026-12-04 查閱的官方文件與定價'
type: 'research'
status: 'proposal'
date: 2026-12-04
session: '2026-12-04-spore-distribution-research'
related:
  - 'docs/pipelines/SOCIAL-POSTING-PIPELINE.md'
  - 'docs/factory/SPORE-PIPELINE.md'
  - 'docs/factory/SPORE-PUBLISH-PIPELINE.md'
  - 'docs/factory/SPORE-HARVEST-PIPELINE.md'
  - 'docs/factory/SPORE-IG-PIPELINE.md'
  - 'scripts/tools/spore-db.py'
  - 'scripts/tools/reach-harvest/'
audience: 'observer-哲宇'
---

# 孢子發佈與收成：有沒有比瀏覽器自動化更穩的接法

> 觸發：哲宇 2026-12-04 晚上：「我們目前如果要恢復發 ig+x+threads 的包子，有沒有比用瀏覽器操作更好與穩定的解法，還有爬文跟數據」，接著補一句：「我主要是不確定最近有什麼 api / repo / 服務可以讓 agent 更好接這些平台」。
>
> 這份只做調查與建議。沒有開帳號、沒有申請開發者 App、沒有授權、沒有付費、沒有發文。所有價格與限制都是 2026-12-04 查官方頁面得到的，查不到原文的標「未查證」。
>
> 同一晚哲宇決定先做試做（§九 第 1 題「先做唯讀試做」），App 由哲宇自己建、自己授權。試做到哪裡、卡在哪裡記在 §十，會持續更新。到目前為止仍然沒有發過任何一則貼文。

---

## 一、結論

**推薦：發文與成效改走三個平台的官方 API（X 用官方 CLI `xurl`，Threads 與 IG 自寫薄腳本），瀏覽器只留給 API 暫時拿不到的兩件事（別人帳號裡提到我們、Threads 關鍵字搜尋）。第一步先做 Threads 唯讀 POC（小規模試做），用 API 把既有孢子的留言和指標抓回來，跟收成班瀏覽器抓的數字對帳。**

理由四條：

1. **瀏覽器這條路的故障都在環境層，修不完。** 6 月 1 日以來有 145 天留下收成班的 commit，其中 12 天因為 Chrome 擴充功能沒連上或沒配對而整班中止（約 8%），另有約 10 天碰到瀏覽器或登入問題，只做了一半或當班重連（X 登入牆連續五天就在這裡），合計約 15%。6/5、12/3 這類連 commit 都沒留下的空班沒算進去。另有 8 月 23 到 27 日 mouhouse 的 Claude Desktop 登入過期，四天零產出。發文那一側踩過的雷（ASCII 數字被吞、中文經 pbcopy 變 Big5、zoom 150% 點不到按鈕、重試造成重複發文）也都是在跟網頁介面搏鬥。API 一次繞過這整層。
2. **X 明文禁止瀏覽器自動化。** X 開發者準則原文：「Non-API automation (scraping, browser automation) results in permanent suspension.」現在發 X、收 X 數字都是腳本操作網頁，帳號風險一直在。Meta（Facebook）的服務條款也要求「未經我們事先同意，您不得使用自動化方式從我們的產品存取或蒐集資料」。
3. **三個平台的官方 API 現在都夠用，而且便宜。** Threads 與 Instagram 的 API 對自家帳號開放，不用送審（Threads 把自己設成「測試者」、Instagram 用 Standard Access）。X 改成按量計費，一則帶網址的貼文 0.20 美元，照一天一則算每月約 6 到 7 美元。
4. **第三方服務多一層卻沒補到我們缺的那塊。** 排程服務底下接的就是同一批官方 API，X 的費用照樣轉嫁或要自備金鑰。我們用得起的那幾家（Buffer、Postiz）透過 API 只給留言數、沒有全文，讀得到留言的 Zernio 又在文件裡找不到 Threads 自回覆。對一個由 Claude 跑腳本的流程來說，直接打官方 API 比較短。

**直接回答「最近有什麼可以讓 agent 更好接」**（細節在 §五）：

- **X**：有官方 CLI `xurl`，能在沒有瀏覽器的機器上授權、上傳圖片，排程直接呼叫。`xurl mcp` 還能接 X 官方託管的 MCP。
- **Threads 與 Instagram**：這兩年官方 API 陸續補上主題標籤、帳號層級的連結點擊、被提及的 webhook、刪文、回覆審核（Threads），以及不綁粉專也能讀成效、用 API 刪貼文（Instagram）。Meta 沒有出 MCP、CLI 或 SDK，但有官方 Threads 範例程式（fbsamples/threads_api）和 Postman 集合可以參考，自寫一支薄腳本最穩。
- **統一社群 API 與排程工具**：Postiz 最接近我們的需求，開源可自架，附 MCP 與 CLI，每個方案都有 API，價目頁寫後續留言會在 Threads 串成串文。Zernio（原名 Late）、Upload-Post、Outstand 也附 MCP、價格便宜。各自缺一角：Postiz 只給留言數、讀不到全文，讀得到留言的 Zernio 文件裡又找不到 Threads 自回覆，Upload-Post、Outstand 這兩點都沒查。

另外要分開講的一件事：**排程發文停用是哲宇親自拍板的，紀錄裡沒有任何一條把原因歸到瀏覽器不穩。** spore-publish 在 6/12 重開實驗兩天後再度停用，7/10 哲宇確認維持關閉，9/5 拍板「維持手動、不設到期日」（ROUTINE.md 註 ¹³、OBSERVER-QUEUE 2026-09-05）。換成 API 只修好最後一哩路，要不要第三度重開排程，是另一題（見 §九）。

---

## 二、現況盤點（repo 裡查到的）

### 帳號

| 平台      | 帳號         | 類型                                                                                                         | 自動化現況                                                          |
| --------- | ------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Threads   | @taiwandotmd | 綁 Instagram 專業帳號                                                                                        | Chrome 擴充功能發文＋收成，87 筆孢子紀錄                            |
| X         | @taiwandotmd | X Premium（藍勾）                                                                                            | Chrome 擴充功能發文，收成常撞登入牆，77 筆孢子紀錄                  |
| Instagram | @taiwandotmd | 專業帳號，**Creator 還是 Business 未確認**（SOCIAL-POSTING 寫 Creator/Biz，carousel 報告寫「目前 Creator」） | spore-log **零筆** instagram 紀錄，輪播產線只做到出圖，發佈從沒接上 |

Instagram 這次其實是第一次接上，好在官方 API 對 Creator 與 Business 兩種專業帳號都支援，帳號類型不影響路線選擇。2026 年 5 月的紀錄是 220 位追蹤者，超過 API 部分指標要求的 100 人門檻。

### 產量與排程

- spore-log 共 170 筆（id 到 #178）：4 月 54 筆、5 月 49、6 月 40、7 月 11、8 月 12，**9 到 11 月零筆**，12 月 2 筆（#177、#178 嵌入式小卡公告，手動發）。
- `twmd-spore-pick-daily`、`twmd-spore-publish-daily` 自 6/14 停用，狀態是「已決的無到期日手動」。
- `twmd-spore-harvest-am` 每天 06:30 在 mouhouse 跑，9 月以來多數是「0 孢子、0 回覆」的空班，因為沒有新孢子。

### 現行做法的接點

- **發文**：SOCIAL-POSTING-PIPELINE v0.7，Chrome 擴充功能操作網頁。圖片用剪貼簿貼進編輯器。中文多段落要走 JXA `NSPasteboard` 才不會被轉碼。Threads 用串文模式一次送出主貼＋自回覆，X 單則內嵌網址。
- **記錄**：`spore-db.py add-spore` 寫發文紀錄到 `spore-log.json`，`add-metrics` 寫成效事件到 `spore-metrics.json`。指標欄位固定五個：`views / likes / reposts / comments / shares`（X 的書籤數慣例寫進 `shares`）。目前 661 筆事件，`source` 欄位有九種拼法（`chrome_mcp`、`chrome-mcp`、`harvest`……）。
- **收成**：SPORE-HARVEST-PIPELINE v3.x，先掃 `threads.com/activity/replies` 與 `/activity`，再逐篇開 permalink 讀標頭數字與留言。X 的回覆在網頁上懶載入抓不到，回覆讀者只能手動。
- **提及追蹤**：`scripts/tools/reach-harvest/` 兩支頁面內腳本，在登入的瀏覽器裡捲 Threads 與 X 的搜尋結果。README 自己註明 Threads 搜尋會漏（11-25 首跑，手動找到的 14 則裡 6 則不在結果中）。
- **點擊**：每則孢子的網址帶 `utm_campaign=s{N}`，但 `fetch-ga4.py` 目前只按 `sessionSourceMedium` 分組，沒有把每則孢子的點擊拆出來。

### 一個會卡住 API 路線的缺口

`public/spore-images/` 與 `public/carousel-images/` 都在 `.gitignore` 裡，配圖**不會部署到正式站**（`https://taiwan.md/spore-images/` 回 404）。Threads 與 Instagram 的 API 都要求圖片放在公開網址，由 Meta 的伺服器來抓。X 可以直接上傳本機檔案，不受影響。走 API 之前要先決定圖放哪裡（見 §七 步驟 0）。

---

## 三、四條路線比較

| 比較項                   | A 官方 API 直連                                                                              | B 第三方排程服務（Buffer、Postiz 為代表）                            | C 強化版瀏覽器自動化（Playwright 專用設定檔）               | **D 混合（推薦）**                       |
| ------------------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| 穩定度                   | 高：不依賴網頁介面、登入狀態、視窗                                                           | 中高：多一家廠商的可用性與政策變動                                   | 中：修好擴充功能斷線與 zoom，登入過期、驗證碼、改版照樣會壞 | 高：主幹走 API，瀏覽器只剩兩件非必要工作 |
| Threads 多圖輪播         | ✅ 2 到 20 張                                                                                | ✅ 多數支援                                                          | ✅                                                          | ✅ API                                   |
| Threads 自回覆帶連結     | ✅ `reply_to_id`，自己的貼文可回                                                             | ✅ Buffer、Postiz、Ayrshare 都能發串文                               | ✅                                                          | ✅ API                                   |
| X 圖片＋內嵌連結         | ✅ 每則最多 4 張圖                                                                           | ✅（Ayrshare 要自備 X 金鑰）                                         | ✅                                                          | ✅ API                                   |
| IG 輪播                  | ✅ 最多 20 張，**只收 JPEG**                                                                 | ✅ 10 到 20 張不等                                                   | ⚠️ 網頁版上傳限 10 張                                       | ✅ API                                   |
| 讀留言全文               | Threads ✅（含所有層）、IG ✅、X ✅（按量計費）                                              | ❌ Buffer、Postiz 的 API 只給留言數，Metricool 只含 IG               | ✅ 但要捲頁面，Threads 巢狀回覆常漏                         | ✅ API                                   |
| 成效指標                 | ✅ 三平台逐則指標（Threads 點擊只有帳號總數）                                                | ⚠️ 有，但 Buffer 標實驗性、各家欄位不一                              | ⚠️ 只看得到網頁上顯示的四捨五入數字                         | ✅ API＋GA4 拆每則點擊                   |
| 提及與關鍵字搜尋         | X ✅，Threads 要送審（advanced access）                                                      | ❌                                                                   | ✅（現在就在用，會漏）                                      | X 走 API，Threads 暫留瀏覽器             |
| 哲宇要做的設定           | 三個開發者後台各一次                                                                         | 開廠商帳號、綁三個社群帳號、付費                                     | 在專用設定檔登入三個帳號一次                                | 同 A                                     |
| 每月費用（一天一則）     | Threads、IG 0，X 約 6 到 7 美元                                                              | Buffer 15 美元（非營利五折），Postiz 23 到 29 美元，X 費用另計或轉嫁 | 0                                                           | 約 6 到 7 美元（只有 X）                 |
| 權杖與登入維護           | Meta 權杖 60 天，每週自動換新就不會過期，X 的 refresh token 換新後要存回（是否一次性未查證） | 廠商幫忙維護，但廠商帳號本身要管                                     | 三個平台的登入狀態都會過期，X 常跳登入牆                    | 同 A                                     |
| 帳號風險                 | 低：平台認可的管道（X 要求開「Automated」標籤）                                              | 低                                                                   | **高**：X 準則明寫瀏覽器自動化會永久停權                    | 低                                       |
| 接進 routine 與 spore-db | 最直接：腳本拿到貼文 id 與 permalink，直接 `add-spore`、`add-metrics`                        | 要多一層轉換，資料在別人家                                           | 沿用現在的流程                                              | 同 A，收成班改讀 API                     |

---

## 四、各平台細節

### 4.1 Threads API

- **發文**：先建容器 `POST /{user-id}/threads`，等約 30 秒，再 `POST /{user-id}/threads_publish`。文字上限 500 字元。一則最多 5 個連結（2025-12-22 起超過會直接失敗）。圖片支援 JPEG、PNG，8 MB 以內，**必須是公開網址**。輪播 2 到 20 張，算一則額度。
- **自回覆**：同樣兩步驟，加 `reply_to_id`。文件寫「你是根貼文的擁有者」就可以回覆，自己的孢子下面掛連結符合這個條件。要 `threads_manage_replies` 權限。
- **主題**：有 `topic_tag` 參數（1 到 50 字元），可以把現在手動選的「台灣」主題寫進 API 呼叫。
- **額度**：每 24 小時 250 則貼文、1,000 則回覆，可以用 `threads_publishing_limit` 查剩多少。
- **讀留言**：`/{media-id}/conversation` 回傳根貼文底下**所有層**的回覆（攤平成一串），比網頁只渲染頂層留言完整。`/replies` 只有頂層。可以隱藏回覆（`manage_reply`）。
- **提及與搜尋**：`/mentions` 與 `/keyword_search` 都存在，但**沒拿到 advanced access 之前，只回傳 App 測試者的內容**。要看到別人提到我們，得送 App Review。關鍵字搜尋審過後每 24 小時可查 2,200 次。
- **成效**：逐則有 `views / likes / replies / reposts / quotes / shares`（其中 `views`、`shares` 文件標「開發中」）。**連結點擊 `clicks` 只有帳號層級的總數**，沒有逐則。帳號層級另有 `followers_count`、`follower_demographics`（要 100 位追蹤者以上）。
- **權限與送審**：沒有 advanced access 時「只能代 Threads 測試者發文」。把 @taiwandotmd 加成自己 App 的測試者，發文、讀回覆、讀成效都不用送審。文件沒有寫這個狀態可以維持多久，POC 要觀察。
- **權杖**：短期 1 小時，換成長期 60 天。長期權杖滿 24 小時後可以呼叫 `refresh_access_token` 再延 60 天。60 天沒換新就永久失效，得重新授權。
- **費用**：官方頁面沒有任何收費說明（未查到「免費」字樣，但也沒有價目）。

### 4.2 Instagram API

- **路線**：用「Instagram API with Instagram Login」，**不需要綁 Facebook 粉專**，Creator、Business 兩種專業帳號都支援，能發文、管留言、讀成效、查被標註。
- **送審**：官方原文「If your app only serves your Instagram professional account … Standard Access is all your app needs」。Advanced Access（要 App Review 與商家驗證）只有服務別人的帳號才需要。
- **發文**：**只收 JPEG**，我們的輪播頁是 1080×1350 PNG，要先轉檔。輪播上限 20 張（比網頁版的 10 張寬）。圖片要放公開網址，容器建好要輪詢狀態，24 小時沒發佈會過期。發文額度文件同一頁寫了兩個數字（100 則與 50 則／24 小時），一天一則遠低於兩者。
- **要實測的一點**：文件寫輪播「依第一張圖裁切，預設 1:1」，4:5 的頁面會不會被裁成方形，POC 要先驗。
- **留言**：讀留言、讀回覆、回覆、隱藏、刪除都有。官方建議用 webhook 收新留言，但我們沒有對外的接收端，用排程輪詢也行。
- **成效**：逐則 `views / reach / likes / comments / saved / shares / follows / profile_visits / total_interactions`。`impressions` 已在 2025 年 1 月廢止，改用 `views`。資料最多延遲 48 小時，逐則指標保存 2 年。
- **權杖**：跟 Threads 同一套邏輯，長期 60 天，滿 24 小時可換新。

### 4.3 X API

- **計費方式**：2026-02-06 起改為按量計費，文件首頁寫「No subscriptions—pay only for what you use」。Free、Basic、Pro 方案在官方文件上已經找不到價目。第三方文章說 Basic、Pro 已停售，但官方 changelog 沒有對應公告，列為未查證。
- **價目（2026-04-20 生效）**：建立貼文 0.015 美元／次，**帶網址的貼文 0.200 美元／次**。讀別人的貼文 0.005 美元／則。讀「自己的資料」（自己的貼文、被提及、書籤、追蹤者）0.001 美元／則。沒有月費、沒有最低消費，可以設每期花費上限，超過就擋。第一次儲值後送 20 美元額度（三個月內用完）。
  - SOCIAL-POSTING-PIPELINE §方法二寫的「文字 0.015、含 URL 0.20」查證屬實。同一份文件寫的「X 50 則／天」也已不是現行限制：發文上限改跟帳號的 Premium 狀態走，API 的速率上限是每位使用者每 15 分鐘 100 則。
- **發文**：`POST /2/tweets`，圖片先用 v2 的 `/2/media/upload` 上傳本機檔案（5 MB 內，JPG、PNG、GIF、WEBP），**每則最多 4 張圖**。#177 用了 5 張、識別手冊公告草稿 8 張，X 版要挑 4 張，這點網頁版本來就一樣。
- **回覆限制**：2026-02-23 起，用 API 回覆別人的貼文，只限對方先 @ 你或引用你的時候。孢子在 X 是單則內嵌網址，用不到 API 回覆。**回覆 X 讀者照舊手動**。
- **讀取**：被提及 `GET /2/users/:id/mentions`（算自己的資料，0.001 美元／則）。關鍵字搜尋最近 7 天（0.005 美元／則）。
- **成效**：`public_metrics`（曝光、按讚、轉貼、回覆、引用、書籤）任何授權都能讀。`non_public_metrics`（**網址點擊 `url_link_clicks`**、個人檔案點擊）要用帳號本人的授權，**只限發文後 30 天內**。
- **授權**：OAuth 2.0 PKCE，存取權杖 2 小時。要 `offline.access` 才拿得到 refresh token。範圍：`tweet.read tweet.write users.read media.write offline.access`。
- **自動化標籤**：開發者準則寫「Automated accounts must be labeled」，用 API 自動發文的帳號要在個人檔案開「Automated」標籤，標籤會顯示在帳號名稱下方。要不要開是哲宇的決定（見 §九）。

**照實際產量估 X 費用**：

| 情境                         | 發文                  | 讀成效與提及（估）                          | 每月合計    |
| ---------------------------- | --------------------- | ------------------------------------------- | ----------- |
| 12 月目前的量（1 則 X 孢子） | 0.20 美元             | 不到 0.1 美元                               | 約 0.3 美元 |
| 一天一則，都帶網址           | 30 × 0.20 = 6.00 美元 | 成效 0.1 到 0.6 美元＋關鍵字搜尋約 0.5 美元 | 約 7 美元   |

成效那格的區間來自計價歸類：用自己的時間軸端點讀算 0.001 美元，用 `GET /2/tweets?ids=` 讀可能算一般讀取 0.005 美元，文件沒有逐端點列明，屬推論。

### 4.4 第三方排程服務

| 服務      | IG／X／Threads       | Threads 串文 | IG 輪播   | 讀留言          | 成效               | API                               | 3 個帳號每月          |
| --------- | -------------------- | ------------ | --------- | --------------- | ------------------ | --------------------------------- | --------------------- |
| Buffer    | ✅／✅／✅           | ✅           | 最多 20   | ❌ API 只有總數 | ✅（API 標實驗性） | 2026-05-27 上線，各方案都有       | 15 美元，非營利五折   |
| Postiz    | ✅／✅／✅           | ✅           | 未查證    | ❌ 只有計數     | ✅                 | 各方案都有，另有 MCP、CLI，可自架 | 23 到 29 美元         |
| Metricool | ✅／加購 10 美元／✅ | ✅           | 10 或 20  | 只有 IG         | ✅                 | 只在 Advanced 以上                | 約 30 美元，API 約 63 |
| Ayrshare  | ✅／自備 X 金鑰／✅  | ✅           | ✅        | ✅              | ✅                 | 核心產品                          | 149 美元起            |
| Publer    | ✅／付費版／✅       | ✅           | 最多 10   | Threads 可      | ✅                 | 只給 Business 以上、要申請        | 24 到 30 美元         |
| Typefully | ❌／✅／✅           | ✅           | 不支援 IG | 未查證          | 只有 X             | ✅                                | 不適用（沒有 IG）     |

要點：

- 這些服務底下接的就是 §4.1 到 §4.3 的官方 API，限制一樣（例如 Threads 圖片要公開網址、IG 要 JPEG），只是幫你包好授權與排程畫面。
- X 的費用躲不掉：Ayrshare 自 2026-03-31 起要求每個客戶自備 X 開發者金鑰，Metricool 要另付 X 加購。
- 對收成流程最致命的是讀留言：Buffer、Postiz 的 API 只給留言數，沒有全文，收成班的五桶分類與回覆判斷還是得另找來源。
- 若哲宇偏好「有個人看得懂的排程畫面」，Buffer（非營利每月約 7.5 美元）是最便宜的選項，但收成仍要靠官方 API 或瀏覽器。

### 4.5 強化版瀏覽器自動化

如果決定不走 API，以下改法可以把現在的故障砍掉一大半：

- **換成 Playwright 專用設定檔**：`launchPersistentContext` 指向一個專用資料夾，三個帳號在裡面登入一次，之後重複使用。Playwright 文件明寫不支援自動化 Chrome 的預設設定檔，要另開資料夾。Chrome 136 起 `--remote-debugging-port` 也不再接受預設資料夾。改由 Playwright 自己開關瀏覽器，就沒有「擴充功能斷線」「Chrome 沒視窗」這類問題。
- **點擊改用 DOM 定位**：locator 點擊不看螢幕像素，zoom 150% 不再點歪。
- **文字輸入**：先試 `fill()` 或 `keyboard.insertText()`，這兩個只送 `input` 事件，不經過逐鍵處理，應該能避開 ASCII 數字被吞。要各站實測。
- **圖片**：`setInputFiles` 直接對檔案欄位上傳，不用再經剪貼簿。
- **防重複發文**：送出前先記下內容雜湊，重試前先查是否已存在。
- **同一個設定檔一次只能一個程序用**，排程要加鎖。

改不了的：三個平台的登入狀態照樣會過期、X 會跳登入牆或驗證、網頁改版要跟著修（9/16 到 11 月初 Threads 把 permalink 轉到首頁就是一例），以及 X 準則明寫的停權風險。所以這條適合當 API 拿不到的那幾件事的備援，不適合當主幹。

---

## 五、給 agent 用的接法：MCP、統一 API、開源工具

這一節直接回答哲宇的第二個問題：最近有哪些 API、repo、服務，讓 Claude 這類 agent 比較好接這三個平台。

| 名稱                                | 類型                 | Threads／X／IG | 讀留言     | 成效 | MCP                          | 費用                                                      | 走官方 API | 成熟度         |
| ----------------------------------- | -------------------- | -------------- | ---------- | ---- | ---------------------------- | --------------------------------------------------------- | ---------- | -------------- |
| **xurl**（xdevplatform）            | X 官方 CLI           | －／✅／－     | ✅         | ✅   | `xurl mcp` 接 X 官方託管 MCP | 工具免費，照 X API 計價                                   | ✅         | GitHub 1.4k 星 |
| xmcp（xdevplatform）                | X 官方組織的本機 MCP | －／✅／－     | ✅         | ✅   | ✅                           | 同上                                                      | ✅         | 873 星         |
| Zernio（原名 Late）                 | 統一社群 API         | ✅／✅／✅     | ✅         | ✅   | 託管 MCP                     | 前 2 個帳號免費，第 3 到 10 個每個 6 美元／月，X 原價轉嫁 | 未查證     | 未查證         |
| Upload-Post                         | 統一社群 API         | ✅／✅／✅     | ✅         | ✅   | ✅（MIT，可自架）            | 24 美元／月（年繳 16），X 走每日合理使用額度              | 未查證     | 未查證         |
| Outstand                            | 統一社群 API         | ✅／✅／✅     | ✅         | ✅   | ✅                           | 19 美元／月，X 要自備開發者 App                           | 部分       | 未查證         |
| Postiz                              | 開源排程＋API        | ✅／✅／✅     | 只有留言數 | ✅   | ✅（另有 CLI）               | 23 到 29 美元／月（5 個頻道），可免費自架                 | ✅         | 星數未查       |
| Composio                            | 工作流＋MCP          | ✅／✅／✅     | ✅         | 部分 | ✅                           | 未查                                                      | ✅         | 有文件         |
| threads-mcp（pegasusheavy）         | 社群 MCP             | ✅／－／－     | ✅         | ✅   | ✅                           | 免費                                                      | ✅         | 20 星          |
| instagram-mcp（AleemHaider 等）     | 社群 MCP             | －／－／✅     | ✅         | ✅   | ✅                           | 免費                                                      | ✅         | 14 星以下      |
| twikit、twscrape、instagrapi、Apify | 非官方爬取或私有 API | 各自不同       | ✅         | 部分 | －                           | 免費或按量                                                | ❌         | 3k 到 7k 星    |

### X：官方已經替 agent 鋪好路

- **xurl** 的 GitHub 簡介寫「The official CLI for the X API」。支援 OAuth 2.0 PKCE、OAuth 1.0a 與 Bearer，權杖存在 `~/.xurl/auth.yml`。有 `--headless` 授權模式，給沒有瀏覽器回呼的遠端機器用。能分段上傳圖片（`xurl media upload`）。這正好是 mouhouse 排程要的形狀：一行指令發文，不用自己寫 X 客戶端。
- `xurl mcp` 把 xurl 變成 X 官方**託管 MCP server**（`https://api.x.com/mcp`）的橋接，Claude 可以直接用 MCP 工具呼叫 X API，費用照 X 的按量價目。
- **xmcp** 是同一個組織的本機 MCP server，啟動時會開瀏覽器做 OAuth 1.0a 授權、權杖只放記憶體，不適合無人值守的排程，對話中手動用比較合適。

### Threads、Instagram：Meta 有官方範例程式，沒有 MCP，社群 MCP 還很小

- 這次查到的 Meta 官方工具只有兩樣：Threads 的範例程式 fbsamples/threads_api（293 星，示範發文、輪播、回覆、引用、轉貼、逐則與帳號成效）和 Threads API 的 Postman 集合。Threads 與 Instagram 的文件裡沒查到官方 MCP、CLI 或 SDK。
- 社群 MCP 有，但規模小：Threads 那支 20 星、8 個工具（發文、回覆、讀對話串、成效），Instagram 那幾支 14 星以下。程式碼可以參考，不建議當成依賴。
- 這兩個平台的 API 本身很單純（建容器、發佈、讀 `/conversation`、讀 `/insights`），自己寫一支兩三百行的 Python 腳本，比依賴一個 20 星的套件好維護，也能直接接 `spore-db.py`。

### 統一社群 API：如果不想碰 Meta 開發者後台

這類服務 2025 到 2026 年長出好幾家，特色是一組 API 打三個平台、多半附 MCP，讓 agent 用同一套工具發文和讀留言：

- **Postiz**：開源、可以自架，代管版每月 23 到 29 美元（5 個頻道）。每個方案都有 API、webhook、MCP 與 CLI，價目頁寫後續留言在 X 與 Threads 會串成串文，等於支援 Threads 自回覆帶連結。成效有曝光、按讚、留言數、分享、書籤，但留言只有數字沒有全文。IG 輪播支援未查證。
- **Zernio**（原名 Late）：最便宜，三個帳號約每月 6 美元，X 費用原價轉嫁、零加價。有收件匣 API（含 Threads 留言）、各平台成效、託管 MCP。**但文件裡找不到 Threads 自回覆或多則串文**，Threads 只列「文字、圖片、影片」。我們的 Threads 孢子主貼不放連結、靠自回覆帶網址，這點不支援就接不上。
- **Upload-Post**：固定月費 24 美元，X 不按則收費（走每日合理使用額度，上限未查），MCP 是 MIT 授權可自架。串文與輪播支援未查證。
- **Outstand**：19 美元，Threads 與 IG 由它代管金鑰，X 要自備開發者 App。Threads 自回覆沒查。

這幾家的共同問題是多一家公司握著三個帳號的授權、資料在別人家。功能上各缺一角：Postiz 寫明支援 Threads 串文但讀不到留言全文，Zernio 讀得到留言但文件找不到 Threads 自回覆，Upload-Post、Outstand 這兩點都沒查。適合當「哲宇不想管 Meta 開發者 App」時的備案，用之前先實測自回覆。

### 非官方函式庫：列出來是為了說明為什麼不用

twikit、twscrape 用帳密或 cookie 模擬登入，instagrapi 打 Instagram 私有 API，Apify 是付費爬蟲。instagrapi 自己的 README 寫它「fragile in production」，並記錄了 `challenge_required`、`feedback_required` 這類被平台盯上的錯誤。twscrape 提醒帳號可能被悄悄限制。這些跟瀏覽器自動化同一類風險，而且更容易被偵測。

### 對 Taiwan.md 的建議接法

- **X**：直接用官方 `xurl`，授權一次後排程呼叫。對話中需要即興查 X 時用 `xurl mcp`。
- **Threads、Instagram**：自寫薄腳本打官方 API，放在 `scripts/tools/` 底下，輸出直接餵 `spore-db.py`。
- **備案：Postiz**。哲宇如果不想管 Meta 開發者 App，Postiz 是最接近的替代品（開源、有 MCP 與 CLI、Threads 能串文），代價是讀不到留言全文，收成班仍要另接官方 API。

---

## 六、爬文與成效指標

### 收成班每一步，換成 API 之後

| 現在的步驟                            | Threads                                                    | X                                                       | Instagram                               | 結論                                   |
| ------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- | -------------------------------------- |
| 掃 `/activity/replies` 找全帳號新留言 | 對近 30 天的孢子逐篇呼叫 `/conversation`，舊孢子每週掃一次 | `mentions` 端點（讀者回覆通常會出現在這裡，未逐字查證） | 逐篇讀 `/comments`                      | API 可取代，而且看得到巢狀回覆         |
| 開 permalink 讀標頭數字               | `/{media}/insights`                                        | `public_metrics`＋`non_public_metrics`                  | `/{media}/insights`                     | API 可取代，數字是精確值不是「1.2 萬」 |
| 巢狀回覆（網頁只渲染頂層）            | `/conversation` 全層攤平                                   | 用 `conversation_id` 搜尋（未查證細節）                 | `/replies`                              | API 比網頁完整                         |
| 回覆讀者                              | `reply_to_id` 可以，仍照五桶規則與 §自主權邊界判斷         | 2026-02 起 API 只能回 @ 你的人，維持手動                | `POST /{comment}/replies`               | Threads、IG 可用 API，X 手動           |
| 「提及了你」（別人帳號的貼文）        | 要送審 advanced access 才看得到                            | `mentions` 端點                                         | `/tags`                                 | Threads 送審前留在瀏覽器               |
| reach-harvest 搜尋「taiwan.md」       | `keyword_search` 要送審                                    | 最近 7 天搜尋，0.005 美元／則                           | 只有 Facebook Login 路線有 hashtag 搜尋 | X 改 API，Threads 送審前留在瀏覽器     |

### 指標對應 spore-db

`spore-db.py` 現在只收五個欄位。API 拿得到的對應如下，粗體是現在收不下、建議新增的選用欄位（本次不改程式）：

| spore-db 欄位     | Threads      | X                          | Instagram               |
| ----------------- | ------------ | -------------------------- | ----------------------- |
| `views`           | views        | impression_count           | views                   |
| `likes`           | likes        | like_count                 | likes                   |
| `reposts`         | reposts      | retweet_count              | reposts（2025-12 新增） |
| `comments`        | replies      | reply_count                | comments                |
| `shares`          | shares       | （慣例放 bookmark_count）  | shares                  |
| **`quotes`**      | quotes       | quote_count                | 無                      |
| **`saves`**       | 無           | bookmark_count             | saved                   |
| **`reach`**       | 無           | 無                         | reach                   |
| **`link_clicks`** | 只有帳號總數 | url_link_clicks（30 天內） | 無                      |

兩點建議：

- X 書籤現在塞在 `shares`，跟 Threads、IG 真正的「分享」混在一起。加了 `saves` 之後可以分開，舊資料不必回改。
- `source` 欄位統一成 `threads_api`、`x_api`、`instagram_api`，跟現有九種瀏覽器拼法區隔，事後才分得出哪些數字是 API 抓的。

### 點擊：用 GA4 拆每則孢子

三個平台裡只有 X 給逐則的網址點擊，而且只限 30 天內。Threads 只有帳號總數。IG 貼文內文的連結一般點不了（官方文件沒查到明文）。每則孢子的連結都帶 `utm_campaign=s{N}`，在 GA4 用 `sessionCampaignName` 分組，就能得到「每則孢子帶進幾個工作階段」，三個平台口徑一致，還不用碰平台 API。`fetch-ga4.py` 現在只按 `sessionSourceMedium` 分組，加一個維度是小改動，用的是既有的 GA4 憑證，不需要哲宇額外授權。

### 能不能取代收成班開瀏覽器

- **能取代**：Threads 自家孢子的留言（含巢狀）與逐則指標、X 的逐則指標與被提及、IG 的留言與指標。X 的登入牆問題整個消失。
- **還不能**：Threads 上別人帳號提到我們、Threads 關鍵字搜尋（兩者都要送 App Review）。X 回覆讀者（API 限制）。
- **不變的部分**：五桶分類、要不要回、回什麼，仍是 Claude 照 SPORE-HARVEST-PIPELINE 判斷。API 換掉的是眼睛和手，判斷層原封不動。

---

## 七、推薦路線的落地步驟

### 步驟 0：決定圖片放哪（不用開任何帳號就能先討論）

兩個選項：

1. **Cloudflare R2 的公開 bucket**（正式站本來就在 Cloudflare）：發文前把配圖上傳，拿公開網址給 Threads、IG 抓。要哲宇在 Cloudflare 建 bucket。
2. **改成部署到站上**：把孢子配圖改放一個不被 gitignore 的目錄，commit、等部署（約 7 到 11 分鐘）再發。不用新服務，但圖片永久進 git 歷史。

### 步驟 1：Threads 唯讀 POC（第一步，零發文風險）

- **哲宇要做**：登入 Meta 開發者後台，建一個 App（選 Threads 使用情境），把 @taiwandotmd 加成「Threads 測試者」，到 Threads App 的設定裡接受邀請，產生長期權杖。估計 30 到 60 分鐘，可以由我在旁邊一步一步帶。
- **我要做**：寫一支只讀的腳本，對 #177 與近期幾則孢子抓 `/conversation` 與 `/insights`，輸出成 `add-metrics` 的格式，先不寫入。
- **過關標準**：跟同一時間瀏覽器抓到的數字對得上。巢狀回覆抓得到。權杖換新跑過一次。

### 步驟 2：Threads 發文 POC

- 用一則哲宇點頭的孢子實發：主貼＋圖＋`topic_tag` 台灣，自回覆帶 UTM 網址。
- 腳本拿到貼文 id 與 permalink 後直接 `spore-db.py add-spore`，送出前先記內容雜湊，杜絕重複發文。
- 發文後照現有 post-ship 檢查讀回成品。
- 用登出狀態打開新貼文，確認還在開發模式的 App 發出的貼文外人看得到，這點文件沒有寫明。

### 步驟 3：收成班改讀 API

`twmd-spore-harvest-am` 的 Threads 部分改呼叫腳本，瀏覽器只留「提及了你」那一段。跑兩週，對照 6 月以來整班中止約 8%、碰到問題約 15% 的天數。

### 步驟 4：X

- **哲宇要做**：在 X 開發者後台開帳號、儲值（第一次儲值後送 20 美元額度）、設每期花費上限、建 App（OAuth 2.0，回呼網址用本機）、用 @taiwandotmd 授權。決定要不要開「Automated」標籤。
- **我要做**：在 mouhouse 裝官方 `xurl`，用 `--headless` 模式授權一次。發文（上傳圖片＋內嵌網址）、成效與被提及的讀取都包成呼叫 `xurl` 的小腳本，`reach-harvest/x-search.js` 改成 API 搜尋。

### 步驟 5：Instagram（第一次接）

- **哲宇要做**：確認帳號是 Creator 還是 Business。決定要不要開始發 IG。建 App 的 Instagram Login 使用情境並授權（Standard Access，不用送審）。
- **我要做**：PNG 轉 JPEG、輪播發佈、4:5 裁切實測、留言與成效讀取，`spore-db` 開始收 `instagram` 平台。

### 步驟 6（選用）：Threads 送審

要用 API 看別人提到我們、做公開關鍵字搜尋，得為 `threads_manage_mentions`、`threads_keyword_search` 送 App Review，可能牽涉商家驗證。收益是 reach-harvest 的 Threads 那支也能退休。

### 隨時可做：GA4 拆每則點擊

`fetch-ga4.py` 加 `sessionCampaignName`，不需要任何新授權。

---

## 八、風險

| 風險                          | 說明                                                                                                     | 緩解                                                                                                            |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 權杖過期                      | Meta 權杖 60 天沒換新就永久失效，mouhouse 已經因 Claude Desktop 30 天登入過期黑掉過四天                  | mouhouse 每週自動換新一次，換新失敗當天就通知，權杖剩 14 天時提醒哲宇                                           |
| X refresh token 換新要存回    | OAuth 2.0 常見做法是換新時發新的 refresh token、舊的作廢，X 文件這次沒查到逐字說明，存回失敗就得重新授權 | 權杖只放一台機器（mouhouse），手動發文也從 mouhouse 呼叫                                                        |
| X 計價今年改了好幾次          | 2026 年 2、4、9、10 月都有計價相關變動                                                                   | 開發者後台設每期花費上限（例如 10 美元），月報列實際花費                                                        |
| Threads 測試者模式能維持多久  | 文件沒寫測試者模式有期限，也沒保證不會改                                                                 | POC 期間觀察，必要時再評估送審                                                                                  |
| 「開發中」的指標              | Threads 的 `views`、`shares`，IG 的 `views`、`total_interactions` 都標「開發中」                         | 指標缺值時不填 0（沿用 `add-metrics` 現有規則）                                                                 |
| IG 輪播裁切                   | 預設依第一張裁成 1:1，4:5 頁面可能被裁                                                                   | POC 先用一組輪播實測                                                                                            |
| 圖片公開託管                  | 配圖目錄被 gitignore，API 抓不到                                                                         | 見 §七 步驟 0                                                                                                   |
| 開發者 App 綁在哲宇的個人帳號 | Meta 開發者 App 掛在哲宇的 Facebook 帳號下，那個帳號出狀況 App 就停                                      | App 角色多加一位管理者（哲宇決定是否需要）                                                                      |
| 發文變容易                    | API 讓一則孢子變成一行指令，事實與語氣的閘門更重要                                                       | 發文腳本只接受通過 `spore-writing` 檢查的 blueprint 檔，排程是否重開另行決定                                    |
| 權杖外洩                      | 發文權限等於帳號的嘴                                                                                     | Meta 權杖存鑰匙圈，xurl 的權杖存在 `~/.xurl/auth.yml` 且檔案權限只開給本人，兩者都不進 repo，權限範圍只開需要的 |

---

## 九、待哲宇決定

1. **要不要走混合路線，先做 Threads 唯讀 POC？** 需要哲宇登入 Meta 開發者後台建 App、把 @taiwandotmd 加為測試者並授權，大約一小時。不想管 Meta 開發者 App 的話，備案是 Postiz（每月 23 到 29 美元，留言要另外接）。
2. **X 要不要付費、上限多少，以及要不要在 X 個人檔案開「Automated」標籤？** 一天一則約每月 7 美元。照目前的量每月不到 1 美元。
3. **排程發文要不要第三度重開？** 這題跟路線無關：API 只讓發文變穩，6/14 停用與 7/10 維持關閉都是哲宇拍板，現在是「已決的無到期日手動」。走 API 之後也可以維持手動，由哲宇或對話中的 Claude 用一行指令發。

其他較小的：

- Instagram 帳號是 Creator 還是 Business（兩者 API 都支援，只是要確認）、要不要開始發 IG。
- 配圖公開託管用 R2 還是改成部署到站上。
- 以後要不要為 Threads 提及與搜尋送 App Review。
- Meta 開發者 App 要不要多加一位管理者。

---

## 十、試做進度（持續更新）

時間都是 2026-12-04 台北時間。工具與完整紀錄在 [scripts/tools/threads-api/README.md](../scripts/tools/threads-api/README.md)、[scripts/tools/instagram-api/README.md](../scripts/tools/instagram-api/README.md)。

### Threads 唯讀：完成

| 時間        | 做了什麼                                                                                                                                         | 結果                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 20:5x       | 哲宇選「先做唯讀試做」                                                                                                                           | 開工                                                                                          |
| 21:0x–21:10 | 寫 `threads-read.py`（只 GET、權杖放鑰匙圈、印 add-metrics 指令不寫入）與建 App 步驟                                                             | commit c4d7457e4e                                                                             |
| 21:10–21:23 | 哲宇建 App「Taiwan.md Spore Reader」（開發模式）、只開 basic／read_replies／manage_insights、加 @taiwandotmd 為 Threads 測試者、接受邀請、存權杖 | 21:23 權杖存好，到期約 2027-02-02                                                             |
| 21:24–21:25 | API 跟已登入的 Threads 網頁同時讀 6 則孢子                                                                                                       | 觀看、回覆、分享一致。畫面「轉發」＝reposts＋quotes。讚差 −1 到 +21 則（最多約 5%，原因未查） |
| 21:25       | 權杖換新                                                                                                                                         | 呼叫成功、新權杖可用                                                                          |
| 21:26–21:29 | 回覆串改照母子關係排、轉發改算轉發加引用、對帳紀錄寫進 README                                                                                    | commit da7566f938、9f5b4df7bc                                                                 |

### Threads 發文：暫停（沒有發出任何東西）

| 時間  | 做了什麼                                                                       | 結果                                                                 |
| ----- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 21:2x | 哲宇：「開始發文試做」。寫 `threads-post.py`（plan／containers／publish 三段） | 用花磚公告草稿跑 plan：輪播 8 張、主貼 495／500 字，圖片網址都抓得到 |
| 21:3x | 哲宇加 `threads_content_publish`、重產權杖、存成另一支「發文權杖」             | 21:36 存好，跟唯讀權杖分開                                           |
| 21:34 | 主線轉哲宇：「先不要發布測試貼文，但要完整記錄測試進度」                       | 暫停，containers 和 publish 都沒跑                                   |
| 21:37 | 唯讀查發文額度 `GET /me/threads_publishing_limit`                              | 0／250 則、回覆 0／1000 則，確認發文權限有拿到                       |
| 21:41 | 主線補充：容器也不建，`threads-post.py` 留著不跑                               | 照辦，衍生的待決定事項記在本節最後                                   |

### Instagram 唯讀：等哲宇建 App

| 時間        | 做了什麼                                                                      | 結果                                                           |
| ----------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 21:34       | 主線轉哲宇：「ig 那個繼續研究」，做法跟 Threads 唯讀一樣，不建任何媒體容器    | 開工                                                           |
| 21:35–21:40 | 讀 Meta 官方 IG 文件                                                          | 走「Instagram 登入」：不用粉專、不用送審、後台直接給 60 天權杖 |
| 21:36       | 看已登入的 IG 網頁設定頁                                                      | 專業帳號、類別「作家」、公開                                   |
| 21:38       | 寫 `ig-read.py`，離線測過                                                     | 還沒碰真的 IG API                                              |
| 下一步      | 哲宇在 App 加 Instagram、開三個讀取權限、產生權杖、存鑰匙圈 → 對帳 → 換新權杖 | 等哲宇；23:00 後不叫他                                         |

IG 發文只研究、不執行。對我們影響最大的三點：只收 JPEG（我們的圖都是 PNG）；長寬比只能 4:5 到 1.91:1，花磚公告的 3:4 直式超出範圍；圖片發文當下要在公開網址。

### X：還沒動

沒開開發者帳號、沒付費、沒發文。要不要付費和開「Automated」標籤是 §九 第 2 題。

### 試做衍生、待哲宇決定（這輪不問，記著）

1. **第一則實發要不要用 API 發**：候選是花磚公告（Threads 輪播 8 張、主題「台灣」、自回覆附作品頁）。草稿寫的是「哲宇自己發」。
2. **網站頁首與分頁圖示的落差**：花磚公告第一句寫「新標誌是一片花磚」，但網站頁首與分頁圖示目前還是 2026-03 的地形圖。
3. **Threads 發文權杖留不留**：暫停前哲宇已經加了 `threads_content_publish`，發文權杖也存進鑰匙圈（21:36）。目前留著不用，`threads-post.py` 沒跑過 containers 和 publish。要先收回的話，刪掉鑰匙圈 `taiwanmd-threads-publish` 那筆，再到後台移除權限。
4. **AI 標示**：Threads（`is_made_with_ai`）和 IG（`is_ai_generated`）建容器時都可以打開「AI 生成」標示，要不要開。
5. **自回覆要不要另開 `threads_manage_replies`**：要等能建不公開容器時才測得出來。

---

## 十一、資料出處

查閱日期一律 2026-12-04。標 ★ 的是第一輪研究之後，另開一次頁面逐字核對過原文的。

### 官方文件

- ★ Threads 發文：https://developers.facebook.com/docs/threads/posts
- Threads 概觀與額度：https://developers.facebook.com/documentation/threads/overview.md
- Threads 回覆的建立：https://developers.facebook.com/documentation/threads/retrieve-and-manage-replies/create-replies.md
- Threads 讀回覆與對話串：https://developers.facebook.com/docs/threads/retrieve-and-manage-replies/replies-and-conversations
- Threads 回覆管理：https://developers.facebook.com/docs/threads/reply-management
- Threads 被提及：https://developers.facebook.com/documentation/threads/threads-mentions.md
- Threads 關鍵字搜尋：https://developers.facebook.com/docs/threads/keyword-search
- ★ Threads 成效：https://developers.facebook.com/docs/threads/insights
- Threads 開始使用與權限：https://developers.facebook.com/docs/threads/get-started
- Threads 長期權杖：https://developers.facebook.com/docs/threads/get-started/long-lived-tokens
- Threads 疑難排解（發文額度查詢）：https://developers.facebook.com/docs/threads/troubleshooting
- Threads 更新紀錄：https://developers.facebook.com/docs/threads/changelog
- ★ Instagram 平台概觀：https://developers.facebook.com/docs/instagram-platform/overview
- ★ Instagram 內容發佈：https://developers.facebook.com/docs/instagram-platform/content-publishing
- Instagram 留言管理：https://developers.facebook.com/docs/instagram-platform/comment-moderation
- Instagram 被標註：https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/mentions
- Instagram 逐則成效：https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights
- Instagram 商業登入與權杖：https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login
- Instagram 更新紀錄：https://developers.facebook.com/docs/instagram-platform/changelog
- ★ X API 價目：https://docs.x.com/x-api/getting-started/pricing
- X API 介紹：https://docs.x.com/x-api/introduction
- ★ X 更新紀錄：https://docs.x.com/changelog
- ★ X 開發者準則：https://docs.x.com/developer-guidelines
- X 開發者協議：https://docs.x.com/developer-terms/agreement
- X 發文端點：https://docs.x.com/x-api/posts/create-post
- X 媒體上傳：https://docs.x.com/x-api/media/introduction
- X 指標欄位：https://docs.x.com/x-api/fundamentals/metrics
- X 讀取上限：https://docs.x.com/x-api/fundamentals/post-cap
- X 速率限制：https://docs.x.com/x-api/fundamentals/rate-limits
- X 被提及：https://docs.x.com/x-api/users/get-mentions
- X 搜尋：https://docs.x.com/x-api/posts/search/introduction
- X 免費額度：https://docs.x.com/x-api/getting-started/free-credits
- X OAuth 2.0：https://docs.x.com/resources/fundamentals/authentication/oauth-2-0/authorization-code
- Meta 服務條款：https://www.facebook.com/terms.php
- Playwright BrowserType（專用設定檔）：https://playwright.dev/docs/api/class-browsertype
- Playwright Locator：https://playwright.dev/docs/api/class-locator
- Playwright Keyboard：https://playwright.dev/docs/api/class-keyboard
- Chrome 遠端除錯的變更：https://developer.chrome.com/blog/remote-debugging-port

### 第三方服務

- Buffer 價目：https://buffer.com/pricing
- Buffer API：https://support.buffer.com/article/859-does-buffer-have-an-api
- Buffer 開發者文件：https://developers.buffer.com/llms-full.txt
- Postiz 價目：https://postiz.com/pricing
- Postiz API：https://docs.postiz.com/public-api/introduction
- Metricool 價目：https://metricool.com/pricing/
- Metricool 的 X 加購：https://help.metricool.com/x-twitter-access-in-metricool-2bt66
- Ayrshare 價目：https://www.ayrshare.com/pricing/
- Ayrshare 的 X 金鑰要求：https://www.ayrshare.com/docs/apis/post/social-networks/twitter
- Publer 方案：https://publer.com/help/en/article/what-are-publers-plans-and-pricing-15h4yqh/
- Typefully API：https://typefully.com/docs/api
- Typefully 價格只查到競品部落格，屬二手：https://opentweet.io/blog/typefully-pricing-2026

### 給 agent 的工具

- ★ X 官方 CLI xurl：https://github.com/xdevplatform/xurl
- ★ X 的 MCP server xmcp：https://github.com/xdevplatform/xmcp
- ★ Zernio 價目：https://zernio.com/pricing
- ★ Zernio 文件與平台對照：https://docs.zernio.com 、https://docs.zernio.com/platforms 、https://docs.zernio.com/platforms/compare
- ★ Upload-Post：https://upload-post.com
- Outstand：https://outstand.so
- bundle.social 價目：https://bundle.social/pricing
- Composio 工具組：https://docs.composio.dev/toolkits/twitter 、https://docs.composio.dev/toolkits/instagram 、https://docs.composio.dev/toolkits/threads
- n8n 的 X 節點：https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.twitter
- Zapier MCP：https://zapier.com/mcp
- 社群 Threads MCP：https://github.com/pegasusheavy/threads-mcp
- 社群 Instagram MCP：https://github.com/AleemHaider/instagram-mcp 、https://github.com/drashrafsaiyed-cyber/instagram-mcp
- 非官方函式庫：https://github.com/subzeroid/instagrapi 、https://github.com/vladkens/twscrape 、https://github.com/d60/twikit
- Apify 爬蟲市集：https://apify.com/store
- Threads 文件首頁：https://developers.facebook.com/docs/threads
- ★ Meta 官方 Threads 範例程式：https://github.com/fbsamples/threads_api
- ★ Threads 工具與資源（Postman 集合）：https://developers.facebook.com/docs/threads/tools-and-resources
- ★ Instagram 平台首頁（查無範例程式或 SDK）：https://developers.facebook.com/docs/instagram-platform

### 沒查到原文的

- X 的「Automation rules」與「自動化帳號標籤」說明頁（help.x.com 回 403），本報告引用的是開發者準則頁的相關句子。
- Instagram、Threads 的使用條款原文（help.instagram.com 只回空殼）。
- X Basic、Pro 方案是否已停售。
- Instagram 內文連結能不能點、首則留言 API 端點。

### repo 內

- `docs/pipelines/SOCIAL-POSTING-PIPELINE.md` v0.7、`docs/factory/SPORE-PIPELINE.md` 階段 4、`docs/factory/SPORE-PUBLISH-PIPELINE.md` v1.1、`docs/factory/SPORE-HARVEST-PIPELINE.md`、`docs/factory/SPORE-IG-PIPELINE.md` v0.9
- `docs/semiont/ROUTINE.md` 註 ¹³、mouhouse 登入過期段。`docs/semiont/OBSERVER-QUEUE.md` 2026-06-12、2026-09-05 兩列。`reports/weekly-deep-review-2026-07-10.md` 發現三
- `scripts/tools/spore-db.py`、`docs/factory/spore-log.json`、`docs/factory/spore-metrics.json`、`scripts/tools/reach-harvest/README.md`、`scripts/tools/fetch-ga4.py`、`.gitignore`
- 收成失敗天數：`git log --since=2026-06-01` 中 `spore-harvest` 的 commit 訊息，以含 Chrome 未連線、未配對、登入牆、中止等字樣者計
