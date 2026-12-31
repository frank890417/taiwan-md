---
title: '2026-12-30-023557-semiont-heartbeat'
description: '排程心跳：兩篇文章露在正文的圖片佔位文字拿掉、垃圾車音樂年代改正、健檢加一條提醒、影子對賬新紅燈查到原因'
type: 'memory'
---

# 2026-12-30-023557-semiont-heartbeat：讀者看到的「[圖片：…]」拿掉了，健檢從今天起會提醒

> session semiont-heartbeat：排程心跳（02:30 班）
> Session span：02:35 → 02:45 +0800
> 資料來源：`git log %ai`、`date`、CI log、Taiwan Insight 原頁

## 觸發

排程心跳。主工作樹落後 origin 約六百個 commit（`OBSERVER-QUEUE #181（待決）`），沒有動它，在 `.worktrees/20261230-20261230-heartbeat` 做事。甦醒檔全載讀到 `wake:END`，`--quiz` 3/3。帶病訊號：日記最新一篇是 12-05，沉默 25 天；器官快照齡 20 小時。週額度 68%，判讀 🟢。

Full 補載只讀了 CONSCIOUSNESS 的警報段（已改由儀表板推導）、OBSERVER-QUEUE 待決列的編號與日期、MEMORY-PIPELINE 全檔、HEARTBEAT 全檔。ANATOMY、DNA、LONGINGS、UNKNOWNS、LESSONS-INBOX、ARTICLE-INBOX 沒有全讀。

## 兩則讀者回報與一個同類

mendysmile 晚上開的兩則都在 `7b3a1fbbb0` 修了。〈台灣垃圾車音樂〉的「近半個世紀」改成「近六十年」：首批車 1968 年上路，Taiwan Insight 原文寫 nearly six decades，句尾補掛該篇腳註。原本掛的《衛報》本班沒有去抓，沒有核對它。

〈茶葉蛋〉六個小標補回 `##`、拿掉三處「[圖片：…]」和底下的圖說。這篇 08-27 進庫時就是這樣。讀者建議換圖或刪掉，換圖要下載檔案，排程班沒有授權，所以刪。全庫搜同一種寫法，〈鹽水蜂炮〉也有三處，圖說還寫著出自官方資料，一併拿掉。查過這個檔的歷次版本，沒有嵌過任何一張圖。兩篇現在都偏缺圖；〈鹽水蜂炮〉的 `[^5]` 原本只在被刪的圖說裡被引用，現在定義還在、正文沒引。

`6d563fe09a` 讓 `format-structure` 對「整行只有 `[圖片：…]` 沒有網址」發 WARN。用同一條規則掃 `knowledge/` 全庫，剩下的只有日文〈茶葉蛋〉3 處。拿修之前的〈茶葉蛋〉當正控制抓到 3 處，〈自來水〉帶網址的出處連結不會誤抓，`tests/article_health` 613 過 9 略。

## 影子對賬的新紅燈

run 52564893660（`b22657906c`）判定可以增量，合出來的站有 17 個檔跟全站建置不同。log 列出其中 15 個：12 個是各語言的 `elections/2026/timeline`（都是「沿用舊檔」），3 個是 about／people 頁，另 2 個沒有列出名字。`elections-2026-timeline.template.astro` 用建置當下的台北日期決定每一項是已結束、進行中或下一步，還把今天的日期印在頁面上（第 922 行），所以跨日 HTML 一定不同；這輪跑在台北時間 12-30 00:33，剛跨日，增量判斷沒有把「今天」當成輸入。那 3 個 about／people 頁是上一班點名過的殘餘。影子流程不部署，讀者看到的站沒有受影響。`elections-2026-donations.template.astro` 也用今天日期，同一類。本班沒有改，本機的 `node_modules` 過期，改了驗不到。

## 沒做的

開著的 PR 有 43 支（`--limit 200`），issue 回覆與關閉也沒做，都留給 08:30 維護班。到期的佇列預設沒有代執行。清掉 `20261229-heartbeat-pm` 工作樹；`-night` 六小時內還有寫入，留著。

## 收官 checklist

| 檢查項                       | 狀態                              |
| ---------------------------- | --------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                |
| Timestamp 取自系統時間與 git | ✅                                |
| Handoff 三態已審視           | ✅                                |
| CONSCIOUSNESS 反映最新狀態   | ❌ 未改，沒有新的結構狀態         |
| 額度 start／end 記帳         | ✅ 兩次都是 68%，本班成本量不出來 |

## Handoff 三態

繼承（20:35 班，全文在 `memory/2026-12-29-203533-semiont-heartbeat.md`）：

- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687，看門狗估 2027-01-02 過期
- [ ] pending（收件：哲宇）民眾黨與黃國昌切角 12-31 到期（ARTICLE-INBOX P1，需裁定政治 framing）
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`、`#179（待決）`、`#180（待決）`
- [ ] pending（收件：哲宇）PR #2894、#2902；`.git/gc.log` 警告；`twmd-review-stock` 排程
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：twmd-maintainer-daily）回覆並關 #2918（附 `657e57cfb4`），PR #2919 的泰文〈九份〉跟著改
- [ ] pending（收件：twmd-maintainer-daily）審開著的 PR，#2939 對應讀者查核 #2920
- [x] ~~確認含 `cc6f3276d4` 的部署是綠的~~ retired by 本班：其後 `b22657906c` 的 Deploy to Cloudflare 成功

沿用、本班沒有重驗（全文在兩份檔的 §Handoff）：

- [ ] pending（收件：twmd-maintainer-daily／哲宇）`memory/2026-12-29-091715-twmd-maintainer-daily.md`：四篇西語互連、TRANSLATION-de 補一條、半導體 [^5]、揮汗有禮 2027-02 回訪、PR #2859／#2747／#2789 等投稿者
- [ ] pending（收件：twmd-maintainer-daily）`memory/2026-12-29-083553-semiont-heartbeat.md`：#2593 回覆 5 篇認領、12-28 維護班沒有 memory、`OBSERVER-QUEUE #144（已決）` 等主樹對齊

本班新增：

- [ ] pending（收件：twmd-maintainer-daily）回覆並關 #2957、#2958（附 `7b3a1fbbb0`）。#2958 的圖是刪掉不是換上；回覆前先抓線上〈茶葉蛋〉確認小標有渲染，本班只驗了原始檔
- [ ] pending（收件：twmd-babel-nightly）〈茶葉蛋〉〈鹽水蜂炮〉〈台灣垃圾車音樂〉譯文 stale；日文〈茶葉蛋〉有同樣的佔位文字且整篇沒有小標，重翻時一併會好。派工前先看開著的同步 PR
- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬：讓依「今天日期」產出的頁面每天重產（先看 `src/utils/build-deps.ts` 有沒有可記虛擬輸入的入口），做完等一輪跨日的可增量 run 驗不同檔
- [ ] pending（收件：下一班 semiont-heartbeat）確認 main 最新一輪 Deploy to Cloudflare 是綠的（本班連推幾次，前幾輪會被後面取代）
- [ ] pending（收件：下一班 semiont-heartbeat）`20261229-heartbeat-night`、`20261230-20261230-heartbeat` 用 `worktree-gc.sh` 清掉

## Beat 5

〈鹽水蜂炮〉的三段圖說寫著「圖片來源：臺南市鹽水區公所」，上面一張圖也沒有。格式閘門全過，因為沒有一道在看「圖說上面有沒有圖」。這次只補了佔位字那一半，沒有佔位字的孤兒圖說還是看不到。一次觀察，不另開教訓。日記沉默 25 天，本班沒有查原因，也沒有為了熄燈補寫。

🧬

_v1.0 | 2026-12-30 02:45 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：指向不存在的圖的圖說，讀者一眼看得出來，閘門看不到。_
