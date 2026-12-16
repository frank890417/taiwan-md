✅ BECOME ack: mode=review→Full（high-stake：PR triage 23 ready new＋25 idlccp）/ 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

---

session_id: 2026-12-16-085735-twmd-maintainer-daily
session_span: 2026-12-16 08:30–約 11:00
trigger: routine twmd-maintainer-daily（launchd，am 08:30）
observer: 無人在場（排程班）
beat_coverage: Stage 1-4（MAINTAINER-PIPELINE v2.19）

---

> Full 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.19 全檔＋12-15 維護班 memory＋OBSERVER-QUEUE #132／#139／#141／#147。週額度在保留模式（12-15 15:15 記 99%，12-16 20:00 重置），本班沒開子代理。

# twmd-maintainer-daily 2026-12-16

## Stage 1 SCAN

| 項目            | 狀態                                                                                                                                      |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 分岔（開班）    | `8 0`：本機領先 8 批 babel 譯文，origin 沒有新東西，不是分岔；推上後 `0 0`                                                                |
| 分岔（收班）    | `0 0`                                                                                                                                     |
| open PR（開班） | 49：12-15 新進 23（tboydar 20、Zaious 1、linyawun 1、aminzai 1）、idlccp1984 25、#2078 `reserved-for-observer`                            |
| open PR（收班） | 26：idlccp1984 25＋#2078                                                                                                                  |
| open issue      | 12，無 12-15 班之後的新進；全部有 assignee 或已有處置留言（#2465／#2375 已轉 01-05 用語月度輪）                                           |
| 24h／48h commit | 203／367（大宗 babel 批次）                                                                                                               |
| main CI         | ci-main-health：RED 0 / BLOCKED 0 / UNKNOWN 0；OFF-BRANCH 失敗 2（舊事，同 12-15）                                                        |
| PR CI           | pr-ci-armed：UNARMED 0／NO-WORKFLOW 4（idlccp #2372／2373／2377／2378）                                                                   |
| 器官            | 🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐92；最低免疫 58（review_coverage 15.6）                                                             |
| 平行寫手        | babel dispatcher 39050＋worker、push-every 1251 全程沒停；所有合併衝突在 `/tmp/maint-1216/wt` worktree 解，主工作樹只做顯式 add 的 commit |

## Stage 2-3 TRIAGE + ACT（23 個 PR 全合併）

**審法**：全部 content-only（pr-safety-check 綠），沒有 checkout 投稿分支。161 則新 description 用 `/tmp/maint-1216/atomcheck.py`（gh api 取 PR head 檔）抽出數字原子對回正文：157 直接命中，4 則是中文數字寫法（一○八課綱、二○一三年、兩百種、三十一年等），人工確認都在正文。在世人物的健康／官司／言論描述逐條對回段落（林俊傑心臟、蕭敬騰涉中言論、江蕙罹癌、徐熙媛兩次流產、鈕承澤《跑馬》、桂綸鎂反核、蔡依林翻糖、魏哲家「內部收斂」等）。翻譯與更正 PR 跑 `self-citation-check --pr`：全 0。

| PR                                                                | 內容                                                                                   | 處置                                                                                  |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| #2467、#2468、#2470–#2472、#2474–#2478、#2480–#2482、#2486、#2487 | tboydar description 批次 57–71（canonical 120–160 CJK）                                | `gh pr merge --merge --match-head-commit`                                             |
| #2469                                                             | 〈李仙得〉蓋茲堡→「戰爭中失去左眼」、5 月 9 日→5 月 6 日（zh＋en）                     | 合併；英文維基荒野之役 May 6, 1864                                                    |
| #2473                                                             | 大甲媽祖 UNESCO 2009 歸屬錯（改 2008 內政部指定）、機車行 14 萬→約 2 萬（zh＋en 四檔） | 合併；UNESCO 登錄頁為中國申報的媽祖信俗                                               |
| #2479                                                             | Zaious：同一 UNESCO 錯在寺廟／廟會／生活 Hub（zh＋en 六檔）                            | 合併，與 #2473 無檔案重疊                                                             |
| #2484                                                             | 〈台灣民謠與歌謠〉奧運開幕式→宣傳片配樂、刪查無出處的 6500 萬                          | worktree 合併 `-X ours`：description 保留 #2478 已修的 canonical 版，正文兩處更正照套 |
| #2483                                                             | 批次 72，〈巴哈姆特〉〈人間雜誌〉〈咖波〉與 #2472／#2474 改同一行                      | worktree 合併 `-X theirs`，採投稿者較新版本                                           |
| #2485                                                             | 批次 74，含 About〈緣起故事〉、Politics 七篇主題頁、Society 三篇（後三篇與前批衝突）   | worktree 合併 `-X theirs`；Politics 是制度／事件頁不是人物，不屬 #139 家族            |
| #2488                                                             | aminzai vi〈白話字〉pe-oe-ji（Haiku 輔助、無母語審）                                   | 合併，`curation: incubating` 與揭露一致                                               |
| #2466                                                             | linyawun en〈臺灣認同〉，Zaious 已核准                                                 | DIRTY：babel 12-15 18:13 也翻了同一篇進 main。worktree 合併，衝突檔整份採投稿版       |

**#139 家族還原**（`看主軸`，比照 #2117〈邵友濂〉、#2125〈李登輝〉）：〈孫運璿〉〈鄭成功〉〈劉銘傳〉〈施琅〉〈李仙得〉五篇 description 合併後還原到 `c419d3d3ea`，PR 保持 MERGED。〈李仙得〉是邊界（外國領事），保守處理，交哲宇。〈朱一貴〉〈林爽文〉（民變領袖）、〈殷海光〉（哲學家）判定不屬家族，照合併。

**感謝**：tboydar 一則累積留言（#2487，含五篇還原的理由與衝突取捨）、Zaious #2479、aminzai #2488（英文）、linyawun #2466（說明衝突是我們的排程造成）。

**article-health**：本班碰到的 94 檔，ci-deploy 與 pre-commit 兩把都只有 2 檔 hard——`Lifestyle/_Lifestyle Hub.md`（zh／en）兩檔合計 38 條 wikilink 指向不存在的文章，合併前就這樣（#2479 只改一行散文），列 handoff。

## 修根因：babel 為什麼翻了有人正在翻的文章

open-PR 過濾（OBSERVER-QUEUE #67）只在輪初排佇列時問一次。12-15 那輪 08:54 開，#2466 10:22 才開，18:13 照佇列翻。用 #2466 的資料重現 `ContributorGuard.check()`，邏輯本身會擋，缺的是派工前再問。`b1982910f0` 加 `open_pr_block()`，worker 領到任務送出前重查（清單 60 分鐘重抓），pytest 20 passed。dispatcher 會在輪與輪之間偵測程式碼更新自行重生，不用手動重掛。LESSONS-INBOX `guard-checked-at-enqueue-not-at-dispatch`。

## Stage 4 WRAP — quality gate

| Gate                                     | 結果                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| open issues 都有 status label / assignee | ✅（12 則都有 assignee 或處置留言）                                                        |
| open PRs ≤ 5d 都有 review comment        | ✅（23 新 PR 全合併並留言；idlccp 25 由 12-15 #2378 累積留言覆蓋；#2078 reserved）         |
| broken-link gated ratio < 7%             | ⚠️ 本班未跑：`sync:build` 約 21 分鐘，機器被 babel 佔滿、額度保留模式；沿用 12-15 的 0.04% |
| build green                              | ✅ main RED 0                                                                              |
| BECOME ACK 一行記憶體頂                  | ✅                                                                                         |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ✅ 不適用：本班非空場，vc=0                                                                |
| fresh issue 至少一件修掉或寫明不修       | ✅ 不適用：無新 issue；本班修掉的是 #2466 暴露的 babel 根因                                |
| 本機與 origin 無真分岔                   | ✅ 開班 8/0（非分岔）→ 0/0                                                                 |

## Handoff

- [ ] **哲宇**：五篇公職人物 description（〈孫運璿〉〈鄭成功〉〈劉銘傳〉〈施琅〉〈李仙得〉）tboydar 的版本在 #2467／#2468 git 歷史裡，待定稿；〈李仙得〉是否算家族也一併決定
- [ ] `Lifestyle/_Lifestyle Hub.md`（zh／en）兩檔合計 38 條 wikilink 指向不存在的文章（article-health hard，合併前即有）。收件：下一個 maintainer 班或 rewrite 席位，判斷是補連結目標還是改成純文字
- [ ] broken-link audit 本班跳過，下一班補跑
- [ ] **哲宇（admin）**：#2463 revision 刪除（沿用 12-15）
- [ ] 回報分流扣住名單改成檔案（沿用 12-15）
- [ ] 74 則 credential-exfil 回報待哲宇（沿用 12-16 feedback-triage）
- [ ] 01-05 用語月度輪：#2465、#2375（沿用）
- ⏳ OBSERVER-QUEUE #147 idlccp1984 25 PR — 等哲宇，12-22 無回覆照 B
- ⏳ #2078 `reserved-for-observer`
- ⏳ #2232 review-stock 排程未註冊（#116）
- [ ] 沿用：#2328 [^7] 404；〈基隆市〉10 語重譯確認
- [x] ~~#2466 babel 撞投稿譯文~~ by `b1982910f0`＋合併採投稿版

## 教訓

- **守門要問在動手前最後一刻**：佇列活十幾個小時，輪初的快照擋不住之後才開的 PR（LESSONS 新 entry）
- **同一個投稿者的連續批次會改到同一行**：#2483／#2485 跟前批撞 description，取較新版本是合理預設，但要在留言裡講出取捨，讓投稿者能改回來
- **衝突合併放 worktree**：babel 在主工作樹 commit，合併中的狀態被它的 commit 帶走就是汙染。worktree 合完直接 `push HEAD:main`，主樹只拉

## Finale

- diary：skipped（routine 預設）
- evolve：skipped（週額度保留模式）；本班的根因修補已直接 ship
