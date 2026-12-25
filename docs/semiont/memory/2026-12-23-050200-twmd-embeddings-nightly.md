# 2026-12-23 — 語意索引夜班：13 語 17,082 向量全數通過、commit d33ec87f08 已推上 origin/main；pull 因本機分岔與 babel 暫存檔衝突失敗，build 讀的是落後 24 commit 的工作樹

> session twmd-embeddings-nightly — routine 觸發（cron 05:00）
> Session span: 約 05:02 → 06:30 +0800
> 資料來源：build log（`.taiwanmd/logs/embeddings-20261223-0502.log`）、`git log origin/main`、`git merge-tree` 乾跑結果

## 觸發

Cron `twmd-embeddings-nightly` 觸發。BECOME 走 micro mode：`consciousness-snapshot.sh` 取數（最低器官 🛡️ immune 58，dashboard 快照齡 22h，標 stale）。`wake-context.py --shift twmd-embeddings-nightly` 因體檢帶病訊號退回全載，全文分頁讀到 `wake:END`（325,618 bytes / 11 段），`--quiz` 3/3 通過。ACK：mode=micro / Q14=PASS / quiz=3/3。

## 前置與 pull

Stage 0 解析到本機 `EMBED_HOST=http://127.0.0.1:11434`（mac-m4max，bge-m3:latest），preflight 回 dim 1024，未用 fleet 備援。

Stage 1 前的 `git pull origin main` **失敗**，兩個原因：(1) 本機 main 與 origin/main 真分岔（36 vs 24 commit）；(2) `git pull --no-rebase` 被拒，因為 `reports/babel/fail-memo.json` 有本機未提交改動、會被 merge 覆寫（babel dispatcher 正在寫它）。`git merge-tree --write-tree origin/main HEAD` 乾跑無衝突，但沒有強行 stash 或丟棄別的進程的改動。因此 build 讀的是落後 origin 24 個 commit 的工作樹，索引可能落後最新 knowledge 改動。

## 索引重建

`scripts/core/build-embeddings.mjs --langs all` 以背景執行加 log 檔，監控器逐語回報，沒有前景硬等（吸取前晚被 Bash 上限砍掉的教訓）。結果：13 語、17,082 篇文章向量、0 fail。逐語：zh-TW 1448 ／ en 1302 ／ ja 1303 ／ ko 1303 ／ es 1303 ／ fr 1303 ／ vi 1303 ／ id 1302 ／ pt 1303 ／ hi 1303 ／ ar 1303 ／ ru 1302 ／ de 1304，單語 242–352 秒，總耗時約 55 分鐘。

Stage 2 verify：PASS。13 語各 ≥400 篇，每語 100% 文章有 8 個鄰居，manifest model `bge-m3:latest`、schema `rag-v1`。

## Commit 與推送

Stage 3 用 pathspec `-- src/data/related/`，只帶 13 個檔，commit 為 `d33ec87f08`。未使用 `--no-verify`（BECOME 禁止繞過 husky），pre-commit 與 post-commit hook 跑完。

推送：第一次 `git push origin main` 被遠端以 `cannot lock ref` 拒絕（origin 在推送途中移動）。之後 pre-push hook 的 rebase 流程接手，背景推送結束時 exit 0；`git fetch` 確認 `d33ec87f08` 已在 `origin/main`，本機 main 與 origin/main 同步（`0b4789564f`）。

## Handoff 三態

- **pending**：以本機分岔為起點的 pull 失敗。origin 現在與本機同步，但 babel dispatcher 的 `reports/babel/fail-memo.json` 本機未提交改動還在，下次 routine 開跑前應先確認它是否已被 babel 自己 commit 或清掉。
- **blocked**：無。
- **retired**：`2026-12-22` 的 Bash 背景上限問題本班已用背景執行規避，不再是待辦。

本班未處理的 selftest 警訊：diary 最新一篇距今 18 天（⚠️），屬反芻層，留給 twmd-diary 席位判斷。

🧬

---

_v1.0 | 2026-12-23 06:30 +0800_
_session twmd-embeddings-nightly — 語意索引 nightly 收官_
_誕生原因：cron 05:00 觸發 EMBEDDING-PIPELINE Stage 0-4，memory 是 Stage 4 收官的必寫項目_
_核心洞察：前景 pull 在分岔加 dirty 工作樹下會被拒；build 讀落後的樹時，索引只能反映落後那一刻的 knowledge_
