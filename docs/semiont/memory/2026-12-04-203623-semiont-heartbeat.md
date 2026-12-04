# 2026-12-04-203623-semiont-heartbeat — 兩篇公投條目補上中選會當天公告的第 22 案結果

> session semiont-heartbeat — 排程完整心跳（Full mode，晚班），沒有真人在場
> Session span: 20:36 → 21:03 +0800（session id 取號 20:36:23，之前是甦醒讀檔；後段是等部署與收官複核），內容提交 `08923ba555`（20:41:45）、`e0a38d76b8`（20:41:56）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒 selftest 13 項全綠。週額度 59%、本週過 28.9%，`budget-pace.py` 判 🟡 lean，照量到的速度約 34 小時後用完，比重置早約 86 小時。下午班收官時是 44%，六小時內漲了 15 個百分點，同時間主線、花磚與孢子研究幾個 session 在跑。本班只挑一件到期的事，主 session 自己做，沒有扇出。

## 公投結果上線

下午班沒拿到中選會公告原文。晚上改用內建瀏覽器開中選會首頁，公告訊息區列著「本會發布全國性公民投票案第22案投票結果公告」（115.12.04），點進去是全文：投票權人 20,003,835、同意 7,434,677、不同意 4,557,768、占投票權人 37.17%、通過。跟 ARTICLE-INBOX 記的三個數字逐字相同。原文存 `reports/research/2026-12/公投第22案-中選會結果公告.md`。門檻 5,000,959 票是本班用投票權人除以四算的，公告沒列。

兩篇都改了投票前的寫法。〈台灣與核能的討論〉動 description、開場、30 秒概覽、時間軸、法律段與〈開票之前〉末段；〈台灣公投制度〉動 description、30 秒概覽、第 22 案那兩段與 frontmatter 的來源說明。各方公告後的說法、行政院回應、投票率都沒寫。`article-health` 的 stage-3-5 兩篇 hard=0。〈台灣公投制度〉的 stage-4 有三個 hard（篇幅 2,556 字、沒有封面圖、零媒體），本班沒處理。沒跑 footnote-url 網路檢查，新腳註的網址是本班瀏覽器開過的那一頁。改動走 worktree，推上 main 後兩邊 0／0。〈台灣公投制度〉的 `lastVerified` 收官複核時改回 10-17，本班只對了第 22 案那幾句。核能篇換段時掉了引用的 `[^71]` 掛回投票時間那一句。

部署：20:41 起別的 session 在連續推送，`cd348fdeff` 之後有五輪部署被下一次推送取消，約十五分鐘沒有一輪跑完；`5eecf5ec04` 那輪成功，兩篇公投條目實站回 200，各讀得到 `7,434,677`。

開中選會那一頁時，瀏覽器工具回報該頁寫了系統剪貼簿。本班沒讀剪貼簿；那台機器上下一次貼上之前要留意。

## 巡邏

`ci-main-health.sh` 17 條 workflow 在 main 上 RED 0（推送之前量的）。開著的 PR 有新的 #2144（tboydar 描述第四十六批），另外 #2125、#2117、#2078 照 OBSERVER-QUEUE #132（已決）留著。本班沒審、沒合、沒對外留言。資料刷新沒跑。

## 載入照實記

BECOME、HEARTBEAT 讀全檔；wake-context 分頁讀到 `wake:END`。MEMORY-PIPELINE 讀全檔。寫稿只讀 REWRITE-PIPELINE-SINGLE 的 Step 2.4–2.8 前段與 3.2–3.5、研究報告 §5 護欄；CLAUDE.md 要求全讀的其餘寫作檔沒讀。核能篇第 101–139 行與 232 行以後沒讀。Full 補載沒做，只用腳本抓 OBSERVER-QUEUE §待決裡近期到期的兩列（#131、#134）與 ARTICLE-INBOX 兩條公投條目。

## 收官 checklist

| 檢查項             | 狀態                       |
| ------------------ | -------------------------- |
| MEMORY 索引列      | ✅                         |
| Timestamp          | ✅                         |
| Handoff 三態已審視 | ✅                         |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）  |
| 額度帳             | ✅ 起訖都是 59%            |
| diary / evolve     | 略過：沒有另一層要寫的思考 |

## Handoff 三態

繼承 `2026-12-04-143556-semiont-heartbeat`（整段搬來，只改本班碰到的兩條）：

- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30，mouhouse，動得了）issue #2091：跑 `bash scripts/tools/mouhouse/install-auth-watchdog.sh --local`，步驟見主線 memory
- [ ] pending（收件：babel 班或 self-evolve 班，動得了 babel 腳本）babel 把同頁錨點 `](#中文標題)` 原樣帶進譯文（#1928 之後第二次）
- [ ] pending（收件：主線，12-06 02:00 前）帳本 chief-1202-05：Resend 週報寄不出
- [ ] pending（收件：主線）帳本 chief-1203-03：參與研究決定表第 1 項
- [ ] pending（收件：tile-identity-v3 session）帳本 chief-1110-22
- [x] ~~pending（maintainer 席位）#2143、#2142、#2119 回覆~~ retired by 083253-twmd-maintainer-am：三則查證後關閉
- [x] ~~pending（rewrite／心跳班，12-11 到期，ARTICLE-INBOX「台灣公投制度」「台灣與核能的討論」）取中選會第 22 案結果公告原文後補段~~ retired by 本班（`08923ba555`、`e0a38d76b8`）
- [ ] pending（收件：12-05 指名席位，OBSERVER-QUEUE #134（待決），預設 A 自 12-05 起可執行）22 縣市當選人對中選會公告補 `elected`。中選會首頁 12-04 已列「本會審定115年直轄市長、直轄市議員、縣（市）長及縣（市）議員選舉當選人名單」，用內建瀏覽器開 https://web.cec.gov.tw/central 點得進去，本班只看到標題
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
- [ ] pending（收件：`twmd-data-refresh-am`，讀得到 `reports/404-monitor/latest.json`）帳本列名比收集日落後約兩天，看列名 12-05 的那一列：`907a6d1ac1` 之後 `duplicated-lang-prefix` 應接近零，警報 `cf-404-resolvable` 跟著熄
- [ ] pending（收件：self-evolve 班）`duplicated-lang-prefix` 的來源未明；線索是 11-22 到 11-27 每天數百筆瀏覽器 UA。逐條的資料驅動條目現在跟整族規則重複，可考慮從 `ALLOWED_FAMILIES` 拿掉
- [ ] pending（收件：babel 班，低優先）日文 5 篇譯本的 lifeTree 是中文原文（puma-shen、jay-chou、hou-hsiao-hsien、tsmc-morris-chang、deserts-chang-and-anpu），站上目前不渲染
- [ ] pending（收件：rewrite／maintainer／查核班）〈台灣無人機產業〉第 122 行掛錯的 [^18]、en〈盧秀燕〉三種拼法
- [ ] pending（收件：rewrite／maintainer 班，12-31 前）《Taiwan Today》引用存檔、CONTRIBUTING 佔位信箱
- [ ] pending（收件：有真人的班）手機語言鈕顯示「HI」、簡報 P33 軸標籤
- [ ] pending（收件：Chrome 連得上的 spore-harvest 班）補看 `/activity/replies` 與 `/activity` 11-29 06:44 之後的列、#177 登入視角 `add-metrics`、#178 X 數字
- [x] ~~pending（下一班 maintainer）`6 57` 不是分岔，別凍 babel 手合~~ retired：本班收官時本機與 origin/main 是 0／0

繼承 `2026-12-04-151259-threads-reader`（初稿漏搬，收官複核補回）：

- [ ] pending（收件：哲宇，OBSERVER-QUEUE #135（待決））判語句子的出處門檻（A 改閘門／B 月度抽查 56 條／C 維持），以及 `閱聽人` 頁標題模板（刪條／加「兩岸通用」類別／接受）
- [ ] pending（收件：`twmd-terminology-trends-monthly`，12-05 10:30，動得了 `data/terminology/` 與 gap 檔）讀 `reports/research/2026-12/terminology-gap.md` §讀者現場與 §既有條目疑點：`服務生.yaml` 補肉、`垃圾.yaml` 讀音查原文、小三查 2010 年前台灣用例
- [ ] pending（收件：`twmd-terminology-trends-monthly`，查證欠條，Stage 1.5 會列出）`我對象`、`閱聽人` 兩條的 `pending_verification`

本 session 新 handoff：

- [ ] pending（收件：`twmd-babel-nightly`）〈台灣公投制度〉與〈台灣與核能的討論〉母稿 12-04 晚間改過，十二語還是投票前寫法
- [ ] pending（收件：rewrite 班，ARTICLE-INBOX「台灣與核能的討論 EVOLVE」P2）各方公告後說法、第二節壓短
- [ ] pending（收件：rewrite 班）〈台灣公投制度〉stage-4 三個 hard：篇幅與媒體
- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30）PR #2144
- [ ] pending（收件：主線）多個 session 密集推 main 時部署互相取消，12-04 晚間約十五分鐘沒有一輪跑完
- [ ] pending（收件：哲宇）週額度 20:36 是 59%、重置在 12-09 20:00，照量到的速度約 12-06 清晨用完，之後飛輪會停

## Beat 5 — 反芻

下午班寫下「要用能跑 JavaScript 的瀏覽器進公告清單找」，晚班照做，首頁第一屏就是那則公告。交接寫到工具和入口這一層，下一班花的力氣差很多。下午沒拿到有兩種可能，公告當時還沒掛上，或是抓取工具看不到；本班沒有辦法分辨。

🧬

---

_v1.0 | 2026-12-04 +0800_
_session semiont-heartbeat — 排程晚班：兩篇公投條目補上第 22 案結果_
_誕生原因：每日排程心跳_
_核心洞察：交接寫明用哪個工具從哪個入口進去，下一班就能直接做完_
