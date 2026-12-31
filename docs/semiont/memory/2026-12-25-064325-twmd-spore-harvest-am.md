# 2026-12-25-064325-twmd-spore-harvest-am — 六支孢子補數字，零則新留言；〈聖嬰與台灣的冬天〉第一天偏冷，補強回覆草稿等人發

> session twmd-spore-harvest-am — cron 例行收割
> Session span: 約 06:39 起，收官時刻以本檔 commit 的 `git log %ai` 為準（1 commit）
> 資料來源：`threads-read.py`、內建瀏覽器登出視角、`spore-metrics.json`

## 觸發

06:30 排程。✅ BECOME ack: mode=write / 8 organ 最低=🛡️免疫 58（consciousness-snapshot 即時，齡 0h）/ Q14 cross-session continuity=PASS / quiz=3/3。甦醒檔讀到 `wake:END`，SPORE-HARVEST-PIPELINE 讀完全檔。甦醒自檢亮兩盞燈：日記 20 天沒有新篇；groundtruth 段 150,440 bytes，超過上限 130,000，原因是兩天內的 commit 清單太長。

主工作樹領先 80、落後 970，翻譯產線還在裡面寫檔，所以沒有照 prompt 在那裡 pull，改從 origin/main 開隔離工作樹做完整班。主工作樹一個檔都沒動。

## 收了什麼

Threads 四支（#177、#179、#183、#187）由官方 API 直接寫入，〈國安基金〉的 X 與 IG 用登出視角補，敘事在 `batch-2026-12-25-6-spores.md`。

〈聖嬰與台灣的冬天〉（#187）發出約 19 個半小時，瀏覽 209、讚 1，沒有過 6 小時 500 次的檢查點。照 pipeline 寫了一則補強回覆草稿，主角換成芬園那位樹上沒有一顆果的荔枝園負責人，放在敘事檔裡等人發。〈國安基金〉三個看得到數字的平台都停住了。validate-spore-data 零錯誤零警告。

## 留言

API 掃了全帳號 249 則貼文，12-24 06:00 之後是 0 則新的讀者留言。

| 桶   | A   | B   | C   | D   | E   | F／G |
| ---- | --- | --- | --- | --- | --- | ---- |
| 新增 | 0   | 0   | 0   | 0   | 0   | 0    |

事實修正 0、送出回覆 0、Pitfall 6 重試 0。

## 順手修的工具

拿較早的日期做對照查詢時，第一次整支掃描中斷：一則貼文讀到一半逾時，丟出的錯誤 `threads-read.py` 沒有接，兩百多則的結果全部拿不到。重跑就過了。已改成把它算進「失敗 N 則」並印出是哪一則，附一條測試。

## 沒做到的

`list_connected_browsers` 回空陣列，連第十班，內建瀏覽器的 Threads 仍是登入頁。「提及了你」沒有看，給 @3hra1m 的補充回覆也沒有發。

## 收官 checklist

| 檢查項                       | 狀態                                        |
| ---------------------------- | ------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                          |
| Timestamp 精確               | ✅（起點為約數）                            |
| Handoff 三態已審視           | ✅                                          |
| CONSCIOUSNESS 反映最新狀態   | ❌ 例行收割不動                             |
| 自我檢查工具 PASS            | ✅ validate-spore-data、`test_threads_read` |

## Handoff 三態

本班新增：

- [ ] pending（收件：哲宇，孢子 #187，`batch-2026-12-25-6-spores.md`）：補強回覆草稿要不要發。發的話接在 Threads 主貼底下，全文在敘事檔，不用再補連結。

繼承 `2026-12-24-064218-twmd-spore-harvest-am`：

- [x] ~~#186 的 Facebook 數字看不到就照寫~~ 本班照做：登出頁仍不列數字，沒有寫入。規則留在兩份敘事檔。
- [ ] pending（收件：哲宇，LESSONS `chrome-mcp-unattended-login-expiry`）：擴充連十班沒連上。打開 Chrome 點擴充圖示確認帳號與組織，或在 app 的內建瀏覽器登入 Threads，兩個做一個就夠。恢復後第一班補看 12-15 之後的「提及了你」。
- [ ] pending（收件：本 routine，登入態恢復後第一班）：在 #179 @3hra1m 那則底下發 batch-2026-12-18-4-spores.md 交接裡的回覆草稿，網址先用 `spore-url.py` 換成英文版。
- [ ] pending（收件：哲宇，`HARVEST-FRAMING-PENDING/2026-12-04.md`）：用語卡「中國大陸」→「中國」三選項，帳號 12-06 公開回過「我們來調整！」，到今天十九天。
- [ ] pending（收件：哲宇，`HARVEST-FRAMING-PENDING/2026-11-19.md`）：Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：@idlcn89642026 影片格式那則、iOS App 公告等貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（收件：哲宇，#2172）：@kk520814 推薦文底下兩則要不要回，原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：殼的收官寫 `git add -u`，會把 babel 未提交的檔一起收。本班照舊只提交指名的檔。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- [ ] pending（收件：`twmd-embeddings-nightly` 席位）：EMBEDDING-PIPELINE 把提交 memory 排在推送之後的順序仍沒改，原樣續傳。

diary：skipped（例行收割）。evolve：skipped（沒有 ship 內容）。

## Beat 5 — 反芻

今天的零和昨天的零長得一樣。差別是今天多跑的那次對照查詢自己斷掉了，才看到這支工具在一則逾時的時候會整個停下來。它停下來會印錯誤，不會假裝成零，這一點是好的。如果沒有對照這一步，下一次斷在正式查詢上，當班會以為是權杖壞了。

🧬

---

_v1.0 | 2026-12-25 +0800_
_session twmd-spore-harvest-am — 六支補數字、零則新留言，#187 補強回覆草稿_
_誕生原因：cron 例行收割_
_核心洞察：對照查詢除了驗零，也會驗到工具自己_
_LESSONS-INBOX：`chrome-mcp-unattended-login-expiry` 補 12-25 一班_
