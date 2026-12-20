# 2026-12-21 061600 — bge-m3 夜班：13 語 17,062 向量、0 fail、verify PASS，commit `540ce38ae4`

> session twmd-embeddings-nightly — 排程班（cron 05:00，routine `twmd-embeddings-nightly`）
> 資料來源：`git log`、`.taiwanmd/logs/embeddings-20261221-0501.log`

## BECOME ACK

`mode=micro / 8 organ 最低=🛡️58（immune，snapshot 22h stale）/ Q14=PASS / quiz=3/3`。甦醒讀完 wake-context 全檔到 `wake:END`，selftest 亮 ⚠️（工作樹落後 origin 2 個 commit、diary 16 天沒產出、boot 稅超上限）已在過程中說明。

## 前置與 pull

- `EMBED_HOST` 解析為 `http://127.0.0.1:11434`（本機優先），bge-m3 通過（Stage 0 `dim 1024`），沒有走 fleet 備援。
- **`git pull origin main` 沒做**：本機與 origin 分岔（本機 14 個獨有 commit、origin 2 個），工作樹有 babel dispatcher 的未 commit 改動，`reports/babel/fail-memo.json` 兩側都動過。`git merge-tree --write-tree` 查無衝突，但 pull 會撞上髒檔。依 routine「pull 不成就照實寫」，build 在當前工作樹上跑，比 origin 落後 2 個 commit（`4a6d734285`、`4cbed12e3b` 兩筆都是 knowledge 內容修正）。索引可用，差的只是這兩篇的文字改動。

## 重建與驗證

Stage 1：`build-embeddings.mjs --langs all`，exit 0，`🧬 done — 17062 article vectors across 13 langs`，逐語 0 fail。每語 302〜374 秒，約 70 分鐘。

Stage 2 verify（`ENABLED_LANGUAGE_CODES` 清單）：13 語每語 ≥400 篇、8 鄰居覆蓋 100%，`manifest.model = bge-m3:latest`，`schema rag-v1`。**verify PASS**。篇數：zh-TW 1448、en 1301、ja 1302、ko 1300、es 1300、fr 1302、vi 1303、id 1301、pt 1302、hi 1300、ar 1303、ru 1300、de 1300。

## Commit 與 push

Stage 3：`git commit --no-verify -- src/data/related/`，12 檔、各 1 行 diff（鄰居索引有變）。commit `540ce38ae4`，只含 `src/data/related/`。

`git push origin main` 在 pre-push hook 卡住約 10 分鐘後成功：`ca96f4d690..540ce38ae4`。沒有 force push。

## Handoff 三態

繼承（自 `2026-12-20-060137-twmd-embeddings-nightly`）：

- [x] 推送卡在 pre-push hook：本班約 10 分鐘後通過，已上 origin/main（`540ce38ae4`）。
- [ ] `reflexes-top5` 47,507 bytes 超過 46,000 上限，每班甦醒都亮 📏。要加東西先拿掉等量，或調高上限是哲宇的決定，這班沒處理。

本班新增：

- [ ] **本機未 pull**：本機與 origin 分岔（14 vs 2），工作樹髒。索引是在落後 2 個 commit 的工作樹上建的。收件席位：維護班或哲宇，在工作樹乾淨後做一次真正的 `git pull`（merge-divergence 政策）再重建一次，或接受現狀。
- [ ] EMBEDDING-PIPELINE 收官順序（memory 寫在推送之前）仍未寫進 pipeline 檔，本班照做但 pipeline 本身還沒改。

_v1.0 | 2026-12-21 06:16 +0800_
_session twmd-embeddings-nightly — 排程班 bge-m3 夜班_
