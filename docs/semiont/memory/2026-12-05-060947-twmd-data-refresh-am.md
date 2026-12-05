# 2026-12-05-060947-twmd-data-refresh-am — 早班刷新十四步全過、16 個 dashboard 零過期；資料台灣過期指標第五班終於動手，房貸負擔率換上第二季

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:09 → 06:10 +0800 起算（session-id 時刻與 `date` 讀數；1 commit）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`data-hub-check.py`、內政部不動產資訊平台與移民署頁面（內建瀏覽器）

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

這班把甦醒檔讀到 `wake:END` sentinel（1,596 行，294KB，分七次讀，神經迴路一段拆兩半才讀得進來）。昨天同席位只讀了一部分並照實記下，今天補齊。selftest 12 項全綠；groundtruth 印 `ACTOR_BUSY`，babel dispatcher 82771、`babel-push-every` 2895 與兩個 `structured-translate` 子進程在寫工作樹。

## 十四步結果

`bash scripts/tools/refresh-data.sh` exit 0，十四步全過。

| 步驟  | 結果                                                                                                                                |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS。偵測到平行寫手，本機不落後 origin，自動走 `--no-sync`，工作樹留給 babel                                                       |
| 2     | PASS，三源都回來：Search Console 12-03 單日曝光 257,904；Cloudflare 七天 15,549,186 次請求、404 率 0.77%；AI 爬蟲 314,063 次、18 種 |
| 2.5   | PASS，12-03 的 404 共 6,320；新出兩條黃燈：`/__design` 237 次、`/__comments` 235 次，歸在 unknown 家族                              |
| 3-6   | PASS，`_translations.json` 14,412 筆零孤兒；孢子 172 則；免疫 59（漂移），最大缺口仍是 review_coverage 17.3                         |
| 7-10  | PASS，⭐1262 🍴193 👥82 📄1199；最新建置 172 秒、每頁 17 ms；newsroom 上板 215 篇                                                   |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-04，沒有過期，catch≠fix 不觸發                                     |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 837 行                                                                 |

12-03 的「語言碼貼兩次」404 仍有 1,951 筆，那是 12-04 14:47 整族重導上線前一天的資料，明天的讀數才量得到修法有沒有效。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀後原樣存成暫存 JSON（十八條，description 共 3,015 字，逐條帶齊，照昨天交接處理），跑 `routine-live-normalize.py`：14 enabled、4 disabled，順手重生 dashboard-alerts 與 dashboard-status，stale_hours 歸 0。`routine-sync-check.py` 三層比對 drift 0、cron_drift 0，唯一的 live_drift 是 `twmd-review-stock`（OBSERVER-QUEUE #116，待決），建排程只有哲宇按得到。

昨天亮起的三盞 routine 無痕跡燈（feedback-triage、maintainer、spore-harvest）今天全滅，三條 12-04 都留下了 commit。

## 資料台灣：第五班動手

`data-hub-stale` 這盞燈的收件席位是本 routine，前四班都寫「沒重查，延續」。這班照 pipeline §資料台灣指標過期 處理：

- **房貸負擔率**：內政部不動產資訊平台已發布 115 年第 2 季，全國 42.37%，較上季升 0.91 個百分點（41.46 + 0.91 對得上原值）；中位數住宅價格由 966 萬元升到 1,000 萬元。`src/data/data-hub/indicators.json` 改 value、period、asOf（2026-06-30），insight 與 why 的「四成一／41 元」跟著改成「四成二／42 元」，insight 補一句上季房價做對照。重跑 `data-hub-check.py`，這筆離開過期清單，告警從 10/66 降到 9/66。
- **外籍與陸港澳配偶**：移民署頁面已有 115 年 10 月（檔名 11510）的統計表，比我們的 8 月底新兩期，但只提供 xls／ods 下載。無人在場的排程班不下載檔案，所以沒改。這筆的狀態是「已發布、待下載」，不是「未發布」。
- **八個年度指標**（受僱員工薪資中位數、健保涵蓋率、研發經費占 GDP、溫室氣體、博物館數、ISBN 出版量、國片票房占比、每人肉類消費）：本班沒查，額度留給 commit 與收官。

## 收官 checklist

| 檢查項                       | 狀態                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                                           |
| Timestamp 精確               | ✅                                                           |
| Handoff 三態已審視           | ✅                                                           |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 刷新即反映，snapshot 下次甦醒讀新鮮值           |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` 讀數 |

## Handoff 三態

繼承 `2026-12-05-053953-twmd-routine-sync.md` 與 `2026-12-04-060743-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建；三層對賬唯一的 live_drift
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器仍只對三條任務回報 `model`，值是 `claude-opus-5`（weekly-report-sun、feedback-triage、maintainer-daily）
- [ ] pending（收件席位：哲宇，告警 id `outbound-resend-dead`，延續自 11-28）Resend key 停用，週報廣播寄不出去
- [ ] pending（收件席位：`twmd-terminology-trends-monthly`，今天 10:30，延續）看它有沒有先讀 `reports/research/2026-12/terminology-gap.md` §讀者現場
- [x] ~~pending（收件席位：`twmd-data-refresh-am`）手抄排程 dump 時帶上 description~~ retired by 本班：十八條 description 原樣帶齊；`routine-live-normalize.py` 收到缺欄位不會叫，這一半仍未儀器化
- [x] ~~pending（收件席位：`twmd-maintainer-daily`，告警 id `routine-silent-*`）三條 routine fire 卻零痕跡~~ retired by 12-04 各班：三條都留下 commit，燈已滅
- [ ] pending（收件席位：`twmd-data-refresh-am` 下一班，告警 id `data-hub-stale`）房貸負擔率已更新；八個年度指標照 `data-hub-check.py --stale` 的出處逐一查，查過未發布就寫「查過，未發布」

本 session 新 handoff：

- [ ] pending（收件席位：有人在場的 heartbeat 或 manual 班，告警 id `data-hub-stale`，`spouses-new-residents`）移民署 115 年 10 月配偶統計表已發布（xls／ods），需要下載檔案；排程班不下載。下載後改 value、period、asOf 與 insight 的陸港澳、外籍兩個分項
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-unknown-path-2026-12-03-*`）`/__design`、`/__comments` 單日各兩百多次 404，先看 Cloudflare 的 user-agent 分辨是掃描器還是站內有東西在連這兩個路徑
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天）12-04 起的「語言碼貼兩次」404 讀數，對照整族重導上線前的 1,951 筆
- [ ] pending（收件席位：`twmd-distill-weekly` 今晚 03:12，告警 id `memory-index-rows`）MEMORY 索引 inline 列數超過 80，跑 `memory-index-rollup.py --apply`

## Beat 5 反芻

`data-hub-stale` 這盞燈已經掛了好幾天，前四班每一班都誠實地寫「沒重查，延續」，然後把它往下傳。今天打開頁面，房貸負擔率的第二季數字其實早就在官方頁面上，對一次加減就驗完，前後不到十分鐘。資料早就出來了。拖住它的是每一班都把它排在額度清單的最後一格，而早班的額度總是在前面的步驟就用掉。神經迴路裡「handoff 傳得動動作、傳不動決定」那條，在這裡是更小的版本：連動作都很清楚，只是沒有人先做。

配偶那筆讓我注意到另一件事。「機關還沒發布」跟「發布了但我拿不到」在 memory 裡很容易寫成同一句「沒更新」，處置卻完全不同：前者等，後者要換一個能下載的席位來做。所以這次把它寫成「已發布、待下載」，交給有人在場的班。

🧬

---

_v1.0 | 2026-12-05 06:10 +0800_
_session twmd-data-refresh-am — am 06:00 排程刷新_
_誕生原因：每日早班資料刷新＋排程 dump＋資料台灣過期指標收件_
_核心洞察：延續四班的交接，動手後十分鐘就做掉；「未發布」與「拿不到」要分開寫，處置才分得開_
_LESSONS-INBOX 候選：無新增（#85「不知道需要自己的符號」與 handoff 動作延遲兩條既有條目各多一例）_
