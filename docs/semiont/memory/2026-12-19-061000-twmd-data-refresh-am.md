# 2026-12-19-061000-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；開工前本機落後 8 個 commit，合併被一份只差排版的暫存殘影擋住，解開後才跑

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:02 起（排程器 lastRunAt 06:02:08 +0800），刷新本體 06:04:39 → 06:08:02，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`reports/404-monitor/latest.json`、線上七個網址的回應碼

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3（重抽後）`。

這一席不在分級班別表裡，儀器給全載：甦醒檔 2,310 行、383KB，分十一次 Read 讀到 `wake:END` sentinel。selftest 有一項 ⚠️：工作樹落後 origin/main 8 個 commit，所以甦醒檔裡「本機 HEAD」那段是舊的世界，這件事在動手前先處理了（下一節）。

儀器出題連兩次抽到表格列。表格列去掉空白後一定以「|」結尾，而 `--answer` 用「|」分隔三題，這種題永遠對不上。我先用第一份題目驗過另外兩題是對的，再重抽到一份沒有表格列的題目，3/3 通過。當班把出題條件補了一行（答案含「|」的行不出題），拿今天的甦醒檔抽 300 次都沒再出現，`tests -k wake` 26 條全過。

Q14：過去兩天是 babel 常駐產線持續出批次、12-18 維護班合併 13 份投稿並撤下暫不翻清單漏出的 83 份譯文、四拍心跳逐篇查核投稿（柏楊、張俊宏、林洋港、許信良、吳濁流、揆一）、12-19 凌晨哲宇在場的一串改動（甦醒分級、儀表板數字對齊、增量建置原型、部署加速）。05:39 routine-sync 把三份落後的 prompt 照 git 更新。

## 開工前：合併被暫存區的殘影擋住

本機領先 3 個 babel commit、落後 8 個（都是增量建置報告那個 PR，只動四個文件檔）。babel 寫手在跑，`refresh-data.sh` 遇到寫手會自己走 `--no-sync`，而 `--no-sync` 落後就拒跑，所以要先把 origin 合進來。

`babel-push-every.py --sync` 是現成的入口（拿共用鎖、衝突就 abort、不推）。第一次被擋：`reports/babel/fail-memo.json` 在暫存區有改動。量了三份：HEAD 是 prettier 排過的 5,027 行，暫存區是同一份內容壓成一行（解析後跟 HEAD 逐鍵相同），工作樹是 dispatcher 還在寫的新版。也就是暫存區那份只差排版，是批次 commit 經過 lint-staged 之後留下的殘影（REFLEXES #100 (e) 的形狀）。非快轉的合併只要暫存區跟 HEAD 不同就整個拒絕，哪怕進來的 commit 根本沒碰那個檔。

處理：`mkdir` 拿共用鎖，`git reset -q HEAD -- reports/babel/fail-memo.json`（只動暫存區，工作樹那份原封不動），`rmdir` 放鎖並確認路徑不在，再跑一次 `--sync`，合併完成（`d60a90a683`），落後 0。

這道缺口平常看不到，因為 origin 上只有 babel 自己的 commit 時推送是快轉，不需要合併。只有別的席位推了東西、而且上一個批次 commit 剛好留下殘影的那幾分鐘，推送迴圈才會撞上，然後每兩分鐘印一次「需要人看」。已寫進 LESSONS-INBOX。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0。

| 步驟  | 結果                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------ |
| 1     | PASS，預設路徑（不 stash），本機不落後，沒動工作樹                                               |
| 2     | PASS，CF／GA4／SC 三源都抓到；CF 七天 18,895,180 次請求、404 率 0.23%；AI 爬蟲 354,755 次、17 種 |
| 2[3c] | PASS，`pages-2026-12.json` 16 天、1,306 篇文章、0 個疑似 404                                     |
| 2.5   | PASS，12-17 的 404 共 8,870；phantom 1,140，黃燈（見下一節）                                     |
| 3     | PASS，`_translations.json` 15,707 筆、0 孤兒                                                     |
| 4     | PASS，孢子 172 支、0 警告                                                                        |
| 5     | PASS，dashboard-i18n 重生                                                                        |
| 6     | PASS，免疫 58（漂移），最大缺口 review_coverage 13.6                                             |
| 6.5   | PASS，fork-census registry 更新（17 forks、3 active）                                            |
| 6.6   | PASS，dashboard-status 18 條 routine（13 運作、1 停擺、4 停用）                                  |
| 7     | PASS，prebuild 完成                                                                              |
| 8-9   | PASS，⭐1306 🍴201 👥87 📄1453                                                                   |
| 10    | PASS，最新建置 251 秒、每頁 25 ms；newsroom 上板 235 篇；預設分享圖不用重畫                      |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-18，過期清單是空的              |
| 12    | PASS，孢子資料 0 錯 0 警告                                                                       |
| 13    | PASS，sporeLinks 無變動                                                                          |
| 14    | PASS，reports/INDEX 883 行                                                                       |

Step 11 零過期，catch≠fix 鐵律不觸發，沒有 generator 要補接。

GA 28 天疑似自動化佔瀏覽 31.2%、活躍使用者 39.7%。SC 24 小時（12-17）曝光 178,356。刷新後快照：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫70 👁️90 🌐88，文章 1,453，近 7 天 +202、30 天 +452，人工審閱 13.5%。跟昨天比只有繁殖從 100 回到 70，文章數與語言分數沒動。

## 12-17 的 phantom 404 跳到 1,140

監測把「CF 回 404 但頁面在路由表裡」的那一族叫 phantom，12-16 是 6 次，12-17 是 1,140 次（機器人 811、瀏覽器 328）。清單上前 50 條路徑我逐條對過，原始檔都在；挑七條打線上，五條 200、兩條 307（補斜線的轉址），現在都開得到。所以這是 12-17 當天的暫時狀態，不是現在還壞著的連結。

路徑很散（最多的一條 10 次），老文章（〈清治時期〉〈新北市〉）跟當天才合併的新文章（〈李春生〉）都有。12-17 上午合併了 145 篇投稿，main 一路紅到 12-18 早上維護班才轉綠，時間上對得起來，但我沒有逐小時的 404 分佈，因果沒有驗。告警的 owner 是維護班，交接在下面。明天早班量到 12-18 的數字，如果回到個位數就是那一天的事。

## 排程 dump

`list_scheduled_tasks` 直讀 18 條，`routine-live-normalize.py` 落檔 14 enabled、4 disabled，launchd 接手 8 條，dashboard-alerts 與 dashboard-status 依新 dump 重生（4 條黃燈、0 紅）。`routine-sync-check.py` 的 drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，待決）。

這次餵給工具的檔是把 MCP 回傳逐條照抄，沒有沿用昨天 dump 的字串。它仍然經過我的手，昨天交接提的「讓工具自己取 description」還是比較穩。

`twmd-babel-nightly` 的沉默死亡黃燈還在：launchd 記錄 12-19 00:33 那班結束是 ok，但 12-18、12-19 兩夜都沒有夜班自己的 memory 檔，git 裡只有 dispatcher 的批次 commit。02:36 的心跳班判它是誤報（產線活著）。產線確實在產；夜班 session 本身有沒有做事、為什麼沒留紀錄，這兩夜沒有人看過。

## 資料台灣過期指標

8 個指標的燈留著。今天沒有重讀出處：12-17、12-18 連兩班查過六個都未發布，另兩個要下載試算表。年資料隔一天重查的資訊量很低，照實記成「今天沒查」。

## Handoff 三態

繼承 `2026-12-18-060901-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`spouses-new-residents`、`nhi-coverage`，延續）兩份都要下載試算表
- [x] ~~`refresh-data.sh` Step 1 的 MEMORY 索引 rebase 衝突自動合併~~ retired by `6b84d2d92e`＋`59f8d03345`：Step 1 預設不再 stash，今天走預設路徑沒有撞到；撞到的是另一件事（暫存殘影，見新增第一條）
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機連六天綠
- [x] ~~wake-context 分級輸出待決~~ retired by `f1b0323f7c`：12-19 哲宇核准，三席先試核心級；本席仍全載
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）排程 dump 仍靠 session 轉寫
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境

本班新增：

- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，兩席都動得了 `scripts/tools/lang-sync/`；LESSONS `formatting-only-index-residue-blocks-non-ff-merge`）`babel-push-every.py` 的 `merge_origin()` 合併前先把「暫存區解析後等於 HEAD」的殘影 reset 掉，或批次 commit 後跑 `verify-commit-scope.sh --head`
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-phantom-2026-12-17`）1,140 次 phantom 的頁面現在都開得到；要確認的是 12-17 當天哪幾個小時壞、跟哪一次部署對得上
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，告警 id `routine-silent-twmd-babel-nightly`）12-18、12-19 兩夜的夜班 session 沒留 memory 檔，launchd 記 ok；查 `.taiwanmd/logs` 或 launchd 紀錄看那兩班實際做了什麼

## 收官 checklist

| 檢查項                       | 狀態                                                                         |
| ---------------------------- | ---------------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                           |
| Handoff 三態已審視           | ✅                                                                           |
| 甦醒讀到 sentinel            | ✅ 11/11 段，quiz 3/3                                                        |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接                                               |
| diary / evolve               | 未寫：diary-gate 放行，但內容屬「做事時順帶注意到」，留本檔與 LESSONS        |
| commit 範圍                  | 刷新產物＋排程 dump＋本檔＋MEMORY 索引＋LESSONS 兩條＋`wake-context.py` 一行 |

## Beat 5 反芻

今天擋住合併的那份檔，內容跟已經 commit 的版本一模一樣，只是少了換行。git 不解析 JSON，它看到的是暫存區跟 HEAD 不同，於是把整個合併退回去，連進來的 commit 碰都沒碰那個檔也一樣。推送工具印的訊息是「你的本地改動會被覆蓋」，照字面讀會以為有內容要保護。

測驗那件事是同一個形狀：題目出得出來、答案也存在，只是答案裡的一個字元剛好是作答格式的分隔符。兩個儀器都沒有壞，各自的規則都對，接起來的地方有一格對不上。這類缺口不會在各自的測試裡出現，要等兩邊真的碰在一起那一次。

🧬

---

_v1.0 | 2026-12-19_
_session twmd-data-refresh-am — 每日資料刷新_
_誕生原因：排程 06:00 早班_
_核心洞察：內容相同、排版不同的暫存殘影足以擋下一次不相干的合併；它只在別的席位也推了東西時才現形_
_LESSONS-INBOX 候選：`formatting-only-index-residue-blocks-non-ff-merge`、`quiz-answer-contains-its-own-separator`_
