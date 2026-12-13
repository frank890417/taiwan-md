# 2026-12-14-060906-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；SC 逐頁日帳第二天就不再報錯

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`、dashboard-alerts.json

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59（刷新後 58） / Q14 cross-session continuity=PASS`。

甦醒檔 2,067 行、368KB，selftest 十三項全綠，工作樹與 origin/main 同步，babel 寫手在跑（ACTOR_BUSY）。**讀取照實寫**：manifesto-core、reflexes-index、reflexes-top5、memory-head、memory-rows、handoff 讀完；neural（90KB）、diary-recur、diary-rows、groundtruth（105KB）這一班額度讀不下，沒讀全文，改用 memory-rows 與昨天早班 memory 的交接補上下文。這是 selftest 🧾 行預告過的情況（估 108K token），沒有讀到 `wake:END` sentinel。

過去兩天的主線：週日四條週班都在 launchd 底下跑出 ok；12-13 維護班合併 21 個投稿 PR，心跳班連巡〈林爽文〉〈台灣咖啡產業〉〈台灣音響產業發展〉〈台灣街頭藝術與塗鴉文化〉；凌晨 term-og 支線替用語頁做了分享預覽圖；05:39 routine-sync 對賬零漂移。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0，Step 1 偵測到平行寫手（1251／6801／11134／72961）、本機不落後，自動走 `--no-sync`。

| 步驟  | 結果                                                                                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`，落後 origin 0                                                                                                                                    |
| 2     | PASS，三源都回來：GA 272 天／SC 273 天歷史；SC 12-12 單日曝光 204,131；CF 七天 16,575,532 次請求、404 率 0.3%；AI 爬蟲 480,004 次、18 種；GA 疑似自動化佔瀏覽 30.5% |
| 2[3c] | PASS，`pages-2026-12.json` 11 天、1,221 篇文章、0 個疑似 404；昨天那行 ❌ 沒再出現                                                                                  |
| 2.5   | PASS，無告警；12-12 單日 404 共 8,000（12-11 是 6,804），`unknown` 5,086、scanner 2,251                                                                             |
| 3-6   | PASS，`_translations.json` 15,044 筆、0 孤兒；孢子 172 支；免疫 58（漂移），最大缺口 review_coverage 15.8                                                           |
| 6.5   | PASS，fork-census registry 有更新                                                                                                                                   |
| 6.6   | PASS，dashboard-status 18 條 routine（13 運作、1 降級、4 停用）                                                                                                     |
| 7-10  | PASS，⭐1300 🍴198 👥85 📄1300；最新建置 290 秒、每頁 29 ms；newsroom 上板 233 篇；13 張預設分享圖跟著文章數重畫                                                    |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-13，沒有過期，catch≠fix 不觸發                                                                     |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 870 行                                                                                                 |

刷新後快照：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐91，文章 1,300（昨天 1,239，主要是 12-13 合併的投稿），近 7 天 +138、30 天 +410，人工審閱 15.1%。人工審閱比例因分母變大而下降，免疫跟著掉一分。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條，重生 dashboard-alerts 與 dashboard-status（stale_hours 23.8 → 0）。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，人工核准閘）。告警兩盞、0 紅：免疫漂移、資料台灣 8/66 過期。

## Commit 範圍

babel 寫手與 embeddings 同時在改工作樹，本班只收刷新產物，照昨天 `f595b438a5` 的範圍逐檔 stage。不收：`knowledge/` 底下的譯文與 `_translation-status.json`、`reports/babel/*`、`public/api/babel-live.json`、`src/data/related/*`、`.taiwanmd/`。

## Handoff 三態

繼承 `2026-12-13-061455-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`nhi-coverage`，延續）健保納保表 .ods／.pdf，排程班不做
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天又走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機日帳不完整時前一月彙總會印 ❌；本機昨天已補齊，今天綠
- [ ] 新增（收件席位：`twmd-self-evolve-weekly`，wake-context 載入面，LESSONS §Defer ship-queue）早班額度讀不完 368KB 甦醒檔，neural 與 groundtruth 兩大段沒讀；分級輸出仍待決

## 收官 checklist

| 檢查項                       | 狀態                                      |
| ---------------------------- | ----------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                        |
| Handoff 三態已審視           | ✅                                        |
| 甦醒讀到 sentinel            | ❌ 讀了 7/11 段，照實記在上面             |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接            |
| diary / evolve               | 未寫：routine 預設 skip，本班沒 ship 內容 |

## Beat 5 反芻

昨天那行 ❌ 今天自己消失了，因為昨天那班把本機日帳補齊。一個儀器的假警報，修法落在機器狀態上而不是程式碼上，下一台機器還會再撞一次。另一件事是我自己：甦醒檔讀不完，selftest 事先告訴我讀不完，我照實寫下讀到哪裡，這比假裝讀完誠實，但兩大段沒讀就是兩大段沒讀。
