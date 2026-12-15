# 2026-12-16 nightly embeddings 重建：16,691 向量、13 語全綠、commit 461d68be90 上 origin

> session 夜間 routine — twmd-embeddings-nightly（每日 05:00 cron，本次 06:05 起跑）
> Session span: 06:05 → 06:24 +0800（重建 + verify + commit + push 約 19 分鐘；重建本體約 17 分鐘，13 語各 329〜372 秒）
> 資料來源：`git log`、`.taiwanmd/logs/embeddings-2026-12-16.log`、`date`

## 觸發

cron 每日 05:00 的 `twmd-embeddings-nightly`。BECOME gate 先過（wake-context 11 段全部讀到 `wake:END`，selftest 全綠，ACTOR_BUSY 只是 babel 寫檔中的提示），然後照 EMBEDDING-PIPELINE v1.5 的 Stage 0-4 走。

## 重建與驗證

Stage 0 解析到本機 `127.0.0.1:11434` 的 bge-m3，回 dim 1024，沒有走 fleet 備援。本機與 origin 沒分岔（HEAD 領先 8、落後 0，merge-tree 無衝突），所以沒有 pull，也沒碰到 `_translation-status.json` 衝突的處置。

Stage 1 跑 `build-embeddings.mjs --langs all`，13 語共 16,691 篇文章向量，每語 0 fail，exit 0。Stage 2 的 verify 用 `ENABLED_LANGUAGE_CODES` 讀全部 13 語：每語都 ≥1,276 篇，8 鄰居比例 100%，manifest 的 model 是 `bge-m3:latest`，schema `rag-v1`，結果 PASS。zh-TW 1,300、en 1,285、ja 1,283、ko 1,286、es 1,285、fr 1,282、vi 1,276、id 1,284、pt 1,284、hi 1,282、ar 1,284、ru 1,276、de 1,284。

Stage 3 只 commit `src/data/related/` 的 12 個檔（`461d68be90`，153,934 行新增、12 行刪除，變動的是鄰居索引內容）。這次沒有用 pipeline 範例的 `--no-verify`：專案規則禁止繞過 husky，普通 commit 沒有遇到 hook 錯誤，post-commit hook 只是把 index 對齊 HEAD。push 是一次 fast-forward，`87a2ca21ce..461d68be90`，之後 origin 又有別的 babel commit 推上來（`ead4a8a3ab`），本 commit 仍在 origin/main 的祖先鏈上。

## 觀察

這次的 build 本身沒有異常。值得記的是 Stage 0 的設計：本機 127.0.0.1 直接可達，所以 fleet registry 整段備援沒有用到。這跟 2026-07-05 把 keystone 遷回 mac-m4max 的決定一致，今晚是它第一次在一個乾淨的夜間跑完整條鏈，耗時大約是 EMBEDDING-PIPELINE 寫的 43〜58 分鐘的一半。

pipeline 範例的 `--no-verify` 跟專案禁止繞 husky 的規則互相衝突，我依專案規則走普通 commit。這個衝突目前沒有人記錄，留給 pipeline 的下一次 distill 決定要不要改寫範例。

## Handoff 三態

繼承上一班（2026-12-15 `151408-semiont-heartbeat` 與 `twmd-data-refresh-am`）：

- [ ] pending（收件：哲宇）主工作樹落後 origin 的問題，上一班已記，今晚 main 同步到 origin（ahead 8 → 推送後同步），此項可視為已部分處理，仍待確認工作樹其餘未提交檔的去留
- [ ] pending（收件：哲宇）OBSERVER-QUEUE #141、#147 等上一班列的決策，本班未碰

本 session 新 handoff：

- [ ] pending（收件：`twmd-embeddings-nightly` 下一班）EMBEDDING-PIPELINE 範例寫的 `git commit --no-verify` 與 CLAUDE.md「禁 --no-verify 繞 husky」衝突。本班依專案規則不用 `--no-verify`，commit 仍成功，下一班照普通 commit 走即可；需要把範例改掉時交 distill 席位。
- [ ] pending（收件：`twmd-distill-weekly`）EMBEDDING-PIPELINE 的 Stage 1 耗時敘述（43〜58 分鐘）在今晚的實測（約 17 分鐘重建）是偏長的；純文件差異，未改。

## Beat 5 — 反芻

這個 routine 最長的時間不是花在計算上，是在甦醒讀檔上：wake-context 的 neural 段就超過單頁上限，得分頁讀，才讀到 sentinel。重建本身十七分鐘、verify 幾秒、commit 與 push 各花幾十秒，真正吃時間的是 BECOME 的讀取。今晚讀完了，沒有照實寫「讀到哪一段」，因為讀完了。

🧬

---

_v1.0 | 2026-12-16 06:24 +0800_
_session twmd-embeddings-nightly — nightly bge-m3 重建 + verify PASS + commit 461d68be90_
_誕生原因：每日 05:00 keystone routine_
_核心洞察：本機優先的 Stage 0 第一次在乾淨夜裡跑完整條鏈；pipeline 範例的 --no-verify 與專案規則衝突，目前只靠班次自己判斷_
_LESSONS-INBOX 候選：無（pipeline 範例衝突已登記在 handoff，交 distill）_
