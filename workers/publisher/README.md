# taiwanmd-publisher：孢子發佈器

把 Threads、Instagram、X 的發文收進一支 Cloudflare Worker。寫稿的模型只交文字和圖，拿不到平台權杖；哪台電腦、哪個模型都能叫它。設計理由在 [reports/posting-api-research-2026-12-23.md](../../reports/posting-api-research-2026-12-23.md) §四。

**現況（2026-12-23）**：程式和測試寫好了，**還沒部署，也沒有對任何真平台發過文**。三個平台的開關預設都是關。

**擋不住的事**：`/plan` 和 `/publish` 可以由同一把鑰匙連著叫，所以雜湊只保證「發出去的跟檢查過的一樣」，不保證哲宇看過。人工點頭仍靠流程。

## 怎麼用

每個請求都要帶 `Authorization: Bearer <鑰匙>`。一次請求只發一個平台。

| 端點               | 做什麼                                                                       |
| ------------------ | ---------------------------------------------------------------------------- |
| `PUT /media/:name` | 上傳一張 JPEG 或 PNG（8 MB 內），回公開網址                                  |
| `POST /plan`       | 檢查內容，回 `hash`、`problems`、`warnings` 和全文。不碰平台，有問題時回 422 |
| `POST /publish`    | `{"content": 同一份內容, "confirm": "plan 給的 hash"}`，馬上回工作編號       |
| `GET /jobs/:id`    | 狀態、貼文網址、自回覆網址、錯誤、警告、是哪一把鑰匙送的                     |
| `GET /status`      | 平台開關、權杖健康、進行中的工作、等人處理的工作                             |

內容長這樣：

```json
{
  "platform": "threads",
  "text": "主貼全文",
  "images": [{ "url": "https://media.taiwan.md/…jpg", "alt": "替代文字" }],
  "topic": "台灣",
  "reply": "主貼發出後接著回的第二則",
  "ai_label": false
}
```

- `topic`、`reply` 只有 Threads 能用。
- 圖片數：Threads 20、Instagram 10、X 20。Instagram 至少要一張，只收 JPEG，比例 4:5 到 1.91:1。X 每張 5 MB 內。
- 圖只收 `/media` 傳上去的。外面的網址確認過後還能被換圖，所以不收。
- 不認得的欄位會被退回，免得打錯字而漏掉東西。
- 雜湊包含平台、文字、每張圖檔的內容和替代文字、主題、自回覆、AI 標示。改一個字就要重新 `/plan`。

### 管理端點（要管理鑰匙）

管理鑰匙跟一般鑰匙是兩種權力：一般鑰匙碰不到權杖，管理鑰匙不能發文。權杖只進不出，沒有任何端點讀得到。

| 端點                                 | 做什麼                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------ |
| `PUT /admin/tokens/threads`          | `{"access_token": "…", "expires_in": 秒數}`，`expires_in` 不知道可以省略                   |
| `PUT /admin/tokens/instagram`        | 同上                                                                                       |
| `PUT /admin/tokens/x`                | `{"refresh_token": "…"}`                                                                   |
| `POST /admin/tokens/:platform/check` | 重新確認權杖是哪個帳號的，結果看 `/status`                                                 |
| `DELETE /admin/tokens/:platform`     | 刪掉權杖                                                                                   |
| `PUT /admin/keys/:name`              | `{"sha256": "…"}` 新增一把一般鑰匙。只送雜湊，伺服器沒看過鑰匙本身                         |
| `DELETE /admin/keys/:name`           | 作廢一把，不影響其他把。作廢過的名字不能重用，紀錄才不會混在一起                           |
| `GET /admin/keys`                    | 鑰匙名單（只有名字和時間）                                                                 |
| `POST /admin/jobs/:id/resolve`       | 人看過帳號後回報結果：`{"outcome":"published","url":"…"}` 或 `{"outcome":"not_published"}` |

## 狀態

| 狀態           | 意思                               | 再送一次同一份內容會怎樣    |
| -------------- | ---------------------------------- | --------------------------- |
| `queued`       | 排隊中。一次只處理一件             | 回原本的工作，不會多發      |
| `running`      | 進行中，主貼還沒確定發出           | 同上                        |
| `posted`       | 主貼已發，正在核對或補自回覆       | 同上                        |
| `done`         | 完成。`warnings` 有東西就要看一眼  | 同上                        |
| `reply_failed` | 主貼在，自回覆沒成                 | **只補自回覆**，主貼不動    |
| `failed`       | 確定沒有發出去                     | 從頭再來                    |
| `needs_check`  | **可能發了，程式無法確定**         | 不動，等人用 `resolve` 回報 |
| `released`     | 人確認沒發（或已經撤下），可以再發 | 從頭再來                    |

流程（每次只走一步，走完存檔，中斷了就從那一步接著做）：

```
Threads／Instagram：確認帳號 → 看最近有沒有發過同內容 → 逐張建圖 → 建主容器 → 等處理好
                    → 記下「正在發佈」→ 發佈 → 記下「已發」→ 讀回核對 →（Threads）自回覆
X：確認帳號 → 逐張上傳圖與替代文字 → 記下「正在發佈」→ 發佈 → 記下「已發」→ 讀回核對
```

發佈時沒收到回應：

- **Threads**：用同一個 `creation_id` 再送。官方說已發佈的會拿回原本那則。
- **Instagram**：先查容器狀態。`PUBLISHED` 就不送；連續三次、前後約兩分鐘都說還沒發，再看一次帳號最近的貼文，也沒有才再送，最多兩次。
- **X**：讀自己最近的貼文比對。找到就算成功；找不到就停在 `needs_check`，**不會自動重送**。

另外兩道防重複：文字相同（只忽略空白）、只改了圖或主題的內容會被擋；Threads 和 Instagram 發之前會先看帳號最近 25 則。

## 權杖

- 用 AES-GCM 加密後存在 Durable Object，主金鑰 `TOKEN_KEY` 是 Worker secret。換了主金鑰，三個平台的權杖都要重存。
- Threads 和 Instagram 每 7 天自動換新，不需要有人叫它。失敗會改成 1 小時後、2 小時後…最長一天一次繼續試。
- X 的 access token 只有兩小時，發文前才換。每換一次舊的 refresh token 就作廢，所以新的先存好才使用。30 天沒發文也會換一次，免得放到過期。
- 換新失敗看 `/status` 的 `refresh_failures`、`last_error`、`needs_reauth`。**目前不會主動通知**，要有人或排程去看。
- 每件工作開始時都查一次帳號名稱，不是 `taiwandotmd` 就停。這個名字寫死在程式裡。

## 測試

```bash
cd workers/publisher
npm install
npm test
```

要 Node 22.13 以上（用到內建的 SQLite）。平台 API 全部是假的，不會連到外面。`publish.test.js` 會對流程裡每一次平台呼叫各試六種意外（當機、逾時、500，各分平台有執行和沒執行），確認最後都收得了尾、沒有多發。`workerd.test.js` 在真的 Cloudflare 執行環境裡跑一次 X 流程。

## 部署

標 👤 的要哲宇本人做。

1. ✅ R2 桶 `taiwanmd-media` 和 `media.taiwan.md` 12/23 開好了，Meta 抓得到上面的圖。先用 `npx wrangler login` 登入。

   **不要在上傳前先抓正式網址**：Cloudflare 會把「沒有這張圖」記住一陣子，傳完外面還是看不到。發佈器用隨機檔名，不會踩到；`scripts/tools/spore-media-upload.py` 傳的圖放在 `spores/` 底下，發佈器不收。

2. 把 `wrangler.jsonc` 的 `MEDIA_BASE_URL` 改成 `https://media.taiwan.md`，三個開關先維持 `false`，跑 `npx wrangler deploy`。
3. 👤 設兩把 secret，畫面不會顯示。管理鑰匙自己留一份在密碼管理器：

   ```bash
   openssl rand -hex 32    # 管理鑰匙，存進密碼管理器
   npx wrangler secret put ADMIN_KEY
   openssl rand -base64 32 | npx wrangler secret put TOKEN_KEY
   ```

4. 👤 存權杖。不要貼進對話。以現有的 Threads 發文權杖為例（鑰匙圈直接接過去，不經過畫面）：

   ```bash
   P=https://taiwanmd-publisher.<子網域>.workers.dev
   read -rs ADMIN    # 貼上管理鑰匙，按 Enter
   auth() { printf 'header = "Authorization: Bearer %s"\n' "$1"; }

   security find-generic-password -s taiwanmd-threads-publish -a taiwandotmd -w \
     | jq -Rc '{access_token: .}' \
     | curl -sS -K <(auth "$ADMIN") -X PUT "$P/admin/tokens/threads" --data-binary @-
   curl -sS -K <(auth "$ADMIN") "$P/status"    # account 要是 taiwandotmd、account_ok 要是 true
   ```

   發佈器會自己換新權杖。換新之後，鑰匙圈那支舊的還能不能用，文件沒有寫，所以本機腳本最好另外產一支。

5. 👤 給每個使用者一把自己的鑰匙：

   ```bash
   KEY=$(openssl rand -hex 32)    # 交給那台機器或那個模型
   printf '{"sha256":"%s"}' "$(printf %s "$KEY" | shasum -a 256 | cut -d' ' -f1)" \
     | curl -sS -K <(auth "$ADMIN") -X PUT "$P/admin/keys/linux-box" --data-binary @-
   ```

6. 把 `THREADS_ENABLED` 改成 `"true"` 再部署，發第一則哲宇點頭的真孢子，用登出的瀏覽器確認看得到。過了再開下一個平台。

**Instagram 之前**：👤 照 `scripts/tools/instagram-api/README.md` 授權，多加 `instagram_business_content_publish`。

**X 之前**：👤 用 @taiwandotmd 開開發者帳號、建 App、儲值、設花費上限。把 App 的 `X_CLIENT_ID`（還有 `X_CLIENT_SECRET`，如果有的話）用 `wrangler secret put` 存好。授權範圍要有 `tweet.read tweet.write users.read media offline.access`。拿到的 refresh token 只能給發佈器用；同一支給別的工具用過，這邊就失效。**怎麼走完第一次授權、拿到 refresh token，這個專案沒有附工具。**

**緊急停止**：開關改回 `"false"` 再部署，還沒發的工作會停成 `failed`。只停一個使用者就作廢那把鑰匙，但他已經排進去的工作還是會發。

拿得到 Cloudflare 部署權限的人，就有辦法改程式把權杖弄出來。不要把部署權限給只需要發文的代理。

## 還沒實測的假設

**平台**

- 開發模式的 App 發出的貼文，外人看不看得到。
- 10 張輪播時，Meta 從 R2 抓圖順不順（單圖試過可以）。
- Threads「同一個 `creation_id` 重送不會多發」是照官方文件，沒有實測；第一次還在處理時就再送會怎樣，文件沒寫。
- Instagram 逾時後，狀態多久會變成 `PUBLISHED`。程式等約兩分鐘。
- Instagram 用 `graph.instagram.com/v27.0`，權杖放在查詢字串或表單裡，照官方範例寫，沒有實打過。
- X 一則同時放長文、圖、網址能不能發，以及 `note_post` 是不是真的回全文。
- X 讀回時怎麼改寫網址是推測。比對前兩邊都拿掉網址和網域；中文沒編碼的網址可能比對不起來，結果會是警告或 `needs_check`，不會多發。
- X 上傳圖後能不能馬上設替代文字、馬上發。
- Threads 字數的算法照現有的 `threads-post.py`；X 的加權長度是自己寫的簡化版，只用來提醒。

**Cloudflare**

- 免費版的 10 毫秒 CPU 夠不夠，沒有在正式環境量過。最重的是收圖時算 8 MB 的 SHA-256，還有 X 上傳 5 MB 圖。對外呼叫一次最多 4 個，遠低於 50。
- Durable Object 實例死掉後，最久約 4 分鐘才會接著做。
