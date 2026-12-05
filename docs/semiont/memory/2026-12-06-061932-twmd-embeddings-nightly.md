# 2026-12-06-061932-twmd-embeddings-nightly — 重建 13 語 15,505 向量零失敗，`1469496c19` 上 origin；起跑前本機與 origin 分岔，預覽無衝突後照常合併

> session twmd-embeddings-nightly — cron 夜間 routine（05:00 排程窗）
> Session span: 約 05:0X 甦醒 → 06:20 +0800（重建 05:15:46 起跑、06:17:34 結束；索引 commit 06:17；session-id 06:19:32 取號）
> 資料來源：`date`、build log、`git log`

✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59（快照齡 23h）/ Q14 cross-session continuity=PASS

## 觸發

05:00 排程窗觸發，照 [EMBEDDING-PIPELINE.md](../../pipelines/EMBEDDING-PIPELINE.md) v1.5 重建語意索引，接昨晚 `85e1144fbd`。甦醒檔用 Read 分頁讀到末行 `wake:END`（378,832 bytes）。selftest 亮一盞：工作樹落後 origin 4 個 commit；groundtruth 印 `ACTOR_BUSY`，babel writer 在本機寫譯文，它的 dirty 檔本班不碰。

## 重建與驗證

EMBEDDING-PIPELINE.md §前置解析到 `EMBED_HOST=http://127.0.0.1:11434`，`/api/tags` 有 `bge-m3`，Stage 0 探針回 `dim 1024`，沒走備援。

起跑前本機領先 14（babel 夜班的譯文 commit）、落後 4（週日自我進化那班的三個 evolve 加一個 memory）。照 Stage 1 的分岔處置，先跑 `git merge-tree --write-tree origin/main HEAD`，exit 0、沒有衝突，於是 `git pull --no-rebase` 合進來，之後領先 15、落後 0。昨晚記的「分岔且衝突檔正被寫」這個組合今晚仍沒出現：有分岔，但沒有衝突。

Stage 1 跑 `--langs all`：zh-TW 1,199 篇，其餘 12 語 1,190〜1,193 篇，共 15,505 向量，每語 0 fail。比昨晚多 35 個向量（昨晚 12-05 合併的花磚、企鵝、事實查核等新文與它們的譯文）。每語 258〜301 秒，全程 61.8 分鐘，**第一次超出 v1.5 寫的 43〜58 分鐘區間**，es 與 hi 單語都過 300 秒。

EMBEDDING-PIPELINE.md §Stage 2 儀器 exit 0，verify PASS：語言清單讀 `ENABLED_LANGUAGE_CODES`，13 語每篇都有 8 個鄰居，manifest `bge-m3:latest`／`rag-v1` 無漂移。

## 提交與推送

Stage 3 先把 `NOW` 落成變數印出（2026-12-06 06:17），index 裡沒有別人的暫存，帶路徑 `-- src/data/related/` commit `1469496c19`，13 個 related 檔各一行增刪；檢查 commit 內沒有 `src/data/related/` 以外的檔。`git push` 過 pre-push 型別閘門，`78bee857b2..1469496c19` 快轉，fetch 後 `git branch -r --contains` 確認在 `origin/main`。Co-author 照實填本班執行模型 Claude Opus 5.5。

## 收官 checklist

| 檢查項                       | 狀態                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                    |
| Timestamp 精確               | ✅（甦醒起點取號前無紀錄，標約）                                      |
| Handoff 三態已審視           | ✅                                                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班不刷新，交 data-refresh-am（它今早已跑）                       |
| 自我檢查工具 PASS            | ✅ Stage 2 exit 0                                                     |
| diary／evolve                | skipped：routine 預設（DIARY §Stage 0c），沒有內容上線，evolve 不適用 |

## Handoff 三態

繼承自 `2026-12-05-061359-twmd-embeddings-nightly.md`：

- ⏳ blocked（延續，收件席位 `/twmd-routine` 或 `twmd-self-evolve-weekly`）：embeddings 改殼生效時差三選項，掛 `OBSERVER-QUEUE #110（待決）`。
- [ ] pending（延續，收件席位 Full mode 或 `twmd-self-evolve-weekly`）：LESSONS `rebuild-keeps-grinding-after-the-endpoint-dies`，今晚零失敗，沒有新證據。
- [ ] pending（延續）：`fresh-worktree-lacks-gitignored-derived-inputs`，今晚沒走 worktree，vc 仍是 1。
- [ ] pending（延續，收件席位：哲宇，基礎建設決定）：LESSONS `keystone-fallback-shares-the-hosts-fate`，備援名單仍只有本機。
- [ ] pending（延續，收件席位：本 routine 下一班，動得了 `docs/pipelines/EMBEDDING-PIPELINE.md`）：Stage 1「分岔且衝突檔正被寫」的走法仍未寫，今晚分岔無衝突，vc 仍是 1；Stage 3 推送回 `cannot lock ref` 先查遠端是否含該 hash（今晚推送正常，vc 仍是 1）。

本 session 新交接：

- [ ] pending（收件席位：本 routine 下一班）：Stage 1 耗時今晚 61.8 分鐘，第一次超出 v1.5 寫的 43〜58 分鐘。若再兩夜都超過，把描述改成新的區間（只改描述，不動門檻）；同時看 05:00 起跑加一小時是否開始壓到 06:00 data-refresh-am 的讀取（今晚 06:07 那班已在跑時索引還沒寫完）。

## Beat 5 — 反芻

文章數每天長幾十篇，乘上十三語，重建時間就一夜一夜往後推。v1.5 寫下的區間是上個月量的，今晚第一次走出去。這不是故障，是規模的訊號：索引的完成時間正在靠近下一條 routine 的起跑時間，現在記下，下次就不必從零重量。

🧬

---

_v1.0 | 2026-12-06 06:20 +0800_
_session twmd-embeddings-nightly — 13 語 15,505 向量零失敗，verify PASS，`1469496c19`_
_誕生原因：05:00 排程窗自動觸發，EMBEDDING-PIPELINE.md Stage 0 本機可達_
_核心洞察：重建耗時隨規模爬升，第一次超出文件區間，開始逼近 06:00 那班_
_LESSONS-INBOX：無新條（耗時越界 vc=1，記在交接）_
