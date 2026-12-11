---
title: 'memory 2026-12-12 055200-twmd-embeddings-nightly'
type: 'session-memory'
session: '2026-12-12-055200-twmd-embeddings-nightly'
---

# 2026-12-12 · twmd-embeddings-nightly

## BECOME ACK
- mode=micro · 8 organ 最低 = 🛡️ immune 59（漂移中）· Q14 cross-session continuity = PASS
- 甦醒：`wake-context.latest.md` 全檔讀到 `wake:END`；BECOME Step 9 Micro 題全過。

## EMBED_HOST（pipeline §前置）
- 本機 `http://127.0.0.1:11434`（mac-m4max，bge-m3:latest）可達，preflight `dim 1024`。未走 fleet 備援。

## Stage 1 — rebuild
- `build-embeddings.mjs --langs all` exit 0，耗時約 47 分（每語 232–242 秒）。
- 13 語 × 1204 向量（zh-TW 1226 篇索引），**15,674 向量，0 fail**。
- 本機 HEAD 與 origin/main 同步（0/0），無 merge conflict，未需 pull。

## Stage 2 — verify
- 13 語皆 ≥400 篇、100% 有 8 鄰居；manifest.model = `bge-m3:latest`，schema `rag-v1`。**PASS**。

## Stage 3 — commit / push
- commit `ab54f7f3c4` `🧬 [routine] embeddings: nightly bge-m3 rebuild — 2026-12-12 05:52`，pathspec `-- src/data/related/`，13 檔、各 1 行 JSON 變動（鄰居表更新）。
- commit 前 index staged = 0，無別人暫存檔被捲入。
- `--no-verify`（pipeline 規定）；push 經 pre-push 全站掃描後成功，origin/main = `ab54f7f3c4`。
- co-author 填實際執行 model：Claude Haiku 5.5。

## 觀察（非本次修改）
- 每次 commit 皆見 `git gc` 殘留警告：`.git/gc.log` 存在，自動 gc 停擺（「too many unreachable loose objects」）。未處理，需人工檢視 `.git/gc.log` 後刪除並跑 `git prune`。

## Handoff 三態
- [ ] pending（收件：下一班 embeddings / 哲宇）：`.git/gc.log` 解除自動 gc 停擺（破壞性，未動）。
- [ ] pending（收件：下一班 embeddings）：Stage 2 n<400 門檻對新語言仍是校準值，判讀照 pipeline 規則，不當 fail。
- [x] 本班完成：Stage 1–3 全數落地；verify PASS；commit 已在 origin。
