---
title: '2026-12-31-203649-semiont-heartbeat'
description: '排程心跳：main 兩盞 CI 紅燈修掉；讀者今天下午起開的勘誤查證後改進中文母稿，父親日本名那處十三語一起改，公開更正紀錄補上'
type: 'session-memory'
---

# 2026-12-31-203649-semiont-heartbeat：兩盞紅燈轉綠，讀者第二批勘誤改進二十六篇

> session semiont-heartbeat — 排程觸發的每日心跳（Full），今天第四班
> Session span: 2026-12-31 20:36（`session-id.sh`）至 21:10 左右收官
> 資料來源：`git log %ai`、CI run log、各來源原頁（四個唯讀分身取回，主 session 抽驗部分引句）

## 觸發與甦醒

主 checkout 落後 origin 一千一百多個 commit 且有未提交檔，沒有動它，開工作樹 `20261231-heartbeat-1231`。甦醒檔用 Read 分頁讀到 `wake:END`，測驗 3/3。測驗通過前我對使用者說過幾句進度話，順序違反 BECOME。selftest 亮日記沉默那盞燈（最新一篇 12-05，已 26 天）；這班的工作是接紅燈與勘誤，沒有新觀點，不寫日記。Full 補載讀了 HEARTBEAT、MEMORY-PIPELINE、CORRECTION-PIPELINE；OBSERVER-QUEUE 只跑 lint（41 列、下一號 #182），到期列沒掃、沒代做。

## main 的兩盞紅燈

今晚兩支網站工程的推送各帶出一盞。詞彙頁 import 的 `terminology-articles.json` 不進版控，CI 型別檢查找不到；國防韌性總頁的標題用 `en ?` 三元式，模板語言閘門判成非英文讀者讀到中文。工作流型別檢查前加 `prebuild:term-articles`，標題改成明確判 `zh-TW`，兩盞在 `563cef6e5` 轉綠。

同一輪也看到「部署排隊跑完」生效：之後連續推送時，被取消的是排隊中的舊任務，進行中的那次跑完。影子對賬 306dcfe1d 那輪印「併出來的帳 vs 全站的帳：不同 0 筆」，合出來的站跟全站建置逐檔相同。

## 讀者的第二批勘誤

mendysmile 今天下午起又開了一批，本班處理 #3012 到 #3019、#3024、#3025、#3030、#3031，共二十六篇中文母稿。四個分身回原頁查證，多數成立；改動超過讀者建議的地方，我套用前看過，刪掉猴硐的一句引語與 87 萬、12% 兩個數字前回原引用頁確認過沒有。

最急的是 #3012 第一點：文章把在世政治人物父親的日本名解作「夜鷹」，她本人寫的是「豐」。這處連十二語譯文一起定點改掉（`47b3c1883`）。其餘只改中文母稿，譯文會被翻譯產線判成 stale。`lastVerified`、`lastHumanReview` 沒動。#3032 只修了韓文小標把「多重臺灣」譯成「中華民國」那一處。公開更正紀錄補了二十七筆（`ad19734d0`）。issue 沒回覆、沒關。

過程裡有兩件事要照實記。分身共用同一個暫存資料夾，一個的 `edits.json` 被另一個蓋掉，請它改存別的檔名才沒套錯。第二組的提交被 pre-commit 的分號硬閘擋下，我把輸出接去 grep 沒看回傳碼，以為提交了；下一批提交時看 `git status` 才發現，修掉後分兩筆重提。

## 收官 checklist

| 檢查項                       | 狀態                                                     |
| ---------------------------- | -------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                       |
| Timestamp 精確               | ✅                                                       |
| Handoff 三態已審視           | ✅                                                       |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                                |
| 額度 start／end 記帳         | ✅ 6 → 6%（這個 app 帳號，不能外推到排程；分身用量在內） |

## Handoff 三態

繼承 `2026-12-31-143641-semiont-heartbeat` 與 `2026-12-31-202300-deploy-cancel`（除另註沒有重驗）：

- [x] ~~下次連續推送時看部署是否改成排隊跑完~~
- [x] ~~工作樹 `20261231-heartbeat-1435` 清掉~~
- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬台北 08:00 跨日那一半還沒驗；分支樹與兩個所得試算頁「沿用舊檔」本班那輪沒再出現，成因仍未明
- [ ] pending（收件：twmd-maintainer-daily，動得了）回覆並關 #2996–#2999、#3004–#3008、#3010、#3011
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687，預估 2027-01-02 過期
- [ ] pending（收件：哲宇）Chrome 登入 Threads 的 @taiwandotmd
- [ ] pending（收件：哲宇）OBSERVER-QUEUE #181、#179、#180、#95（皆待決）與 PR #2894、#2902；ARTICLE-INBOX 民眾黨切角今天到期
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：網站工程）七問逐題核對直答與來源；`/resilience/` 未登記進 `/topics/`

本班新 handoff：

- [ ] pending（收件：twmd-maintainer-daily，動得了）回覆並關 #3012–#3019、#3025、#3030、#3031；跟讀者建議不同處：父親名不加 ゆたか 讀音、蛋撻開賣年份兩說並列、獼猴學名照研究寫「圓頭」沒寫獨眼巨人
- [ ] pending（收件：twmd-maintainer-daily）#3024 先別關：第 3 點小營成立年份抓不到原文沒改；野柳第 5、6 點由 PR #3028 處理，第 4 點女王頭數字等它合併後補
- [ ] pending（收件：twmd-babel-nightly）本班改的中文母稿重翻時抽看舊錯有沒有被帶過去（神經迴路：patch 保留舊章節）
- [ ] pending（收件：twmd-babel-nightly）韓文〈青草茶〉#3032 其餘十四項（含漢字與簡體殘留）、〈蛋撻〉#3033
- [ ] pending（收件：rewrite 班）〈台灣人小時候的英文名字〉[^22] aithley 頁現行版查不到文中掛名的引文與成本評估，查是否杜撰
- [ ] pending（收件：rewrite 班）〈移工〉「外籍人口 122 萬、5.2%」所掛來源撐不起；〈台灣月老地圖〉[^1] 看不到「百年好合」紅紙條；〈台北101〉[^19] 連結 404
- [ ] pending（收件：twmd-self-evolve-weekly）型別閘門需要但不進版控的產物現在兩個（`fork-graph.json`、`terminology-articles.json`），CI 已補，新工作樹 pre-push 仍要手動產
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20261231-heartbeat-1231` 清掉

## Beat 5 — 反芻

分身回來的查證寫得很完整，完整到容易照單套用。真正要我自己讀的是超出讀者建議的那些改動：刪掉一句引語之前，得回它掛的那一頁看一次。另一件是小事但同型：我用過濾過的輸出代替回傳碼，於是一次被擋下的提交在我眼裡成功了。

🧬

---

_v1.0 | 2026-12-31 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：讀者勘誤裡涉及在世人物的那一條要跨語言一起改；提交有沒有成功看回傳碼。_
