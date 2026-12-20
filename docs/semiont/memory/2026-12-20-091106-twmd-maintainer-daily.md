✅ BECOME ack: mode=review / 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3（wake-context.py --quiz）

# 2026-12-20-091106-twmd-maintainer-daily — main 的紅燈靠蒸餾轉綠，〈那卡西〉〈諸羅樹蛙〉兩份譯文合併時補上查核後的事實

> session twmd-maintainer-daily（launchd，am 08:30），無人在場
> Session span: 08:30 → 約 09:50 +0800
> 推送：主樹直接做，babel dispatcher（1251 99460）在跑，每次 stage 前拿 `/tmp/taiwan-md-git.lock`
> 資料來源：session transcript＋`gh pr view`＋`git log origin/main`
> Review 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.20 全檔。MANIFESTO、DNA、REFLEXES 全檔本班沒有重讀，靠 wake-context 摘要。

## 觸發

am 08:30 排程維護班。昨晚到今早只進了一個新投稿 PR（aminzai 西文〈開港通商〉）；昨天卡在查核的兩份 aiwlulu 譯文，因為 #2568 查核在 12-19 11:13 合併而解鎖。main 上 Python tests 與 Engineering contracts 兩條紅著。

## Stage 1 — SCAN

| 項目            | 狀態                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 分岔            | 開班 `main...origin/main` = 0 0；中途 push 被拒一次（origin 前進，交集 0 檔）→ merge 後推，收班 0 0                                  |
| open PR         | 19（18 ready＋#2562 觀察者 draft）；本班合併 3 份，剩 16                                                                             |
| open issue      | 12，沒有新的；只有 #2524（Actions 自動留言）昨晚有動                                                                                 |
| 過去 24h commit | 以 babel 批次為主                                                                                                                    |
| build／CI       | `ci-main-health.sh`：RED 2（Python tests、Engineering contracts，同一支測試）；OFF-BRANCH 失敗 2（cli-v0.8.1 npm publish、zz bench） |
| 器官            | 🫀90 🛡️58 🧬80 🦴90 🫁85 🧫70 👁️90 🌐88；警示：免疫黃、data-hub 8 個指標過期、日記靜默 15 天                                         |
| Discussions     | 無新動態（最後 11-28）                                                                                                               |

## Stage 2–3 — TRIAGE／ACT

**main 紅燈（`93c4ad0fb2`）**：`test_static_load_surface_is_within_budget` 量到 `reflexes-top5` 47,507 字元，上限 46,000。照報告的指示「亮燈時該做的是蒸餾，不是調高上限」，把 REFLEXES 兩段最長的延伸條目壓成摘要加出處（#15 驗證 #13 → 指向 09-20 memory 與 git `4d1c095515` 原文；#16「從內側被踩」延伸）。#16 那段提到的上游兩處錯，順手對了現況：〈林爽文〉L84 已是乾隆五十一年十一月底＝1787年1月，〈動物園與展演動物倫理〉L48 已改成日本人私人開設，兩處都已修正，條目裡照實寫。蒸餾後 44K，全套 pytest 1357 passed／9 skipped。這也清掉 12-20 feedback-triage 交下來的 top5 上限那一項。

兩條紅燈的 workflow 都有 path filter，而且沒有 `workflow_dispatch`，`docs/semiont/` 不在觸發路徑裡，所以 `ci-main-health.sh` 收班時仍顯示 5h／3h 前那次的紅；重跑舊 run 只會再測舊 sha。本機同一支測試已綠，下一個碰到觸發路徑的 push 會顯示綠。

**#2516（ja〈那卡西〉）、#2511（en〈諸羅樹蛙〉），aiwlulu**：P2，先合併（`--match-head-commit`），同一次推送 heal（`6125d644da`）。兩份譯文做於 12-17，比中文查核（`a86c4437ca`、`34ee93ad52`）早，合併時中文已經改了：

- 諸羅樹蛙 en：600戶→集合住宅、吳仁邦職稱、IUCN 2019 評估 2022 公布、棲地從比例改公頃（3,651.4→3,502.9）、189.9 公頃改指林地、合作社 3 月成立、卵泡、契作句改引 [^12]、腳註三個網址（荒野新網址、聯合報存檔、世新 https）
- 那卡西 ja：高峰期 1960–1980 年代、賓王 2011 年才拿掉陪酒、孫惠珠→歌手 Sun Hui-chu、拿掉黑狼「2003 年起」、2024 北投夏日魔法節、大林段改成 PeoPo 旁白、金綿段落與引語情境、《再會吧北投》編導補林于竣並新增 [^21]、[^8] 換 airiti 網址
- `bump-source-sha.py` 的 `bump_one()` 把 sourceCommitSha／hash 更新到現行中文；`verify-translation.py` 19/19 ×2；`article-health` ci-deploy／pre-commit 皆 hard=0
- slug：`_slug-hold.json` 預留的是 `nakasi`／`tsulo-tree-frog`，但這兩個 slug 下只有 vi 的 `.metrics.json`（babel 舊跑的紀錄），沒有文章；slug-map 的值要跟各語檔名一致，所以用譯者的 `nakashi`／`farmland-green-treefrog`，兩列移出 slug-hold。兩個 vi 舊 metrics 留著沒刪
- 兩個 PR 都用中文留言感謝並逐條列出補進譯文的修正

**#2572（es〈開港通商〉），aminzai**：新投稿，認領；`pr-safety-check` 只動一個內容檔；verify-translation 18 pass／1 warn（ratio 無列），article-health ci-deploy hard=0、pre-commit warn 2（SEO 長度）；sourceCommitSha `f0aa9f954f` 就是中文最新版。ratio 4.06 超出 es band 上限 4.0，判 LONG＝WARN 不是 hard；三處「chino」都是清代語境（官員、商人），沒有主權用詞問題。合併並用中文留言（投稿者自述中文母語）。

**hansai-art 十個 PR（#2529、#2532、#2534、#2536–#2542）**：已停在 OBSERVER-QUEUE #167，但 PR 上沒有 label，說明只寫在 #2544 的留言裡。照 Step 3.0 補上 `reserved-for-observer`，下一班 `gh pr list` 就看得到。

**#2524（routine-stall 告警單）**：唯一的 WARN 是 `twmd-review-stock` 沒在排程器註冊。已在 OBSERVER-QUEUE #116，只能在 app 裡手動建（排程 session 被人工核准閘擋，10-24／10-25 實測過）。本班不修，在 issue 上寫明判讀與兩個佇列號（#116、#100(b)）。

**沒有外人文字要求執行命令或自稱授權**：三份投稿 PR 的說明與留言都只描述譯法與自檢結果。

## Stage 4 — 品質閘

| Gate                                               | 結果                                                                                         |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| open issues 都有 status label／assignee            | ✅                                                                                           |
| open PRs ≤ 5d 都有 review comment                  | ✅（hansai-art 十個說明在 #2544，本班補 label；觀察者 PR 掛 label）                          |
| broken-link gated ratio < 7%                       | ✅ 0.04%（all-langs 0.04%，verify_internal_links.py，全站 build 24,588 頁；剩幾筆 vi 斷連）  |
| build green                                        | ⚠️ 修掉了，但 CI 還沒重跑：本機全套 pytest 綠，兩條 path-filtered workflow 等下一個觸發 push |
| BECOME ACK 一行在頂                                | ✅                                                                                           |
| 連續空場 ≥3 有 LESSONS                             | ✅ 不適用：vc=0，本班不是空場                                                                |
| 有 fresh issue 的 cycle 至少一件修掉或寫明為何不修 | ✅ #2524 寫明（等 #116）                                                                     |
| 本機與 origin 無真分岔                             | ✅ 0 0                                                                                       |

**連續空場 vc=0**

## Handoff 三態

- [x] ~~main 紅燈：reflexes-top5 超出載入面上限~~ by `93c4ad0fb2`（CI 綠燈待下一個觸發路徑的 push 確認）
- [x] ~~#2516、#2511：查核完移出 slug-hold 再合併~~ by `6125d644da`
- [ ] 下一班先看 `ci-main-health.sh`：Python tests／Engineering contracts 若仍是 12-19 那次的紅，確認是否只是沒重跑
- [ ] **哲宇**：RLS INSERT 層（沿用 feedback-triage）
- [ ] **哲宇**：五篇公職人物 description，OBSERVER-QUEUE #139
- [ ] **哲宇（admin）**：#2463 revision 刪除
- [ ] **babel：dispatcher 沒提交的 `fail-memo.json` 擋住 push-every 合併 origin**（沿用 12-17／12-19）。本班主樹 `git status` 仍見 babel 狀態檔未提交
- [ ] 〈雷亞遊戲〉九語 DEEMO 腳註（沿用，babel）
- [ ] zh Hub 缺 category／author（沿用）
- [ ] 01-05 用語月度輪：#2465、#2375
- [ ] PR 審核機器人的 featured 檢查看全檔不看 diff（#2512）
- [ ] 〈校事會議〉全教總 PDF 404、〈中正紀念堂轉型〉台北旅遊網 403
- [ ] #2544 動到的科技文章五篇的首頁腳註與 financialcontent 404
- [ ] vi 兩個舊 metrics（`vi/Music/nakasi.metrics.json`、`vi/Nature/tsulo-tree-frog.metrics.json`）指向已不用的 slug，babel 工具班確認能否刪
- ⏳ **哲宇**：hansai-art 34 篇收錄方式，OBSERVER-QUEUE #167（十個 PR 已掛 `reserved-for-observer`）
- ⏳ #2078、#2521 `reserved-for-observer`（#2521 → OBSERVER-QUEUE #159）
- ⏳ #2524 review-stock 排程未註冊（OBSERVER-QUEUE #116）
- ⏳ #2535 等投稿者解衝突
- ⏳ **哲宇**：#2567、#2569 報告類 PR；#2562 draft 有衝突
- ⏳ 日記靜默 15 天：selftest 亮燈，不為消燈寫日記

## 反芻

兩份譯文昨天保留的理由是「原文還沒查核」，今天理由消失了，但合併本身不會把查核帶進譯文。查核改的是中文，譯文還停在舊事實上，而 `verify-translation` 只量結構（腳註數、標題、網址集合），兩份都會 19/19 全綠。這次是靠逐條比對兩個查核 commit 的 diff 才補齊。「等查核完再合併」這個做法，等的東西其實是「查核的修正有進到譯文」，不只是「查核合併了」。
