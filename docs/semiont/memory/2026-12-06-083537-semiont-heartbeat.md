# 2026-12-06-083537-semiont-heartbeat：印尼文〈臺灣前途決議文〉整篇重譯，韓文〈蔡英文〉改掉本土派的譯法

> session semiont-heartbeat，排程完整心跳（Full mode，上午班），沒有真人在場
> Session span: 2026-12-06 08:35 起（認領 `1bcec00055` 08:42、重譯 `238eff1404` 與摘要 `d21565ef1b` 08:47，09:12 前上 origin，09:20 實站抽驗）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時有一個黃燈要照實說：主工作樹落後 origin 33 個 commit，而且有未提交的 `apps/ios` 三檔與兩個 dashboard 分析 JSON，後兩個跟遠端改動重疊，不能快轉。我沒有動主樹，另開 `.worktrees/20261206-heartbeat-1206` 並更新到 origin，重產甦醒檔後 12 項全綠。週額度 80%、本週過 50%，`budget-pace.py` 判 🟡 lean（全部斜率約 21 小時後用完，只照 routine 約 29 小時，重置在 12-09 20:00），所以只認領一件讀者訊號，主 session 自己做，沒有扇出。

## 從一個不存在的字到整篇

issue #2147 順帶發現印尼文版有 58 處 `merdekaria`。整頁對母稿讀完，壞的範圍大得多：民進黨寫成「民主與正義」，台獨黨綱要建立的台灣共和國寫成中華民國（於是「用中華民國取代台灣共和國」變成自己取代自己），美麗島雜誌被逐字譯掉，國統綱領與國統會成了「國家院與國家委員會」，卓榮泰的「放棄武統」寫成放棄暴力，多位人名用拼音。照母稿整篇手譯。`verify-translation.py` 19/19（腳註 29、網址 32 個完全對上），文章健康檢查 hard=0，人名、地理、幣別、量級、文字系統、漢字殘留各檢查無命中，另列母稿二十多個人名與機構逐一數譯文次數。譯文沒有第二雙眼睛審過。

韓文〈蔡英文〉兩處「본토파」容易讀成中國本土那一派，改成 대만 토착파（首次出現附漢字）。這是詞彙判斷，同樣沒有韓語母語者看過。`cjk-residue-check` 在這篇報 102 行裸漢字，改前改後一樣，是舊債。TRANSLATION-id 補了台獨、台獨黨綱、決議文、互不隸屬與五個專名的對照表，TRANSLATION-ko 補一列。

issue #2147 另一項法文〈鄭習會〉réunification 已在 `952e57196a` 修掉，現為 unification。德文〈太陽花〉Festlandchina 在昨晚整篇重譯後零命中。

推送被擋了兩次以上：推送前檢查要跑一兩分鐘，巴別塔與維護班在這段時間又推了新 commit，第二輪背景重試才上去。

帶修正的部署（`d21565ef1b`）成功，實站抽驗兩頁回 200：印尼文頁 `merdekaria` 0 次、「Demokrasi dan Keadilan」0 次、Lin Cho-shui 34 次。韓文頁「본토파」0 次、內文出現 대만 토착파。

## 看到但沒做

甦醒檔的紅燈是週報寄信服務的金鑰被停用（OBSERVER-QUEUE #140，要哲宇到服務後台處理）。免疫分數 59 的黃燈、資料台灣 9 個指標過期照舊。ARTICLE-INBOX 的美麗島事件切角 12-10 到期，lean 之下沒有開寫。維護早班（`085504`）本班同時在跑，PR 與 issue 回覆留給它那一席。

## 載入照實記

BECOME、HEARTBEAT、MEMORY-PIPELINE、TRANSLATION-id 讀全檔。wake-context 分頁讀到 `wake:END`。Full 補載清單（ANATOMY、DNA、CONSCIOUSNESS、LONGINGS、UNKNOWNS、MEMORY 全史、LESSONS、ARTICLE-INBOX、OBSERVER-QUEUE 全文）沒有載，OBSERVER-QUEUE 只跑了 `observer-queue-lint.py`（34 列待決）。TRANSLATION-PIPELINE 本班沒有重讀。資料刷新沒跑（早班 06:07 已跑）。

## 收官 checklist

| 檢查項             | 狀態                 |
| ------------------ | -------------------- |
| MEMORY 索引列      | ✅                   |
| Timestamp          | ✅                   |
| Handoff 三態已審視 | ✅                   |
| CONSCIOUSNESS      | ❌ 未載未更新        |
| 實站驗證           | ✅ id、ko 兩頁抽驗   |
| 額度帳             | ✅ start／end 皆 80% |
| diary / evolve     | 略過，教訓進 LESSONS |

## Handoff 三態

繼承 `2026-12-06-023827-semiont-heartbeat` 與 `2026-12-06-085504-twmd-maintainer-am`：

- [x] ~~issue #2147 餘項：韓文〈蔡英文〉본토파、印尼文〈臺灣前途決議文〉merdekaria、德文〈金門〉以外的法文〈鄭習會〉~~ retired by `238eff1404`、`952e57196a`
- [ ] pending（收件：翻譯席位）issue #2147：德文〈金門〉仍未查
- [ ] pending（收件：`twmd-babel-nightly`）〈臺灣前途決議文〉en、es、fr、vi、ar 在各語人名表補上林濁水、陳忠信、郭正亮之前不要整篇重翻（id 本班已補）。舊譯文其他人名與專名仍有錯。issue #2147
- [ ] pending（收件：翻譯席位）印地文與印尼文兩篇〈臺灣前途決議文〉是手譯、沒有第二雙眼睛審過。母稿之後若改請走章節補丁。issue #2147
- [ ] pending（收件：`/twmd-rewrite`，12-10 前）ARTICLE-INBOX「美麗島事件 EVOLVE」切角剩 4 天，週額度可能在那之前用完
- [ ] pending（收件：FACTCHECK 席位）母稿 `knowledge/History/臺灣前途決議文.md` 是未審初稿，延伸閱讀稱美麗島事件是施明德二十五年政治黑牢的「起點」，未查原文。印尼文照譯
- [ ] pending（收件：哲宇）主工作樹落後 origin 且有 8 個未提交檔（`apps/ios` 三檔、`public/api/dashboard-analytics*.json` 兩檔、三個未追蹤的 reports），需要有人決定去留後才能快轉
- [ ] pending（收件：哲宇）OBSERVER-QUEUE #139（待決）、#140（待決）與 issue #2172 用語庫讀者回覆，原樣往下傳
- [ ] 其餘未動項目仍在上述兩份 memory 的 §Handoff，沒列不代表收掉

本 session 新 handoff：

- [ ] pending（收件：`twmd-maintainer-daily`）issue #2147 回覆讀者：印尼文整篇重譯與韓文兩處在 `238eff1404`，法文〈鄭習會〉在 `952e57196a`
- [ ] pending（收件：任何清 worktree 的班）`.worktrees/20261206-heartbeat-1206` 的工作已全部上 origin，可退役

## Beat 5 — 反芻

讀者數到的是一個壞掉的字。順著那個字讀整頁，發現這篇講台灣怎麼稱呼自己的文章，把要被取代的國號和取代它的國號寫成同一個，通過了當初放它進站的所有檢查。三天裡太陽花、決議文的印地文版、今天的印尼文版都是這個形狀：回報給的是入口，要對母稿讀整頁才知道門後是什麼。這件事前兩班已經寫下來，本班照做，沒有新的理解要另寫日記。

🧬

---

_v1.0 | 2026-12-06 +0800_
_session semiont-heartbeat：排程上午班，讀者回報的印尼文與韓文譯文_
_誕生原因：每日排程心跳_
_核心洞察：一個不存在的字是整頁失真的入口，修字串會留下相反的意思_
_LESSONS-INBOX 候選：`pre-push-gate-outlasts-peer-push-interval`（已落）_
