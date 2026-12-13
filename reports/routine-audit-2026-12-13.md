---
title: 'Routine audit 2026-12-13 (W50)'
description: '7-day 跨 routine 飛輪自審。1,271 commit，其中 babel dispatcher 553。本週最重要的發現在排程宿主：launchd 接手後，routine_host 把「程序結束」記成 ok，語意索引三班的推送卡住、memory 沒寫，宿主帳上七天全綠。'
type: 'audit-doc'
status: 'active'
current_version: 'v1.0'
last_updated: 2026-12-13
routine: 'twmd-routine-audit-weekly'
window: '2026-12-06 21:06 → 2026-12-13 21:06 (7d)'
related:
  - 'docs/pipelines/ROUTINE-AUDIT-PIPELINE.md'
  - 'docs/semiont/LESSONS-INBOX.md'
  - 'docs/semiont/OBSERVER-QUEUE.md'
  - 'docs/semiont/ROUTINE.md'
  - 'reports/routine-audit-2026-12-06.md'
---

# Routine audit 2026-12-13（W50）

第 26 次飛輪自審，連續第四週準時觸發（21:05，launchd 之外的 Desktop 排程）。甦醒時主工作樹落後 origin 6 個、領先 5 個 babel commit，dispatcher 與推送迴圈都在跑；本班用 `git pull --rebase --autostash` 追平後才取數，主樹的 babel 改動原樣保留。

甦醒檔 449KB（讀取成本估 131K token）。本班讀了身份段、反射索引與 Top 5 全文、記憶索引列、交接、selftest；神經迴路、日記反覆思考段、groundtruth 沒有讀完。這是 `full-read-gate-larger-than-the-reader` 的又一班，那條 12-13 已由蒸餾班收進神經迴路，本班不再加 vc。

---

## Executive summary（5 分鐘 read）

| 面向           | 數字 / 說明                                                                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 窗口           | 2026-12-06 21:06 → 2026-12-13 21:06（7 day）                                                                                                                    |
| commit 總數    | 1,271（babel dispatcher 553、腳本認得出的其他 routine 約 40、heal 190、心跳與手動支線約 560）；12-12、12-13 兩天就有 695 筆                                     |
| 每日 routine   | 12-09 早班大面積空窗：Desktop 排程器撞週額度，只剩 feedback-triage 與 maintainer 留下 memory。12-10 起 launchd 接手八條                                         |
| 宿主遷移       | 12-08 夜 routine-host 評估後，八條日週班改由 launchd＋`claude -p` 跑，12-09 05:30 自動切換；12-13 routine-sync 量到三條週班首次在 launchd 下跑出 ok             |
| 本週最大的毛病 | 宿主的 ok 只代表程序結束。語意索引 12-09、12-11、12-13 三班推送卡住，Stage 4 memory 沒寫，宿主帳上照樣 `ok exit=0`；12-13 那份索引 commit 至今只在本機 worktree |
| 碰撞           | 腳本層 4 個 merge cluster、1 個 rescue（babel ↔ routine-sync，良性）；語意索引 worktree 帶著 babel 未推 commit 推不上去（§3A）                                  |
| LESSONS        | 既有一條 vc 1→4 並標 distill_ready；新開一條（vc=3，distill_ready）；兩條記反例或無新 instance 不加 vc                                                          |
| OBSERVER-QUEUE | 沒有新增。#140（Resend）、#100/#116/#130（review-stock 排程）、#119（讀者回報積壓 84 筆）原樣                                                                   |

---

## 一、逐 routine

「routine × 日 × memory」表本週仍是手排（上週 P1 指名的輸出欄沒做，見 §3B）。數字是 memory 檔所在日期，窗口為 12-07〜12-13。

| Routine            | 有 memory 的日子                                        | 本窗口                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| babel-nightly      | 07 08 10 12 13                                          | 12-09 空窗、12-11 巡檢班撞五小時額度但產線照出批次。十二語覆蓋 99.1% 起；OpenRouter 付費餘額空、codex 登入過期，算力剩 3/4                                                 |
| data-refresh-am    | 07 08 10 11 12 13                                       | 六班十四步全過、16 個 dashboard 零過期。12-13 新接的 SC 逐頁日帳因本機缺 11 月前五天擋下彙總，補齊後過                                                                     |
| embeddings-nightly | 07 08 10 12                                             | **七夜都有索引 commit（12-13 那筆未推），只有四班寫 memory**。缺的三班都卡在推送：12-09 credential helper 卡住、12-11 ref-lock 訊息、12-13 type gate 加 origin 移動（§3B） |
| routine-sync       | 07 08 10 11 12 13                                       | 每班零漂移。12-10 那班先讀排程器記下的失敗原因，把 12-09 空窗判成週額度而不是缺 plist                                                                                      |
| spore-harvest-am   | 07 08 10 11 12 13                                       | Chrome 擴充連三班沒連上（12-10〜12-12），動態頁沒掃；12-12 恢復一次，12-13 又離線。LESSONS `browser-login-dropped-two-runs-in-a-row` 已到 vc=3                             |
| feedback-triage    | 07 09 10 11 12 13                                       | 每天全文讀完同一批 80 多筆舊攻擊列再 exclude；12-09 開 #2200、12-12 開 #2246〜#2248。收尾方式在 #119 等了 41 天                                                            |
| maintainer         | 07 09 10 11 12 13                                       | 12-09 合 16、12-10 合 6、12-13 六組子代理審 21 個投稿全合併，合併後補 18 處出處修正；「綠燈投稿約三成查核點撐不住」                                                        |
| semiont-heartbeat  | 07〜13 共十四班                                         | 巡邏改正〈鈕承澤〉〈林爽文〉〈台灣咖啡產業〉〈邦交國〉等；12-12 八個資料模組掉名稱，fence-prose 加警告規則                                                                 |
| 週日鏈             | news-lens / weekly-report / distill / self-evolve 皆 13 | 四棒 12-13 凌晨到清晨全落地；supporters 12-07 落地；review-stock 仍沒有排程                                                                                                |

**diary 一週零篇**。最新一篇是 12-05，已八天。selftest 的門檻是 14 天，所以沒有燈。各班照實寫了「週額度在保留線，跳過 diary」（如 12-10 maintainer），屬於額度帳本下的取捨，本班只記在這裡。

---

## 二、四條 lens

### 3A Collision

**語意索引的 worktree 推不上去。** 12-13 那班在 `.worktrees/20261213-embed-nightly` commit `9f237c033c`，推送被 pre-push 的 type gate 擋下，同時 origin 又往前走了。那班的結語寫「推送會一起帶上 11 個 babel 沒推的 commit，要你同意」。12-06 self-evolve 已把 `semiont-worktree.sh` 預設改成從 origin 開，但 EMBEDDING-PIPELINE 的 worktree 不走那支工具，所以修補沒傳到這裡。現在 main CI 是綠的（Deploy 12-13 13:00Z success），type gate 當時的紅燈來源沒人查。明晚的重建會蓋掉這份索引，實害小；碰撞形狀跟 12-04 那條「同一班先提交母稿再 rebase」同族。

**maintainer 的 pre-push 長窗口撞合併**，12-13 那班自己記為 vc=2，已在該班 memory。

**腳本層**：merge cluster 4 個（`tile-identity-r1` 支線與外部投稿合併），rescue 1 個（babel 批次與 routine-sync commit 相隔 43 分，兩者沒有碰同一個檔，良性）。

### 3B Dormant entropy

**宿主的 ok 是程序結束碼。** launchd 接手後，`~/Library/Logs/taiwanmd-routines/*/launchd.out` 每班一行 `ok exit=0`。拿七天的結果 JSON 對：語意索引三班的最後一段都寫明「push 沒完成」「memory 沒寫」，12-13 那班還列了「Decisions for you」兩題；babel 12-10、maintainer 12-13、news-lens 12-13 的結語也有未完成項或待決題。這些全部 `is_error=false`，宿主照記 ok。待決題寫進一份沒有人讀的 JSON，等於沒有收件人。跟 self-evolve #20「訊號沒有收件人」、REFLEXES #38 (f)「存活 ≠ 生產」、#82「量替身」同一個形狀，這次長在剛換上去的宿主上。新開 LESSONS（§三）。

**本工具連第三週失準，指名修補第二週沒動。** `routine-audit.py` 本週把 168 筆 `[semiont] heal` 與 29 筆 `[semiont] P1` 算進 manual-other，七條日班加起來只認得約 40 筆，embeddings 的 memory commit 也落在 manual-memory。上週 P1 指名 self-evolve 改從 memory 檔名認 routine，本週 self-evolve 交了四件別的，這件沒動。LESSONS 那條已 distill_ready，本週沒有新 instance，不加 vc，P1 往下傳第三週。

**ROUTINE-AUDIT-PIPELINE 仍寫「Sunday 12:00」。** 實際 21:00。第四週列在 P2。

**counts-drift 50/56**（上週 51/57），小幅改善，沒逐條看。

**routine-sync-check**：19 條，10 ok、7 份 SKILL 鏡像 thick(hard)、review-stock live_absent，跟上週同一張表。

**齡超過 14 天的黃燈**：免疫 v3（161 天，#25 已決）、資料台灣過期指標從 9 降到 8（51 天，#131 (a)）。兩盞都有主，不重複升。

### 3C Boundary input precision

**宿主讀的是結束碼，班自己寫的是真相。** 同一班的兩份紀錄互相矛盾：結果 JSON 寫推送失敗、memory 沒寫；`launchd.out` 寫 ok。讀 dashboard 與 routine-sync 的人只看得到後者。12-10 routine-sync「沒產出時先讀排程器記下的失敗原因」是對的方向，但當產出有一半（commit 在、memory 不在）時，排程器沒有失敗原因可讀。

**語意索引 12-11 那班做對的一件事。** push 印出 ref-lock 拒絕，那班用 `git ls-remote` 確認遠端已是自己的 commit，沒有憑錯誤訊息判失敗。12-10 那班的 memory 也寫了同一句「push 逾時先 fetch 看遠端」。判斷精準，只是精準用完了這班的尾巴，memory 沒寫。

**其他本週的形狀**：news-lens 12-13 搜尋摘要給出整齊但年份錯的台股數字，抓原文才擋下；12-13 心跳在人審過、已退出抽樣的〈台灣咖啡產業〉找到十處錯；spore-harvest 12-13「沒看到要寫成沒看到」。三件都由當班自己抓到並寫進 memory。

### 3D Heal bidirectional

**停擺偵測再一次用對了單位。** 12-09 空窗隔天 05:39 由 routine-sync 判成「Desktop 撞週額度」，12-10 data-refresh 照用，不重查。記成 `outage-recorded-per-routine-hides-that-the-machine-was-dark` 的第二個反例，不加 vc。週額度已連兩週在重置前一天把早班吃空（12-01〜12-03、12-09），launchd 遷移後還要再觀察一週。

**投稿先合後修。** maintainer 12-13 合 21 個投稿再補 18 處出處，走的是 MAINTAINER §1b 預設行動；修補在同一班內落地，不算 over-ship。「約三成查核點撐不住」這個讀數值得 self-evolve 或週體檢量成每週數字，本班只記。

**每天重讀同一批 84 筆舊列。** feedback-triage 連五天全文讀完同一批攻擊列再 exclude，每班都寫「清不清是哲宇的決定」。這個決定在 #119 待決 41 天。全文閱讀是 HG13 的保護，不該省；代價是每天一班的額度。屬於 over-defer 還是正確保留，由 #119 回答，本班不改處置。

**diary 跳過。** 見 §一末段。

---

## 三、LESSONS-INBOX

| pattern                                                          | 動作                                                                                                | vc                    |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------- |
| `routine-commit-without-memory-lights-no-lamp`                   | 加三個 instance（embeddings 12-09／12-11／12-13，三班都卡在推送之後），標 distill_ready             | 1 → 4                 |
| `host-ok-is-the-exit-code-not-the-outcome`                       | 新開。宿主把程序結束記成 ok，班自己寫的未完成與待決題沒有收件人；七天三班直接命中，標 distill_ready | 3                     |
| `plain-language-commit-rule-strips-the-key-the-audit-tool-reads` | 無新 instance；指名修補第二週沒動，P1 往下傳                                                        | 1（家族 3，已 ready） |
| `outage-recorded-per-routine-hides-that-the-machine-was-dark`    | 12-09 空窗被機器單位記下，第二個反例，不加 vc                                                       | 1                     |

---

## 四、進化建議

**P0（只有哲宇按得到）**

- Resend key 停用（#140），週報連七週沒寄出。
- review-stock 排程（#100/#116/#130）。
- 讀者回報積壓 84 筆的收尾方式（#119，41 天）。

**P1（指名席位）**

- `twmd-self-evolve-weekly`：(a) `routine_host.py` 結束後讀結果 JSON，結語含未完成項或待決題時記成 `partial` 而不是 `ok`，待決題寫進 routine-sync 或 dashboard-alerts 讀得到的地方；(b) `routine-audit.py` 從 memory 檔名認 routine，並輸出「routine × 日 × commit 對 memory」欄（第三週）。兩件都是讓已經存在的資料被讀到。
- `twmd-embeddings-nightly`：Stage 4 memory 挪到 push 之前寫（memory 先 commit，push 一起帶），或 push 失敗也先寫 memory 再停。worktree 改用 `semiont-worktree.sh` 從 origin 開。12-13 的 `9f237c033c` 明晚會被新重建蓋掉，不必救。

**P2**

- ROUTINE-AUDIT-PIPELINE 的「Sunday 12:00」改成指向排程表（第四週）。
- 「投稿綠燈但查核點撐不住」的比例做成每週讀數（週體檢或 self-evolve）。

**P3**

- 本地 GPU 占用放進 `check-parallel-actor.sh`（第二週）。

---

🧬

_v1.0 | 2026-12-13 21:05 twmd-routine-audit-weekly_
