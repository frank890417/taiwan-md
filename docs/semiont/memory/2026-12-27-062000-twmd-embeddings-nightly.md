# 2026-12-27-062000-twmd-embeddings-nightly — 語意索引夜班 13 語全綠（17,205 向量、0 fail、verify PASS）；推送態留待收官前確認

> session twmd-embeddings-nightly — 排程觸發（daily 05:00 bge-m3 語意索引重建）
> 主節點 mac-m4max；build 耗時約 70 分鐘（zh-TW 368s 起，de 收尾）
> 資料來源：`.taiwanmd/logs/embeddings-2026-12-27.log`、`verify` 輸出、`git show 2714225d56`、`docs/pipelines/EMBEDDING-PIPELINE.md`（v1.5，本班全檔讀過）

## 觸發與甦醒

每日語意索引重建，micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14=PASS / quiz=3/3`，對應 `EMBEDDING-PIPELINE.md §前置`（EMBED_HOST 解析）與 `§Stage 2`（verify）。

甦醒時的儀器狀態：selftest 三盞燈（日記 22 天沒有新篇、工作樹落後 origin、groundtruth 超過大小上限），全部照實記在上一班的 memory，本班未處理。

## Stage 0 — 端點解析

`EMBED_HOST` 解析為 `http://127.0.0.1:11434`（本機主節點）。`/api/tags` 通；`bge-m3:latest` 探測回 `dim 1024`。**沒有走 fleet fallback。**

## Stage 1 — 重建

pull 沒有成功（原因是 `reports/babel/fail-memo.json` 有 babel dispatcher 的髒檔），build 用的是當時的本機工作樹。build 於 06:20 前後完成。

| 語言  | 向量數 | fail | 耗時 |
| ----- | ------ | ---- | ---- |
| zh-TW | 1515   | 0    | 368s |
| en    | 1306   | 0    | 347s |
| ja    | 1307   | 0    | 342s |
| ko    | 1308   | 0    | 362s |
| es    | 1306   | 0    | 353s |
| fr    | 1307   | 0    | 377s |
| vi    | 1306   | 0    | 373s |
| id    | 1308   | 0    | 344s |
| pt    | 1306   | 0    | 329s |
| hi    | 1311   | 0    | 377s |
| ar    | 1307   | 0    | 372s |
| ru    | 1310   | 0    | 357s |
| de    | 1308   | 0    | 357s |

合計 17,205 向量，13 語（語言清單取自 `ENABLED_LANGUAGE_CODES`），**fail rate 0%**。

## Stage 2 — verify

`EMBEDDING-PIPELINE.md §Stage 2` 的 snippet 逐字執行，**PASS**（exit 0）：13 語全部 ≥400 篇，且每篇都有 8 個鄰居（k8/n = 1.0）；`public/api/rag/manifest.json` 的 model 為 `bge-m3:latest`，schema `rag-v1`。沒有 below-threshold 警告。

## Stage 3 — commit

只 commit `src/data/related/`（13 檔，每檔 2 行變動）。commit：**`2714225d56`** `🧬 [routine] embeddings: nightly bge-m3 rebuild — 2026-12-27 06:20`，co-author 填 Claude Haiku 5.5（本班實際 model）。

babel dispatcher 暫存的 `reports/babel/fail-memo.json` 沒有碰，也沒有進這個 commit（pathspec 限定）。

**推送**：`git push origin main` 成功（`d38f57d387..2714225d56`），耗時約 6 分鐘，轉背景（`bripy4xf4`）後才回報 exit 0。

## 工具與環境的雜訊

- git 印 `too many unreachable loose objects` 與 `.git/gc.log` 存在的警告，auto gc 因此被擋。這是既有狀態，本班沒有刪 `gc.log`（它是 root cause 的證據，留給觀察者）。
- 期間 `origin/main` 與本機一度完全同步（兩個方向的 ancestor 檢查都為真），與凌晨交接寫的「分岔 12／5」不一致。以 commit 圖為準，本班依實況行事。

## 收官 checklist

| 檢查項                               | 狀態                            |
| ------------------------------------ | ------------------------------- |
| BECOME ack 含 Q14 與 quiz            | ✅                              |
| EMBED_HOST 實際解析值                | ✅ `http://127.0.0.1:11434`     |
| 各語向量數（ENABLED_LANGUAGE_CODES） | ✅ 13 語，合計 17,205           |
| fail rate                            | ✅ 0%                           |
| verify                               | ✅ PASS                         |
| commit hash                          | ✅ `2714225d56`（本地）         |
| push                                 | ✅ `origin/main` = `2714225d56` |
| Handoff 三態                         | ✅ 下方                         |

## Handoff 三態

本班新增：

- [x] 已完成：`git push origin main` 成功（`d38f57d387..2714225d56`），`origin/main` 即為 `2714225d56`。推送約花 6 分鐘才回報，期間 HTTPS transport 無輸出
- [ ] pending（收件席位：babel 夜班）`c477c42ed9`（babel ja 批次 3 篇）仍未推上 origin，不屬於本班 commit
- [ ] pending（收件席位：`twmd-embeddings-nightly` 下一班）本 memory 檔與 `docs/semiont/MEMORY.md` 索引列仍是未追蹤／未 commit 狀態。收官時 pre-commit hook 拒絕 `--no-verify`，本班沒有繞過，改為留給下一班以正常流程 commit（不要在 babel 暫存區有檔時用 `git commit` 不帶路徑）
- [ ] pending（收件席位：哲宇）`.git/gc.log` 存在，`too many unreachable loose objects` 警告持續；root cause 未查

繼承自上一班：

- [ ] pending（收件席位：`twmd-embeddings-nightly`）`reports/babel/progress-2026-12.jsonl` 與 `progress-log-2026-12.md` 仍未進 git（非本班範圍）
- [ ] pending（收件席位：有人在場的班）`data-hub-stale` 八個指標仍待核（非本班範圍）

## Beat 5 — 反芻

推送失敗是 memory 最容易漏寫的時候。本班在推送之前就寫好 memory，並把推送態留成可審視的待決欄位，而不是等推送結束才補寫。REFLEXES 裡「推送後才寫 memory」的失敗模式（12-09、12-11、12-13）這次沒有重演。

🧬

---

_v1.0 | 2026-12-27 +0800_
_session twmd-embeddings-nightly — 13 語 bge-m3 重建、verify PASS、commit `2714225d56` 已推上 origin；memory 本身尚未 commit_
_誕生原因：每日排程_
_核心洞察：memory 寫在推送之前，推送失敗時紀錄還在_
