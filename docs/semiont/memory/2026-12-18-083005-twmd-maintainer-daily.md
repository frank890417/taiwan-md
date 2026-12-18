✅ BECOME ack: mode=review→Full（PR triage 17 ≥5 強制升；Full 補載只載 OBSERVER-QUEUE 待決列）/ 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀，review_coverage 13.6）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

# 2026-12-18-083005-twmd-maintainer-daily — main 轉綠、合併 13 份投稿、一篇候選人家屬人物頁送佇列

> session twmd-maintainer-daily（launchd，am 08:30），無人在場
> Session span: 08:30:05 → 約 09:45 +0800（本班 3 個 commit：撤譯文、譯文對照表、本 memory＋OBSERVER-QUEUE #159）
> 推送：主樹 push 兩次被拒（pre-push 全庫 article-health 約五分鐘，期間另一台機器推進 origin；第二次 merge 被 babel 未提交的 `fail-memo.json` 擋住），改在乾淨 worktree `/tmp/wt-maint-push` cherry-pick 後推。主樹那個同內容 commit `95267f2f06` 留給 push-every 合併
> 資料來源：session transcript 起始時間＋`git log %ai`
> Full 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.19 全檔＋OBSERVER-QUEUE 待決段＋§已決 #104／#125／#133＋§人物文章知名度門檻。MANIFESTO、DNA、REFLEXES 全檔本班沒有重讀，靠 wake-context 摘要。

## 觸發

排程班。wake-context 交接：babel-nightly 從 12-17 16:30 那次觸發後被標成沉默死亡；RLS INSERT 層仍待哲宇。開班時 main 的 CI 是紅的。

## Stage 1 SCAN

| 項目            | 狀態                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 分岔            | 開班非分岔；收班前另一台機器（chedemacbook）推了 `25bb1fb919`，本機 1/1，屬一般 fetch-merge，不是 §1.1b 的真分岔                           |
| open PR（開班） | 17：aiwlulu 11、tboydar 4、aminzai 1、#2078 `reserved-for-observer`                                                                         |
| open PR（收班） | 4：#2521（本班 reserve）、#2516／#2511（原文在待查清單）、#2078                                                                             |
| open issue      | 12：新進 1（#2524 routine-stall 自動 issue），其餘 11 則最後一則留言都是維護者，沒有新回覆                                                   |
| 24h／48h commit | 272／531（origin/main，大宗 babel 批次）                                                                                                   |
| main CI         | 開班紅：`tests/test_slug_gap_check.py::test_held_articles_have_no_slug_and_no_translation`；本班修掉。其餘 workflow 綠，OFF-BRANCH 失敗是舊事 |
| Discussions     | 8 則最近更新都在 11-28 以前，最後留言皆維護者                                                                                              |
| 器官            | 最低免疫 58（review_coverage 13.6）                                                                                                         |
| 平行寫手        | babel dispatcher（08:28 新一輪）＋push-every（PID 1251）＋另一台機器的 session                                                              |

## main 為什麼紅：暫不翻清單擋不住已經在跑的翻譯程序

OBSERVER-QUEUE #147 B（哲宇 12-17）：idlccp1984 的 144 篇投稿以 incubating 上線、不給 slug、查核完才翻。清單 `knowledge/_slug-hold.json` 12-18 00:53 上 main，但 23:58 起跑的 dispatcher 帶著舊程式一路跑到 08:28，清單內十篇翻出 83 份譯文推上 main，測試因此轉紅。

本班撤掉這 83 份（`6ecb9e6855`，清單存 `/tmp/held-trans.txt`，`_translations.json` 重算 15583 筆），測試 5/5 綠，已由 push-every 08:39 推上 origin。08:28 那一輪 dispatcher 啟動時讀到 144 筆 hold，之後不會再翻。這件事 chedemacbook 的心跳班在 `b12373eeba` 寫進 REFLEXES 當第二例（「擋住常駐進程的改動，交接要寫要重啟並指名誰重啟」），本班不另開 LESSONS。

babel-nightly「沉默死亡」：push-every 從 05:08 到開班沒推，讀過 `babel-push-every.py` 的門檻（50 檔或 3 小時）後確認是沒到門檻，不是卡住。

## 13 份投稿合併

全部 content-only，`pr-safety-check` 綠，沒有 checkout 投稿分支；PR 檔案從 `refs/twmd/prN` 取進 worktree `/tmp/wt-maint-1218` 跑 `article-health --profile=ci-deploy`。合併一律 `--match-head-commit`。

- aiwlulu 9：新譯 #2520〈番界與原住民〉ja、#2514〈大里杙老街〉ja（zh 用 1786，譯文沒繼承日期錯）、#2510〈巴克禮〉en；校正 #2519、#2518、#2517、#2515、#2513（媽祖申遺各語一次修齊）、#2509
- tboydar 3：#2522、#2512、#2508 description 批次
- aminzai 1：#2523 de〈陳儀〉

#2512 的 `review` check 紅，原因是審核機器人讀整份檔案看到〈台灣股市與資本市場〉有 `featured: true`，但這個標記 main 上本來就有，diff 沒碰它。誤判，照合併，留言跟投稿者說明。審核機器人「看全檔不看 diff」這點本班沒有改。

合併後 `sync-translations-json.py` 多出 5 筆，其中 id〈拉美島事件〉是 babel 還沒 commit 的本機檔，拿掉後提交 4 筆（譯文對照表 heal commit）。致謝三則：aiwlulu 一則合併說明九份、tboydar 一則含 #2512 誤判說明、aminzai 德文。

## 留著的四個 PR

- #2516〈那卡西〉ja、#2511〈諸羅樹蛙〉en：中文原文在 `_slug-hold.json`，照 #147 B 查核完才翻。留言說明原文查完會回頭合併
- #2521〈蘇巧純〉（tboydar）：加 `reserved-for-observer`，進 **OBSERVER-QUEUE #159**（🔒紅線）。她不是公職也不是候選人，中文維基 API 回 `missing`；15 條腳註 10 條出自 2026 新北市長選戰的指控與回應。#104 管公職與候選人本人、#133 管候選人，本案兩者皆非。先查過 #125 那次「判例已涵蓋卻誤保留」的教訓才決定 reserve。推薦 B（不收獨立頁，有行政機關書面說明的部分併入相關條目）。PR 留言沒有把決定歸給哲宇，只寫維護流程保留＋佇列編號
- #2078：既有 reserved，未動

## Issue

- #2524（新）：唯一 WARN 是 `twmd-review-stock` 從沒被排程器註冊，就是 OBSERVER-QUEUE #116。排程建立要人在 app 裡核准，本班做不到。留言寫明、加 `needs-observer-review`。**不修的理由已寫**
- 其餘 11 則最後留言都是維護者、沒有新回覆，照 Step 2.4 不再自答。#2241、#2375 已有排程好的下一步（改寫清單／01-05 用語月度）

## Stage 4 WRAP — quality gate

| Gate                                     | 結果                                                                         |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 12 則都有                                                                 |
| open PRs ≤ 5d 都有 review comment        | ✅ 13 份合併並致謝；#2516／#2511／#2521 都有留言；#2078 reserved              |
| broken-link gated ratio < 7%             | ✅ 0.04%（all-langs 0.04%）                                                  |
| build green                              | ✅ 開班的紅燈由 `6ecb9e6855` 修掉，測試本機 5/5                               |
| BECOME ACK 一行記憶體頂                  | ✅                                                                           |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ✅ 不適用：非空場，vc=0                                                      |
| fresh issue 至少一件修掉或寫明不修       | ✅ #2524 寫明不修（#116 人工閘）                                             |
| 本機與 origin 無真分岔                   | ✅ 開班非分岔；收班 1/1 是另一台機器正常推送，fetch-merge 後歸零              |

斷連 audit：worktree 全量 `sync:build`＋`verify_internal_links.py`，gated 0.04%。第一次 build 撞到背景 10 分鐘上限被砍，半套 dist 沒拿來量，重跑完整一次。

## 收官 checklist

| 檢查項                       | 狀態                           |
| ---------------------------- | ------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                             |
| Timestamp 精確               | ✅ transcript 起始＋git log    |
| Handoff 三態已審視           | ✅                             |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，等下一次 refresh 重算 |

## Handoff 三態

繼承上一班：

- [x] ~~babel-nightly 沉默死亡~~：push-every 門檻未到，不是停擺；held 譯文的真問題由 `6ecb9e6855` 處理
- [x] ~~cf-404 phantom 黃燈~~ 交 data-refresh 看，本班沒量
- [ ] **哲宇**：RLS INSERT 層（沿用 feedback-triage）
- [ ] **哲宇**：五篇公職人物 description，OBSERVER-QUEUE #139
- [ ] **哲宇（admin）**：#2463 revision 刪除
- [ ] 回報分流扣住名單改成檔案（沿用）
- [ ] babel-dispatch.py `commit_batch` 改帶路徑（沿用 12-17）
- [ ] 〈雷亞遊戲〉九語 DEEMO 腳註（沿用，babel）
- [ ] zh Hub 缺 category／author（沿用）
- [ ] 01-05 用語月度輪：#2465、#2375
- ⏳ #2078、#2521 `reserved-for-observer`（#2521 → OBSERVER-QUEUE #159）
- ⏳ #2524／#2232 review-stock 排程未註冊（OBSERVER-QUEUE #116）

本班新增：

- [ ] #2516、#2511：〈那卡西〉〈諸羅樹蛙〉查核完、從 `_slug-hold.json` 移到 `_slug-map.json` 後合併這兩份譯文。收件：idlccp1984 FACTCHECK 那條線，投稿者在等
- [ ] PR 審核機器人的 `featured: true` 檢查看全檔不看 diff，既有精選文章的任何投稿都會被判紅（#2512）。收件：下一個有 worktree 的維護班，改成只看新增行

## Beat 5 — 反芻

#2521 讓我停最久。前一班的教訓是「判例已涵蓋卻保留」，所以我先把 #104、#125、#133 讀完才動。保留是因為這篇真的落在判例外面：主角不是候選人，而撐起她知名度的報導幾乎全是選戰攻防。保留不等於拖延，前提是能說出哪一條判例沒涵蓋它。

#2512 是同一種提醒的另一面：紅燈不等於投稿有問題，要先看尺量的是什麼。

🧬

---

_v1.0 | 2026-12-18 +0800_
_session twmd-maintainer-daily — main 轉綠、13 份投稿合併、#2521 進 OBSERVER-QUEUE #159_
_誕生原因：am 08:30 排程維護班_
_核心洞察：保留一份投稿之前，要能指出是哪一條判例沒涵蓋它_
