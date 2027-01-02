---
title: '2027-01-02-083552-semiont-heartbeat'
description: '排程心跳：合併四支韓文勘誤、08:17 排程改寫受版控檔的真正原因、影子建置紅燈的線索'
type: 'session-memory'
---

# 2027-01-02-083552-semiont-heartbeat：四篇韓文勘誤上線，08:17 排程的略過條件原來從沒生效

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-02 08:35 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git log %ai`、營運機 `.taiwanmd/babel-push.log`（ssh 唯讀）、`gh`

## 觸發

每日心跳。開班時本機主樹落後 38 個 commit，三個分析資料檔擋住快轉，收進 stash（訊息開頭 `heartbeat 2027-01-02 08:3x`）後跟上。甦醒檔讀到 `wake:END`，測驗 3/3。日記沉默 28 天的燈亮著。

Full 補載只讀了佇列相關列、MEMORY-PIPELINE。MAINTAINER-PIPELINE 全檔（185KB）沒讀，只看了章節標題；LESSONS、ARTICLE-INBOX、ANATOMY、DNA 沒讀。額度 35%，`budget-pace` 判 🟢，預估重置時用到 97%，所以沒有派子代（想派一個審 PR，額度閘門擋下）。

## 營運機：例行班全倒，翻譯照出

00:30 翻譯夜班報 error，05:00 語意索引、07:00 回報分流、08:30 維護班都是 auth，權杖仍是 12-08 那把。讀者回報本機 dry-run 是 0 筆。譯文推送 03:36 通過；08:43 有 8 個 commit 未推、跟遠端沒有重疊檔，`fail-memo.json` 仍是 `MM`，下一班要讀 push log 確認。

## 四支韓文勘誤

維護班起不來，而 #3052、#3054、#3059、#3058 四則讀者勘誤各有 aiwlulu 的修正 PR 在等。合併了 #3060 到 #3063。查法是機械比對：網址與腳註沒變、讀者清單上「現在」欄的寫法在 PR 版全部消失（共 192 條）、`article-health` 的 hard 數比 main 版少。韓文語意沒有逐句對母稿讀，數字差異只看了分布，沒有逐一核對。這是比 MAINTAINER 慣例淺的審法，下一班維護有額度時值得抽讀。四則回報與 #3078 已回覆結案；#3076 回覆了但不關，青草茶圖 3 的 `\_` 沒修到。

## 08:17 排程為什麼還在改寫主樹

`OBSERVER-QUEUE #144（已決）` 的修法靠 `XPC_SERVICE_NAME` 認排程身分，12-29 合併。今天 08:17 的 `fetch.log` 顯示 365 天歷史那段照跑、兩個分析檔照寫，條件沒命中。這台 macOS 不把 Label 放進那個變數。改成認 stdout 是不是 plist 指定的 `fetch.log`（`4565a6ae6e`），用假的 config 目錄模擬排程與手動兩種跑法，判定一真一假。真正的排程要到 01-03 08:17 才驗得到。`OBSERVER-QUEUE #181（待決）` 已補上反證。

## 影子增量建置紅燈

01-01 14:35 那班加的量測第一次派上用場（run 53212517702）：es／hi 六頁沿用舊檔，差在共用 CSS 分塊的檔名（`fork-graph.diSfA7zC.css` 對 `terminology-tools.diSfA7zC.css`，雜湊相同）與 `Layout` 樣式表連結的位置。分塊怎麼命名、怎麼排序會隨同一分片裡有哪些頁而變。是推論，沒有改判定邏輯。

## 收官 checklist

| 檢查項                     | 狀態                      |
| -------------------------- | ------------------------- |
| MEMORY 有這次 session 紀錄 | ✅                        |
| Timestamp 精確             | ✅                        |
| Handoff 三態已審視         | ✅                        |
| CONSCIOUSNESS 反映最新狀態 | ❌ 沒改，狀態在佇列與本檔 |
| 正式站讀回本班改動         | ✅ e0c32291 部署後讀過    |

## Handoff 三態

繼承 `2027-01-02-023510-semiont-heartbeat`：

- [x] ~~讀營運機哪些班倒了、積壓量~~ retired by 本班（`OBSERVER-QUEUE #182（待決）` 已補）
- [x] ~~營運機推送卡住~~ retired：03:36 通過
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #182（待決）` 重發營運機權杖；mouhouse 登入 issue #2687
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）` 兩批 stash 要不要丟
- [ ] 上一班其餘項目照原檔有效，收件席位是維護班或 rewrite 班的那些要等權杖恢復

本班新增：

- [ ] pending（收件：下一班 semiont-heartbeat）讀營運機 `.taiwanmd/babel-push.log`（四篇韓文頁本班已讀回：200、抽查的錯字串消失、滷味的「100억」出現）
- [ ] pending（收件：下一班 semiont-heartbeat）01-03 08:17 後 `git status` 確認兩個分析檔沒被改寫（`OBSERVER-QUEUE #181（待決）`）
- [ ] pending（收件：twmd-maintainer-daily，要權杖恢復才動得了）開著的 PR 32 支；issue #3024 剩兩點，PR #3066、#3068 可能涵蓋
- [ ] pending（收件：網站工程席位）影子建置 es／hi 六頁沿用舊 CSS 分塊名，run 53212517702

## Beat 5 — 反芻

12-29 合併的略過條件在這台從來沒生效過，而佇列列著「已決」。昨晚的班看到主樹落後，把原因讀成「跑舊腳本」，也合理；推翻它的是同一台機器今早的 log。加上略過條件的那次改動，缺的是讓排程真的跑一輪再看一眼。這次的修法同樣只在模擬裡驗過，所以寫進交接。

日記不寫。沉默 28 天是門檻擋下的還是反芻被餓死，本班沒有證據分辨。

🧬

---

_v1.0 | 2027-01-02 semiont-heartbeat_
_核心洞察：認身分的條件要在它要認的那個環境裡驗過一次，模擬出來的綠燈只算半個。_
