# 2026-12-15-060827-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；甦醒檔這次讀到 sentinel

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS`。

甦醒檔 1,973 行、354KB，selftest 十三項全綠，工作樹與 origin/main 同步，babel 寫手在跑（ACTOR_BUSY，pid 1251／52842／90702／90812）。**讀取照實寫**：十一段全部用 Read 分頁讀完，讀到 `wake:END` sentinel（neural 與 groundtruth 各分一頁讀）。昨天這一班沒讀完的兩大段，今天補上了。

過去兩天的主線：12-14 維護班合併 21 個投稿 PR 並處理〈基隆市〉勘誤（#2374），心跳班在週額度 85%→96% 的保留模式下只做確認；term-og／term-liangan 兩條支線把用語頁的「兩岸」改成「台灣與中國」；babel dispatcher 連跑整天，12-15 凌晨仍每十分鐘一批；05:39 routine-sync 對賬零漂移；本班進行中 embeddings 06:05 推上 `db13adb354`。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0，Step 1 偵測到平行寫手、本機不落後（fetch 後 0），自動走 `--no-sync`。

| 步驟  | 結果                                                                                                                                                                 |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`，落後 origin 0                                                                                                                                     |
| 2     | PASS，三源都回來：GA 273 天／SC 274 天歷史；SC 12-13 單日曝光 232,914；CF 七天 16,753,488 次請求、404 率 0.28%；AI 爬蟲 468,042 次、18 種；GA 疑似自動化佔瀏覽 30.4% |
| 2[3c] | PASS，`pages-2026-12.json` 12 天、1,244 篇文章、0 個疑似 404                                                                                                         |
| 2.5   | PASS，無告警；12-13 單日 404 共 2,730（前一天 8,000），`unknown` 1,804、scanner 179                                                                                  |
| 3-6   | PASS，`_translations.json` 15,329 筆；孢子 172 支、0 警告；免疫 58（漂移），最大缺口 review_coverage 15.6                                                            |
| 6.5   | PASS，fork-census registry 有更新（17 forks、3 active）                                                                                                              |
| 6.6   | PASS，dashboard-status 18 條 routine（13 運作、1 降級、4 停用）                                                                                                      |
| 7-10  | PASS，⭐1300 🍴199 👥85 📄1309；最新建置 276 秒、每頁 28 ms；newsroom 上板 233 篇；13 張預設分享圖跟著文章數重畫                                                     |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-14，沒有過期，catch≠fix 不觸發                                                                      |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 870 行                                                                                                  |

GA 28 天：活躍使用者 201,944、瀏覽 257,546、平均參與 176 秒。SC 7 天：點擊 12,016、曝光 1,591,777、CTR 0.75%。

刷新後快照：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐91，文章 1,309（昨天 1,300），近 7 天 +148、30 天 +421，人工審閱 15%。counts-drift 從 50 降到 40。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條，重生 dashboard-alerts（2 盞、0 紅）與 dashboard-status。`routine-sync-check.py`：drift 0、cron_drift 0、missing 0、orphan 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #100／#116／#130，人工核准閘）。告警兩盞：免疫漂移、資料台灣 8/66 過期。

一個小觀察，沒有動手：排程器回報 `twmd-spore-harvest-am` 的 `nextRunAt` 是 2026-12-14T22:39:48Z，已經是過去式，lastRunAt 停在 12-13 22:40 UTC。groundtruth 的 git log 有 12-14 06:42 的 harvest commit，所以昨天有跑，只是排程器這兩個欄位沒更新。今天 06:40 那一班有沒有起來，要看 07:00 之後的 commit。

## Commit 範圍

babel 寫手同時在改工作樹，本班只收刷新產物，照昨天的範圍逐檔 stage（`git commit -- <paths>`，拿 `/tmp/taiwan-md-git.lock` 目錄鎖）。不收：`knowledge/` 底下的譯文與 `_translation-status.json`、`reports/babel/*`、`public/api/babel-live.json`、`src/data/related/*`、`.taiwanmd/`。

## Handoff 三態

繼承 `2026-12-14-060906-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`nhi-coverage`，延續）健保納保表 .ods／.pdf，排程班不做
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天又走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機日帳不完整時前一月彙總會印 ❌；本機連兩天綠
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，wake-context 載入面，LESSONS §Defer ship-queue，延續）分級輸出仍待決；今天讀完了，但代價是約十頁 Read，額度緊的班仍讀不完
- [ ] 新增（收件席位：`twmd-routine-audit-weekly`，`twmd-spore-harvest-am` 排程欄位）`nextRunAt` 落在過去、`lastRunAt` 停在 12-13，與 git 上 12-14 的 harvest commit 對不上；先看今天 07:00 後有沒有 harvest commit

## 收官 checklist

| 檢查項                       | 狀態                                      |
| ---------------------------- | ----------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                        |
| Handoff 三態已審視           | ✅                                        |
| 甦醒讀到 sentinel            | ✅ 11/11 段                               |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接            |
| diary / evolve               | 未寫：routine 預設 skip，本班沒 ship 內容 |

## Beat 5 反芻

昨天寫「兩大段沒讀就是兩大段沒讀」，今天讀完了，差別只是這班沒有被額度逼著選。所以讀不完不是紀律問題，是這一班剩多少空間的問題，分級輸出那個決定仍然該有人做。另一件事：排程器說 harvest 下一次是昨天，git 說它昨天跑過。兩個來源各自誠實，放在一起才看得出其中一個的欄位沒在動。
