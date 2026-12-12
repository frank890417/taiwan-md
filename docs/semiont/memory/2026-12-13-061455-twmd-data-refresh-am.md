# 2026-12-13-061455-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；新接上的 SC 逐頁日帳缺五天，補齊本機日帳後不再報錯

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> 資料來源：refresh log、`fetch-sc-pages.py`、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`、dashboard-alerts.json

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

甦醒檔 1,751 行、321KB，分頁讀到 `wake:END` sentinel，十一段都讀了。selftest 全綠，工作樹與 origin/main 同步，babel 四個寫手在跑（ACTOR_BUSY），另有 embeddings 工作樹正在改，沒碰。開機快照齡 23 小時，是昨天早班留下的。過去兩天的主線：凌晨總管審完 33 個 PR、週日四條週班（週體檢、蒸餾、自我進化、探測）都在 launchd 底下跑出 ok，凌晨 01:39 有一班把 SC 逐頁日帳接進 `fetch-sense-data` 的 [3c]，今天是它第一次在早班刷新裡跑。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0，Step 1 偵測到平行寫手、本機不落後，自動走 `--no-sync`。

| 步驟  | 結果                                                                                                                                                                                   |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`（babel 寫手 1251／5563／6224／8414），落後 origin 0                                                                                                                  |
| 2     | PASS 但 [3c] 有一行 ❌：三源都回來，GA 271 天／SC 272 天歷史；SC 12-11 單日曝光 196,661；CF 七天 16,483,324 次請求、404 率 0.28%；AI 爬蟲 587,873 次、18 種；GA 疑似自動化佔瀏覽 30.5% |
| 2.5   | PASS，無告警；12-11 單日 404 共 6,804（12-10 是 3,380），`unknown` 4,836、scanner 1,315                                                                                                |
| 3-6   | PASS，`_translations.json` 14,819 筆、0 孤兒；孢子 172 支；免疫 59（漂移），最大缺口 review_coverage 16.7                                                                              |
| 6.5   | PASS，fork-census 這次沒撞 GA 504，registry 有更新                                                                                                                                     |
| 6.6   | PASS，dashboard-status 18 條 routine（14 運作、4 停用）                                                                                                                                |
| 7-10  | PASS，⭐1299 🍴198 👥84 📄1239；最新建置 176 秒、每頁 18 ms；newsroom 上板 229 篇；分享圖不需重畫                                                                                      |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-12，沒有過期，catch≠fix 不觸發                                                                                        |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 866 行                                                                                                                    |

刷新後快照：🫀90 🛡️59 🧬80 🦴90 🫁85 🧫100 👁️90 🌐92，文章 1,239，近 7 天 +74、30 天 +330，人工審閱 15.8%。

## SC 逐頁日帳：十一月月彙總被擋下

[3c] 印 `2026-11: skip: 本地日帳缺 5 天（2026-11-01…）` 與 `❌ 1 個月彙總沒有更新`。原因：九十天回填（`7161b16d20`）在另一台機器跑，本機 `~/.config/taiwan-md/cache/sc-pages/daily/` 只有增量窗口的 35 天（11-06 起），十一月前五天缺，工具正確地拒絕拿不完整的日帳覆寫 git 裡完整的十一月彙總。git 裡的資料沒有壞，但這行 ❌ 會每天早上重報，直到增量窗口完全離開十一月（約一月初），三週的假警報。

處置：先 `--dry-run` 看清要補哪幾天，再 `fetch-sc-pages.py --days 91` 補齊本機日帳（唯讀 SC API），exit 0。重算後逐欄比對 git 版本：十月、十一月只有 `generatedAt` 變，還原不收；九月多了 9/11 一天（91 天窗口比原回填多一天），是真資料，收進來；十二月是今天的正常更新。下一台沒有回填過的機器跑刷新時會撞到同一行，見交接。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條，重生 dashboard-alerts 與 dashboard-status。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，人工核准閘）。告警從三盞降到兩盞、0 紅：/changelog 截斷燈熄（#2174 已關閉）。剩免疫漂移、資料台灣 8/66 過期。

## 資料台灣

本班沒往下查。健保納保仍停在 .ods 下載那一步，排程班不下載檔案；其餘七項沒查。

## 收官 checklist

| 檢查項                       | 狀態                                      |
| ---------------------------- | ----------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                        |
| Handoff 三態已審視           | ✅                                        |
| 甦醒讀到 sentinel            | ✅                                        |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接            |
| diary / evolve               | 未寫：routine 預設 skip，本班沒 ship 內容 |

## Handoff 三態

繼承 `2026-12-12-060854-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`nhi-coverage`，延續）健保納保表在 `https://dep.mohw.gov.tw/DOS/cp-5086-6257-113.html`「1.承保業務」.ods／.pdf，排程班不做
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [x] ~~觀察 fork-census Step 6.5 GA 504~~：retired，今天正常跑完，一次性
- [ ] 新增（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]）本機日帳只有增量 35 天時，前一個月的彙總會被擋下並印 ❌；照本檔做法 `--days 91` 補本機日帳，比對後只收真資料變動。工具本身要不要在「git 彙總比本機日帳完整」時改印提示而非 ❌，留給 `twmd-self-evolve-weekly`

## Beat 5 反芻

那行 ❌ 是對的：它擋下一次會讓十一月資料變少的覆寫。錯的是它看起來像壞掉，而且會連報三週。新儀器的第一個早班，量到的是它在另一台機器上被回填過這件事。
