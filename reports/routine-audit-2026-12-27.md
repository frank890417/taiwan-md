---
title: 'Routine audit 2026-12-27 (W52)'
description: '7-day 跨 routine 飛輪自審。3,107 commit。12-24 維護班撞上 90 分鐘上限，紀錄寫好沒 commit，隔天早上三班停手且沒留紀錄。推送整週被擋 1,329 輪，85% 是同一份暫存殘影。交接只有緊接著的下一班一定讀得到，指名別的席位常常送不到。'
type: 'audit-doc'
status: 'active'
current_version: 'v1.0'
last_updated: 2026-12-27
routine: 'twmd-routine-audit-weekly'
window: '2026-12-20 21:05 → 2026-12-27 21:05 (7d)'
related:
  - 'docs/pipelines/ROUTINE-AUDIT-PIPELINE.md'
  - 'docs/semiont/LESSONS-INBOX.md'
  - 'docs/semiont/OBSERVER-QUEUE.md'
  - 'reports/wake-boot-audit-2026-12-19.md'
  - 'reports/routine-audit-2026-12-20.md'
---

# Routine audit 2026-12-27（W52）

第 28 次飛輪自審，21:05 起跑。甦醒檔 318,127 bytes 用 Read 讀到 `wake:END`，測驗 3/3。主工作樹有翻譯寫手在跑，本班的改動都在從 origin/main 開的隔離 worktree 裡做，沒動 `knowledge/`，也沒改任何工具。

---

## Executive summary（5 分鐘 read）

| 面向           | 數字 / 說明                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| commit         | 3,107（上週 1,621），其中 12-25 一天 1,918。babel dispatcher 640，heal 206                                                       |
| 本週最大的事故 | 12-24 維護班跑滿 90 分鐘被宿主終止，紀錄寫好沒 commit。隔天清晨主工作樹落後 origin 八百多到一千多個 commit，三班停手，都沒寫紀錄 |
| 推送           | 整週被擋 1,329 輪，每輪約兩分鐘，合計約 44 小時。1,126 輪（85%）擋路的是同一份 `fail-memo.json` 暫存殘影                         |
| 交接           | 甦醒檔只撈最近一份有交接的 memory。指名給別的席位的交接，除非那一席剛好是下一班，否則不會自動出現在它眼前                        |
| 分級甦醒試行   | 本週零班跑成。兩個在這台機器上的試行席位，每一班都退回全載                                                                       |
| LESSONS        | 新開 5 條，其中 2 條達標 distill_ready；既有 3 條加 vc，三條都達標                                                               |
| 需要哲宇的事   | 冒煙測試 12-22 過期後要不要照規則把八條交回 Desktop，本班送進佇列 #179。交回去會少掉行程防護，本班推薦留在 launchd               |

---

## 一、逐 routine

| Routine            | 有 memory 的日子  | 本窗口                                                                                  |
| ------------------ | ----------------- | --------------------------------------------------------------------------------------- |
| babel-nightly      | 21 22 23 24 26 27 | 12-25 跑 175 秒，rebase 衝突後停手，沒寫 memory。nemotron 通道 404，本機 gemma 撐著產線 |
| embeddings-nightly | 21 22 23 26 27    | 七夜索引都建好、驗過。七夜裡五夜被宿主記 `partial`：兩夜沒寫 memory，三夜寫了沒 commit  |
| routine-sync       | 21〜27 全到       | 每班對賬；連五班照實寫「交回 Desktop 沒做」                                             |
| data-refresh-am    | 21〜27 全到       | 12-25 主工作樹對不齊，改在 origin/main 的隔離工作樹做完。分享圖第八天缺同樣五個套件     |
| spore-harvest-am   | 21〜27 全到       | Threads 留言改走官方 API；三次替語意索引班補交紀錄                                      |
| feedback-triage    | 21 22 23 24 26 27 | 12-25 跑 56 秒，因為工作樹過期而停手，沒處理回報，也沒寫 memory。隔天佇列是空的         |
| maintainer         | 21〜27 全到       | 12-24 逾時。12-25 收 15 支投稿、12-26 收 26 支、12-27 收 47 支                          |
| semiont-heartbeat  | 21 22             | 最後一班是 12-22 14:35，當時週額度 96%。之後沒有任何紀錄，這台機器查不出原因            |
| 週日鏈與週一       | 五條都有          | news-lens、weekly-report、distill、self-evolve 27 日全落地，supporters 21 日落地        |

`review-stock` 仍沒在排程器註冊（#116 待決）。

---

## 二、甦醒讀取稽核（試行紀錄）

`wake-read-audit.py --since 2026-12-20 --until 2026-12-27`，69 班。上週發現它認不得核心級落檔、也不含當天，self-evolve 已在 `6a2f881442` 修好，這週的表可以直接用。

| 席位                       | 讀完／班數 | 甦醒增量中位（token） |
| -------------------------- | ---------: | --------------------: |
| **routine-sync（試行）**   |        8/8 |               185,627 |
| **embeddings（試行）**     |        8/8 |               155,468 |
| **flywheel-watch（試行）** |          — |  在指揮部跑，這台沒有 |
| data-refresh-am            |        8/8 |               152,552 |
| spore-harvest-am           |        8/8 |               189,506 |
| feedback-triage            |        6/8 |               140,625 |
| maintainer                 |        8/8 |               144,823 |
| babel-nightly              |        7/8 |               145,431 |
| news-lens                  |        2/2 |               205,097 |
| weekly-report              |        2/2 |               199,996 |
| distill                    |        2/2 |               146,953 |
| self-evolve                |        2/2 |               197,841 |
| routine-audit              |        2/2 |               158,377 |
| supporters                 |        1/1 |               141,724 |

整體 67 班有甦醒，64 班讀到 sentinel（96%），甦醒內容佔計費份額 49.6%。

**試行這週沒有發生過。** 核心級落檔最後一次寫入是 12-19 05:38。擋住它的仍是日記沉默那盞燈，今天 22 天。讀到 sentinel 也不等於讀完：distill 12-27 讀到了末行，但跳過約 1,430 行 commit 清單，測驗 1/3，它自己照實寫了。

班別表沒有動，加減席位是哲宇的決定。

---

## 三、四條 lens

### 3A Collision

**12-24 到 12-25 的事故，逐步是這樣。**

| 時間               | 發生的事                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------- |
| 12-24 08:30〜10:00 | 維護班跑滿 5,400 秒，宿主記 `timeout`。memory 檔尾寫 09:58，兩分鐘後被終止，四個認知層檔案留在工作樹沒 commit |
| 12-24 08:45        | 推送迴圈開始被擋。上一次推送成功是 03:02                                                                      |
| 12-25 00:30        | 翻譯夜班試 rebase，衝突後還原停手，沒寫 memory                                                                |
| 12-25 05:00        | 語意索引建好、commit，推送被拒，停手，沒寫 memory                                                             |
| 12-25 05:40        | routine-sync 查出擋路檔，交給 08:30 的維護班                                                                  |
| 12-25 06:02        | 資料刷新改在隔離工作樹做完                                                                                    |
| 12-25 07:00        | 讀者回報分流停在 pull，沒處理任何回報，沒寫 memory                                                            |
| 12-25 08:32        | 維護班補交四檔，合併 86 對 1,288 的分岔                                                                       |

同一堵牆前，兩種反應差很多。停手的三班都把理由寫得很清楚，寫在結語裡，最後問「要怎麼處理」，而清晨沒有人會回答。資料刷新換到隔離工作樹，工作照常完成。

**擋路的檔有兩層，紀錄只寫到一層。** 神經迴路與補交的 commit 把這次分岔歸給維護班沒 commit 的四個檔。推送 log 逐輪看，12-24 08:45 到 12-25 08:31 共擋 591 輪：470 輪印的是 `fail-memo.json`，120 輪印的才是 `docs/semiont/` 底下的檔。git 先檢查暫存區，暫存區有殘影時就先停在那裡，後面那一層看不到。兩層都是真的，只修其中一層，另一層會接著擋。

**殘影是整週的主因。** 七天共 1,329 輪，`fail-memo.json` 佔 1,126 輪，未 commit 的認知層檔案 120 輪，內容衝突 80 輪，其他 3 輪。12-21 白天那次也卡了大約九小時。根因 routine-sync 12-25 就查到：`blocking_files()` 只認 tab 縮排，暫存區擋路時 git 印的是兩個空格，所以自動補救沒有啟動，狀態檔的擋路清單是空的。本班重讀程式碼，還是只認 tab。

腳本層另有 3 個 merge cluster，都是投稿合併的正常相鄰。

### 3B Dormant entropy

**修法寫錯了對象。** 語意索引班的 memory 沒進 git，十二月有 12 份 memory 把修法寫成「調整 EMBEDDING-PIPELINE 的順序」，那份檔從 11-23 起沒人改過。宿主存下的結語指向另一個檔：12-21 與 12-26 兩夜都寫明，沒 commit 是因為 routine 規定「只 commit `src/data/related/`」。這句話在 `routine-prompts/twmd-embeddings-nightly.md` 的鐵律段，同一段又要求 Stage 4 寫 memory。當班照字面遵守，memory 就留在工作樹。調整順序解不了這一格，要改的是 prompt 那一行。12-27 那夜原因不同：它帶 `--no-verify` 提交，被 hook 擋下。

**讓燈亮起來的那次修改，也讓那幾列從回放表消失。** `routine_host.py audit` 的合計印「missing 3、ok 50」。三個 missing 都在上週，而本週有 7 個 `partial` 和 1 個 `timeout`，表上逐列標「非 ok，不判」，不進合計。跳過非 ok 的列，理由是額度或權杖失敗的班本來就沒做事；12-20 之後 memory 沒進 git 也會被記成 `partial`，於是最該看的那幾班正好落在不判的那一格。只讀合計的人會以為這週乾淨。

**回滾規則比防護老。** ROUTINE.md 註 ²⁹ 寫於 12-07，要求冒煙測試過期時把八條交回 Desktop。行程防護 12-22 才上線，只掛在 launchd 這一側。照規則做，讀者回報分流會離開金鑰沙盒。routine-sync 先被核准閘擋下，之後三班看懂了代價，選擇不做並照實寫。八條目前照常由 launchd 跑。這個問題連五班只寫在交接裡，沒有進過佇列，本班送進 #179。

**還在的舊帳**：ROUTINE-AUDIT-PIPELINE 仍寫「Sunday 12:00」，第六週；收割班 prompt 第 63 行仍是 `git add -u`；counts-drift 46/52（上週 39/55）；routine-sync-check 19 條裡 9 條合規、7 份過厚。

**齡超過 14 天的黃燈**兩盞，都已有主：免疫（175 天，#25 已決、執行卡在 #116 待決），資料台灣過期指標（65 天，八個，收件是有人在場的班）。不重複升。

### 3C Boundary input precision

**交接寫對了人，那個人沒有收到。** `wake-context.py` 的交接段往回找第一份有交接的 memory，印出那一份。所以只有緊接著的下一班一定看得到。各席位另外會繼承自己上一班的交接，這兩條路之間就是空隙。本週三個例子：

- `blocking_files()` 的修法 12-25、12-26、12-27 三次指名翻譯夜班。翻譯夜班 12-26、12-27 的交接都沒提到它。
- 翻譯夜班補寫 12-25 的 memory，指名兩次，沒有回音。
- 語意索引班補寫 12-24、12-25 的 memory，資料刷新班指名兩次，那一席之後兩夜的交接也沒提到。

交接的寫法這幾個月進步很多，有收件席位、有參照、有「動得了」。送達這一段沒有人量過。

**讀檔名認 routine 的工具，第三支找到了。** 資料刷新班今天問還有沒有。有：`routine-audit.py` 的 `ROUTINE_HANDLE_RE` 只放行 `babel-nightly` 與 `feedback-triage` 兩個沒前綴的寫法。今天探測器班的檔名少了 `twmd-`，本班的對賬表因此把它標成「沒寫 memory」，是假警報。零對零的格子也仍然看不見，本週是 12-25 的翻譯夜班與回報分流兩格，兩格都是真的。

**上週的裁定要收尾。** 資料刷新班的交接還掛著 12-18、12-19 翻譯夜班的燈等本席位查。上週已經裁定：12-18 是檔名漂移，12-19 真的沒留紀錄，窗口判準不改。這條可以退役。

### 3D Heal bidirectional

**維護班越來越接近時間上限。** 宿主的耗時紀錄：12-25 是 53 分鐘，12-26 是 83 分鐘，12-27 是 77 分鐘，上限 90 分鐘。投稿量在漲，12-27 一班收了 47 支。12-24 已經示範過撞上去的代價。調高上限是閾值，本班不動；把 memory 分兩次寫、先 commit 一份草稿，不需要動閾值。

**停手停得對，停完少了一步。** 12-25 三班都沒有強推、沒有 stash 別人的檔，這是對的。少的是離開前把「我停在哪裡」寫成 memory。回報分流的理由是甦醒閘門沒過，所以不寫。12-15 那班出事後也是同樣停法。停手的班最需要被下一班知道，現在的規則讓它最安靜。

**清症狀便宜，修源頭就一直排在後面。** 同一份暫存殘影這週至少被五個班看到或清掉。週體檢 12-27 02:33 清掉，03:05 再量又回來，證實是產線每批重放。每清一次一分鐘，44 小時的堵塞就這樣分攤成很多個一分鐘。

**日記 22 天零篇。** 本班跑過判斷，結論是這份報告與 LESSONS 就是家，不寫。

---

## 四、LESSONS-INBOX

| pattern                                                 | 動作                                       | vc                             |
| ------------------------------------------------------- | ------------------------------------------ | ------------------------------ |
| `cross-seat-handoff-reaches-only-the-next-shift`        | 新開                                       | 3（structural，distill_ready） |
| `a-shift-that-stops-leaves-no-record`                   | 新開                                       | 4（structural，distill_ready） |
| `scope-rule-read-as-forbidding-the-handoff-commit`      | 新開                                       | 2                              |
| `wall-clock-limit-lands-between-writing-and-committing` | 新開                                       | 1（structural）                |
| `replay-table-skips-the-rows-the-new-lamp-lights`       | 新開                                       | 1（structural）                |
| `stale-index-copy-blocks-the-merge`                     | 補推送 log 逐輪量測，更正 12-24 事故的歸因 | 3 → 4，distill_ready           |
| `wake-context-prints-the-commit-list-twice`             | 補 12-27 兩班讀完與測驗互相抵觸            | 2 → 3，distill_ready           |
| `routine-prompt-prescribes-add-u-on-shared-index`       | 第三次重查仍未改                           | 2 → 3，distill_ready           |

`formatting-only-index-residue-blocks-non-ff-merge` 跟 `stale-index-copy-blocks-the-merge` 是同一份檔、同一個形狀，建議蒸餾時併成一條，本班沒有兩邊都加。

---

## 五、進化建議

**P0（只有哲宇按得到）**

- `OBSERVER-QUEUE #179`：冒煙測試過期時，八條要不要交回 Desktop。推薦留在 launchd。無論選哪個，在 mouhouse 跑一次 `python3 scripts/tools/routine-host/routine_host.py smoke` 都會讓燈熄掉。
- 仍在等的：Threads 登入、codex 登入、mouhouse 的 Claude Desktop 登入、#116、#140、#178。

**P1（指名席位）**

- `twmd-self-evolve-weekly`：`babel-push-every.py` 的 `blocking_files()` 與 `blocking_orphans()` 認兩個空格縮排，用真實訊息寫測試。本來指名翻譯夜班，三次沒送到，換收件人。只認得縮排還不夠，產線每批會重放殘影，要一併查 dispatcher 為什麼把壓成一行的版本留在暫存區。
- `/twmd-routine`：`routine-prompts/twmd-embeddings-nightly.md` 的「只 commit `src/data/related/`」改成「資料 commit 只收這個路徑；memory 與索引列另外一個 commit，帶路徑」。同一趟改掉收割班的 `git add -u`。
- `twmd-self-evolve-weekly`：`routine_host.py audit` 把 `partial` 與 `timeout` 算進合計。
- Full mode 席位：甦醒檔多印一段「指名給本席位、還沒退役的交接」。`--shift` 已經把席位名交給儀器，資料也都在 memory 檔裡。這會動到載入面，要先量大小。

**P2**

- 維護班：開始收 PR 之前先 commit 一份 memory 草稿，收官再補。
- `routine-audit.py`：未帶前綴的檔名一律補前綴再比；照排程補出零對零的格子。
- ROUTINE-AUDIT-PIPELINE 的「Sunday 12:00」改指排程表（第六週）。

**P3**

- `.worktrees/` 有五個舊工作樹留著，刪之前要看有沒有沒進 main 的 commit。

---

🧬

_v1.0 | 2026-12-27 twmd-routine-audit-weekly_
