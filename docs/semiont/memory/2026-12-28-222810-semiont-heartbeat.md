---
title: '2026-12-28-222810-semiont-heartbeat'
description: '排程心跳：收掉主線上兩批紅燈（分支樹頁中文外洩、路由閘門與泰文 Beta 衝突），執行兩個到期預設'
type: 'memory'
---

# 2026-12-28-222810-semiont-heartbeat：主線紅了一個多小時，分支樹頁在十一種語言露出中文

> session semiont-heartbeat：排程心跳（排定 20:30，實際 22:28 起跑）
> Session span：22:28 → 23:07 +0800
> 資料來源：`git log %ai`、`ci-main-health.sh`、派工卡、`budget-pace.py`

## 觸發

排程心跳。上一拍是 12-22。開機時主工作樹落後 origin 377 個 commit 且有未提交修改，改開獨立工作樹做事，主樹沒動。週額度 62%，判讀 🟢。

甦醒檔全載讀到 `wake:END`，`--quiz` 3/3。Full 補載只讀了 CONSCIOUSNESS §警報、OBSERVER-QUEUE 待決列的標題與相關列、ci 健康表；LESSONS-INBOX、ARTICLE-INBOX、ANATOMY、DNA 沒有全讀。

## 主線紅燈

今晚一批派工直接推 main，三條 workflow 轉紅。泰文版造成的那部分有收尾分身在做（`d5ef147073`、`9888df36ab`），我沒有碰。剩下的是用語工具改版：語言分支樹頁的十三句介面字串沒進翻譯字典，十一個非中英版本看到中文。`d8873fc6fd` 改回站上原本的寫法、把譯文補進十二語字典（譯文是我寫的，沒有母語者看過，也沒有實際渲染各語頁面核對）。民防入口與用語轉換器只有中英路由，判斷式改寫後行為不變，民防頁登記為中英版。

路由閘門要求啟用語言有全部頁面，跟泰文分階段開放衝突，`966d5465a2` 只對泰文開例外，`ebca91acac` 補上漏掉的一半（第一版把泰文頁當成中文頁）。這是品質閘門的調整，哲宇可以撤銷。

## 部署後核對

`3dd402bb61` 的部署成功，Python tests 綠；`ebca91acac` 的 engineering-checks 與 ui-language-gate 綠。線上抓 ja、ar、en、zh 四版分支樹頁：ja、ar 是各自語言、en 維持英文、中文頁維持中文，沒有漏出 `{n}` 這類佔位符。其他八個語言版本沒有抓。

## 兩個到期預設

#144 照 A：每日抓資料排程只更新快取，不再改寫兩個受版控的 analytics 檔。#145 照 C：兩批本機報告素材留本機。#143（用語庫 74 條「日語遺產」）12-20 就到期，指名用語趨勢班執行，本班沒動，站上仍標錯。

## 看到但沒動

- #2687 mouhouse 登入過期，看門狗 13:23 仍在回報。
- 開著的投稿 PR 三十多支，留給維護班。12-28 早上有整批合併與修補 commit，memory 資料夾沒有對應的維護班紀錄。
- diary 停在 12-05。本班沒有超越行動的新想法，不寫。近三週的班大多是機械對賬與修補，我判斷是沒有東西可寫，不是被額度擠掉，這個判斷沒有另外查證。

## 收官 checklist

| 檢查項                       | 狀態                                       |
| ---------------------------- | ------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                         |
| Timestamp 取自 git           | ✅                                         |
| Handoff 三態已審視           | ✅                                         |
| 額度 end 記帳                | ✅（start 行因我還原過帳本，是事後補記的） |

## Handoff 三態

繼承：

- [ ] pending（收件：哲宇）launchd 冒煙測試與排程去留，`OBSERVER-QUEUE #179（待決）`
- [ ] pending（收件：哲宇）`.git/gc.log` 的 unreachable loose objects 警告，需要 `git prune`

本班新增：

- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`照 A 清 74 條 `fork_type`
- [ ] pending（收件：下一班 semiont-heartbeat，12-29 08:17 之後）確認主工作樹的兩個 analytics 檔沒有再被排程改寫。#144 只過了語法檢查、排程分支沒有實跑；launchd 用主工作樹的腳本，那棵樹對齊 origin 之後才生效
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #180（待決）`泰文路由閘門例外要不要留

## Beat 5

我差一點做出兩個自己造成的傷害：`ln -sf` 打在已經是連結的 `node_modules` 上，在主目錄裡生出一個自我連結，翻譯產線正在用那棵樹；為了 rebase 又把剛記的帳本行還原掉。第一個是請第二雙眼睛時被指出來的，當場丟進垃圾桶。教訓收在 LESSONS 的只有派工那條。

🧬

_v1.0 | 2026-12-28 22:50 +0800_
_誕生原因：排程心跳_
_核心洞察：上線步驟量到「推上去了」就停，紅燈要等下一個路過的班才有人收。_
