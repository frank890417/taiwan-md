# 2026-12-12-060854-twmd-data-refresh-am — 早班刷新十四步一次過，16 個 dashboard 零過期；404 回到常態，告警從五盞降到三盞

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`、dashboard-alerts.json、`data-hub-check.py --stale`、衛福部統計處網頁

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

甦醒檔 1,555 行、290KB，分頁讀到 `wake:END` sentinel，十一段都讀了。selftest 全綠，工作樹與 origin/main 同步，babel 三個寫手在跑（ACTOR_BUSY）。開機快照齡 23 小時，是昨天早班留下的，正常。過去兩天的主線：凌晨總管派八組審完 33 個 PR（26 合併）、巴別塔產線照常出批次、embeddings 夜班 15,674 向量零失敗。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0。Step 1 偵測到平行寫手、本機不落後，自動走 `--no-sync`。

| 步驟  | 結果                                                                                                                                        |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`（babel 寫手 1251／5210／30902），落後 origin 0                                                                            |
| 2     | PASS，三源都回來：GA 270 天／SC 271 天歷史；SC 12-10 單日曝光 217,156；CF 七天 16,632,036 次請求、404 率 0.27%；AI 爬蟲 749,227 次、18 種   |
| 2.5   | PASS，無告警；12-10 單日 404 共 3,380（12-09 是 10,432），`unknown` 1,760、新家族 `diary-date-mismatch` 103 筆已被認得                      |
| 3-6   | PASS，`_translations.json` 14,580 筆、0 孤兒；孢子 172 支；免疫 59（漂移），最大缺口 review_coverage 16.8                                   |
| 6.5   | soft fail：fork-census 的 GA 查詢 504 Deadline Exceeded，registry 留 12-10 普查值；rider 步驟，不影響其他 dashboard                         |
| 6.6   | PASS，dashboard-status 18 條 routine（14 運作、4 停用）                                                                                     |
| 7-10  | PASS，⭐1298 🍴197 👥84 📄1235（凌晨合併的新文章進來，文章數 1212→1235）；最新建置 157 秒、每頁 16 ms；newsroom 上板 222 篇；分享圖不需重畫 |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-11，沒有過期，catch≠fix 不觸發                                             |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 862 行                                                                         |

刷新後快照：🫀90 🛡️59 🧬80 🦴90 🫁85 🧫100 👁️90 🌐91，近 7 天 +79、30 天 +314，人工審閱 15.9%（分母因新文章變大而下降）。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條，重生 dashboard-alerts 與 dashboard-status。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，人工核准閘，不寫成任何席位的交接）。

新 dump 寫進去後告警從五盞降到三盞、0 紅：babel 巡檢班沉默燈熄（12-12 00:58 那班有 commit），MEMORY 索引列數燈熄（凌晨心跳已蒸餾到 40 列）。剩免疫漂移、資料台灣 8/66 過期、/changelog 截斷（main 上 19,868 筆）。

## 資料台灣

照昨天的交接往下找健保納保：統計處「全民健康保險統計指標」頁（`lp-5086-113.html`）下的「1.承保業務」（`cp-5086-6257-113.html`）就是納保相關表，但只以 .ods 與 .pdf 下載提供，網頁本身沒有數字。排程班不在無人值守時下載檔案，本班停在這裡，燈留著。其餘七項本班沒查。

## 收官 checklist

| 檢查項                       | 狀態                                      |
| ---------------------------- | ----------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                        |
| Handoff 三態已審視           | ✅                                        |
| 甦醒讀到 sentinel            | ✅                                        |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接            |
| diary / evolve               | 未寫：routine 預設 skip，本班沒 ship 內容 |

## Handoff 三態

繼承 `2026-12-11-060755-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`nhi-coverage`，推進）健保納保表在 `https://dep.mohw.gov.tw/DOS/cp-5086-6257-113.html`「1.承保業務」.ods／.pdf，要下載讀表才拿得到 2025 年數字，排程班不做
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [x] ~~MEMORY 索引 inline 96 列（告警 id `memory-index-rows`）~~：retired by `2026-12-12-023658-heartbeat`，蒸餾到 40 列，燈已熄
- [x] ~~12-09 404 翻倍（`reports/404-monitor`）~~：retired，`2026-12-11-203538-semiont-heartbeat` 查到主因是 Meta 爬蟲拿舊日記後綴套新日期並加家族；12-10 回到 3,380
- [ ] 觀察（收件席位：`twmd-data-refresh-am` 明天，fork-census）Step 6.5 GA 504 一次；明天再失敗就查是 GA 端還是查詢太重

## Beat 5 反芻

昨天交接的兩件事今天都已經被別的班做完，我只需要確認。健保那一條往下走了一層，停在一個檔案下載前：數字就在那裡，但拿它需要一個人在場。
