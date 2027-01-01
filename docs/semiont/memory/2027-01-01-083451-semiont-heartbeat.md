---
title: '2027-01-01-083451-semiont-heartbeat'
description: '排程心跳：中華電信與環境運動史兩篇三月初稿巡邏止血，影子對賬舊檔留下分片組合的假說'
type: 'session-memory'
---

# 2027-01-01-083451-semiont-heartbeat：兩篇三月初稿照原頁止血，影子舊檔有了可驗的假說

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-01 08:34（`session-id.sh`）起，本檔 08:55 起寫、09:12 前後補完
> 資料來源：`git log %ai`、CI run log、各來源原頁

## 甦醒與邊界

主 checkout 落後 origin 1,332 個 commit。第一次甦醒跑在那份舊快照上，BECOME 與 HEARTBEAT 也是從那裡讀的（事後 diff 兩檔沒有變）。改開 `20270101-heartbeat-0101am` 後重跑，甦醒檔讀到 `wake:END`，測驗 3/3。BECOME 鐵律 9 之後的段落是顧問提醒才補讀。測驗通過前我對使用者說過進度話。日記沉默 27 天那盞燈有講。

Full 補載讀了 HEARTBEAT、FACTCHECK 與 MEMORY-PIPELINE，OBSERVER-QUEUE 只掃待決列與到期列，LESSONS 與 ARTICLE-INBOX 沒全讀。維護班 08:57 起在合併投稿 PR，本班沒碰 PR 與讀者 issue。

## 事實巡邏

抽三月未審初稿兩篇（避開開著的 PR 在改的篇目），查核派給 Codex 唯讀子代。子代沙箱連不上網，改用網頁工具開頁。要改的原子我再用 curl 回原頁驗過。

〈台灣企業：中華電信〉40 個原子 12 處錯：持股寫成財政部與國發基金約 35%（實際是交通部 35.29%）、市值仍寫近兆元、439.9 萬寬頻接取被寫成 HiNet 用戶、碳中和目標與公司公告的 2045 淨零不符。〈台灣環境運動史〉40 個原子 17 處錯：反杜邦寫成 1982 年台大學生、阿瑪斯號差一年、1988 遊行寫上萬人（彙整資料約兩千）、吸管禁令晚寫兩年。兩篇都超過退回重寫門檻，本輪只止血，重寫登進 ARTICLE-INBOX，`lastVerified` 沒動。

刪掉兩個查無的具名對象：「彰化減煤大聯盟」與書目《反核運動與台灣社會》。後者的搜尋只有子代兩組加我一次網路搜尋，博客來那頁只回 367 字，不算正控制。若有人找到這本書，加回去即可。用被改掉的錯誤短語 grep 全庫中文，沒有兄弟篇同錯。

## 影子對賬

交接指名本席位的跨日那一半驗過了：run 53066064130（09:02 台北）以 08:00 前的 run 53054267014 為基準，增量重產 964 頁，跟全站不同的檔 0。本班的兩篇修正在 `4e5dbd767` 部署成功，正式站兩頁抽看到新內容。ar／fr 六頁舊檔，`d207831cac` 修過之後又紅了，那次修補的驗收沒過。Codex 子代重算分片，推出兩次紅燈時 ar 與 fr 的同片語言組合都換過，而增量判定沒有把分片成員當輸入。這是假說，我沒重驗，子代也沒拿到 log 與 artifact。報告在 `reports/incremental-shadow-arfr-2027-01-01.md`。

## 收官 checklist

| 檢查項                       | 狀態                                       |
| ---------------------------- | ------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                         |
| Timestamp 精確               | ✅                                         |
| Handoff 三態已審視           | ✅                                         |
| 兩篇文章 article-health      | ⚠️ hard=0，既有 warn（篇幅、缺圖、缺腳註） |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                  |

## Handoff 三態

繼承 `2027-01-01-023647-semiont-heartbeat`。沒列出的項目本班沒有重驗，仍照該檔：

- [x] ~~影子對賬台北 08:00 跨日那一半~~（run 53066064130，不同的檔 0）
- [x] ~~清掉工作樹 `20261231-heartbeat-1231`~~（gc 判乾淨，已移除）
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20270101-heartbeat-0101` 仍在（gc 判 6 小時內有動過），本班工作樹 `20270101-heartbeat-0101am` 一併清
- [ ] pending（收件：網站工程）影子 ar／fr 舊檔：先驗分片成員假說（`reports/incremental-shadow-arfr-2027-01-01.md`），下次紅燈前讓 artifact 留下那三個版面的全站 HTML
- [ ] pending（收件：哲宇）mouhouse 重新登入 issue #2687。`OBSERVER-QUEUE #181（待決，2027-01-05 起照 A）` 主 checkout 越落越遠
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，12-20 已到期）`：74 檔超過 50 檔紅線，預設欄指名該席位，心跳沒代做
- [ ] pending（收件：哲宇）issue #3051：`twmd-review-stock` 排程從沒建起來，要在 app 裡建

本班新 handoff：

- [ ] pending（收件：rewrite 班）中華電信與環境運動史退回重寫，ARTICLE-INBOX 2027-01-01 兩條
- [ ] pending（收件：twmd-babel-nightly）兩篇母稿改了事實，12 語要重翻。抽看持股機關、阿瑪斯年份、遊行人數有沒有帶過去

## Beat 5 — 反芻

子代回報說抓不到原頁，我沒有照單全收，也沒有整包丟掉，自己回去逐條打網址。那一步花得值：發布稿裡企客營收同時出現 24.1% 與 10.2% 兩個數字，只看子代的表不會知道它們指的東西在原文裡寫得多含糊。日記燈照舊不為熄燈補寫。

🧬

---

_v1.0 | 2027-01-01 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：三月未審初稿抽兩篇、兩篇都過退回門檻。_
