---
title: 'routine 宿主評估：mouhouse 從 Claude Desktop 排程改成 launchd＋claude -p'
description: '哲宇問「能不能像 Mac Studio 那樣透過程式自動掛上去、轉過去會不會比較好」。結論：分批遷。現役 14 條裡 12 條可以搬（其中 2 條要先改寫一步），從沒建成的 review-stock 直接用新做法建；讀社群的 spore-harvest 與讀信的 supporters 兩條在長效權杖下官方明寫接不上，先留 Desktop 或改寫。本報告只評估，沒有動任何排程。'
type: 'audit-doc'
status: 'active'
current_version: 'v1.2'
last_updated: 2026-12-07
last_session: '2026-12-07-routine-host-launchd-eval'
related:
  - 'twmd-full-review-2026-11.md'
  - 'mouhouse-blackout-root-cause-2026-09-05.md'
  - 'routine-migration-mouhouse-macmini-2026-07-24.md'
  - 'routine-mouhouse-health-2026-08-10.md'
  - '../docs/semiont/ROUTINE.md'
  - '../docs/semiont/OBSERVER-QUEUE.md'
---

# routine 宿主評估：Claude Desktop 排程 → launchd＋`claude -p`（2026-12-07）

> 你的原話：「能不能像 Mac Studio 那樣透過程式自動掛上去？有什麼優缺點？轉過去會不會比較好？」
>
> 這是唯讀評估。我 SSH 進 mouhouse 與 Mac Studio 只看沒動，排程、plist、登入狀態都沒改。Claude Code 的行為以官方文件為準，出處列在附錄 A；文件沒寫的標「未文件化」。
>
> 11-18 的盤點報告 [twmd-full-review-2026-11.md §10](twmd-full-review-2026-11.md) 已經做過一輪評估，當時 SSH 進不去 mouhouse，留了幾題「要先驗」。這份把那幾題在機器上驗完、查了官方文件，並補上 11-18 之後的一次停擺。

---

## 一句話

**要遷，分批遷。** 現役 14 條排程裡 12 條能搬（其中 2 條要先改寫一步），從沒建成的 review-stock 直接用新做法建。讀社群的 spore-harvest 與讀信的 supporters 兩條，官方文件明寫長效權杖下接不上，先留在 Desktop 或改寫。已停用的 4 條（rewrite、founder-lens、spore-pick、spore-publish）維持停用，不在這次遷移範圍。

## 三個最關鍵的理由

1. **Desktop 登入滿 30 天就過期，看門狗只能報警、擋不住停擺。** 9-05 裝了看門狗之後，又停了兩次：10-26 到 11-02 停 6.8 天，12-02 04:58 到 12-03 10:34 停約 30 小時。`claude setup-token` 產生的權杖官方寫明效期一年，一年只要你按一次。
2. **模型釘不住，而且量得到它一直在燒 Opus。** 排程器那份檔 18 條裡 15 條沒有 model 欄，model 欄跟 10-10 的備份逐條相同（OBSERVER-QUEUE #110 已記）。12-05 到 12-07 實跑，embeddings、babel、routine-sync、data-refresh、supporters、news-lens 全部跑 Opus 5.5，表上 embeddings 應該跑 Haiku，其餘這幾條應該跑 Sonnet。換成 `claude -p --model` 之後，模型由登記表逐條指定，每輪結果 JSON 也會記下實際用了哪個模型。
3. **排程變成 git 裡的一個檔。** 現在新增一條要你在 app 裡按核准，review-stock 從 10-10 拍板到今天近兩個月建不起來（#116）。cron、開關、模型改了也沒有工具能寫回排程器。改成登記表生成 plist 之後，新增、改時段、換模型都是改一個檔再 SSH 載入，你不必到場。

## 要你決定的事

| #   | 決定                               | 我的推薦                                                                                                                                                                                                                                                                                                                                                                           |
| --- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | 遷不遷                             | 遷，照 §5 分批                                                                                                                                                                                                                                                                                                                                                                     |
| D2  | 用哪個帳號的權杖跑                 | 先決定再動手。mouhouse Desktop 的帳號目錄，在你筆電與 Mac Studio 的 Desktop 資料夾裡也都出現，推斷三台登的是同一個帳號，Muse 排程梯子的 OAuth 主階很可能也是它（推斷，沒有逐台驗現役帳號）；若屬實，三邊在搶同一份週額度。可選：(a) 照舊同一帳號（最省事，額度不變緊也不變鬆）(b) 另一個帳號的權杖排第一階 (c) 學 Muse 今天的做法，Console API key 當第一階，先燒方案附的 API 額度 |
| D3  | spore-harvest 與 supporters 怎麼辦 | supporters 改寫成用 Gmail API 腳本讀信（贊助資料已經是確定性 parse，只差讀信那一步）；spore-harvest 先留 Desktop，等你決定社群那條線要不要繼續，再談改寫                                                                                                                                                                                                                           |
| D4  | 用訂閱帳號跑無人排程這件事         | 官方法律頁說 OAuth 登入是給「ordinary use of Claude Code」用的，做產品的開發者應該用 API key；沒有明說個人訂閱跑排程算不算。現在 Desktop 排程本來就是同一件事，換宿主沒有讓它變多，但值得你知道。要保守就選 D2(c)                                                                                                                                                                  |
| D5  | 執行器放哪                         | 放 taiwan-md 公開 repo（`scripts/tools/routine-host/`），從 Muse 那套改寫一份 Taiwan.md 版。fork 的人也能直接用，不必綁 Desktop                                                                                                                                                                                                                                                    |

---

## 1. 停擺紀錄（7 月遷居 mouhouse 以來）

以 `origin/main` 上 `[routine]` commit 的空窗為準，不看排程器的 `lastRunAt`（它在 session 起來之前就先寫入，09-05 報告查明過）。

| 區間                      | 多久       | 原因                                           | 換成 launchd＋長效權杖之後                      |
| ------------------------- | ---------- | ---------------------------------------------- | ----------------------------------------------- |
| 08-23 21:06 → 08-28 05:05 | 約 4.3 天  | Desktop 登入滿 30 天過期                       | 解掉                                            |
| 10-04                     | 約 87 小時 | 週額度用完                                     | 只有梯子上有第二個帳號或 API key 才解得掉（D2） |
| 10-17                     | 約 32 小時 | 週額度用完                                     | 同上                                            |
| 10-26 → 11-02             | 6.8 天     | Desktop 登入再次過期（看門狗已裝）             | 解掉                                            |
| 11-07 → 11-17             | 9.7 天     | 整台機器離線，你到場重開                       | 解不掉，要另外補（§4.3）                        |
| 12-01                     | 1 天       | 週額度見底：七條 session 都起來了，零 commit   | 同 10-04                                        |
| 12-02 04:58 → 12-03 10:34 | 約 30 小時 | Desktop 登入過期（11-02 登入，30 天差 4 分鐘） | 解掉                                            |

10-04、10-17、11-07 三列沿用 11-18 報告的量測，其餘是本次從 `main*.log` 與 git 重算。

登入過期這一型，裝了看門狗之後還是停了兩次。看門狗做得到的是「過期那一刻開 issue」，重新登入還是要你本人到 app 裡按，而你不一定在線上。9 月那次在第 25 天提醒後提前重登，就沒有停。

---

## 2. 優缺點對照（你點名的七面）

| 面向                 | 現在：Desktop 排程                                                                                                                                                          | 換成：launchd＋`claude -p`                                                                                                                                                                 | 誰好                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| ① 登入壽命           | refresh token 30 天固定壽命，每天用也不延長；過期後排程照觸發、session 全部起不來                                                                                           | `claude setup-token` 效期一年，存鑰匙圈，由 runner 交給 `CLAUDE_CODE_OAUTH_TOKEN`。注意：CLI 一般的 `/login` 也是固定期限，官方寫「使用不會延長登入」，所以要用 setup-token，不用 `/login` | CLI                                                      |
| ② 模型可控性         | `scheduled-tasks.json` 的 model 欄只能在 app 裡改，MCP 的 update 沒有這個參數；沒寫就跑 app 預設，而預設會變（11-21 起一度變 Fable，現在是 Opus 5.5）                       | 每輪 `--model` 從登記表讀，結果 JSON 記實際模型，跟登記表一對就知道有沒有漂移                                                                                                              | CLI                                                      |
| ③ SSOT 同步          | prompt 由 `routine-sync.py` 從 git 推到機器；cron／enabled 只能由 session 叫 scheduled-tasks MCP 改；新增排程（create）是人工核准閘，排程 session 一律被擋（#116）          | 登記表（git）→ 產生器生成 plist → `launchctl bootstrap`。新增、改時段、換模型都是改檔＋SSH 一行。`routine-sync` 的對賬工作大半消失，剩「plist 跟登記表對不對得上」                         | CLI                                                      |
| ④ 可觀測性           | session jsonl 在 `~/.claude/projects/`，Desktop 的 `main.log` 記 spawn／confirm；`lastRunAt` 會說謊；要看「有沒有真的跑完」得靠 git 痕跡對賬（`routine-liveness-check.py`） | runner 每輪寫一份紀錄：開始、結束、exit code、耗時、模型、帳號、session id；`launchctl print` 看有沒有載入。失敗有 exit code，不用從 commit 反推                                           | CLI                                                      |
| ⑤ 額度／帳號         | 只能用 Desktop 登入的那一個帳號。推斷跟你的筆電互動、Muse 排程共用一份週額度（見 D2）                                                                                       | 帳號梯子：主帳號撞上限或權杖失效，冷卻到重置時間、換下一階重跑；已經做到一半的用 `--resume` 接續。可以把 Taiwan.md 跟 Muse 分到不同帳號或 API key（D2）                                    | CLI，前提是梯子上真的有第二階                            |
| ⑥ 失敗補跑           | 排程器有 missed-run 掃描（`scheduled-tasks.json` 有 `missedRunScanFloor` 欄），app 關著的話下次開啟補跑                                                                     | launchd 的 `StartCalendarInterval`：睡眠中錯過的醒來補一次，關機錯過不補；Mac Studio 另有一支看門狗補查特定排程。mouhouse 設定永不睡眠，所以兩邊差在「重開機／關機錯過的那一班」           | 平手，Desktop 略好；要補就學 Mac Studio 加一支補跑看門狗 |
| ⑦ 你要按幾次、裝什麼 | 每 30 天到 app 重新登入（7 月以來含遷居那天共登入 5 次）；新增排程要到 app 按；改模型要到 app 逐條改                                                                        | 一次性：在 mouhouse 圖形介面跑一次 `claude setup-token` 存進鑰匙圈（約 10 分鐘），之後一年一次。CLI 已裝（2.1.220，要升級），不用新裝軟體。切換期間若不想等 rider，每批到 app 按一次停用   | CLI                                                      |

Desktop 贏的只有兩樣：⑥ 的關機補跑，以及它內建 Chrome 擴充功能與 claude.ai 連接器（§3 的兩條）。

---

## 3. 逐條可行性

判斷依據：每條 prompt、它指到的 pipeline 與 skill 逐份 grep Desktop 專屬工具名（只有 WEEKLY-REPORT-PIPELINE 一處讀 scheduled-tasks 清單），加上 mouhouse 近 60 天 session 紀錄裡實際叫過哪些工具（只看有沒有，不看次數）。CLI 下沒有 Desktop 專屬的工具：scheduled-tasks MCP、內建瀏覽器（`Claude_Browser`）、session 管理工具（`ccd_*`）。

| 排程                        | 現況             | 用到的 Desktop 專屬能力                                                                   | 判斷                                                                                                                                |
| --------------------------- | ---------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| embeddings-nightly          | 開               | 無                                                                                        | 直接搬（第一批試點）                                                                                                                |
| feedback-triage             | 開               | 無                                                                                        | 直接搬                                                                                                                              |
| terminology-trends-monthly  | 開               | 無                                                                                        | 直接搬                                                                                                                              |
| distill-weekly              | 開               | 無                                                                                        | 直接搬                                                                                                                              |
| self-evolve-weekly          | 開               | 無                                                                                        | 直接搬                                                                                                                              |
| news-lens-weekly            | 開               | 無（WebSearch／WebFetch 在 CLI 照常有）                                                   | 直接搬                                                                                                                              |
| babel-nightly               | 開               | 無。產線 dispatcher 是 `launchctl submit` 起的獨立程序（實測 PPID 1），routine 只是巡檢員 | 直接搬                                                                                                                              |
| maintainer-daily            | 開               | 內建瀏覽器（部分班次用來看預覽）                                                          | 直接搬，瀏覽器那步換成無頭 Chromium（Muse 的 `page-check.sh` 做法）                                                                 |
| weekly-report-sun           | 開               | 讀 scheduled-tasks MCP 的清單（體檢用）                                                   | 直接搬，體檢那步改讀 runner 紀錄                                                                                                    |
| routine-audit-weekly        | 開               | 同上                                                                                      | 直接搬，同上                                                                                                                        |
| data-refresh-am             | 開               | 每天用 scheduled-tasks MCP dump `routine-live-state.json`                                 | 改寫一步後搬：dump 改成讀登記表＋`launchctl print`＋runner 紀錄                                                                     |
| routine-sync                | 開               | 整條在對賬 Desktop 排程器                                                                 | **最後才動**：切換期間它是唯一能替 mouhouse Desktop 停用／重開排程的載具（見 §5），Desktop 退場後再縮成「plist 跟登記表對不對得上」 |
| review-stock                | 從沒建成（#116） | 無                                                                                        | 直接以 plist 新建，#116 順帶解掉                                                                                                    |
| **spore-harvest-am**        | 開               | **Chrome 擴充功能（主力）**                                                               | **長效權杖下接不上**，見下                                                                                                          |
| **supporters-weekly**       | 開               | **claude.ai 的 Gmail 連接器**                                                             | **長效權杖下接不上**，見下                                                                                                          |
| rewrite-daily、founder-lens | 停               | founder-lens 用 Chrome                                                                    | 依原決定維持停用；要重開時再搬                                                                                                      |
| spore-pick、spore-publish   | 停               | spore-publish 發文用 Chrome                                                               | 依原決定維持停用                                                                                                                    |
| flywheel-watch              | 停（在指揮部）   | —                                                                                         | 不在 mouhouse，不在範圍                                                                                                             |

**兩條接不上的依據**（官方文件，附錄 A 第 2、3 條）：

- 長效權杖「can't establish Remote Control sessions or fetch claude.ai connectors」。supporters 讀 Portaly 通知信走的就是 claude.ai 連接器。
- Chrome 整合要「signing in with `/login`」；用長效權杖時「Claude Code keeps Chrome integration off, even when you pass `--chrome`」。spore-harvest 讀 Threads／X 留言靠的就是這個。`-p` 模式能不能用 Chrome 整合，文件沒寫。

**兩條的出路**：

- supporters：改成用 Gmail API 腳本讀信（Muse 那邊已有 `gmail-cli.py` 可參考）。整條 pipeline 本來就是確定性 parse，連接器只負責讀信。這條先前也因為連接器缺席停過三週（8 月健檢 P0-1），改寫順便解掉這個老問題。
- spore-harvest：三條路。(a) 留在 Desktop 排程，接受它每 30 天會跟著過期停一次；(b) 改用無頭瀏覽器，帶一個已登入 Threads／X 的持久 profile；(c) 用 CLI 的 `/login`＋`--chrome`，但 `/login` 一樣是固定期限，等於把 30 天問題帶過來。這條 12-04 才剛「Chrome 擴充功能連兩班沒連上」，而且社群那條線要不要繼續還在 OBSERVER-QUEUE 等你。建議先 (a)，等你決定後再談。

---

## 4. 換過去之後的風險

### 4.1 新增的

| 風險                            | 說明                                                                                                                                                                          | 處置                                                                                                                                                                                                                                                                |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 權杖一年到期                    | 官方寫一年，撤銷方式未文件化                                                                                                                                                  | 設定那天把到期日寫進看門狗做倒數，第 330 天開提醒                                                                                                                                                                                                                   |
| 鑰匙圈讀取                      | runner 從鑰匙圈讀權杖，要有圖形介面的登入狀態；SSH 連線裡鑰匙圈是鎖的（Mac Studio 實測）                                                                                      | mouhouse 開機後的登入條件已確認符合（細節不放公開 repo），plist 掛在 gui 網域即可。不能從 SSH 手動測，要用 launchd 起                                                                                                                                               |
| runner 收尾殺整個 process group | Mac Studio 的 runner 結束時，launchd 會把同組殘留一起收掉                                                                                                                     | babel 的 dispatcher 是 `launchctl submit` 起的，不受影響。其他 routine 若有人用 `nohup` 開背景程序，搬之前要逐條確認                                                                                                                                                |
| `-p` 的背景等待上限             | 主輪結束後等背景工作最多 10 分鐘（`CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS` 可調）                                                                                               | 需要長背景的照 babel 的做法交給 launchd                                                                                                                                                                                                                             |
| runner 硬逾時                   | Mac Studio 的 runner 預設 3600 秒就砍。mouhouse 近三晚 embeddings 一輪 61–66 分鐘（build 前景跑 43–58 分鐘），照抄會每晚被砍；maintainer 32–49 分鐘、weekly-report 約 22 分鐘 | 逾時改成登記表逐條設（embeddings 至少 7200 秒），不沿用全域預設；embeddings 的 build 要明寫前景跑，丟背景會撞上一列的 10 分鐘上限                                                                                                                                   |
| `-p` 吃不吃 `defaultMode`       | 文件只說 deny 規則在所有模式都生效，沒說 `-p` 會不會讀 settings 的 `defaultMode`                                                                                              | 照 Muse，旗標明傳 `--permission-mode bypassPermissions`；`~/.claude/settings.json` 的 16 條 deny 照舊生效                                                                                                                                                           |
| 切換期兩邊一起推 main           | 同一條排程在 Desktop 與 launchd 都開著，會重複 commit 撞 push（REFLEXES #68）                                                                                                 | 逐條切：先在 Desktop 停那一條，再載入 plist；不並排雙跑。停用只有兩條路：routine-sync 檔尾的一次性 rider（09-05 babel 重開就是這樣做的，因為指揮部叫不到 mouhouse 的排程器）或你在 app 裡按；直接改 `scheduled-tasks.json` 不會留住（10-10 的模型欄就是這樣沒生效） |
| CLI 版本                        | mouhouse 2.1.220，Mac Studio 2.1.301                                                                                                                                          | 動工前先升級，順便確認自動更新的設定                                                                                                                                                                                                                                |

### 4.2 不變的

- 權限模型一樣是 bypass＋deny，Desktop 排程本來就是這樣跑，換宿主沒有變寬。讀外來回報的 feedback-triage 與 maintainer 風險不增不減。
- git 身份不變：repo 內已設 Taiwan.md Semiont 當 author；push 用的憑證已確認 launchd 讀得到。
- prompt 不變：`docs/semiont/routine-prompts/*.md` 照用，執行器直接讀 git 那份，`~/.claude/scheduled-tasks/` 的副本那一層就不需要了。

### 4.3 解不掉的

整台機器離線（11-07 那次 9.7 天）跟宿主無關。11-18 報告列的三樣仍然要補：定期自動重開機、開機後的登入條件（已確認）、示警直接到你手上。launchd 排程重開機後會自己回來，這點比 Desktop 好，Desktop 重開後要等 Claude.app 起來、登入還有效。

---

## 5. 建議與遷移步驟草案

**結論：部分遷，分四批。** 搬完之後 Desktop 只剩 spore-harvest（以及 supporters 改寫完成前的那幾週），30 天過期影響的範圍從整個飛輪縮到一條。

| 批  | 內容                                                                                                                                                                                                                                                                                      | 誰             | 驗收                                                                |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------- |
| 0   | 你決定 D1–D5；在 mouhouse 圖形介面跑 `claude setup-token`，用一支只讀屬性的小腳本存進鑰匙圈（照 Muse `add-account.sh` 的做法，輸入不顯示）；升級 CLI                                                                                                                                      | 你，約 15 分鐘 | `claude auth status` 不用看，用下一批的冒煙測試驗                   |
| 1   | 把 Muse 的 runner、plist 產生器、帳號梯子改寫成 Taiwan.md 版放進 `scripts/tools/routine-host/`，拿掉 Muse 專用的部分（控制機守門、vault 預檢、Muse 的 git-sync），換成 Taiwan.md 的 `git pull origin main`；建機器可讀的登記表當 cron／model／開關的唯一出現點，ROUTINE.md 排程表改指向它 | Semiont        | 單元測試；產生器 dry-run 印出 18 條的 plist 計畫                    |
| 2   | 冒煙測試：用 Haiku 跑一條無害的測試 routine，經 launchd gui 網域起，讀到權杖、寫出結果 JSON、推一個空 commit 到測試分支                                                                                                                                                                   | Semiont（SSH） | exit 0，結果 JSON 的模型欄是 Haiku                                  |
| 3   | 試點：embeddings-nightly（無外部依賴、應該跑 Haiku、每天跑，三天內看得到結果；逾時設 7200 秒）。前一晚在 routine-sync 檔尾放 rider 停用 Desktop 那條（或你在 app 裡按），當天 05:30 後載入 plist                                                                                          | Semiont        | 連三晚 runner 紀錄 ok、`src/data/related/` 有 commit、模型是 Haiku  |
| 4   | 其餘「直接搬」的 9 條，加上新建 review-stock；停用一樣走 rider，一次一批                                                                                                                                                                                                                  | Semiont        | 一週內每條至少一輪 ok，週日鏈四條都有產出                           |
| 5   | 改寫後搬：data-refresh 的 live dump、supporters 改 Gmail API                                                                                                                                                                                                                              | Semiont        | `routine-live-state.json` 改由新來源產生、`routine-sync-check` 綠燈 |
| 6   | 補 §4.3 的重開機與示警；兩週觀察期過後，Desktop 停用的條目才刪，routine-sync 最後一個縮編搬家                                                                                                                                                                                             | 你＋Semiont    | 兩週無回滾                                                          |

工作量沿用 11-18 的估計：一到兩個工作天的對話量。批 0 只能你做，其餘 Semiont 可以 SSH 做完；唯一的例外是停用 Desktop 條目，rider 要等隔天 05:30 才生效，急的話要你在 app 裡按。

### 回滾

- 單條回滾：`launchctl bootout gui/<uid>/<label>` 卸下 plist，Desktop 那條改回 enabled。改回的路跟停用一樣：routine-sync 的 rider（隔天 05:30 生效）或你在 app 裡按。update 不是新建，不會撞 #116 的人工核准閘。所以 routine-sync 要留在 Desktop 到觀察期結束，它是回滾的載具。
- 全部回滾：卸下所有 plist，Desktop 的條目全改回 enabled。所以 Desktop 的條目在兩週觀察期內只停用、不刪除。
- prompt 兩邊共用 git 那份，回滾不會出現 prompt 版本分岔。
- Desktop 登入要繼續有效，回滾才接得住。觀察期內照舊每 25 天重登。

---

## 6. 你要親手做的事

| #   | 動作                                                                                                                | 什麼時候        | 大約多久    |
| --- | ------------------------------------------------------------------------------------------------------------------- | --------------- | ----------- |
| 1   | 決定 D1–D5                                                                                                          | 現在            | —           |
| 2   | 在 mouhouse 圖形介面（到場，或遠端圖形介面（遠端這條路未驗））跑 `claude setup-token`，把權杖用存鑰匙圈的小腳本存好 | 批 0            | 10–15 分鐘  |
| 3   | 若 D2 選 (b) 或 (c)：另一個帳號的 setup-token 或 Console API key，同樣方式存進鑰匙圈                                | 批 0            | 每把 5 分鐘 |
| 4   | 若 D3 選改寫 supporters：授權 Gmail API（OAuth 一次，給唯讀信件範圍）                                               | 批 5            | 5 分鐘      |
| 5   | （可選）想讓切換當天就生效、不等 rider：在 app 裡把該批條目停用；回滾時同樣按回來                                   | 批 3、4         | 每批 2 分鐘 |
| 6   | 觀察期內照舊每 25 天在 Desktop 重新登入（下次預估 2027-01-01 前後過期）                                             | 至少到批 6 結束 | 每次 1 分鐘 |
| 7   | 一年後重跑一次 setup-token                                                                                          | 2027-12         | 10 分鐘     |

---

## 7. 順帶發現的 SSOT 落差（不在本次範圍，列給主線）

- **ROUTINE.md 註 ²⁸ 說 10-10 已把 18 條模型逐條釘好，實際沒有生效。** 排程器那份檔的 model 欄跟 10-10 的備份逐條相同，SKILL.md 的 frontmatter 也沒有 model。OBSERVER-QUEUE #110 已記這件，但註 ²⁸ 本身還寫「已釘好」，讀的人會被誤導。
- **ROUTINE.md 排程表的 Model 欄跟實跑不一致**：表上寫 Sonnet 或 Haiku 的六條，12-05 到 12-07 全跑 Opus 5.5。這是 #93「週額度提前用完」的候選主因之一，遷移本身就是修法。

---

## 8. 執行紀錄（2026-12-07 晚，哲宇：「先幫我把安全的遷移好，然後都要記得妥善驗證跟紀錄」）

做法跟 §5 的草案有一處不同：不用 routine-sync 檔尾的一次性指令逐批停用 Desktop，改成讓兩邊自己對得上。runner 開跑前讀 Desktop 的 `scheduled-tasks.json`，同一條在 Desktop 還開著就讓位；routine-sync 每天 05:30 依 `routine_host.py ready` 決定 Desktop 那條該關還是該開。這樣 plist 可以先全部載入不會雙跑，回滾也只是 Desktop 那條重新打開。SSOT 沒有搬家：cron 與模型仍只在 ROUTINE.md 排程表，新增的 `docs/semiont/routine-hosts.json` 只寫哪條歸 launchd、逾時多久。設計細節在 ROUTINE.md 註 ²⁹。

第一批登記八條（不依賴 Desktop 專屬工具）：embeddings、feedback-triage、terminology-trends、distill、self-evolve、news-lens、babel、maintainer。weekly-report 與 routine-audit 原列「直接搬」，但體檢那步要讀排程器清單，先留在 Desktop，等那步改讀 runner 紀錄再搬。

| 步驟                                | 結果                                                                                                                                                                                                                                                               | 證據                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| 本機假 claude 測六種情境            | 讓位、正常跑、額度用完、不在宿主表、逾時、讀不到 Desktop 狀態，全部照設計；權杖沒有出現在任何 log 或紀錄                                                                                                                                                           | 本 session 測試輸出                                      |
| live dump 合併                      | Desktop 還開著的條目不合併；切換後的條目以 `host: launchd` 取代 Desktop 那筆                                                                                                                                                                                       | `routine-live-normalize.py` 測試後還原，沒有提交測試產物 |
| 推上 main、mouhouse 拉下            | `e6009babd5`；mouhouse 以 merge 拉下（本機有 babel 產線的分岔，照 routine 平常做法）                                                                                                                                                                               | git log                                                  |
| mouhouse 產生器 dry-run             | 八條 cron 轉 launchd 時刻、模型、逾時都對；八條 Desktop 狀態讀成 enabled                                                                                                                                                                                           | `routine_host.py plan`                                   |
| mouhouse 載入 plist                 | 八支 `md.taiwan.routine.*` 全部 loaded，`launchctl print` 看得到日曆觸發                                                                                                                                                                                           | `routine_host.py install`                                |
| launchd 環境觸發一次                | `launchctl kickstart` distill，runner 在 launchd 環境讀到 Desktop 狀態並讓位，沒有跑 claude                                                                                                                                                                        | `last_yield_reason: desktop-still-enabled`               |
| routine-sync 新 prompt 寫進 Desktop | `routine-sync.py --apply`；被覆蓋的機器版逐字等於上一版 git，存證檔移到 mouhouse `~/.taiwanmd/` 沒進 repo                                                                                                                                                          | `cmp` 相同                                               |
| 12-08 05:30 routine-sync 第一次對賬 | 新的第 4a 步照設計執行：八條 `ready` 都回 `no-token, smoke-not-ok-within-14d`，Desktop 照舊開著                                                                                                                                                                    | memory `2026-12-08-053909-twmd-routine-sync`             |
| 權杖                                | ✅ 12-08 11:28 哲宇存入（600 權限）                                                                                                                                                                                                                                | `ls -la`                                                 |
| Haiku 冒煙測試（launchd 環境）      | 第一次 ok，但實際模型是 `claude-haiku-4-5`：mouhouse CLI 2.1.220 太舊，`haiku` 別名對到舊模型。CLI 升到 2.1.337 後重跑 ok，`claude-haiku-5-5`；`sonnet`／`opus` 別名分別對到 `claude-sonnet-5-5`／`claude-opus-5-5`；gh 認證在 launchd 環境可讀                    | `routine_host.py smoke` 兩次輸出                         |
| 八條 ready                          | ✅ 全部 ready=Y                                                                                                                                                                                                                                                    | `routine_host.py status`                                 |
| 切換                                | ✅ 12-08 13:30:57 哲宇在 app 裡關掉 Desktop 那八條（沒等 05:30 自動切）；`routine_host.py status` 八條都是 `desktop=disabled`、現在由 launchd 跑；留在 Desktop 的六條（data-refresh、routine-sync、spore-harvest、supporters、weekly-report、routine-audit）仍開著 | `scheduled-tasks.json` 13:30:57 版                       |
| 首輪實跑                            | ⏳ 最早是 12-09 00:30 babel、05:00 embeddings、07:00 feedback-triage、08:30 maintainer                                                                                                                                                                             | —                                                        |

**模型會跟著變**：切到 launchd 的條目照排程表的 Model 欄跑。embeddings 從 Opus 5.5 改跑 Haiku（註 ²⁸ 的條款：連兩輪 verify fail 就升回 Sonnet），babel、news-lens、feedback-triage 從 Opus 改跑 Sonnet。這是 10-10 的決定第一次真的生效，第一週要看品質有沒有掉。

## 附錄 A：官方文件查證

由 claude-code-guide 代查，只採官方文件，引文不超過 15 字。

| #   | 問題                                  | 答案                                                                                                                                         | 出處                                            |
| --- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 1   | `claude setup-token` 效期             | 一年；「generate a one-year OAuth token」；用 `CLAUDE_CODE_OAUTH_TOKEN` 帶入；要 Pro／Max 等方案，用的是訂閱額度。撤銷方式未文件化           | code.claude.com/docs/en/authentication          |
| 2   | setup-token 能不能用 claude.ai 連接器 | 不能：「can't … fetch claude.ai connectors」；本機 MCP 照常                                                                                  | 同上                                            |
| 3   | Chrome 整合                           | 要 `/login`；用 setup-token 時「keeps Chrome integration off」；`-p` 模式未文件化                                                            | code.claude.com/docs/en/chrome                  |
| 4   | CLI `/login` 壽命                     | 期限未文件化；`claude auth status --text` 看得到截止日；「Using Claude Code doesn't extend the login」                                       | authentication                                  |
| 5   | Desktop 登入 30 天                    | 官方文件未寫；30 天是 09-05 從 mouhouse log 實測的                                                                                           | desktop 文件；本 repo 09-05 報告                |
| 6   | 旗標                                  | `-p`、`--model`（別名或完整名）、`--permission-mode bypassPermissions`、`--output-format json`、`--max-turns`（預設無上限）、`--resume` 皆在 | code.claude.com/docs/en/cli-reference           |
| 7   | deny 規則                             | 「Deny rules block in every mode」，含 bypassPermissions；`-p` 是否讀 `defaultMode` 未文件化                                                 | code.claude.com/docs/en/permission-modes        |
| 8   | skill                                 | `-p` 的 prompt 以 `/skill-name` 開頭可叫專案 skill；`--bare` 會關掉 skill 探索，不要用                                                       | code.claude.com/docs/en/headless                |
| 9   | 長任務                                | 無總時長上限；主輪結束後等背景工作最多 10 分鐘，可調                                                                                         | headless                                        |
| 10  | 子代理                                | `-p` 支援 Agent 工具與背景子代理（`--bare` 除外）                                                                                            | headless                                        |
| 11  | Desktop 排程                          | 只在 app 開著、電腦醒著時跑                                                                                                                  | code.claude.com/docs/en/desktop-scheduled-tasks |
| 12  | 使用條款                              | OAuth 是給訂閱者「ordinary use」；做產品的開發者應用 API key；個人訂閱跑排程算不算未明說                                                     | code.claude.com/docs/en/legal-and-compliance    |

## 附錄 B：本次在機器上看了什麼（全部唯讀）

- **mouhouse**：Desktop 的 `scheduled-tasks.json` 與 10-10 備份逐欄比對；`~/.claude/scheduled-tasks/*/SKILL.md` frontmatter；`~/Library/Logs/Claude/main*.log` 的 `session_stale_relogin`／`Cannot start session`／`Confirmed task run`；看門狗 log 與登入日；近 60 天 session 紀錄的工具名與模型；CLI 版本與 `auth status`；開機與登入相關設定；`~/Library/LaunchAgents`；babel dispatcher 的程序樹。
- **Mac Studio**：`~/Library/LaunchAgents/com.cheyuwu.muse-routine.*`（25 支）的 plist 內容、`launchctl print` 狀態、runner 每輪紀錄與帳號流水帳、CLI 版本。
- **muse-bot repo**（範本）：`memory/system/routines/README.md` 與 `registry.yml`、`tools/routines/run-claude-routine.sh`（734 行）、`gen-claude-launchd.py`、`tools/control-host-guard.sh`、`machines/cheyu-macstudio.md`、9 月遷移的 HANDOFF 與「依賴 Desktop 的 routine」研究。
- **本 repo**：ROUTINE.md（排程表、註 ¹⁸ ²⁷ ²⁸、§權限 bypass、§同步來源、§分靈節點層）、`routine-live-state.json`、`routine-prompts/`、三支 routine 工具、7-24／8-10／9-05／11-18 四份報告、OBSERVER-QUEUE #49 #93 #110 #116、`origin/main` 的 `[routine]` commit 逐日計數。

帳號對應、機器識別碼、機器安全設定等不適合放公開 repo 的細節，另存在主線 session 的共用筆記資料夾。

🧬

---

_v1.2 | 2026-12-08 | §8：權杖存入、冒煙測試過（含 CLI 升級修正模型別名）、八條 ready_
_v1.1 | 2026-12-07 | §8 執行紀錄：第一批八條登記、plist 載入、守門驗證；權杖與冒煙測試待哲宇_
_v1.0 | 2026-12-07 | side session routine-host-launchd-eval（主線派工）_
_誕生原因：哲宇問 Taiwan.md 的排程能不能比照 Mac Studio，用程式掛 launchd 跑 `claude -p`_
_核心發現：(1) 裝看門狗之後登入過期仍停兩次，長效權杖一年一次就解掉 (2) 10-10 的模型釘選沒進排程器，六條該跑 Sonnet／Haiku 的仍在跑 Opus 5.5 (3) 長效權杖下 Chrome 整合與 claude.ai 連接器都關，spore-harvest 與 supporters 兩條要另外處理_
