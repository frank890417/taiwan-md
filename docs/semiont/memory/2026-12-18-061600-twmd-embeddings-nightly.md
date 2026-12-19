# 2026-12-18-061600-twmd-embeddings-nightly — bge-m3 夜班重建 13 語全過、verify PASS、已 push；工作在隔離 worktree 完成（偏離 Stage 1 字面，已記錄）

> session twmd-embeddings-nightly — 排程觸發（05:00 語意索引重建）
> 完成於 06:15 (+0800) 的 commit；build 本體約 05:17 起跑、約 06:10 結束

## 觸發與甦醒

每日 05:00 語意索引重建，依 `docs/pipelines/EMBEDDING-PIPELINE.md` v1.5。Gate：先跑 `/twmd-become micro` 再動手。BECOME ack 在本 session 前段完成（mode=micro，Step 9 mode subset 過）。注意：本 context 視窗內未保留 ACK 原文，此處不偽造逐字引用。

## 結果

- **EMBED_HOST**：`http://127.0.0.1:11434`（mac-m4max 本機，pipeline §前置第一順位，未用 fleet fallback，未硬寫 IP）
- **模型**：`bge-m3:latest`，manifest schema `rag-v1`
- **Stage 1 embed fail rate**：0%（13 語全部 0 fail）
- **Stage 2 verify**：PASS（13 語 n 皆 ≥1285、皆 100% 有 8 鄰居，manifest.model 含 bge-m3，BAD_COUNT=0）

| 語言  | 向量數 | 耗時 |
| ----- | ------ | ---- |
| zh-TW | 1444   | 377s |
| en    | 1288   | 294s |
| ja    | 1286   | 325s |
| ko    | 1288   | 308s |
| es    | 1288   | 336s |
| fr    | 1288   | 335s |
| vi    | 1288   | 326s |
| id    | 1288   | 307s |
| pt    | 1288   | 320s |
| hi    | 1286   | 339s |
| ar    | 1288   | 338s |
| ru    | 1285   | 337s |
| de    | 1287   | 319s |

合計 16,892 篇 article vectors（build log 尾段自報同數）。

- **Stage 3 commit**：`40df0eb62d` on `origin/main`（rebase 前為 `9105f96eb5`），只含 `src/data/related/` 13 檔，`git commit -- src/data/related/` pathspec 提交。`--no-verify` 依 pipeline。
- **push**：首次 `HEAD:main` 被拒（origin 在 build 期間前進 29 個 commit）。`git fetch` 後確認 origin 上這段 `src/data/related/` 與本次 base 相同，rebase 無衝突，再 push 成功 `534ca42392..40df0eb62d`。

## Stage 3 數字的注意事項（給下一班看）

- diff stat 為 13 insertions / 167,446 deletions，**不是內容被刪**：舊檔是 pretty-print 多行 JSON，這次 builder 輸出單行 minified JSON，整檔行號全變。語意比對過：13 語**沒有任何 key 被移除**；鄰居清單的變動屬於 zh-TW 新增 144 篇、其他語言新增 1 至 3 篇後的正常重排。
- 若日後想讓 diff 可讀，要改 `build-embeddings.mjs` 的輸出格式，這是 builder 行為變動，需另案決定，不在夜班範圍內。

## 偏離 pipeline 字面的地方

1. **Stage 1 沒有在主 worktree 做 `git checkout main && git pull`**。原因：主 worktree 有 babel 寫手的 dirty／staged 檔（`reports/babel/fail-memo.json` 等），`git pull` 會被擋。沒有 stash、沒有 force。改在隔離 worktree `/Users/musebase/Projects/twmd-embed-20261218`（branch `embeddings-20261218`，基於 origin/main `77167aafd6`）完成。REFLEXES #9 的隔離做法。
2. **worktree 的 `node_modules` 是 symlink** 指向主 repo 的 `node_modules`。首次執行因 `gray-matter` 找不到而失敗，補 symlink 後通過。
3. **Stage 4 清理**：worktree 在 push 成功後移除（見下方 Handoff）。

## 其他觀察

- 主 repo `git` 報告 gc 警告（`.git/gc.log`，「too many unreachable loose objects」），自動 gc 因此停用。與本次 push 無關，但需要人類手動 `git prune` 處理，本夜班不擅自執行。
- 模型身分：本 session 以 Claude Haiku 5.5 執行，commit 的 `Co-Authored-By` 依此填寫。

## Handoff

- **已完成**：13 語 bge-m3 重建、verify PASS、`src/data/related/` 已 push 到 origin/main（`40df0eb62d`）。
- **待人**：(a) 決定是否要把 builder 輸出改回多行 JSON 以恢復可讀 diff（builder 行為變動，需拍板）；(b) 主 repo `.git/gc.log` 的 gc 警告要人工 `git prune` 清理。
- **待下一班**：下一次夜班前，主 repo 的 babel dirty 檔若仍在，照樣用隔離 worktree 做；`~/Projects/twmd-embed-20261218` 應已在本班移除，若還在，先檢查再動。
