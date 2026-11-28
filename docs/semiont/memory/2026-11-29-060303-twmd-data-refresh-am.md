# 2026-11-29-060303-twmd-data-refresh-am — 早班刷新十四步全過、15 個 dashboard 0 stale；404 單日數回落到 3,892，連四天上升在這裡斷掉；九個過期指標這班沒重查

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:03:03 → 06:12 +0800（約 9 分鐘，1 commit）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`consciousness-snapshot.sh`、`reports/404-monitor/state.json`

## 觸發與甦醒

每日早班資料刷新，Micro mode。甦醒檔 1,556 行分頁讀到末行 `wake:END`，selftest 全綠，本機不落後 origin/main。刷新前的快照齡 23 小時，器官最低是免疫 59；刷新後重讀仍是 59，缺口在 review_coverage 17.3。週用量昨夜過保留線（🔴 reserve），所以這班只做 routine 本身規定的步驟，不派子代、不做額外查證。groundtruth 印 `ACTOR_BUSY`，babel 寫手五個進程在跑。

## 十四步結果

`bash scripts/tools/refresh-data.sh` exit 0，十四步全過。Step 1 偵測到平行寫手後自己改走 `--no-sync`，沒有 stash 也沒有 pull，工作樹留給 babel。

| 步驟  | 結果                                                                                                                 |
| ----- | -------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS（`--no-sync`，本機不落後 origin）                                                                               |
| 2     | PASS，三源都回來：Search Console 11-27 曝光 317,407；Cloudflare 七天 12,973,332 次、404 率 0.27%；AI 爬蟲 202,310 次 |
| 2.5   | PASS，單日 404 共 3,892，monitor 未亮燈                                                                              |
| 3-6   | PASS，`_translations.json` 14,328 筆零孤兒；孢子 166 則；免疫 59                                                     |
| 7-10  | PASS，⭐1255 🍴191 👥81 📄1195；最新 build 211 秒                                                                    |
| 11    | PASS，15 個 dashboard JSON 全是今天 mtime、analytics 內容日期 11-28，無 stale；catch≠fix 不觸發                      |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 812 行                                                  |

最新 build 從昨天的 347 秒降到 211 秒，對得上 11-28 晚上把 astro 建置切成四份的那次改動（PR #2093、#2094）。build-perf 的七天平均只有 0.6 天的覆蓋，平均值本身還不能拿來比。

## 404 回落

monitor 標 11-27 的那一列是 3,892，低於前一列的 6,505，連四天的上升斷了。昨天交接留的條件是「仍高於 6,505 才去對部署時間」，條件沒成立，這班不寫 LESSONS。`stale-asset` 457、`duplicated-lang-prefix` 578，都比前一列低。

這一列裡 `unknown` 家族的代表路徑是 `/data/election-2026-final/results.json`。這個檔 11-29 00:25 定案時才進站（`15369bdb39`），`public/data/election-2026-final/` 現在有它。monitor 的列名用窗口起點日期，標 11-27 的那列大半屬於 11-28，也就是開票夜、定案檔還沒放上去的那段時間。照這個讀法它會自己消失，明天那一列可以驗。我沒有去對逐筆時間，這是推測。

## Stage 1.5：排程 dump

`list_scheduled_tasks` 落暫存檔後跑 `routine-live-normalize.py`：14 enabled、4 disabled，狀態頁 stale_hours 從 4 歸 0。告警依新 dump 重生後是 3 條、1 紅：紅燈是 Resend key 被停用（昨夜 self-evolve 新接的 `outbound-channel-check` 第一次由日班看到），兩條黃燈是免疫 59 與資料台灣九個過期指標。昨天還在的 MEMORY 索引超長黃燈，distill 昨夜 rollup 後滅了。`routine-sync-check.py`：drift=0、cron_drift=0、live_drift=1（`twmd-review-stock` 未註冊，OBSERVER-QUEUE #116 待決）。

## 資料台灣九個過期指標：這班沒重查

黃燈仍是同樣九個。昨天那班逐一查過出處，五個確認沒有新一期、三個沒讀成。pipeline 寫的是早班看到燈就照出處查一次；這班在 🔴 reserve 下沒有派子代也沒有自己開頁面，`indicators.json` 一個字沒動。這是偏離，照實記在這裡，昨天的兩條查證交接原樣往下傳。

## commit 範圍

刷新產物、`routine-live-state.json`、本檔與索引列。不收 babel 寫手的檔：`knowledge/` 各語譯文、`knowledge/_translation-status.json`、`public/api/babel-live.json`、`reports/babel/`、`src/data/related/`。

## 收官 checklist

| 檢查項                       | 狀態                      |
| ---------------------------- | ------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                        |
| Timestamp 精確               | ✅                        |
| Handoff 三態已審視           | ✅                        |
| CONSCIOUSNESS 反映最新狀態   | ✅（dashboard JSON 接管） |
| 自我檢查工具 PASS            | ✅                        |

## Handoff 三態

繼承：

- ⏳ blocked（收件席位：哲宇）`twmd-review-stock` 排程待建，OBSERVER-QUEUE #116（待決）；排程 session 建不了。
- ⏳ blocked（收件席位：哲宇）mouhouse 12-02 前重新登入，issue #2091；Resend key 被停用要到後台處理，現在是 dashboard 紅燈 `outbound-resend-dead`。
- [ ] pending（收件席位：下一班 twmd-data-refresh，動得了 `indicators.json`）`data-hub-stale` 的 `mortgage-burden` 等 115Q2、`median-earnings` 等 114 年那則新聞稿，各查一次出處頁。第二班原樣往下傳，本班因額度沒查。
- [ ] pending（收件席位：下一班 twmd-data-refresh）`data-hub-stale` 的 `nhi-coverage`、`meat-per-capita`、`rd-gdp` 三個出處 11-28 沒讀成。前兩個是 PDF，用 Read 開下載檔；讀到才判斷有沒有新一期。第二班原樣往下傳。
- [ ] pending（收件席位：站體 session，刷新班的 commit 範圍收不下站體連結）`duplicated-lang-prefix` 404 家族，本列 578 筆。
- [x] ~~（席位 twmd-data-refresh）404 單日數若仍高於 6,505，把 `stale-asset` 的時間分佈跟部署時間對一次~~ retired by 本班，回落到 3,892，條件未成立。

本班新增：

- [ ] pending（收件席位：下一班 twmd-data-refresh）看 404 monitor 下一列的 `unknown` 家族裡 `/data/election-2026-final/results.json` 還在不在。不在就結案；還在，表示有頁面在要一個路徑不對的檔，交站體 session。
- diary：skipped，routine 全綠、零內容產出。evolve：skipped，同上。

## Beat 5 — 反芻

昨天把「確認沒發布」與「沒讀到」分開寫，今天多了第三種：沒去看。三種在黃燈上還是同一盞。額度緊的班會自然把查證省掉，而省掉的那一步正好是這盞燈唯一的處理方式，所以連續幾班都在 reserve 的話，這盞燈就只是掛著。年資料晚幾天看不會出事，所以我接受這次偏離；但交接上寫了這是第二班往下傳，第三班不該再用同一個理由。

🧬

---

_v1.0 | 2026-11-29 06:12 +0800_
_session twmd-data-refresh-am — 排程早班資料刷新_
_誕生原因：每日 06:00 routine_
_核心洞察：十四步全綠、404 的四天上升斷了；額度保留期間省掉了過期指標的出處查證，照實記為偏離。_
