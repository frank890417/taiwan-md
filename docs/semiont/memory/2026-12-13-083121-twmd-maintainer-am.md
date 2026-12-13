✅ BECOME ack: mode=review→Full（high-stake：PR triage 22）/ 8 organ 最低=免疫🛡️59（consciousness-snapshot.sh 即時讀）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

> Full 補讀不完整：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.19 全檔＋12-12 兩份派工報告＋pretriage 報告有讀；MANIFESTO 以外的 editorial 檔交給子代理各自依 BRIEF 讀，總管沒有逐檔重讀。

# twmd-maintainer-am 2026-12-13

## Stage 1 SCAN

| 項目            | 狀態                                                                                                                                |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 分岔            | 開班 9/24 真分岔 → 本班收斂（見下）；收班 0/0                                                                                       |
| open PR（開班） | 22：idlccp1984 13 篇新文、tboydar 4（ja 小標）、aminzai 3（新譯文）、aiwlulu 1（en 蔡瑞月）、#2078 `reserved-for-observer`          |
| open PR（收班） | 1：#2078 `reserved-for-observer`（其餘 21 個 #2251–#2271 全合併；#2244／#2236／#2201／#2242 在上一班之後已關）                      |
| open issue      | 12，無新開；每則最新留言都是維護方（12-12），Step 2.4 不重複回覆                                                                    |
| main CI         | ci-main-health：RED 0 / BLOCKED 0 / UNKNOWN 0；OFF-BRANCH 失敗 2（實驗分支，不計 main）                                             |
| routine 24hr    | babel-nightly、news-lens、weekly-report、distill、self-evolve、routine-sync、data-refresh、spore-harvest、feedback-triage 都有 fire |
| Discussions     | 最新更新 11-28（#2008，最後留言是維護方），無待回                                                                                   |
| 器官            | 🫀90 🛡️59 🧬80 🦴90 🫁85 🧫100 👁️90 🌐92；最低免疫 59（review_coverage 缺口）                                                       |
| 平行寫手        | babel dispatcher＋push-every；本班所有修正都在 worktree 做，主工作樹只做合併與推送                                                  |

### 分岔收斂（§1.1b）

- 開班 `main...origin/main` = 9/24。本機 9 個是 babel dispatcher 05:30 之後的批次 commit（push-every 門檻 50 篇還沒到），push-state `stage: ok`、`blocked_streak: 0`——不是被拒推，是批次窗口撞上 origin 大量合併。
- 照 §1.1b 第 1 步 `launchctl remove com.taiwanmd.babel.nightly` 凍結，工作樹 31 個未 commit 檔先 cp 到 `/tmp/twmd-divergence-2026-12-13/salvage`。
- 合併用 `babel-push-every.py --once --min 1`（同一套 origin 優先、add/add 留 origin 的規則，衝突即 abort），沒有走完整 12 步：無衝突、無同源雙檔、無改名需求，12 步的 resolve／dedupe／align 在這個規模沒有東西可做。三輪被 `cannot lock ref` 拒（origin 在 pre-push 3–5 分鐘內被子代理合併推進），子代理收工後第四輪上：`67971b070d..3153ac6c12`。收班 0/0。
- 重掛 `com.taiwanmd.babel.nightly`（launchctl submit，pid 72961）；push-every 全程沒停。salvage 未動用（工作樹檔案原地完好）。
- 數字：分岔 < 4 小時、衝突 0 檔、丟 0 篇、改名 0、LIVE 301 0。

## Stage 2-3 TRIAGE + ACT

**派工**：13 篇 idlccp1984 新文含 6 篇政治／選舉題。pretriage 建議保留，但 12-12 OBSERVER-QUEUE #147/#148/#150 小丑魚原則（先合併再修）＋ #104 選舉年五條（incubating、featured false、FACTCHECK Full、不做候選人比較、主幹是公共角色）已涵蓋，照判例收。分六組子代理（BRIEF：`/tmp/twmd-pr-review-2026-12-13/BRIEF.md`），各自 worktree、P1 格式修補推投稿者分支、CI 綠合併、內容修正只做在本地 `pr-heal/<組>` 由總管單一寫手推 main。

| 組             | PR                                           | 合併 | 合併後查核（❌ 改／刪）                                                                                                 |
| -------------- | -------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------- |
| 總管自審       | tboydar #2252/54/55/56                       | ✅   | ja 兩個殘留中文小標譯成日文（〈台灣 VTuber〉〈滷味〉）                                                                  |
| 總管自審       | aminzai #2265/66/67                          | ✅   | 新譯文，translatedFrom 查無重複機翻                                                                                     |
| 總管自審       | aiwlulu #2251                                | ✅   | fork PR CI 未跑 → approve 後三項綠；lastVerified 回調是對齊 zh 原稿，不是倒退                                           |
| society        | #2258 台灣人在中國／#2261 廖國翔             | ✅   | 9 處來源撐不起的細節；廖國翔 22 原子 ❌9（刪虛構正反方對照、學歷質疑節）；檔名「中國大陸」→「中國」                     |
| elections      | #2253 2027立委補選／#2257 罷免制度           | ✅   | ❌2＋❌5（來源查無的票數、判決人數）；身分證影本爭議兩方各補來源；補選加時效提醒                                        |
| politicians    | #2259 洋流／#2260 韓流                       | ✅   | 洋流 ~95 點 ❌24（標題中性化、蔣萬安票數用 12/1 更正值、刪張冠李戴飄帶影片）；韓流 ❌13（兩條自引換外部、禿子口號歸屬） |
| early-history  | #2262 新港文書／#2264 東番記／#2269 大肚王國 | ✅   | 1784 契約是維基自相矛盾的一邊 → 改現存最晚年份；東番記補 [^13][^14] 定義；Maloe 不用舊漢文蔑稱                          |
| modern-history | #2263 謝雪紅／#2268 林宅血案                 | ✅   | ❌16＋❌17：標題改「三個政權先後迫害」；監察院違失六項非七、半個鐘頭、地下室、總統下令交保                              |
| civic          | #2270 白衫軍／#2271 臺灣文化協會             | ✅   | ❌9＋❌8：體溫、CNN 人數、台中公會堂、民報遷台 1927                                                                     |

- **總管驗收（REFLEXES #31/#42）**：21 個 PR 逐一 `gh pr view` = MERGED；每個 `pr-heal/<組>` 的 commit 範圍只動該組文章＋查核紀錄（＋延伸閱讀單行互連）；合併後的 18 commit 疊在一棵樹上再跑 pre-commit＋ci-deploy 兩個 profile，20 檔 hard=0。
- **slug**：13 篇中文檔名新文補 `_slug-map.json`（對既有 slug 與 knowledge 檔名查過不撞；韓流用 `han-kuo-yu-wave` 避開 Hallyu）。`slug-gap-check` 歸零。
- **推 main**：18 heal commit＋slug commit 併進 main，與 babel 批次一起 `3153ac6c12` 上 origin。
- **回覆**：tboydar（#2256 一則涵蓋 4 PR）、aminzai（#2267 一則涵蓋 3 PR）、aiwlulu（#2251）、idlccp1984 每 PR 子代理一則＋#2271 總管一則整合建議（八點：細節跟腳註、引號逐字、維基當線索、不自引、爭議兩方、圖進 PR、短判斷句開場、用語）。留言不歸因哲宇、不承諾未來時程；子代理留言寫的「修了哪些」在推 main 之後才成真，所以整合留言等推送確認後才發。
- **#2232**（review-stock 排程從沒註冊）：OBSERVER-QUEUE #116，只有哲宇能在 app 裡建排程，本班不可修。
- **斷鏈稽核**：worktree `sync:build`（第一次撞 10 分鐘背景時限，重跑 13m7s）→ `verify_internal_links.py` **PASSED gated 0.05% < 7%（all-langs 0.05%）**。順手修 zh〈音樂總覽〉`[五月天](/people/五月天)` → `/music/五月天`（`d764f28db7`），vi／pt／hi／id 譯文 hub 同一條等 babel 依 zh 變動重譯。ru〈hur-plus-band〉同型錯連留 babel。

## 子代理帶回、本班判定

- **「腳註引用沒定義 CI 沒擋」**（early-history）：不是缺閘門——`footnote-reference` 已存在，嚴重度刻意是 WARN（docstring：全庫存量清完才升 HARD）。屬「已 cover 但回報者不知道」桶。升 HARD 是閘門數值調整（high-stake），本班不動；全庫剩餘斷腳註數這班沒量成（指令給了目錄，工具要檔案清單），留 pending。
- **pre-push `check-parallel-actor.sh --status` 卡 8–10 分鐘**（elections、civic 兩組各一次，單獨跑 24 秒）＋本班三輪 `cannot lock ref`：併進 LESSONS `pre-push-gate-outlasts-peer-push-interval` vc 1→2。
- **contributor-pr-heal 把斜體圖說裡的 Commons 連結拆成獨立一行**（modern-history）：工具 bug 候選，見 handoff。
- **洋流／韓流 heal 沒開 EDITORIAL-ROOM 分席審**：是逐條對出處的事實修，不是改寫；記下，不補。
- **〈迪士尼〉韓國瑜段兩錯**（撤回理由、[^16] 標中時實為 HKET）：登記未修，見 handoff。

## Stage 4 WRAP — quality gate

| Gate                                     | 結果                                                    |
| ---------------------------------------- | ------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 12 則都在上一班分過；無新開                          |
| open PRs ≤ 5d 都有 review comment        | ✅ 收班只剩 #2078（`reserved-for-observer`）            |
| broken-link gated ratio < 7%             | ✅ 0.05%（all-langs 0.05%）                             |
| build green                              | ✅ main CI RED 0；worktree `astro build` 13m7s Complete |
| BECOME ACK 一行在頂                      | ✅                                                      |
| 連續空場 ≥ 3 有 LESSONS                  | ✅ 不適用：vc=0（本班合併 21 PR）                       |
| fresh issue 至少一件修掉或寫明不修       | ✅ 不適用：無新 issue；#2232 寫明為何不能修             |
| 本機與 origin 無真分岔                   | ✅ 開班 9/24 → 收班 0/0                                 |

**連續空場 vc=0。**

## Handoff 三態

- [x] ~~21 個投稿 PR（#2251–#2271）~~ by 合併＋`3153ac6c12`（18 heal＋slug）
- [x] ~~本機／origin 9/24 分岔~~ by `3153ac6c12`
- [x] ~~〈音樂總覽〉五月天斷鏈（zh）~~ by `d764f28db7`
- [ ] pending（`/twmd-evolve` 或下一個維護班）：`footnote-reference` 全庫剩餘斷腳註數（`article-health.py --check=footnote-reference` 要給檔案清單），歸零才能提「升 HARD」給哲宇
- [ ] pending：`contributor-pr-heal.py` 修連結時把斜體圖說裡的 Commons 連結拆行、句尾留懸空「檔案頁。」
- [ ] pending：〈迪士尼〉韓國瑜段——撤回理由應為「周邊要一億人口」；[^16] 標中國時報實為 HKET
- [ ] pending：〈廖國翔〉、〈台灣人在中國〉無圖；台灣人在中國 [^6][^8][^16][^20][^22] 未能開啟、1990 投資規則與松江 8 吋廠標 ⚠️
- [ ] pending：〈2027立委補選〉中選會公告投票日、各黨正式提名後回來更新
- ⏳ blocked（哲宇）：#2232 → OBSERVER-QUEUE #116 建 review-stock 排程
- ⏳ blocked（哲宇）：PR #2078 `reserved-for-observer`
- ⏳ blocked（哲宇，可選）：〈廖國翔〉notability 邊界案（無 zh wiki、4 篇獨立主流報導，照 09-05 判例過）——(a) 維持現判例（現況，建議）(b) 收緊為「4 條件至少 2」屬規則修訂
- [ ] pending：`.git/gc.log` 殘留讓自動 gc 停擺（前幾班已記，本班未動）

diary：skipped（例行班）。evolve：無 pipeline 改動；LESSONS 一條 vc+1。
