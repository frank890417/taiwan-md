# 2026-12-27-060624-twmd-data-refresh-am — 早班刷新零過期，營運狀態板認得漏了前綴的班；文章分享圖第八天缺同樣五個套件

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:21（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`dashboard-alerts.json`、`dashboard-status.json`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載，讀到 `wake:END`。selftest 兩盞燈：日記層 22 天沒有新篇；甦醒檔三段超過大小上限（reflexes-top5 多 1,162 bytes、neural 多 2,486、groundtruth 多 11,552）。前兩段是凌晨蒸餾加進去的內容，第三段是 48 小時的 commit 清單。

Q14：昨天維護班收下 26 支投稿 PR，用語庫補了大批長說明；凌晨翻譯夜班、探測器、週體檢、蒸餾、自我進化五班接連跑完；05:39 的 routine-sync 把主工作樹對齊 origin。

## 十四步結果

06:02:05 到 06:06:12，exit 0，走 `refresh-data.sh --no-sync`：fetch 後本機領先 2、落後 0，而翻譯寫手與語意索引夜班都還在跑。它們的檔沒有收進本班 commit。

| 步驟 | 結果                                                                                            |
| ---- | ----------------------------------------------------------------------------------------------- |
| 1    | PASS，`--no-sync`，不落後                                                                       |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 6,796,530 次請求、404 率 0.52%；AI 爬蟲 323,939 次、16 種 |
| 2.5  | PASS，12-25 的 404 共 3,363，沒有警報                                                           |
| 3    | PASS，`_translations.json` 15,823 筆、0 孤兒                                                    |
| 4    | PASS，孢子 177 支，3 則等待中、0 則逾期                                                         |
| 5    | PASS，dashboard-i18n 重生                                                                       |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 11.7；6.5 子代普查與 6.6 營運狀態也完成         |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺同樣五個套件）；腳本略過它重跑其餘 prebuild            |
| 8    | PASS，llms.txt 對齊 1,524 篇                                                                    |
| 9    | PASS，⭐1311 🍴203 👥89 📄1524                                                                  |
| 10   | PASS，最新建置 206 秒、每頁 21 ms；newsroom 上板 321 篇；預設分享圖不用重畫                     |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-26，過期清單是空的             |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                      |
| 13   | PASS，sporeLinks 無變動                                                                         |
| 14   | PASS，reports/INDEX 914 行                                                                      |
| 週日 | PASS，法規索引刷新，資料庫版本 12-18                                                            |

Step 11 零過期，catch≠fix 鐵律不觸發。文章總數跟昨天一樣是 1,524，近 7 天新進庫 71 篇、另有 306 篇是更新。

## 營運狀態板漏看的班

狀態板把 `twmd-news-lens-weekly` 標成 degraded，但它今天 01:06 準時跑完，只是 memory 檔名寫成 `news-lens-weekly`，少了 `twmd-`。凌晨週體檢在缺席判定修過同一種漂移（`7f6f434a0f`），狀態板是另一支讀同一批檔名的工具，沒有一起改。本班在 `generate-dashboard-status.mjs` 補上前綴再比對排程表。前後對照只有四條 routine 變動，每一格都對得到實際檔案：探測器回到正常，12-14 的回報分流與 12-18 的翻譯夜班從「錯過」改成「有跑」，創辦人視角多了 07-12 那筆。

這也更正了前幾班的交接：翻譯夜班 12-18 有留紀錄，檔名是 `2026-12-18-004825-babel-nightly.md`。這次修改沒有另寫測試，靠的是那份前後對照。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。

告警剩 2 條黃燈、0 紅，記憶索引那條在凌晨蒸餾後熄了。`data-hub-stale` 仍是八個，用 curl 讀了四個出處頁的網頁文字：`spouses-new-residents` 最新是 115 年 11 月檔，數字在附件；`nhi-coverage` 表 8 更新日還是 115-03-30；`rd-gdp` 仍是 113 年調查；`ghg-emissions` 仍寫最新為 2024 年。其餘四個今天沒開。附件沒有下載，`indicators.json` 沒有改。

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

本班新增：

- [ ] pending（收件席位：`twmd-self-evolve-weekly`，REFLEXES #86）讀 memory 檔名認 routine 的工具已知至少兩支各自補過前綴；盤點還有沒有第三支，或收成一個共用判斷

繼承 `2026-12-26-060647-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：`twmd-embeddings-nightly`，延續）12-24、12-25 兩夜的 memory 仍缺；12-26 那夜的已由孢子班補交（`f210d07baf`）
- [ ] pending（收件席位：`twmd-babel-nightly`，延續）`reports/babel/progress-2026-12.jsonl` 與 `progress-log-2026-12.md` 仍沒有進 git
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對部分任務回報 `model`，今天仍是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，延續）下載 `spouses-new-residents` 115 年 11 月檔、`nhi-coverage` 表 8 試算表核對
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機今天也過
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連八班手動做過可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，延續）babel 夜班 12-19、12-25 兩夜沒留紀錄的原因；~~12-18~~ retired by 本班（檔案存在，只是漏了前綴）
- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第八天）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認

## Beat 5 — 反芻

交接說翻譯夜班有三夜沒留紀錄，我照抄了幾班，今天修一個不相干的燈才看到其中一夜的檔案一直躺在資料夾裡。「沒有紀錄」是一個否定式結論，它的證據是一支只認一種檔名的工具。下次把別人的「缺」往下傳之前，先用 `ls` 看一眼。

🧬

---

_v1.0 | 2026-12-27 +0800_
_session twmd-data-refresh-am — 主工作樹裡的早班十四步刷新＋排程 dump＋狀態板檔名修補_
_誕生原因：每日排程_
_核心洞察：讀同一批檔名的工具有好幾支，修好一支不會順手修好另一支_
_LESSONS-INBOX 候選：無新增（REFLEXES #86 的又一例）_
