# threads-api：Threads 官方 API

用 Threads 官方 API 讀 @taiwandotmd 自己貼文的成效和回覆串。2026-12-23 起，收成班的 Threads 部分先走這裡，讀不到才退回瀏覽器（SPORE-HARVEST-PIPELINE §Threads 先走官方 API）。

- **只讀**：`threads-read.py` 只發 GET，沒有發文、回覆、隱藏、刪除。App 也只申請讀取權限。
- **寫入要明說**：`harvest` 預設只印出 `spore-db.py add-metrics` 指令；加 `--write --batch <敘事檔名>` 才寫進 `spore-metrics.json`。
- **權杖住 macOS 鑰匙圈**（營運機與 Linux 放 `~/.config/taiwan-md/credentials/taiwanmd-threads-readonly.token`，權限 600，有檔案就先用檔案）：不進 git、不貼進對話、不放在指令參數裡。

背景與路線比較：[reports/spore-distribution-research-2026-12-04.md](../../../reports/spore-distribution-research-2026-12-04.md) §七 步驟 1。

---

## 給哲宇：建 App 到存好權杖（約 20 分鐘）

下面每一步都是你自己點。Meta 後台常改版，按鈕名稱可能跟這裡寫的不完全一樣，卡住就截圖或描述給我，我在對話裡陪你找。

### 1. 建一個 Meta 開發者 App

1. 用你的 Facebook 帳號登入 [developers.facebook.com](https://developers.facebook.com/)，右上角「我的應用程式」（My Apps）。第一次用會要求註冊開發者、驗證手機。
2. 按「建立應用程式」（Create App）。
3. 名稱填 `Taiwan.md Spore Reader` 之類一看就懂的名字，聯絡信箱用你平常收信的那個。
4. 選使用情境時選 **「存取 Threads API」**（Access the Threads API）。其他使用情境都不要勾。
5. 問要不要連結商家資產組合（Business portfolio）時，可以先跳過。
6. 建好後 App 會停在「開發模式」。不要切成上線模式、也不要送審，測試者用開發模式就夠了。

### 2. 只開讀取權限

1. 左邊「使用案例」（Use cases）→ Threads API 那張卡片的「自訂」（Customize）。
2. 權限清單裡：
   - `threads_basic`：預設就有，留著（讀自己的貼文清單要用）。
   - `threads_read_replies`：**加**（讀回覆串）。
   - `threads_manage_insights`：**加**（讀觀看、讚、轉發這些成效數字）。
   - 其他全部**不要加**，特別是 `threads_content_publish`（發文）、`threads_manage_replies`（管理回覆）、`threads_delete`（刪文）、`threads_manage_mentions`、`threads_keyword_search`。這一步不需要發文權限。
3. 找到 **Threads 應用程式密鑰**（Threads app secret）在哪：通常在左邊「應用程式設定」→「基本資料」（App settings → Basic），或 Threads 使用案例的「設定」頁，跟 Threads 應用程式編號放在一起。注意不是一般的「應用程式密鑰」（App secret），要 Threads 那一組。第 5 步才會用到，先不要複製到任何地方。
4. 如果設定頁要求填「回呼網址」（Redirect callback URL）才能存，填 `https://taiwan.md/` 即可。我們走 Graph API Explorer，不會真的用到這個網址。

### 3. 把 @taiwandotmd 加成 Threads 測試者

1. 左邊「應用程式角色」（App roles）→「角色」（Roles）→「新增人員」（Add People）。
2. 角色選 **Threads 測試者**（Threads Tester），輸入 `taiwandotmd`，送出邀請。

### 4. 在 Threads 接受邀請

1. 用 @taiwandotmd 登入 Threads 網頁版（[threads.com](https://www.threads.com/)）或 App。
2. 設定 →「帳號」→「網站權限」（Website permissions）→「邀請」（Invites），找到剛剛的 App，按接受。網頁版可以直接開 [threads.com/settings/account](https://www.threads.com/settings/account)。邀請列右邊如果只看到「移除」，不要按，點 App 名稱或改用手機 App 找接受。

### 5. 產生權杖並存進鑰匙圈

1. 打開 [Graph API Explorer](https://developers.facebook.com/tools/explorer/)。
2. 右邊「Meta 應用程式」選剛建的 App。上方請求列的網域下拉選單選 **threads.net**（請求列會變成 `graph.threads.net/ v1.0 / me?fields=id,name`）。
3. 按 **Generate Threads Access Token**。這個按鈕沒有權限勾選清單，會直接要第 2 步開過的那三個權限。可以順手按「提交」，看回應是不是 @taiwandotmd。
4. 跳出授權視窗時，確認登入的是 @taiwandotmd，按允許。這時拿到的是**短期權杖**（一小時內有效）。
5. 開你自己的終端機（不要貼在 Claude 的對話裡），在 taiwan-md 資料夾跑：

   ```bash
   python3 scripts/tools/threads-api/threads-read.py setup
   ```

   它會依序問你短期權杖和 Threads 應用程式密鑰，輸入時畫面不會顯示字元。貼完它會自己換成 60 天的長期權杖、確認帳號是 @taiwandotmd、存進鑰匙圈。看到 `✓ 已存進鑰匙圈：@taiwandotmd` 就完成了。

**備用做法**：如果 App 設定頁有「產生權杖」（User Token Generator）之類的按鈕，直接給了長期權杖，就跑 `setup --long-lived`，或用這一行自己存（`-w` 放最後，它會跳提示讓你貼、不會留在指令紀錄裡）：

```bash
security add-generic-password -U -s taiwanmd-threads-readonly -a taiwandotmd -w
```

**給營運機（Mac mini）**：這台 MacBook 的鑰匙圈已經有權杖時，在 MacBook 的終端機跑這一行就會放過去，畫面不會顯示權杖。SSH 帳號記在 `.taiwanmd/MACHINE.local.md`。

```bash
security find-generic-password -s taiwanmd-threads-readonly -a taiwandotmd -w | ssh musebase@mouhouse-macmini 'umask 077; cat > ~/.config/taiwan-md/credentials/taiwanmd-threads-readonly.token'
```

### Linux 與營運機

macOS 用鑰匙圈，Linux 用檔案。兩支權杖各一個檔，在 `~/.config/taiwan-md/credentials/`：

- `taiwanmd-threads-readonly.token`：收成用，只能讀。
- `taiwanmd-threads-publish.token`：發文用。只給真的要發文的機器。

1. 在你自己的終端機 `ssh` 進那台，在 taiwan-md 資料夾跑 `threads-read.py setup`（讀取）或 `threads-post.py setup`（發文）。輸入時畫面不會顯示字元，檔案會自動建好，只有自己的帳號讀得到。
2. 跑 `whoami` 確認是 @taiwandotmd。
3. 每 60 天內要跑一次 `refresh`，過期就得重來。

不會外流的地方：

- 檔案在 repo 外面，不會進 git。別的帳號也讀得到時，腳本會拒絕使用。
- 腳本不把權杖放進指令參數，也不印在畫面或錯誤訊息裡。
- 不要寫進 `.env`、systemd 設定或排程指令，也不要在指令前面用 `TOKEN=…` 帶入，這些會留在紀錄裡。
- 放容器裡跑：把那個資料夾掛成磁碟區，用 `TWMD_CREDS_DIR` 指過去。要可以寫入，不然不能換新。

檢查這台缺什麼：`python3 scripts/tools/spore-doctor.py`（只看有沒有，不讀內容）。

### 6. 確認

```bash
python3 scripts/tools/threads-api/threads-read.py whoami
```

應該印出 `@taiwandotmd`，以及權杖大約還剩幾天。到這裡你那邊就做完了，對帳交給我。

---

## 指令

```bash
# 確認權杖帳號與剩餘天數
python3 scripts/tools/threads-api/threads-read.py whoami

# 抓 #177 的成效與回覆串，印出 add-metrics 指令（不寫入）
python3 scripts/tools/threads-api/threads-read.py harvest --spore 177

# 最近 6 則 Threads 孢子，連回覆內容一起列（巢狀回覆會縮排）
python3 scripts/tools/threads-api/threads-read.py harvest --recent 6 --show-replies

# 收成班用：30 天內的 Threads 孢子全收，寫進 spore-metrics.json
python3 scripts/tools/threads-api/threads-read.py harvest --within-days 30 --write --batch batch-2026-12-23-3-spores

# 全帳號新留言：掃每一則貼文的回覆串，列出某個時間之後讀者留的話（約 20 秒）
python3 scripts/tools/threads-api/threads-read.py replies --since '2026-12-15 06:30'

# 整包 JSON（另存檔請放 repo 外面）
python3 scripts/tools/threads-api/threads-read.py harvest --spore 177 --json

# 長期權杖換新（60 天內要換一次，過期就得重跑 setup）
python3 scripts/tools/threads-api/threads-read.py refresh
```

`harvest` 的欄位對應（依 2026-12-04 對帳結果）：

| spore-db 欄位 | API 來源                       | 跟 Threads 畫面比                                                    |
| ------------- | ------------------------------ | -------------------------------------------------------------------- |
| views         | insights `views`               | 一致。畫面滿一萬會四捨五入成「2.6 萬」，API 給精確數字               |
| likes         | insights `likes`               | 差 −1 到 +21 則（API 減畫面），最多約 5%，舊貼文差比較多，原因未查證 |
| reposts       | insights `reposts` ＋ `quotes` | 畫面的「轉發」是兩者相加，六則有四則完全一致、兩則差 1               |
| comments      | insights `replies`             | 一致。包含巢狀回覆，不是只算第一層                                   |
| shares        | insights `shares`              | 一致（Meta 文件標「開發中」，實測讀得到）                            |
| （只印出）    | `/conversation` 全部回覆       | 第一層、巢狀、最深幾層、我方、被隱藏各幾則，可能比 `replies` 少幾則  |

`--source` 一律是 `threads_api`，跟瀏覽器收成的 `harvest`／`threads` 分得開。

## 對帳紀錄

**2026-12-04 21:24–21:25**：API 與登入狀態的 Threads 網頁同時讀 6 則（#165、#167、#170、#172、#175、#177）。

| #   | 觀看（畫面／API） | 讚           | 回覆   | 轉發（畫面／reposts＋quotes） | 分享     |
| --- | ----------------- | ------------ | ------ | ----------------------------- | -------- |
| 165 | 3.8 萬／38,664    | 789／800     | 37／37 | 25／26                        | 57／57   |
| 167 | 1,976／1,976      | 57／60       | 2／2   | 2／3                          | 沒抄到   |
| 170 | 2,854／2,854      | 100／100     | 1／1   | 10／10                        | 2／2     |
| 172 | 5,330／5,330      | 309／308     | 15／15 | 67／67                        | 53／53   |
| 175 | 2.6 萬／26,140    | 1,833／1,854 | 79／79 | 241／241                      | 177／177 |
| 177 | 1,627／1,624      | 72／71       | 3／3   | 16／16                        | 9／9     |

- #177 的觀看與讚 API 少一點點，可能是 insights 比畫面晚幾分鐘更新（未查證）。
- 巢狀回覆讀得到：#175 回覆串最深 6 層、#165 最深 5 層，`--show-replies` 照母子關係排。
- #175 insights 說 79 則回覆，`/conversation` 只回 75 則。翻頁沒漏（25 則一頁翻三頁、或一次要 100 則，都是 75），少的幾則可能是私人帳號或已刪除的回覆（未查證）。
- 權杖換新：12/4 21:25 `refresh` 呼叫成功，換回的權杖 `whoami` 可用。Meta 文件寫權杖要存在滿 24 小時才能換，實測未滿也呼叫成功；到期日本來就在 60 天後，看不出有沒有真的延長。

## 離線測試

不碰網路、不碰鑰匙圈：

```bash
THREADS_READ_FIXTURE=/path/to/fixture.json python3 scripts/tools/threads-api/threads-read.py harvest --spore 177 --show-replies
```

fixture 是 `{"/me/threads": {...}, "/<media_id>/insights": {...}, "/<media_id>/conversation": {...}}`，翻頁用 `"<path>?after=<cursor>"` 當 key，值是 API 原樣回應。

## 發文試做：`threads-post.py`（2026-12-24 發出第一則）

三段，越往後越公開：

- `plan`：只在本機檢查。字數照 Meta 算法（表情符號按 UTF-8 位元組計，上限 500），連結最多 5 個，圖片網址抓得到、PNG／JPEG、8 MB 以內，最後印出內容雜湊。
- `containers`：建媒體容器並等處理完，不發佈，外人看不到。可加 `--reply-to <媒體 id>` 測自回覆權限。
- `publish`：真的發。必須帶 `plan` 印出的 `--confirm <雜湊>`，內容改一個字雜湊就會變。發之前會查本機紀錄 `~/.taiwanmd/threads-published.jsonl` 和帳號最近 25 則，同內容就拒發。主貼發出去之後，自回覆如果失敗，不會重發主貼。送出後逾時，會用同一個容器重送（Meta 對同一個容器只會發一則）；整支中斷後重跑，23 小時內會接續原本的容器。

圖要先有公開網址：`python3 scripts/tools/spore-media-upload.py --slug <代號> 圖.png`，會印出 `media.taiwan.md` 的網址。

發文權杖另外存在 service `taiwanmd-threads-publish`，唯讀權杖不動，收成班只拿得到唯讀那支。主題預設「台灣」（`topic_tag`），AI 標示預設關（`--ai-label` 開）。

### 發文試做進度

| 時間（12/4） | 做了什麼                                                                                                               | 結果                                                                                                                                                                                                                                                                                                   |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 21:2x        | 哲宇：「開始發文試做」。讀 Meta 發文文件                                                                               | 要加 `threads_content_publish`。自回覆是否另需 `threads_manage_replies`，文件沒寫清楚                                                                                                                                                                                                                  |
| 21:30        | 寫 `threads-post.py`，用花磚公告草稿跑 `plan`                                                                          | 輪播 8 張、主貼 495／500 字、7 段、1 個連結，8 張 GitHub raw 圖都抓得到                                                                                                                                                                                                                                |
| 21:3x        | 哲宇加了發文權限、重產權杖、跑 `threads-post.py setup`                                                                 | 發文權杖 21:36 存進鑰匙圈                                                                                                                                                                                                                                                                              |
| 21:34        | 主線轉哲宇：「先不要發布測試貼文，但要完整記錄測試進度」                                                               | 暫停：不建容器、不發佈                                                                                                                                                                                                                                                                                 |
| 21:37        | 用發文權杖唯讀查 `GET /me/threads_publishing_limit`                                                                    | 讀得到，今天已用 0／250 則、回覆 0／1000 則，確認發文權限有拿到                                                                                                                                                                                                                                        |
| 21:41        | 主線補充：容器（POST /threads）也不建，`threads-post.py` 留著不跑；第一則要不要用 API 發、頁首與分頁圖示落差記成待決定 | 照辦。待決定清單在報告 §十                                                                                                                                                                                                                                                                             |
| 12/23 13:09  | 哲宇選「先做收成和驗權限」。跑 `containers`：單圖＋替代文字、對 #170 的自回覆，各約 5 秒處理完，沒有發佈               | 兩個容器都 FINISHED。發文與自回覆權限都在，圖從 taiwan.md 抓得到，不用重產權杖                                                                                                                                                                                                                         |
| 12/24 11:11  | 哲宇看過全文後按「發」，總管 session 跑 `publish`：孢子 #187〈聖嬰與台灣的冬天〉，單圖＋替代文字，連結放第一則自回覆   | [主貼](https://www.threads.com/@taiwandotmd/post/DhUNPF5CeeA)與[自回覆](https://www.threads.com/@taiwandotmd/post/DhUNRZuiSrL)都發出，API 讀回的內文與定稿一致、6 段。工具最後警告：登出狀態的 `og:description` 沒有內文。11:14 另外不登入重查：兩頁都回 200，自回覆的描述有內文，主貼仍沒有，原因未查 |

## 之後（不在這次範圍）

- 收成班改讀 API 前，權杖要搬到跑 routine 的那台機器（登入狀態下鑰匙圈才解鎖）。
- 發文權限、App 審查、別人提到 @taiwandotmd 的貼文，都是報告 §七 後面的步驟，要哲宇另外決定。
