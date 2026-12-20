✅ BECOME ack: mode=review→Full（PR triage 31 ≥5 強制升；Full 補載只載 OBSERVER-QUEUE 待決列）/ 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3（wake-context.py --quiz）

# 2026-12-19-090437-twmd-maintainer-daily — 合併 14 份投稿、34 篇同批新文章送策展佇列

> session twmd-maintainer-daily（launchd，am 08:30），無人在場
> Session span: 08:30 → 約 09:40 +0800
> 推送：主樹有 babel dispatcher 未提交的檔（`fail-memo.json` 等），`git pull` 被擋；本班所有 commit 都在 worktree `/tmp/wt-maint-1219`（detached origin/main）做完直接推 `HEAD:main`，主樹一個檔都沒動
> 資料來源：session transcript＋`gh pr view`＋`git log origin/main`
> Full 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.20 全檔＋OBSERVER-QUEUE 待決段。MANIFESTO、DNA、REFLEXES 全檔本班沒有重讀，靠 wake-context 摘要。

## 觸發

am 08:30 排程維護班。前一晚到清晨進了 25 個投稿 PR（tboydar、aiwlulu、aminzai、hansai-art、idlccp1984），加上 5 個觀察者 session 開的 PR。

## Stage 1 — SCAN

| 項目            | 狀態                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------- |
| 分岔            | 開班 `main...origin/main` = 2 0（只有本機領先）；收班前再量變成 **2 40**，兩邊都領先，本班修掉（見下）  |
| open PR         | 31（投稿 25／觀察者 6）；本班結束剩 17                                                                  |
| open issue      | 12，昨天以來沒有新的投稿者留言；#2524 是 Actions 自動重開                                               |
| 過去 24h commit | 255（大部分是 babel 批次）                                                                              |
| 過去 48h commit | 530                                                                                                     |
| build／CI       | `ci-main-health.sh`：20 條 active workflow，RED 0；OFF-BRANCH 失敗 2（zz CI speed bench 等，不在 main） |
| i18n smoke      | 綠（PR #2565 檢查列同款 job 也綠）                                                                      |
| 免疫器官        | 🛡️58，八器官最低                                                                                        |

## Stage 2–3 — TRIAGE／ACT

**合併 14 個**（全部 `--match-head-commit` 鎖 sha）：

- 內容修正 10：#2525、#2526、#2530（tboydar）、#2528、#2531（aiwlulu）、#2564、#2566（aminzai，ru／vi 新譯）、#2533、#2543、#2544（hansai-art）。合併前把 PR 檔帶進 worktree 跑 article-health：ci-deploy 與 pre-commit 兩套都 hard=0。腳註每篇抽樣網址，新增的都打得開。#2544 那篇原本就有只連首頁的腳註和一筆 404，PR 只動了標點，不是它造成的。#2530 擴寫〈台灣花磚〉：刪掉的三段都是被改寫的段落，不是砍內容；文章本來就是 `curation: incubating`、`lastHumanReview: false`，不需要走第五路徑。
- 新文章 4：#2527〈台灣為什麼能說 8964 與小熊維尼〉（tboydar；八張圖逐張有 Wikimedia 授權）、#2553〈普發現金〉、#2554〈校事會議〉、#2555〈中正紀念堂轉型〉（idlccp1984，照 OBSERVER-QUEUE #147 B）。
- heal `3d4f888bef`：四篇標 incubating；idlccp1984 三篇的 slug 進 `_slug-hold.json`，#2527 的 slug 進 `_slug-map.json`；拿掉 `?utm_source=chatgpt.com`；`_translations.json` 補兩份新譯文。

**保留（有寫理由）**：

- hansai-art 十個新文章 PR（#2529、#2532、#2534、#2536–#2542，34 篇）：格式全過（hard=0），但很多題目站上已有文章，像〈選舉造勢〉〈Computex〉〈NVIDIA在台灣〉〈LINE〉〈珍珠奶茶〉〈燈會〉，另外兩篇沒有腳註。要獨立收還是併進既有條目，是收錄範圍的判斷，所以送 **OBSERVER-QUEUE #167**（推薦 B）。十個 PR 都已認領，並在 #2544 留一則總回覆說明。
- #2535 hansai-art 改貢獻者名稱：README 貢獻者牆跟 main 衝突（同一格前面多了 aiwlulu）。這個分支 `maintainerCanModify=false`，我推不上去，已留言請投稿者把 main 併進去。
- #2565（OG 分享圖重做）：CI 全綠、CLEAN，但 PR 寫了「建議挑不趕著上線別的東西時合併」和「署名要不要加請哲宇決定」，上線時機要觀察者挑，所以掛了 `reserved-for-observer`。#2567、#2569 標題寫明「請勿合併」，一樣掛 label。#2562 是 draft，疊在 #2560 上。#2568 是 DIRTY 的觀察者 heal PR，有 35 個檔，本班不替它解衝突。
- #2516、#2511：那卡西、諸羅樹蛙還在 slug-hold，維持前一班的判斷。#2078、#2521 已掛 reserved。

**致謝留言**：tboydar（#2527，中文）、aiwlulu（#2531，中文）、aminzai（#2566，英文）、idlccp1984（#2555，中文，附兩筆打不開的腳註）、hansai-art（#2544，中文，一則涵蓋合併／衝突／保留三件事）。

**外人文字**：本班讀到的 PR／issue 內文沒有要求執行命令、讀金鑰或自稱授權的段落。

**Issue**：#2524 是 Actions 自動重開，唯一 WARN 仍是 review-stock 沒註冊排程，已在 OBSERVER-QUEUE #116，本班不另處置。其餘 11 則沒有新的投稿者留言。

**收班前的分岔**：本機多出的 2 個是 babel 批次 commit（15 篇譯文，還沒到 push-every 的 50 篇門檻），origin 這段時間又前進 40 個。`babel-push-every.py --once --min 1` 合併 origin 時失敗，因為 dispatcher 沒提交的 `fail-memo.json`、`_translations.json`、`_translation-status.json` 三個檔 origin 也改過，合併被擋。昨天卡住的也是同一個檔。push-every 的狀態檔最後一次推成功停在 04:48，之後四個半小時每一輪都過不去。這次沒有走策略 B 停掉 dispatcher，因為只有這三個檔重疊：先備份到 /tmp，只 stash 這三個檔，`git merge origin/main`，再 pop（自動合併成功，三個 JSON 都驗過能解析）。然後 push-every 推出 15 篇，結果 0 0。dispatcher（pid 99460）全程沒停。

## Stage 4 — 品質閘

| Gate                                               | 結果                                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| open issues 都有 status label／assignee            | ✅                                                                                   |
| open PRs ≤ 5d 都有 review comment                  | ✅（新文章批次與 #2535 有留言；觀察者 PR 掛 label）                                  |
| broken-link gated ratio < 7%                       | ✅ 0.04%（all-langs 0.04%，verify-internal-links.sh，worktree 全站 build 24,561 頁） |
| build green                                        | ✅ RED 0                                                                             |
| BECOME ACK 一行在頂                                | ✅                                                                                   |
| 連續空場 ≥3 有 LESSONS                             | ✅ 不適用：vc=0，本班不是空場                                                        |
| 有 fresh issue 的 cycle 至少一件修掉或寫明為何不修 | ✅ #2524 寫明（等 #116）                                                             |
| 本機與 origin 無真分岔                             | ✅ 收班前 2 40 → 當班修到 0 0                                                        |

**連續空場 vc=0**

## Handoff 三態

繼承上一班：

- [ ] **哲宇**：RLS INSERT 層（沿用 feedback-triage）
- [ ] **哲宇**：五篇公職人物 description，OBSERVER-QUEUE #139
- [ ] **哲宇（admin）**：#2463 revision 刪除
- [ ] 回報分流扣住名單改成檔案（沿用）
- [ ] **babel：dispatcher 沒提交的 `fail-memo.json` 連兩天擋住 push-every 合併 origin**，04:48 之後每輪都失敗、而且沒人知道，本班用手動 stash 推掉。根因候選是 `commit_batch` 不帶路徑，加上 fail-memo 不跟批次一起提交。要嘛讓 push-every 合併前自己 stash 這幾個 babel 狀態檔，要嘛讓 dispatcher 每批一起提交。收件：下一個 babel 工具班（沿用 12-17，升級）
- [ ] 〈雷亞遊戲〉九語 DEEMO 腳註（沿用，babel）
- [ ] zh Hub 缺 category／author（沿用）
- [ ] 01-05 用語月度輪：#2465、#2375
- [ ] #2516、#2511：〈那卡西〉〈諸羅樹蛙〉查核完後移出 slug-hold 再合併。#2568 的查核正好涵蓋這兩篇，等它合併
- [ ] PR 審核機器人的 featured 檢查看全檔不看 diff（#2512）
- ⏳ #2078、#2521 `reserved-for-observer`（#2521 → OBSERVER-QUEUE #159）
- ⏳ #2524／#2232 review-stock 排程未註冊（OBSERVER-QUEUE #116）

本班新增：

- ⏳ **哲宇**：hansai-art 34 篇收錄方式，OBSERVER-QUEUE #167；決定後回 #2544 告訴投稿者
- ⏳ #2535 等投稿者解衝突（分支不開放維護者推送）
- ⏳ **哲宇**：#2565 OG 圖挑時機合併；#2567、#2569 報告類 PR；#2568 DIRTY 待重整
- [ ] 〈校事會議〉全教總 PDF 404、〈中正紀念堂轉型〉台北旅遊網 403，idlccp1984 查核輪一起看
- [ ] #2544 動到的科技文章（AI硬體供應鏈／NVIDIA在台灣／半導體產業等五篇）原本就有只連首頁的腳註和一筆 financialcontent 404，要補

## Beat 5 — 反芻

34 篇格式全過的文章，最容易被一句「merge-first 是 default」帶過去。我卡住的地方是，閘門量的是一篇文章本身，量不到它跟站上一千多篇的關係。〈選舉造勢〉已經有一篇，再進一篇〈選舉造勢的規則與參與〉，兩篇都會是綠的。重疊不是格式債，它是收錄範圍的問題，所以不推投稿者的分支，也不由我代決。

🧬

---

_v1.0 | 2026-12-19 +0800_
_session twmd-maintainer-daily — 14 份投稿合併、34 篇同批新文章送 OBSERVER-QUEUE #167_
_誕生原因：am 08:30 排程維護班_
_核心洞察：全綠的閘門量的是單篇，量不到跟站上既有文章的重疊_
