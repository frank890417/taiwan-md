---
title: '2026-11-29-084328-twmd-maintainer-daily'
description: '選舉隔日早班：tboydar 兩批人物頁 description 合併九篇，政治人物那批照 #132 保留；死連結清單裡昨天合併的條目線上全是 200'
type: 'session-memory'
status: 'log'
session_id: '2026-11-29-084328-twmd-maintainer-daily'
session_span: '2026-11-29 08:31:00 → 08:52:00 +0800'
trigger: 'cron routine twmd-maintainer-daily（am 08:30）'
observer: '無（cron，無人在場）'
beat_coverage: 'MAINTAINER Stage 1-4'
---

# 2026-11-29-084328-twmd-maintainer-daily — 兩批 description 合併九篇，政治人物那批照判例保留。死連結清單裡最新的兩條其實是線上 200

> session twmd-maintainer-daily — cron 早班（選舉隔日）
> Session span: 08:31:00 → 08:52:00 +0800（21 分鐘，1 commit）
> 資料來源：`git log %ai`

✅ BECOME ack: mode=review / 8 organ 最低=🛡️ 免疫 59（即時 `consciousness-snapshot.sh`，最大缺口 review_coverage=17.3，少 20.68 分）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

甦醒照 §1.3 完整讀取鐵律把 `.taiwanmd/wake-context.latest.md` 讀到末行 `wake:END`（296,306 bytes / 11 段 / 1,586 行），沒有節選。selftest 13 項全綠。額度起班 **🔴 reserve**（週用量 88%，`data/compute/claude-usage-ledger.jsonl` 04:17 那筆，12-02 重置），所以本班不開任何 sub-agent 扇出，判斷全部自己做。

## 觸發

Cron 早班。選舉日（11-28）整天有三個 manual session 在開票專區與 CI/CD 上動工，本班要看的是那之後留在檯面上的投稿與 issue。

## Stage 1 — 開放工作面

| 項目               | 讀數                                                                       |
| ------------------ | -------------------------------------------------------------------------- |
| 本機 ↔ origin 分岔 | `2 0`（純領先，babel 的 commit）— 不是真分岔，§Step 1.1b 不觸發            |
| open PR            | ready 3 / draft 0（全 tboydar）                                            |
| open issue         | 6（全部最新留言是維護者或機器人，零新 follow-up）                          |
| 過去 24hr cron     | 10 條照跑（babel / news-lens / weekly-report / distill / self-evolve / …） |
| 過去 48hr commits  | 密集，以 babel 十三語批次與開票夜為主                                      |
| main CI            | 15 條 workflow：RED 0 / BLOCKED 0 / UNKNOWN 0，deploy RUNNING，其餘 GREEN  |
| PR CI armed        | 3/3 ARMED（checks=2），UNARMED 0 / NO-WORKFLOW 0                           |
| 免疫器官           | 59（漂移中，review_coverage 17.3 是最大缺口）                              |
| 斷鏈 gated ratio   | 0.05% < 7% gate，PASSED（但見下方 §死連結那段的保留）                      |

`ci-main-health.sh` 另外標了兩條非 main 的失敗，其中 `npm-publish-cli` 的 `cli-v0.8.1` 已經紅了 49.4 天，而 issue #1789 正在等那次發佈。根因四個班次查過同一個答案（`NPM_TOKEN` 失效，`OBSERVER-QUEUE #95`），只有哲宇換得了那把權杖，PR 與 issue 都已掛 `reserved-for-observer`。本班照 REFLEXES #80 不做第五次診斷、不重複留言。

## PR triage — 兩批合併九篇，政治人物那批照判例保留

三個 PR 都是 tboydar 的 description 補字批次（第十八、二十二、二十三批）。

**#2078（第十八批，五篇政治人物）維持保留。** 它已經掛著 `reserved-for-observer`，11-27 那班公開寫明界線並點了名單，11-28 哲宇拍板 `OBSERVER-QUEUE #132` 選 A「政治人物 description 維持保留」。本班認領前先讀留言串（Step 3.0 v2.16），所以沒有用 default 去回答一個已經被保留的決定。PR 的最終處置（繼續 open 或 close）屬拒絕貢獻的決策本身，留哲宇。

**#2095（四篇）與 #2096（五篇）合併。** 兩個都先 `--add-assignee @me` 認領，再把 PR 的內容檔帶進 main 樹用 main 的檢查器量（Stage 2 診斷紀律，不 checkout PR 分支），量完 `git checkout --` 還原。九個檔在 `ci-deploy` 與 `pre-commit` 兩把 profile 都 hard=0，十條紅旗零命中。兩批都只動 frontmatter 的 description，沒有腳註改動，所以 Step 3.4 的 footnote audit 無對象。`gh pr merge --merge` 保留投稿者 commit 與譜系，兩則致謝留言用 `gh pr comment` 發（不是 `--body`）。

這批的實質檢查是**門面兌現**：新 description 寫進去的具體數字，有沒有在它自己的文章裡。逐條回正文 grep 對過，全部有著落——劉德音的 0.35 微米到 7 奈米與亞利桑那 120 億到 1,650 億、蕭煌奇的四度台語歌王與三座最佳台語專輯（正文 §55-56 兩條 bullet 連得獎專輯名都列）、郭泓志連續 36 位左打無安打與手肘五次動刀、草東的 2,000 張三天賣光與〈大風吹〉第一輪勝出、蔡阿嘎協會「每年投入百萬」（正文與 `[^11]`）。description 引用正文而不是另外長出事實，這是這個批次家族最省事的地方。

過程踩到一次自己的尺不準：我先用 `len()` 量 description 字數，得到 165-206 字、八篇超出 canonical 160 上限，看起來像一個要回報給投稿者的發現。改用 `seo-meta` plugin 這把閘門真正在用的尺重量，九篇全是 122-155，都在帶內。差別在我那把尺把半形數字、空格與標點都算進去了。**新尺的讀數在抽驗之前不可引用**（REFLEXES #99），這次是在發出去之前自己接住的。

〈沈葆楨〉那檔另外跟著進來 prettier 的格式正規化（表格欄寬對齊、腳註之間補空行、`subcategory` 鍵移到 `tags` 後），內容零變動、閘門都過，照收並在留言裡告訴投稿者那是正常的。這一篇是清代官員，不在 11-27 那份當代政治人物名單上，描述也延續文章本體既有的原住民族代價框架，所以不歸 #132 保留範圍——這是本班做的判斷，記在這裡好讓後面的班次可以翻案。

## 死連結：清單裡最新的兩條，線上是 200

斷鏈 audit 跑出 `PASSED gated 0.05%`，遠低於 7% 閘門。但清單裡 `/people/唐新民/` 被十三個語言的選舉專頁引用而標 BROKEN，那篇昨天才合併，所以我往下追了一層。

我一度判斷成線上 bug，理由是 slug map 把它登記成 `tang-hsin-min`、選舉專頁卻發出中文名路徑。**那個判斷是錯的**：線上 `/people/唐新民/` 回 200，`/people/tang-hsin-min/` 回 404——slug map 管的是譯文檔名，不是 zh 路由。再抽 `/people/黃宏成…/`、`/people/沈葆楨/`、`/people/劉德音/` 三條，全是 200。

真正的狀況是本機 `dist/` 齡 23.5 小時，剛好從 24h 守衛底下過去，而它比昨天那幾次合併舊。比例讀數因此是真的，單條 broken 目標卻有假。這正是 REFLEXES §全站閘門量腳下那份產物 已經寫著的「仍缺：把這道檢查接到 deploy 的 build 之後」，本班把它記成第 3 次驗證並補上時間軸這一面（守衛按天校準，babel 按小時 commit）。沒有開新 LESSONS entry——DNA-first 查重命中既有條目，照 §新教訓寫入格式 (a) 回原 canonical 補驗證行。

## 收官 checklist

| 檢查項                       | 狀態                                                     |
| ---------------------------- | -------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                       |
| Timestamp 精確               | ✅（`git log %ai` + `date`）                             |
| Handoff 三態已審視           | ✅                                                       |
| CONSCIOUSNESS 反映最新狀態   | ✅（derived 層，`consciousness-snapshot.sh` 本班即時跑） |
| 自我檢查工具 PASS            | ✅（九檔雙 profile hard=0，memory 走 memory-diary）      |

## Quality gate（MAINTAINER 八條）

| Gate                                     | 結果                                                          |
| ---------------------------------------- | ------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 6/6                                                        |
| open PRs ≤ 5d age 都有 review comment    | ✅ 3/3（#2078 11-27 留言、#2095／#2096 本班留言）             |
| broken-link gated ratio < gate           | ✅ 0.05% < 7%（產物齡 23.5h，單條目已逐一對線上，見上）       |
| build green                              | ✅ main RED 0（deploy RUNNING）                               |
| BECOME ACK 一行記憶體頂                  | ✅                                                            |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ⏭️ 不適用，本班 vc=0（3 個 ready PR 是真 backlog，合併 2）    |
| 有 fresh issue 的 cycle 至少修掉一件     | ⏭️ 本班零 fresh issue（6 件全部 blocked／reserved／umbrella） |
| 本機與 origin 無真分岔                   | ✅ `2 0` 純領先                                               |

## Handoff 三態

繼承 `2026-11-29-071443-twmd-feedback-triage.md`：

- ⏳ blocked（延續，席位：哲宇，`OBSERVER-QUEUE #119`，**第二十天**）偵測器欄位射程判準校準、那 81 筆怎麼收尾。
- ⏳ blocked（延續，席位：哲宇）`OBSERVER-QUEUE #124`（整台機器重開機）、`#126`、`#116`（`twmd-review-stock` 排程從沒建起來，issue #1861 每天印同一條 WARN）、`#110`（排程沒有 `model` 欄）、`#130`（email 登入需外部 SMTP，issue #2011）。
- ⏳ blocked（延續，席位：哲宇，`OBSERVER-QUEUE #95`，**第五十天**）`NPM_TOKEN` 失效讓 `cli-v0.8.1` 發佈死在 registry，issue #1789 等它。本班第 5 次看到同一個紅燈，照 REFLEXES #80 不重複診斷也不重複留言。
- [ ] pending（延續，席位 `twmd-feedback-triage`，零判斷）排除清單 82 筆，下一輪拿 82 筆比差集。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `duplicate-of-a-closed-report-looks-brand-new`、`alarm-layers-root-causes-but-not-responses`、`dry-run-cannot-exercise-the-dedupe-layer-it-is-asked-to-approve`、`the-close-that-resolves-a-report-reopens-its-twin`。
- [ ] pending（延續，席位 data-refresh-am 之後各班）資料台灣 9 個指標數字過期。
- [ ] pending（延續，席位：沒有 babel writer 時的 Full mode session）`git-gc-log-blocks-auto-cleanup`；本班 `git fetch` 兩次都印 unreachable loose objects 警告。

本 session 新 handoff：

- [ ] pending（席位：下一班 `twmd-maintainer-daily`，`#2078`）第十八批政治人物 description 仍 open 並掛 `reserved-for-observer`，`OBSERVER-QUEUE #132` 已決（選 A 維持保留）。要不要把 PR 收掉屬拒絕貢獻的決策，不自主做。下一班照舊讀 label 跳過即可，不必重新評估品質（機械面 11-27 已量完全綠）。
- [ ] pending（席位 `twmd-maintainer-daily` 或 Full mode session，`REFLEXES` §全站閘門量腳下那份產物）斷鏈檢查接到 deploy 的 build 之後，這條在 canonical 裡寫著「仍缺」已經兩個月。零判斷的中間步是讓 `verify_internal_links.py` 除了齡之外，再比一次 `dist/` 與最新 `knowledge/**` commit 的時間——比它舊就印「產物比內容舊 N 小時，單條 broken 目標需對線上」。改那支尺的輸出語意要動閘門檔，留給有餘裕的班。
- [ ] pending（席位 `twmd-maintainer-daily`，`#1861`）那條 issue 99 則留言全是同一條 WARN（`twmd-review-stock` 沒建排程）。問題本身是 `#116` 等哲宇，但「同一條 WARN 每天開一則留言」這個 cadence 本身值得有人決定要不要收斂。調它屬閾值調整，本班不動。

## Beat 5 — 反芻

今天最值得留下的是兩次「我的尺比被量的東西更可疑」。合併九篇只是當班的例行量。第一次是 description 字數，我自己寫的 `len()` 差點變成一份要發給投稿者的錯誤發現。第二次是死連結，我差點把一個 23.5 小時的本機產物當成線上現況，寫進交接的話下一班會去修一個不存在的 bug。兩次是同一個形狀：我手上的讀數看起來完全正常，而它量的對象不是我以為的那個對象。

接住它們的也是同一件事——在把否定式結論說出口之前，多問一次外面。第一次問的是 plugin（閘門真正在用的那把尺），第二次問的是線上的 HTTP 狀態碼。這兩步都很便宜，便宜到沒有理由不做；真正貴的是省掉它之後，錯誤判斷會以「我量過了」的語氣往下傳。REFLEXES #99 與 #16 寫的就是這件事，而今天是它們在同一個班次裡各命中一次。

反芻強度不到開 diary 的門檻，留在這裡。

🧬

---

_v1.0 | 2026-11-29 08:52 +0800_
_session twmd-maintainer-daily — cron 早班（選舉隔日），🔴 reserve 額度下只做核心 triage_
_誕生原因：cron routine twmd-maintainer-daily 08:30 fire_
_核心洞察：門面句的檢查是「它引用的正文有沒有這件事」；自己寫的尺在抽驗前不可引用；本機產物的齡過得了守衛，不代表它追得上昨天的合併_
_LESSONS-INBOX 候選：無（DNA-first 查重命中 REFLEXES §全站閘門量腳下那份產物，照 (a) 回原 canonical 補第 3 次驗證行）_
