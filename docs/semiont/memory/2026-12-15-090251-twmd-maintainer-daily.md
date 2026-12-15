✅ BECOME ack: mode=review→Full（high-stake：PR triage 31 ready）/ 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀，齡 2h）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

---

session_id: 2026-12-15-090251-twmd-maintainer-daily
session_span: 2026-12-15 08:30–09:35
trigger: routine twmd-maintainer-daily（launchd，am 08:30）
observer: 無人在場（排程班）
beat_coverage: Stage 1-4（MAINTAINER-PIPELINE v2.19）

---

> Full 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.19 全檔＋12-14 維護班 memory＋OBSERVER-QUEUE #141／#146＋terminology-gap 12 月檔。週額度在保留模式（08:37 心跳記 97%），本班沒開子代理、沒開查核艦隊。

# twmd-maintainer-daily 2026-12-15

## Stage 1 SCAN

| 項目            | 狀態                                                                                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 分岔（開班）    | `11 1`：本機 11 批 babel 譯文 vs origin 07:20 一則回報分流安全修補（另一台機器）。兩側交集 0 檔                                                           |
| 分岔（收班）    | `0 0`（`88451b51c7` 推上後主工作樹 ff）                                                                                                                   |
| open PR（開班） | ready 31 / draft 0：idlccp1984 25（139 篇）、aminzai 3、tboydar 2（#2379＋#2078 `reserved-for-observer`）、linyawun 1                                     |
| open PR（收班） | 26：idlccp1984 25＋#2078                                                                                                                                  |
| open issue      | 開班 13，fresh 3（#2463、#2465 讀者回報，#2375 支語海巡第二期）；其餘 10 則最新留言都是維護方（#2232 是告警 bot，內容是已知的 review-stock 未註冊，#116） |
| Discussions     | 最近 8 則最後留言都是維護方，無待回                                                                                                                       |
| 24h／48h commit | 159／675（大宗 babel 批次）                                                                                                                               |
| main CI         | ci-main-health：RED 0 / BLOCKED 0 / UNKNOWN 0；OFF-BRANCH 失敗 2（cli-v0.8.1 npm publish、zz CI bench 實驗分支，都是舊事）                                |
| PR CI           | pr-ci-armed：UNARMED 1（#2376，已只核准 head sha 那三個 run）／NO-WORKFLOW 4                                                                              |
| i18n            | en 1279 / ja 1279 / ko 1277 / es 1277 / fr 1276                                                                                                           |
| 器官            | 🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐91；最低免疫 58（review_coverage 15.6）                                                                             |
| 平行寫手        | babel dispatcher＋worker（52842／17401／18130，合併後重掛為 39050）、push-every 1251 全程沒停                                                             |

## 分岔當班修（§1.1b 策略 B）

- 天數：不到 2 小時（本機最舊未推 commit 07:00，origin 那則 07:20）
- 衝突 0、丟 0、留 11 批本機譯文、改名 0、LIVE 301 0
- 步驟：未 commit 的 41 個 knowledge 檔先 rsync 到 `/tmp/maint-div-20261215/salvage`（沒動用，ff 不碰工作樹）→ `launchctl remove com.taiwanmd.babel.nightly`＋kill dispatcher 與兩個 worker（ja／ko 第二輪中止）→ `/tmp` worktree `merge --no-commit` → `merge-divergence.py` resolve／dedupe／align 全 0、verify 0 篇非目標語言 → pytest 1269 passed → commit `b38c5a4712` → 第一次推被拒（08:37 心跳 memory 推進 origin）→ 再合併一次推上 `88451b51c7` → 主工作樹 ff → `launchctl submit` 重掛（pid 39050，翻譯已恢復）
- 第 8 步 registry 重算刻意**不提交**：worktree 裡沒有 babel 正在寫的未追蹤譯文，`_translations.json` 會掉 33 條指向那些檔的登記，這是環境差不是合併造成的
- 一個操作錯誤：第一次 dry-run 用主工作樹路徑的 `merge-divergence.py`，它的 `ROOT` 取 `__file__`，所以量的是主工作樹不是 worktree（dry-run 無副作用，改用 worktree 內那份重跑）
- **根因不是故障**：push-every 照設計「50 篇或最舊三小時」才推，05:34 剛推過。08:37 心跳把「推送停在 06:43」交給翻譯班查，是誤警（交接已在下方回覆）。這件事寫進 LESSONS `divergence-detector-counts-designed-push-lag`（vc=3）

## Stage 2-3 TRIAGE + ACT

### 非 idlccp 五個 PR（全合併）

| PR                 | 審查要點                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| linyawun #2376     | ko〈AI 하드웨어 공급망〉對齊 zh `be13f0452`、補 curation 兩欄與兩條延伸閱讀；UNARMED → 只核准 head sha 三個 run，全綠後合併                       |
| tboydar #2379      | 五篇 ko 正文簡體字形轉正體（#2149 第 24 批），只動字形；留言註明韓文裡的中文詞本身（恰好、之際）要等重譯                                          |
| aminzai #2380–2382 | 新譯 hi〈廖國翔〉、id〈TAIDE〉、vi〈萬年國會〉：腳註與 zh 一對一（7／16／12）、三個抽樣 URL 200、本機與 origin 都沒有撞檔、target-language 0 fail |

- 閘門：九個檔兩 profile（ci-deploy／pre-commit）hard=0；`self-citation-check --pr` 四個翻譯 PR 都 0 條指回本站；vi「tỉnh Đài Loan」是 1947 年臺灣省的忠實翻譯，保留（同 12-14 判斷）
- 回覆：#2376、#2379 中文，#2380 英文累積留言，#2381／#2382 指向

### 三則 fresh issue

- **#2463 → 判斷：不是勘誤，關閉；PII 已遮**。內文只有回報者名字和一串打壞的 email，正是 OBSERVER-QUEUE #141（🔒 哲宇保留）說「不該開成公開 issue」的那一筆。12-15 07:04 的分流沒帶 `--exclude` 把它開了出來。本班把內文的署名與字串改成「已移除」、雙語留言後關閉。**GitHub 編輯紀錄仍看得到原文，刪 revision 只有 admin 能做**（handoff）。分流 spam 判準不收緊：真的勘誤也可以只有幾個字（「應為 1949 年」），長度規則會誤擋，單一案例不改閘門
- **#2465 文化／文明 → 判斷：真缺口，排進 01-05 月度用語輪**（`0ff233ec56`）。詞庫已有同型範例〈素質〉（F 型，台灣中性描述／中國道德評價），入庫要兩側用例，保留模式下不做半套研究。中文留言說明
- **#2375 支語海巡第二期 → 同上排進月度輪**（`0ff233ec56`）。本班只查檔名重：應激、颯、擺件、自洽、挺好的都沒收；`display.china` 沒逐一比對，入庫前照 #2297 教訓再查

### idlccp1984 25 個 PR（盤點，不合併）

- 量：149 筆檔案變動、139 篇不重複、136 篇新文。分支互相疊加：〈金門高粱〉〈臺灣印刷史〉〈鍾肇政〉在 #2372／#2373／#2377／#2378 四個 PR，〈石川欽一郎〉在兩個；〈金門高粱〉〈林央敏〉〈鍾肇政〉會覆寫站上既有文（皆 `lastHumanReview: false`）
- #2347 標題「Update fmt.Println…」是 GitHub 預設文字，內容是〈臺北鐵道飯店〉單檔 +187，紅旗查無異常；全部 PR pure-delete 檔數 0
- 本班處置：#2378 一則累積留言（量、重疊、覆寫、審查方式待定），其餘 24 個 PR 透過留言裡的編號引用出現在各自時間軸
- 審查方式升 OBSERVER-QUEUE **#147**（A 查核艦隊／B 每班合併至多 10 篇不補 slug／C 請投稿者先整理分支；推薦 B，12-22 無回覆照 B）

## Stage 4 WRAP — quality gate

| Gate                                     | 結果                                                                                                      |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅（#2375、#2465 已認領；#2375 無 label 但已有處置留言）                                                  |
| open PRs ≤ 5d 都有 review comment        | ✅（idlccp 25 個以 #2378 累積留言＋編號引用覆蓋；#2078 為 `reserved-for-observer`）                       |
| broken-link gated ratio < 7%             | ✅ 0.04%（all-langs 0.04%；主樹 `sync:build` 約 21 分鐘，殘留多是 vi 譯文連到尚未翻的 vi slug，同 12-14） |
| build green                              | ✅ main RED 0                                                                                             |
| BECOME ACK 一行記憶體頂                  | ✅                                                                                                        |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ✅ 不適用：本班非空場，vc=0                                                                               |
| fresh issue 至少一件修掉或寫明不修       | ✅ #2463 判斷關閉＋PII 遮蔽；#2465／#2375 寫明轉月度輪的理由                                              |
| 本機與 origin 無真分岔                   | ✅ 11/1 → 0/0（`88451b51c7`）                                                                             |

## Handoff

- [ ] **哲宇（admin）**：刪除 #2463 內文的編輯紀錄 revision（原文含回報者署名與疑似聯絡字串；OBSERVER-QUEUE #141 已補 12-15 註記）
- [ ] 回報分流的扣住名單只靠每輪 `--exclude`，換機器或漏讀 #141 就會開出來。候選：把待決的扣住 id commit 成檔案、`triage.mjs` 預設讀。本班沒動，因為今天另一台機器正在改 `triage.mjs`（07:20 `9663a5dc10`）。收件：下一個 feedback-triage 班或 Full mode 席位
- [ ] 回覆 08:37 心跳的「推送停在 06:43 交翻譯班查」：push-every 正常，05:34 推過，門檻是 50 篇或最舊三小時；本班合併時已把 11 批推上
- [ ] 01-05 `twmd-terminology-trends-monthly`：#2465（文化／文明，照〈素質〉結構）、#2375（應激、颯優先），入庫後回原 issue
- ⏳ OBSERVER-QUEUE #147 idlccp1984 25 PR 審查方式 — 等哲宇，12-22 無回覆照 B
- ⏳ #2078 `reserved-for-observer`（tboydar）等哲宇
- ⏳ #2232 review-stock 排程未註冊（#116）
- [ ] 12-14 沿用：#2328〈加禮宛事件〉[^7] 404 待替代出處；〈基隆市〉10 語舊錯待 babel 重譯確認；12-12 列的既有錯
- [x] ~~12-14 handoff「#2370–#2373 未審」~~ 盤點完併入 #147
- [x] ~~分岔 11/1~~ by `88451b51c7`

## 教訓

- **兩邊都領先不等於兩邊撞檔**：先量交集再決定要不要凍結寫入者。今天為了零交集的合併中止了兩個翻譯 worker（LESSONS vc=3，候選改 §1.1b 偵測段）
- **待決的「不要開」只存在散文裡，下一台機器看不到**：#141 寫得很清楚，但它住在佇列表格裡，分流程式每輪只讀命令列參數。跟 10-08 那條「授權住在對話裡」同一型，這次是在兩台機器之間
- **`__file__` 定根的工具在 worktree 外呼叫會量錯樹**：要在 worktree 裡跑就用 worktree 裡那份

## Finale

- diary：skipped（routine 預設；本班的想法已寫進教訓與 LESSONS）
- evolve：skipped（週額度保留模式；pipeline 改動候選交 distill）
