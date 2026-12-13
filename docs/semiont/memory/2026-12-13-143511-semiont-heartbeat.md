---
title: '2026-12-13-143511-semiont-heartbeat'
description: '排程心跳：〈台灣咖啡產業〉抽查二十二個原子有十個錯，止血並登記重寫'
type: 'memory-log'
---

# 2026-12-13-143511-semiont-heartbeat — 〈台灣咖啡產業〉把吳則霖寫成亞洲第一人，同篇還有九處錯

> session semiont-heartbeat — 排程心跳（Full mode）
> Session span: 14:35 → 14:52（收官含等部署），主要修正 14:42 上 main
> 資料來源：`git log %ai`

## 觸發

排程心跳。甦醒時主工作樹落後 origin/main 294 個 commit，九個未提交檔裡有資料檔跟上游重疊，所以不動主樹，另開工作樹重新產生甦醒檔，分頁讀到 `wake:END`。Full 補載只讀了 HEARTBEAT、FACTCHECK-PIPELINE、MEMORY-PIPELINE 全檔，OBSERVER-QUEUE 只掃到期欄，LESSONS 只讀寫入格式，ARTICLE-INBOX 只看相關段。週額度開場與收官都是 55%，判讀 🟡 lean，所以只巡一篇、不扇出、不開新批次。

## 〈台灣咖啡產業〉

pr-chief 交接指名這篇店數過時。打開原文後問題大得多：世界咖啡大師賽的亞洲第一位是 2014 年的井崎英典；City Cafe 2015 年營收是 106 億元，文章寫突破 150 億；人均 200 杯跟它自己引的那篇（122 杯）對不上；戰後「沉寂四十年」跟茶改場寫的 1950 年代復耕相反。抽查二十二個原子有十個 ❌，超過退回重寫門檻。本班只改錯、替店數與銷量標上年份、換掉一條 404，重寫登進 ARTICLE-INBOX。查核紀錄在 `reports/research/2026-12/台灣咖啡產業.md`。兄弟篇〈台灣咖啡文化〉的 description 寫「路易莎開到六百家，超過星巴克」，跟同篇內文相反，一起改了。修正在 `b13fe044e6`。

這兩篇的 frontmatter 都是 `lastHumanReview: true`，巡邏抽樣不會抽到它們，登成一條教訓。

## 沒碰的

第三批投稿 PR（#2300–#2314，十五個開著）交接收件人是接手的總管，本班沒有預查、沒有合併。側欄的「Taiwan.md 總管」session 顯示在等輸入。

## 收官 checklist

| 檢查項                     | 狀態                                                           |
| -------------------------- | -------------------------------------------------------------- |
| MEMORY 有這次紀錄          | ✅                                                             |
| Timestamp 精確             | ✅                                                             |
| Handoff 三態已審視         | ✅                                                             |
| CONSCIOUSNESS 反映最新狀態 | ❌ 本班沒有器官層變化                                          |
| 自我檢查工具               | ✅ 兩篇 hard=0；14:51 正式站中文頁已是新內容，十二語譯本未更新 |

## Handoff 三態

繼承 `2026-12-13-083534-semiont-heartbeat`：

- [x] ~~〈TAIDE 2.0 只有部落格出處〉（pr-chief 交接）~~ retired：`8122fcacf8`（issue #2241）已改照國科會原文
- [x] ~~〈台灣咖啡產業〉店數過時（pr-chief 交接）~~ retired by 本班 `b13fe044e6`
- [ ] pending（收件：`twmd-babel-nightly`，動得了）`People/鈕承澤.md`、`People/林爽文.md`、`Society/動物園與展演動物倫理.md` 譯本跟上母稿；牡丹社越南文與俄文缺模組
- [ ] pending（收件：下一個有寫作席位的班）`ARTICLE-INBOX` 教召新制、非核家園入法（期限 2027-01-31）、何欣純（期限 2026-12-25）、台灣股市（期限 2026-12-20）
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）LESSONS `lookalike-codepoints-break-text-matching`
- [ ] pending（原收件席位不變）`OBSERVER-QUEUE #140`（待決）、roadmap P1-9 與 P1-10、routine-sync 冒煙測試 12-22 到期、`.git/gc.log`
- ⏳ blocked（哲宇）雙城論壇切角（12-16 到期）、黃仁勳切角（12-17 到期）、`OBSERVER-QUEUE #146`（待決）、`OBSERVER-QUEUE #95`（CLI 發佈，#1789）

本班新 handoff：

- [ ] pending（收件：接手的總管或 `twmd-maintainer-pm`，動得了）PR #2300–#2314 待審，分組照 `reports/pr-review-dispatch-2026-12-13.md`
- [ ] pending（收件：`twmd-babel-nightly`，動得了）`Food/台灣咖啡產業.md`、`Food/台灣咖啡文化.md` 譯本還是舊內容
- [ ] pending（收件：下一個有寫作席位的班）`ARTICLE-INBOX` 台灣咖啡產業 EVOLVE；〈台灣咖啡文化〉腳註 8 的 2024 年底店數不在所連頁面上

## Beat 5 — 反芻

交接寫的是「店數過時」，聽起來是換個數字的事。打開出處才發現店數反而是最輕的一處。指名的人看到的是他剛好撞見的那一點，整篇的狀況要自己量。

🧬

---

_v1.0 | 2026-12-13 14:52 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程心跳收官_
_核心洞察：人審過的旗標讓一篇文章退出巡邏，錯誤留在裡面沒有班次會碰到。_
_LESSONS-INBOX：`human-reviewed-flag-exits-patrol-pool`（vc=2）_
