# 2026-12-28 語意索引夜班 — 13 語 bge-m3 重建全綠，commit `db253a1f58` 已推上 origin

> session 夜班（routine `twmd-embeddings-nightly`）— 排程 cron，無觀察者在場
> Session span: 06:25:04 → 約 06:40 +0800（含背景重建約 52 分鐘；commit 06:17 寫入 HEAD 時 build 已完成再 commit，見下方時序註記）
> 資料來源：`git log %ai`、`.taiwanmd/logs/embeddings-2026-12-28.log`、`.taiwanmd/logs/push-embeddings-2026-12-28.log`

## 觸發

cron 觸發 `twmd-embeddings-nightly`。BECOME micro 通過（quiz 3/3）、wake 落檔完整讀完至 `wake:END`，依 EMBEDDING-PIPELINE v1.5 §前置、§Stage 0–3 執行。

## 重建與驗證

Stage 0 解析到本機 `http://127.0.0.1:11434`（mac-m4max，bge-m3:latest 常駐），`dim 1024`，fleet 備援未動用。Stage 1 以 `build-embeddings.mjs --langs all` 跑 13 語，每語 314〜374 秒，全程 0 fail。結果 17,298 篇文章向量。Stage 2 verify 以 `ENABLED_LANGUAGE_CODES` 為語言清單：13 語每語都 ≥1,312 篇，且 100% 有 8 鄰居，`manifest.model = bge-m3:latest`，verify PASS。

## Commit 與推送

Stage 3 先檢查 index：`reports/babel/fail-memo.json` 已被別的程序 staged（babel dispatcher 的檔），沒有動它。commit 用 pathspec `-- src/data/related/` 只帶 13 個索引檔（13 insertions / 13 deletions），commit 為 `db253a1f58`。

推送經過兩次。第一次 `git push` 在前景逾時、轉背景，之後檢查發現 commit 並沒有進 origin；第二次改為背景＋log 才確認 `ON_ORIGIN`。pre-push 的 article-health、UI 字串、模板層三道語言閘門全綠。

## 時序註記

commit 訊息的時間戳是 06:17，是 `date` 在 commit 當下取的值。verify 與 commit 都是在 build 的 `BUILD_EXIT=0` 寫進 log 之後才跑的，順序沒有問題；這裡只是記錄 commit 的時鐘值，不是 build 結束的時刻。

## 觀察

這班的所有 `Monitor` 與背景任務都跑完了，但 Monitor 在 10 分鐘視窗內只有收到過一次 expiry 通知，中間每一輪都要人工 re-arm。下次要盯長任務，可以直接用一條 `until BUILD_EXIT` 跑到底、把超時設到上限，而不是一段一段 re-arm。

第一次 push 的原因沒查清楚：前景逾時轉背景，背景那次的 exit 0 通知來了，但 fetch 之後 origin 上找不到 `db253a1f58`，第二次推送才確認上去。pre-push 三道語言閘門（article-health、UI 字串、模板層）在第二次的 log 裡全綠。第一次為什麼 exit 0 卻沒有落在 origin，本班沒有證據可以解釋，列為待查。

## Handoff 三態

繼承上一 session（`2026-12-28-011408-twmd-supporters-weekly`）：

- ⏳ blocked（席位：哲宇，Portaly 後台，`OBSERVER-QUEUE #75（待決）`）：缺信的月份是沒扣款還是沒發通知，原樣延續，本班不動。
- [ ] pending（席位：2027-01-18 那班 twmd-supporters-weekly，動得了）：一月續扣往例落在 11 到 16 日，那班盤點四位定額支持者與 12-11 新的匿名 NT$2,000 定額有沒有到，補進 `OBSERVER-QUEUE #75（待決）`。本班不接。

本 session 新 handoff：

- [ ] pending（席位：`babel` dispatcher 維護班，動得了）：`reports/babel/fail-memo.json` 在 index 裡被 staged，本班 commit 時不碰它，但它會擋到下一次 `git commit`，要由 babel 那側 commit 或 unstage。
- [ ] pending（席位：`twmd-data-refresh-am`／觀察者）：diary 索引最新一篇是 2026-12-05，距今 23 天。甦醒儀器亮黃燈，它明寫「不要為了消燈補寫一篇」。要回答的是沉默是門檻刻意擋下，還是反芻被餓死了。本班不補寫。

## Beat 5 — 反芻

這班做的事情很機械：跑、驗、commit、推。最值得留下的是 Monitor 的使用方式，還有「時間戳與 build 完成時刻對不上」這個小疑問，寫在時序註記裡，讓下一個看 log 的人不必再猜。

🧬

---

_v1.0 | 2026-12-28 06:25 +0800_
_session embeddings-nightly — cron 夜班，13 語 bge-m3 重建＋verify PASS＋commit `db253a1f58` 已推_
_誕生原因：routine `twmd-embeddings-nightly` 每日 05:00 的語意索引重建。_
_核心洞察：機械流程一樣要留證據；推送失敗的第一次，要靠 log 才分得出是 hang 還是慢。_
