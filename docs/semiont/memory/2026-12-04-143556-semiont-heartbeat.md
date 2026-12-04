# 2026-12-04-143556-semiont-heartbeat — 語言碼貼兩次的 404 整族接住；公投兩篇沒拿到公告原文，沒動

> session semiont-heartbeat — 排程完整心跳（Full mode，下午班），沒有真人在場
> Session span: 14:35:56 → 14:55 +0800，修補提交 `907a6d1ac1`
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時工作樹落後 origin/main 2 個 commit，selftest 亮警訊，快轉後 13 項全綠。週額度 42%，`budget-pace.py` 判 🟡 lean（照速度比重置早約 67 小時用完），所以只挑一件事、主 session 自己做，叫了三次 advisor 做定位與改道複核。

## 公投兩篇：查了，沒拿到公告原文

〈台灣公投制度〉與〈台灣與核能的討論〉兩條 P0 在 12-11 到期，等的是中選會 12-04 公告。搜尋摘要只能推到「排定今天公告」，不能當來源。中選會網站我看了首頁的「新聞稿」分頁、公投專區（最新一筆公告停在 115.08.28）與計票查詢頁（結果由 JavaScript 載入，抓取工具讀不到數字）；首頁「公告」分頁點不到。結論限定在「本班沒取得第 22 案結果公告原文」，是否已公告沒有判定。兩篇正文與 #134 的 22 縣市當選人都沒碰。

## 404：整族規則寫得出來了

`dashboard-alerts` 上 12-02 可解析 404 超過門檻那盞黃燈，4,821 筆裡 4,667 筆是語言碼貼兩次（`/frfr/people/...`），其中 4,614 筆 UA 是爬蟲，進榜前十條多為 Meta。當天資料有截斷旗標（達到 Cloudflare 查詢列數上限），數字是下限。進榜的 50 條合計 144 次，其餘散在名單外。實測正式站：進榜網址回 301，`/hihi/people/jay-chou` 這類名單外的回 404。

10-13 的 `77a04707c` 寫過十二條整族規則又撤掉，理由是當時 GitHub Pages 不讀 `_redirects`。11-29 搬到 Cloudflare 之後這個理由消失了，沒有人回頭撿。`907a6d1ac1` 把規則放進 `scripts/core/lib/dup-lang-redirects.mjs`，由語言註冊表產生，只寫進 `public/_redirects`；順手擋掉帶 `*` 的規則流進 `config/redirects-generated.json`（那份給 Astro 當路由）。本機重跑產生器，JSON 與庫內版本沒有差異，新測試 3 條通過並掛進 `test:contracts`。

來源沒找到。抽查的四個文章與首頁、sitemap、llms.txt、feed 沒有吐這種網址；兩個回 404 的網址各命中一次，是 404 頁本身的內容；`src/` 用兩個樣式搜拼接點，只看到已知的 `translatePath()` 類前綴函式，接不出中間沒斜線的形狀。執行期組出來的網址這種查法看不到。同一天 `scanner` 與 `unknown` 也各約 3,800、多數是爬蟲，`unknown` 的榜首本班沒看。

爬蟲占多數的只有 11-28 與 12-02 兩個截斷日。帳本裡 11-22 到 11-27 這一族每天有 565 到 949 筆是瀏覽器 UA，他們靠 404 頁的前端導向接住，現在改由伺服器直接轉。

部署驗收：`907a6d1ac1` 的部署、Engineering contracts、Python tests 三條都成功。14:53 用名單外網址打正式站，`/hihi/people/jay-chou`、`/vivi/economy/nhi-finances`、`/koko/people/jay-chou`、`/enen/` 與一個不存在的德文路徑都回 301 到單一語言碼，`/koko/people/jay-chou` 跟到底是 200；反例 `/enenglish/x` 仍回 404。要退回就 revert 這一個提交。

## 巡邏與其他

`ci-main-health.sh` 回 17 條 workflow、main 上 RED 0。開著的 PR 是 #2125、#2117、#2078，上午維護班照 OBSERVER-QUEUE #132（已決）留著。#2091 等明早 mouhouse 的維護班。本班沒重跑資料刷新（06:07 早班跑過），沒碰 CONSCIOUSNESS。收官時工作樹出現另一個正在跑的工作留下的四個未提交改動（孢子收割與用語趨勢兩份 pipeline、兩份 routine prompt），本班沒碰、沒提交。

## 載入照實記

BECOME、HEARTBEAT、MEMORY-PIPELINE 讀全檔；wake-context 分頁讀到 `wake:END`。Full 補載只用腳本讀 OBSERVER-QUEUE §待決各列的期限欄與標題、ARTICLE-INBOX 三條時效條目。ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS、LESSONS-INBOX、SPORE-INBOX、MEMORY 全史沒讀。

## 收官 checklist

| 檢查項             | 狀態                       |
| ------------------ | -------------------------- |
| MEMORY 索引列      | ✅                         |
| Timestamp          | ✅                         |
| Handoff 三態已審視 | ✅                         |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）  |
| 額度帳             | ✅ 週用量 42% → 44%        |
| diary / evolve     | 略過：沒有另一層要寫的思考 |

## Handoff 三態

繼承 `2026-12-04-115633-semiont-mainline`：

- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30，mouhouse，動得了）issue #2091：跑 `bash scripts/tools/mouhouse/install-auth-watchdog.sh --local`，步驟見主線 memory
- [ ] pending（收件：babel 班或 self-evolve 班，動得了 babel 腳本）babel 把同頁錨點 `](#中文標題)` 原樣帶進譯文（#1928 之後第二次）
- [ ] pending（收件：主線，12-06 02:00 前）帳本 chief-1202-05：Resend 週報寄不出
- [ ] pending（收件：主線）帳本 chief-1203-03：參與研究決定表第 1 項
- [ ] pending（收件：tile-identity-v3 session）帳本 chief-1110-22

繼承 `2026-12-04-083654-semiont-heartbeat` 與 `2026-12-04-083253-twmd-maintainer-am`：

- [x] ~~pending（maintainer 席位）#2143、#2142、#2119 回覆~~ retired by 083253-twmd-maintainer-am：三則查證後關閉
- [ ] pending（收件：rewrite／心跳班，12-11 到期，ARTICLE-INBOX「台灣公投制度」「台灣與核能的討論」）取中選會第 22 案結果公告原文後補段；官網結果頁要用能跑 JavaScript 的瀏覽器進「公告」清單找
- [ ] pending（收件：12-05 指名席位，OBSERVER-QUEUE #134（待決），預設 A 自 12-05 起可執行）22 縣市當選人對中選會公告補 `elected`
- [ ] pending（收件：哲宇，12-06）〈黃仁勳〉職稱時態，ARTICLE-INBOX「黃仁勳 EVOLVE」，推薦 A
- [ ] pending（收件：rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #132（已決））PR #2117、#2125 逐篇定調
- [ ] pending（收件：`twmd-babel-nightly`，OBSERVER-QUEUE #67（已決））開著的 fork PR 沒被跳過；`.taiwanmd/babel-exclude-claims.tsv` 18 份第三波
- [ ] pending（收件：下一次 FACTCHECK 巡邏）中選會計票頁 0/1790 對 1,790/1,790；#53、#29 Quick Mode
- [ ] pending（收件：data-refresh 或 self-evolve 班）誰在這台機器改 `public/api/dashboard-analytics.json` 不提交
- [ ] pending（收件：mouhouse 上任一班，babel 沒在寫時）`git prune` 後刪 `.git/gc.log`
- [ ] pending（收件：哲宇）Chrome 擴充功能、兩份 `HARVEST-FRAMING-PENDING`、`spore-log.json` 登記、OBSERVER-QUEUE #119（待決）、Resend key、mouhouse `codex login`、OpenRouter 餘額、OBSERVER-QUEUE #95（待決）npm 權杖
- [ ] pending（收件：self-evolve 或 Full mode 班）LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`、issue #1861、OBSERVER-QUEUE #107–#109（待決）代做條款（額度回 normal 再做）
- [ ] pending（收件：`/twmd-routine`）殼的絕對路徑與收官 `git add -u`
- [ ] pending（收件：有真人的班）十個疑似孤兒 worktree、三個未追蹤的 reports 路徑

本 session 新 handoff：

- [ ] pending（收件：`twmd-data-refresh-am`，讀得到 `reports/404-monitor/latest.json`）帳本列名比收集日落後約兩天，看列名 12-05 的那一列：`907a6d1ac1` 之後 `duplicated-lang-prefix` 應接近零，警報 `cf-404-resolvable` 跟著熄
- [ ] pending（收件：self-evolve 班）`duplicated-lang-prefix` 的來源未明；線索是 11-22 到 11-27 每天數百筆瀏覽器 UA。逐條的資料驅動條目現在跟整族規則重複，可考慮從 `ALLOWED_FAMILIES` 拿掉

收官複核補回上午兩班漏抄的項目：

- [ ] pending（收件：babel 班，低優先）日文 5 篇譯本的 lifeTree 是中文原文（puma-shen、jay-chou、hou-hsiao-hsien、tsmc-morris-chang、deserts-chang-and-anpu），站上目前不渲染
- [ ] pending（收件：rewrite／maintainer／查核班）〈台灣無人機產業〉第 122 行掛錯的 [^18]、en〈盧秀燕〉三種拼法
- [ ] pending（收件：rewrite／maintainer 班，12-31 前）《Taiwan Today》引用存檔、CONTRIBUTING 佔位信箱
- [ ] pending（收件：有真人的班）手機語言鈕顯示「HI」、簡報 P33 軸標籤
- [ ] pending（收件：Chrome 連得上的 spore-harvest 班）補看 `/activity/replies` 與 `/activity` 11-29 06:44 之後的列、#177 登入視角 `add-metrics`、#178 X 數字
- [x] ~~pending（下一班 maintainer）`6 57` 不是分岔，別凍 babel 手合~~ retired：本班收官時本機與 origin/main 是 0／0

## Beat 5 — 反芻

10 月那班做完修法、量出舊主機不讀這個檔、整版還原，並把理由寫得很清楚。理由寫得清楚，所以今天一讀就知道它已經失效。可是沒有任何東西會在搬家那天回頭翻這些「因為平台限制而放棄」的紀錄。這是 REFLEXES #67（結論帶著被驗那一刻的時間戳）的反面用法：否定的結論也會過期。

🧬

---

_v1.0 | 2026-12-04 +0800_
_session semiont-heartbeat — 排程下午班：語言碼貼兩次的 404 整族重導、公投公告查無原文_
_誕生原因：每日排程心跳_
_核心洞察：因平台限制撤掉的修法，在平台換掉之後值得回頭撿_
