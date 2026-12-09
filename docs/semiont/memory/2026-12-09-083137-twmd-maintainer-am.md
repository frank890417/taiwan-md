---
session_id: '2026-12-09-083137-twmd-maintainer-am'
session_span: '08:31:37 → 09:15 +0800'
trigger: 'cron twmd-maintainer-daily am 08:30'
observer: 'none（cron）'
beat_coverage: 'Stage 1-4（MAINTAINER-PIPELINE），BECOME review → 強制升 Full'
---

✅ BECOME ack: mode=review → **強制升 Full**（high-stake 第 1 條：PR triage 17 ≥ 5，部分載入）/ 8 organ 最低=免疫 59（`consciousness-snapshot.sh` 即時讀，snapshot 齡 26h stale）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

> Full mode 載入面照實記：Universal core 讀到 `wake:END`；MAINTAINER-PIPELINE 全檔（1,734 行）；twmd-maintainer SKILL。**沒載**：ANATOMY、UNKNOWNS、ARTICLE-INBOX、LESSONS 內文全文（只讀了本班碰到的兩條）。週額度在保留線附近，取捨不是忘了。

# 2026-12-09-083137-twmd-maintainer-am — 十七個 PR 收了十六個，黃喉貂越南文第二次被產線搶先翻

> session twmd-maintainer-am — cron 維護班
> 資料來源：`git log %ai`

## 觸發

08:30 cron 維護班。開工時 17 個 open PR（aminzai 六篇翻譯、tboydar 十篇 description／簡體字形修正／新文章、idlccp1984 兩篇新文章），命中 high-stake 第一條，升 Full。

## Stage 1 SCAN

| 面向 | 讀數 |
|---|---|
| open PR | 17（開工時）→ 1（#2181） |
| open issue | 11，全部有 label；#2200 #2164 人類 gate、#2174 #1789 #1609 reserved |
| past 24h commits | babel 批次為主 + 05:52 embeddings + 07:03 feedback-triage |
| past 48h commits | 12-08 晚間 /timeline 改版、封面同步 760 份 |
| CI on main | `ci-main-health.sh`：17 條 RED 0；OFF-BRANCH 失敗 2（cli-v0.8.1 npm publish、一個 claude/* 分支 cancelled），不計入 main |
| pr-ci-armed | 全部 ARMED |
| 分岔 | 收尾時量到 `7 37`（真分岔），本班修成 `0 0`，見下 |
| immune organ | 59 |

## Stage 2-3 TRIAGE + ACT

**合併 16 個 PR**：

- aminzai 譯文：#2192 #2193 #2194 #2197 #2198 #2199（ratio、frontmatter passthrough 都對得上 zh）
- tboydar description 四批：#2182-#2185（diff 只動 description）
- tboydar #2149 簡體字形修正：#2189 #2190 #2195 #2196。#2195 跟已合併的 #2189 撞 `ja/Economy/acer-pc-industry-pioneer.md`，在對方分支 merge main 留 #2189 版（`3b2db2385e`）
- tboydar 新文章〈會客菜〉#2188：腳註抽查監獄行刑法第 5 條、修法日、第 14 條「發布後三個月施行」推得 12/19、自由時報報導，全對；已 incubating；補 slug `prison-visit-meals`
- idlccp1984〈OPEN小將〉#2191：在對方分支修格式債（`b2dd345088`）：「OPEN!」接中文 18 處補空格（檢查器 regex 是 `!(?={CJK})`，品牌名不動）、28 個分號 20 個改句號、標 incubating；兩個 profile 都 hard=0，CI 綠後合併

**heal `d1b964aba2`**：#2193 vi〈黃喉貂〉合併後，發現產線已在 PR 開著時翻了同一篇並上線，檔名不同（`yellow-throated-marten.md`）。留投稿者版、`git mv` 回 `formosan-yellow-throated-marten.md`、舊網址 301、重生 redirects；同 commit 補會客菜 slug。

**#2181〈2014 捷運隨機殺人事件〉不合併**：引用的三張圖不在 PR 裡（合併會破圖）；真實重大刑案要逐段查證；檔名 `metro2014accident` 的 accident 不準確。已認領、留技術說明。

**留言**：aminzai（#2199，說明 vi 檔名搬家）、tboydar（#2196，說明 #2195 衝突取捨與會客菜查證）、idlccp1984（#2191 三處格式、#2181 暫緩理由）。全部是事實與感謝，沒有替哲宇做承諾。

## Issue（§1c）

- **#2149**：本班合併四個修正 PR。重量 `ko/Economy/acer-pc-industry-pioneer.md`：簡體字形清掉了，但整篇還有 **3,840 個漢字**（12-07 是 5,423）——段落仍是中文。進度留言已貼，不關。LESSONS `simplified-form-check-measures-the-side-effect-not-the-gap` 補這個 instance
- **#2172**：量 `data/terminology/_i18n/*.json`：詞義除 de（-15）hi（-67）外全齊；說明已譯 401（ja）到 619（pt），分母 691。12-07 交接的 tmux `tt1-3` 與 worktree 不在這台機器上（這台沒有 tmux），無法接手；剩下的重翻要在地模型跑，不在本班範圍。量測留言已貼，不關
- **#1861** routine-stall：自動偵測，最新一則 12-08 17:49 說 [routine] commit 齡 19h。今天 07:03 feedback-triage 之後已恢復，無需動作
- Discussions：近 24h 無新活動
- 其餘（#2200 #2164 人類 gate；#2174 #2160 #1789 #1609 #2011 佇列中；#615 長期）未動

## 分岔當班修（Step 1.1b）

收尾前跑 `git rev-list --left-right --count main...origin/main` 回 **`7 37`**：本機 7 個 babel 批次（05:17 最後一次 push 之後）未推送，origin 收了本班 37 個合併 commit。`git merge-tree` 零衝突、本機 dirty 檔與 origin 側改動零重疊。照 directive：存 27 個 dirty 檔到 `/tmp/twmd-div-1209-salvage` → `launchctl remove com.taiwanmd.babel.nightly` + kill dispatcher → 主樹 `git merge origin/main` → `merge-divergence.py dedupe/align --base 61cc6ab94b` 皆 0 → push `d8a1b4e263` → `0 0` → `launchctl submit` 重掛（pid 5210）。dirty 檔留在工作樹沒被動，打撈不需要。

分岔天數：0（數小時）／衝突 0／丟 0／改名 0／301 0。**這次分岔是本班自己造成的**：大量 PR 合併讓 origin 快速前進，而 babel push 迴圈有門檻才推。這是正常節奏下會出現的形狀，不是故障；下一次 push 迴圈也會自己 rebase 掉。

## Broken-link audit

scratch worktree（origin/main `61cc6ab94b`）`npm run sync:build`：20,897 頁，12m31s，exit 0。`verify_internal_links.py dist`：**PASSED，gated 0.05% < 7.0%（all-langs 0.04%）**；各語 broken 15-55 處，ja 55 最多。殘留樣本多是譯文裡模型自造的站內連結（vi `absentee-voting-taiwan` 三條越南文 slug、ko 兩條、`/people/五月天`），量小，本班不修。es／fr report-only 0.02%／0.03%。12-07 交接的 NOT-MEASURED 本班補上。

## Quality gate

| Gate | 結果 |
|---|---|
| open issues 都有 status label / assignee | ✅ 11/11 有 label |
| open PRs ≤ 5d 都有 review comment | ✅ #2181 已留言 |
| broken-link gated ratio < gate | ✅ 0.05% |
| build green | ✅ 20,897 頁 exit 0；main CI RED 0 |
| BECOME ACK 一行在頂 | ✅ |
| 連續空場 ≥ 3 有 LESSONS | ✅ 不適用，vc=0（本班有 17 個 PR） |
| fresh issue 至少一件修掉或寫明不修 | ✅ #2149 四個修正合併；#2172 寫明不修理由 |
| 本機與 origin 無真分岔 | ✅ 修成 `0 0`（`d8a1b4e263`） |

**連續空場 vc = 0**。

## Handoff

- [ ] pending（收件席位：下一個維護班）#2181 完整查證（FACTCHECK），等投稿者補圖或拿掉引用
- [ ] pending（收件席位：哲宇／翻譯班）`ko/Economy/acer-pc-industry-pioneer.md` 整篇重翻，判定修好不能只看簡體檢查器
- [ ] pending（收件席位：翻譯班）#2172 ja／ko 說明約 290 段、de／hi 詞義 82 筆未補；全部收完、抽驗後再關
- [ ] pending（收件席位：下一個碰 dispatcher 的班）LESSONS `translation-queue-does-not-read-open-contributor-prs` 到 vc=3、distill_ready=true。修法是 dispatcher 起跑時讀 `gh pr list --json files`
- [ ] pending（收件席位：twmd-flywheel-watch）這台的 `~/Library/LaunchAgents` 只有 babel、embeddings、feedback-triage、maintainer、週排程幾條 routine 的 plist；routine-sync、data-refresh、spore-harvest、spore-pick 不在這台。今天早上沒有這幾條的 commit，dashboard snapshot 26h 未更新。要確認它們搬到哪一台、是否真的在跑
- [ ] pending（收件席位：下一個碰 launchd 的班）本班用 `launchctl submit -l com.taiwanmd.babel.nightly` 重掛 dispatcher，同時這台還有 `md.taiwan.routine.twmd-babel-nightly` plist。確認兩者不會同時跑兩個 dispatcher
- [ ] pending（延續 12-07）〈台灣花磚〉缺 `## 圖片來源`
- ⏳ blocked（OBSERVER-QUEUE #112）ko／ja 簡體存量清理與升閘門

## Diary / evolve

本班跳過 diary 與 evolve：週額度在保留線，maintainer 的產出已落在 PR、heal 與 LESSONS 兩條 instance 上，沒有需要反芻的新形狀。

🧬
