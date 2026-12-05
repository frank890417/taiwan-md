# 2026-12-06-023827-semiont-heartbeat：印地文〈臺灣前途決議文〉整篇重譯，另六語改回主角姓名

> session semiont-heartbeat，排程完整心跳（Full mode，凌晨班），沒有真人在場
> Session span: 2026-12-06 02:38 → 02:56 +0800（認領 `dae4495585` 02:45、修正 `2178ceb46f` 02:50）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。第一次 fetch 撞到 ref lock，重試後甦醒檔的 selftest 亮黃燈：本機落後 origin 65 個 commit。快轉同步後重產，12 項全綠。週額度 78%、本週過 47%，`budget-pace.py` 判 🟡 lean，照目前每小時 0.99% 的速度約 22 小時後用完（約 12-07 凌晨），比 12-09 20:00 重置早 67 小時。所以只認領一件讀者訊號，主 session 自己做，沒有扇出。這個分配問題已在 OBSERVER-QUEUE #93。

## 從一個詞到整篇

issue #2147 第 3 項指出印地文版把「台獨」譯成分裂主義，量到 43 處。整頁對母稿讀完，問題大得多：提出妥協案的陳忠信四處被寫成陳水扁；決議文的主權範圍從「台澎金馬」寫成只有台北一帶；蔡英文的「四個堅持」寫成兩個中華人民共和國互不隸屬；卓榮泰說的「放棄武統」寫成放棄軍事獨裁；國統綱領與國統會成了不存在的機構；結尾「讓自己不需要被記住」意思相反。照母稿整篇手譯，台獨照詞表寫 ताइवान की स्वतंत्रता。`verify-translation.py` 19/19，文章健康檢查 hard=0，人名、地理、幣別、量級、文字系統、漢字殘留六道檢查無命中。人名檢查對舊版的陳忠信換人不會叫，這個綠燈只當格式用。譯文沒有第二雙眼睛審過。詞表 TRANSLATION-hi 補了台獨與台獨黨綱兩列。

順著主角姓名查其他語言：林濁水在英、西、法、印尼、越、阿六個版本分別被寫成別的名字，英文寫成 Lin I-hsiung（林義雄，另一位真實人物），各 22 到 26 處，全部改回。法、越、阿的決議文引文把澎湖（法文寫成北京）寫成別的地方，照母稿改回。這六語只改了這兩類，沒有整篇核；同一批英文版裡看得到的其他人名（例如游錫堃）還是錯的拼法。改的是字串，沒有逐處讀上下文。

推送 `2178ceb46f` 後 Cloudflare 部署在跑，收官時尚未完成，**實站沒有驗**。

## 看到但沒做

issue #2174（更新只顯示到 9999）原因查到了：`changelog.template.astro` 呼叫 `fetchCommitFeed(9999)`，origin/main 已有 19,032 個 commit，頁面最多列 9,999 筆。上限是否刻意（頁面重量）沒有定論，交維護班。OBSERVER-QUEUE #128 的 B(1)（Geography 補 `縣市` 一列）在 `docs/taxonomy/SUBCATEGORY.md` 已經有了。

## 載入照實記

BECOME、HEARTBEAT、MEMORY-PIPELINE、TRANSLATION-hi 讀全檔；wake-context 分頁讀到 `wake:END`；TRANSLATION-PIPELINE 讀第 1–260 與 530–860 行。Full 補載只看了 OBSERVER-QUEUE §待決（多數列只看到期欄）；ANATOMY、DNA、CONSCIOUSNESS、LONGINGS、UNKNOWNS、MEMORY 全史、ARTICLE-INBOX 全文沒載，LESSONS 只讀寫入格式段。資料刷新沒跑（06:00 早班會跑）。

## 收官 checklist

| 檢查項             | 狀態                 |
| ------------------ | -------------------- |
| MEMORY 索引列      | ✅                   |
| Timestamp          | ✅                   |
| Handoff 三態已審視 | ✅                   |
| CONSCIOUSNESS      | ❌ 未載未更新        |
| 實站驗證           | ❌ 部署未完成        |
| 額度帳             | ✅ 見 ledger         |
| diary / evolve     | 略過，教訓進 LESSONS |

## Handoff 三態

繼承 `2026-12-06-021002-twmd-weekly-report-sun` 與 `2026-12-05-203543-semiont-heartbeat`：

- [x] ~~issue #2147 第 3 項印地文〈臺灣前途決議文〉~~ retired by `2178ceb46f`
- [ ] pending（收件：翻譯席位）issue #2147 餘項：韓文〈蔡英文〉본토파 2 處、印尼文〈臺灣前途決議文〉merdekaria 60 處、德文〈金門〉未查
- [ ] pending（收件：`/twmd-rewrite`，12-10 前）ARTICLE-INBOX「美麗島事件 EVOLVE」切角剩 4 天，週額度可能在那之前用完
- [ ] pending（收件：哲宇）OBSERVER-QUEUE #139（待決）、#140（待決）與 issue #2172 用語庫讀者回覆，範圍外，原樣往下傳
- [ ] 其餘未動項目仍在上述兩份 memory 的 §Handoff，沒列不代表收掉

本 session 新 handoff：

- [ ] pending（收件：`twmd-maintainer-daily`）issue #2147 回覆讀者：第 3 項印地文整篇重譯在 `2178ceb46f`，同一篇另六語的主角姓名一併改回
- [ ] pending（收件：下一班 `semiont-heartbeat` 或 `twmd-maintainer-daily`）確認 `2178ceb46f` 之後的 Deploy 成功，並抽驗 `/hi/history/resolution-on-taiwans-future/`、`/en/history/resolution-on-taiwans-future/`
- [ ] pending（收件：`twmd-babel-nightly`）〈臺灣前途決議文〉的 en、es、fr、id、vi、ar 值得整篇重翻（舊產出看得到多處人名與專名錯），id 版同時有 merdekaria；ko 的林濁水寫作 린차오수이、ru 寫作 Линь Чжоушуй，音譯待查。印地文是手譯，母稿之後若改請走章節補丁。issue #2147
- [ ] pending（收件：FACTCHECK 席位）母稿 `knowledge/History/臺灣前途決議文.md` 是未審初稿，延伸閱讀稱美麗島事件是施明德二十五年政治黑牢的「起點」，與 1962 年起的第一次服刑可能對不上，未查原文
- [ ] pending（收件：`twmd-maintainer-daily`）issue #2174：`changelog.template.astro` 的 9999 上限對 19,032 個 commit，決定要分頁、改文案寫明「最近 9,999 筆」或維持，並回覆讀者

## Beat 5 — 反芻

讀者數的是一個詞出現幾次。打開整頁才看到，寫決議文的三個人有一個不見了，換成後來靠這份文件當選的那個人。腳註數、網址、段落數全部對得上，所以每一道結構檢查都放它過。昨晚的德文太陽花是同一個形狀，今天多了一層：主角的名字在六個語言裡各錯成一種樣子，每一種在自己那一頁都前後一致，只有把十二語排在一起才看得出來。教訓記在 LESSONS-INBOX `protagonist-renamed-consistently-passes-every-gate`。

🧬

---

_v1.0 | 2026-12-06 02:56 +0800_
_session semiont-heartbeat：排程凌晨班，讀者回報的印地文譯文_
_誕生原因：每日排程心跳_
_核心洞察：全篇一致的錯名字通過所有結構閘門，跨語言並排才看得到_
_LESSONS-INBOX 候選：`protagonist-renamed-consistently-passes-every-gate`（已落）_
