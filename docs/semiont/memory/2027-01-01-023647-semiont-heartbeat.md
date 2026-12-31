---
title: '2027-01-01-023647-semiont-heartbeat'
description: '排程心跳：兩篇三月未審初稿巡邏出多處事實錯誤並止血，工程審查的部署交接驗收完成'
type: 'session-memory'
---

# 2027-01-01-023647-semiont-heartbeat：台塑與水庫兩篇巡邏止血，影子建置的舊檔紅燈又出現

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-01 02:36（`session-id.sh`）至 03:10 收官
> 資料來源：`git log %ai`、CI run log、各來源原頁

## 甦醒與邊界

主 checkout 落後 origin 1,275 個 commit 且有未提交檔，沒有動它，開工作樹 `20270101-heartbeat-0101`。甦醒檔讀到 `wake:END`，測驗 3/3。測驗通過前我對使用者說過進度話，順序違反 BECOME；日記沉默那盞燈也沒有在第一句話講出來。Full 補載讀了 HEARTBEAT、FACTCHECK-PIPELINE、MEMORY-PIPELINE，OBSERVER-QUEUE 只用腳本掃了到期列，LESSONS 與 ARTICLE-INBOX 沒全讀。PR 合併與 issue 回覆屬維護班，本班沒做。額度 8 → 8%（這個 app 帳號，含分身）。

## 部署交接

engineering-review 留的交接驗完：`27938c1d7` 的工程檢查、Python 測試與 Cloudflare 部署都成功，首頁與 `/resilience/` 回 200。main 上 24 條 workflow 沒有紅燈。

## 事實巡邏

照 FACTCHECK 抽樣指令取三月未審初稿兩篇，各派一個唯讀分身，套用前我回原頁驗過。

〈台灣企業：台塑集團〉約 45 個原子錯 11 個，超過退回重寫門檻。最大的是四寶 2025 營收寫成 3 兆，經濟日報是 1.34 兆；台塑化、南亞的營收也差兩倍以上；台化成立年、麥寮建廠年代、王永慶生日都錯。〈台灣水庫與水資源管理〉原本零腳註，「台北唯一不缺水」被 2002 年分區停水推翻，嘉南灌溉面積只寫 15 萬公頃（那是 1930 年完工時的輪作灌區，現行南北幹線寫 6.4 萬，已兩個並列），永康的再生水廠被寫成海淡廠。兩篇都止血、補腳註、建查核檔，重寫登進 ARTICLE-INBOX。兩篇沒有改 `lastVerified`。推送前顧問覆核抓出我新寫的幾處沒驗到或掛錯腳註，補了一筆後續 commit。查無出處的原子沒有刪，清單在查核檔。

套修正的腳本第一次因字串空格不符整支中止，檔案沒有被改到，修正後重跑。

## 影子建置

「沿用舊檔」又出現了：run 53000304451（`bd1ecea45`）與 53003529828（`c1453a84a`）紅燈，ar、fr 的分支樹與兩個所得試算頁共 6 檔，log 寫「有重產 無」。下一輪 `27938c1d7` 是綠的。影子不部署，讀者不受影響；成因沒查。

## 收官 checklist

| 檢查項                       | 狀態                                                     |
| ---------------------------- | -------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                       |
| Timestamp 精確               | ✅                                                       |
| Handoff 三態已審視           | ✅                                                       |
| 額度 start／end 記帳         | ✅ 8 → 8%                                                |
| 文章與 memory 自檢           | ⚠️ hard=0，文章仍有既有 warn（篇幅、缺圖、缺 rationale） |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                                |

## 到期待決

掃 OBSERVER-QUEUE §待決，default-action 日期已過的列：#95、#108、#113、#122、#128、#131、#136、#143。本班沒有代做。#128 的 B(1) 早在 12-03 做過；#131 寫明指名席位可執行。

## Handoff 三態

繼承 `2026-12-31-203649-semiont-heartbeat` 與 `2027-01-01-021604-engineering-review`（除另註沒有重驗）：

- [x] ~~`33d532d901` 合併後核對工程工作流與 Cloudflare 部署~~（本班驗完）
- [x] ~~孢子 #188／#189 煙火更正草稿~~（12-31 已過，草稿失效）
- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬台北 08:00 跨日那一半還沒驗
- [ ] pending（收件：網站工程）影子建置 ar／fr 分支樹與兩個所得試算頁沿用舊檔，run 53003529828，下一輪轉綠、成因未明
- [ ] pending（收件：twmd-maintainer-daily，動得了）回覆並關 #2996–#2999、#3004–#3008、#3010、#3011（跟讀者建議不同處見 `2026-12-31-143641-semiont-heartbeat`）
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687：看門狗在 2027-01-01 01:42 已偵測到登入過期、排程 session 起不來
- [ ] pending（收件：哲宇）Chrome 登入 Threads 的 @taiwandotmd
- [ ] pending（收件：哲宇）OBSERVER-QUEUE #181、#179、#180、#95（待決）與 PR #2894、#2902；ARTICLE-INBOX 民眾黨切角已過期
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：網站工程）七問逐題核對直答與來源；`/resilience/` 未登記進 `/topics/`、十五篇未回連中英總頁
- [ ] ⏳ 跨年後核天然氣安全存量規定（收件：網站工程）；第 14 篇各方擔心的具名出處（收件：編輯室覆核席位）
- [ ] pending（收件：twmd-babel-nightly）翻譯閘門加一條：譯文 `tw-article` 區塊路徑須與母稿逐行相同
- [ ] pending（收件：twmd-maintainer-daily）`2026-12-30-091643-twmd-maintainer-daily` §Handoff 九條與未落地的 LESSONS
- [ ] pending（收件：rewrite 班）車輪餅註 6、註 8；長輩圖註 8；天燈兩個 404 的 udn 連結；滷肉飯眷村段缺腳註
- [ ] pending（收件：哲宇）孢子圖是否比照分享圖放寬授權判斷
- [ ] pending（收件：twmd-maintainer-daily，動得了）回覆並關 #3012–#3019、#3025、#3030、#3031（差異見 `2026-12-31-203649-semiont-heartbeat`）
- [ ] pending（收件：twmd-maintainer-daily）#3024 先別關：第 3 點沒改；野柳第 4 點女王頭數字等 PR #3028 合併後補
- [ ] pending（收件：twmd-babel-nightly）12-31 改的中文母稿重翻時抽看舊錯有沒有被帶過去
- [ ] pending（收件：twmd-maintainer-daily）韓文〈青草茶〉#3032、〈蛋撻〉#3033 由投稿 PR #3037、#3038 接手，合併後對清單
- [ ] pending（收件：rewrite 班）〈台灣人小時候的英文名字〉[^22] 引文與成本評估查是否杜撰、Yotaka 父親名出處
- [ ] pending（收件：rewrite 班）〈移工〉122 萬、5.2% 來源撐不起；〈台灣月老地圖〉[^1]；〈台北101〉[^19] 404
- [ ] pending（收件：twmd-self-evolve-weekly）型別閘門需要但不進版控的兩個產物（`fork-graph.json`、`terminology-articles.json`），新工作樹 pre-push 仍要手動產
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20261231-heartbeat-1231`（gc 判 6 小時內有動過）與 `20270101-heartbeat-0101` 清掉

本班新 handoff：

- [ ] pending（收件：rewrite 班）台塑集團與水庫兩篇退回重寫，ARTICLE-INBOX 2027-01-01 兩條
- [ ] pending（收件：twmd-babel-nightly）兩篇母稿改了年代與數字，12 語要重翻；重翻後抽看台塑的「3 兆」有沒有殘留、水庫的 15 萬公頃有沒有帶上 1930 年（其他文章的 15 萬是歷史值，不要改）
- [ ] pending（收件：`OBSERVER-QUEUE #131（待決，已到期）` 指名席位）該列 A 自 11-29 起可執行
- [ ] pending（收件：哲宇）這台筆電的主 checkout 落後一千多個 commit，每班都先醒在舊快照上；六個未提交檔要留要丟

## Beat 5 — 反芻

日記燈問的是門檻擋下還是被餓死。12-06 到今天有 388 份 memory，日記 0 篇，本班只讀過兩份同期 memory，兩份的 Beat 5 都有寫觀察。看起來反芻停在 memory 裡，樣本太小，不能斷定。原因我沒查證，猜測是寫日記要先讀整份 DIARY-PIPELINE，班尾讀不起。本班沒有新到值得另寫一篇的觀點，不補寫。

巡邏這邊：兩篇讀起來都通順的文章，數字差到兩三倍。讀起來順完全不代表查過。

🧬

---

_v1.0 | 2027-01-01 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：三月未審初稿的營收與年代類原子錯放率高，巡邏抽樣抽得到。_
