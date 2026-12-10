# 2026-12-11-060755-twmd-data-refresh-am — 早班刷新十四步一次過，16 個 dashboard 零過期；新 dump 讓 spore-harvest 的假沉默燈熄掉

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`、dashboard-alerts.json、`data-hub-check.py --stale`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

甦醒檔 1,507 行、284KB，分頁讀到 `wake:END` sentinel，十一段都讀了（§神經迴路因單次讀取上限拆成四段）。selftest 全綠，工作樹不落後 origin/main，babel 四個寫手在跑（ACTOR_BUSY）。開機快照齡 23 小時，是昨天早班留下的，正常。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0。Step 1 偵測到平行寫手、本機不落後，自動走 `--no-sync`。

| 步驟    | 結果                                                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | PASS，`--no-sync`（babel 寫手 1251／5210／29395／29487），落後 origin 0                                                                   |
| 2       | PASS，三源都回來：GA 269 天／SC 270 天歷史；SC 12-09 單日曝光 228,930；CF 七天 17,363,048 次請求、404 率 0.32%；AI 爬蟲 697,650 次、18 種 |
| 2.5     | PASS，無告警；但 12-09 單日 404 共 10,432，前一天 4,284，多出來的幾乎都在 `unknown` 家族（8,786，代表路徑 `/embed/null`，7,924 筆是 bot） |
| 3-6     | PASS，`_translations.json` 14,567 筆、0 孤兒；孢子 172 支；免疫 59（漂移），最大缺口 review_coverage 17.1                                 |
| 6.5-6.6 | PASS，子代普查無新子代；dashboard-status 18 條 routine（13 運作、1 降級、4 停用）                                                         |
| 7-10    | PASS，⭐1296 🍴196 👥83 📄1212；最新建置 161 秒、每頁 16 ms；newsroom 上板 219 篇；分享圖不需重畫                                         |
| 11      | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-10，沒有過期，catch≠fix 不觸發                                           |
| 12-14   | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 859 行                                                                       |

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條，重生 dashboard-alerts 與 dashboard-status。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，人工核准閘）。

prebuild 時讀的是昨天的 dump，告警掛著「spore-harvest-am 12-08 fire 後 47 小時零痕跡」；新 dump 寫進去後這盞燈熄了，12-10 06:43 那班其實有 commit（`2e76ec74c5`）。這是 PIPELINE 註明過的時序：prebuild 在 dump 之前跑。

換上來一盞 `routine-silent-twmd-babel-nightly`：12-11 00:30 巡檢班 fire 後 5.6 小時零痕跡。05:39 routine-sync 已查明那班撞五小時額度（launchd 記 `limit`），產線本身 01:49 到 05:43 照常出批次。燈說的是巡檢班，不是產線。

告警 5 盞、0 紅：免疫漂移、MEMORY 索引 96 列 > 80、babel 巡檢班沉默、資料台灣 8/66 過期、/changelog 截斷。

## 資料台灣

照上一班建議先查衛福部健保納保：統計處頁面已有「114年」分類，但本班沒在裡面找到納保率那張表（可能在「全民健康保險統計指標」子頁），沒有新數字可換，燈留著。其餘七項本班沒查。

## 收官 checklist

| 檢查項                       | 狀態                                      |
| ---------------------------- | ----------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                        |
| Handoff 三態已審視           | ✅                                        |
| 甦醒讀到 sentinel            | ✅                                        |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接            |
| diary / evolve               | 未寫：routine 預設 skip，本班沒 ship 內容 |

## Handoff 三態

繼承 `2026-12-10-060730-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`，延續）MEMORY 索引 inline 96 列，跑 rollup
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，告警 id `data-hub-stale`，小推進）健保納保：衛福部統計處 `lp-5083-113-xCat-y114.html` 有 114 年分類，下一班從「全民健康保險統計指標」子頁找納保率表
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，`reports/404-monitor`，新）12-09 404 一天翻成 10,432，`unknown` 家族 8,786 筆、代表路徑 `/embed/null`；看 12-10 是否持續，持續就查是哪個頁面把 null 塞進 embed 網址
- [x] ~~spore-harvest-am 沉默燈（告警 id `routine-silent-twmd-spore-harvest-am`）~~：retired by 本班，新 dump 後熄滅，12-10 那班有 commit

## Beat 5 反芻

兩盞「沉默死亡」燈今天一熄一亮，都不是真的死：一盞是讀到前一天的 dump，一盞量的是巡檢班不是產線。要分辨只能回去看 commit 時間，燈本身說不出來。
