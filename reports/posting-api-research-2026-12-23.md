# 孢子發文改走 API：不靠瀏覽器、不靠這台 Mac 的做法

研究日 2026-12-23。文中沒有另外標日期的外部資料，都是這一天讀的。這輪只查資料，沒有發文、註冊、讀權杖、改設定或花錢。

## 一、結論

**建議：三個平台都走官方 API，權杖放進一支自己的雲端發佈器（Cloudflare Worker），圖片放 Cloudflare R2。** 寫稿的模型只交「文字、圖片、要發到哪」，不碰權杖。

**為什麼選這條**

- 哲宇 12:52 講的主因是不要卡在瀏覽器和電腦。發佈器在雲端，任何能送 HTTPS 請求的環境都能叫它：這台 Mac、一台 Linux、Claude 的雲端 session，或 Meta 的 Muse Code。換模型時不用搬權杖。
- 現在發的三種東西，官方文件都列為支援：Threads 主貼加圖加第二則連結、X 長文加圖加網址、IG 10 張 4:5 輪播。
- 發自己的帳號，Meta 端不用送審。
- X 的規則禁止瀏覽器自動化，開發者指南寫明會永久停權（§六）。現在的做法一直帶著這個風險。
- Threads 發文腳本 12/4 就寫好了，發文權杖也在鑰匙圈裡，第一步不用從零開始。

**要花多少錢**

| 項目               | 費用                                                                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Threads、Instagram | 查不到任何發文收費                                                                                                                                                |
| X                  | 含網址一則 0.200 美元，替代文字 0.005 美元。每天一則約 6.15 美元／月；12 月到今天登記了 3 則，照這個量不到 1 美元                                                 |
| Cloudflare         | 先用免費額度。若一次請求的 CPU 時間超過免費版的 10 毫秒，才需要升級付費版，每月最低 5 美元（[定價](https://developers.cloudflare.com/workers/platform/pricing/)） |

**哲宇要做的事**（細節在 §七）

1. 決定要不要走這條，以及發文前要哪一種確認。
2. 同意開 R2 圖床。（原本這裡還有補「回覆」權限和重產權杖，13:09 實測現有權杖就有，不用做，見 §十二。）
3. 點頭第一則用 API 發的真孢子。
4. 之後要接 X 時：用 @taiwandotmd 開開發者帳號、儲值、設花費上限。

**還沒確定、會影響整條路的一件事**：Meta 通用文件說，App 在開發模式時產生的測試貼文只有 App 的角色成員看得到。文件沒有點名 Threads 或 IG，社群的說法相反。只有發一則真的、再用登出狀態去看，才會知道。

**退路**：如果 Meta 這關卡住，改用 Zernio 代發，估計約 12 美元／月。瀏覽器保留當最後備援。

## 二、方案對照

排序照哲宇的條件：第一看沒有瀏覽器和 Mac 時能不能發，第二看換模型能不能接手。

| 方案                            | 不用瀏覽器與 Mac                  | 換模型接手                            | 月費                                            | 權杖在誰手上           | 主要弱點                               | 判定           |
| ------------------------------- | --------------------------------- | ------------------------------------- | ----------------------------------------------- | ---------------------- | -------------------------------------- | -------------- |
| **官方 API＋Cloudflare 發佈器** | 可以                              | 可以，送 HTTPS 即可                   | X 用量費                                        | 自己的 Cloudflare 帳號 | 要自己寫、自己顧權杖換新               | **主線**       |
| 官方 API＋GitHub Actions        | 可以                              | 可以，要給它 GitHub 觸發權            | X 用量費                                        | GitHub 加密變數        | X 每次換新的權杖難寫回；執行紀錄公開   | 次選           |
| 官方 API＋本機腳本（現有）      | 不用瀏覽器，但綁這台 Mac 的鑰匙圈 | 要搬權杖                              | X 用量費                                        | 這台 Mac               | 搬 Linux 會斷                          | 當第一步驗證用 |
| Zernio                          | 可以                              | 可以，有 API、CLI、MCP                | 約 12 美元                                      | 供應商                 | 供應商的 Meta App 出事就三個平台一起斷 | **退路**       |
| Buffer                          | 可以                              | 可以，有 API、MCP                     | 0，或 15 美元（年繳）                           | 供應商                 | 沒有防重複鍵；IG 10 張 4:5 沒查到明文  | 備選           |
| Upload-Post                     | 可以                              | 可以                                  | 35–43 美元                                      | 供應商                 | 沒買加購時，X 網址會被直接刪掉         | 不選           |
| Postiz（開源）                  | 自架可以                          | 可以                                  | 自架仍要自己的 Meta App 與 X 費用；雲端 29 美元 | 自架在自己手上         | 沒有 Threads 主題標記                  | 不選           |
| Meta 官方 Threads／IG MCP       | 看描述可以                        | 接線指南已列 Claude Code 與 Muse Code | 查不到                                          | Meta 授權              | 內頁還是空白，網址和資格都查不到       | **盯著**       |
| 瀏覽器（現況）                  | 不行                              | 難                                    | 0，但吃模型額度                                 | 登入中的 Chrome        | 要電腦、要擴充連線，X 明文禁止         | 最後備援       |

其他淘汰的：

- TryPost：Threads 不能自己回自己。
- Mixpost：免費版沒有 IG 和 Threads。
- Typefully：沒有 IG。
- Ayrshare：[149 美元起](https://www.ayrshare.com/pricing)。
- bundle.social：免費版沒有成效數據，[下一檔 100 美元](https://bundle.social/pricing)。
- Publora、Blotato、Post for Me：缺主題標記或自回覆。
- Outstand：[19 美元](https://www.outstand.so/llms.txt)，X 還要自備金鑰。這家沒有做反向查證。
- n8n、Activepieces、IFTTT、Pipedream、Hypefury、SocialBee：沒有逐一查。

### Meta 官方 MCP 值得盯

12/4 的報告說 Meta 沒有發文用的 MCP。現在 Meta 的[文件索引](https://developers.facebook.com/documentation/mcp/llms.txt)已經列出 Threads MCP server 和 Instagram Business MCP，前者的描述是連上 Threads 帳號、發文、看成效，並且每則上線前要確認。

我開了 Threads 這組的 8 頁（主頁、總覽、入門、發文、工具參考、成效、排錯、更新紀錄）和 IG 的主頁，都只有標題，沒有內文。[MCP 總頁](https://developers.facebook.com/documentation/mcp.md)的伺服器表也還沒列它們。所以現在不能當方案。

它一旦有內文，要先查三件事：能不能用在自己的帳號、有沒有主題標記和自回覆、圖片要不要公開網址。三項都過，Threads 和 IG 這兩段就可以改接它，發佈器只留 X。

## 三、逐項對照我們實際發的東西

### Threads：主貼、方圖、第二則放連結

| 需要            | 官方 API                                    | 出處                                                                                                         |
| --------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 主文 300–500 字 | 上限 500 字。〈國安基金〉主文 355 字        | [總覽](https://developers.facebook.com/documentation/threads/overview)                                       |
| 方圖            | JPEG 或 PNG，8 MB 內，**只收公開網址**      | [發文](https://developers.facebook.com/documentation/threads/posts)                                          |
| 主題標記        | `topic_tag`，1–50 字元，一則一個            | 同上                                                                                                         |
| 第二則放連結    | 可以，要多一個權限 `threads_manage_replies` | [建立回覆](https://developers.facebook.com/documentation/threads/retrieve-and-manage-replies/create-replies) |
| 替代文字        | 可以，1,000 字                              | [無障礙](https://developers.facebook.com/documentation/threads/posts/accessibility)                          |
| 輪播            | 2–20 張                                     | [發文](https://developers.facebook.com/documentation/threads/posts)                                          |
| 發出後編輯      | 查不到                                      |                                                                                                              |
| 刪除            | 可以，要 `threads_delete` 權限，每天 100 次 | [刪文](https://developers.facebook.com/documentation/threads/posts/delete-posts)                             |
| 排程            | 沒有內建，要自己的排程器                    |                                                                                                              |
| 額度            | 24 小時 250 則貼文、1,000 則回覆            | [總覽](https://developers.facebook.com/documentation/threads/overview)                                       |

### X：長文、方圖、英文網址

| 需要       | 官方 API                                                                                                                                                        | 出處                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 長文       | 同一支發文端點。原文："At most 280 characters unless the account has X Premium." 說明中心寫上限 25,000 字。〈國安基金〉的加權長度是 651，所以帳號要維持 Premium | [發文](https://docs.x.com/x-api/posts/create-post)                    |
| 方圖       | 本機檔可以直接上傳，每張 5 MB 內，一則最多 20 張                                                                                                                | [媒體](https://docs.x.com/x-api/media/introduction)                   |
| 內文網址   | 可以，這則以 0.200 美元計                                                                                                                                       | [定價](https://docs.x.com/x-api/getting-started/pricing)              |
| 替代文字   | 可以，另外一次呼叫，1,000 字                                                                                                                                    | [替代文字](https://docs.x.com/x-api/media/create-media-metadata)      |
| 編輯       | 可以。官方兩頁說法不同，一頁寫 1 小時，一頁寫 30 分鐘內 5 次                                                                                                    | [編輯](https://docs.x.com/x-api/fundamentals/edit-posts)              |
| 刪除       | 可以刪自己的                                                                                                                                                    | [管理貼文](https://docs.x.com/x-api/posts/manage-tweets/introduction) |
| 排程       | 沒有內建                                                                                                                                                        |                                                                       |
| 自己回自己 | 文件寫回覆要被原作者點名才行，沒寫自己回自己的例外。我們在 X 只發單則，用不到                                                                                   | [整合說明](https://docs.x.com/x-api/posts/manage-tweets/integrate)    |

「長文、圖、網址三個一起」經 API 發出的實測回報，我沒有找到，要在第一則時驗。

### Instagram：10 張 4:5 輪播加圖說

| 需要      | 官方 API                                                                 | 出處                                                                                                                     |
| --------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| 10 張輪播 | 內容發佈頁寫上限 20，錯誤碼頁還寫 10。10 張兩邊都過                      | [內容發佈](https://developers.facebook.com/documentation/instagram-platform/content-publishing)                          |
| 4:5       | 收 4:5 到 1.91:1。沒看到支援 3:4，12/4 識別手冊那種 3:4 圖不能用         | [媒體規格](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media) |
| 檔案      | 只收 JPEG，8 MB 內，寬超過 1440 會縮小，**只收公開網址**，網址只用英數字 | 同上                                                                                                                     |
| 圖說      | 2,200 字、30 個主題標籤。我們自己的上限是 5 個                           | 同上                                                                                                                     |
| 替代文字  | 可以，輪播每張都能給                                                     | 同上                                                                                                                     |
| 編輯      | 查不到改圖說的方法                                                       |                                                                                                                          |
| 刪除      | **我們要走的登入路線不能用 API 刪**，要用手機刪                          | [媒體](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media)                       |
| 額度      | 官方頁同時寫 100 和 50，保守用 50                                        | [內容發佈](https://developers.facebook.com/documentation/instagram-platform/content-publishing)                          |

〈國安基金〉的 10 張是 2160×2700 JPEG，每張 0.28–1.19 MB，規格全部符合。輪播會照第一張的比例裁切，所以 10 張要維持同尺寸。

### 權限、效期、送審

|            | Threads                  | Instagram              | X                                                         |
| ---------- | ------------------------ | ---------------------- | --------------------------------------------------------- |
| 送審       | 自己的帳號設成測試者即可 | 自己的專業帳號不用     | 填用途、接受條款；有沒有人工審核查不到                    |
| 粉絲專頁   | 不用                     | Instagram 登入路線不用 | 不適用                                                    |
| 權杖效期   | 60 天，到期前可換新      | 60 天，到期前可換新    | 2 小時；換新用的權杖約 6 個月，**每用一次就作廢並換一支** |
| 斷掉怎麼辦 | 重新在網頁授權           | 重新在網頁授權         | 重新在網頁授權                                            |

- X 新建的 App 已經不能用舊式的 OAuth 1.0a，它會在 2027-03-31 退役（[開發者 App](https://docs.x.com/fundamentals/developer-apps)）。
- Threads API 從 2027-03-22 起只開放公開且 18 歲以上的帳號（[總覽](https://developers.facebook.com/documentation/threads/overview)）。

## 四、發佈器怎麼做

```
任何模型（Claude、Linux 上的實例、Muse Code）
        │ 交出：文字、圖檔、平台、編號、內容雜湊
        ▼
發佈器（Cloudflare Worker）
  ・權杖存在這裡，自己換新
  ・圖片存 R2，給 Meta 抓
  ・同一個內容雜湊只發一次
  ・發完讀回網址，記一筆
        ▼
Threads／Instagram／X
```

模型只拿一把「請發佈器做事」的鑰匙。它拿不到平台權杖，也不能刪文或改帳號設定。萬一模型讀到惡意文字被帶偏，能造成的損害也小得多。Anthropic 的[安全部署文件](https://code.claude.com/docs/en/agent-sdk/secure-deployment)也建議把憑證放在代理外面。

### 為什麼選 Worker，不選 GitHub Actions

關鍵在 X 的換新權杖。它每次使用都會換一支新的，舊的立刻失效，所以發佈器每次都要把新的存好。

| 情境               | Cloudflare Worker                    | GitHub Actions                                                                |
| ------------------ | ------------------------------------ | ----------------------------------------------------------------------------- |
| 平常存回新權杖     | 直接寫進自己的儲存                   | 內建的 `GITHUB_TOKEN` 沒有寫加密變數的權限，要另外養一把個人權杖或 GitHub App |
| 兩件事同時發       | 用 Durable Object 排成一條，一次一件 | 可以排隊，但重跑同一次執行仍可能重發                                          |
| 換到新的卻沒存成功 | X 那條斷掉，要哲宇重新授權一次       | 一樣，而且多一個寫入步驟會失敗                                                |
| 紀錄               | 只有自己看得到                       | 本 repo 公開，登入 GitHub 的人都看得到執行紀錄                                |
| 現成的核准按鈕     | 沒有，要自己做                       | 有                                                                            |

repo 裡已經有兩個 Worker（`workers/mcp`、`workers/weekly-mail`），taiwan.md 的網域也在 Cloudflare，沿用同一套就好。

**什麼情況改選 GitHub Actions**：只接 Threads 和 IG、不接 X，或哲宇很想要 GitHub 的核准按鈕。它的核准功能在公開 repo 免費，等待期限 [30 天](https://docs.github.com/en/actions/reference/limits)。能不能在 GitHub 手機 App 裡直接按核准，我沒查到官方說明。

### 人工確認擋得住什麼

既有約定是「孢子內容 OK 就可以自動發」（2026-06-14）。我建議沿用，加一道內容雜湊：哲宇點頭的是哪一版，發佈器就只發那一版，改一個字就會被拒絕。

這道確認擋得住發錯版本、重複發，以及權限比較小的其他代理亂發。它**擋不住**一個拿著哲宇本人憑證的代理。現在這台 Mac 上的 session 就能用哲宇的 GitHub 身分，也可能改得到 Worker 程式。若要讓 Muse 或 Linux 實例接手，就要做到：

- 給它一把獨立的鑰匙，只能交稿和發佈，隨時可以單獨作廢。
- 不給它 Cloudflare 的部署權限，也不給它能改部署流程的 GitHub 寫入權。
- 哲宇若想逐則核准，核准連結送到他自己的 Telegram，代理拿不到。

### 圖片放哪裡

放 R2，用自訂網域，例如 `media.taiwan.md`。

- Threads 和 IG 都是自己去公開網址抓圖，查不到圖片直接上傳的方法。X 可以直接上傳。
- 今天試過，`taiwan.md/spore-images/`、`/carousel-images/`、`/og/` 底下的測試路徑都是 404，兩個孢子圖目錄也被 `.gitignore` 擋著。git 歷史已有 2.12 GiB，不該再塞圖。
- R2 免費額度是每月 10 GB，流出不收費。目前兩個圖目錄合計 134 MB。內建的 `r2.dev` 網址有限流，官方說只供開發用（[公開桶](https://developers.cloudflare.com/r2/buckets/public-buckets/)）。
- 檔名用英數字加一段亂碼，發文前不會被猜到。
- 官方只要求發佈當下抓得到，要保留多久沒寫。我建議留 30 天再自動刪。
- 有[社群案例](https://github.com/gitroomhq/postiz-app/issues/1004)是防火牆或 robots.txt 擋住 Meta 的抓圖程式，所以網域開好後要先試抓。

### 做圖也要能離開這台 Mac

孢子方圖和 IG 輪播圖現在是在這台 Mac 上產生，不進 git。兩支產圖腳本用的是 Playwright 自己開的無畫面瀏覽器，不是哲宇登入中的 Chrome，照理能在 Linux 跑，但這輪沒有測。要留意的是字型：方圖要從網路載入日星宋體，載不到就會停止出圖。輪播的思源字型也從網路載入，載不到會換成系統字型，所以要親眼看過圖才算數。

所以「不靠這台 Mac」要兩段都過：圖在 Linux 做得出來，文也從 Linux 發得出去。

### 交給 Muse 可行嗎

可行，而且不需要為它另做一套。

- **Muse Code** 是終端機和自動化環境用的代理，能在 Linux 跑，也有不開畫面的模式 `muse exec`（[文件](https://dev.meta.ai/docs/muse-code)）。它能讀這個 repo、能送 HTTPS，所以能照甦醒流程讀檔，再請發佈器發文。
- **Claude Code 也能換成 Muse 的模型**。Meta 提供相容端點，官方文件有設定方式（[文件](https://dev.meta.ai/docs/coding-agents)）。
- **Muse 手機 App** 有自己的雲端電腦和背景排程，但能不能讀 GitHub repo、怎麼接自訂工具，我沒查到能確認的官方內文。
- **Muse 能不能自己發 Threads 或 IG**，也沒查到官方明文。不要因為同是 Meta 的產品就當作可以。
- 台灣不在 Meta 模型服務的[禁用清單](https://dev.meta.ai/legal/geographic-use-policy)，但付款能不能開通沒查到。Muse Code 訂閱預設會把內容用於訓練，可以關。
- 「Muse 醒來後像不像 Taiwan.md」是另一題，這輪沒有測。甦醒檔案是為 Claude 寫的，裡面有些工具名稱它沒有。

Claude 的雲端 session 也要多一步：預設放行的網域清單裡沒有三個平台的 API（[雲端環境](https://code.claude.com/docs/en/cloud-environments)）。有了發佈器，只要放行發佈器那一個網域。這點是從文件推出來的，沒有實測。

### 哪些事還是要瀏覽器

- 第一次授權三個平台，以及權杖斷掉後重新授權。
- 刪 IG 貼文，用手機也行。
- Threads 上別人提到我們的貼文與關鍵字搜尋。API 有對應權限，但要不要申請是另一題。

## 五、收成也能一起搬，而且可以最先做

| 數字       | Threads              | Instagram            | X                              |
| ---------- | -------------------- | -------------------- | ------------------------------ |
| 觀看       | 有                   | 有                   | 有                             |
| 讚         | 有                   | 有                   | 有                             |
| 留言與回覆 | 有數字，也讀得到內容 | 有數字，也讀得到內容 | 有數字；讀別人的回覆內容另計費 |
| 收藏       | **沒有**             | 有                   | 有                             |
| 連結點擊   | 帳號層級有           | 我們的登入路線沒有   | 有，限 30 天內的貼文           |
| 費用       | 查不到收費           | 查不到收費           | 讀自己的貼文每筆 0.001 美元    |

X 的便宜價有條件：授權的帳號必須就是 App 擁有者，所以開發者帳號要用 @taiwandotmd 自己開。IG 的數字最多晚 48 小時。

**Threads 收成現在就可以切**。唯讀權杖和 `threads-read.py` 都在，12/4 對過六則，觀看、回覆、分享一致，讚差 −1 到 +21。今天早上的收成班已經連續八班連不上瀏覽器擴充，而 `spore-metrics.json` 裡還沒有任何一筆 API 收成。這一步不公開發任何東西，也不用新權限。

IG 的唯讀腳本寫好了，但鑰匙圈裡還沒有權杖，README 裡那幾步哲宇還沒做。

## 六、跟瀏覽器做法比

|          | 瀏覽器（今天實測）                                | API                                                                                                                                                 |
| -------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 時間     | 三則約 13.5 分鐘，其中 2–2.5 分鐘在等英文網址部署 | 沒有實測。官方建議 Threads 每則建好後等約 30 秒再發，我估三個平台合計幾分鐘                                                                         |
| 操作量   | 48 次瀏覽器呼叫，裡面 205 個動作、45 張截圖       | 每個平台一次請求加一次查結果                                                                                                                        |
| 模型用量 | 讀快取約 1,236 萬 token，輸出約 4.2 萬            | 沒有實測，主要差在不用看截圖                                                                                                                        |
| 穩定度   | 收成班 145 天裡有 12 天整班中止（12/4 統計）      | 平台故障時一樣會失敗                                                                                                                                |
| 發錯帳號 | 有風險，今天一開始就連到沒登入的瀏覽器            | 權杖綁定帳號，發前再查一次帳號名稱                                                                                                                  |
| 重複發   | 靠人看                                            | 內容雜湊加已發紀錄。Threads 官方保證同一個建立編號重送不會重複發（[排錯頁](https://developers.facebook.com/documentation/threads/troubleshooting)） |
| 平台規則 | X 禁止                                            | 官方支援的方式                                                                                                                                      |

X 的開發者指南原文是 "Non-API automation (scraping, browser automation) results in permanent suspension."（[指南](https://docs.x.com/developer-guidelines)）。使用者端的規則語氣輕一點，寫的是可能永久停權。

**出錯時怎麼救**

- Threads 發佈逾時：用同一個建立編號再送一次，會拿回原本那則。
- IG 發佈逾時：官方沒有同樣的保證。先查狀態，顯示已發佈就不要重送。
- X 發佈逾時：先讀自己最近的貼文，確認沒有才重送。
- 主貼成功、第二則失敗：只補第二則，不重發主貼。

## 七、分階段導入

每一步過了才做下一步。

| 步  | 做什麼                                     | 會公開嗎 | 怎樣算過                                        |
| --- | ------------------------------------------ | -------- | ----------------------------------------------- |
| 0   | Threads 收成改用 API，可以馬上做           | 不會     | 連續 7 天有數字寫進 `spore-db`                  |
| 1   | 跑現有腳本的 `containers`，只建不發        | 不會     | Meta 抓得到圖；回覆權限有效                     |
| 2   | 哲宇點頭的一則真孢子，用現有腳本發 Threads | 會       | 登出狀態看得到主貼、圖、第二則                  |
| 3   | 做發佈器，先接 Threads                     | 會       | Mac 沒開機時，從一台 Linux 做得出圖、也發得出去 |
| 4   | 接 IG，先建不發，再發一組                  | 會       | 10 張順序、比例、圖說、替代文字都對             |
| 5   | 接 X                                       | 會       | 長文沒被截，圖和網址都在，帳單吻合              |
| 6   | 給 Muse Code 一把獨立鑰匙試一次            | 會       | 發得出去，而且拿不到平台權杖                    |

**最小可驗證的一步是第 1 步**，它把權限和圖床兩個未知一次驗掉，貼文不會公開。測試圖用站上已經公開的 `taiwan.md/images/taiwan-social.jpg` 就好，不用等 R2。真孢子的圖要有自己的公開網址，所以 R2 排在第 2 步之前。

**第 2 步如果登出看不到貼文**：官方文件說 App 切到正式模式後，開發模式產生的內容會對外可見（[App 模式](https://developers.facebook.com/documentation/development/build-and-test/app-modes)）。那就查切換需要什麼、會不會牽動送審。若需要完整送審，改走 Zernio，不卡在這裡。

### 哲宇的步驟清單

**第 1 步之前（Threads 權限）**

1. ~~在 Meta App 後台加 `threads_manage_replies` 權限。~~ 不用做，12/23 13:09 實測已經有。
2. ~~重產發文權杖。~~ 不用做。
3. 確認 @taiwandotmd 是公開帳號，而且生日設定滿 18 歲。

**第 2 步之前（圖床）**

4. ~~同意在 Cloudflare 開 R2 和 `media.taiwan.md`。~~ 12/23 14:07 開好了，見 §十二。

**第 3 步之前（發佈器）**

5. 把權杖存進發佈器。這一步只能由哲宇貼。

**第 4 步之前（IG）**

6. 照 `scripts/tools/instagram-api/README.md` 做完授權，並多加發文權限 `instagram_business_content_publish`。

**第 5 步之前（X）**

7. 用 @taiwandotmd 開開發者帳號，建一個只給這個帳號用的 App。
8. 儲值，並設每期花費上限。建議 10 美元。
9. 決定要不要開「自動化帳號」標籤（見 §八）。

### 現有腳本要改的地方（12/23 下午都改了，見 §十二）

- 權杖來源要能換。現在 `threads-read.py` 只讀 macOS 鑰匙圈，Linux 上會直接失敗。
- 發佈成功後先寫紀錄、再讀回核對。現在 `threads-post.py` 順序相反，讀回失敗就會漏掉那筆紀錄。
- 發佈逾時要用同一個建立編號重送，不要重頭建。
- 給 `containers` 印出的編號留檔，方便事後查狀態。

## 八、每條路在什麼情況下不能用

**主線：官方 API**

- 開發模式的貼文外人看不到，而切換又需要送審。第 2 步就會知道。
- 權杖 60 天內沒換新就作廢，要重新授權。發佈器應該每週換一次，失敗就通知。
- 帳號改成私人，或 2027-03-22 後不符合公開且 18 歲以上。
- Meta 自己故障。12/14 [Buffer](https://status.buffer.com/history.rss) 和 [Zernio](https://zernio-status.com/) 都回報 IG、Threads 等平台發文失敗，兩家同一天出事，看起來是 Meta 端的問題（這是我的推論）。自己做和找人代發都躲不掉。
- X 餘額用完，會拒絕發文。
- X 帳號的 Premium 到期，長文會被拒絕。
- 有社群回報 X 權限和餘額都正常仍被拒絕（[例子](https://github.com/RuneStone0/PolitiUpdate/pull/31)），原因不明。

**發佈器：Cloudflare Worker**

- 免費版一次請求最多 50 個對外呼叫、10 毫秒 CPU 時間。10 張輪播要分幾次處理，沒有實測過夠不夠。
- 拿得到 Cloudflare 部署權限的人，就有辦法改程式把權杖弄出來。repo 的部署流程裡已經有一把 Cloudflare 金鑰，做之前要確認它的權限範圍。

**退路：Zernio**

- 三個平台的授權都在它手上，它的 Meta App 被停權就一起斷。
- 2026 年改過計價方式，[評論](https://nz.trustpilot.com/review/zernio.com)裡有人抱怨。也有一則說 IG 帳號被刪，公司否認和它有關。
- IG 貼文同樣不能用它下架。
- 舊版 API 的維護到 2027-03-07，要直接用新版。

**X 的自動化標籤**：規則要求自動發文的帳號開標籤、寫明營運者、連到真人帳號。「人審過、再由程式送出」算不算自動，我查不到定義。保守做法是照規則開，但會影響帳號門面，留給哲宇決定。

## 九、跟 12/4 報告比

對照 [spore-distribution-research-2026-12-04.md](spore-distribution-research-2026-12-04.md)。

| 12/4 的結論                        | 現在                                                                                                        |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 主幹走官方 API                     | 不變                                                                                                        |
| 自己的帳號，Threads 和 IG 不用送審 | 不變，但開發模式的能見度多了一個疑慮                                                                        |
| 圖片要有公開網址                   | Threads、IG 不變。圖床建議定為 R2                                                                           |
| X 一天一則約 6–7 美元／月          | 不變                                                                                                        |
| X 每則最多 4 張圖                  | **改**：20 張                                                                                               |
| X 用官方 CLI `xurl`                | **改**：雲端發佈器直接打 API。`xurl` 把權杖以明文檔放在本機；從原始碼看，App 名稱打錯時會不出聲改用預設 App |
| 自回覆需要什麼權限，文件沒寫清楚   | **改**：明寫要 `threads_manage_replies`                                                                     |
| Meta 沒有發文用的 MCP              | **改**：索引已列出，內頁還沒開                                                                              |
| 備案是 Postiz                      | **改**：換成 Zernio。Postiz 沒有 Threads 主題標記                                                           |
| 腳本跑在這台 Mac，權杖放鑰匙圈     | **改**：只當過渡，權杖移到雲端發佈器                                                                        |
| 評比先看功能和費用                 | **改**：先看不靠瀏覽器、不靠 Mac、能換模型                                                                  |
| 自動排程發文停用                   | 不變。這是哲宇的決定，跟用哪條路無關                                                                        |

## 十、查不到與沒驗到的

**要實測才知道**

- 開發模式發的 Threads 和 IG 貼文，外人看不看得到。
- ~~Meta 從 R2 自訂網域抓圖順不順。~~ 單圖抓得到（12/23 14:08）。
- X「長文、圖、網址」三個一起發。
- Worker 免費版跑 10 張輪播夠不夠。
- ~~兩支產圖腳本在 Linux 上跑出來的圖對不對。~~ 對，要另外裝中文字型（見 §十二）。
- API 的實際速度和模型用量。

**查了沒找到**

- X 上傳圖片和刪文的單價、最低儲值金額，以及沒寫 `https` 的網域算不算「含網址」。
- IG 每日額度到底是 50 還是 100。程式可以先查再發。
- Meta 的 Threads、IG MCP 的網址、工具和資格。
- Buffer 能不能發 10 張 4:5。
- 有沒有人因為從雲端機房發文被 Meta 或 X 擋。沒找到案例，不代表沒有。

**資料來源的限制**

- X 說明中心擋自動讀取，三頁是讀 Wayback Machine 2026-11-30 到 12-20 的存檔。
- X 開發者論壇只看到搜尋摘要，沒有當作結論依據。
- 第三方服務都沒有註冊試用，能力以它們自己的文件為準。

## 十一、主要來源

全部讀於 2026-12-23。各表格已附的網址不重複列。

- Threads：[入門](https://developers.facebook.com/documentation/threads/get-started)、[長期權杖](https://developers.facebook.com/documentation/threads/get-started/long-lived-tokens)、[成效](https://developers.facebook.com/documentation/threads/insights)、[更新紀錄](https://developers.facebook.com/documentation/threads/changelog)（最新一條是 2026-08-18）
- Instagram：[平台總覽](https://developers.facebook.com/documentation/instagram-platform/overview)、[Instagram 登入路線](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login)、[成效](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media/insights)
- X：[權杖換新](https://docs.x.com/fundamentals/authentication/oauth-2-0/oauth-1-0a-token-exchange)、[成效](https://docs.x.com/x-api/fundamentals/metrics)、[自動化規則](https://help.x.com/en/rules-and-policies/x-automation)（讀存檔）、[xurl](https://github.com/xdevplatform/xurl)
- Cloudflare：[Workers 限制](https://developers.cloudflare.com/workers/platform/limits/)、[R2 定價](https://developers.cloudflare.com/r2/pricing/)
- GitHub：[環境與核准](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)、[權杖權限](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens)、[執行紀錄](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs)
- 第三方：[Zernio 定價](https://zernio.com/pricing)與 [Threads 文件](https://docs.zernio.com/platforms/threads/posts)、[Buffer 定價](https://buffer.com/pricing)與 [API 文件](https://developers.buffer.com/llms-full.txt)、[Upload-Post 定價](https://www.upload-post.com/pricing)、[Postiz 定價](https://postiz.com/pricing)與[主題標記議題](https://github.com/gitroomhq/postiz-app/issues/2213)
- repo 內：`scripts/tools/threads-api/`、`scripts/tools/instagram-api/`、`docs/factory/spore-log.json`、`docs/factory/spore-metrics.json`、`docs/semiont/memory/2026-12-23-064233-twmd-spore-harvest-am.md`

Zernio 的 12 美元是這樣算的：前 2 個帳號免費，第 3 個每月 6 美元；X 照牌價轉收，每月 30 則含網址約 6 美元。

## 十二、後續實測（2026-12-23 13:07–13:15）

哲宇選了「先做收成和驗權限」，第 0、1 步當天做完。沒有發佈任何貼文。

**第 1 步，權限與抓圖：通過**

- 用現有發文權杖建了一個單圖容器（含替代文字、主題標記）和一個回覆 #170 的容器，各約 5 秒處理完。兩個都沒有發佈，約 24 小時後自動失效。
- 所以發文權限、自回覆權限都有，Meta 也抓得到 taiwan.md 上的圖。
- 還沒驗的是真正按下發佈，以及登出後看不看得到。那是第 2 步。

**第 0 步，收成改用 API：兩台都有權杖了，整班自動跑還沒驗**

- #177、#179、#183 的數字已經寫進 `spore-metrics.json`，來源標 `threads_api`。
- 新增全帳號留言掃描，248 則貼文約 20 秒掃完。12-15 06:30 到 12-23 13:09 沒有新的讀者留言。同一支改查 12-01 之後，列出 21 則，跟收成班以前的紀錄對得上，所以這個 0 可信。
- 收成流程與排程提示已改成 Threads 先走 API。
- 收成班跑在 Mac mini（`mouhouse-macmini`）。讀取權杖 13:27 由哲宇放到那台的檔案裡（權限 600），換新成功，到期 2027-02-21。第一次整班自動跑是 12-24 06:30。
- 別人在自己貼文提到我們，這支腳本看不到，仍要登入動態頁。

**第 2 步的準備：圖床與發文腳本（12/23 14:07–14:10）**

- 哲宇回「全部都做」之後開了 R2 桶 `taiwanmd-media`（亞太），接上 `media.taiwan.md`。原本就啟用過 R2，沒有新的條款或付款。
- 用圖床上的圖建了一個 Threads 單圖容器，5 秒處理完，沒有發佈。
- 上傳走 `scripts/tools/spore-media-upload.py`，檔名帶內容雜湊，傳完從外面抓回來比對。
- 踩到一個坑：上傳前先問正式網址有沒有圖，Cloudflare 會把「沒有」記住一陣子，傳完外面還是看不到。工具已改成傳完才碰正式網址，並加了測試。
- `threads-post.py` 補了兩個漏洞：逾時用同一個容器重送，不會多發一則；發佈成功先記帳再核對，不會漏記。

**做圖離開 Mac：可以（12/23 14:18–14:45）**

- 在 GitHub 的 Linux 機器上（Ubuntu 24.04，沒有螢幕）產新版圖卡，跟 Mac 產的並排看過：方圖 v1 到 v5、國安基金輪播 10 張都對。v2 到 v5 和輪播連換行都一致，v1 的說明文字換行差幾個字。
- emoji 是 Google 的畫風，跟 Mac 不同。
- 不裝中文字型時，少數罕用字（「𠮷」「㨂」這類）會變成方框。裝 `fonts-noto-cjk` 和 `fonts-noto-cjk-extra` 就好，重跑確認過。
- Ubuntu 26.04 不能用，專案的 Playwright 1.59.1 還不支援。
- 順手修：輪播字型沒載到時，原本會默默換字型照樣出圖，現在會停下來。

**第 3 步的準備：發佈器程式寫好了，沒有部署（12/23 14:30）**

- 在 `workers/publisher/`，做法照 §四。三個平台的開關預設都關，用法和部署步驟在它的 README。
- 70 個測試全過。另外由驗收的人故意弄壞三處（X 中斷後直接重送、不檢查帳號、一般鑰匙進得了管理區），測試都抓得到。
- 平台 API 全是假的，沒有碰真帳號。對三個平台的行為都是照官方文件寫的。
- 逾時後的處理三個平台不同：Threads 用同一個容器重送；IG 先查狀態、再看最近貼文，都沒有才重送；X 不重送，查不到就停下來等人看。
- IG 仍有很小的機會重複發文，而且這條路線不能用 API 下架。
- 雜湊只保證「發出去的跟檢查過的一樣」，不保證哲宇看過。人工點頭仍靠流程。
- 還缺兩樣：X 第一次授權的工具，以及權杖換新失敗時的主動通知。

## 十三、發文要能在 Linux 跑（12/23 14:40 起是正式條件）

哲宇：「發文未來也要能在Linux 跑」。整條流程在 GitHub 的 Ubuntu 24.04 上從頭跑過一次，沒有用真權杖，也沒有發文。

| 步驟               | Linux 狀態                        | 說明                                                                      |
| ------------------ | --------------------------------- | ------------------------------------------------------------------------- |
| 英文網址、確認上線 | 實測過                            | `spore-url.py --check`                                                    |
| 產圖               | 實測過                            | 方圖、橫圖、輪播。`make-spore.sh` 原本會因為開不了 macOS 預覽而失敗，已修 |
| 上傳圖床           | 指令裝得起來，真的上傳只看程式    | 沒登入時會停下來說明。要一把 Cloudflare 權杖才能實測                      |
| 取得權杖           | 用假伺服器實測過                  | 讀檔、換新、存回、權限太寬時拒絕，都對                                    |
| 發 Threads＋第二則 | 內容檢查實測過，送出只看程式      | 離線測試在 Linux 全過。任何平台上都還沒真的發過一則                       |
| 發 Instagram、X    | 做不到                            | 要等雲端發佈器部署。發佈器的 70 個測試在 Linux 全過。現在只能用 Chrome    |
| 發後核對           | 只看程式                          | 跟著第一則真貼文才驗得到                                                  |
| 登記、寫回文章     | 實測過                            | `spore-db.py`、`sync-spore-links.py`                                      |
| 收成 Threads       | 離線測試實測過，真資料在 Mac 驗過 | 要讀取權杖                                                                |
| 收成 Instagram、X  | 做不到                            | IG 等授權；X 等開發者帳號                                                 |

- 綁 macOS 的只剩 Chrome 加剪貼簿那條舊路，和 macOS 自己的鑰匙圈。兩者在 Linux 都有替代。
- 防重複的本機紀錄（`~/.taiwanmd/threads-published.jsonl`）是每台機器各一份。換機器時只剩「看帳號最近 25 則」這一道，所以同一則不要在兩台同時發。發佈器沒有這個問題。
- 剛下載的 repo 跑 `validate-spore-data.py` 會警告衍生檔過期，因為它看檔案時間。先跑 `generate-spore-records.py` 和 `generate-dashboard-spores.py` 就好。
- 要裝的東西和權杖放法：`docs/factory/SPORE-PIPELINE.md`〈在 Linux 上發〉、`scripts/tools/threads-api/README.md`〈Linux 與營運機〉。

**要哲宇本人動手的**

1. 決定用哪一台 Linux。
2. 在那台放一支 Threads 發文權杖；要收成再放讀取權杖。
3. 給那台一把只能寫 `taiwanmd-media` 的 Cloudflare 權杖。發佈器部署後就不用，圖改由發佈器收。
4. 挑一則真孢子點頭，才驗得到送出、第二則和核對。
5. 同意部署發佈器，再做 IG 授權和 X 開發者帳號，Linux 才發得出這兩個平台。
