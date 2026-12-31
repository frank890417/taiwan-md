# 2026-12-28-060626-twmd-data-refresh-am — 早班刷新零過期，文章 1,526；404 率上升來自分母變小，分享圖第九天缺同樣五個套件

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:24（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`dashboard-alerts.json`、Cloudflare 快取

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載，讀到 `wake:END`。selftest 只剩一盞燈：日記層 23 天沒有新篇。昨天超限的三段都回到上限內，是維護班蒸餾的結果。

Q14：昨天維護班合併 47 支投稿 PR，晚上飛輪自審查出推送被擋的主因是一份暫存殘影；凌晨翻譯夜班、贊助同步、routine-sync 接連跑完，交接裡最大的待決是佇列 #179 的 launchd 冒煙測試。

## 十四步結果

06:02:04 到 06:06:06，exit 0，走 `refresh-data.sh --no-sync`：任務檔寫的是先 `git pull`，但 fetch 後本機領先 1、落後 0，沒有東西要拉，而翻譯寫手與語意索引夜班都還在寫同一棵工作樹。它們的檔沒有收進本班 commit。

| 步驟 | 結果                                                                                            |
| ---- | ----------------------------------------------------------------------------------------------- |
| 1    | PASS，`--no-sync`，不落後                                                                       |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 窗口 4,683,413 次請求、404 率 0.71%；AI 爬蟲 309,409 次、17 種 |
| 2.5  | PASS，12-26 的 404 共 3,530，沒有警報                                                           |
| 3    | PASS，`_translations.json` 15,915 筆、0 孤兒                                                    |
| 4    | PASS，孢子 177 支，3 則等待中、0 則逾期                                                         |
| 5    | PASS，dashboard-i18n 重生                                                                       |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 11.7；6.5 子代普查與 6.6 營運狀態也完成         |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺同樣五個套件）；腳本略過它重跑其餘 prebuild            |
| 8    | PASS，llms.txt 對齊 1,526 篇                                                                    |
| 9    | PASS，⭐1312 🍴203 👥89 📄1526                                                                  |
| 10   | PASS，最新建置 227 秒、每頁 23 ms；newsroom 上板 321 篇；預設分享圖不用重畫                     |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-27，過期清單是空的             |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                      |
| 13   | PASS，sporeLinks 無變動                                                                         |
| 14   | PASS，reports/INDEX 917 行                                                                      |

Step 11 零過期，catch≠fix 鐵律不觸發。近 7 天新進庫 70 篇，另有 302 篇是更新。

## 請求數少三成、404 率上升，讀的是窗口邊緣

CF 窗口總請求從昨天的 6,796,530 掉到 4,683,413，404 率從 0.52% 升到 0.71%。逐日看，12-21 之後每天都在 44 萬到 53 萬之間，12-20 那天是 128 萬；昨天的窗口還包著更前面的 12-19，今天它滑出去了。每日 404 數從 12-23 的 5,704 降到 12-26 的 3,269。所以站況沒有變差，是分母變小。12-20 明天也會滑出窗口，404 率可能再升一次，讀的時候先看每日 404 數。12-19 與 12-20 那批請求是誰送的，本班沒查。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。

告警 2 條黃燈、0 紅。`data-hub-stale` 仍是八個。用 curl 讀了出處頁：`spouses-new-residents` 最新是 115 年 11 月檔，數字在附件；`nhi-coverage` 表 8 更新日仍是 115-03-30；`rd-gdp` 仍是 113 年調查；`ghg-emissions` 仍寫更新到 2024 年。文化部統計頁三個指標共用，網頁文字裡找不到年份，等於沒查到；`meat-per-capita` 是 PDF，沒有解析。附件沒有下載，`indicators.json` 沒有改。

## 收官 checklist

| 檢查項                       | 狀態                                                    |
| ---------------------------- | ------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                      |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit）             |
| Handoff 三態已審視           | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生                                     |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` |

diary 跳過：routine 預設不寫，反芻留在下面。evolve 跳過：沒有內容產出。

## Handoff 三態

本班沒有新增。繼承 `2026-12-27-060624-twmd-data-refresh-am.md`，除另註者外本班沒有重驗：

- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第九天，本班重現）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，本班重驗）下載 `spouses-new-residents` 115 年 11 月檔、`nhi-coverage` 表 8 試算表核對
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：`twmd-babel-nightly`，本班重驗）`reports/babel/progress-2026-12.jsonl` 與 `progress-log-2026-12.md` 仍沒有進 git
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-embeddings-nightly`，本班重驗）12-24、12-25 兩夜的 memory 仍缺
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，延續）babel 夜班 12-19、12-25 兩夜沒留紀錄的原因
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，REFLEXES #86，延續）盤點還有沒有別支工具讀 memory 檔名認 routine 卻不認漏掉的前綴
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連九班手動做過可行
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），本班重驗）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，本班重驗）排程器只對部分任務回報 `model`，今天仍是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機今天也過

## Beat 5 — 反芻

比率動了，先問是分子還是分母動。今天那個 0.71% 單獨看像退步，攤開逐日數字，404 其實在變少。滾動窗口每天丟掉一天，丟掉的那天如果特別吵，留下來的每個比率都會跟著變形，而總覽上看不到是哪一天離開了。

🧬

---

_v1.0 | 2026-12-28 +0800_
_session twmd-data-refresh-am — 主工作樹裡的早班十四步刷新＋排程 dump_
_誕生原因：每日排程_
_核心洞察：滾動窗口的比率變化，先看滑出去的是哪一天_
_LESSONS-INBOX 候選：無新增_
