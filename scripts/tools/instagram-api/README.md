# instagram-api：Instagram 官方 API 唯讀試做

讀 @taiwandotmd 自己 IG 貼文的成效與留言，做法跟 [threads-api](../threads-api/README.md) 一樣。

- **只讀**：`ig-read.py` 只發 GET。不發文、不建媒體容器、不回覆、不隱藏也不刪除留言。
- **不寫 spore-db**：spore-log 目前沒有 `instagram` 孢子。`harvest` 印對照表，有對應孢子時才印 `add-metrics` 指令。
- **權杖只住 macOS 鑰匙圈**：service `taiwanmd-instagram-readonly`、account `taiwandotmd`。不進 git、不貼進對話。
- 鑰匙圈與 HTTP 的實作共用 `threads-api/threads-read.py`。

背景：[reports/spore-distribution-research-2026-12-04.md](../../../reports/spore-distribution-research-2026-12-04.md) §七 步驟 5、§十 試做進度。

---

## 為什麼走「Instagram 登入」這條

Meta 有三種 IG API 接法。我們只管自己的帳號，走 **Instagram API with Instagram Login**（`graph.instagram.com`）最省事：

- 不用連 Facebook 粉專，也不用商家資產組合。
- 只服務自己（有 App 角色）的帳號用 Standard Access 就夠，**不用送審**。
- App 後台「產生權杖」直接給 **60 天長期權杖**，不用自己換。

帳號條件（2026-12-04 21:36 在已登入的 IG 網頁設定頁確認）：@taiwandotmd 是**專業帳號**，類別「作家」，**公開**（後台產生權杖要求公開帳號）。設定選單有「創作者工具和控制項」，推測是創作者帳號，API 的 `account_type` 會給準確答案。

## 給哲宇：建 App 到存好權杖

每一步都是你自己點。Meta 後台常改版，按鈕名稱可能跟這裡不同，卡住就截圖（權杖遮掉）。

### 1. 在 App 加上 Instagram

1. 打開 Taiwan.md Spore Reader 的主控板，右上角 **「新增使用案例」**。
2. 找 Instagram 的選項，例如「管理 Instagram 上的訊息和內容」或「Instagram API」，加進去。
3. **清單裡沒有 Instagram 的話**，表示 Threads 的 App 不能混用：另外建一個 App，名稱 `Taiwan.md IG Reader`。舊版流程是選「其他」→ App 類型選「商家」→ 加入「Instagram」產品。

### 2. 只開讀取權限

在 Instagram 的「使用 Instagram 登入設定 API」（API setup with Instagram login）或權限頁：

- `instagram_business_basic`：留著。帳號資料、貼文清單、讚數和留言數。
- `instagram_business_manage_insights`：**加**。觀看、觸及、分享、收藏。
- `instagram_business_manage_comments`：**加**。讀留言內容。這個權限名義上也能回覆、隱藏、刪除留言，但 `ig-read.py` 只會讀。
- **不要加** `instagram_business_content_publish`（發文）、`instagram_business_manage_messages`（私訊）。

### 3. 產生權杖

1. 同一頁的「產生存取權杖」（Generate access tokens）→「新增帳號」（Add account）。
2. 跳出 IG 登入時用 **@taiwandotmd** 登入，按允許。
3. 如果要求先接受測試人員邀請：IG 設定 →「應用程式網站權限」→「測試人員邀請」，按接受後回後台重按。
4. 帳號旁出現「產生權杖」（Generate token），按下去複製。**不要貼進對話**。

### 4. 存進鑰匙圈

在這台電腦的終端機跑（輸入時畫面不顯示字元）：

```bash
python3 /Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/ci-content-cache-7b1cc6/scripts/tools/instagram-api/ig-read.py setup
```

或用這一行（`-w` 放最後，它會跳提示讓你貼）：

```bash
security add-generic-password -U -s taiwanmd-instagram-readonly -a taiwandotmd -w
```

看到 `✓ 已存進鑰匙圈：@taiwandotmd` 就完成，對帳交給 Claude。

---

## 指令

```bash
python3 scripts/tools/instagram-api/ig-read.py whoami                       # 帳號類型、粉絲、貼文數、權杖剩幾天
python3 scripts/tools/instagram-api/ig-read.py harvest --recent 12           # 最近 12 則的成效與留言數
python3 scripts/tools/instagram-api/ig-read.py harvest --recent 12 --show-comments
python3 scripts/tools/instagram-api/ig-read.py harvest --shortcode XXXX --json
python3 scripts/tools/instagram-api/ig-read.py refresh                      # 60 天內要換一次
```

貼文成效讀 `views, reach, likes, comments, shares, saved, total_interactions`。`impressions` 對 2024-07-02 之後的貼文已停用。輪播只有整則有成效，單張圖沒有。成效資料最多晚 48 小時。

spore-db 對應（試做時跟 IG 畫面對帳後再定）：

| spore-db | IG API                                       | 備註                                 |
| -------- | -------------------------------------------- | ------------------------------------ |
| views    | insights `views`                             | Meta 標「開發中」                    |
| likes    | insights `likes`（備援 `like_count`）        |                                      |
| reposts  | 無                                           | IG 沒有轉發數                        |
| comments | insights `comments`（備援 `comments_count`） | 留言內容另外讀 `/comments`，只有兩層 |
| shares   | insights `shares`                            | 分享出去的次數                       |
| （只印） | `reach`、`saved`、`total_interactions`       | spore-db 目前沒有這些欄              |

## 發文流程研究（這次不執行，連媒體容器都不建）

依官方文件（2026-12-04 讀），之後發文試做要注意：

- **權限**：`instagram_business_content_publish`，這次沒開。
- **兩步驟**：`POST /<IG_ID>/media` 建容器 → 查 `status_code` → `POST /<IG_ID>/media_publish`。輪播先建每張的子容器（`is_carousel_item=true`），再建 `media_type=CAROUSEL` 的容器。
- **圖片要在公開網址**：Meta 發文當下用 cURL 抓。目前 `public/spore-images/`、`public/carousel-images/` 被 gitignore，要先解決託管（報告 §七 步驟 0）。GitHub raw 網址（例如 `raw.githubusercontent.com/.../<commit>/...png`）用一般請求抓得到，但 Meta 端還沒實測。
- **只收 JPEG**：我們的孢子圖和花磚公告都是 PNG，要先轉檔。
- **長寬比 4:5 到 1.91:1**：花磚公告的 3:4 直式（2160×2880）超出範圍，要裁成 4:5 或補邊。寬度超過 1440 會被縮小，色彩空間轉 sRGB，單檔 8 MB 以內。
- **輪播**：最多 20 張，整組照第一張的比例裁切（預設 1:1）。
- **額度**：文件兩處寫法不同，一處寫 24 小時內 100 則，另一處寫 50 則（輪播算一則）。實際以 `GET /<IG_ID>/content_publishing_limit` 為準。
- **AI 標示**：建容器時可帶 `is_ai_generated=true`，輪播只在母容器設。要不要開由哲宇決定。
- **替代文字**：圖片可帶 `alt_text`（2025-03 起），Reels 和限時動態不支援。
- **說明文字**：上限 2,200 字、主題標籤最多 5 個（IG 限制）。說明裡的網址不能點。

## 進度紀錄

| 時間（12/4） | 做了什麼                                                                                | 結果                                 |
| ------------ | --------------------------------------------------------------------------------------- | ------------------------------------ |
| 21:34        | 主線轉哲宇：「ig 那個繼續研究，先不要發布測試貼文，但要完整記錄測試進度」               | Threads 發文試做暫停，改做 IG 唯讀   |
| 21:35–21:40  | 讀 Meta 官方文件：概覽、Instagram 登入、權杖、insights、留言管理、發文、媒體規格        | 上面兩節的重點                       |
| 21:36        | 在已登入 @taiwandotmd 的 IG 網頁看設定頁                                                | 專業帳號、類別「作家」、公開         |
| 21:36        | 想用 IG 網頁內部 API 讀帳號類型                                                         | 被權限擋下，沒有繞過，改看設定頁     |
| 21:38        | 寫 `ig-read.py`，離線 fixture 測 harvest、留言兩層、指標讀不到、沒權杖                  | 都通過，還沒碰真的 IG API            |
| 下一步       | 哲宇做上面 1–4 步 → `whoami` 確認帳號類型 → `harvest` 跟 IG 畫面同時對帳 → 換新權杖一次 | 等哲宇；23:00 後不叫他，隔天早上再問 |
