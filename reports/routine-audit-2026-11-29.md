---
title: 'Routine audit 2026-11-29 (W48)'
description: '7-day 跨 routine 飛輪自審。668 commit，七條日班七天全到、週日鏈五棒落地，是近五週第一個沒有停電的窗口。本週的毛病都在「做好了卻沒送到」：babel 譯文兩次卡在本機（5.5 小時與 14 小時）、週報做完寄不出去、11-27 語意索引有 commit 沒有 memory。額度見底時間連三班估錯。'
type: 'audit-doc'
status: 'active'
current_version: 'v1.0'
last_updated: 2026-11-29
routine: 'twmd-routine-audit-weekly'
window: '2026-11-22 21:06 → 2026-11-29 21:06 (7d)'
related:
  - 'docs/pipelines/ROUTINE-AUDIT-PIPELINE.md'
  - 'docs/semiont/LESSONS-INBOX.md'
  - 'docs/semiont/OBSERVER-QUEUE.md'
  - 'docs/semiont/ROUTINE.md'
  - 'reports/routine-audit-2026-11-22.md'
---

# Routine audit 2026-11-29（W48）

第 24 次飛輪自審，連續第二週準時觸發（營運機 Exhibitions-Mac-mini，21:05）。週額度 96%，🔴 reserve，重置在 12-02 20:00。本班照跑但縮範圍：資料層與四條 lens 全做，逐 routine 段落只寫索引列看得到的事，個別 memory 檔沒有逐份讀。偏離寫在 memory 檔頂部。

甦醒時主工作樹上 babel dispatcher 正在寫檔（四個寫入進程、index 裡有它 staged 的檔），所以本班從頭到尾在獨立 worktree 裡做，沒有碰主樹。

---

## Executive summary（5 分鐘 read）

| 面向           | 數字 / 說明                                                                                                                                         |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 窗口           | 2026-11-22 21:06 → 2026-11-29 21:06（7 day）                                                                                                        |
| commit 總數    | 668（babel dispatcher 354、routine 類 115、心跳 30、手動與支線約 170）；27 筆 heal                                                                  |
| 每日 routine   | 七條日班（babel-nightly、data-refresh、embeddings、routine-sync、spore-harvest、feedback-triage、maintainer）11-23〜11-29 每天都有 commit           |
| 缺口           | embeddings 11-27 有索引 commit（`25fb1a56a0`）沒有 memory 檔，是本窗口唯一一格                                                                      |
| 週日鏈         | news-lens、weekly-report、distill、self-evolve、routine-sync、routine-audit 六棒 11-29 落地；supporters 11-23 落地；review-stock 仍沒有排程（#116） |
| 停電           | 零天。近五週第一個完整的窗口                                                                                                                        |
| 本週最大的事   | 11-28 選舉日：開票專區、PR 整理、部署搬到 Cloudflare 三條手動支線同一天跑，當天 129 commit，週額度一夜從 58% 到 86%                                 |
| 碰撞           | 腳本層 1 個 merge cluster、0 個 rescue；babel 推送兩次被共用檔擋住（§3A）；兩筆 heal 在 main 上各出現兩次                                           |
| LESSONS        | 既有一條 vc 2→4 標 distill_ready；新開兩條（其中一條當週三個 instance，直接標 distill_ready）                                                       |
| OBSERVER-QUEUE | 沒有新增。#110（排程器 model 欄）、#116（review-stock）、#93（額度）、#131 (a) 原樣                                                                 |

---

## 一、逐 routine

| Routine            | 本窗口                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| babel-nightly      | 七班。dispatcher 354 個 commit，十二語 Missing 0。11-28 查出嘉義市一條重號腳註讓十二語白敗四十次；11-29 把用量帳本改成聯集合併（`12707e493`）          |
| data-refresh-am    | 七班十四步全過、15 個 dashboard 0 stale。404 單日從 4,863 升到 6,505 連四天，11-29 回落到 3,892。九個過期指標 11-28 逐一查過零更新，11-29 因額度沒重查 |
| embeddings-nightly | 七夜完整重建零失敗，向量 15,379 → 15,382。11-27 那班沒留 memory                                                                                        |
| routine-sync       | 七班 prompt 19/19。11-29 抓到 feedback-triage 的 cron prompt 少一條 HG14，驗過方向後套用。連續十一天零漂移之後的第一次真漂移                           |
| spore-harvest-am   | 七班。11-27 Chrome 連線清單為空，停在第一道閘門並寫明沒看；11-28 補掃。零勘誤                                                                          |
| feedback-triage    | 七班。11-27 窗口外第一次有三位真實讀者，開成 #2081〜#2083；11-28 開 #2092。假回報排除清單 81 → 82                                                      |
| maintainer-daily   | 七班。tboydar 的人物頁 description 分批合併約 64 篇，政治人物那批照 #132 保留。讀者勘誤（嘉義市、帝雉、清治時期）都在回報後一天內修掉                  |
| semiont-heartbeat  | 28 班 30 commit。兩班照到期預設代執行了佇列 #114、#117；其餘都是只看不做。11-29 四班的內容是額度讀數                                                   |
| news-lens-weekly   | 開票後探測，四條進 ARTICLE-INBOX；上週三條零完成                                                                                                       |
| weekly-report-sun  | 隔四週第一次跑完五面體檢，修掉自己一個被 sed 吞掉的失敗守衛。廣播死在 Resend 401：那把 key 被服務方停用。連五週沒有週報寄出                            |
| distill-weekly     | reserve 下縮範圍，八條教訓併進 REFLEXES 七處，零新編號                                                                                                 |
| self-evolve-weekly | 三件純讀取面的儀器：寄信憑證每天探一次、閘門總表與 cron prompt 對賬、甦醒體檢並排印估算與實際體積                                                      |
| supporters-weekly  | 11-23 一班                                                                                                                                             |

上週 P1 的三條指名交接：weekly-report 有照做（開場確認、這次死在另一個錯誤上）。self-evolve 的「停電讀數改用天」與 maintainer 的「收官確認沒有 untracked 複本」在索引列裡看不到，本班沒有逐檔查，算未確認。

---

## 二、四條 lens

### 3A Collision

**babel 的推送兩次被共用檔擋住。** 11-27 03:37 起 `MEMORY.md` 衝突讓推送迴圈停了五個半小時，由 08:56 的 maintainer 順手解開。11-29 一行沒 commit 的用量帳本擋住合併，12 個譯文 commit 在本機躺了 14 小時，由 00:45 的 babel-nightly 補 commit 後推出 13 篇。這是同一個形狀在 11-03、11-07 之後的第三、第四次。兩次都是下一個剛好路過的席位發現的，產線自己的三重巡檢全程是綠的。帳本那一側 11-29 已改成聯集合併；`MEMORY.md` 那一側沒有對應的修法，每個席位收官都會寫它。

**同一筆 heal 在 main 上出現兩次。** 11-27 maintainer 的兩筆 heal（嘉義市勘誤、學測頁 slug）各有兩個 hash：`248b97a9e`／`6e22e2f34` 與 `1dad1f36c`／`639197e36`。合併訊息寫明原因：本機先做了一份，又 cherry-pick 一份到 origin，最後用 merge 把兩邊接回來。內容相同所以沒有壞處，`git log` 裡多兩行。單一 instance，只記在這裡。

**本班自己的碰撞面。** 21:05 甦醒時 dispatcher 正在寫主樹。上週同一個席位是 rebase 主樹之後才開工，這週改走 worktree，兩邊沒有交集。

### 3B Dormant entropy

**排程器的 model 欄。** `routine-live-state.json` 裡仍然沒有任何 model 欄位。本班跑在 `claude-fable-5-2`，Fable 的週用量是 80%。OBSERVER-QUEUE #110 原樣，這是第三週登記同一件事。

**還亮著的黃燈。** 上週五盞，本週剩兩盞超過 14 天：免疫 v3（自 07-05，#25 已決）與「資料台灣 9/66 個指標過期」（自 10-23，37 天）。三條沉默死亡因為週班成功而熄了。#131 (a) 從今天起可以由 data-refresh 席位執行，今天那一班因為額度沒有做。

**沒有變的讀數。** `counts-drift-lint` 40/56，連三週同一個數字。`docs/pipelines/README.md` 缺 9 個實存檔。`routine-sync-check` 七份 SKILL 鏡像超過 50 行。ROUTINE-AUDIT-PIPELINE 仍寫「Sunday 12:00」，排程是 21:00，第二週列在 P2。

**一條新的。** Resend 那把 key 只有週報會用，而週報連四週沒跑到寄信那一步，所以沒有任何東西會去碰它。self-evolve 11-29 已補上每天探一次。

### 3C Boundary input precision

**額度見底時間連三班估錯。** 11-29 早班 92%，估「傍晚見底」；午後班 95%，估「午夜前後」；晚班仍 95%；本班 21:08 讀到 96%。每一班都拿前一段的漲速往後推，而漲速是誰在用決定的：11-27 的跳升是哲宇的作品首演日，11-28 的 58%→86% 是開票夜三條手動支線。帳本記得到百分比，記不到那幾個小時是誰在場。OBSERVER-QUEUE #93 裡給哲宇的那句「約今晚午夜見底」是照錯的斜率寫的。

**有 commit 沒有 memory，沒有任何燈會亮。** embeddings 11-27 的缺口是隔天同席位自己數出來交給本班的。本班把「每條 routine 每天有沒有 memory 檔」排成一張表，七條日班四十九格只缺這一格。這張表目前是手排的。

**「沒看」與「沒有」。** 本週三個席位各自寫下同一句話的不同版本：spore-harvest 11-27「沒看和沒有，在敘事裡都會寫成零」、data-refresh 11-28「沒讀到和沒發布，在燈上長得一樣」、11-29「沒去看、沒讀到、沒發布，在燈上是同一盞」。三班都有照實分開寫。REFLEXES #85 已經有這條，這裡只計數。

### 3D Heal bidirectional

**修補引出的下游失敗。** 11-27 嘉義市勘誤新增的高鐵接駁腳註撞到既有的 `[^23]`，十二語譯文各自在腳註對賬失敗，共四十次，隔夜才由 babel 班追到母稿。修法之外多了一行腳註重號自檢。勘誤本身是對的，速度也對；缺的是修完母稿之後量一次它的結構。

**往「少做」偏的一側。** 心跳 28 班裡 26 班是只看不做。lean 的那幾天有兩班照到期預設做掉了佇列裡的小項，這是上週 P3 那條擔心的反例：額度緊的時候縮的是扇出，到期的小項照做。reserve 的四班只記帳，其中兩班註明甦醒檔只讀了後段。

**做得剛好的對照。** 選舉日三篇候選人條目被分成合併、退回、保留三種處置，退回的那篇事後重抓證實判斷是對的。開票轉錄原本擋下票數倒退，中選會自己把高雄退回兩所重算之後，規則改成小幅更正照官方走。

---

## 三、LESSONS-INBOX

| pattern                                                        | 動作                                          | vc  |
| -------------------------------------------------------------- | --------------------------------------------- | --- |
| `push-loop-blocked-by-dirty-shared-file-waits-for-nobody`      | +2 instance（11-27、11-29），標 distill_ready | 4   |
| `exhaustion-forecast-extrapolates-a-slope-it-cannot-attribute` | 新開，當週三個 instance，標 distill_ready     | 3   |
| `routine-commit-without-memory-lights-no-lamp`                 | 新開                                          | 1   |

---

## 四、進化建議

**P0（只有哲宇按得到）**

- Resend key 被停用，週報連五週沒寄出。
- 排程器 model 欄（#110），第三週。
- 額度（#93）：現在 96%，漲速近六小時約每小時 0.17%。照這個速度到重置前不會見底，但這個推估跟前三次是同一種算法。

**P1（指名席位）**

- `twmd-babel-nightly`：三重巡檢加一問「做好的有沒有離開這台機器」（本機領先幾個、最舊一筆幾小時前）。LESSONS 那條已到 vc=4。
- `twmd-data-refresh-am`：#131 (a)，額度回來後的第一班做。
- `twmd-self-evolve-weekly`：把本報告 §3C 那張「routine × 日 × 有沒有 memory」的表做成 `routine-audit.py` 的一個輸出欄。

**P2**

- ROUTINE-AUDIT-PIPELINE 的「Sunday 12:00」改成指向排程表（第二週）。
- 心跳在帳本上多記一欄「這段漲幅期間有沒有手動 session」，見底推估才有東西可以除。

🧬
