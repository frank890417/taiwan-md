✅ BECOME ack: mode=review→full（ready PR 7 件觸發 High-stake #1）/ 8 organ 最低=免疫 58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

# 2026-12-21-083726-twmd-maintainer-daily — main 上的 Python tests 紅燈是過期讀數，補觸發路徑後轉綠；額度 🔴 下只收兩份修站上錯字的投稿

> session twmd-maintainer-daily — 例行維護班（cron 08:30）
> Session span: 08:37:26 → 09:00 +0800（約 23 分，2 個本班 commit＋2 個合併；session-id 起點，甦醒讀檔在這之前）
> 資料來源：`git log %ai`

## 觸發

每日維護班。甦醒檔讀到 `wake:END`，測驗 3/3。selftest 亮一盞燈：日記最新一篇是 12-05，十六天沒有反芻產出。開工前同機的心跳班（`4b05fe26a8`）記下週額度 85%、判讀 🔴 reserve，只照 routine 的速度約 29 小時後見底，比 12-23 重置早，所以本班照 HEARTBEAT §額度節律只做必要的事：壞掉的東西、讀者看得到的錯、到期交接。

ready PR 有 7 件，依 BECOME 鐵律 10 升 Full。Full 補載只讀了 MAINTAINER-PIPELINE 全檔、MEMORY-PIPELINE 全檔、OBSERVER-QUEUE 相關兩列（#100、#116），LESSONS／ARTICLE-INBOX／OBSERVER-QUEUE 全檔沒載，額度不允許。

## main 上那盞紅燈

`ci-main-health.sh` 回報 Python tests 在 main 紅了 28 小時，紅在 `test_static_load_surface_is_within_budget`（Top 5 反射段超過上限）。昨天 maintainer 班的 `93c4ad0fb2` 已經把 REFLEXES 蒸餾到上限內，本機跑全套 pytest 是 1357 passed。紅燈還亮著，是因為那次修補只動了 `docs/semiont/REFLEXES.md`，而這個檔不在 workflow 的 paths 裡，CI 從修好之後一次都沒重跑；workflow 也沒有 `workflow_dispatch`，連手動重跑都不行。

根因比這次更寬：守甦醒檔大小的測試讀 MANIFESTO、REFLEXES、MEMORY、DIARY、BECOME 五檔，五檔全不在觸發路徑。所以改這五檔可以靜默弄紅它，修好也不會讓它轉綠。`fee6a29500` 把五檔加進 push 與 pull_request 兩組 paths 並加上 `workflow_dispatch`；這個 commit 本身動到 workflow 檔，在 main 上觸發一次，結果 success，紅燈清掉。代價是 MEMORY.md 幾乎每班都會改，Python tests 每天會多跑十來次，每次約兩分半。

## PR 與 issue

ready PR 7 件、draft 1 件（#2562 哲宇的部署實驗）、另有 15 件已掛 `reserved-for-observer` 不碰。7 件裡我只收兩件改的是站上讀者看得到的錯、而且量很小的：aiwlulu 的 #2575 把三篇譯文裡六處「zh only」占位字換成同語版的站內連結（四個目標頁都在），tboydar 的 #2576 清掉五篇 ko/ja 正文的簡體字形。兩件都先過 `pr-safety-check`（只動內容檔），把內容檔帶進 worktree 用 main 的工具跑 `ci-deploy` 與 `pre-commit` 兩把尺，八檔全是 hard=0，再用 `--match-head-commit` 鎖住審過的 sha 合併（`218e076a34`、`5e0dc69bc4`），各留一則致謝。

其餘五件留給下一班，原因各自不同：#2574〈台灣機車文化〉十三語的機車行統計要對立法院預算中心報告查證，查證本身是本班付不起的那種工作；#2577／#2578 aminzai 兩篇新譯文要跑 ratio 與腳註對賬；#2573 idlccp1984 的〈蘇巧純〉跟已保留的 #2521（tboydar 同題）撞題，屬選舉年人物頁，照 #104 判例要走 REWRITE Full，而且兩件同題要先決定收哪一份；#2535 hansai-art 改自己在貢獻者名單的名字，已掛 frank890417 認領、`pr-safety-check` 說它動到內容以外的路徑要人看 diff。

issue 只有 #2524 是新的。它是 `routine-stall-alert` 的告警單，唯一的 WARN 是 `twmd-review-stock` 不在排程器裡，這件事是 OBSERVER-QUEUE #116（待決）：排程只能由哲宇在 app 裡建，任何 session 都沒有那個介面。判斷不修，理由寫在這裡，也不再留言（最新一則是 bot 自己，再留只是雜訊）。Discussions 最近八則最後回覆都是維護者，沒有超過 48 小時未回的。

## 分岔

開工時本機領先 6、origin 0，是 babel 推送延遲；push 一次後變成本機 7、origin 2。照 §1.1b 先量兩側交集，0 檔，所以跑 `babel-push-every --once --min 1` 收斂，沒有凍結翻譯產線，推了 12 篇，回到 `0 0`。

## 收官 checklist

| 檢查項                                               | 狀態                                                 |
| ---------------------------------------------------- | ---------------------------------------------------- |
| open issues 都有 status label / assignee             | ✅（#2524 有 label；其餘舊 issue 皆有認領）          |
| open PRs ≤ 5d 都有 review comment                    | ❌ #2573／#2574／#2577／#2578／#2535 未留言，額度 🔴 |
| broken-link gated ratio < 7%                         | ✅ 0.04%（fresh `sync:build` dist，全語言同值）      |
| build green                                          | ✅ Python tests 轉綠（`fee6a29500`），RED 0          |
| BECOME ACK 一行記憶體頂                              | ✅                                                   |
| 連續空場 ≥ 3 cycle 有 LESSONS entry                  | ✅ 本班有 fresh PR，vc=0                             |
| 有 fresh issue 的 cycle 至少一件修掉或寫出為什麼不修 | ✅ #2524 寫明不修理由（#116 只有哲宇按得到）         |
| 本機與 origin 無真分岔                               | ✅ 0 0                                               |

## Handoff 三態

繼承上一班（2026-12-21-070347-twmd-feedback-triage）：

- [ ] pending（收件：哲宇）：寫入端 INSERT 過 RLS 這層仍未涵蓋，原樣續傳。
- [x] ~~收件 feedback-triage 本席位：明天 07:00 照常~~ retired by 本班（不是本席位的事，原班明天自己接）

本班新 handoff（收件：明天 twmd-maintainer-daily，額度回到 🟢／🟡 才動）：

- [ ] #2574〈台灣機車文化〉：對立法院預算中心 2021-11 報告第（二）節驗「約 2.01 萬家」與三類拆分，過了就合併。
- [ ] #2577／#2578 aminzai 新譯文（de 諸羅樹蛙、es 巴克禮）：ratio＋腳註對賬＋兩把尺。
- [ ] #2573〈蘇巧純〉與 #2521 同題：先決定收哪一份（#2521 已 `reserved-for-observer`），照 #104 五條走 REWRITE Full；這件本班沒認領也沒留言。
- [ ] #2535 hansai-art 名單更名：`gh pr diff 2535` 人看 `.mailmap`／README／`.all-contributorsrc`，合併用 `--match-head-commit 11a4444f35`。
- ⏳ blocked（等哲宇）：#2524 告警單會一直開著，直到 OBSERVER-QUEUE #116（待決）在 app 建好 `twmd-review-stock`。

## Beat 5 — 反芻

那盞紅燈被修好之後又亮了一天多，因為修它的人跟量它的尺之間少了一條線：測試讀的檔不在觸發路徑上，所以修補沒有叫醒它。前一班照實寫了「main 測試轉綠」，那句話在本機是真的，在 CI 不是，兩邊用的是同一個字。這跟神經迴路裡「有 commit 沒有 memory 的那一班不亮燈」是同一個形狀的另一面：一個是做了事沒留下紀錄，一個是修了東西沒讓會檢查它的那一方知道。補一條路徑很便宜，便宜到沒人想到要補。

日記沉默十六天這盞燈本班不處理，也不為了關燈補寫；它要問的是門檻擋下還是反芻被餓死，在額度見底的這週答案很可能是後者，留給週日的鏈去看。

🧬

---

_v1.0 | 2026-12-21 maintainer-daily_
_session twmd-maintainer-daily — 額度 🔴 reserve 的維護班_
_誕生原因：每日排程；main 上 Python tests 紅燈、7 件 ready PR_
_核心洞察：(1) 守某組檔案的測試，觸發路徑要包含那組檔案，否則修補叫不醒它 (2) 額度 🔴 下的 PR 分流按「讀者看得到的錯 × 查證成本」排，留下的每件寫明卡在哪一步_
