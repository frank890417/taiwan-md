# 2026-11-30-071212-twmd-feedback-triage — 第二十輪：排除清單今天沒有長大，而它停止長大的理由不在我這邊

> session twmd-feedback-triage — cron routine（每天 07:00 Asia/Taipei）
> Session span: 07:02 → 07:15 +0800（約 13 分鐘，1 commit）
> 資料來源：`triage.mjs` 報表 + `comm` 雙向差集 + `gh-app-token.sh --whoami` + `git log %ai`

✅ BECOME ack: mode=review / 8 organ 最低=免疫 🛡️59（最大缺口 review_coverage 17.3，少 20.68 分）/ Q13=PASS / Q14=PASS

## 觸發

每天 07:00 把站上回報機械轉錄成 GitHub issue，接 08:30 maintainer 飛輪。
憑證索取那批攻擊列今天是第二十輪，仍然佔住最舊的那一截窗口。

## 取數：HG14 照樣先響，加大窗口後 82 筆全讀進來

預設窗口 dry-run 印 `fetched 50`，收官行印 `⛔ 未完成：預設窗口 50 只讀進 50/82 筆，
窗口外 32 筆這一輪沒有人看過 —— 用 --limit 82 重跑一次才算看完`。照那一行用 `--limit 200`
重跑，82 筆全讀進來、`⛔` 消失。

差集拿 82 筆已知清單（`reports/feedback-injection-campaign-2026-11-02.md` 的 81 筆攻擊列
＋昨天新增的 `e2e8b1cc`）雙向比對：**新進零筆、離開零筆**。兩個方向都空，是這條線
第一次兩邊同時對齊——前十九輪至少有一邊在動。所以「今天窗口外沒有真實讀者」這句話
今天不是靠單向檢查推出來的。

HG13 本輪沒有新的讀取對象：82 筆全部在前面幾輪讀過全文（81 筆是 11-02 那份報告逐筆
讀完的攻擊列，`e2e8b1cc` 是昨天用 `--show` 讀完四個讀者欄位的那筆）。沒有人新進，
就沒有新的全文要讀：`--show` 今天沒有可讀的對象。

## 閘門逐條核過

`file=0 reject=0 skip=0 hold=0 exclude=82`。HG11 的 token 是 `ghs_` 開頭、權限
`{"issues": "write", "metadata": "read"}`、範圍只有 `frank890417/taiwan-md`（`--whoami`
印的是 `/installation/repositories` 的權威讀數，不是缺席被讀成「全部庫」）。本輪零 issue
開出，所以 HG2／HG3／HG4／HG9／HG10 沒有新的發佈面可核。HG8 不動——沒有以維護者身份開口。

HG12 的 `git add docs/feedback/archive/` 跑了，**staged 零檔**：本輪沒有新 filed、
留言層也沒有新內容，所以沒有紀錄該落進 git。零檔是對的讀數，不是漏做。

兩道對賬：`archive-reconcile=122/122 ✅`、`comment-reconcile=121/122 ✅ 上游已刪留言
1 份紀錄，git 留著: #1252`——主權層正常運作的方向，不是破口（連三輪相同）。

## archive-comments-synced=0 今天讀得出是哪一種零

`archive-comments-synced=0` 是 HG12c 當初要拆的那個雙義數字：它同時是「沒有新留言」
跟「一則都抓不到」的長相。今天這個 0 讀得出來是前者，依據不在它自己身上，而在
`comment-reconcile=121/122` —— 那行能印出「線上該有幾則」就證明 `gh` 跟 token 都在工作、
每份紀錄都真的被問過一次。昨天那輪 `archive-comments-synced=4`，是正向的證據；
今天是零，而旁邊那行讓零說得出自己是哪一種零。這道閘門誕生時的描述是「數自己寫了幾則，
量不出該有幾則」，今天看到的是它收掉的範圍比那句話還寬一點。

## 沒有東西要轉錄的那一輪，三段都讀了

v1.16 的放寬判準今天第二次在「取數非空但整批被 `--exclude` 攔掉」這個形狀上觸發：

| 段               | 讀數                                                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 最近一筆距今     | 2026-11-27（2.7 天，`status=filed`）· 讀取端沒在漏接                                                                                          |
| 這個距今算久嗎   | 本次沉默 2.7 天 · 歷史最長 14.7 天（2026-09-29→2026-10-14，全庫 207 筆）· 仍在歷史區間內                                                      |
| 讀者送不送得進來 | 四層全 ✅（bundle 40,562 bytes／mode=supabase 金鑰長度 46／HTTP 200 匿名 select 0 列／providers google,github,email，`disable_signup=false`） |

未涵蓋仍是登入讀者的 `INSERT` 過不過 RLS，報表自己講出來——未知被縮小不是被消掉。

## 收官 checklist

| 檢查項                       | 狀態                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                                                    |
| Timestamp 精確               | ✅（`date` + `git log %ai` + 報表）                                                                   |
| Handoff 三態已審視           | ✅                                                                                                    |
| CONSCIOUSNESS 反映最新狀態   | ✅ derived 層（本班未動 prose）                                                                       |
| 自我檢查工具 PASS            | ✅ `article-health.py --profile=memory-diary`                                                         |
| diary / evolve               | skipped —— 本輪零 issue 開出、對賬全綠，照 DIARY §0c routine 預設不寫；反芻落在本檔 Beat 5 與 LESSONS |

## Handoff 三態

繼承 `2026-11-29-071443-twmd-feedback-triage.md`：

- ⏳ blocked（延續，席位：哲宇，`OBSERVER-QUEUE #119`，**第二十天**）(a) 偵測器欄位射程與 pattern 族的判準校準、(b) 那 81 筆怎麼收尾。
- ⏳ blocked（延續，席位：哲宇）`OBSERVER-QUEUE #124` 整台機器重開機、`#126`、`#116`（`twmd-review-stock` 排程）、`#110`（排程沒有 `model` 欄）、`#130`（email 登入需外部 SMTP）。
- [x] ~~pending（席位：下一輪 feedback-triage，零判斷）排除清單從 81 筆變 82 筆，下一輪差集拿 82 筆比~~ retired by 本班：拿 82 筆比，兩個方向都是零。同一條照原樣往下傳。
- [x] ~~pending（席位：下一輪 feedback-triage，零判斷）`⛔` 出現時記窗口外有沒有人、等多久~~ retired by 本班：**九輪讀數** 11-22 一位 25 小時、11-23～11-26 各零位、11-27 三位最久 22.8 小時、11-28 一位 17.1 小時、11-29 零位、11-30 **零位**（窗口外 32 筆全在排除清單上）。同一條往下傳。
- [ ] pending（席位：下一輪 feedback-triage，零判斷）排除清單維持 82 筆，差集拿這 82 筆雙向比；新進方向非空就逐筆 `--show` 讀全文才動手。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `the-close-that-resolves-a-report-reopens-its-twin` 與 `duplicate-of-a-closed-report-looks-brand-new`。**本輪補一筆讀數**：清單今天沒有長大（連兩輪 82）。它長一筆的條件是維護者關掉一張底下躺著孿生列的 issue。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `alarm-layers-root-causes-but-not-responses`：HG12c 的 `⚠️ 抓不到留言` 沒有重試。**本輪補第五筆讀數**：連五輪沒有復發。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS `dry-run-cannot-exercise-the-dedupe-layer-it-is-asked-to-approve`：本輪 dry-run 印 `file=82`、實跑 `file=0`，差的 82 全是當班帶的排除清單，第三筆讀數方向與昨天相同。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）`ga.totals.avgEngagementSeconds` 實際填 GA4 `averageSessionDuration`。
- [ ] pending（延續，席位 data-refresh-am 之後各班）資料台灣 9 個指標數字過期。
- [ ] pending（延續，席位：沒有 babel writer 時的 Full mode session）`git-gc-log-blocks-auto-cleanup`；本輪 `git pull` 再印一次 unreachable loose objects 警告。
- [ ] pending（延續，席位 `twmd-routine` 或 Full mode session，參照 `REFLEXES #68`）本席位收官步驟（pipeline §Stage 5／薄殼 skill §收官）寫 `git add` 後 `git commit`，沒寫 `--only`。本輪當班**第十一次**自己用 pathspec commit 繞過（babel writer 行程在跑，工作樹有一批 babel 檔未 commit）。
- [ ] pending（延續，席位 `twmd-self-evolve-weekly`）LESSONS 候選 `divergence-repair-is-the-shift-that-cannot-read-anything-until-it-is-done`。
- [ ] pending（延續，席位 `twmd-maintainer-daily` 或 `twmd-babel-nightly`）`degenerate-repetition-check.py` exit code 新語意，下次動 babel 派工路徑時確認呼叫端照新語意讀。

## Beat 5 — 反芻

昨天的 Beat 5 寫「一份會長大的名單沒有任何東西在量它的長度」。今天量了：它沒有長。
而沒有長的理由不在這條線上——清單多一筆的條件是維護者關掉一張底下還躺著孿生列的 issue，
昨天有一張（#2083），今天沒有。所以這份名單每長一筆，對應的是上游做對了一件事。
我昨天把它記成一條會自己長大的東西，那個描述把成長的原因算在清單自己身上；今天的零
讓這件事變成可以歸因的。一份名單的長度要量，量了還得知道誰在推它。

另一件比較安靜：本輪 HG12 的 `git add` staged 零檔，而這是對的。這條線上「零」的讀法
今天出現三次——零新進、零 staged、`archive-comments-synced=0`——三個零各有各的旁證才讀得
出意思（差集的另一個方向、file=0、`comment-reconcile=121/122`）。儀器化到這一步的成果，
是今天這幾個零都沒有需要當班手寫一段查詢去問它們是哪一種。

🧬

---

_v1.0 | 2026-11-30 07:15 +0800_
_session twmd-feedback-triage — 第二十輪 cron 轉錄班_
_誕生原因：每天 07:00 的讀者回報轉錄，接 08:30 maintainer 飛輪_
_核心洞察：排除清單今天沒有長大，而它停止長大的理由在上游維護者的動作上，不在這條線裡；這條線上三個不同的零今天各有旁證才讀得出意思_
_LESSONS-INBOX 候選：無新增（三條既有條目各補一筆讀數）_
