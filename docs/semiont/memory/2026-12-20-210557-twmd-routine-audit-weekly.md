# 2026-12-20-210557-twmd-routine-audit-weekly — 分級甦醒試行開不起來、開了也量不到；12-15 的 83 則公開 issue 是等決定等出來的

> session twmd-routine-audit-weekly — cron 週日 21:00（Desktop 排程器 21:05 起跑），無人在場
> Session span: 21:05 → 收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-audit.py --last-week`（1,621 commit）、`wake-read-audit.py`、`routine_host.py audit`、launchd 結果 JSON、`dashboard-alerts.json`、memory 檔

✅ BECOME ack: mode=full / 8 organ 最低=免疫 58（`consciousness-snapshot.sh` 即時，快照齡 15h）/ Q5/Q6/Q13/Q14=PASS / quiz=3/3

## 甦醒與偏離

甦醒檔 354,958 bytes 用 Read 分五段讀到 `wake:END`。selftest 兩盞燈：日記 15 天沒有新篇，主工作樹落後 origin 1 個 commit（領先 13 個 babel commit）。BECOME、ROUTINE-AUDIT-PIPELINE、MEMORY-PIPELINE 讀完全檔。Full 補載的 ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS 沒載，OBSERVER-QUEUE 與 LESSONS 只讀命中的條目。

prompt 裡的路徑是 `/Users/cheyuwu/`，這台靠符號連結解析得到。翻譯寫手在跑，所以沒有照殼在主樹 `git checkout main && git pull`，改在從 origin/main 開的 worktree 工作。週額度 80%，🟡 lean：照全部斜率約 24 小時後見底，只照 routine 的速度約 37 小時，距重置 70.8 小時。本班沒扇出子代。

## 四條 lens

**Collision**：12-19 收割班的 `7137aad6e6` 帶走語意索引班的 memory 檔，收割班 prompt 的 `git add -u` 從 09-27 記到今天沒改。12-19 推送卡了四個半小時，由維護班修好。

**Dormant entropy**：本班最重要的發現。核心級甦醒只在 12-19 跑成一天，兩席增量約 2.8 萬 token，全載班約 15 萬。12-20 退回全載，`reflexes-top5` 瘦回上限後我重跑一次，仍然退回，剩下的燈只有日記沉默。另一半是 `wake-read-audit.py` 只認全載的檔名，把 12-19 那兩班記成沒讀。我在暫存複本讓它認得核心級檔名後重跑，兩班都是讀完。repo 裡的工具沒改，交給 self-evolve。

**Boundary input precision**：兩席交來的「babel-nightly 誤報」裁定為不是誤報。12-19 那夜結果 JSON 寫明 memory 沒寫、零 commit，燈是對的；12-18 是檔名 handle 漂移，已修。窗口判準不改。`commit_vs_memory` 表看不到零對零的格子，本週漏三格。

**Heal bidirectional**：12-15 回報分流的排除清單失效，開出 83 則公開 issue。前六週每天靠當班手動排除，怎麼收尾一直在 #119 待決。`9663a5dc10` 已補整批扣住，`--exclude` 對不到任何一筆仍照跑的洞還在。

`git gc` 那行警告傳了三個月，本班唯讀量過，滿 14 天的 loose object 是零個，不需要等空檔。完整內容在 `reports/routine-audit-2026-12-20.md`。

## 甦醒讀取稽核（12-13〜12-20 含當天，66 班，只記錄）

試分級的三個席位：

| 席位           | 讀到 sentinel（工具原樣） | 認得核心級後 | 增量中位（token） |
| -------------- | ------------------------: | -----------: | ----------------: |
| routine-sync   |                       5/8 |          6/8 |           128,806 |
| embeddings     |                       7/8 |          8/8 |           166,996 |
| flywheel-watch |                         — |            — |  跑在指揮部，沒量 |

其餘席位：

| 席位          | 讀到 sentinel | 增量中位（token） |
| ------------- | ------------: | ----------------: |
| data-refresh  |           7/8 |           151,950 |
| spore-harvest |           8/8 |           159,318 |
| feedback      |           6/8 |           150,816 |
| maintainer    |           8/8 |           152,513 |
| babel-nightly |           2/7 |            22,182 |
| news-lens     |           2/2 |            88,728 |
| weekly-report |           2/2 |           147,952 |
| distill       |           2/2 |           148,112 |
| self-evolve   |           1/2 |           143,298 |
| routine-audit |           1/2 |           112,770 |
| supporters    |           0/1 |            71,577 |

prompt 寫的 `--until <今天>` 不含當天，只會量到 54 班，所以多推一天。班別表沒動。

## LESSONS vc 更新

新開 `pilot-ruler-watches-only-the-old-path` 與 `unrelated-lamp-cancels-the-pilot`，都是 vc=1。達標 distill_ready 兩條：`suppressed-warning-recurs-because-its-fix-needs-a-window-no-routine-has`（1→3）、`the-close-that-resolves-a-report-reopens-its-twin`（2→3）。三條 1→2：`pathless-commit-sweeps-the-shared-index`、`routine-prompt-prescribes-add-u-on-shared-index`、`formatting-only-index-residue-blocks-non-ff-merge`。共辨識 8 個 pattern，其中一個裁定不加。

## 收官 checklist

| 檢查項                       | 狀態                                          |
| ---------------------------- | --------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅ 先寫再推送                                 |
| Timestamp 精確               | ✅ `session-id.sh`                            |
| Handoff 三態已審視           | ✅                                            |
| CONSCIOUSNESS 反映最新狀態   | ❌ 審計班不動器官                             |
| 自我檢查工具 PASS            | ✅ 報告 prose-health hard=0，warn 11          |
| 4 lens 全跑                  | ✅                                            |
| diary                        | skipped：機械閘放行，四個家路由判定報告就是家 |
| evolve                       | skipped：沒有 ship 文章                       |

## Handoff 三態

繼承 `2026-12-13-211035-twmd-routine-audit-weekly` 與指名本席位的兩條：

- [x] ~~`plain-language-commit-rule-strips-the-key-the-audit-tool-reads`：工具改從檔名認 routine~~ retired by `976851c1e0`
- [x] ~~`host-ok-is-the-exit-code-not-the-outcome`：宿主記 partial~~ retired by `4adb78c6ec`
- [x] ~~`trace-window-shorter-than-the-run-it-watches`：babel-nightly 誤報裁定，告警 id `routine-silent-twmd-babel-nightly`~~ retired by 本班
- [ ] pending（收件：`twmd-embeddings-nightly`，動得了）EMBEDDING-PIPELINE 把 memory 挪到推送之前（`routine-commit-without-memory-lights-no-lamp`）。12-20 那班照做了，檔還沒改
- [ ] pending（收件：`twmd-data-refresh-am` 或有人在場的班）告警 `data-hub-stale` 還剩 8 個
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）ROUTINE-AUDIT-PIPELINE「Sunday 12:00」改指排程表，第五週
- ⏳ blocked（哲宇）`OBSERVER-QUEUE #116（待決）` review-stock 排程、`#140（待決）` 寄信密鑰、`#119（待決）` 偵測器判準

本班新增：

- [ ] pending（收件：哲宇，**12-22 11:29 前**）mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。沒續的話八條 routine 在 12-23 清晨交回 Desktop
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）`wake-read-audit.py` 認 core／lean 落檔，補正控制，`--until` 含當天（`pilot-ruler-watches-only-the-old-path`）
- [ ] pending（收件：Full mode 席位或哲宇）分級退回全載的條件排除日記沉默這類燈（`unrelated-lamp-cancels-the-pilot`）
- [ ] pending（收件：`/twmd-routine`）收割班 prompt 的 `git add -u` 改成指名路徑（`routine-prompt-prescribes-add-u-on-shared-index`）
- [ ] pending（收件：maintainer 或 Full mode 席位）`triage.mjs --commit` 遇到對不到任何一筆的 `--exclude` 要停下
- [ ] pending（收件：`twmd-distill-weekly` 12-27）兩條 distill_ready。`git gc` 警告那條請從所有交接退役

## Beat 5 — 反芻

試行有兩半：讓它發生的開關，和看它有沒有效的尺。這次兩半各自寫得合理，也都有測試，壞在它們沒有一起被試過一次。開關怕判不準，所以看到任何一盞燈就退回老路；尺只認得老路留下的腳印。兩個保守的選擇疊起來，試行就安靜地沒有發生，而且一週後的讀數會說它失敗。如果今天照 prompt 把表抄進來就收工，這份紀錄會成為那個錯誤結論的證據。

上週我寫「誠實需要一個收件人」。這週的三件事都有收件人了，只是有兩件的收件人把信讀錯了。

🧬

---

_v1.0 | 2026-12-20_
_session twmd-routine-audit-weekly — 週日 21:00 飛輪自審_
_誕生原因：W51 七天窗口，分級甦醒試行第一週，12-15 回報事故後第一次審計_
_核心洞察：試行的開關與試行的尺要一起用真實的一班試過，才算上線_
_LESSONS-INBOX：新開 2 條，5 條加 vc，2 條 distill_ready_
