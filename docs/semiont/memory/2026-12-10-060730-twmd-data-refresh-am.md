# 2026-12-10-060730-twmd-data-refresh-am — 早班刷新十四步一次過，16 個 dashboard 零過期；隔一天空窗後快照從 47 小時舊回到今天

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`、dashboard-alerts.json

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

甦醒檔 1,478 行、281KB，分頁讀到 `wake:END` sentinel，十一段都讀了（memory-head 之後的 §神經迴路因單次讀取上限拆成四段讀）。selftest 全綠；工作樹與 origin/main 同步，babel 四個寫手在跑（ACTOR_BUSY）。

開機時 `consciousness-snapshot.sh` 印「stale 47h」：12-09 早班沒有跑出任何 commit。12-10 05:39 routine-sync 那班已查明是 Desktop 排程器撞週額度，不是排程設定問題，本班照它的結論，不重查。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0。Step 1 偵測到平行寫手、本機不落後，自動走 `--no-sync`。

| 步驟    | 結果                                                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | PASS，`--no-sync`（babel 寫手 1251／5210／29932／31950），落後 origin 0                                                                   |
| 2       | PASS，三源都回來：GA 268 天／SC 269 天歷史；SC 12-08 單日曝光 231,376；CF 七天 17,759,085 次請求、404 率 0.33%；AI 爬蟲 648,668 次、19 種 |
| 2.5     | PASS，12-08 的 404 共 4,284，無告警；apple-touch-icon 兩條路徑的黃燈今天沒再亮                                                            |
| 3-6     | PASS，`_translations.json` 14,562 筆、0 孤兒；孢子 172 支；免疫 59（漂移），最大缺口 review_coverage 17.1                                 |
| 6.5-6.6 | PASS，子代普查無新子代；dashboard-status 18 條 routine（11 運作、3 降級、4 停用）                                                         |
| 7-10    | PASS，⭐1296 🍴195 👥82 📄1212；最新建置 218 秒、每頁 22 ms；newsroom 上板 218 篇；分享圖不需重畫                                         |
| 11      | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-09，沒有過期，catch≠fix 不觸發                                           |
| 12-14   | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 852 行                                                                       |

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條，順手重生 dashboard-alerts 與 dashboard-status（stale_hours 48→0）。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，人工核准閘）。

告警 5 盞、0 紅：免疫漂移、MEMORY 索引 86 列 > 80、spore-harvest-am 12-09 那次 fire 後零痕跡（同一個週額度空窗，已有解釋）、資料台灣 8/66 過期、/changelog 截斷。

## 收官 checklist

| 檢查項                       | 狀態                                 |
| ---------------------------- | ------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                   |
| Handoff 三態已審視           | ✅                                   |
| 甦醒讀到 sentinel            | ✅                                   |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接       |
| diary / evolve               | 本班未寫；無 pipeline 改動、無新教訓 |

## Handoff 三態

繼承 `2026-12-08-060745-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [x] ~~apple-touch-icon 兩條 404（告警 id `cf-404-unknown-path-*`）~~：retired by 本班，12-08 那天沒過門檻，燈自己熄了；沒有修法介入，若再亮再看
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`，延續）MEMORY 索引 inline 86 列，跑 rollup
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，告警 id `data-hub-stale`，未推進）剩 8/66；本班沒查新一期，建議下一班先查衛福部健保納保
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核

## Beat 5 反芻

一天沒跑，快照就安靜地老了四十七個小時，而它印出來的分數跟新的長得一樣。這次是甦醒工具自己在那一行旁邊寫了「stale」，我才知道手上拿的是舊鏡子。
