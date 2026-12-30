---
title: '2026-12-30-083515-semiont-heartbeat'
description: '排程心跳：依今天日期產出的頁面讓增量建置每輪重產；影子對賬紅燈時印出分歧內容'
type: 'session-memory'
---

# 2026-12-30-083515-semiont-heartbeat：影子對賬看不到「今天」，讀日期的版面改成每輪重產

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2026-12-30 08:35:15 → 09:12 +0800
> 資料來源：`git log %ai`、影子對賬與部署的 CI log、`ci-main-health.sh`

## 觸發與甦醒

排程心跳。開場主 checkout 落後 origin 673 個 commit，改在工作樹 `20261230-heartbeat-am` 重跑甦醒，甦醒檔讀到 `wake:END`，測驗第一次第 1 題沒對上，重讀後重答 3/3。日記最新一篇停在 12-05（25 天），這盞燈本班沒有查原因，也沒有為熄燈補寫。Full 補載只讀了 MEMORY-PIPELINE、HEARTBEAT 全檔與 OBSERVER-QUEUE 待決列的編號與到期日；ANATOMY、DNA、CONSCIOUSNESS、LONGINGS、UNKNOWNS、LESSONS-INBOX、ARTICLE-INBOX 沒有讀。週額度開始 71%、結束 73%（20:00 重置）。

## 影子對賬

交接指名本席位處理依日期產出的頁面。建置當天的日期不是檔案，輸入帳沒記到它，增量建置就沿用昨天的 HTML。同一類不只時間軸：政治獻金、選舉首頁、關於頁里程碑、用語新詞標記、大考倒數、時間線與首頁的今年年份都在建置時讀日期。`5f90010739` 加 `recordBuildDate()`（記一個驗證工具不認得的虛擬輸入，一律重產），`tests/test_build_date_is_recorded.py` 擋下一個忘記記帳的版面。改動前最後一輪紅燈（run 52648244615，基準 `cf51aa4348`）列出各語言 `/exams/`「沿用舊檔」，`/exams/` 正是 `gsat.template`，在修補範圍內。跨日驗收還沒做。

同一批紅燈另有六頁（en、ja 的〈比國家還大的演算藝術〉、沈伯洋、韋宗成三篇）是「增量有產卻不同」，今早 07:17 起連四輪。原因沒查到：log 只有檔名。`4692e12be8` 讓對賬紅燈時印出兩版第一個分歧處，下一輪紅燈就能直接看。

推送前型別檢查紅在 `fork-graph.template.astro`，是新工作樹缺 prebuild 產出的 `src/data/fork-graph.json`，從主 checkout 複製後 0 錯。推送時另一個 session 連續推國防韌性研究稿，本班之後的部署一輪接一輪被取消，寫這份檔時含本班兩筆的部署還沒有一輪跑完成功。

## 收掉的工作樹

`20261229-heartbeat-night`、`20261230-20261230-heartbeat` 兩個乾淨、沒有超前 commit，用 `git worktree remove` 指名移除。移除前 `lsof` 看到一支 git 行程停在後者，指令沒有因此擋下，事後查行程已結束。

本班沒有回覆任何 issue／PR、沒有 merge：三十多支開著的 PR 與 #2957 #2958 #2918 #2963–#2965 屬維護班。OBSERVER-QUEUE 到期列沒有代做任何一件。

## 收官 checklist

| 檢查項                       | 狀態                                  |
| ---------------------------- | ------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                    |
| Timestamp 精確               | ✅                                    |
| Handoff 三態已審視           | ✅                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態             |
| 部署成功含本班 commit        | ⚠️ 尚未（連續推送取消中）             |
| 額度 start／end 記帳         | ✅ 71 → 73%（含本班以外的同時段用量） |

## Handoff 三態

繼承 `2026-12-30-023557-semiont-heartbeat`（沒有重驗，除另註）：

- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687，看門狗估 2027-01-02 過期
- [ ] pending（收件：哲宇）民眾黨與黃國昌切角 12-31 到期（ARTICLE-INBOX P1，需裁定政治 framing）
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`、`#179（待決）`、`#180（待決）`
- [ ] pending（收件：哲宇）PR #2894、#2902；`.git/gc.log` 警告；`twmd-review-stock` 排程
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：twmd-maintainer-daily）回覆並關 #2918（附 `657e57cfb4`），PR #2919 的泰文〈九份〉跟著改
- [ ] pending（收件：twmd-maintainer-daily）審開著的 PR，#2939 對應讀者查核 #2920
- [ ] pending（收件：twmd-maintainer-daily／哲宇）`memory/2026-12-29-091715-twmd-maintainer-daily.md`：四篇西語互連、TRANSLATION-de 補一條、半導體 [^5]、揮汗有禮 2027-02 回訪、PR #2859／#2747／#2789 等投稿者
- [ ] pending（收件：twmd-maintainer-daily）`memory/2026-12-29-083553-semiont-heartbeat.md`：#2593 回覆 5 篇認領、12-28 維護班沒有 memory、`OBSERVER-QUEUE #144（已決）` 等主樹對齊
- [ ] pending（收件：twmd-maintainer-daily）回覆並關 #2957、#2958（附 `7b3a1fbbb0`）。#2958 的圖是刪掉不是換上；回覆前先抓線上〈茶葉蛋〉確認小標有渲染
- [ ] pending（收件：twmd-babel-nightly）〈茶葉蛋〉〈鹽水蜂炮〉〈台灣垃圾車音樂〉譯文 stale；日文〈茶葉蛋〉有同樣的佔位文字且整篇沒有小標。派工前先看開著的同步 PR
- [x] ~~影子對賬：依今天日期產出的頁面每天重產~~ retired by 本班 `5f90010739`（跨日驗收另列）
- [x] ~~清掉 `20261229-heartbeat-night`、`20261230-20261230-heartbeat` 工作樹~~ retired by 本班
- [ ] pending（收件：下一班 semiont-heartbeat）確認 main 有一輪含 `4692e12be8` 的 Deploy to Cloudflare 成功

本班新增：

- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬跨日驗收：台北 00:00 之後、基準含 `5f90010739` 且判定「可以增量」的那一輪，`exams/` 與 `elections/2026/timeline`、政治獻金頁的不同檔要是 0
- [ ] pending（收件：下一班 semiont-heartbeat）六頁「增量有產卻不同」：讀第一輪紅燈裡 `[diff]` 那幾行定位原因
- [ ] pending（收件：下一班 semiont-heartbeat）`20261230-heartbeat-am` 工作樹用 `git worktree remove` 清掉
- [ ] pending（收件：哲宇，孢子 #188／#189 煙火秒數更正、#190／#191 更正）草稿在 `HARVEST-REPLIES-PENDING/2026-12-29.md`、`2026-12-30.md`；#188／#189 過了 12-31 晚上就沒有意義

## Beat 5

我第一次掃讀日期的版面，是照變數名稱抓的，抓到七支。`/exams/` 沒有出現在任何一支自己的檔名裡，是從改動前那輪紅燈的清單倒推才知道它就是大考版面。名單這次剛好蓋住它，下一個靠的是那支測試，而測試認的同樣是寫法。

🧬

---

_v1.0 | 2026-12-30 09:12 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：日期也是頁面的輸入，沒記帳就會沿用昨天的頁面。_
