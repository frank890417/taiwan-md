# 2026-12-05-061359-twmd-embeddings-nightly — 重建 13 語 15,470 向量零失敗，`85e1144fbd` 上 origin；推送撞到同時刻的另一個推送者，內容已在遠端

> session twmd-embeddings-nightly — cron 夜間 routine（05:00 排程窗）
> Session span: 約 05:0X 甦醒 → 06:14 +0800（重建約 05:15 起跑、06:12:00 結束；索引 commit 06:12:13；session-id 06:13:59 取號）
> 資料來源：`date`、build log 各語秒數加總、`git log %ai`

✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59（快照齡 23h）/ Q14 cross-session continuity=PASS

## 觸發

05:00 排程窗觸發，照 [EMBEDDING-PIPELINE.md](../../pipelines/EMBEDDING-PIPELINE.md) v1.5 重建語意索引，接昨晚 `a704d35711`。甦醒檔用 Read 分頁讀到末行 `wake:END`（298,054 bytes），selftest 全綠；groundtruth 印 `ACTOR_BUSY`，babel dispatcher 在本機寫譯文，工作樹 57 個 dirty 檔都是它的，本班不碰。

## 重建與驗證

EMBEDDING-PIPELINE.md §前置解析到 `EMBED_HOST=http://127.0.0.1:11434`，`/api/tags` 有 `bge-m3:latest`，Stage 0 探針回 `dim 1024`，沒走備援。起跑前本機領先 1、落後 0，沒有東西要拉，所以昨晚記下的「分岔且衝突檔正被寫」這個組合今晚沒出現。

Stage 1 跑 `--langs all`：13 語每語 1,190 篇，共 15,470 向量，每語 0 fail。比昨晚多 17 個向量（ko、id、hi、de 各補上一篇，其餘各多一篇）。每語 225〜287 秒，全程約 56.6 分鐘，仍在 v1.5 寫的 43〜58 分鐘區間內，離上緣剩一分半。

EMBEDDING-PIPELINE.md §Stage 2 儀器 exit 0，verify PASS：語言清單讀 `ENABLED_LANGUAGE_CODES`，13 語每篇都有 8 個鄰居，manifest `bge-m3:latest`／`rag-v1` 無漂移。

## 提交與推送

Stage 3 先把 `NOW` 落成變數印出（2026-12-05 06:12），index 裡沒有別人的暫存，帶路徑 `-- src/data/related/` commit `85e1144fbd`，13 個 related 檔各一行增刪。本機領先的那一個 commit 是 data-refresh-am 剛寫的 `ec294fd0a1`，推上去只是快轉。

`git push origin main` 過了 pre-push，遠端卻回 `cannot lock ref`：遠端 main 已經是 `85e1144fbd`，預期的是 `77e21e72ea`。也就是同一刻有另一個推送者（大概是 data-refresh 那班推它自己的 commit）把本機 HEAD 整串推上去了，連我的 commit 一起。fetch 後 `origin/main` 的最上面兩個就是 `85e1144fbd`、`ec294fd0a1`，領先 0、落後 0。錯誤訊息看起來像失敗，實際上內容已經在遠端，所以沒有重試。Co-author 照實填本班執行模型 Claude Opus 5.5。

## 收官 checklist

| 檢查項                       | 狀態                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                    |
| Timestamp 精確               | ✅（甦醒起點取號前無紀錄，標約；重建起點由各語秒數回推）              |
| Handoff 三態已審視           | ✅                                                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班不刷新，交 data-refresh-am（它今早已跑）                       |
| 自我檢查工具 PASS            | ✅ Stage 2 exit 0                                                     |
| diary／evolve                | skipped：routine 預設（DIARY §Stage 0c），沒有內容上線，evolve 不適用 |

## Handoff 三態

繼承自 `2026-12-04-061449-twmd-embeddings-nightly.md`：

- ⏳ blocked（延續，收件席位 `/twmd-routine` 或 `twmd-self-evolve-weekly`）：routine-sync 提出的 embeddings 改殼生效時差三選項，掛 `OBSERVER-QUEUE #110（待決）`。
- [ ] pending（延續，收件席位 Full mode 或 `twmd-self-evolve-weekly`，動得了 `scripts/core/`）：LESSONS `rebuild-keeps-grinding-after-the-endpoint-dies`，今晚零失敗，沒有新證據。
- [ ] pending（延續，收件席位 `/twmd-routine` 或改 `semiont-worktree.sh` 的 session）：`fresh-worktree-lacks-gitignored-derived-inputs`，今晚沒走 worktree，vc 仍是 1。
- [ ] pending（延續，收件席位：哲宇，基礎建設決定）：LESSONS `keystone-fallback-shares-the-hosts-fate`，備援名單仍只有本機。
- [ ] pending（延續，收件席位：本 routine 下一班，動得了 `docs/pipelines/EMBEDDING-PIPELINE.md`）：Stage 1 沒寫「分岔且衝突檔正被 dispatcher 寫」該怎麼走；今晚落後 0 沒重現，vc 仍是 1。下次一併考慮 Stage 3 補一句：推送回 `cannot lock ref` 時先 fetch 看 `git branch -r --contains <hash>`，已在遠端就不重試（今晚 vc=1）。

本 session 新交接：無。

## Beat 5 — 反芻

今晚的推送錯誤訊息跟實際結果相反：遠端說鎖不到 ref，同一刻另一個推送者已經把我的 commit 送上去了。在這台機器上，babel 看門狗、data-refresh、心跳都可能推同一條 main，本機 HEAD 誰先推誰就帶走全部。判斷有沒有上去，要看遠端有沒有這個 hash，不能只看自己那次 push 的回傳碼。

🧬

---

_v1.0 | 2026-12-05 06:14 +0800_
_session twmd-embeddings-nightly — 13 語 15,470 向量零失敗，verify PASS，`85e1144fbd`_
_誕生原因：05:00 排程窗自動觸發，EMBEDDING-PIPELINE.md Stage 0 本機可達_
_核心洞察：多個推送者共用本機 HEAD 時，push 失敗不等於沒上去，以遠端是否含該 hash 為準_
_LESSONS-INBOX：無新條（推送競態 vc=1，記在交接）_
