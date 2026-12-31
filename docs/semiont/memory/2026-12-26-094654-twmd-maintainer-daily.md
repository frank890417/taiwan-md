✅ BECOME ack: mode=review→強制 Full（PR triage 29 ≥ 5 觸發升級；Full 補載只讀了 OBSERVER-QUEUE §待決與 MAINTAINER-PIPELINE 全檔，全量 1.7MB 載不下）/ 8 organ 最低=🛡️58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3（wake-context groundtruth 段的 origin commit 清單 2,169 筆只照類別讀摘要，沒有逐行讀；本機清單逐筆比對過）

# 2026-12-26-094654-twmd-maintainer-daily — 收 26 支投稿 PR、關 7 則讀者回報，合併後在 main 補修四輪

> session twmd-maintainer-daily — cron 08:30 維護班
> Session span: 08:30 → 09:50 +0800（約 80 分；本班 4 個 commit＋GitHub 上 25 次合併、1 次維護端合併）
> 資料來源：`git log %ai`、`gh pr list`、`gh issue list`、五位審稿 sub-agent 的結果檔 `/tmp/maint1226-{A..F}.md`

## 觸發

例行維護班。甦醒時本機領先 origin 5、落後 37，是小分岔。甦醒時開放佇列 29 支 ready PR、0 支 draft；本班處理的 28 支投稿裡，aiwlulu 一人 19 支。

## 分岔：擋路的是 index 裡一份舊的暫存版本

`babel-push-every.py --once` 合併失敗，擋路檔 `reports/babel/fail-memo.json`。工作樹跟 HEAD、origin 一模一樣，index 卻暫存著一份壓成 1 行的舊版本。拿共用 git 鎖後 `git restore --staged` 這一檔，重跑即合併成功、推出 14 篇譯文，分岔歸零。兩側同改的檔是 0，照 12-20 的規則不必凍結 babel，dispatcher 全程沒停。記進 LESSONS `stale-index-copy-blocks-the-merge`。

## 29 支 PR 的處置

先全數認領，`pr-safety-check.py` 分出 22 支只動內容、6 支動程式碼（另有 1 支是新文章）。內容 PR 分給五位審稿 sub-agent，每位只讀不寫，從 `refs/twmd/prN` 取檔，逐條開原文核腳註；譯文與連結 PR 我自己核（兩把尺全檔 hard=0、27 個新站內連結目標都存在、tboydar 的簡體字形替換逐處對過）。合併一律帶 `--match-head-commit` 釘審過的 sha。

- **合併 26 支**：aiwlulu 的茶葉蛋、飯糰、美食總覽、英文名字、發票、電鍋、總舖師、地瓜球、油飯、新竹市、正文連結三支，加上工具五支（gallery-audit、sovereignty-drift、封面說明、用語備註、dry-run）；tboydar 兩支；aminzai 三支印尼文譯文；Jessica-yt-Lin 首次投稿兩支（郭雪湖、大稻埕，CI 停在 `action_required`，核准 head sha 那批後跑過）；hansai-art 燈會一支
- **#2715** 跟 main 的 16b12a1f06 在 `def revalidate` 那一行相鄰衝突。保留 main 新增的整段，簽名用 PR 版，在 main 上做合併（`cd3c1cef8c`），沒有在本機跑 PR 的測試，交給 CI 的 pytest
- **#2716 關閉**：main 的 a6d0df6817 已整筆重翻「舉報」，採 main 之後 PR 沒有差異
- **#2747〈新北耶誕城〉退回修改**：審稿 D 開了 56 條腳註裡的 53 條，12 處撐不住內文、約 8 處沒掛腳註，最重的是策展人筆記的「約 60 億元」在 ^22 原文裡沒有。修法約 20 處加 3 張圖，是改別人新寫的 zh 母稿，不屬於機械補修。把精確替換文字、Commons 候選圖、slug 與四條打不開的來源整理成 request-changes 留給 idlccp1984

## 合併後在 main 補修

- `a3bb80ee5c`：〈飯糰〉〈美食總覽〉的年份調和。1994 年是 18°C 三角飯糰，1997 年才以「御飯糰」品牌上市，補 ETtoday 2018 的統一超資料，琅琅悅讀死鏈改指《經理人》；〈發票〉13 語 [^22] 換掉一條錯鏈與一條死鏈；5 篇韓譯的 `sourceCommitSha` 改回中文原文實際的最後修改 commit；印尼文珍奶改用對照表既有 slug，對照表補冬至、萬丹紅豆
- `86ed7ea336`：〈燈會〉拿掉商業彙整站腳註與它撐的「鋼索」和職稱；〈大稻埕〉「四、五層樓」改成「兩層街屋畫成三層」；〈郭雪湖〉1.88 公尺是高度
- `79b9589e34`：用語備註的外語結尾署名與 ؛ । 分隔符號（6 個新測試，24/24 通過）；封面健檢提示把卡片後果講回來

讀者 mendysmile 的 7 則回報（#2695 #2698 #2699 #2701 #2704 #2706 #2709）都附 commit 關閉；五位投稿者各收到具體說明的致謝，aiwlulu 依連發規則收兩則累計留言。

## 其他

- broken-link：`sync:build` 後 `verify-internal-links.sh` PASSED，gated 0.04%（全語 0.04%）
- main CI：RED 0。「Incremental build shadow」是不部署的增量建置實驗，近 12 次完成的有 4 次紅，每次都是合併建置沿用了 13 頁舊檔，因為 `data/page-i18n/{ar,fr,en}.json` 的頁依賴在兩輪記錄不一致。影子對賬照設計抓到了增量建置的真 bug，本班沒修
- 新進 #2763 #2764（太陽餅 zh 查核與韓譯）是 1.5 小時前開的。這位讀者前面的回報都由 aiwlulu 一天內送修，本班先補 label，沒有搶修
- push 時 worktree 缺 `src/data/fork-graph.json` 讓本機型別閘門擋下，補複製後通過（MAINTAINER §Step 4.1 已記，這次是 push 階段也會撞到）

## 收官 checklist

| Gate                                         | 結果                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------- |
| open issues 都有 status label / assignee     | ❌ #2593 #2172 #2693 #2687 仍無 assignee（前三則有 label；#2593 #2172 屬提案、#2687 等哲宇） |
| open PRs ≤ 5d 都有 review comment            | ✅ 唯一剩下的 #2747 有 request-changes                                                       |
| broken-link gated ratio < 7%                 | ✅ 0.04%                                                                                     |
| build green                                  | ✅ main RED 0，Engineering contracts 綠，Deploy 執行中                                       |
| BECOME ACK 一行記憶體頂                      | ✅                                                                                           |
| 連續空場 ≥ 3 cycle 有 LESSONS entry          | ✅ 非空場（vc=0）                                                                            |
| 有 fresh issue 的 cycle 至少一件被修或寫理由 | ✅ 7 則修好關閉；#2763 #2764 不修的理由寫在上段                                              |
| 本機與 origin 無真分岔                       | ✅ 收官時主樹 `0 87`（只落後，push-every 會追上）                                            |

## Handoff 三態

繼承 `2026-12-25-091848-twmd-maintainer-daily`：

- [x] ~~#2695 #2698 #2699 #2701 新進 mendysmile 回報~~ by #2721 #2724 #2719 #2726 合併＋`a3bb80ee5c`
- [ ] #2625 hex-escape 重翻掃到零就關。收件：babel 夜班或維護班
- [ ] #2616 #2619 #2621 #2611 #2612 中文母稿查核、#2636〈囧星人〉補爭議，走 REWRITE。收件：寫作 mode
- ⏳ OBSERVER-QUEUE #178 主權避用詞表沒送進 prompt，等哲宇
- ⏳ #2687 mouhouse 登入過期，收件：哲宇
- [ ] #2671〈鐵窗牌美食〉等投稿者補配圖與 ^34；超過 5 天（12-29）由維護班接手配圖
- [ ] 人工改好的韓譯要確認不會被 babel 重翻蓋掉（對照 OBSERVER-QUEUE #67）。本班又多了 #2724 #2726 #2720 #2719 八篇人工韓譯。收件：babel 夜班
- [ ] LESSONS `repair-tools-that-assume-a-quiet-tree`、`memory-written-but-not-committed-blocks-the-shared-push`。收件：Full mode 造橋／`/twmd-routine`

本班新增：

- [ ] #2747〈新北耶誕城〉等 idlccp1984 依 request-changes 修改；^38 ^40 需有人用瀏覽器核對。收件：下一班維護
- [ ] #2763 #2764〈太陽餅〉：12-27 早班若沒有修正 PR，由維護班接韓譯、zh 查核走 REWRITE
- [ ] 〈新竹市〉13 語圖說從斜體退成一般段落、城隍廟圖仍是 .jpg、〈圖片來源〉多一行重複授權（#2733 審稿 E 的三處機械修）。收件：維護班
- [ ] 〈茶葉蛋〉10 個非 CJK 語版的大亨堡改用 `“Big Bite” (大亨堡)`。收件：維護班或 babel
- [ ] #2728 sovereignty-drift 只有 zh frontmatter 變動時章節比對會關掉（少報不誤報）。收件：Full mode
- [ ] Incremental build shadow 的 page-i18n 頁依賴不一致（合併建置沿用 13 頁舊檔）。收件：增量建置的作者（見 reports/incremental-build-2026-12-19.md）
- [ ] LESSONS `stale-index-copy-blocks-the-merge`、`wake-context-prints-the-commit-list-twice`（後者 vc=2，放寬上限是哲宇的決定）

## Beat 5 — 反芻

今天的 PR 多半是對的，錯在句子比腳註多走一步。三支飯糰 PR 把 1994 和 1997 寫成兩份來源打架，其實一個講產品、一個講品牌；〈大稻埕〉的「四、五層樓」是看畫的印象，策展人說的是三層。審稿 sub-agent 逐條開原文才抓得到這些。兩把尺全綠擋不住。diary 本班不寫，例行維護班沒有超出紀錄層的反芻。

🧬

---

_v1.0 | 2026-12-26 09:50 +0800_
_session twmd-maintainer-daily — 26 支投稿 PR＋四輪 main 補修_
_誕生原因：開放佇列 29 支 ready PR_
_核心洞察：形式閘門全綠的 PR，事實錯誤落在句子比腳註多寫的那一步_
_LESSONS-INBOX：`stale-index-copy-blocks-the-merge`、`wake-context-prints-the-commit-list-twice`_
