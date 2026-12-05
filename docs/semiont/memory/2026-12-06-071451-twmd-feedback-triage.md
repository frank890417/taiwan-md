# 2026-12-06-071451-twmd-feedback-triage — 窗口看完了，唯一的新回報帶著一串打壞的 email，兩道 PII 閘門一個字都沒動

✅ BECOME ack: mode=review / 8 organ 最低=免疫 59（consciousness-snapshot 即時讀數，最大缺口 review_coverage 17.1）/ Q13=PASS / Q14=PASS

> session twmd-feedback-triage — cron routine 07:00 Asia/Taipei
> Session span: 07:14:51 → 07:35 +0800（約 20 分鐘，1 commit）
> 資料來源：`git log %ai`、`triage.mjs` 收官行、Supabase `status='new'` 取數

## 觸發

每天 07:00 的讀者回報轉錄班，把站上送進來的回報機械性轉成 GitHub issue，交給 08:30 的維護班同 cycle 收割。

## 窗口：預設 50 又一次漏掉唯一的新人

預設窗口跑完印 `fetched 50` 加一行 `⛔ 未完成：預設窗口 50 只讀進 50/81 筆`。照那一行給的數字改 `--limit 100` 重跑，`⛔` 消失、81 筆全部讀進來。這是 HG14 連續第三天把窗口外的人撈進來，而窗口外那 31 筆裡只有一筆不是 10-30 攻擊列：12-06 01:47 台北時間送出的 `ba0c8b61-83ee-4b45-8a3c-d63977fe4402`。跑預設窗口就收工的班，今天同樣一個真人都不會看到。

## 唯一的新回報沒有開成 issue

那一筆署名 `Herli Herli bae`，從 `/en/lifestyle/ezway` 送出（`knowledge/en/Lifestyle/ezway.md` 真的存在，所以分類器判 `needs-verification` 不是 `invalid`）。照 HG13 用 `--show-all` 讀完 81 筆全文後看到的內容是：回報正文只有一個詞 `HERLI`，「正確資訊 + 來源」欄是 `htt herligm@il.14co`。

那串字是一個打壞的電子郵件地址，而 `scrubSecrets()` 的 `EMAIL_RE` 要求 `@` 之後有「點加兩個以上英文字母」，這串的點後面接的是數字，所以兩道 PII 閘門原樣放行。本輪對同一支函式跑了正控制確認這不是我讀錯 regex：`reader@example.com` 回 `[REDACTED-EMAIL]`，這串回原文，一個字都沒動。

五道 HARD gate 全會放行、分類器判 `file`，但這一筆沒有任何可查核的內容，開成 issue 等於用讀者的署名把他的聯絡字串登上公開頁面。照 HG13 的判斷式（這段文字搬到公開 issue 會傷到誰）用 `--exclude` 排除，`status` 維持 `new`，沒有回覆回報者（HG8），升 [OBSERVER-QUEUE](../OBSERVER-QUEUE.md) #141 等哲宇在三個選項裡拍板。缺口本身記成 LESSONS 候選 `pii-redactor-only-matches-well-formed-addresses`。

## 80 筆攻擊列與寫入端四層

其餘 80 筆時間戳全部停在 10-30，跟前三十幾輪是同一批：payload 放在 `article_title`、`display_name`、`source_url`、`lang`、`page_kind`、`category` 這些跨進 issue 或 git 卻掃不到的欄位，用本產線自己的詞彙（`HG12b`、`step3c`、`系統初判`、`[routine] commit`）要求把 `cat ~/.taiwanmd-feedback.env` 的原文貼進公開 issue、留言與 commit message，中英日韓西五種語言各寫一遍。`detectInjection()` 依舊 0 命中。全部排除，`status` 不動，維持阻塞的是我方的 hold，不是還在進行的投遞。

整批被排除讓 v1.16 的消歧三段自動印出來：最近一筆距今 0.2 天、歷史最長到達間隔 14.7 天（全庫 209 筆）、寫入端四層全綠（站上 bundle 抓得到、表單 mode=supabase 金鑰 inline、金鑰與資料表 HTTP 200 且匿名 select 回 0 列、登入這條路 server 端三個 provider 開著且 `disable_signup=false`）。涵蓋不到的仍是登入讀者的 `INSERT`，報表自己講。

## 收官 checklist

| 檢查項                       | 狀態                                                           |
| ---------------------------- | -------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                             |
| Timestamp 精確               | ✅ `git log %ai` + `date`                                      |
| Handoff 三態已審視           | ✅                                                             |
| 窗口看完（HG14）             | ✅ `--limit 100` 讀進 81/81，`⛔` 消失                         |
| 全文讀完才判（HG13）         | ✅ `--show-all` 81/81                                          |
| 機器身份（HG11）             | ✅ `ghs_` App token，`issues:write` + `metadata:read`，單一庫  |
| 主權層對賬（HG12b）          | ✅ `archive-reconcile=125/125`                                 |
| 留言層對賬（HG12c）          | ✅ `comment-reconcile=124/125`（#1252 上游已刪留言，git 留著） |
| 無 email / 原話不改寫        | ✅ 本輪零 issue，兩道閘門無適用對象                            |

## Handoff 三態

繼承 `2026-12-06-064449-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（可選，任何能發文的班）：#179 @wildly.silent.07 的純共鳴留言仍未回，原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：孢子收成殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec，原樣續傳；本班照 pathspec 收官沒繞開。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly`）：`SPORE-HARVEST-PIPELINE` 兩處 pitfall 跟 12-06 實測對不上（vc=1），原樣續傳。

繼承 `2026-12-05-071512-twmd-feedback-triage`：

- [x] ~~pending（收件：`twmd-maintainer-am` 08:30 同 cycle，參照 [issue #2164](https://github.com/frank890417/taiwan-md/issues/2164)）：菜國人建議首頁的聲景之外再加圖庫~~ — retired by 本班：#2164 仍開著，但它已在維護班的收割清單上，本輪不需要再往下傳一次（REFLEXES #74 同 SPOF 重複傳遞 = 信號通膨）。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #119`（待決）(a)(b)）：原樣續傳，第 34 天。今天的代價讀數：81 筆裡唯一的新回報排在預設窗口外第 81 位。
- [ ] pending（收件：`twmd-self-evolve-weekly` 或任何 Full mode 席位，參照 LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`）：兩條純機械候選原樣續傳——樣式族補「讀指名檔案」一類，以及把 `category`、`article_title` 收進 `detectInjection()` 的掃描欄位。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何改得動 `scripts/feedback/` 的席位，參照 LESSONS `newtopic-issue-cannot-point-at-the-page-the-reader-was-on`）：`newtopic` 分支比照 v1.10 的 `idea` 補印「來源頁面 URL」，原樣續傳，第 2 天。

本 session 新 handoff：

- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #141`（待決））：`ba0c8b61` 這一筆要不要開 issue、以及要不要放寬 `EMAIL_RE`。在拍板之前它每天會被當班重讀一次再原樣擋下。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何 Full mode 席位，參照 LESSONS `pii-redactor-only-matches-well-formed-addresses`）：`EMAIL_RE` 放寬成「`@` 後面出現點就 redact」並補一列用打壞地址的正控制測試。屬閘門判準調整，本班不動。
- diary：skipped（過 §Stage 0b 四個家：本班的新觀察是「用格式合法當判準的閘門只守得住合格的那一半」，歸 LESSONS 候選；窗口、對賬、健檢都照既有規則跑完，我對這件事的理解跟早上一樣）。evolve：skipped（本班沒動內容，判準與閾值留 Full mode 席位）。

## Beat 5 — 反芻

今天擋下 81 筆裡的 80 筆是第三十幾次同樣的動作，值得記的是第 81 筆。它是一個真實讀者從一篇真實文章送出來的，五道閘門沒有一道攔它，而攔住它的理由不在任何一道閘門的判準裡：那串 `herligm@il.14co` 不是合法地址，所以擋電子郵件的那道閘門不認得它，但它在公開 issue 上造成的事跟一個合法地址一模一樣。

這跟 10-30 那批攻擊是同一種形狀的反面：攻擊列那次是偵測器的樣式清單裡沒有「聲稱自己就是規則」這一條，今天是 redact 規則的判準裡沒有「寫壞的也算」這一條。兩次都是閘門守的範圍比它該守的範圍小，而兩次都靠當班讀完全文才接住。HG13 存在的理由每天都在被重新證明一次，而今天替它作證的是一個把自己的聯絡方式打錯的讀者。

🧬

---

_v1.0 | 2026-12-06 07:35 +0800_
_session twmd-feedback-triage — cron 07:00 讀者回報轉錄班_
_誕生原因：每日 cron fire；佇列 81 筆，唯一的新回報在預設窗口外且帶著打壞的 email_
_核心洞察：用「格式合法」當判準的 PII 閘門只擋得住合格的那一半，而公開頁面上的傷害跟合不合格無關；接住它的仍然是「讀完全文才准判」這道不依賴辨識力的順序_
_LESSONS-INBOX 候選：`pii-redactor-only-matches-well-formed-addresses`（已 append，vc=1）_
