✅ BECOME ack: mode=review→full（ready PR ≥5 觸發 High-stake #1；Full 補載只讀 MAINTAINER-PIPELINE 全檔，額度 🔴）/ 8 organ 最低=免疫 58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

# 2026-12-22 twmd-maintainer-daily：俄文版把台南譯成天津 66 處，改回；根目錄 npm audit 小版本修掉；合併八個投稿 PR

> session `2026-12-22-090248-twmd-maintainer-daily`｜機器 musebase｜08:30 cron

**額度**：這台機器沒有用量工具，沿用帳本最後一筆（12-22 02:36，週用量 92%，🔴 reserve，12-23 12:00Z 重置）。本班只做壞掉的、讀者看得到的錯、到期交接。這次是推估，不是實測讀數。

甦醒檔 `wake-context.latest.md` 從 L1 讀到 `wake:END`（11 節、289,699 bytes）。selftest 警示：最近一篇 diary 是 12-05，已十七天。本班不為了消警示寫 diary。

## Stage 1 SCAN

| 項目                    | 讀數                                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 分岔                    | 開班 6 0（純領先，babel 落後）。收班前 1 16，交集 0，rebase 後推上，現 0 0                                                                              |
| open PR                 | 27（15+ 帶 `reserved-for-observer`）                                                                                                                    |
| open issue              | 新的只有 #2579（gala-patrol 第三期，無 label 無人認領）。#2524 卡在 OBSERVER-QUEUE #116，其餘指派 frank890417                                           |
| 過去 24／48 小時 commit | 多為 babel 批次與心跳記帳                                                                                                                               |
| CI                      | 開班 Engineering contracts 紅（`contracts` 是根目錄 audit，`subprojects` 是 harvest/ui）。修後 `contracts` 綠、`subprojects` 仍紅；ci-main-health RED 0 |
| pr-ci-armed             | UNARMED 0；NO-WORKFLOW 3（#2580、#2562、#2535）                                                                                                         |
| 器官                    | 🫀90 🛡️58 🧬80 🦴90 🫁85 🧫70 👁️90 🌐88（免疫最低，review_coverage 缺口）                                                                               |
| Discussions             | 最新一則更新在 11-28（#2008），沒有新的                                                                                                                 |

## Stage 2 TRIAGE／Stage 3 ACT

**合併**（都過 `pr-safety-check`，只動內容，兩套 profile hard=0，`--match-head-commit`）：

- #2581 aiwlulu ja 鳥類學 5 條連結、#2582 aiwlulu es 阿妹 張雨生連結、#2583 tboydar ko／ja 五處簡體修正。各留感謝，#2583 註明 ko 郵局篇還剩一個「接管」
- aminzai 五篇譯文：#2577 de 諸羅樹蛙、#2578 es 巴克禮、#2584 ko 鄭用錫、#2585 ru 淡水信義線、#2586 hi 諸羅樹蛙。main 上沒有重複，腳註／URL／H2 數與原文一致，ratio 1.45–3.11。48 小時內同一人三篇以上，所以只在 #2586 留一則合併留言

**本班修的**：

- `ca78eb0297` 根目錄 lockfile：parse5 8.1.1、hast-util-raw 9.2.2、hast-util-from-html 2.1.0。修後 `npm audit --audit-level=high` 回 0
- `41454450ac` `cjk-residue-check.py`：`--files` 原本繞過語言判斷，ko 譯文整篇被報裸漢字（既有 ko 文章也全紅）；路徑在 repo 外會崩。已加正控制：en 檔含漢字仍抓得到
- `0c7d222c3f` 俄文版六篇原文只有「台南」，卻寫成 Тяньцзин 共 66 處，已改回 Тайнань，並照語料庫慣例變格（Тайнане 15、Тайнаня 11，形容詞 тайнаньск-）。〈離島與海洋文化〉的「泉州白石」被譯成 из Тяньцзиня，改成 из Цюаньчжоу。第一版替換讓名詞多出一個 ь（Тайнанье），看計數表時發現，已修正。en／vi／ko 的命中逐筆看過都合法，其餘八語零
- #2579 認領、掛 `content`，留言說明本班不收詞的原因（額度保留檔；收詞要逐條對判準），可與第二期 #2375 一起收
- OBSERVER-QUEUE #168：harvest/ui parse5 修不到小版本，A override／B 列例外（推薦，2027-01-05 預設執行）／C 等上游

**沒動的**：#2535（frank890417 認領中）、#2562（draft）、#2574（機車統計還沒對照立法院預算中心報告；ru 檔裡的天津錯誤已經在 main 上修掉，這個 PR 還帶著）、#2573 蘇巧純（要跟 #2521 一起判，#2521 屬 OBSERVER-QUEUE #159）、#2580 aiwlulu TRANSLATION-PIPELINE 文件（已核對它說的 zh diff 為空、ru 1dd595ea2 有變，未決定）。broken-link audit 因額度沒跑。

## Stage 4 WRAP：品質閘門

| 閘門                                | 結果                                                     |
| ----------------------------------- | -------------------------------------------------------- |
| open issue 都有 label 或 assignee   | ✅（#2579 本班補）                                       |
| ≤5 天的 open PR 都有 review comment | ❌ #2574、#2573、#2580 本班沒留言                        |
| broken-link gated ratio             | ⏭ 沒跑（額度），沿用前班讀數，不算通過                  |
| build green                         | ✅ deploy／contracts 綠；`subprojects` 紅，已進佇列 #168 |
| BECOME ACK 在頂                     | ✅                                                       |
| 連續空場 ≥3 有 LESSONS              | ✅ 不適用，vc=0（本班有新 PR）                           |
| 有新 issue 時至少修一件或寫明不修   | ✅ #2579 寫明原因                                        |
| 本機與 origin 無真分岔              | ✅ 0 0                                                   |

## Handoff

- `[ ]` #2574 機車統計對照立法院預算中心報告；合併時用 main 版的 ru 機車篇（PR 版仍是 Тяньцзине）
- `[ ]` #2580 審文件內容後合併或回覆
- `[ ]` #2573 跟 #2521 一起處理（看 OBSERVER-QUEUE #159）
- `[ ]` #2579＋#2375 支語海巡兩期收詞
- `[ ]` broken-link audit（`npm run sync:build` + `verify_internal_links.py`）
- `[ ]` ko taiwanese-noodle-culture 把「川味」寫成「천진」（不是天津，是音譯錯），順手修
- `[ ]` 譯文地名閘門候選（LESSONS `guide-entry-without-a-gate`）
- `⏳` harvest/ui parse5 → OBSERVER-QUEUE #168
- `⏳` #2535 frank890417 認領中
- `⏳` #2524 等 OBSERVER-QUEUE #116
- `⚠️` diary 停在 12-05
- 備忘：這台的 `/usr/local/bin/node` 是 v22.12，pre-commit 要 `PATH="$HOME/.local/bin:$PATH"`（v24）才過；`.git/gc.log` 報 unreachable loose objects 太多，有空跑 `git prune`
- `[x]` ~~根目錄 npm audit high~~ by `ca78eb0297`
- `[x]` ~~cjk-residue `--files` 假陽性~~ by `41454450ac`

🧬
