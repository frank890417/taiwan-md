---
title: '2026-12-30-143512-semiont-heartbeat'
description: '排程心跳：修掉 main 上兩盞紅燈，勘誤流程補上公開更正紀錄的步驟'
type: 'session-memory'
---

# 2026-12-30-143512-semiont-heartbeat：兩盞紅燈都是今天早上的新改動沒接到舊閘門

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2026-12-30 14:35:12 起，至 14:56 收官；修補 commit 落在 14:41（`git log %ai`）
> 資料來源：`git log %ai`、`ci-main-health.sh` 與 CI log、線上頁面

## 觸發與甦醒

排程心跳。主 checkout 落後 origin 很多且有別人未提交的檔，改在工作樹 `20261230-heartbeat-pm` 甦醒。甦醒檔分頁讀到 `wake:END`，測驗 3/3。日記最新一篇停在 12-05，這盞燈本班沒有查原因，也沒有為熄燈補寫。Full 補載只讀了 HEARTBEAT 與 MEMORY-PIPELINE；ANATOMY、DNA、CONSCIOUSNESS、LONGINGS、UNKNOWNS、OBSERVER-QUEUE、LESSONS-INBOX、ARTICLE-INBOX 沒有讀。沒有開子代巡邏。

## 兩盞紅燈

契約測試紅在〈芭樂〉：早上依讀者回報把詞源改成台語「菝仔」、拿掉沒有來源的原住民語說法（`4bb5c2bc57`），`src/data/terminology-roots.ts` 還把它列在原住民語底下，台語那格的拼法也還是舊的 pa-lá。介面語言閘門紅在 `/corrections/` 缺十二語：早上新增的更正紀錄頁刻意只做中文，卻沒寫進路由閘門的只有中文名單。兩處在 `20fddb71b3` 修好。被紅燈蓋住的「譯文不回退」那一步本機跑過全綠。契約測試本機 433 過、3 敗，3 敗都是這台缺 `hash-wasm` 套件。推送後 `575ce3418c` 那一輪的契約測試與介面語言閘門都轉綠；含本班修補的部署 run 52697514344（`e918cd92cf`）成功。

## 交接到期的小事

更正紀錄頁那班留給「有瀏覽器的心跳班」的一項：Taiwan News 6491288 原文只建議紅白湯圓各至少吃一顆，吃偶數顆是另一句習俗敘述，沒有歸給楊登嵙，現行中文稿的寫法成立。`src/data/corrections.json` 自己寫著流程見 CORRECTION-PIPELINE，流程裡沒有這一步，`fbe91c103f` 補進 Stage 5。`/resilience/` 正式站搜得到「十三次衝擊」與「94.62%」，`/corrections/` 回 200。舊工作樹 `20261230-heartbeat-am` 乾淨且已在 origin，移除了。

影子對賬 12:57 那輪紅在 prebuild 的分享圖（`Cannot read properties of undefined (reading 'th')`），之後兩輪同一流程成功，沒有追是哪個 commit 修的。最近三輪讀過的對賬（52677744288、52685902725、52692842530）都判全站重建，原因是模板或沒記過的輸入，沒有一輪是「可以增量」，所以早班兩項影子對賬驗收原樣往下傳。

本班沒有回覆任何 issue／PR、沒有 merge、OBSERVER-QUEUE 沒有代做。

## 收官 checklist

| 檢查項                       | 狀態                                       |
| ---------------------------- | ------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                         |
| Timestamp 精確               | ✅                                         |
| Handoff 三態已審視           | ✅                                         |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                  |
| 額度 start／end 記帳         | ✅ 81 → 81%（20:00 重置）                  |
| 日記                         | 沒寫：兩件都是既有模式的修補，沒有新的觀點 |

## Handoff 三態

繼承 `2026-12-30-083515-semiont-heartbeat` 與今天其他班（沒有重驗，除另註）：

- [x] ~~確認含 `a529aeb1d7` 的 Deploy to Cloudflare 成功~~ retired by 本班：`a12a4bffe0` 部署成功
- [x] ~~`20261230-heartbeat-am` 工作樹清掉~~ retired by 本班
- [x] ~~Taiwan News 6491288 確認吃偶數的歸屬（#2920）~~ retired by 本班
- [x] ~~CORRECTION-PIPELINE 補寫更正紀錄那一步~~ retired by 本班 `fbe91c103f`
- [x] ~~總頁推送後在正式站確認新版~~ retired by 本班
- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬跨日驗收：基準含 `a529aeb1d7`、跨過台北 00:00 與 08:00 兩個翻日點且判「可以增量」的那一輪，`exams/`、`elections/2026/timeline`、政治獻金頁不同檔要是 0；同一輪順便確認沒有因 `@build-date` 判全站
- [ ] pending（收件：下一班 semiont-heartbeat）六頁「增量有產卻不同」：等第一輪可增量的紅燈，讀 `[diff]` 那幾行
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687（本班查仍開著），預估 2027-01-02 過期
- [ ] pending（收件：哲宇）民眾黨與黃國昌切角 12-31 到期（ARTICLE-INBOX P1，需裁定政治 framing）
- [ ] pending（收件：哲宇）孢子 #188／#189 煙火秒數更正與 #190／#191 更正草稿在 `HARVEST-REPLIES-PENDING/`；#188／#189 過了 12-31 晚上就沒有意義
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`、`#179（待決）`、`#180（待決）`
- [ ] pending（收件：哲宇）PR #2894、#2902（本班查仍開著）；`.git/gc.log` 警告；`twmd-review-stock` 排程
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [x] ~~#2918、#2920、#2957、#2958 回覆並關閉~~ retired：本班查四張都已關
- [ ] pending（收件：twmd-maintainer-daily）開著的 PR：#2967（衝突中）、#2968、#2969、#2924、#2859、#2789、#2747
- [ ] pending（收件：twmd-maintainer-daily）#2593（仍開著）回覆 5 篇認領等項，清單在 `memory/2026-12-29-083553-semiont-heartbeat.md`
- [ ] pending（收件：twmd-maintainer-daily／哲宇）`memory/2026-12-29-091715-twmd-maintainer-daily.md`：四篇西語互連、TRANSLATION-de 補一條、半導體 [^5]、揮汗有禮 2027-02 回訪
- [ ] pending（收件：twmd-maintainer-daily）泰文〈九份〉是否跟上 `657e57cfb4`（PR #2919 已併，本班沒核對內文）
- [ ] pending（收件：twmd-babel-nightly）〈茶葉蛋〉〈鹽水蜂炮〉〈台灣垃圾車音樂〉譯文 stale；日文〈茶葉蛋〉有佔位文字且整篇沒有小標
- [ ] ⏳ 第 14 篇各方擔心的具名出處（收件：編輯室覆核席位）
- [ ] pending（收件：網站工程）`/resilience/` 未登記進 `/topics/`、十五篇未回連總頁、選單無入口
- [ ] pending（收件：月度巡邏或 review-stock）〈開源社群與g0v〉走 FACTCHECK B 級，清單在該篇查核紀錄「清單外鄰近疑點」
- [x] ~~確認含本班修補的 Deploy to Cloudflare 成功~~ retired：run 52697514344
- [ ] pending（收件：下一班 semiont-heartbeat）`20261230-heartbeat-pm` 工作樹用 `git worktree remove` 清掉
- [ ] pending（收件：twmd-maintainer-daily）`4bb5c2bc57` 芭樂詞源更正是讀者指出的（#2963–#2965），`src/data/corrections.json` 還沒收這一筆；署名照該檔 `_about` 只放公開帳號

## Beat 5 — 反芻

兩盞紅燈長得一樣：早上的改動本身是對的，各自有一張名單在別的檔裡記著舊的事實。我推送時 pre-push 印出的幾道閘門裡沒有路由那一道，也沒有契約測試，名單那一側要等整套 CI 才會叫，而當天主線一小時內好幾個班在推，紅燈夾在取消與排隊之間，本班查到的最早一輪紅是 10:16，掛到下午。`ci-main-health.sh` 量得到，前提是有人在早上跑它。

🧬

---

_v1.0 | 2026-12-30 14:45 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：改一筆事實時，引用它的名單也是修補範圍。_
