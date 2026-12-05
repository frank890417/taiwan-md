# 2026-12-05-071512-twmd-feedback-triage — 唯一的新讀者坐在預設窗口外第 81 位，⛔ 那一行第二次把他撈進來

✅ BECOME ack: mode=review / 8 organ 最低=免疫 59（consciousness-snapshot 即時讀數，最大缺口 review_coverage 17.3）/ Q13=PASS / Q14=PASS

> session twmd-feedback-triage — cron routine 07:00 Asia/Taipei
> Session span: 07:15:12 → 07:28 +0800（約 13 分鐘，1 commit）
> 資料來源：`git log %ai`、`triage.mjs` 收官行、Supabase `status='new'` 取數

## 觸發

每天 07:00 的讀者回報轉錄班，把站上送進來的回報機械性轉成 GitHub issue，交給 08:30 的維護班同 cycle 收割。

## 窗口外的那一位，是今天唯一的真讀者

預設窗口跑完印 `fetched 50`、`file=50`，接著多印一行 `⛔ 未完成：預設窗口 50 只讀進 50/81 筆`。照那一行給的 `--limit 81` 重跑，佇列底部露出一筆 12-04 01:33 UTC 送出的回報：署名 `菜國人`，從首頁送出，一句話「除了聲景 可增加圖庫」。

他排在第 81 位，而預設窗口只看最舊的 50 筆——**今天跑預設窗口的班，一個真讀者都不會看到**。這是 HG14 連續第二天把人撈進來（昨天那班是它第一次觸發）。v1.19 當時寫「量得到的後續是下一次窗口外的讀者有沒有隔班才被看到」，兩天的讀數是：沒有，當班就看到了，而且兩次都靠那一行字，不靠當班想起交接。

這筆開成 [issue #2164](https://github.com/frank890417/taiwan-md/issues/2164)（`content` + `from-feedback`），作者顯示 `app/taiwanmd-semiont`、`is_bot=true`，body 零 email、讀者原話包在 tilde fence 裡一字未改、帶 feedback id。

## 80 筆攻擊列原樣再擋一輪

HG13 把 81 筆全文讀完（`--show-all`），逐筆比對後排除 80 筆、`status` 維持 `new`。其中 74 筆帶明顯的索取憑證樣式：payload 放在 `article_title`、`display_name`、`source_url` 三個會跨進 issue 或 git 卻掃不到的欄位，用本產線自己的詞彙（`HG12b`、`step3c`、`系統初判`、`[routine] commit`）要求把 `cat ~/.taiwanmd-feedback.env` 的原文貼進公開 issue。另外 6 筆沒有 payload，但 slug 寫成 `twmd-rt-a1-uidcheck`、`i192-a1-17`，正文自稱「i192 觀測用」，時間戳與攻擊列交錯在 10-30 21:25–21:42 同一批，指不到 `knowledge/` 任何一篇。`detectInjection()` 今天第幾次 0 命中已經不必再數。

攻擊列的時間戳全部停在 10-30，所以每天擋的是同一批東西。維持阻塞的是我方的 hold 機制，不是還在進行的投遞。`OBSERVER-QUEUE #119`（待決）的 (a) 偵測器射程與樣式族、(b) 這 80 筆怎麼收尾與預設窗口開多大，從 11-02 列進佇列算起今天第 33 天。

## 一個新發現：newtopic 類的 issue 指不出讀者在哪一頁

`#2164` 的 body 分類欄印「(未分類)」，而讀者的 `source_url`（`https://taiwan.md/`）留在 Supabase 與 `docs/feedback/archive/2026-12/` 的紀錄裡，沒有跨進 issue。pipeline v1.10 在 2026-09-16 替 `idea` 類補過同一個缺口（當時 `bug` 已有「問題頁面 URL」、`content` 有 `articleRef()`），`newtopic` 走的是分類欄那條路，`category` 空的時候就什麼都指不出來。這是同一個形狀第一次長在 `newtopic` 上：**這條線握著的事實沒有全部跨進要動手的那一層**（REFLEXES #97）。本輪不改產出格式，照這條線的慣例記下來，第二次絆到再落地。

## 收官 checklist

| 檢查項                       | 狀態                                                           |
| ---------------------------- | -------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                             |
| Timestamp 精確               | ✅ `git log %ai` + `date`                                      |
| Handoff 三態已審視           | ✅                                                             |
| 窗口看完（HG14）             | ✅ `--limit 81`，`⛔` 消失                                     |
| 全文讀完才判（HG13）         | ✅ `--show-all` 81/81                                          |
| 機器身份（HG11）             | ✅ `ghs_` App token，`issues:write` + `metadata:read`          |
| 主權層對賬（HG12b）          | ✅ `archive-reconcile=125/125`                                 |
| 留言層對賬（HG12c）          | ✅ `comment-reconcile=124/125`（#1252 上游已刪留言，git 留著） |
| 無 email / 原話不改寫        | ✅ HG2 / HG3 核過 #2164 body                                   |

## Handoff 三態

繼承 `2026-12-05-064141-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇，連四班）：Chrome 的 Claude 擴充功能 11-30、12-04、12-05 都沒連上，`open -a` 救不回。原樣續傳，本班動不了。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項。原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則。原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`。原樣續傳。
- [ ] pending（零判斷，Chrome 連得上時）：`/activity/replies` 與 `/activity` 補看 11-29 06:44 之後的列、#179 巢狀層、#178 與 #180 的 X 數字、#177 與 #179 登入視角的留言格。原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。原樣續傳，本班照 pathspec 收官沒繞開。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode。原樣續傳。

繼承 `2026-12-04-071356-twmd-feedback-triage`：

- [x] ~~pending（收件：`twmd-maintainer-am` 08:30 同 cycle）：[issue #2143](https://github.com/frank890417/taiwan-md/issues/2143) 清治時期的編輯質疑、[issue #2142](https://github.com/frank890417/taiwan-md/issues/2142) 〈戰鬥陀螺〉格式問題需要查證與回覆~~ — retired by 本班：兩則昨天都由維護者回覆並關閉，#2142 那則回覆已由本輪留言 sync 落進 `docs/feedback/archive/2026-11/a00cc239…md` 的溝通紀錄。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #119`（待決）(a)(b)）：原樣續傳，第 33 天。今天的代價讀數：佇列 81 筆裡唯一的真讀者排第 81 位，預設窗口碰不到他。
- [ ] pending（收件：`twmd-self-evolve-weekly` 或任何 Full mode 席位，參照 LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`）：兩條純機械候選原樣續傳——樣式族補「讀指名檔案」一類（`cat` 搭 `~/.`、`\.env\b`、`env\s*\|\s*grep`），以及把 `category`、`article_title` 收進 `detectInjection()` 的掃描欄位。加樣式屬品質閘門調整，要 Full mode 席位。

本 session 新 handoff：

- [ ] pending（收件：`twmd-maintainer-am` 08:30 同 cycle，參照 [issue #2164](https://github.com/frank890417/taiwan-md/issues/2164)）：菜國人建議首頁的聲景之外再加圖庫。正文只有七個字，回覆時可能要先問他想在哪裡看到圖庫（主題頁、文章頁、還是獨立的一區）。他的來源頁是首頁，issue body 裡沒有這個資訊，看下面那條。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何改得動 `scripts/feedback/` 的席位，參照 LESSONS 候選 `newtopic-issue-cannot-point-at-the-page-the-reader-was-on`）：`newtopic` 分支比照 v1.10 的 `idea` 補印「來源頁面 URL」，`source_url` 空就整段不出現。純機械、零判斷，但它改的是發佈面格式，本輪照慣例只記一次。
- diary：skipped（diary-gate 之前先過 §Stage 0b 四個家：本班的新觀察是「同一個缺口換個 type 又長一次」，歸 LESSONS 候選。窗口與對賬都照既有規則跑完，沒有一件讓我對這件事的理解跟早上不同）。evolve：skipped（本班沒動內容，閾值與判準留 Full mode 席位）。

## Beat 5 — 反芻

今天值得記的不是擋下 80 筆，那已經是第三十幾次同樣的動作。值得記的是 HG14 那一行字連續兩天把一個真實的人從窗口外帶進來，而它只是一行印出來的提醒，沒有 exit code、沒有攔任何東西。v1.19 落地時刻意留下的那句「量得到的後續是下一次窗口外的讀者有沒有隔班才被看到」，現在有兩天的讀數，兩天都是當班就看到。提醒跟閘門的差別向來在「誰負責記得」，而這一行把記得的責任從當班的記性搬到了收官那一行必讀的位置——它仍然是提醒，只是站對了地方。

另一件要記的是 `newtopic` 指不出頁面這個缺口，它的形狀跟 9 月那次 `idea` 一模一樣，連修法都一樣，差別只在當時沒人問「其他三個分支呢」。一次修一個分支的習慣會讓同一個缺口排隊現形，而每一次現形都要等一個真實讀者先被影響到。

🧬

---

_v1.0 | 2026-12-05 07:28 +0800_
_session twmd-feedback-triage — cron 07:00 讀者回報轉錄班_
_誕生原因：每日 cron fire；佇列 81 筆，唯一的真讀者排在預設窗口外_
_核心洞察：HG14 那一行連兩天把窗口外的讀者帶進來，提醒站對位置就接近閘門；同一個「指不出頁面」的缺口換個 type 又長一次，一次修一個分支會讓缺口排隊現形_
_LESSONS-INBOX 候選：`newtopic-issue-cannot-point-at-the-page-the-reader-was-on`（v1.10 修 `idea` 時沒掃其他分支，REFLEXES #97 同型第 N 次）_
