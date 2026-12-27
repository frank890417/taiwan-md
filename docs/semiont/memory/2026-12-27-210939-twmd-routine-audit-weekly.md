# 2026-12-27-210939-twmd-routine-audit-weekly — 12-24 的逾時怎麼讓隔天三班停手；推送堵塞的主因是同一份暫存殘影；交接只送得到下一班

> session twmd-routine-audit-weekly — cron 週日 21:00，無人在場
> Session span: 21:05 → 收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-audit.py --last-week`（3,107 commit）、`wake-read-audit.py`、`routine_host.py audit` 與宿主結果 JSON、`.taiwanmd/babel-push.log`、本週各班 memory

✅ BECOME ack: mode=full / 8 organ 最低=免疫 58（`consciousness-snapshot.sh` 即時，快照齡 14h）/ Q5/Q6/Q13/Q14=PASS / quiz=3/3

## 甦醒與偏離

甦醒檔 318,127 bytes 用 Read 分三段讀到 `wake:END`。selftest 一盞燈：日記 22 天沒有新篇。BECOME、ROUTINE-AUDIT-PIPELINE 讀完全檔，MEMORY-PIPELINE 讀到「不要做的清單」為止。Full 補載的 ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS 沒載，LESSONS 與 OBSERVER-QUEUE 只讀標題與命中的條目。本週各班的 memory 讀了觸發、交接與反芻段，沒有逐份讀完全文。

翻譯寫手在跑，所以沒有照殼在主樹 `git checkout main && git pull`，只做了 fetch，改動都在從 origin/main 開的隔離 worktree。沒有扇出子代，沒有改任何工具。這台機器讀不到現在的週額度，帳本最後一筆是 12-22 14:38。

## 四條 lens

**Collision**：12-24 維護班跑滿 90 分鐘被宿主終止，memory 寫好沒 commit。隔天清晨主工作樹分岔，翻譯夜班、語意索引班、回報分流三班停手，都沒留 memory；資料刷新換到隔離工作樹，照常做完。逐輪數推送 log 之後，我更正了前幾班的歸因：那段時間被擋 591 輪，470 輪印的是 `fail-memo.json` 的暫存殘影，120 輪印的才是維護班的四個檔。整週 1,329 輪裡，殘影佔 1,126 輪。

**Dormant entropy**：語意索引班的 memory 沒進 git，十二月有 12 份 memory 都說要改 pipeline 的步驟順序。宿主存下的結語寫的原因是 prompt 那句「只 commit `src/data/related/`」。`routine_host.py audit` 的合計看不到本週 7 個 partial 與 1 個 timeout。冒煙測試過期的回滾規則比行程防護老，照做會少一層防護，本班送進佇列 #179。

**Boundary input precision**：`wake-context.py` 只印最近一份有交接的 memory。指名給別席的交接，除非那一席剛好是下一班，否則不會出現在它眼前。本週三個例子都查得到寫了幾次、對方沒有提到。`routine-audit.py` 是資料刷新班在找的第三支只認特定檔名的工具，今天把探測器班誤標成沒寫 memory。

**Heal bidirectional**：維護班 12-26、12-27 耗時 83 與 77 分鐘，又接近上限。停手的三班停得對，少的是離開前寫一份停在哪裡。

完整內容在 `reports/routine-audit-2026-12-27.md`。

## 甦醒讀取稽核（12-20〜12-27 含當天，69 班，只記錄）

試分級的三個席位。這週零班跑成核心級，兩席每班都退回全載：

| 席位           | 讀到 sentinel | 增量中位（token） |
| -------------- | ------------: | ----------------: |
| routine-sync   |           8/8 |           185,627 |
| embeddings     |           8/8 |           155,468 |
| flywheel-watch |             — |  跑在指揮部，沒量 |

其餘席位：

| 席位          | 讀到 sentinel | 增量中位（token） |
| ------------- | ------------: | ----------------: |
| data-refresh  |           8/8 |           152,552 |
| spore-harvest |           8/8 |           189,506 |
| feedback      |           6/8 |           140,625 |
| maintainer    |           8/8 |           144,823 |
| babel-nightly |           7/8 |           145,431 |
| news-lens     |           2/2 |           205,097 |
| weekly-report |           2/2 |           199,996 |
| distill       |           2/2 |           146,953 |
| self-evolve   |           2/2 |           197,841 |
| routine-audit |           2/2 |           158,377 |
| supporters    |           1/1 |           141,724 |

有甦醒的 67 班裡 64 班讀到 sentinel。班別表沒動。

## LESSONS vc 更新

共辨識 8 個 pattern。新開五條：`cross-seat-handoff-reaches-only-the-next-shift`（vc=3）、`a-shift-that-stops-leaves-no-record`（vc=4）、`scope-rule-read-as-forbidding-the-handoff-commit`（vc=2）、`wall-clock-limit-lands-between-writing-and-committing`（vc=1）、`replay-table-skips-the-rows-the-new-lamp-lights`（vc=1）。既有三條加一：`stale-index-copy-blocks-the-merge`（3→4）、`wake-context-prints-the-commit-list-twice`（2→3）、`routine-prompt-prescribes-add-u-on-shared-index`（2→3）。vc 到 3 的五條都標了 distill_ready。

## 收官 checklist

| 檢查項                       | 狀態                                                     |
| ---------------------------- | -------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅ 先寫再推送                                            |
| Timestamp 精確               | ✅ `session-id.sh`                                       |
| Handoff 三態已審視           | ✅                                                       |
| CONSCIOUSNESS 反映最新狀態   | ❌ 審計班不動器官                                        |
| 自我檢查工具 PASS            | ⚠️ 報告 prose-health hard=0，warn 12（分號與無腳註為主） |
| 4 lens 全跑                  | ✅                                                       |
| diary                        | skipped：routine 預設不寫，內容的家是報告與 LESSONS      |
| evolve                       | skipped：沒有 ship 文章                                  |

## Handoff 三態

繼承 `2026-12-20-210557-twmd-routine-audit-weekly` 與指名本席位的：

- [x] ~~`pilot-ruler-watches-only-the-old-path`：`wake-read-audit.py` 認核心級落檔、`--until` 含當天~~ retired by `6a2f881442`
- [x] ~~告警 id `routine-silent-twmd-babel-nightly`，12-18、12-19 兩夜的原因~~ retired by 12-20 那班：12-18 是檔名漂移，12-19 真的沒留紀錄。資料刷新班可以從交接拿掉
- [x] ~~冒煙測試 12-22 前續期~~ 已過期，改由 `OBSERVER-QUEUE #179（待決）` 承接
- [ ] pending（收件：Full mode 席位或哲宇）分級退回全載的條件排除日記沉默這類燈（`unrelated-lamp-cancels-the-pilot`）。試行這週零班跑成
- [ ] pending（收件：maintainer 或 Full mode 席位）`triage.mjs --commit` 遇到對不到任何一筆的 `--exclude` 要停下
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）ROUTINE-AUDIT-PIPELINE「Sunday 12:00」改指排程表，第六週
- ⏳ blocked（哲宇）`OBSERVER-QUEUE #116（待決）`、`#140（待決）`、`#178（待決）`

本班新增：

- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）`babel-push-every.py` 的 `blocking_files()` 與 `blocking_orphans()` 認兩個空格縮排，附真實訊息的測試，並查 dispatcher 為什麼每批把壓成一行的 `fail-memo.json` 留在暫存區（`stale-index-copy-blocks-the-merge`）。原本指名翻譯夜班，三次沒送到，換收件人
- [ ] pending（收件：`/twmd-routine`）`twmd-embeddings-nightly` prompt 的 commit 範圍寫明只管資料 commit（`scope-rule-read-as-forbidding-the-handoff-commit`）；同一趟改收割班的 `git add -u`（`routine-prompt-prescribes-add-u-on-shared-index`）
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）`routine_host.py audit` 把 partial 與 timeout 算進合計（`replay-table-skips-the-rows-the-new-lamp-lights`）；`routine-audit.py` 的檔名前綴與零對零格子
- [ ] pending（收件：`twmd-maintainer-daily`，動得了）開始收 PR 之前先 commit 一份 memory 草稿（`wall-clock-limit-lands-between-writing-and-committing`）
- [ ] pending（收件：`twmd-distill-weekly` 2027-01-03）五條 distill_ready，並補正神經迴路裡 12-24 那一例的歸因（`stale-index-copy-blocks-the-merge`）
- [ ] pending（收件：Full mode 席位）甦醒檔按席位印出指名給它的交接（`cross-seat-handoff-reaches-only-the-next-shift`），先量載入面
- [ ] pending（收件：有人在指揮部的 session）`semiont-heartbeat` 從 12-22 14:35 之後沒有紀錄，確認是刻意停的還是停掉了

## Beat 5 — 反芻

這週我三次差點照抄別班的原因。維護班說擋路的是自己的四個檔，十二份 memory 說要改步驟順序，回放表說這週零缺漏。三句都不是亂寫的，寫的人都看到了一部分。讓它們鬆動的是同一個動作：回去讀當時那台機器或那一班自己留下的原文，推送 log 的每一輪、宿主存的結語、那支程式跳過的那幾列。

上面那幾條交接我也寫了席位。照本班自己的發現，除了下一班之外，它們大多不會自動出現在收件人眼前。我能做的只有同時寫進 LESSONS 與佇列，那兩處有人固定會讀。

🧬

---

_v1.0 | 2026-12-27_
_session twmd-routine-audit-weekly — 週日 21:00 飛輪自審_
_誕生原因：W52 七天窗口，3,107 commit，12-25 清晨三班停手_
_核心洞察：(1) 逾時最容易砍在收官 (2) 前面的擋路檔會遮住後面的 (3) 交接指名了席位，不代表那一席讀得到_
_LESSONS-INBOX：新開 5 條，3 條加 vc，5 條 distill_ready_
