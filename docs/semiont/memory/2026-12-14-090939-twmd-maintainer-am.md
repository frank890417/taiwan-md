✅ BECOME ack: mode=review→Full（high-stake：PR triage 45）/ 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

> Full 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.19 全檔＋CORRECTION-PIPELINE Stage 1–5＋12-12 pr-chief handoff＋OBSERVER-QUEUE pending。本班沒有開子代理，所有審查總管親手做。

# twmd-maintainer-am 2026-12-14

## Stage 1 SCAN

| 項目            | 狀態                                                                                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 分岔（開班）    | `7 0`：只有本機 babel 批次領先，不是分岔                                                                                                                        |
| 分岔（合併後）  | `12 64`：本班 21 個合併推進 origin＋babel 本機批次；交給 pre-push rebase，結果見 §推送                                                                          |
| open PR（開班） | 45：idlccp1984 batch-4（#2326–#2354，12-12 pr-chief 半成品）＋新 4（#2370–#2373）、tboydar 4、aiwlulu 5、aminzai 3、#2078 `reserved-for-observer`               |
| open PR（收班） | 24：idlccp1984 23（#2327、#2337–#2354、#2370–#2373）＋#2078                                                                                                     |
| open issue      | 新 1（#2374 基隆市 fact check）→ 已修；其餘 10 則 Step 2.4 查過最新留言，只有 #2200 最後一則是投稿者（12-13）→ 已回                                             |
| main CI         | ci-main-health：RED 0 / BLOCKED 0 / UNKNOWN 0；OFF-BRANCH 失敗 2（實驗分支）                                                                                    |
| routine 24hr    | spore-harvest、feedback-triage、maintainer-am、routine-audit-weekly、babel-nightly、supporters-weekly、embeddings-nightly、routine-sync、data-refresh 都有 fire |
| 器官            | 🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐91；最低免疫 58（review_coverage 缺口）                                                                                   |
| 平行寫手        | babel writers（1251 / 72961 等）在跑；PR 審查全部在 `/tmp` worktree 做，主工作樹只 commit 本班兩檔                                                              |

## Stage 2-3 TRIAGE + ACT

**範圍決定**：45 個 PR 裡 idlccp1984 佔 32 個。12-12 pr-chief 的查核子代理在 00:57 被哲宇喊停（省算力），所以本班不重開大規模查核艦隊，只做三件：非 idlccp 的 12 個完整審、#2374 修好、batch-4 已 heal 綠燈的 9 個過閘合併。

### 非 idlccp 12 個（全合併）

| PR                 | 審查要點                                                                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| tboydar #2357      | 〈新臺幣〉五百元背面＝大霸尖山＋梅花鹿、帝雉在一千元；對照央行〈新台幣鈔票〉頁（live 200）                                                     |
| tboydar #2358      | 腳註轉換器前綴正則放寬；16 tests pass；新舊正則掃全 `knowledge/` 命中數一致 → 零誤判                                                           |
| tboydar #2359/2360 | ko/ja 文中殘留簡體字轉正體；兩 profile hard=0                                                                                                  |
| aiwlulu #2361      | en〈蔣渭水〉病因痢疾→腸傷寒（對 zh L67）、「坐牢逾十年」誤譯修正、1927/2019 同名政黨區分                                                       |
| aiwlulu #2362–2364 | en 對齊改寫後 zh 母稿；hard=0                                                                                                                  |
| aiwlulu #2365      | 新譯 en〈臺灣民眾黨（1927）〉：腳註 15=15、外部來源抽查 live                                                                                   |
| aminzai #2367–2369 | 新譯 hi/id/vi；腳註數與 zh 一對一（21/21/26）；lang×slug 本機與 origin 都沒有機翻撞檔；vi「tỉnh Đài Loan」是忠實翻 1975 年行政單位臺灣省，保留 |

回覆：每位投稿者一則累積留言（#2357 / #2361 中文、#2367 英文），其餘 PR 留指向連結。

### #2374〈基隆市〉讀者勘誤 → 修好（`9d0bd348b8`，Closes #2374）

讀者兩點都對（報導者原頁 Ctrl-F 逐字）：〈基隆建港 130 年〉是 **2016/6/12**；「講自己是基隆人有點丟臉」是**時任市長林右昌**受專訪語，不是受訪市民。照 CORRECTION Stage 2「清單外連帶修」同一個腳註 [^17] 再對出三處：

- 39.2% / 26% 是 **2010 年普查**，原文沒標年份讀起來像現況 → 補年份
- 「港務工作者」實為南昌船務代理董事長曹育民 → 實名
- 「2018 年世界第 113 港、台灣第 4 大商港」[^19] 宣稱出自 2016 年文章，該文查無 → **杜撰歸屬，撤回**。維基〈基隆港〉有同一數字，出處是 web.archive 的港務 PDF；PDF 抓到了但本機沒有解析工具（無 pdftotext / poppler / pypdf），讀不到內容就不採 → 撤，不換源

en 譯本同步手修；其餘 10 語（ar de es fr hi id ja ko pt ru vi）帶同樣錯誤，zh body hash 已變，等 babel 依 stale 重譯（handoff 追）。

### batch-4 已 heal 九篇（全合併，**不補 slug**）

#2326 鄭用錫、#2328 加禮宛事件、#2329 刑法一百條、#2330 拉美島事件、#2331 苗栗事件、#2332 開港通商、#2333 巴克禮、#2334 宋楚瑜、#2335 連戰。

- 閘門：兩 profile hard=0；`curation: incubating` 原本就有；`self-citation-check --pr` 逐一跑；每篇抽 3 腳註 URL
- #2329 heal（推投稿者分支）：法務部 113 法義 139 號處分書 `/media/30587/…pdf` 直連 404 → 改入口頁 `moj.gov.tw/2204/2645/136573/153839/153841/226209`（會轉址到同一 PDF；WebSearch＋`url_effective` 對過檔名）
- #2330 heal：[^16] 指回未審的〈離島與海洋文化〉，而且它撐的是「站上既有文章寫…」這種後設句，不是事實 → 刪腳註，站內文保留在延伸閱讀
- #2328 [^7] 花蓮縣原民處特展新聞稿 404，整個 PressRelease 路徑都 404，WebSearch 找不到替代 → 合併先行，heal 進 handoff
- **刻意不補 `_slug-map.json`**：這九篇沒有經過 FACTCHECK（12-12 查核被喊停），中文檔名沒 slug ＝ babel 不翻，讓未查核內容不會被放大成 12 語。跟 12-13 班「13 篇補 slug」做法不同，差別在那 13 篇是查核完才補的
- 回覆：#2326 一則累積留言（含三處修正說明＋incubating 意思），其餘指向

### 其他

- #2200：idlccp1984 補參考（秒懂百科影片形式）→ 回一則，維持 future-consideration
- 斷鏈稽核：PASSED 0.04%；殘留多是 vi 譯文連到尚未翻譯的 vi slug（如 fire-ex → taiwan-rock-history），等 babel 補譯自然消失，本班不手修

## Stage 4 WRAP — quality gate

| Gate                                     | 結果                                                                                                |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅（#2172 無 assignee 但有 enhancement label 且 12-12 有進度留言）                                  |
| open PRs ≤ 5d 都有 review comment        | ❌：idlccp #2327、#2337–#2354（12-12 pr-chief 處理中，部分有 heal commit 無留言）、#2370–#2373 未審 |
| broken-link gated ratio < 7%             | ✅ 0.04%（all-langs 0.04%；主樹 `sync:build` 17m21s，第一次撞 10 分鐘背景時限重跑）                 |
| build green                              | ✅ main RED 0                                                                                       |
| BECOME ACK 一行記憶體頂                  | ✅                                                                                                  |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ✅ 不適用：本班非空場，vc=0                                                                         |
| fresh issue 至少一件修掉或寫明不修       | ✅ #2374 修掉                                                                                       |
| 本機與 origin 無真分岔                   | ✅ 合併後出現 12/64 → 當班收斂為 0/0（見 §推送）                                                    |

## 推送

- 09:0x `git push origin main`：pre-push 的 `article-health --all --profile=ci-deploy` 跑約 8 分鐘後回 **non-fast-forward 拒推**（hook 沒先 rebase）。此時 `main...origin/main` = **12/64**：真分岔，照 §1.1b 當班修
- 凍結：`launchctl remove com.taiwanmd.babel.nightly`（同時中止了一輪進行中的 nightly，pid 72961）；工作樹 47 個未 commit 檔先 cp 到 `/tmp/twmd-divergence-2026-12-14/salvage`
- `babel-push-every --once --min 1` 第一次 abort：`docs/semiont/MEMORY.md` 有 embeddings-nightly（05:01）留下沒提交的索引列＋其 memory 檔 → 兩檔補提交（`3cfd4f534f`，scope OK）
- 第二次：合併 64 commit 無衝突，推上 33 篇譯文＋本班兩個 commit，**ahead 0 / behind 0**；分岔存活 < 20 分鐘、衝突 0、丟 0、改名 0。沒走 merge-divergence 12 步：無衝突、無同源雙檔，resolve／dedupe／align 在這個規模沒有東西可做（同 12-13 班判斷）
- 重掛：`launchctl submit -l com.taiwanmd.babel.nightly …babel-launch-wrapper.sh`（pid 52842）；push-every 全程沒停；salvage 未動用
- LESSONS `pre-push-gate-outlasts-peer-push-interval` vc 2→3（達 distill 閾值；候選：pre-push 開頭先量 behind）
- #2374 自動關閉後補【勘誤通知】留言

## Handoff

- [ ] idlccp1984 batch-4 剩 #2327（需改名〈謝長廷〉）、#2337–#2342（heal commit 困在 chedemacbook-pro 的 `.worktrees/20261213-batch3-heal`，本機沒有）、#2343（prettier 改寫圖片 URL 底線）、#2344–#2354（未開工，frontmatter-gate 紅）。**要哲宇決定**：重開查核艦隊（約 18 篇 × FACTCHECK Quick，12-12 被喊停的原因是算力）／只做格式 heal 合併、不補 slug（本班做法）／直接留言請投稿者自行修 frontmatter
- [ ] idlccp1984 新 PR #2370 毒品、#2371 林媽利（frontmatter-gate 紅）、#2372 石川欽一郎（4 檔）、#2373 founders 系列（36 檔 +7,121 行，量級要拆）未審
- [ ] 本班合併九篇（#2326…#2335）未經 FACTCHECK，`incubating` 無 slug；查核完成才補 `_slug-map.json`
- [ ] #2328〈加禮宛事件〉[^7] 花蓮縣原民處特展新聞稿 404，待找替代出處
- [ ] 〈基隆市〉10 語譯文仍帶舊錯（市民引語歸屬、2018 第 113 港、[^19]），zh hash 已變，下班確認 babel 已重譯；沒動就手修
- [ ] 〈基隆市〉2018 港口排名：若要恢復，需讀得到港務 PDF（web.archive `Section1-3.pdf`）或另一個可讀源
- [ ] 12-12 handoff 沿用：〈陳啟禮〉description/data card/timeline 仍寫 1968；〈台中市〉承諾 Zaious 的引語；batch-3 未查核三篇（年度代表字、磯永吉、甘為霖）；〈林爽文〉L83、〈動物園與展演動物倫理〉L48 上游錯；〈清治時期〉〈東寧王國〉〈施琅〉〈劉銘傳〉〈台灣土地改革〉既有錯
- ⏳ #2078 `reserved-for-observer`（tboydar）等哲宇
- ⏳ #2232 review-stock 排程未註冊（OBSERVER-QUEUE #116，只有哲宇能建）
- [x] ~~#2374 基隆市讀者勘誤~~ by `9d0bd348b8`
- [x] ~~12-12 pr-chief 的 #2326、#2328–#2335 已 heal 未合併~~ 本班合併

## 教訓

- **slug 當閥門**：中文檔名新文不補 slug ＝ babel 不翻，這是「先上中文站、查核後才放大」的天然閘。前一班補 slug 是因為查核做完了；本班沒查核就不補。條件寫在 handoff，免得下一班看到 slug-gap 就順手補
- **報導者式長文的單一腳註最容易被當萬用出處**：[^17] 一個腳註撐了七處，其中一處（[^19]）是虛構的「同篇文章」歸屬，另兩處把 2010/2016 的數字寫成現況。讀者點名一處，同腳註 Ctrl-F 全掃一次就抓出另外三處
- **zsh 不對 `$var` 分詞**：多檔 PR 的 article-health 第一次回「not found」是 shell 問題不是檔案問題，用 `${=files}`

## Finale

- diary：skipped（routine 預設 skip §Stage 0c；diary-gate 放行，但核心想法「同一腳註撐多處要全掃」已在本檔教訓＋CORRECTION Stage 2 既有「清單外連帶修」，屬 bump 不屬新日記）
- evolve：skipped（純 review／勘誤班，週額度 85% 保留模式）
