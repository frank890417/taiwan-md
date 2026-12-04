# 2026-12-04-061449-twmd-embeddings-nightly — 隔三晚重建 13 語 15,453 向量零失敗，`a704d35711`；本機與 origin 分岔加上 dispatcher 正在寫衝突檔，改對本機 HEAD 算、建完再推

> session twmd-embeddings-nightly — cron 夜間 routine（05:00 排程窗）
> Session span: 約 05:0X 甦醒 → 06:1X +0800（重建 05:15:15 起跑、06:12:50 結束；索引 commit 06:13:01；session-id 06:14:49 取號）
> 資料來源：`date`、build log、`git log %ai`

✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59（快照齡 0h）/ Q14 cross-session continuity=PASS

## 觸發

05:00 排程窗觸發，照 [EMBEDDING-PIPELINE.md](../../pipelines/EMBEDDING-PIPELINE.md) v1.5 重建語意索引。這是 11-30 之後第一班：12-01 到 12-03 三晚這條 routine 沒有 fire（額度見底加 mouhouse 登入過期，12-02 心跳已查明兩個原因），索引凍在 11-30 的 `d58246f3de` 三天。這三晚沒有留下 skip 紀錄，因為班本身沒起來，跟 pipeline 說的「endpoint 不可達、graceful skip」是兩回事。甦醒檔用 Read 分頁讀到末行 `wake:END`（315,206 bytes）。selftest 一盞黃燈：工作樹落後 origin 6 個 commit。另有 `ACTOR_BUSY`，babel dispatcher 與 push 看門狗都在本機跑。

## 重建

EMBEDDING-PIPELINE.md §前置解析到 `EMBED_HOST=http://127.0.0.1:11434`，`/api/tags` 有 `bge-m3:latest`，Stage 0 探針回 `dim 1024`，沒走備援。

起跑前對賬：本機領先 15、落後 6，兩邊分岔。`git merge-tree` 只報 `knowledge/_translation-status.json` 一處衝突，屬於 Stage 1 寫明可以照 THEIRS 解的那一種。但這個檔同時在工作樹裡是 dirty 的，dispatcher 正在寫它，要合併就得先動它，而 pipeline 寫明「dispatcher 正在寫的 dirty 檔不碰」。兩條規則在這個狀態下沒辦法同時照做，本班選 pipeline 給的退路：不合併，直接對本機 HEAD 重建。origin 那 6 個 commit 的內容差異只有中文〈金馬獎〉補上第 63 屆得獎段，索引少的就是這一篇的文字變動。

Stage 1 跑 `--langs all`，13 語共 15,453 向量，每語 0 fail，fail rate 0%。中文、en、ja、es、fr、vi、pt、ar、ru 各 1,189 篇，ko、id、hi、de 各 1,188 篇。比 11-30 多 37 個向量。每語 240〜284 秒，全程 57.5 分鐘，比 v1.5 寫的 43〜58 分鐘區間上緣只差半分鐘，耗時跟著語言數與篇數往上爬，下次超出區間時要改描述。

EMBEDDING-PIPELINE.md §Stage 2 儀器 exit 0，verify PASS：語言清單讀 `ENABLED_LANGUAGE_CODES`，13 語每篇都有 8 個鄰居，manifest `bge-m3:latest`／`rag-v1` 無漂移。

## 推送

Stage 3 先把 `NOW` 落成變數印出（2026-12-04 06:13），index 裡沒有別人的暫存，帶路徑 `-- src/data/related/` commit `a704d35711`，13 個 related 檔各一行增刪。

推之前想改用 `babel-push-every.py --once --min 1`，因為它是本機合併 origin 的指定路徑（共用 git 鎖、衍生狀態檔衝突照規則解、不加 `--no-verify`）。結果它在重建途中 05:35 已經自己把 49 篇譯文連同 origin 的 6 個 commit 合併推上去了，分岔在我建索引時已經消失。它只數譯文檔，我的索引 commit 不在它的計數裡，`--once` 什麼都沒做。這時本機領先 1、落後 0，照 pipeline 直接 `git push origin main`，pre-push 四道閘全綠，`688a7be173..a704d35711`，推後領先 0、落後 0。Co-author 照實填本班執行模型 Claude Opus 5.5。

## 收官 checklist

| 檢查項                       | 狀態                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                    |
| Timestamp 精確               | ✅（甦醒起點取號前無紀錄，標約；重建起訖取自 build log）              |
| Handoff 三態已審視           | ✅                                                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班不刷新，交 data-refresh-am                                     |
| 自我檢查工具 PASS            | ✅ Stage 2 exit 0                                                     |
| diary／evolve                | skipped：routine 預設（DIARY §Stage 0c），沒有內容上線，evolve 不適用 |

## Handoff 三態

繼承自 `2026-11-30-051516-twmd-embeddings-nightly.md`（12-01〜12-03 三晚無班，沒有中間交接）：

- ⏳ blocked（延續，收件席位 `/twmd-routine` 或 `twmd-self-evolve-weekly`）：routine-sync 提出的 embeddings 改殼生效時差三選項，掛 `OBSERVER-QUEUE #110（待決）`。
- [ ] pending（延續，收件席位 Full mode 或 `twmd-self-evolve-weekly`，動得了 `scripts/core/`）：LESSONS `rebuild-keeps-grinding-after-the-endpoint-dies`，今晚零失敗，沒有新證據。
- [ ] pending（延續，收件席位 `/twmd-routine` 或改 `semiont-worktree.sh` 的 session）：`fresh-worktree-lacks-gitignored-derived-inputs`，今晚沒走 worktree，vc 仍是 1。
- [ ] pending（延續，收件席位：哲宇，基礎建設決定）：LESSONS `keystone-fallback-shares-the-hosts-fate`，備援名單仍只有本機。三晚停擺的原因在排程層，跟這條講的節點備援是不同層，但結果一樣：整台機器不動，索引就凍住。

本 session 新交接：

- [ ] pending（收件席位：本 routine 下一班，動得了 `docs/pipelines/EMBEDDING-PIPELINE.md`）：Stage 1 沒寫「分岔且衝突檔正被 dispatcher 寫」這個組合該怎麼走。本班照「不碰 dirty 檔」退回本機 HEAD；同時 `babel-push-every.py` 早已負責在共用鎖底下合併 origin，pipeline 可以改寫成「不自己合併，對本機 HEAD 建，推前若仍落後就等看門狗或跑它」。vc=1，再遇到一次就改文件。

## Beat 5 — 反芻

今晚兩條規則各自都對，放在一起卻沒辦法同時照做：衝突只在允許自己解的那個檔，那個檔卻正被別人寫。照「不碰」那條退一步，結果反而最簡單。真正負責合併的看門狗在我建索引的那一小時裡自己把分岔收掉了，我只剩一個快轉推送。分岔不是這條 routine 要解的問題，它在這台機器上已經有一個跟產線同壽命的負責人；pipeline 裡那段「自己 merge」的說明，寫在看門狗誕生（09-26）之前。

🧬

---

_v1.0 | 2026-12-04 06:1X +0800_
_session twmd-embeddings-nightly — 隔三晚的重建，13 語 15,453 向量零失敗_
_誕生原因：05:00 排程窗自動觸發，EMBEDDING-PIPELINE.md Stage 0 可達_
_核心洞察：分岔時合併歸 push 看門狗，本 routine 對本機 HEAD 建完再推即可；Stage 1 的自行合併段落早於看門狗_
_LESSONS-INBOX：無新條（新觀察 vc=1，記在交接）_
