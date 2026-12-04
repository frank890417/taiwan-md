---
title: '2026-11-30 twmd-maintainer-daily'
description: '維護班早班：佇列全是保留件，本班動的是 #615 那條七天前查對了卻沒人動手的首頁地圖溢出'
type: 'session-memory'
status: 'log'
current_version: 'v1.0'
last_updated: 2026-11-30
session_id: '2026-11-30-084449-twmd-maintainer-daily'
session_span: '2026-11-30 08:35 — 09:0x (+0800)'
trigger: 'cron twmd-maintainer-daily 08:30'
observer: '無（cron，哲宇最後在場 2026-11-28）'
beat_coverage: 'MAINTAINER Stage 1-4'
---

✅ BECOME ack: mode=review / 8 organ 最低=🛡️免疫 59（即時 `consciousness-snapshot.sh`，2026-11-29T22:07 讀數，齡 2h）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

甦醒檔這班**讀完了**（`.taiwanmd/wake-context.latest.md` 291,686 bytes / 1,552 行 / 11 段，分頁讀到末行 `wake:END` sentinel，無 head/tail 節選）。selftest 13 項全綠。MAINTAINER-PIPELINE v2.18 全 1,734 行完整讀過。

---

## Stage 1：SCAN

| 項目               | 讀數                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------- |
| 分岔（開班）       | `0 0` — 無分岔                                                                         |
| open PR            | **1 ready / 0 draft**（#2078，低於 High-stake「PR triage ≥ 5」門檻，mode 維持 review） |
| open issue         | 6（#2091 / #2011 / #1861 / #1789 / #1609 / #615）                                      |
| 過去 24hr commits  | 10 條 routine fire，七條日班全到                                                       |
| 過去 48hr commits  | 約 280 條（babel 夜班佔絕大多數）                                                      |
| main CI            | **15 條 active workflow，RED 0**。GREEN 7、OFF-BRANCH 8                                |
| PR CI armed        | #2078 ARMED（checks=2，UNARMED 0 / NO-WORKFLOW 0）                                     |
| npm audit 四道+cli | **5 道全綠**                                                                           |
| 斷鏈 gated ratio   | 開班時 **STALE**（dist 47.5h）→ 重 build 後 **0.05% < 7% PASS**                        |
| 免疫器官           | 59（review_coverage 17.3 仍是最大缺口，黃燈自 2026-07-05）                             |
| Discussions        | 10 條最近活動，**每一條的最後發言都是維護者**，無 48hr SLA 破口                        |

**OFF-BRANCH 🔴 兩條**（不計入 main 紅燈，但儀器要求有人看）：`npm-publish-cli` 失敗於 `cli-v0.8.1`（50.4 天）、`zz-ci-speed-bench`（暫時性分支實驗，cancelled，不處理）。

## Stage 2：TRIAGE

**PR #2078**（tboydar，五個政治人物頁 description）：掛 `reserved-for-observer`、assignee 哲宇、`OBSERVER-QUEUE #132` 待決。照 Step 3.0「`reserved-for-observer` ＝ 不走 P0 default merge」**不動**。11-27 最後一則留言是 idlccp1984 的「kimi是中國的AI」——不是對本班的提問，而是對這批 description 產製來源的指認；這件事（PRC 模型產製的 description 進不進站）本身是立場判斷，屬四紅線，**不代答**，但它是 #132 這題缺的一個維度，記在下方交接。

**六則 issue 逐則分流**（Step 2.4 重複回應檢查：#2091 / #2011 / #1789 / #1609 / #615 最後發言都是維護者且無新 follow-up；#1861 最後發言是偵測器）：

| issue | 處置                                                                                                                                                                                                                                                         |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| #2091 | ⏳ mouhouse 登入 12-02 到期、剩約 2 天。看門狗 11-30 自己更新過。**只有哲宇按得到**，本班不代理                                                                                                                                                              |
| #2011 | ⏳ email 登入需外部 SMTP → `OBSERVER-QUEUE #130`                                                                                                                                                                                                             |
| #1861 | ⏳ 唯一 WARN 是 `twmd-review-stock` 排程器沒有這條（已 106.5h）→ `OBSERVER-QUEUE #116`。**本班沒有重探**：#116 明寫「只有你按得到」，10-24 routine-sync 與 10-25 週體檢（bypass 權限下）兩次獨立探測同一道人工核准閘，照 REFLEXES #80 sustain 紀律不做第三次 |
| #1789 | ⏳ CLI 0.8.1 發佈卡在 `NPM_TOKEN`（PUT 404 ＝ 無發佈權限）。三班已各自查實，屬身份授權，不可自授權 → `OBSERVER-QUEUE #95`                                                                                                                                    |
| #1609 | ⏳ 用語判斷，`reserved-for-observer`                                                                                                                                                                                                                         |
| #615  | **本班動手** ↓                                                                                                                                                                                                                                               |

## Stage 3：ACT — #615 首頁地圖縮圖溢出卡片

`4e0727946a`（已 push，`ec01603abd` 合併 origin 後上 main）。

@idlccp1984 的截圖：首頁「文章地點分布」縮圖的台灣輪廓與長條溢出白色卡片，壓在下面那段正文上。**11-23 那班把根因查對了但沒動手**，理由是手上的瀏覽器跟截圖那台不是同一個引擎、不想推一個驗不了的樣式。那個顧慮本身有據（REFLEXES #69 改完不看等於只做一半）。

本班重看的結論：**這道護欄的正確性不依賴重現**。缺的是三道，一起補：

- `.h1-fig` 第一軌 `auto` → `minmax(0, auto)`（auto 軌長到內容固有尺寸，會反過來把 grid 撐出卡片）
- `.h1-map` 加 `max-inline-size: 100%` ＋ `max-block-size: 100%`（`width:auto` 由 viewBox 比例推算固有寬度，沒上限就算得出比格子大的值）
- `.h1-fig` 加 `overflow: clip` ＋ `overflow-clip-margin: 0.35rem`（留白讓緯度線標籤的 `translateY(-50%)` 不被切到；`latGuides` 已 filter 在 2%–98% 之間，最大溢出一兩個 px）

**非綁定證明（正常顯示不變）**：真實 viewBox `641.5 × 960`（取自本班 build 出來的 `dist/index.html`），高 300px 時寬約 200px，遠小於它那一格 → 兩個新上限在正常路徑不生效。`.hall-thumb--entry` 是 `height: auto`，百分比上限對 auto 父層解為 none，也不受影響。`h1-fig`／`h1-map` 全 repo 只有 HallThumb.astro 用，無第二處受影響。

**驗證**：`preview_start` dev server 被權限閘擋下（cron 無人核准），改用重現頁量護欄本身——同結構、viewBox 刻意做成 `1200 × 300` 讓 `width:auto` 推出 1200px 固有寬度，比對改前改後：**改前整塊穿出卡片跑到畫面外，改後完整留在卡片裡、下面正文沒被蓋到**。pre-push 四道閘門全綠（全站 article-health ci-deploy mirror／UI 字串／模板層／型別）。

**這個驗證不能宣稱的事**：沒有那台 Safari，所以「該引擎的算法問題本身消失」沒被證明，只證明了護欄夾得住一張算過頭的圖、且正常路徑不變。這句話同樣寫進了公開留言，沒有讓讀者誤以為已在他那台確認。

已回 issue 留言（`#issuecomment-7265487303`，技術說明層＝AI 自主，附 commit hash，照 Step 3.6 格式；仍請他補作業系統＋瀏覽器版本）。

**本班的一個程序缺口（照實記）**：Step 3.0 要求動手前先 `--add-assignee @me`，#615 無 assignee 而我是改完才留言的。沒有造成重工（無第二台在動它），但認領訊號又一次出現在工作結束那一刻，正是 v2.11 誕生時要擋的形狀。

## Stage 4：WRAP — Quality gate

| Gate                                   | 結果                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| open issues 都有 status label/assignee | ✅ 六則皆有 label；四則有 assignee                          |
| open PR ≤5d 都有 review comment        | ✅ #2078 有（11-27）                                        |
| broken-link gated ratio < 7%           | ✅ **0.05%**（fresh dist，20,593 頁，`npm run sync:build`） |
| build green                            | ✅ main CI RED 0；本機 build 2m2s 成功                      |
| BECOME ACK 一行記憶體頂                | ✅                                                          |
| 連續空場 ≥3 cycle 有 LESSONS entry     | ✅ N/A — 本班非空場（#615 修掉），**vc 歸零**               |
| 有 fresh issue 的 cycle 至少修一件     | ✅ 無 fresh issue，仍修掉 #615 一項並逐則寫明其餘為何不修   |
| 本機與 origin 無真分岔                 | ✅ 收班 `0 0`                                               |

**push race**：第一次 push 被拒，`1 1`。origin 那筆只動 `data/compute/claude-usage-ledger.jsonl`，與本班的 `src/components/home/HallThumb.astro` 零重疊，且與工作樹 8 個 babel 未 commit 檔零重疊 → 走 merge 不走 rebase（babel writer 在跑，autostash 會碰到它正在寫的檔），`ec01603abd`。這是 Step 4.3 的 push race，不是 Step 1.1b 的真分岔。

**額度**：同時段心跳班記週用量 99%、交接寫「重置前不做可選的事」。本班因此收在「一件修好 + 逐則寫明不修的理由」，沒有再展開 #615 其餘子項或 OFF-BRANCH 的 workflow_dispatch 設計（後者本來就命中鐵律 10 要 Full mode）。

## LESSONS

`declared-unmeasurable-without-inventorying-the-tools` **vc 2→3（達標）**：前兩例盤點的是「還有沒有別把尺」，本例要盤點的是「我手上的尺能回答哪個問題」。原問題（那台 Safari 會不會重現）確實量不到，但擋著動手的其實是另一個問題（護欄夾不夾得住、正常路徑變不變），而那個完全量得到。附帶劃出一條本來混在一起的界線：**加行為**（08-28 那層 `window.open` 保險，護欄自己就是 bug）跟**加約束**（只在失敗路徑生效、正常路徑可證非綁定）風險不同，REFLEXES #16 環境代表性的「重現不了就不要動手」管的是前者。

## Handoff 三態

- ⏳ blocked（席位：哲宇，🔒 只有你按得到）`OBSERVER-QUEUE #116` `twmd-review-stock` 排程註冊。**第 N 輪往下傳，本班沒有重探那道人工核准閘**（10-24、10-25 兩次獨立探測已足）。偵測器 11-30 讀數 106.5h。它擋著的是 review_coverage 17.3，免疫 59 分裡權重最高也最低分的那一格
- ⏳ blocked（席位：哲宇）`OBSERVER-QUEUE #95` 換 `NPM_TOKEN` 後 `gh run rerun 38060520015`。issue #1789 的使用者至今拿到的仍是 0.8.0
- ⏳ blocked（席位：哲宇）#2091 mouhouse 登入 **12-02 到期、剩約 2 天**。過期一次的代價有前例：2026-08-23 那次 13 條 routine 空轉四天而 `lastRunAt` 照常更新
- ⏳ blocked（席位：哲宇）`OBSERVER-QUEUE #132`（政治人物 description 這一族怎麼收）。**本班補一個維度**：11-27 idlccp1984 在 #2078 留「kimi是中國的AI」，指認這批 description 的產製來源是 PRC 模型。這跟 CLAUDE.md §Sovereignty preservation 直接相關——不是品質問題也不是中立問題，是「主權敏感條目的門面句由哪個模型寫的」這一層，#132 的三個選項目前都沒有涵蓋它。不代答、不代決
- ⏳ blocked（席位：哲宇）`OBSERVER-QUEUE #130`（#2011 email 登入需外部 SMTP）、#1609（用語判斷）
- [ ] pending（席位：下一輪 maintainer，零判斷）#615 部署後回頭看一眼首頁那張縮圖還在不在卡片裡；若 @idlccp1984 回了作業系統＋瀏覽器版本，再判斷底下是不是某個引擎的算法問題（護欄會讓症狀不壓到正文，但不會讓算法問題消失）
- [ ] pending（席位：下一輪 maintainer，零判斷）#615 底下 11-17「繁體中文字型在讀者電腦上顯示不佳」仍缺同一份引擎資訊
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `declared-unmeasurable-without-inventorying-the-tools` 本班升 vc=3 達標。該 entry 的修補候選 (b)「ANATOMY §資源地圖 新增『驗證引擎』格」自 09-03 起未落地；本班又多一筆素材——dev server 這條路在 cron 班會被權限閘擋下，那也是「這個席位的驗證引擎清單」該寫明的一格
- [ ] pending（延續，席位 data-refresh-am 之後各班）資料台灣 9 個指標數字過期（本班未碰，額度保留）
- [ ] pending（延續，席位：沒有 babel writer 時的 Full mode session）`git-gc-log-blocks-auto-cleanup`：本班每一次 git 操作都再印一次 unreachable loose objects 警告
- ⏳ blocked（席位：哲宇）對外通道 resend 憑證被停用（`This API key is suspended`），週報廣播寄不出去。本班未碰，紅燈自 11-28
