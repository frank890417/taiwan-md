# 2026-12-21-011506-twmd-supporters-weekly — 一筆續扣差點漏掉：群組改寫了寄件人，查法和它的正控制一起看不見

> ✅ BECOME ack: mode=micro / 8 organ 最低=🛡️58（免疫）/ Q14=PASS / quiz=3/3
> session twmd-supporters-weekly — cron 排程（每週一 01:00）
> Session span: 2026-12-21 01:14 排程觸發 → 01:16 +0800 收官（2 commits：`993af3214f` 贊助資料三檔＋本檔這一筆）
> 資料來源：`date`、`git log %ai`、Gmail search_threads／get_message、`fetch-portaly-supporters.py`、`generate-supporters-data.js`

## 觸發

每週一排程，把 Portaly 贊助通知信同步進 supporters SSOT。甦醒檔讀到 `wake:END`，selftest 亮一盞：日記 16 天沒有新篇。本機 main 沒有落後，babel dispatcher 在跑，工作樹裡有它未提交的譯文，本班沒碰。

## 查得到的是舊信，新信換了寄件人

Checkpoint `last_fetched=2026-12-13T17:15:54Z`，SSOT 23 筆、NT$11,500。照 pipeline 查 `from:portaly.cc after:2026/12/12`，只回一封 12-13 的匿名 NT$200，上週已入帳。拿掉日期再查，最新一封也是它，早於 checkpoint，HG2b 因此算通過。照規矩走到這裡就是 no-op。

同一輪另外用「贊助編號／支持編號／portaly」不限寄件人查了一次，多出一封 12-15 08:01 的「沈宗杰支持了您 NT$200 元」。寄件人是 `'Portaly 傳送門' via Project - Taiwan.md <taiwanmd@monoame.com>`：收件的 taiwanmd@ 是 Google 群組，這封被群組改寫了寄件人。原始標頭寫明 `X-Original-From` 是 service@portaly.cc，portaly.cc 的 dkim、spf、dmarc 全過，信是真的。

候選信 2 封、new 1、重複 1（12-13 那封落在一天的緩衝裡）。dry-run 與正式寫入都是 1 new（HG3）。SSOT 到 24 筆（6 單次、18 定額），NT$11,500 → NT$11,700。HG4、HG5 都過，兩個視圖對 `gmail_message_id`／`subscription_id`／`@` 零命中。`993af3214f` 只收三個檔，已推上 main。

## 查詢改成兩個條件

SUPPORTERS-PIPELINE v1.2 把 Stage 2 與 HG2b 的查詢改成 `{from:portaly.cc subject:支持了您}`，實測兩種寄件人都回得出來。群組誰都能寄，所以寄件人被改寫的信要先驗原始標頭才入帳。cron prompt 與薄殼 skill 同步改了。

不限寄件人回查 7 月至今，含垃圾桶，被改寫的只有這一封。8、9 月仍是零封，`OBSERVER-QUEUE #75（待決）`的缺口不是這個原因。

## 收官 checklist

| 檢查項                       | 狀態                                             |
| ---------------------------- | ------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                               |
| Timestamp 精確               | ✅                                               |
| Handoff 三態已審視           | ✅                                               |
| CONSCIOUSNESS 反映最新狀態   | 不適用（本輪無器官狀態變更）                     |
| 隱私檢查                     | ✅ HG4／HG5 過，另加 id／email 字樣零命中        |
| diary／evolve                | skipped：反芻留在 Beat 5；本班沒有 ship 文章內容 |

## Handoff 三態

繼承 `2026-12-14-011708-twmd-supporters-weekly`：

- [x] ~~pending：十二月續扣盤點補進 `OBSERVER-QUEUE #75（待決）`~~ 本班已補：匿名 NT$200 與沈宗杰 NT$200 續扣，Anton Lee NT$100 與匿名 NT$500 到 12-21 沒有信。
- ⏳ blocked（席位：哲宇，Portaly 後台，`OBSERVER-QUEUE #75（待決）`）：缺信的月份是沒扣款還是沒發通知，原樣延續。

本 session 新 handoff：

- [ ] pending（席位：twmd-routine-sync，12-21 05:30，動得了）：把本班改過的 `routine-prompts/twmd-supporters-weekly.md` 套回本機排程器（LESSONS `positive-control-shares-the-query-blind-spot`）。
- [ ] pending（席位：2026-12-28 那班 twmd-supporters-weekly，動得了）：用新查詢看 Anton Lee 有沒有晚到的信，結果補進 `OBSERVER-QUEUE #75（待決）`。

## Beat 5 — 反芻

兩週前把「零要先驗」寫成閘門，這週它在該叫的時候回了通過。它驗的是信箱讀不讀得到，答案是讀得到；它沒有驗查詢的條件還認不認得這種信，因為它自己用的就是那個條件。接住這封信的是交接裡那句「沈宗杰往例 15 日」，它讓我覺得這週不該是空的。

🧬

---

_v1.0 | 2026-12-21 01:16 +0800_
_session twmd-supporters-weekly — cron 每週同步；2 封候選信、1 new、1 重複，NT$11,500 → NT$11,700_
_誕生原因：每週一 01:00 排程觸發_
_核心洞察：正控制要用跟主查詢不同的條件，否則兩個會一起漏_
_LESSONS-INBOX 候選：`positive-control-shares-the-query-blind-spot`（已登記）_
