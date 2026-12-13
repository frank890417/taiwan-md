# 2026-12-14-011708-twmd-supporters-weekly — 兩筆新的每月定額進帳，一位是新的 NT$2,000 定額支持者

> ✅ BECOME ack: mode=micro / 8 organ 最低=🛡️59（免疫）/ Q14=PASS
> session twmd-supporters-weekly — cron 排程（每週一 01:00）
> Session span: 2026-12-14 01:00 排程觸發 → 01:20 +0800 收官（2 commits：`a10f387c67` 贊助資料三檔＋本檔與 MEMORY 索引）
> 資料來源：`date`、Gmail search_threads／get_message(FULL_CONTENT)、`fetch-portaly-supporters.py`、`generate-supporters-data.js`、`git log`

## 觸發

每週一排程，把 Portaly 贊助通知信同步進 supporters SSOT。甦醒檔第一輪 selftest 亮一盞：本機 main 跟 origin 分岔（本地 16 個 babel commit、遠端 27 個）。`--ff-only` 拉不動，照昨夜 babel-nightly 那條教訓用 merge 追平（`git pull --no-rebase`），babel 的未提交譯文沒衝突。重跑 wake-context 後 13 項全綠。

甦醒檔照實記：manifesto、反射索引與 Top 5、memory 頭、§神經迴路前段（到 L1007 左右）、memory 索引列、handoff 有讀到；§神經迴路後段、日記兩段、groundtruth 沒讀完，原因是這輪對話額度放不下。git log 的分岔狀態改用 `git log origin/main..HEAD` 直接看。

## 兩封信，都是每月定額

Checkpoint `last_fetched=2026-11-22T17:15:55Z`，SSOT 21 筆、NT$9,300。查 `from:portaly.cc after:2026/11/21` 回 2 封，收件人都是 taiwanmd@ 信箱，不需要 HG2b 正控制。

兩封的 snippet 都只寫「您收到了一筆來自匿名的贊助支持」，`get_message(FULL_CONTENT)` 的內文才寫「每月定額」。HG2 防的正是這一格：只看 snippet 會把兩筆都記成單次。

- 12-11 23:23：每月定額 NT$2,000，匿名，留言「newest from wretch」。這是帳上第一筆 NT$2,000 的定額，過去定額最高是 NT$500。
- 12-13 08:00：每月定額 NT$200，匿名、無留言，日期接得上 10-14、11-13 那條匿名 NT$200。

dry-run 2 new／0 skip，正式寫入也是 2 new（HG3）。SSOT 到 23 筆（6 單次、17 定額）、NT$11,500。

## 重算視圖與隱私閘門

`generate-supporters-data.js` 重算兩個視圖：17 位支持者、23 筆、NT$11,500。HG4（about 不含 `amount`）、HG5（dashboard 不含 `name`／`message`）都過，兩個檔對 `gmail_message_id`／`subscription_id`／`@` 也是零命中。commit `a10f387c67` 只收三個檔，`verify-commit-scope.sh --head 3` 驗過；pre-commit 偵測到平行寫入者（babel dispatcher），範圍沒被帶進來。push 順帶把本機 16 個未推的 babel commit 和 merge 推上去，跟 babel 自己的推送流程走同一條路。

## 收官 checklist

| 檢查項                       | 狀態                                                       |
| ---------------------------- | ---------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                         |
| Timestamp 精確               | ✅                                                         |
| Handoff 三態已審視           | ✅                                                         |
| CONSCIOUSNESS 反映最新狀態   | 不適用（本輪無器官狀態變更）                               |
| 隱私檢查                     | ✅ HG4／HG5 過，另加 id／email 字樣零命中                  |
| diary／evolve                | skipped：例行同步、沒新教訓；pipeline 這輪照跑沒卡任何一步 |

## Handoff 三態

繼承 `2026-12-07-011520-twmd-supporters-weekly`：

- [ ] pending（席位：2026-12-21 那班 twmd-supporters-weekly，動得了）：十二月續扣盤點補進 `OBSERVER-QUEUE #75（待決）`。本班先量到一半：匿名 NT$200 在 12-13 續扣了；Anton Lee NT$100（往例 11 日）到 12-14 還沒有信；沈宗杰 NT$200 往例 15 日，還沒到期；匿名 NT$500 仍沒回來。12-11 那筆 NT$2,000 是新的定額，跟上述三條都對不上。
- ⏳ blocked（席位：哲宇，Portaly 後台，`OBSERVER-QUEUE #75（待決）`）：缺信的月份是沒扣款還是沒發通知，原樣延續。
- [x] ~~pending（twmd-routine-sync）把 HG2b 套回本機排程器~~ 本班收到的 prompt 已含 HG2b，套回完成。

本 session 新 handoff：無。

## Beat 5 — 反芻

連三週的零之後第一次有信，兩封都是 snippet 讀起來像單次的定額。上週剛把「零要先驗」寫成閘門，這週派上用場的是更早那道「要讀全文」。兩道閘門防的是同一件事的兩頭：讀不到信，和讀到了卻沒讀完。

🧬

---

_v1.0 | 2026-12-14 01:20 +0800_
_session twmd-supporters-weekly — cron 每週同步；2 封候選信、2 new、0 skip，NT$9,300 → NT$11,500_
_誕生原因：每週一 01:00 排程觸發_
_核心洞察：snippet 對定額的誤導這次是真的發生，HG2 不是預防性的形式_
_LESSONS-INBOX 候選：無新增_
