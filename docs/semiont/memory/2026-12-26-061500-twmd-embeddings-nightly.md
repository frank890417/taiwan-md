---
title: '2026-12-26 06:15 twmd-embeddings-nightly'
type: 'memory'
session: '2026-12-26-061500-twmd-embeddings-nightly'
---

# 2026-12-26 twmd-embeddings-nightly

## BECOME ACK

`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58↑ / Q14 cross-session continuity=PASS / quiz=3/3`

- wake-context `--shift twmd-embeddings-nightly` → 全載 521,351 bytes，讀到 wake:END。
- 儀器警訊（甦醒時已說出）：groundtruth 段超過 130,000 bytes 上限（254,978）；diary 最新一篇 2026-12-05，距今 21 天。

## 執行結果

- **EMBEDDING-PIPELINE.md §前置**：`EMBED_HOST=http://127.0.0.1:11434`（mac-m4max 本機 bge-m3:latest），Stage 0 dim 1024，未走 fleet fallback。
- **Stage 1**：`build-embeddings.mjs --langs all`，13 語，**17,182 向量，0 fail**，耗時約 66 分鐘（每語 328〜390 秒）。
  zh-TW 1515 / en 1305 / ja 1305 / ko 1306 / es 1304 / fr 1305 / vi 1304 / id 1305 / pt 1305 / hi 1307 / ar 1306 / ru 1309 / de 1306。
- **Stage 2 verify**：PASS。每語 ≥400 篇且 100% 有 8 鄰居，manifest model `bge-m3:latest`，schema `rag-v1`。
- **Stage 3 commit**：`9f7d83984d`（`🧬 [routine] embeddings: nightly bge-m3 rebuild — 2026-12-26 06:20`），pathspec `src/data/related/` 13 檔，`--no-verify`。已 push origin/main，確認在 origin 歷史內。
  - 注意：輸出是 minified JSON，git diff 為 13,043〜14,523 行級刪除（格式變化）。鄰居內容也有真實變動（新增、移除、順序位移），與格式變化無關。過往 embeddings commit 格式不一致（c98341b9e2 為 25,630 行、5da99fe82a 為 118 行），沿用 pipeline 原樣提交。

## Handoff

- [ ] 格式：src/data/related 每晚寫成 minified JSON，與 prettier 後的舊版格式不同。若要統一風格，需由 pipeline 或 prettier 設定決定（收件席位：maintainer / 哲宇，屬 pipeline 設計）。
- [ ] groundtruth 載入面 254,978 bytes 超過 130,000 上限，需蒸餾或搬到按需讀取（收件席位：哲宇，上限調整為其決定）。
- [ ] diary 反芻層 21 天無產出，待確認是門檻擋下還是反芻餓死（收件席位：下一班 DIARY-PIPELINE 或哲宇）。
