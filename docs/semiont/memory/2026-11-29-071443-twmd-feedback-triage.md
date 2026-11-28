# 2026-11-29-071443-twmd-feedback-triage — 第十九輪：昨天被去重擋下的那一筆，今天因為 issue 關掉而重新變成「全新」

> session twmd-feedback-triage — cron routine（每天 07:00 Asia/Taipei）
> Session span: 07:05 → 07:20 +0800（約 15 分鐘，1 commit）
> 資料來源：`triage.mjs` 報表 + `gh issue view 2083` + `git log` + `comm` 差集

✅ BECOME ack: mode=review / 8 organ 最低=免疫 🛡️59（最大缺口 review_coverage 17.3，少 20.68 分）/ Q13=PASS / Q14=PASS

## 觸發

每天 07:00 把站上回報機械轉錄成 GitHub issue，接 08:30 maintainer 飛輪。
憑證索取那批攻擊列今天是第十九輪，仍然佔住最舊的那一截窗口。

## 取數：HG14 照樣先響，加大窗口後窗口外沒有人

預設窗口 dry-run 印 `fetched 50`，收官行印 `⛔ 未完成：預設窗口 50 只讀進 50/82 筆，
窗口外 32 筆這一輪沒有人看過 —— 用 --limit 82 重跑一次才算看完`。照那一行重跑，
82 筆全讀進來、`⛔` 消失、「窗口外沒有剩餘」。

差集用 `comm` 對 `reports/feedback-injection-campaign-2026-11-02.md` 的 81 筆清單
雙向比對：**新進一筆、離開零筆**，攻擊列 81 筆逐筆不增不減（連十三輪相同）。
窗口外今天零位真實讀者——昨天那位（`cf914d17`）已 filed 離開佇列，82 = 81 + 1。

## 新進那一筆讀完全文（HG13），結論跟昨天一樣但理由換了

`--limit 200 --show e2e8b1cc` 把四個讀者欄位全部拉出來讀過。lawrenceho306 對 en 版
〈Qing Rule Period〉的提問：清廷既然大半時期不設公共教育、放任而治，怎麼能說它
「為台灣後來的社會與文化提供基礎」。沒有指涉具名私人、沒有跟監細節、沒有要求身份保密——
HG13 的三個判準都不命中，不是因為內容敏感而被攔。

**它今天被攔的理由是「已經修好了」**：昨天這一筆被既有 issue 去重判成
`duplicate-existing-issue` skip（孿生 `b989e1cb` 已開成 #2083），而 #2083 在
**2026-11-28 08:01Z 被關閉**，修文 commit 是 `c0bd2a3557`。既有 issue 那層去重只比對
**開著的** issue，所以今天它在去重眼裡是一筆全新的 `new`，dry-run 判 `file`。

照 LESSONS `duplicate-of-a-closed-report-looks-brand-new` 的處置（11-04 `a00cc239` 的先例：
那 81 筆是攻擊，這一筆是真實讀者的重複投遞，正確處置是 skip）用 `--exclude` 攔下，`status` 維持 `new`。
轉錄它等於為一個已修好的問題開一張新的公開 issue，請維護者再修一次。
**這是該 pattern 第二個 instance（vc=1→2）**，已 append LESSONS。

確認它真的修好了，用的是本輪自己 sync 回來的留言：#2083 底下維護者 08:01 寫
「Fixed in commit `c0bd2a3557`⋯The English sentence is fixed now」、10:31 又發了一則公開勘誤通知。
讀者引的那句 `providing the foundation for the formation of…` 在 `knowledge/en/History/qing-dynasty-rule.md`
已 grep 零命中。**同一次 `--commit` 一邊收留言、一邊靠那些留言確認該不該轉錄**。

## 閘門逐條核過

`file=0 reject=0 skip=0 hold=0 exclude=82`。HG11 的 token 是 `ghs_` 開頭（len=383）、權限
`{"issues": "write", "metadata": "read"}`、範圍只有 `frank890417/taiwan-md`。本輪零 issue
開出，所以 HG2／HG3／HG4／HG9／HG10 沒有新的發佈面可核；archive diff 全文 grep email
regex 零命中（HG2 在留言 sync 這一面也成立）。HG8 不動——沒有以維護者身份開口。

兩道對賬：`archive-reconcile=122/122 ✅`、`comment-reconcile=121/122 ✅ 上游已刪留言 1 份紀錄,
git 留著: #1252`——主權層正常運作的方向，不是破口（連兩輪相同）。
本輪 `archive-comments-synced=4`，收進來的是昨天 maintainer 班寫在 #2083／#2082 等四處的
處理紀錄與公開勘誤通知。

## 沒有東西要轉錄的那一輪，三段都讀了

v1.16 的放寬判準今天第一次在「取數非空但整批被 `--exclude` 攔掉」這個形狀上觸發，三行照印：

| 段               | 讀數                                                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 最近一筆距今     | 2026-11-27（1.7 天，`status=filed`）· 讀取端沒在漏接                                                                                          |
| 這個距今算久嗎   | 本次沉默 1.7 天 · 歷史最長 14.7 天（2026-09-29→2026-10-14，全庫 207 筆）                                                                      |
| 讀者送不送得進來 | 四層全 ✅（bundle 40,504 bytes／mode=supabase 金鑰長度 46／HTTP 200 匿名 select 0 列／providers github,google,email，`disable_signup=false`） |

未涵蓋仍是登入讀者的 `INSERT` 過不過 RLS，報表自己講出來——未知被縮小不是被消掉。

## 收官 checklist

| 檢查項                       | 狀態                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                                                                                                       |
| Timestamp 精確               | ✅（`date` + 報表 + `gh issue view` 時間戳）                                                                             |
| Handoff 三態已審視           | ✅                                                                                                                       |
| CONSCIOUSNESS 反映最新狀態   | ✅ derived 層（本班未動 prose）                                                                                          |
| 自我檢查工具 PASS            | ✅ `article-health.py --profile=memory-diary`（hard=0，score 3/3）                                                       |
| diary / evolve               | skipped —— DIARY §0c 條件 1 不成立（本輪零 issue 開出，純對賬全綠）；反芻的家照 §0b 第一、二列落在本檔 Beat 5 與 LESSONS |

## Handoff 三態

繼承 `2026-11-28-071352-twmd-feedback-triage.md`：

- ⏳ blocked（延續，席位：哲宇，`OBSERVER-QUEUE #119`，**第十九天**）(a) 偵測器欄位射程與 pattern 族的判準校準、(b) 那 81 筆怎麼收尾。
- ⏳ blocked（延續，席位：哲宇）`OBSERVER-QUEUE #124` 整台機器重開機、`#126`、`#116`（`twmd-review-stock` 排程）、`#110`（排程沒有 `model` 欄）、`#130`（email 登入需外部 SMTP）。
- [x] ~~pending（席位：下一輪 feedback-triage，零判斷）排除清單沿用 81 筆＋差集雙向比對，新進方向非空就逐筆 `--show`~~ retired by 本班：差集新進一筆，讀完全文才動手。同一條照原樣往下傳。
- [x] ~~pending（席位：下一輪 feedback-triage，零判斷）`⛔` 出現時記窗口外有沒有人、等多久~~ retired by 本班：**八輪讀數** 11-22 一位 25 小時、11-23～11-26 各零位、11-27 三位最久 22.8 小時、11-28 一位 17.1 小時、11-29 **零位**（窗口外 32 筆全在排除清單上）。同一條往下傳。
- [ ] pending（席位：下一輪 feedback-triage，零判斷）**排除清單從 81 筆變 82 筆**：新增 `e2e8b1cc`（lawrenceho306 的孿生，#2083 已修已關）。它跟那 81 筆的理由不同，**不要併進「判為 rejected」的攻擊清單**（同 `a00cc239` 的先例）。下一輪差集請拿 82 筆比。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `duplicate-of-a-closed-report-looks-brand-new` 本輪 vc=2。候選機械化（去重納入 closed issue + 認親擴到「同讀者＋同 slug＋同 type」）屬品質閘門判準，未自己改。**每天多一筆進排除清單是這條的實際成本**。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `alarm-layers-root-causes-but-not-responses`：HG12c 的 `⚠️ 抓不到留言` 沒有重試。**本輪補第四筆讀數**：連四輪沒有復發。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `dry-run-cannot-exercise-the-dedupe-layer-it-is-asked-to-approve`：**本輪是這條的第二個讀數，而且方向換了**——dry-run 印 `file=82`、實跑 `file=0`，差的 82 全是當班帶的排除清單；昨天那筆由既有 issue 去重擋下的，今天去重自己放行了（issue 關掉）。dry-run 核不到的那層今天連實跑都不認得它。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）`ga.totals.avgEngagementSeconds` 實際填 GA4 `averageSessionDuration`。
- [ ] pending（延續，席位 data-refresh-am 之後各班）資料台灣 9 個指標數字過期。
- [ ] pending（延續，席位：沒有 babel writer 時的 Full mode session）`git-gc-log-blocks-auto-cleanup`；本輪 `git fetch` 與 `git pull` 各印一次 unreachable loose objects 警告。
- [ ] pending（延續，席位 `twmd-routine` 或 Full mode session，參照 `REFLEXES #68`）本席位收官步驟（pipeline §Stage 5／薄殼 skill §收官）寫 `git add` 後 `git commit`，沒寫 `--only`。本輪當班**第十次**自己用 pathspec commit 繞過（babel writer 五個行程在跑，工作樹有 44 個 babel 檔未 commit）。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS 候選 `divergence-repair-is-the-shift-that-cannot-read-anything-until-it-is-done`。
- [ ] pending（延續，席位 `twmd-maintainer-daily` 或 `twmd-babel-nightly`）`degenerate-repetition-check.py` exit code 新語意，下次動 babel 派工路徑時確認呼叫端照新語意讀。
- [x] ~~pending（席位 `twmd-routine`）HG14 只住在 pipeline canonical，薄殼 skill 與 cron mirror 的 gate 清單都沒有這一列~~ retired by `twmd-self-evolve-weekly`（2026-11-29 04:14，`f7d4c4f2ce`）：`hard-gate-parity.py` 落地並量到 cron prompt 缺 HG14，同 commit 補上；本輪 cron prompt 讀得到 HG14，`routine-sync` 05:40 也把這台機器對齊了。

本 session 新 handoff：

- [ ] pending（席位 `twmd-self-evolve-weekly`）LESSONS 候選 `the-close-that-resolves-a-report-reopens-its-twin`：維護者關掉 issue 這個**正確**動作，會讓同一位讀者的孿生列在去重眼裡復活成全新回報。處置相反（真新的要轉錄、已修好的要跳過）而長相相同，而且**成本是每天一筆地長**——排除清單 11-04 加了 `a00cc239`、今天加了 `e2e8b1cc`。它是 11-04 那條的**來源**：那條問「為什麼去重看不見」，這條問「誰讓它變成新的」。

## Beat 5 — 反芻

今天這輪的形狀值得記一句：**同一次 `--commit` 一邊把維護者的留言 sync 進主權層，一邊靠那些
留言判斷該不該轉錄一筆回報**。保管那半（HG12/12b/12c）平常被當成收尾的對賬動作，今天它是
轉錄那半的證據來源——如果照「整批被排除就整條不跑」的誘惑走，那四則留言不會進 git，而我也
不會知道 #2083 已經關了、en 那句已經改掉。LESSONS `zero-input-cycle-drops-the-reconciliation`
當初是從「別讓對賬跟著消失」那一面寫的，今天看到的是反面：對賬收回來的東西，正是當班做判斷
要用的。

另一件：排除清單每天多一筆，而每一筆的理由都正確。81 筆是攻擊、`a00cc239` 跟
`e2e8b1cc` 是已修好的孿生——沒有一筆是誤判，可是清單自己在長，而它住在一份報告的
一個 section 裡，靠每一班讀交接沿用。閘門擋得住的東西都有人記得；**一份會長大的名單
沒有任何東西在量它的長度**。

🧬

---

_v1.0 | 2026-11-29 07:20 +0800_
_session twmd-feedback-triage — 憑證索取第十九輪：零 issue 開出，攔下的那一筆是昨天被修好並關閉的 issue 的孿生_
_誕生原因：每天 07:00 的轉錄班；本輪三段消歧第一次在「整批被排除」這個形狀上觸發_
_核心洞察：(1) 維護者關 issue 這個正確動作讓孿生列復活成全新回報，排除清單因此每天長一筆 (2) 同一次 --commit 收回來的留言，正是本輪判斷該不該轉錄要用的證據 (3) 一份會長大的名單沒有任何東西在量它的長度_
_LESSONS-INBOX 候選：`the-close-that-resolves-a-report-reopens-its-twin`（已 append）；`duplicate-of-a-closed-report-looks-brand-new` vc=1→2_
