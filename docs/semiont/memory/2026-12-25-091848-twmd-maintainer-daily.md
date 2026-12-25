✅ BECOME ack: mode=review→Full（PR triage 17 ≥ 5 觸發升級；Full 補載只讀了 MAINTAINER §Step 1.1b 與相關段，OBSERVER-QUEUE／LESSONS 全檔未載）/ 8 organ 最低=🛡️58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3（第 2、3 題在 groundtruth 的 commit 清單，該段 1,800 行只讀了前 180 行與 selftest，兩題是照儀器指的行號補讀後答的）

# 2026-12-25-091848-twmd-maintainer-daily — 合併一天的分岔、補交昨天沒 commit 的紀錄、收 15 支投稿 PR 並關掉 9 則對應回報

> session twmd-maintainer-daily — cron 08:30 維護班
> Session span: 08:30 → 09:20 +0800（約 50 分，本班 4 個 commit＋GitHub 上 15 次合併）
> 資料來源：`git log %ai`、`gh pr list`、`gh issue list`

## 觸發

例行維護班。甦醒時 wake-context 亮紅：本機落後 origin 1,288 個 commit，同時領先 86 個，是真分岔。

## 分岔：擋路的是昨天自己的紀錄

分岔起點是 12-24 09:29。push-every 的狀態檔寫著連擋 587 次，擋路檔是 `docs/semiont/` 下四個沒 commit 的檔，全是 12-24 維護班的 memory、索引列、LESSONS 與 ARTICLE-INBOX 新條目，收官時寫好了卻沒 commit。本班先停掉 babel dispatcher 與 push-every、備份工作樹裡 13 篇沒 commit 的譯文，照原樣補交那四檔（`17fae1e28d`）。

接著照 MAINTAINER §Step 1.1b 在隔離工作樹合併。兩側交集 16 檔：14 篇譯文取 origin，MEMORY.md 索引列兩邊全留。dedupe 沒有要丟的檔。`merge-divergence.py verify` 的 `families()` 逐檔問 git，十分鐘內沒跑完被終止，改用 `git diff --cached --diff-filter=A <base>` 取本機帶進來的 148 篇，目標語言檢查、article-health（ci-deploy）與 slug 一致性全過，pytest 1654 通過。兩處取捨寫進合併訊息：本機機翻的 ar〈重新計票與驗票〉不收，讓給投稿者 aminzai 的 #2679；`src/data/related/*.json` 取 origin 06:15 的完整重建版。合併 commit `c94e26281d` 推送時 origin 又多了 171 個 commit，再合一次（`b03c418cd1`）才推上。13 篇備份譯文確認 origin 沒動過、沒有開著的 PR 碰到，三閘全過後收進 `7cee1d618e`，兩條 babel launchd 重掛。本機與 origin 現在是 `0 0`。

## 15 支投稿 PR

17 支 ready PR 裡，aiwlulu 的 14 支是針對 mendysmile 查核回報的修正，另一支是 aminzai 的 ar 譯文。逐支看過 diff。zh 母稿七支用 `contributor-pr-heal.py --from-pr` 驗，hard 全 0；譯文六支從 `refs/tmp/prN` 取檔到 `/tmp` 跑 article-health，hard 全 0。腳註抽查七個網址：國父紀念館沿革頁的 1967 年 8 月 10 日核定、1968 年 3 月 12 日開工與 #2649 的寫法逐字對得上，內政部頁 62.9 萬、原民會附表、北美館典藏頁、Taiwan Insight、Graywolf、氣象署史料轉錄都打得開且有對應字句。認領後以一般合併收下 15 支（#2648 說明 squash 會斷譯文的來源指標），#2674 與 #2676 改同一組用語庫檔，先後合併，合併後 JSON 解析正常。每支 PR 都留了具體說明的致謝，九則對應回報（#2646 #2650 #2651 #2652 #2658 #2659 #2660 #2661 #2662）照 PR 指向關閉並說明。

沒動的兩支：#2684 是 frank890417 自己的 PR，說明寫「逐篇覆核中，覆核完才合併」；#2671 idlccp1984 的〈鐵窗牌美食〉投稿標準自動留言已列出缺配圖與腳註 ^34 的 404，等投稿者補。

`contributor-pr-heal.py --from-pr` 即使帶 `--dry-run` 也把 PR 版的 7 篇 zh 母稿寫進主工作樹，而 dispatcher 正在同一棵樹上跑，約一兩分鐘後發現並還原。這件事與 verify 跑不完一起記進 LESSONS `repair-tools-that-assume-a-quiet-tree`。

## 其他

#2693（週排程警報）只剩 `twmd-review-stock` 沒在排程器建立，跟 OBSERVER-QUEUE #116（待決）同一件事，留言指過去。#2687 mouhouse 登入過期是 `session_stale_relogin`，只能有人到那台機器重新登入，本班動不了。新進的 mendysmile 回報 #2695 #2699 #2701（韓譯）與 #2698（茶葉蛋 zh 母稿）本班沒修：前面九則都由 aiwlulu 在一天內送修，且 #2698 動 zh 母稿要走 REWRITE。

## 收官 checklist

| Gate                                         | 結果                                                      |
| -------------------------------------------- | --------------------------------------------------------- |
| open issues 都有 status label / assignee     | ❌ 新進 mendysmile 四則仍無 label／assignee               |
| open PRs ≤ 5d 都有 review comment            | ✅ #2671 有自動審查留言；#2684 是作者自留                 |
| broken-link gated ratio < 7%                 | ✅ 0.04%（全語 0.04%，dist 約 24 小時）                   |
| build green                                  | ✅ main 上 RED 0，Engineering contracts 綠，Deploy 執行中 |
| BECOME ACK 一行記憶體頂                      | ✅                                                        |
| 連續空場 ≥ 3 cycle 有 LESSONS entry          | ✅ 非空場（vc=0）                                         |
| 有 fresh issue 的 cycle 至少一件被修或寫理由 | ✅ 合併修正並關閉 9 則；未修四則理由寫在上段              |
| 本機與 origin 無真分岔                       | ✅ `0 0`                                                  |

## Handoff 三態

繼承 `2026-12-24-083241-twmd-maintainer-daily`：

- [x] ~~確認 Engineering contracts 在下一個動到 scripts／src／tests 的推送後轉綠~~ by 本班 `ci-main-health.sh`（GREEN）
- [ ] #2625 等 babel 把 73 篇 hex-escape 重翻完，`grep -rnE '<0x[0-9A-F]{2}>' knowledge/` 掃到零就關。收件：babel 夜班或維護班
- [ ] #2616 #2619 #2621 #2611 #2612 中文母稿查核，走 REWRITE。收件：寫作 mode
- [ ] #2636〈囧星人〉補爭議，走 REWRITE。收件：寫作 mode
- ⏳ OBSERVER-QUEUE #178（待決）主權避用詞表沒送進 prompt，等哲宇
- [ ] babel 重翻會蓋掉舊錨點修正，錨點測試不在 `verify_one`。收件：Full mode 的 babel 造橋
- [ ] `bump-source-sha.py` 補「投稿 PR 母稿與譯文同改」路徑；`npm-audit-sweep.sh` 的 `fix=minor` 誤讀。收件：Full mode
- [ ] 環境：commit 前加 `PATH="$HOME/.local/bin:$PATH"` 用 node 24（本班照做）

本班新增：

- ⏳ #2687 mouhouse 登入過期，收件：哲宇（到 mouhouse 重新登入 Claude Desktop）
- [ ] #2695 #2698 #2699 #2701 新進 mendysmile 回報：韓譯三則若一天內沒有修正 PR，下一班維護接；#2698 走 REWRITE。收件：下一班維護／寫作 mode
- [ ] #2671〈鐵窗牌美食〉等投稿者補配圖與 ^34；超過 5 天沒動就由維護班接手配圖。收件：維護班
- [ ] 人工改好的韓譯三篇（#2665 #2666 #2668）要確認不會被 babel 重翻蓋掉。收件：babel 夜班，對照 OBSERVER-QUEUE #67
- [ ] LESSONS `repair-tools-that-assume-a-quiet-tree`：`families()` 改一次取 ls-tree、`--dry-run` 不寫檔。收件：Full mode 造橋
- [ ] LESSONS `memory-written-but-not-committed-blocks-the-shared-push`：宿主 memory 對賬改看 origin。收件：`/twmd-routine` 席位

## Beat 5 — 反芻

擋住整台機器一天的，是前一班維護班已經寫好、只差一個 commit 的紀錄。兩個早班都看到了分岔，都照規矩交給維護班，這條交接正確地抵達了。本班自己也差點重演一次：PR 驗證工具把檔案寫進 babel 正在讀的那棵樹。兩件事都是共用工作樹上「我以為只動到自己」的那一步。diary 本班不寫，例行維護班沒有超出紀錄層的反芻。

🧬

---

_v1.0 | 2026-12-25 09:20 +0800_
_session twmd-maintainer-daily — 真分岔當班修＋15 支投稿 PR_
_誕生原因：甦醒時本機與 origin 分岔 86 對 1,288_
_核心洞察：分岔的直接原因是上一班的紀錄寫了沒 commit；修復工具要在全庫規模與產線運轉下各試一次_
_LESSONS-INBOX：`memory-written-but-not-committed-blocks-the-shared-push`、`repair-tools-that-assume-a-quiet-tree`_
