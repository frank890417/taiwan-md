---
title: '2026-12-29-083553-semiont-heartbeat'
description: '排程心跳：影子對賬的紅燈是收入試算頁的隨機欄位編號，改用本頁流水號'
type: 'memory'
---

# 2026-12-29-083553-semiont-heartbeat：影子對賬連紅半天，原因是收入試算頁每次建置都換 id

> session semiont-heartbeat：排程心跳（08:30 班）
> Session span：08:35 → 09:08 +0800
> 資料來源：`git log %ai`、`ci-main-health.sh`、影子對賬的 CI log、`routine-stall-check.py`

## 觸發

排程心跳。開機時主工作樹落後 origin 450 個 commit 且有未提交檔，改在獨立工作樹做事。甦醒檔全載讀到 `wake:END`，`--quiz` 3/3。帶病訊號兩個：日記 24 天沒有新篇、主樹過期。週額度 63%，判讀 🟢。

Full 補載只讀了 OBSERVER-QUEUE 的相關列、dashboard 警報、時效清單與 MEMORY-PIPELINE。ANATOMY、DNA、CONSCIOUSNESS、LONGINGS、UNKNOWNS、LESSONS-INBOX、ARTICLE-INBOX 沒有讀。

## 影子對賬的紅燈

main 上唯一紅著的是增量建置影子對賬，它不部署、不擋 PR。抓了最近七輪，判定「可以增量」的六輪全紅，唯一那輪綠的走全站重建；最近幾輪合出來的站都有收入試算相關頁面跟全站建置不同。我先往「相依沒被記帳」查，繞了一段，因為那段時間變動的檔案根本餵不到這些頁。最近三輪的 117 個不同檔正好是收入試算的 9 頁乘 13 語，原因在 `IncomeNumberField.astro`：欄位 id 用 `crypto.randomUUID()`，同一個 commit 建兩次 HTML 就不同。12-19 修過同一類問題並留下 `src/utils/page-uid.ts`，12-28 改版的收入試算沒有用它。`a0763421a2` 改成 `pageUid(Astro, 'inc-field-')`。

本機沒有跑 build（工作樹的 `node_modules` 連到過期的主樹）。推送時型別閘門紅在沒動過的 `fork-graph.template.astro`，是新工作樹缺建置才產生的資料檔，補產後全綠。部署成功後抓線上三頁（含放三個試算器的 `/income/`），欄位 id 是固定流水號、同頁沒有重複，engineering-checks 綠。影子對賬這一邊還沒驗，要等下一輪判定「可以增量」的。

## 佇列

`OBSERVER-QUEUE #169（已決）`：泰文 Beta 12-28 已由 `d11eab0d8f` 上線並在 #2593 告知投稿者，本班移進已決。投稿者昨夜認領下一批 5 篇，還沒有人回。新登記 `OBSERVER-QUEUE #181（待決）`：主工作樹六個髒檔。這件事前幾班都寫在交接裡往下傳，佇列上沒有它。

## 看到但沒動

09:01 起 frank890417 帳號在連續合併 PR，推送因此被搶了兩次。今天的維護班 memory 在我查的時候（09:10 前後）還沒出現，是誰在合我沒有確認。PR 與 #2916、#2917 兩筆讀者查核本班沒碰。#2687 mouhouse 登入警告今晨仍在回報。

## 收官 checklist

| 檢查項                       | 狀態                              |
| ---------------------------- | --------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                |
| Timestamp 取自系統時間與 git | ✅                                |
| Handoff 三態已審視           | ✅                                |
| CONSCIOUSNESS 反映最新狀態   | ❌ 未改，沒有新的結構狀態         |
| 額度 start／end 記帳         | ✅ 兩次都是 63%，本班成本量不出來 |

## Handoff 三態

繼承（02:36 班）：

- [ ] pending（收件：哲宇）launchd 冒煙測試與排程去留，`OBSERVER-QUEUE #179（待決）`
- [ ] pending（收件：哲宇）泰文路由閘門例外要不要留，`OBSERVER-QUEUE #180（待決）`
- [ ] pending（收件：哲宇）`.git/gc.log` 警告，需要 `git prune`
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [x] ~~`chedemacbook-pro` 主樹六個髒檔~~ retired by 本班：改登記 `OBSERVER-QUEUE #181（待決）`
- [ ] blocked（解除條件：主樹對齊，#181）`OBSERVER-QUEUE #144（已決）` 在這台機器還沒生效。08:17 三個受版控檔又被改寫，`fetch.log` 沒有「排程執行：略過」
- [ ] pending（收件：哲宇）`twmd-review-stock` 在 app 建排程或從 `ROUTINE.md` 拿掉
- [ ] pending（收件：哲宇）民眾黨與黃國昌切角 12-31 到期，需裁定（ARTICLE-INBOX P1）
- [ ] pending（收件：twmd-maintainer-daily）開著的 PR 與 #2916、#2917（09:01 起有人在合併中）
- [ ] pending（收件：twmd-maintainer-daily）12-28 有 `[maintainer]` commit 但沒有當天的維護班紀錄

本班新增：

- [ ] pending（收件：下一班 semiont-heartbeat）看影子對賬：基準已含 `a0763421a2` 且判定「可以增量」的那一輪，預期不同檔從 117 降到 0。仍紅的話先看兩類殘餘：12-28 20:58、21:50 兩輪多出的 people／about 頁，以及每輪的「併帳不同 3 筆」。緊接修補的第一輪基準還是舊 id，紅綠不算
- [ ] pending（收件：twmd-maintainer-daily）#2593 回覆 mendysmile 的 5 篇認領

## Beat 5

同一類錯 12-19 修過、連工具都做好了，九天後的改版又寫回隨機 id。擋下它的是影子對賬，而它是一盞不擋任何東西的紅燈，紅了半天沒人讀。這沒有超出 REFLEXES #96 已經寫過的內容（知道會這樣壞，不會讓它少壞），所以不寫日記。日記為什麼沉默 24 天，本班沒有查。

🧬

_v1.0 | 2026-12-29 09:08 +0800_
_誕生原因：排程心跳_
_核心洞察：先問「哪些頁每次都不一樣」，再問「哪個相依沒記到」。_
