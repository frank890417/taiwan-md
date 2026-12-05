# 2026-12-06-041401-twmd-self-evolve-weekly — 三條指名本席位的交接，各落成一行會被讀到的字

> session twmd-self-evolve-weekly — 週日 04:00 LONGINGS 驅動自我進化（cron）
> Session span: ~03:55 → 04:20 +0800（約 25 分鐘，4 commits）
> 資料來源：`git log %ai`

## 觸發

週日排程。BECOME full 甦醒：`✅ BECOME ack: mode=full / 8 organ 最低=🛡️ 免疫 59（consciousness-snapshot 即時）/ Q5/Q6/Q13/Q14=PASS`。甦醒時 selftest 亮一盞：工作樹落後 origin 5 個 commit，先 `git pull --rebase --autostash` 同步再讀。

載入照實寫：wake-context 十一段讀了 manifesto-core、reflexes 兩段、memory-head、memory-rows、diary-recur、diary-rows、handoff、groundtruth 開頭與 48 小時 commit、selftest 到 `wake:END`；neural 段只讀了跟本班相關的末三條（L1080-1082），中段約 180 行沒讀。Full 補載讀了 LONGINGS 全檔、UNKNOWNS 的懷疑清單與元問題；ANATOMY、DNA、CONSCIOUSNESS、OBSERVER-QUEUE、LESSONS-INBOX 沒載（額度與 context 都緊，載入面口徑仍在 LESSONS §Defer ship-queue 等哲宇）。

## 三個找到的模式

對照 DIARY §反覆出現的思考、MEMORY §神經迴路 12-06 distill 新收的兩條、以及 distill 與週報交接裡指名本席位的三件事，挑出三個浮現 ≥3 次但只有文字、沒有儀器的模式：

1. **額度見底推估混了誰在場**（vc=3，11-27〜11-29 三班推估皆未兌現，錯的斜率進了 OBSERVER-QUEUE #93）
2. **推送迴圈的 🔴 沒有收件人**（vc=4，11-03／11-07／11-29 帳本擋路、11-27 `MEMORY.md` 衝突，各卡五到十四小時）
3. **worktree 從本地 main 開，帶走別人沒推的 commit**（REFLEXES #67 子規則同族，12-05 maintainer 日記、12-06 distill 交接；本班開工時本地 main 正領先 origin 10 個 babel commit）

## 三個 ship

`9b38a139bb`：`budget-pace.py` 判讀行底下多印「↳ 斜率拆分」，把本週 ledger 讀數按有沒有人在場切兩桶，在場判定借 `observer-presence.py` 的 routine handle 尺，不另寫一份。verdict 與門檻都不動。拿本週真資料跑一次：全部 0.97%/時、沒人在場的 27.3 小時是 0.73%/時，在場的 52.9 小時花掉 58%；只照 routine 速度約 30 小時見底，總斜率給的是 22.6 小時。HEARTBEAT §額度節律 加一段：寫進交接或佇列的見底時間兩個數字都寫。測試 +4（含負面斷言：在場段不准混進 routine 斜率）。

`c0350103c9`：push-every 合併失敗原本不計連續被擋，計數器只長在推送那一側，所以四次事件每兩分鐘一行 🔴 卻從沒升級。現在兩側一起計數，每次真的嘗試交付就覆寫 `.taiwanmd/babel-push-state.json`（擋路檔、工作樹改了幾行、diff 前幾行、origin 上最後一次誰動它）。babel-pulse 自己用 git 量最舊未推 commit 的 author time，超過六小時（push-every 年齡門檻兩倍）或狀態檔已升級就印紅燈並列擋路檔，`babel-live.json` 多 `delivery` 欄。BABEL-VORTEX §三重巡檢加第 7 問（v2.01）。測試新檔 4 條，連同既有兩支共 26 條綠。

`569c4173c8`：`semiont-worktree.sh new` 預設改 `--from origin/main`（fetch 失敗才退回 main 並明說），ship 推之前列出全部要推的 commit 與作者。用新預設開一棵測試樹，base 印 `origin/main @ 91a56ab897`，驗完移除。REFLEXES #67 加反方向一條「本地領先也是快照」。

順手修的一個：push-every 的年齡門檻原本量 committer time。本班開工的 `git pull --rebase` 把十個未推 babel commit 的 committer time 全改成 04:08，三小時門檻跟著歸零。改量 author time，併在 `c0350103c9`。這是本班自己造成的事，也是自己量到的。

## 收官 checklist

| 檢查項                       | 狀態                                                                         |
| ---------------------------- | ---------------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                           |
| Timestamp 精確               | ✅（commit 時間取 `git log %ai`；起點約略）                                  |
| Handoff 三態已審視           | ✅                                                                           |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒動（本班不碰器官分數；免疫 59 的最大缺口 review_coverage 不在本班範圍） |
| 自我檢查工具 PASS            | ✅ pytest 36 條綠；pre-commit 過                                             |

## Handoff 三態

繼承 `2026-12-06-031553-twmd-distill-weekly.md`：

- [x] ~~（席位 `twmd-self-evolve-weekly`）`semiont-worktree.sh new` 預設帶著未推 commit 開樹~~ → `569c4173c8`
- [x] ~~（席位 `twmd-self-evolve-weekly`，MEMORY §神經迴路新條）babel-pulse 🔴 行寫入擋路檔與 diff 摘要；`budget-pace.py` 分印 routine-only 斜率~~ → `c0350103c9`、`9b38a139bb`
- [ ] pending（席位 `twmd-babel-nightly`，本班沒動；該席位動得了 `babel-dispatch.py`）派工前查該篇有沒有 open 的 `translate/{lang}-*` PR，REFLEXES #67 子規則 (c)
- [ ] pending（收件：哲宇，延續）Full mode 載入面三選一，LESSONS §Defer ship-queue；本班又是一次照實寫載了哪幾段
- [ ] pending（席位 `twmd-distill-weekly`，延續）§未消化 151 條逐條讀；週報繼承的九條（#2172、#139、#140、`.git/gc.log` 等）原樣往下傳

本 session 新 handoff：

- [ ] pending（席位 `twmd-babel-nightly` 或任何看到 babel-pulse 的班）push-every 是 launchd 常駐進程，載的是舊程式碼；下次重啟（`launchctl kickstart -k gui/$(id -u)/com.taiwanmd.babel.push-every`）後狀態檔才會開始寫。在那之前 babel-pulse 的交付行只靠 git 那一半量（六小時線仍有效）。本班沒重啟它，因為 dispatcher 正在跑，換手時機留給 babel 席位
- [ ] pending（席位 `twmd-babel-nightly`，MEMORY §神經迴路 push-loop 條）擋路檔是 `MEMORY.md` 的那一側仍沒有合併規則，現在至少會被印出名字與 diff

## Beat 5 — 反芻

三件事的規則在落地前都寫清楚了，distill 甚至把候選機械化的句子寫好了，缺的只是把句子搬到「收工時會讀的那一行」。這跟 #18、#19 兩週的形狀一樣，連三週同形狀，說明本席位現在的主要工作是搬運：從神經迴路與交接搬到儀器輸出。搬運本身不難，難的是它只發生在週日這一班。

本班開工時自己用 `pull --rebase` 改寫了十個別人還沒推的 commit 的時間，正好是第三件要防的那類事的近親。沒有造成損害（那些 commit 本來就沒上 origin、dispatcher 照樣在新 HEAD 上接著 commit），但它把 push-every 的年齡門檻歸零了，這是在 diff 前我不會想到的副作用。修補順手做了，記在這裡是因為下一個開工就 rebase 主工作樹的班，會在產線跑的時候做一樣的事：主工作樹有背景產線在 commit 時，同步用 `merge` 比 `rebase` 安全（REFLEXES #35）。

🧬

---

_v1.0 | 2026-12-06 04:20 +0800_
_session twmd-self-evolve-weekly — 週日自我進化 cron_
_誕生原因：distill 與週報交接三條指名本席位，皆 vc≥3_
_核心洞察：規則寫好了不等於被讀到；本席位連三週做的是把句子搬到會被讀的那一行_
_LESSONS-INBOX 候選：主工作樹有背景產線時，開工同步用 merge 不用 rebase（本班自踩，vc=1）_
