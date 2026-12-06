---
title: 'Routine audit 2026-12-06 (W49)'
description: '7-day 跨 routine 飛輪自審。1,011 commit，其中 babel dispatcher 460。12-01〜12-03 日班整段停擺（額度見底加營運機登入過期），12-05 已補看門狗。本週最值得記的新毛病在本工具自己：commit 寫人話之後，標題裡不再有 routine 名，routine-audit.py 只認得出不到一成的 routine 工作。'
type: 'audit-doc'
status: 'active'
current_version: 'v1.0'
last_updated: 2026-12-06
routine: 'twmd-routine-audit-weekly'
window: '2026-11-29 21:08 → 2026-12-06 21:08 (7d)'
related:
  - 'docs/pipelines/ROUTINE-AUDIT-PIPELINE.md'
  - 'docs/semiont/LESSONS-INBOX.md'
  - 'docs/semiont/OBSERVER-QUEUE.md'
  - 'docs/semiont/ROUTINE.md'
  - 'reports/routine-audit-2026-11-29.md'
---

# Routine audit 2026-12-06（W49）

第 25 次飛輪自審，連續第三週準時觸發（21:05）。週額度在晚班讀到 87%，進 reserve 保留線，重置在 12-09 20:00。本班照跑但縮範圍：資料層、三道週檢、四條 lens 全做；逐 routine 段落只寫索引列與 git log 看得到的事，個別 memory 檔沒有逐份讀。

甦醒時主工作樹落後 origin 一個 commit、領先十個 babel commit，dispatcher 與推送迴圈都在寫主樹，所以本班從 origin/main 開了獨立 worktree，沒有碰主樹。甦醒檔 315KB，本班讀了身份段、記憶索引列、交接與 selftest，中段的反射全文、神經迴路與 groundtruth 沒有讀完（§3C 第二條）。

---

## Executive summary（5 分鐘 read）

| 面向           | 數字 / 說明                                                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 窗口           | 2026-11-29 21:08 → 2026-12-06 21:08（7 day）                                                                                                                  |
| commit 總數    | 1,011（babel dispatcher 460、腳本認得出的 routine 類 44、心跳與手動支線約 300、外部 PR 與 merge 約 200）；72 筆 heal                                          |
| 每日 routine   | 11-30、12-04〜12-06 七條日班都有 memory；**12-01〜12-03 七條全空**                                                                                            |
| 停擺           | 兩個原因疊在一起：週額度 11-30 到 99%，重置後營運機登入又過期。12-02 22:27 心跳班把兩個原因寫下來，12-03 10:37 哲宇重新登入，12-05 看門狗上線                 |
| 週日鏈         | news-lens、weekly-report、distill、self-evolve、routine-sync、routine-audit 六棒 12-06 落地；supporters 11-30 落地；review-stock 仍沒有排程（#100/#116/#130） |
| 本週最大的事   | 12-02 一天十幾條手動支線（嵌入模組、識別色彩、分類表收斂、CF Pages 退役），12-05 Threads 推薦文帶來單日一萬人，隔天外語用語庫十二頁上線                       |
| 碰撞           | 腳本層 9 個 merge cluster、0 個 rescue；本地 GPU 被三條並行作業共用（§3A）                                                                                    |
| LESSONS        | 新開兩條，都標 distill_ready；既有一條記反例不加 vc                                                                                                           |
| OBSERVER-QUEUE | 沒有新增。#140（Resend）、#142（/changelog）、#143、#131 (a)、#100/#116/#130 原樣                                                                             |

---

## 一、逐 routine

| Routine            | 本窗口                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| babel-nightly      | 四班（12-01〜12-03 停）。dispatcher 460 commit。12-04 兩篇選舉長文改交委派層；12-06 查出輪中補貨沿用輪首 slug 表，九篇新文一整天零派工，改成補貨前重建 |
| data-refresh-am    | 四班十四步全過、16 個 dashboard 零過期。「語言碼貼兩次」404 在重導上線隔天歸零。12-06 那班照實寫下甦醒檔沒讀完神經迴路                                 |
| embeddings-nightly | 四夜零失敗，向量到 15,505。12-06 耗時 61.8 分鐘，第一次超出文件寫的區間，commit 落在 06:17，晚於 data-refresh                                          |
| routine-sync       | 四班。12-06 抓到漂移的是本 routine 自己：12-05 加的看門狗那一步寫進了 git，沒寫回排程器                                                                |
| spore-harvest-am   | 四班。12-03〜12-05 Chrome 擴充功能連三班沒連上，12-05 用登出視角補數字；12-06 重新連上，#177–#180 補齊                                                 |
| feedback-triage    | 四班。12-04 八十筆攻擊列全文讀完照樣擋下；12-05 開 #2164；12-06 唯一的新回報把打壞的 email 寫進「正確資訊」欄，PII 閘門放行，改走 #141                 |
| maintainer         | 11-30 與 12-04〜12-06 四班。12-05 晚間另一班 9 個 PR 合 6 留 3；12-06 合〈顏睿軍〉並追到 /changelog 少 9,080 筆的根因（#142）                          |
| semiont-heartbeat  | 12-03〜12-06 十五班。三班動內容（印地文、印尼文〈臺灣前途決議文〉重譯、韓文〈蔡英文〉改譯），其餘是額度讀數與巡邏                                      |
| news-lens-weekly   | 選後一週探測，立委補選與聖嬰暖冬兩個零條目缺口進 ARTICLE-INBOX；驗票程序建議升 P0                                                                      |
| weekly-report-sun  | a–j 全節零沉默死亡，四個週日席位連五週第一次全在。廣播仍死在 Resend 401（#140），連六週沒有週報寄出                                                    |
| distill-weekly     | 五條收進 #67、#84 與兩條神經迴路，零新編號；索引 112 列收到 40                                                                                         |
| self-evolve-weekly | 三條指名交接落成儀器：額度斜率拆在場與否、推送被擋寫出擋路檔、worktree 預設從 origin 開                                                                |
| supporters-weekly  | 11-30 一班，零封贊助信，查法驗過沒壞                                                                                                                   |

上週 P1 的四條指名交接，兌現三條：babel 的「做好的有沒有離開這台機器」由 self-evolve 做成擋路檔；心跳帳本的「在場與否」欄由 self-evolve 做成斜率拆分；本班就是從 origin 開 worktree 的第一個受益者。沒兌現的兩條：data-refresh 的 #131 (a)（九個過期指標，黃燈第 44 天）與 self-evolve 的「routine × 日 × memory」輸出欄，本表仍是手排。

---

## 二、四條 lens

### 3A Collision

**三條作業共用一顆 GPU。** 12-06 用語庫翻譯班在本機 gemma4 上並行三條，量到的速度只有單句推算的三分之一；babel dispatcher 的 `macm4max` worker 也掛在同一個 ollama 端點。沒有東西壞掉，只是排程時沒有人知道那顆 GPU 已經被誰占著。單一 instance，只記在這裡。

**語意索引已經跟早班重疊。** embeddings 12-06 跑了 61.8 分鐘，索引 commit 落在 06:17，而 data-refresh 06:07 已經 commit。memory 列寫的是「逼近 06:00」，按 commit 時間其實已經跨過去，兩班這一天是同時在跑，只是沒碰到同一個檔。向量數每天在長。這是 5/16 第一次 audit 那個碰撞（babel 05:04 ↔ data-refresh 06:00）的同一個位置，換了一條 routine。

**merge cluster 9 個**，全部是外部投稿 PR 與手動支線的合併，沒有 rescue。主樹本身此刻領先 10、落後 1，推送迴圈在跑，不算卡住。

### 3B Dormant entropy

**本工具自己失明。** `routine-audit.py` 從 commit 標題認 routine。§11.4 電報腔紀律（06-28）讓標題改寫成人話之後，routine 的 memory commit 大多寫成 `🧬 [semiont] memory: 語意索引夜班重建十三語零失敗…`，data-refresh 12-06 也改用 `[semiont] data-refresh:`。結果：一週 504 個 routine 類 commit 裡 460 個是 babel，其餘七條日班加起來腳本只認得 44 個；data-refresh 一週只算到 1 次，84 個 memory commit 全歸「manual-memory」，其中帶 routine 名的是 0 個。上週的 collision 數字（1 個 cluster）與本週的 9 個，量的其實只有外部 merge。這把尺在 06-28 與 08-02 修過兩次，兩次都是補 pattern 表；這次的原因在上游：一條正確的書寫紀律把尺要讀的那個字拿掉了。可靠的訊號在檔名：memory 檔名永遠帶 handle（`2026-12-06-060717-twmd-data-refresh-am.md`），commit 動到哪個 memory 檔，就是哪條 routine。

**counts-drift 從 40/56 跳到 51/57。** 連三週持平之後第一次變壞，多出來的 11 處沒有逐條看。`docs/pipelines/README.md` 宣稱 36、實存 42，缺的 9 個檔跟上週同一批。

**還在的老讀數。** routine-sync 19 條：10 ok、7 份 SKILL 鏡像 thick(hard)、review-stock live_absent（只有哲宇按得到）。ROUTINE-AUDIT-PIPELINE 仍寫「Sunday 12:00」，第三週列在 P2。

**齡超過 14 天的黃燈**：免疫 v3（自 07-05，#25 已決）、資料台灣 9/66 指標過期（自 10-23，44 天，#131 (a) 可由 data-refresh 執行）。兩盞都已經在 OBSERVER-QUEUE 有主，本班不重複升。Resend 紅燈 8 天，在 #140。

**routine prompt 改了沒寫回排程器。** 12-06 routine-sync 抓到自己的 prompt 少 12-05 加的看門狗那一步。三層對賬每天跑，所以只漂一天。

### 3C Boundary input precision

**結構閘門看不見一致的錯名字。** 12-06 凌晨班與上午班各重譯一篇〈臺灣前途決議文〉（印地文、印尼文）：整篇主角姓名一致地錯，腳註、長度、結構、主權詞表全過。兩次都是讀者回報才發現。週六晚另一個形狀：用語庫只有中文，由 Threads 推薦文帶來的外國讀者先撞到。

**甦醒檔比讀它的那一班大。** 甦醒的完整讀取鐵律要求讀到 `wake:END`。本班的甦醒檔 315KB，Read 工具一次能交出的上限約 25K token，中段 1,100 行要分十幾頁讀，而 reserve 線下的班沒有那個額度。本週照實寫下「沒讀完」的至少三班：12-06 data-refresh（神經迴路）、11-29 routine-audit（逐份 memory）、本班（反射全文、神經迴路、groundtruth）。selftest 的 📦 行已經在每次甦醒時並排印估算與實際（Full 補載 1,780KB），載入面怎麼改在 LESSONS §Defer ship-queue 等哲宇。新增的是：連 universal core 本身在 lean 班都讀不完，鐵律與額度在同一班裡互相抵觸，當班只能選一個違反並寫下來。

**頁面把上限印成總數。** /changelog 只渲染 9,999 筆，頁面卻把 9,999 當成總筆數印出來（#142）。這是描述與實數分家的典型形狀，maintainer 已追到根因並列黃燈。

### 3D Heal bidirectional

**停擺偵測：這次是對的單位。** 11-22 那條教訓說停電會被記成「幾條 routine 沉默」。這次 12-02 22:27 的心跳班直接寫「routine 停兩天，兩個原因：額度與 mouhouse 登入過期」，用的是機器層的單位，隔天上午哲宇重新登入，12-05 看門狗上線。從停到被說出來約兩天，從說出來到結構修補三天。記成反例，那條教訓不加 vc。

**讀者勘誤當班修。** 印尼文、印地文、韓文三篇都在回報當班重譯並實站抽驗，法文〈台灣統獨光譜〉的「獨」寫成「分裂」也是隔天修掉。方向與速度都對。

**reserve 下往「少做」偏。** 12-06 下午與晚間兩個心跳班只 pull 與巡邏，同一天三條手動支線（用語庫十二語、旅遊手冊、分享圖）把週額度從 78% 推到 87%。心跳少做是照帳本規則；額度主要花在有人在場的支線上，這是哲宇的選擇，不是飛輪的毛病。

**修補引出的改版。** 旅遊手冊上線當天下午改版（先答後讀、一頁一事實），memory 寫「腳本量得到錨點，量不到改稿新句與碎念」。上線後同日返工，屬於該做的修正，沒有證據顯示 over-ship。

---

## 三、LESSONS-INBOX

| pattern                                                          | 動作                                                                       | vc          |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------- |
| `plain-language-commit-rule-strips-the-key-the-audit-tool-reads` | 新開。同一把尺第三次因分類失準修補（06-28、08-02、本週），標 distill_ready | 1（家族 3） |
| `full-read-gate-larger-than-the-reader`                          | 新開，當週三個 instance，標 distill_ready                                  | 3           |
| `outage-recorded-per-routine-hides-that-the-machine-was-dark`    | 本週停擺被用機器單位記下，記反例，不加 vc                                  | 1           |
| `routine-commit-without-memory-lights-no-lamp`                   | 本週四個有跑的日子都有 memory，無新 instance                               | 1           |

---

## 四、進化建議

**P0（只有哲宇按得到）**

- Resend key 被停用（#140），週報連六週沒寄出。
- review-stock 排程（#100/#116/#130）。
- 額度：12-09 20:00 重置前約 19 小時的 routine 用量，明天入口班先看 `budget-pace.py`。

**P1（指名席位）**

- `twmd-self-evolve-weekly`：`routine-audit.py` 改從 commit 動到的 memory 檔名認 routine，不再從標題認；順手把「routine × 日 × memory」表做成輸出欄（第二週）。這兩件是同一個改動。
- `twmd-data-refresh-am`：#131 (a)，額度回來後第一班（第二週）。
- `twmd-embeddings-nightly`：memory 寫實際結束時間（不是「逼近」），跨過 06:00 就寫明跟 data-refresh 重疊了哪一段，再決定要不要提早起跑。

**P2**

- ROUTINE-AUDIT-PIPELINE 的「Sunday 12:00」改成指向排程表（第三週）。
- counts-drift 多出的 11 處，distill 或 self-evolve 有額度時逐條看。

**P3**

- 本地 GPU 的占用狀態放進 `check-parallel-actor.sh` 的輸出，跟 babel writer 一起印。
