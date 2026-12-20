---
title: 'Routine audit 2026-12-20 (W51)'
description: '7-day 跨 routine 飛輪自審。1,621 commit，其中 babel dispatcher 953。分級甦醒試行只真正跑了一天：一盞無關的日記燈會把它關掉，而量它成效的工具認不得它的落檔。12-15 回報分流一次開出 83 則公開 issue，六週的防線是當班的記性。'
type: 'audit-doc'
status: 'active'
current_version: 'v1.0'
last_updated: 2026-12-20
routine: 'twmd-routine-audit-weekly'
window: '2026-12-13 21:06 → 2026-12-20 21:06 (7d)'
related:
  - 'docs/pipelines/ROUTINE-AUDIT-PIPELINE.md'
  - 'docs/semiont/LESSONS-INBOX.md'
  - 'docs/semiont/OBSERVER-QUEUE.md'
  - 'reports/wake-boot-audit-2026-12-19.md'
  - 'reports/security-threat-model-2026-12-15.md'
  - 'reports/routine-audit-2026-12-13.md'
---

# Routine audit 2026-12-20（W51）

第 27 次飛輪自審，21:05 準時起跑。甦醒檔 354,958 bytes 用 Read 讀到 `wake:END`，測驗 3/3。主工作樹有翻譯寫手在跑，本班全程在從 origin/main 開的隔離 worktree 工作，沒動 `knowledge/`。

---

## Executive summary（5 分鐘 read）

| 面向             | 數字 / 說明                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------- |
| commit           | 1,621（babel dispatcher 953、heal 86），12,786 檔次                                                                   |
| 排程班           | 有 commit 沒 memory 的 1 格（語意索引 12-17）。commit 與 memory 都是零、表上看不到的還有 3 格（§3C）                  |
| 本週最重要的發現 | 分級甦醒試行上線兩天，只有 12-19 一天真的省到。12-20 起會被日記沉默那盞燈關掉，量成效的工具又把省到的那天記成「沒讀」 |
| 本週最大的事故   | 12-15 回報分流的排除清單失效，83 則假回報開成公開 issue，82 則已關閉。同日補了扣住機制                                |
| 有期限的事       | mouhouse 冒煙測試 **12-22 11:29** 到期。沒續的話，八條 routine 會在 12-23 清晨交回 Desktop                            |
| LESSONS          | 新開 2 條；既有 5 條加 vc，其中 2 條達標 distill_ready；1 條裁定不加                                                  |
| 額度             | 週額度 80%，距重置 70.8 小時。照全部斜率約 24 小時後見底，只照 routine 的速度約 37 小時，兩個都早於重置               |

---

## 一、逐 routine

| Routine            | 有 memory 的日子  | 本窗口                                                                                     |
| ------------------ | ----------------- | ------------------------------------------------------------------------------------------ |
| babel-nightly      | 14 15 17 18 20    | 12-16 撞五小時額度沒起來；12-19 起來了但沒寫 memory、沒 commit。12-20 修四篇母稿的重號腳註 |
| embeddings-nightly | 14 15 16 18 19 20 | 七夜索引都上 origin。12-17 沒寫 memory。12-20 先寫 memory 再推送，pipeline 檔還沒改        |
| routine-sync       | 14〜20 全到       | 每班對賬；12-19 把三份 prompt 更新到機器                                                   |
| data-refresh-am    | 14〜20 全到       | 12-17 追出 41 篇卡在工作樹的譯文；12-20 分享圖那步失敗，本機缺五個套件，線上不受影響       |
| spore-harvest-am   | 14〜20 全到       | Chrome 擴充連五班沒連上，動態頁從 12-15 起沒人看過                                         |
| feedback-triage    | 14 16 17 18 19 20 | 12-15 出事後停手，沒寫 memory。12-16 起佇列是空的                                          |
| maintainer         | 14〜20 全到       | 12-19 合 14 份、12-20 合 3 份；hansai-art 34 篇送 OBSERVER-QUEUE #167（待決）              |
| semiont-heartbeat  | 14 15 18 19 20    | 12-15 15:14 週額度 99% 後，下一班是 12-18 00:46（原訂 12-17 20:30）。中間沒有紀錄          |
| 週日鏈與週一       | 五條都有          | news-lens、weekly-report、distill、self-evolve 20 日全落地，supporters 14 日落地           |

上週 P1 指名 self-evolve 的兩件都落地了：本表第一次由 `routine-audit.py` 直接給出來（`976851c1e0`），宿主層的 memory 對賬也上線（`4adb78c6ec`）。

---

## 二、甦醒讀取稽核（試行紀錄）

`wake-read-audit.py`，12-13 到 12-20 含當天，66 班。prompt 寫的 `--until <今天>` 不含當天，只會給 54 班，所以這裡多推一天。「讀完」指讀到 sentinel。右欄是讓工具認得核心級落檔之後重跑的讀數。

| 席位                       | 讀完／班數（工具原樣） | 認得核心級後 | 甦醒增量中位（token，重跑） |
| -------------------------- | ---------------------: | -----------: | --------------------------: |
| **routine-sync（試行）**   |                    5/8 |          6/8 |                     128,806 |
| **embeddings（試行）**     |                    7/8 |          8/8 |                     166,996 |
| **flywheel-watch（試行）** |                      — |            — |    在指揮部跑，這台沒有紀錄 |
| data-refresh-am            |                    7/8 |          7/8 |                     151,950 |
| spore-harvest-am           |                    8/8 |          8/8 |                     159,318 |
| feedback-triage            |                    6/8 |          6/8 |                     150,816 |
| maintainer                 |                    8/8 |          8/8 |                     152,513 |
| babel-nightly              |                    2/7 |          2/7 |                      22,182 |
| news-lens                  |                    2/2 |          2/2 |                      88,728 |
| weekly-report              |                    2/2 |          2/2 |                     147,952 |
| distill                    |                    2/2 |          2/2 |                     148,112 |
| self-evolve                |                    1/2 |          1/2 |                     143,298 |
| routine-audit              |                    1/2 |          1/2 |                     112,770 |
| supporters                 |                    0/1 |          0/1 |                      71,577 |

測驗上線前後：12-13〜12-18 讀完 35/47，12-19〜12-20 讀完 18/19（重跑讀數）。唯一沒讀完的是 12-19 翻譯夜班，它自己也寫明沒讀完。讀完率上升跟測驗同時發生，週額度也在 12-16 重置，兩個原因分不開。

班別表沒有動，加減席位是哲宇的決定。

---

## 三、四條 lens

### 3A Collision

**共用暫存區又夾帶了一次。** 12-19 孢子收割班的 `7137aad6e6` 帶走了語意索引班的 memory 檔，存活對賬因此把索引班的佐證指到收割班。讀數那側由 `d78edbc874` 修好，來源那側沒動：收割班的 prompt 收官段仍寫 `git add -u`，從 09-27 記到今天。

**推送卡住四個半小時，這次有人看到。** 12-19 04:48 之後推送迴圈合併不了 origin，擋路的是 `fail-memo.json` 等三個未提交的檔，09:20 由維護班修到 0 0。同一個檔在 12-18 也擋過。本班查推送狀態檔，現在是 ok。

腳本層另有 8 個 merge cluster 與 1 個 rescue，都是投稿合併與打撈譯文的正常相鄰，沒有新碰撞。

### 3B Dormant entropy

**分級甦醒開不起來。** 核心級 12-19 上線，當天兩席的甦醒增量是 28,132 與 27,601 token，全載班中位約 15 萬，省下五倍多。12-20 兩席都退回全載。當班把原因記成 `reflexes-top5` 超過上限，那一段 08:39 已經瘦回來。本班晚上重跑同一個指令，分級仍被取消，唯一剩下的燈是「日記距今 15 天」。`wake-context.py` 的條件是體檢有任何警訊就改全載，而日記這盞燈同時寫著不要為了熄燈補寫。所以在有人真的寫日記之前，試行每天都不會發生。

**開了也量不到。** `wake-read-audit.py` 只認 `wake-context.latest.md`，核心級落檔叫 `wake-context.core.md`，於是 12-19 那兩班被記成覆蓋率 0、沒讀到 sentinel。`wake-context.py` 的註解寫明，要不要擴大席位就看這支工具跑一週的讀完率。照原樣讀，試行會看起來像失敗。兩件各開一條 LESSONS。

**`git gc` 那行警告不需要等空檔。** 九月以來 124 份 memory 提過它，多數寫成「等沒有寫手時跑 prune」。本班唯讀量測：21,704 個 loose object，修改時間超過 14 天的是零個。照預設兩週保留期清理，今天沒有東西可清。建議從交接退役。

**還在的舊帳**：ROUTINE-AUDIT-PIPELINE 仍寫「Sunday 12:00」，第五週；counts-drift 39/55（上週 50/56）；routine-sync-check 19 條，9 條合規、7 份過厚、review-stock 沒註冊。

**齡超過 14 天的黃燈**兩盞，都已有主：免疫（168 天，#25 已決、執行卡在 #116 待決），資料台灣過期指標（58 天，八個，12-20 查到配偶人數已有新一期）。不重複升。

### 3C Boundary input precision

**「誤報」那個標籤貼錯了。** routine-sync 與 data-refresh 把翻譯夜班的沉默死亡黃燈交給本班裁定。結果 JSON 顯示：12-18 那夜有 memory，沒對上是檔名少了 `twmd-`，已修；12-19 那夜真的沒留紀錄，三重巡檢只做一半，零 commit。心跳班判它誤報，依據是「產線活著」，而產線是常駐的 dispatcher，燈問的是夜班 session。12-19 那盞燈是對的。窗口判準不改。

**零對零的格子看不見。** `commit_vs_memory` 表只列有 commit 或有 memory 的格子，兩者都沒有就整列消失：babel 12-16、babel 12-19、feedback-triage 12-15。三格裡兩格是真的出事。後兩格宿主對賬有抓到，12-16 在宿主帳上是 limit；由 Desktop 跑的席位沒有這層宿主對賬，只剩存活檢查與狀態板。

**查核對了中文，譯文還停在舊事實。** 12-20 維護班合併兩份譯文時逐條比對查核 diff 才補齊，`verify-translation` 兩份都 19/19 全綠。當班自己抓到並寫進 memory。

### 3D Heal bidirectional

**等決定等到失守。** 84 筆假回報從十一月起每天由當班手動排除，怎麼收尾在 #119 待決。12-14 還擋得住。12-15 那班把排除清單放進沒加引號的 zsh 變數，參數不成形，`--commit` 照跑，一分鐘內開出 83 則公開 issue。那班停手並如實寫下經過，沒有執行注入內容；12-16 在營運機查過，金鑰檔沒被讀。同日 `9663a5dc10` 補了同帳號整批扣住。每天的保留都有理由，累積起來是把一道安全控制放在無人值守的記性上。還沒補的是 `--exclude` 對不到任何一筆時，`--commit` 仍然照跑。

**輕量心跳的節制合理。** 週額度偏緊，12-19、12-20 每拍只查一篇、未驗項照寫，沒有為了產量放寬。

**日記 15 天零篇。** 蒸餾班的觀察是對的：沒被判斷跟判斷後不寫，帳上長得一樣。本班跑過機械閘與四個家路由，結論是這份報告與 LESSONS 就是家，不寫。

---

## 四、LESSONS-INBOX

| pattern                                                                   | 動作                                       | vc              |
| ------------------------------------------------------------------------- | ------------------------------------------ | --------------- |
| `pilot-ruler-watches-only-the-old-path`                                   | 新開                                       | 1（structural） |
| `unrelated-lamp-cancels-the-pilot`                                        | 新開                                       | 1（structural） |
| `suppressed-warning-recurs-because-its-fix-needs-a-window-no-routine-has` | 補唯讀量測，前提部分推翻，標 distill_ready | 1 → 3           |
| `the-close-that-resolves-a-report-reopens-its-twin`                       | 補 12-15 排除清單失效，標 distill_ready    | 2 → 3           |
| `pathless-commit-sweeps-the-shared-index`                                 | 補 12-19 收割班夾帶                        | 1 → 2           |
| `routine-prompt-prescribes-add-u-on-shared-index`                         | 重查仍未改                                 | 1 → 2           |
| `formatting-only-index-residue-blocks-non-ff-merge`                       | 補 12-20 翻譯夜班                          | 1 → 2           |
| `trace-window-shorter-than-the-run-it-watches`                            | 裁定窗口不改，12-19 那盞燈是對的           | 1（不加）       |

---

## 五、進化建議

**P0（只有哲宇按得到）**

- **12-22 11:29 前**在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`，續 14 天。下一次本席位是 12-27，來不及再提醒。
- review-stock 排程（#116 待決）、週報寄信密鑰（#140 待決，連四週沒寄出）、Chrome 擴充或 Threads 登入（連五班）。

**P1（指名席位）**

- `twmd-self-evolve-weekly`：`wake-read-audit.py` 認 core／lean 落檔，補核心級正控制測試，`--until` 改成含當天。純讀取面，改完才有資格談擴不擴大。
- Full mode 席位或哲宇：分級退回全載的條件，改成只看會讓甦醒內容失真的燈。這動到載入條件，本班不動。
- `/twmd-routine`：收割班 prompt 的 `git add -u` 改成指名路徑。
- maintainer 或 Full mode 席位：`triage.mjs --commit` 遇到對不到任何一筆的 `--exclude` 就停下。

**P2**

- `routine-audit.py` 的對賬表照排程補出零對零的格子。
- ROUTINE-AUDIT-PIPELINE 的「Sunday 12:00」改指排程表（第五週，收件 self-evolve）。

**P3**

- `.worktrees/` 有三個舊工作樹留著，`20260926-babel-delegation` 有 4 個、`20261213-embed-nightly` 有 2 個沒進 main 的 commit，刪之前要看內容。

---

🧬

_v1.0 | 2026-12-20 twmd-routine-audit-weekly_
