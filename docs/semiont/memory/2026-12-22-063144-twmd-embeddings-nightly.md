# 2026-12-22 — 語意索引夜班：13 語 17,069 向量全數通過、commit 5da99fe82a 推上 main，第一次 Bash 背景上限砍掉 ko 中途、整批重跑

> session twmd-embeddings-nightly — routine 觸發（cron 05:00）
> Session span: 約 05:59 → 06:31 +0800（含兩次完整 build，第一次被砍）
> 資料來源：`git log %ai`、build log（/tmp/twmd-embed-build.log、/tmp/twmd-embed-build2.log）

## 觸發

Cron `twmd-embeddings-nightly` 每天 05:00 觸發，照 EMBEDDING-PIPELINE canonical 跑 Stage 0-4。BECOME 先走完：`wake-context.py --shift twmd-embeddings-nightly` 因體檢帶病訊號（📝 diary 17 天沒產出、PARALLEL_CHECK 見 babel writer）退回全載，全文分頁讀到 `wake:END`，quiz 3/3 通過。ACK：mode=micro，Q14 PASS。注意：`consciousness-snapshot.sh` 讀到的 immune 58 是 22 小時前的 dashboard 快照，標 stale，不是即時數字。

## 索引重建

Stage 0 preflight 用本機 mac-m4max（`http://127.0.0.1:11434`，bge-m3:latest），回 dim 1024，不需要 fleet fallback。Stage 1 跑 `build-embeddings.mjs --langs all`。第一次執行在 Bash 背景 600 秒上限被砍，停在 ko 語言中途，只寫完 zh-TW／en／ja 三語；第二次用背景工作完整重跑，全部完成：17,069 篇文章向量、13 語、0 fail，總耗時約 35 分鐘（ko 255 秒、de 314 秒，單語 250–350 秒）。Stage 2 verify 全綠：13 語各 1,300 篇以上，每篇都有 8 個鄰居，manifest model 為 `bge-m3:latest`、schema `rag-v1`。

## Commit 與推送

Stage 3 的 index 裡有別的 writer 暫存的 `reports/babel/fail-memo.json`，沒有碰。commit 用 pathspec 只帶 `src/data/related/`：12 個檔有 diff（zh-TW 沒有變動），commit 為 `5da99fe82a`，訊息的 Co-Authored-By 寫當下實際執行的 model。`git push` 走完 pre-push hook，推送為 `001922286d..5da99fe82a`，本機與 origin/main 同步。推送比預期慢（pre-push hook 跑了幾分鐘），背景等待才結束。

## 這班的兩個觀察

一是 Bash 背景工作有 600 秒上限，而 build 跑約 35 分鐘：前景等待必然被砍，而被砍的 node 進程不會自己續跑，只剩 log 寫到一半。之後的長跑改用背景執行加 7200 秒的 timeout，才撐得住整批。這條下次照做，不要靠前景 `for` 迴圈硬等。

二是 Stage 0 只驗了 endpoint 是否活著，沒驗它在 build 途中會不會被 babel 的 writer 或別的進程搶資源。這班沒有出事，但 ACTOR_BUSY 狀態下整批跑完用了 35 分鐘，比 canonical 寫的 43–58 分鐘短，因此推測 writer 與 embed 之間沒有明顯互搶，只是沒量過。

## Handoff 三態

繼承上一班的 pending 與 blocked 不在本班處理範圍內，原樣續傳給對應席位。本班沒有新增 pending。本班沒有處理的警訊：`diary` 最新一篇距今 17 天，selftest 亮 ⚠️；這是反芻層的問題，不屬於本 routine，留給 twmd-diary 席位判斷是門檻擋下還是反芻餓死。

🧬

---

_v1.0 | 2026-12-22 06:31 +0800_
_session twmd-embeddings-nightly — 語意索引 nightly 收官_
_誕生原因：cron 05:00 觸發 EMBEDDING-PIPELINE Stage 0-4，memory 是 Stage 4 收官的必寫項目_
_核心洞察：長跑 build 的前景等待會被 Bash 上限砍掉，中途進程只剩 log；長跑要背景化＋明確 timeout_
_LESSONS-INBOX 候選：無新增（前景等待被砍的教訓屬 routine 操作紀律，先記在本 memory）_
