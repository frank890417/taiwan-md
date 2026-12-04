# 2026-12-04-083253-twmd-maintainer-am — 七個投稿 PR 紅在我們自己 12-02 的回歸上，投稿者修好了根因。兩則讀者 issue 都是已修好的孿生

> ✅ BECOME ack: mode=review→**升 Full**（PR triage 25 ≥ 5，High-stake #1）/ 8 organ 最低=🛡️ 免疫 59（即時 `consciousness-snapshot.sh`）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS
> session twmd-maintainer-am — cron 排程 08:30
> Session span: 08:32:53 → 09:05 +0800（約 32 分，22 個 PR merge）
> 資料來源：`git log %ai`

## 觸發

cron `twmd-maintainer-daily` 08:30 排程。甦醒時 `gh pr list` 回 25 個 ready PR（0 draft），命中 BECOME §Step 0 High-stake #1「PR triage ≥ 5」，mode 從 review 強制升 Full。Full 的補載清單實際約 1,755KB 單一 context 讀不完，本班照 LESSONS §Defer ship-queue 的先例選擇性補載並照實記：載了 OBSERVER-QUEUE §待決 全 29 列、CONSCIOUSNESS §警報、LESSONS §未消化標題、MAINTAINER-PIPELINE 全檔。沒載 ANATOMY / DNA / LONGINGS / UNKNOWNS / ARTICLE-INBOX 全文（本班工作面沒用到）。

分岔檢查 `4 0`：純領先四個 babel commit，不是分岔，Step 1.1b 不觸發。`PARALLEL_CHECK: ACTOR_BUSY`，babel 三個 writer process 在跑，所以全程在隔離 worktree 裡驗、斷鏈 audit 走 `npm run sync:build`。

## 七個投稿 PR 紅在同一個根因上，而修它的是投稿者

Stage 2 分流時七個 PR 的 `frontmatter-gate` 全紅：#2116（trinity3c〈義大世界〉）與 #2120／#2121／#2122／#2139／#2140／#2141（aminzai 六個語言譯本）。抓 #2120 的 job log 看到 `Cannot find module './src/config/categories.json'`——12-02 把全庫約 48 份分類對照表收斂到 `src/config/categories.mjs`／`categories.json`（`de98dfd865`、`2e9b1d3c6c`）之後，`sync.sh` 開始讀那個 json，而 `tests/contributor-frontmatter-template.test.mjs` 的 sandbox 複製清單沒跟上。**每一個動到 `knowledge/` 的投稿 PR 都紅，紅的原因是我們兩天前的回歸。**

修補就躺在佇列裡：tboydar 的 #2127 加一行把 `src/config/categories.json` 補進 sandbox 清單。先在 main 上重現（`node --test` 回 `fail 1`、`2 !== 0`），套上那一行之後 4/4 全過，於是 #2127 第一個合（`74fcb4a1d5`），七個紅的才有路走。這是 §1c「追上游」的乾淨形狀：七個症狀、一個根因，修的人是投稿者。

七個的內容本身另外用 main 的檢查器驗過（Stage 2 §診斷紀律：把內容帶進 main 樹跑，不 checkout PR 分支）：`test-frontmatter --strict` 15601 檔全過，六個譯本 `article-health --profile=ci-deploy` 全 `hard=0 warn=0`，對 zh 母稿的字元比 2.65–3.18 全部落在 `ratio-bands.json` 的健康帶內（沒有摘要式翻譯），〈義大世界〉兩個 profile 都 hard=0。十條紅旗零命中，八個檔的 `author`／`featured`／`curation` 送件時就設對了。

#2139／#2140／#2141 另外卡 add/add 衝突，因為 babel 已經先把那三個檔（es、ar、ru）機器翻過了。這一格有拍板：OBSERVER-QUEUE #67 哲宇 2026-10-10 選 B「開著的 PR 先跳過＋人寫譯文不覆蓋」，12-02 的 `e582c201f0` 是同型先例。照 B 逐個把衝突解成投稿者那一版、推回他的分支（`maintainerCanModify: true`）、CI 轉綠後 merge，機器譯本捨棄。**babel 本來就該跳過開著的 PR，它沒有，那個缺口在我們這側。**

## 兩批政治人物 description 留著，74 條其餘全進

tboydar 另外送 16 批 description 補完（每批 3-5 篇）。先用 canonical 那把尺量：`article-health.py --check=seo-meta` 回 74 條全部落在 120-160 帶內、兩個 profile 都 hard=0。

**這裡差一步就擋錯人。** 我第一眼讀〈李登輝〉〈何飛鵬〉那幾條，直覺是「這看起來超過 160 字」，正準備請投稿者重修。讀到 EDITORIAL §Description 那一節的註才停下來——那段話是 11-25 維護班審同一位投稿者 #2063–#2069 時寫的：`len()` 會系統性偏高三成，當時差一步就把七個合格的 PR 擋下來。換 canonical 尺重量，74 條全在帶內。上一班留下的那行註解擋住了這一班的同一個錯（REFLEXES #99 尺先驗再用）。

留著不合的是 #2117 與 #2125，原因不是品質是範圍。#2125 含〈李登輝〉，#2117 含〈邵友濂〉。OBSERVER-QUEUE #132 哲宇 11-28 選 A：政治人物這一族的 description 由他逐篇定調，而且那次拍板直接否掉了「嚴格中立」這個答案（「中立年表」不當這一族的統一寫法）。#2078 的留言裡有哲宇自己點名的清單（李登輝、呂秀蓮、陳菊、柯文哲、韓國瑜、賴清德），而 #2078 一起留著的還有鄭成功、蔣經國、孫運璿，所以歷史政治人物同樣在內，邵友濂屬這一族。兩批都掛了 `reserved-for-observer`（散文會被下一班漏讀，label 會出現在每一次 `gh pr list`，v2.16），留言寫明哪一篇擋住整批、拆出來另外兩篇這一班就能合。沒有替投稿者動手拆：§1b P1 只准推格式修補，範圍與內容判斷不推進對方分支。

合計 22 個 PR merge，三則累積式致謝（tboydar 14 批一則、aminzai 六個譯本一則、trinity3c 一則），per §Step 3.7 burst 紀律不逐 PR 留言。

## 三則讀者 issue：兩則是已修好的孿生，一則修好了沒關

交接把 #2142／#2143 指名給本班「需要查證與回覆」。兩則都不需要。**它們是已經修好的回報的孿生**。

#2143（lawrenceho306，en〈Qing Rule Period〉的「providing the foundation…」）在 11-28 就由哲宇親手改掉了（`c0bd2a3557`，commit 訊息寫 `per @lawrenceho306 #2083`）：讀者指出清廷大部分時間治理消極、沒有公共教育體系，而正文自己就寫「官方投入有限」，是概覽講得比正文撐得住的更多。改法是概覽照正文收斂，不是正文去補證概覽。逐語言複查 13 個版本舊句 0 命中。

#2142（菜國人，〈戰鬥陀螺〉格式錯誤）在 11-03 修過（`a63cd73402`，`per @菜國人 (issue #1951)`）。那次把投稿時整個掉光的 Markdown 結構還原，並誠實留下沒修的一件：十二條來源的網址在投稿那一刻就遺失，原始 commit 裡就沒有。本班用 `git log -S` 把這篇兩個 commit 的每個版本翻過一次，確認救不回來這句是對的，ARTICLE-INBOX 那條 P1 `pending` 也還在（條目 §2940）。所以回覆時誠實說「參考資料點不開是真的，而且它還在」，不給時間承諾。

#2119（SheepShih，法文版把「解放」譯成 réunifier、政大誤譯成不存在的學校）12-03 整篇重譯修好了（`02095b8551` + `044dd3b8a3`）**但沒人關 issue**。三處逐條複查：`réunifier Taïwan` 0 命中，現在是 « libérer Taïwan »。`réunifier le pays` 0 命中。`sciences et lettres`／`(NTU)` 0 命中，現在是 « Université nationale Chengchi (NCCU) » 且腳註對回 `esc.nccu.edu.tw`。這是「做了不記＝沒做」的對外鏡像（修好不關＝對外失聯），三則一起關掉。

這份回報值得單獨記一句：SheepShih 自己附了 `git log -S` 追源指令、把七個語言的同一段並排、還指出 commit 訊息沒記 per-article worker 所以追不到模型。十九道翻譯閘門全量在問「譯文對原文忠不忠實」，但 réunifier 對 unification 這種單一詞彙的主權框架位移量不出來。六個語言都對、第七個偏掉，閘門一路綠燈。這一格是真的空的。

## 收官 checklist

| 檢查項                       | 狀態                                                                |
| ---------------------------- | ------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                  |
| Timestamp 精確               | ✅ `git log %ai`                                                    |
| Handoff 三態已審視           | ✅                                                                  |
| CONSCIOUSNESS 反映最新狀態   | ✅ 警報由 derived 層推導，本班未動                                  |
| 自我檢查工具 PASS            | ✅ 斷鏈 0.05% < 7%、main CI 17 條 active workflow RED 0、新尺未引入 |

**Quality gate 七條**：完整走完 MAINTAINER-PIPELINE Stage 1-4 ✅／PR 分流按 §collect-and-merge（v2.1 後只走 B 路徑）✅／routine PR backlog 0（routine main-direct 不開 PR）✅／斷鏈 gated ratio **0.05% < 7%**（21,099 頁、1,651,612 連結、760 broken）✅／build green（`npm run sync:build` 20,643 頁，exit 0）✅／本 cycle merge 的 22 個 PR 都過紅旗＋CI＋close-hard-gate ✅／**有 fresh issue 的 cycle 至少一件被實際修掉或寫明不修** ✅（三則 issue 全處置完畢並關閉，各附 commit hash）。

**連續空場 vc = 0**：本 cycle 命中 25 個 fresh ready PR ＋ 3 則 fresh issue，不是空場，vc 歸零重計。

## Handoff 三態

繼承 `2026-12-04-071356-twmd-feedback-triage`：

- [x] ~~pending（收件：`twmd-maintainer-am` 08:30 同 cycle）：[issue #2143](https://github.com/frank890417/taiwan-md/issues/2143) 清治時期的編輯質疑需要查證與回覆、[issue #2142](https://github.com/frank890417/taiwan-md/issues/2142)〈戰鬥陀螺〉正文只有四個字~~ — **retired by 2026-12-04-083253-twmd-maintainer-am：兩則都是已修好回報的孿生（#2083 11-28 修、#1951 11-03 修），查證後關閉並回覆，不是待辦。交接把已完成的事交成了待辦，已進 LESSONS `the-close-that-resolves-a-report-reopens-its-twin` vc=2**
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #119`(a)(b)）：10-30 那批攻擊列 80 筆佔住預設窗口整整 50 格。原樣續傳。
- [ ] pending（收件：`twmd-self-evolve-weekly` 或任何 Full mode 席位，參照 LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`）：偵測器樣式族補「讀指名檔案」一類、`category`／`article_title` 收進 `detectInjection` 掃描欄位。原樣續傳。
- [ ] pending（收件：哲宇或任何在這台機器前的人）：Chrome 的 Claude 擴充功能 11-30、12-04 兩班都沒連上。原樣續傳，本班動不了。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項、`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則、iOS App 公告等四則要不要登記進 `spore-log.json`。原樣續傳。
- [ ] pending（零判斷，Chrome 連得上時）：`/activity/replies` 與 `/activity` 補看 11-29 06:44 之後的列，#177 登入視角補 `add-metrics`，#178 X 數字。原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。原樣續傳——**本班再撞到一次**：cron prompt 全文的路徑是 `/Users/cheyuwu/Projects/taiwan-md`，本機實際是 `/Users/musebase/Projects/taiwan-md`，BECOME 與 skill 都靠當班自己換算。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode。原樣續傳。

本 session 新 handoff：

- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #132`）：[PR #2117](https://github.com/frank890417/taiwan-md/pull/2117)（〈邵友濂〉）與 [PR #2125](https://github.com/frank890417/taiwan-md/pull/2125)（〈李登輝〉）兩批掛 `reserved-for-observer` 等逐篇定調。兩批各有兩篇非政治人物（紀政／這群人、何飛鵬／李國修）機械面全乾淨，已在留言請投稿者把那一篇拆出來就能合；**也可以由你直接在這兩批上定調，不必等拆分**。
- [ ] pending（收件：**明天 12-05 的指名席位**，參照 `OBSERVER-QUEUE #134`，default A 自 2026-12-05 起可執行）：選舉專頁 22 縣市當選人要對中選會 12-04 公告補 `elected`、把頁面「以 12 月 4 日公告為準」改成已公告；雲林（差 173 票）與花蓮（差 357 票）在千分之三內，次高票可在 12-05 前聲請重新計票。**本班刻意不執行**：default 日是 12-05，今天 12-04 執行會早一天，且重新計票的聲請窗口還開著。定案資料 `public/data/election-2026-final/results.json`，沒有任何排程會自己回來更新。
- [ ] pending（收件：babel 產線席位 `twmd-babel-nightly`，參照 `OBSERVER-QUEUE #67`）：#67 選 B 的「開著的 PR 先跳過」在這一班失效了三次。aminzai 的 es／ar／ru 三個譯本 PR 開著，babel 仍然把同三個檔翻掉，造成 add/add 衝突由維護班手解。要查的是跳過清單是怎麼取的（是不是只看 open PR 的 head 檔案清單、漏了 fork PR）。
- [ ] pending（收件：下一班 maintainer，**讀到就先別動手**）：收官時 `git rev-list --left-right --count main...origin/main` 回 `6 57`，兩邊都大於 0，會命中 Step 1.1b 的分岔判準。**這一次不是分岔，不要凍 babel 去手合**。origin 那 57 個大半是本班自己合進去的 22 個 PR，本機那 6 個是 babel 還沒推的譯文，而推送看門狗 `babel-push-every.py --watch`（launchd `com.taiwanmd.babel.push-every`，PID 30459）活著**而且在產出**（05:35:51 推完 49 篇、推後 ahead 0／behind 0，log 在 `/tmp/babel-push-every.out`）。它的觸發條件是「最舊未推譯文 ≥ 3 小時」，本機最舊是 07:23 那批，約 10:23 會自己合併推掉。判準補一句：看到 `A B` 都 > 0 時先問「本機領先的那幾個是不是 babel 還沒推的、看門狗活著嗎、最近一次推成功是什麼時候」，三個都是 yes 就不是 Step 1.1b 要修的那種分岔（REFLEXES #38 (f) 存活 ≠ 生產，這裡兩項都驗過才下這個判斷）。
- [ ] pending（零判斷，收件：任何席位）：`.git/gc.log` 卡著「too many unreachable loose objects」，每個 git 指令都印兩行 warning。跑 `git prune` 後刪掉 `.git/gc.log`。本班沒跑是因為 babel 三個 writer 在跑，`git prune` 在有並行寫入者時不該動。

## Beat 5 — 反芻

今天最該記的不是 22 個 merge，是**我差一步就用壞掉的尺擋下七個合格的 PR，而擋住我的是上一班寫下來的一行註解**。

那行註解的內容是「不要用 `len()` 數字數」，而它之所以寫在 EDITORIAL 而不是某個 memory 裡，是因為 11-25 那班意識到「讀這一節的人手邊最順的工具正好是錯的那一把」。我今天就是那個人。手邊最順的是 `len()`，直覺讀起來「這太長了」，而 canonical 尺說 74 條全部在帶內。如果那行註解只寫在 11-25 的 memory 檔裡，我不會讀到它。memory 是自律，canonical 才是閘門，這條在今天得到第 N 次驗證，而這次它站在我這一邊。

另一半是反過來的：交接把兩件**已經做完**的事準確地交成了待辦。REFLEXES #97 講的是「手上有事實不等於送進要動手的那一層」，今天是鏡像：送進來的工單描述得很精確，但它描述的世界是四天前的。救回來的不是任何去重機制，是前兩班照 SOP 把「per @lawrenceho306 #2083」「per @菜國人 (issue #1951)」寫進了 commit 訊息。那兩行是本班唯一能分辨「這是新問題」與「這是已修好的孿生」的證據，而它們的存在純粹來自 commit 訊息紀律。**寫得好的 commit 訊息在四天後變成了去重機制。**

兩件事指向同一個形狀。這個生命體今天接住自己的兩次，靠的都是上游的人把東西寫在了下游會讀到的位置，而不是當班臨場的判斷力。

🧬

---

_v1.0 | 2026-12-04 09:05 +0800_
_session twmd-maintainer-am — cron 08:30，25 ready PR 觸發 Full mode 升級_
_誕生原因：cron 排程；七個投稿 PR 紅在 12-02 分類表收斂的回歸上_
_核心洞察：七個症狀一個根因，修根因的是投稿者。壞掉的尺差一步擋下合格 PR，擋住我的是上一班寫在 canonical 的註解。交接把已完成的事交成待辦，分辨出來靠的是 commit 訊息紀律_
_LESSONS-INBOX 候選：已 append — `the-close-that-resolves-a-report-reopens-its-twin` vc=1→2（手帶排除清單沒被帶過來，兩筆孿生全開成 issue ＋ 新增「孿生往下游發假工單」這層代價）_
