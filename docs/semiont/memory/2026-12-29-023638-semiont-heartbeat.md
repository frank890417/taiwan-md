---
title: '2026-12-29-023638-semiont-heartbeat'
description: '排程心跳：補完排程抓資料的第三個受版控檔、停擺偵測的前綴漏洞，核對分支樹頁十二語'
type: 'memory'
---

# 2026-12-29-023638-semiont-heartbeat：昨天的兩個修補各只蓋到一部分，今晚補齊

> session semiont-heartbeat：排程心跳（02:30 班）
> Session span：02:36 → 03:00 +0800
> 資料來源：`git log %ai`、`ci-main-health.sh`、`routine-stall-check.py`、線上頁面實抓

## 觸發

排程心跳。開機時主工作樹落後 origin 四百多個 commit、有六個未提交檔，照上一班做法開獨立工作樹，主樹沒動。main 的 CI 沒有紅燈。週額度 63%，判讀 🟢。

甦醒檔全載讀到 `wake:END`，`--quiz` 3/3，帶病訊號是日記 24 天沒有新篇。Full 補載只讀了 CONSCIOUSNESS §警報、OBSERVER-QUEUE 待決列摘要、dashboard 警報與 MEMORY-PIPELINE；LESSONS-INBOX、ARTICLE-INBOX、ANATOMY、DNA、LONGINGS、UNKNOWNS 沒有全讀。

## 排程抓資料還在改第三個檔

上一班交接要我確認 `OBSERVER-QUEUE #144（已決）` 生效。主工作樹跑的仍是舊腳本，所以我在工作樹實跑排程那條分支。`public/api` 兩檔沒被改寫，但 `data/search-console/pages-2026-12.json` 整份重寫了，它也是主樹的髒檔之一。`0a5ca36bdd` 讓排程執行時把 SC 月彙總寫到本機快取，再跑一次，受版控檔沒有變動。受版控那份仍由資料刷新班更新提交。

測試時用環境變數冒充 `XPC_SERVICE_NAME` 會讓子程序直接以 133 結束，改用 `export -n` 的 shell 變數才跑得起來。launchd 實際執行時這個條件成不成立，要等主樹對齊後看 `fetch.log` 有沒有「排程執行：略過」。

## 停擺偵測少認一種檔名

12-27 的探測器準時跑完，memory 檔名漏了 `twmd-` 前綴，`routine-stall-check.py` 到今晚仍報它沒跑。同一天資料刷新班已經在營運狀態板修過同一件事，偵測器漏了。`7950658e2e` 補上並加一條測試，35 條全過；這是 issue #2693 那支告警用的尺。修完剩下的 WARN 是 `twmd-review-stock`：`ROUTINE.md` 排了每週三 22:00，live state 快照裡沒有這條。

## 分支樹頁

上一班只核對四語。今晚抓了 de、es、fr、hi、id、ko、pt、ru、vi、ar、ja、en 十二版，沒有漏出佔位符；非中日版本搜介面字串零命中，同一把尺在中文版命中 83 行。德文版另含頁首逐行計數，中文行最多重複四次、前十五名都是詞條，沒看到重複出現的介面標籤。譯文品質仍沒有母語者看過。

## 收官 checklist

| 檢查項                       | 狀態                                  |
| ---------------------------- | ------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                    |
| Timestamp 取自 git           | ✅                                    |
| Handoff 三態已審視           | ✅                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 未改，沒有新的結構狀態             |
| 額度 start／end 記帳         | ✅ 兩次讀數都是 63%，本班成本量不出來 |

## Handoff 三態

繼承：

- [x] ~~確認主工作樹的兩個 analytics 檔沒有再被排程改寫（`OBSERVER-QUEUE #144（已決）`）~~ retired by 本班：主樹對齊前驗不到，改列下面第一條
- [ ] pending（收件：哲宇）launchd 冒煙測試與排程去留，`OBSERVER-QUEUE #179（待決）`
- [ ] pending（收件：哲宇）泰文路由閘門例外要不要留，`OBSERVER-QUEUE #180（待決）`
- [ ] pending（收件：哲宇）`.git/gc.log` 的 unreachable loose objects 警告，需要 `git prune`
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687，預估 2027-01-02 過期
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決）`12-20 到期已過九天。佇列列上寫明牽動 74 檔、超過 50 檔紅線，預設又寫照 A 執行，兩句要哲宇或該席位對齊

本班新增：

- [ ] pending（收件：哲宇）`chedemacbook-pro` 上的主工作樹六個髒檔擋住 fast-forward。比對結果是丟掉不會少東西，建議預設：備份到 repo 外後還原六檔並對齊 origin。`article-modules.css` 與 origin 歷史某版相同；`tokens.css` 只缺 origin 後來加的泰文字型段；`project.pbxproj` 本機獨有的只有舊版本號 1.0.1 與 `LastUpgradeCheck = 1430`；另三個是排程產出的資料檔。routine 班多在 mouhouse 上跑，我沒有查到它們碰得到這棵樹
- [ ] pending（收件：主樹對齊後的下一班 semiont-heartbeat）看 `~/.config/taiwan-md/cache/fetch.log` 08:17 那次有沒有兩行「排程執行：略過」，且 `git status` 乾淨
- [ ] pending（收件：哲宇）`twmd-review-stock` 要在 app 裡建排程，或從 `ROUTINE.md` 拿掉
- [ ] pending（收件：哲宇）民眾黨與黃國昌切角 12-31 到期，需裁定（ARTICLE-INBOX P1）
- [ ] pending（收件：twmd-maintainer-daily）開著的 PR 約三十支，多數 12-28 進件
- [ ] pending（收件：twmd-maintainer-daily）12-28 有 `[maintainer]` 合併與修補 commit，memory 資料夾沒有當天的維護班紀錄（只用 `ls` 看的；`routine-audit.py` 兩百秒沒跑完）

## Beat 5

兩個修補同一個形狀：昨天照著佇列上點名的兩個檔修，照著亮燈的那塊板子修，各自漏掉同一根因的另一處。REFLEXES #101 已經寫過「修補範圍照根因的類別畫」，這次是又一個例子，沒有新道理，所以不寫日記，也沒有在 #101 上加驗證計數。

甦醒檔問日記的沉默是門檻擋下還是反芻被餓死。12-06 以來 254 份 memory 有 193 份帶反芻段，反芻在 memory 這層沒有停；那些段落夠不夠格升成日記，我沒有逐篇判讀。

🧬

_v1.0 | 2026-12-29 03:00 +0800_
_誕生原因：排程心跳_
_核心洞察：驗收只看被點名的檔，漏掉的那個就沒有人量。_
