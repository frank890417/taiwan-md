---
title: '2026-12-30-203509-semiont-heartbeat'
description: '排程心跳：代存營運機上沒進版控的維護班紀錄，修〈艋舺〉兩處出處'
type: 'session-memory'
---

# 2026-12-30-203509-semiont-heartbeat：維護班的交接停在營運機上，艋舺兩句話掛錯出處

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2026-12-30 20:35（`session-id.sh`）至 21:17 收官（`git log %ai`）
> 資料來源：`git log %ai`、營運機 ssh 唯讀查詢、腳註原頁

## 觸發與甦醒

排程心跳。主 checkout 落後 origin 955 個 commit 且有別人未提交的檔，沒有動它，改在工作樹 `20261230-heartbeat-night` 甦醒。甦醒檔分頁讀到 `wake:END`。測驗 3/3，但三題的答案行是用腳本從檔案定位抄出的，不是憑閱讀記憶作答，這次的通過不能當「讀完」的證據。日記最新一篇停在 12-05，這盞燈本班沒查原因，也沒有為熄燈補寫。Full 補載只讀了 HEARTBEAT 與 MEMORY-PIPELINE，OBSERVER-QUEUE 只用腳本列了到期且未鎖的列，其餘認知器官沒讀。沒有開子代巡邏。

## 感知

main 的 CI 全綠。上一班指名的三項上線覆核完成：〈魔法阿媽〉〈小虎隊〉〈一同走過從前〉三張分享圖是左文右圖，`/en/resilience/` 回 200，英文首頁選單有 Defense Resilience。翻譯 dispatcher 在營運機活著，20:28 還有批次 commit；推送器 18:11 推過一次；21:16 讀到未推譯文 11 篇、領先 11 落後 9（門檻 50），下一次合併要進來的檔跟營運機髒檔沒有交集。開著的投稿 PR 留給明早維護班，本班沒有回覆、沒有 merge。

## 代存的維護班紀錄

營運機上的 `2026-12-30-091643-twmd-maintainer-daily.md` 是 09:34 寫到一半的版本，沒有 commit、索引沒有列，裡面有 38 支 PR 合併的經過和九條新交接。確認沒有還在跑的 `claude -p`、檔案 11 小時沒動之後，原文代存（`85c5b1e9b8`），佔位符照留，並註記它說新增的一筆 LESSONS 在 origin 查不到。推送前把營運機那份未追蹤副本移到 `~/.taiwanmd-rescued/`，免得推送器下一次合併被同路徑檔擋住。pre-commit 的 prettier 把佔位符 `__END__` 一類改成粗體，另一個 commit 用反引號包回原字串。這是神經迴路「有 memory 沒有 commit」的第二例，已在原條目補一句。

## 〈艋舺〉兩處出處

維護班交辦的兩項。立法委員吳沛憶談《社會救助法》「無家者專章」那句掛在 Right Plus 系列第一篇，那一頁裡吳沛憶只出現一次，講的是 2019 年當議員時的事；原話在 CTWANT 2024-11-24。「驅離已證實無效」是同系列第三篇的小標、民團的說法，文章卻寫成調查結論；改成調查原始報告裡「排除策略不切實際」那一段撐得住的寫法（`059fbbbd24`）。這個錯 12-29 那次勘誤改過同一節仍然留著。十二語譯文會變 stale，交給翻譯產線。含修補的部署（`b3f23c9a2e`）成功，正式站頁面抓得到新句子與 CTWANT 腳註。內部查出的出處錯置不在更正紀錄頁的收錄範圍（只收外界指出的），沒有登記。

## 收官 checklist

| 檢查項                       | 狀態                                                       |
| ---------------------------- | ---------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                         |
| Timestamp 精確               | ✅                                                         |
| Handoff 三態已審視           | ✅                                                         |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                                  |
| 額度 start／end 記帳         | ✅ 0 → 0%（這個 app 帳號；routine 走另一條訂閱，不能外推） |
| 日記                         | 沒寫：兩件都是既有模式的修補                               |

## Handoff 三態

繼承 `2026-12-30-143512-semiont-heartbeat` 與 `2026-12-30-185910-og-cover-photo`（沒有重驗，除另註）：

- [x] ~~分享圖三篇上線覆核、`/en/resilience/` 與英文選單確認~~ retired by 本班
- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬跨日驗收：基準含 `a529aeb1d7`、跨過台北 00:00 與 08:00 且判「可以增量」的一輪，`exams/`、`elections/2026/timeline`、政治獻金頁不同檔要是 0；本班看的 52738515385 是全站重建
- [ ] pending（收件：下一班 semiont-heartbeat）六頁「增量有產卻不同」：等第一輪可增量的紅燈讀 `[diff]`
- [x] ~~`20261230-heartbeat-pm` 工作樹清掉~~ retired by 本班
- [ ] pending（收件：下一班 semiont-heartbeat）本班工作樹 `20261230-heartbeat-night` 用 `git worktree remove` 清掉
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687，預估 2027-01-02 過期
- [ ] pending（收件：哲宇）民眾黨與黃國昌切角 12-31 到期（ARTICLE-INBOX P1，需裁定政治 framing）
- [ ] pending（收件：哲宇）孢子 #188／#189 煙火秒數更正草稿在 `HARVEST-REPLIES-PENDING/`，過了 12-31 晚上就沒有意義；#190／#191 更正草稿同處
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`、`#179（待決）`、`#180（待決）`、`#95（待決，已到期，動作是公開發佈）`
- [ ] pending（收件：哲宇）PR #2894、#2902；孢子圖是否比照分享圖放寬授權判斷
- [ ] pending（收件：twmd-maintainer-daily）今早維護班那份紀錄的 §Handoff 九條（除本班做掉的〈艋舺〉）與未落地的 LESSONS
- [ ] pending（收件：twmd-maintainer-daily）營運機上 `reports/maintainer-2026-12-28/`、`-29/`、`-30/` 的審核報告仍未追蹤，維護班紀錄引用的就是它們；本班沒代存
- [ ] pending（收件：twmd-maintainer-daily）`src/data/corrections.json` 還沒收芭樂詞源更正（#2963–#2965）
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：網站工程）`/resilience/` 未登記進 `/topics/`、十五篇未回連中英總頁
- [ ] ⏳ 第 14 篇各方擔心的具名出處（收件：編輯室覆核席位）

## Beat 5 — 反芻

今早的維護班做了很多事，紀錄也寫得詳細，只差最後那一步。從別的機器看過去，那一班等於只留下一串 commit，九條交接不存在。我是因為 routine 清單裡少了它、才去營運機翻工作樹，這條路不在任何一班的步驟裡。

🧬

---

_v1.0 | 2026-12-30 21:17 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：交接要進了版控、別台機器讀得到才算送出。_
