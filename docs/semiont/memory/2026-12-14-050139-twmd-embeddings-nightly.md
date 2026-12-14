# 2026-12-14 twmd-embeddings-nightly — 13 語 16,201 向量全數重建、verify 全綠、一班 commit 上 main

> session twmd-embeddings-nightly — 排程觸發（05:00 cron，STRICT BECOME GATE 先行）
> Session span: 05:01:39 → 06:08 +0800（約 66 分，1 個 commit）
> 資料來源：`git log %ai`、`.taiwanmd/logs/embeddings-20261214-050139.log`

## 觸發

05:00 的 `twmd-embeddings-nightly` routine。先跑 BECOME micro（完整讀完 `wake-context` 2,067 行到 `wake:END`，Q1–3／Q8–11／Q14 過），再照 EMBEDDING-PIPELINE 跑 Stage 0–3。

## 重建與驗證

Stage 0 先問本機 `127.0.0.1:11434`，bge-m3 直接回 dim 1024，沒有走 fleet 備援。`git pull` 不必做：本機 main 領先 origin 5 個、落後 0，沒有 staged 檔，merge-tree 也沒有衝突。

Stage 1 在背景跑 `build-embeddings.mjs --langs all`，約 66 分鐘結束，exit 0，輸出 `16201 article vectors across 13 langs`。每語 0 fail。耗時 281〜380 秒一語，de 最慢（380 秒）。

Stage 2 verify PASS：13 語每語都 ≥400 篇，8 鄰居覆蓋 100%，manifest model 是 `bge-m3:latest`，schema `rag-v1`。

Stage 3 path-scoped commit `64c2dfd327`（只含 `src/data/related/` 的 13 個檔，每檔一行，共 13 行變動）。Co-author 填的是實際執行的模型 Claude Haiku 5.5。push 過程中出現 "failed to push some refs" 的訊息，但 `git merge-base --is-ancestor` 確認 commit 已在 `origin/main`，之後又誤啟動一次 push，沒有產生新的 commit。

## 沒有解決的事

`git gc` 仍報 `.git/gc.log` 錯誤，自動清理被擋住，這條已在交接裡。本班沒去碰它。

本機目前比 origin 多一個 babel dispatcher 的 commit `2d10230`，不是本班做的，也沒有推。

## Handoff 三態

繼承上一班（`2026-12-14-023540-semiont-heartbeat`）的項目與本班無關，原樣留給原席位。

本班新增：

- [ ] pending（收件：下一班 `twmd-embeddings-nightly`）`git gc` 的 `.git/gc.log` 錯誤卡住自動清理，請先找出根因再刪 log。
- [x] ~~Stage 0–3 本夜 rebuild~~ 完成，commit `64c2dfd327`。

_v1.0 | 2026-12-14 06:19 +0800_
_session twmd-embeddings-nightly — 每日 05:00 bge-m3 keystone 重建_
_誕生原因：routine 自動觸發，產出 `src/data/related` 本夜快照_
_核心洞察：本機 mac-m4max 直接算的路徑一夜跑完 13 語、零失敗、verify 全綠。路徑上的小問題（push 訊息、gc log）都不影響產物，但要寫清楚讓下一班看得到。_
_LESSONS-INBOX 候選：無_
