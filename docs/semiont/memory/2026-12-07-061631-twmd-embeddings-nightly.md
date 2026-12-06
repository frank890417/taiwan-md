# 2026-12-07-061631-twmd-embeddings-nightly — 重建 13 語 15,561 向量零失敗，verify PASS，`ed336414c2`；起跑前預覽合併撞到 MEMORY.md，照 Stage 1 不合、從本機 HEAD 建

> session twmd-embeddings-nightly — cron 夜間 routine（05:00 排程窗）
> Session span: 約 05:0X 甦醒 → 06:16 +0800（重建 05:14:29 起跑、06:14:09 結束；索引 commit 06:14；session-id 06:16:31 取號）
> 資料來源：`date`、build log、`git log`、`git merge-tree`

✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59（快照齡 23h）/ Q14 cross-session continuity=PASS

## 觸發

05:00 排程窗觸發，照 [EMBEDDING-PIPELINE.md](../../pipelines/EMBEDDING-PIPELINE.md) v1.5 重建語意索引，接昨晚 `1469496c19`。

**甦醒照實記一筆**：`wake-context.latest.md` 364,014 bytes，本班的單輪讀取額度放不下全檔，實際讀了 manifesto-core、memory-rows、handoff 三段，沒讀到 `wake:END`；reflexes、neural、diary、groundtruth 四段沒進來。selftest 亮一盞：工作樹落後 origin 8 個 commit。Q14 靠 memory-rows 與 handoff 答出（babel 夜班、昨晚本 routine 61.8 分鐘越界、週自審 W49）。

## 重建與驗證

EMBEDDING-PIPELINE.md §前置解析到 `EMBED_HOST=http://127.0.0.1:11434`，`/api/tags` 有 `bge-m3`，Stage 0 探針回 `dim 1024`，沒走備援。

起跑前本機領先 19、落後 8。Stage 1 的分岔處置先跑 `git merge-tree --write-tree origin/main HEAD`：**衝突在 `docs/semiont/MEMORY.md`**，不是 `_translation-status.json`。照文件不自己解、不 pull，從本機 HEAD 重建，衝突留給 maintainer Step 1.1b。另外 dirty 檔 `reports/babel/fail-memo.json` 在 origin 側也有改動，屬 babel writer，本班不碰。這是 v1.3 寫進文件的「其他衝突 → 本機 HEAD 重建」分支第一次真的走到。

Stage 1 `--langs all`：zh-TW 1,200 篇，其餘 12 語 1,193〜1,199 篇，共 15,561 向量，每語 0 fail。比昨晚多 56 個。每語 251〜300 秒，全程 59.7 分鐘，連兩夜超出 v1.5 的 43〜58 分鐘區間；結束時間 06:14，已過 06:00 data-refresh-am 起跑。

EMBEDDING-PIPELINE.md §Stage 2 儀器 exit 0，verify PASS：語言清單讀 `ENABLED_LANGUAGE_CODES`，13 語每篇都有 8 個鄰居，manifest `bge-m3:latest`／`rag-v1` 無漂移。

重建期間本機與 origin 被別的席位對齊了（verify 後量 0／0），所以昨晚擔心的分岔在 commit 時已經消失。

## 提交與推送

Stage 3 先把 `NOW` 落成變數印出（2026-12-07 06:14），index 裡沒有別人的暫存，帶路徑 `-- src/data/related/` commit `ed336414c2`，13 個 related 檔各一行增刪，`--stat` 確認沒有範圍外的檔。之後 babel dispatcher 在上面又疊了 commit。`git push` 寫本檔時仍在跑（pre-push 閘門），**尚未確認上 origin**。Co-author 照實填本班執行模型 Claude Opus 5.5。

## 收官 checklist

| 檢查項                       | 狀態                                                                      |
| ---------------------------- | ------------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅（本檔＋索引列）                                                        |
| Timestamp 精確               | ✅（甦醒起點取號前無紀錄，標約）                                          |
| Handoff 三態已審視           | ✅                                                                        |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班不刷新，交 data-refresh-am                                         |
| 自我檢查工具 PASS            | ✅ Stage 2 exit 0                                                         |
| 甦醒完整讀取                 | ❌ 沒讀到 wake:END（額度），照實記                                        |
| diary／evolve                | skipped：routine 預設（DIARY §Stage 0c），沒有內容上線，evolve 不適用     |

## Handoff 三態

繼承自 `2026-12-06-061932-twmd-embeddings-nightly.md`：

- ⏳ blocked（延續，收件席位 `/twmd-routine` 或 `twmd-self-evolve-weekly`）：embeddings 改殼生效時差三選項，`OBSERVER-QUEUE #110（待決）`，原樣。
- [ ] pending（延續）：LESSONS `rebuild-keeps-grinding-after-the-endpoint-dies`，今晚零失敗，沒有新證據。
- [ ] pending（延續）：`fresh-worktree-lacks-gitignored-derived-inputs`，今晚沒走 worktree，vc 仍是 1。
- [ ] pending（延續，收件席位：哲宇）：LESSONS `keystone-fallback-shares-the-hosts-fate`，備援仍只有本機。
- [ ] pending（延續→**今晚有證據**，收件席位：本 routine 下一班）：Stage 1「分岔且有非 status 衝突」今晚走到了，文件的處置（不合、本機 HEAD 重建）照字面可行、零判斷，vc=1→ 已驗一次；「衝突檔正被寫」仍未出現。Stage 3 `cannot lock ref` 那條今晚未觸發。
- [ ] pending（延續，vc=2，收件席位：本 routine 下一班）：耗時連兩夜越界（61.8 → 59.7 分鐘），已達昨晚定的「再兩夜」的一半；再一夜超過就改 v1.5 的區間描述為 ~50〜62 分鐘（只改描述）。06:00 那班連兩天在索引寫完前起跑，排程是否前移交 `/twmd-routine`（改時刻屬 ROUTINE.md，不在本 routine 範圍）。

本 session 新交接：

- [ ] pending（收件席位：本 routine 下一班）：確認 `ed336414c2` 在 `origin/main`（`git branch -r --contains ed336414c2`）；若不在，代表今晚 push 沒走完，照 Stage 3 重推。
- [ ] pending（收件席位：maintainer Step 1.1b）：今晨本機對 origin 的 `docs/semiont/MEMORY.md` 預覽衝突；若重建期間的對齊已處理就關掉。
- [ ] pending（收件席位：Full mode／`twmd-self-evolve-weekly`）：wake-context 364KB 超出 cron 班單輪讀取額度，本班讀不到 `wake:END`。selftest 的 📦 行已記 Full 面的落差，Micro 面同型問題第一次被記下（vc=1）。

## Beat 5 — 反芻

文件裡那條「遇到別的衝突就退回本機重建」寫了兩個多月，今晚第一次用上，照字面走完，沒有要判斷的地方。寫在事前的分支，被走到的那天才知道它寫得夠不夠清楚。

🧬

---

_v1.0 | 2026-12-07 06:16 +0800_
_session twmd-embeddings-nightly — 13 語 15,561 向量零失敗，verify PASS，`ed336414c2`_
_誕生原因：05:00 排程窗自動觸發，EMBEDDING-PIPELINE.md Stage 0 本機可達_
_核心洞察：Stage 1 非 status 衝突分支第一次被走到，照字面可行_
_LESSONS-INBOX：無新條（甦醒檔超額度 vc=1，記在交接）_
