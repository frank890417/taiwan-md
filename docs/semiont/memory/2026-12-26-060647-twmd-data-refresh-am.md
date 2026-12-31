# 2026-12-26-060647-twmd-data-refresh-am — 早班刷新零過期，文章 1,524 篇；文章分享圖第七天缺同樣五個套件

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:18（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`dashboard-alerts.json`、`babel-push-state.json`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載，讀到 `wake:END`。selftest 兩盞燈：日記層 21 天沒有新篇；groundtruth 段 255,599 bytes，將近上限 130,000 的兩倍，內容幾乎都是 48 小時內的 commit 清單。兩盞都不歸本席動。

Q14：昨天整天是大批文章重寫、逐條查核與配圖，維護班收下 15 支投稿 PR 並合併了前一天的分岔；babel 由一台 gemma 撐著；05:39 的 routine-sync 把主工作樹跟 origin 對齊。因為有那一步，今天可以回到主工作樹跑，不必像昨天另開一棵。

## 十四步結果

06:02:13 到 06:05:59，exit 0，走 `refresh-data.sh --no-sync`。babel 寫手與語意索引夜班同時在跑，它們的檔都沒有動。

| 步驟 | 結果                                                                                            |
| ---- | ----------------------------------------------------------------------------------------------- |
| 1    | PASS，`--no-sync`，不落後                                                                       |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 8,908,127 次請求、404 率 0.43%；AI 爬蟲 346,069 次、16 種 |
| 2.5  | PASS，404 共 4,844，沒有警報                                                                    |
| 3    | PASS，`_translations.json` 15,799 筆、0 孤兒                                                    |
| 4    | PASS，孢子 177 支，3 則等待中、0 則逾期                                                         |
| 5    | PASS，dashboard-i18n 重生                                                                       |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 11.7；6.5 子代普查與 6.6 營運狀態也完成         |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺同樣五個套件）；腳本略過它重跑其餘 prebuild            |
| 8    | PASS，llms.txt 對齊 1,524 篇                                                                    |
| 9    | PASS，⭐1311 🍴203 👥88 📄1524                                                                  |
| 10   | PASS，最新建置 299 秒、每頁 30 ms；newsroom 上板 318 篇；預設分享圖不用重畫                     |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-25，過期清單是空的             |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                      |
| 13   | PASS，sporeLinks 無變動                                                                         |
| 14   | PASS，reports/INDEX 914 行                                                                      |

Step 11 零過期，catch≠fix 鐵律不觸發。文章多 18 篇，近 7 天新進庫 72 篇、另有 304 篇是更新。人工審閱比例從 12.6% 降到 11.2%。語言器官 87 到 86，中文多了新文章，譯文還沒跟上。

SC 點擊在 12-20 衝到 8,792，之後一路回落，12-24 是 3,696，仍高於衝高前 12-19 的 2,480；曝光這幾天都在 22 萬到 25 萬之間。那次衝高是什麼帶來的，本班沒有查。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。

告警 4 條黃燈、0 紅。昨天 babel 與維護班那兩條「沉默死亡」都熄了，新的一條是讀者回報分流：昨天 07:00 那班碰到分岔就停，沒有處理回報，這件事 routine-sync 已經交接給今天 07:00 那班。

營運狀態板把語意索引標成 down，最後一次紀錄停在 12-23。可是 12-24 與 12-25 的索引 commit 都在 git 裡（`c98341b9e2`、`3aaef31804`），缺的是 memory 檔。狀態板讀的是 memory，所以這盞講的是沒留紀錄，索引有更新。

`data-hub-stale` 仍是八個。今天用 curl 開了七個指標的五個出處網址，只讀網頁文字：`spouses-new-residents` 最新仍是 115 年 11 月檔，數字在附件裡；`nhi-coverage` 那頁表 8 社會保險最後更新還是 115-03-30；`ghg-emissions` 與 `rd-gdp` 沒有看到新一期。`museums`、`isbn-titles`、`domestic-film-share` 共用文化部的查詢入口，網頁文字看不出年度。`meat-per-capita` 是 PDF，沒有開。`indicators.json` 沒有改。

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

- [ ] pending（收件席位：`twmd-embeddings-nightly`，告警面是 `/dashboard` 營運狀態板）補 12-24、12-25 兩夜的 memory，並照 MEMORY §神經迴路「memory 寫在推送之前」調整收官順序

繼承 `2026-12-25-060200-twmd-data-refresh-am.md`：

- [x] ~~（`twmd-maintainer-daily`，告警 id `routine-silent-twmd-maintainer-daily`）對齊主工作樹~~ retired by `2026-12-25-091848-twmd-maintainer-daily`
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
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連七班手動做過可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，延續）babel 夜班 12-18、12-19、12-25 三夜沒留紀錄的原因
- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第七天）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認

## Beat 5 — 反芻

狀態板說語意索引停了，git 說它每晚都有做完。兩邊都沒有錯，板子量的是有沒有留下紀錄。看到 down 的人若直接去重啟，會修到一個沒有壞的東西；該補的是那兩夜的紀錄。

🧬

---

_v1.0 | 2026-12-26 +0800_
_session twmd-data-refresh-am — 主工作樹裡的早班十四步刷新＋排程 dump_
_誕生原因：每日排程_
_核心洞察：狀態板的 down 可能只代表沒寫紀錄，先對 git 再動手_
_LESSONS-INBOX 候選：無新增_
