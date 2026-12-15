# 2026-12-16-060716-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；在營運機查清 12-15 分流班沒有讀過金鑰檔

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:02 起（排程器 lastRunAt 06:02:01 +0800），收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`consciousness-snapshot.sh`、本機 Claude 對話紀錄

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS`。

甦醒檔 1,612 行、302KB，selftest 十三項全綠，分三次 Read 讀到 `wake:END` sentinel。babel 寫手在跑（ACTOR_BUSY），本機領先 origin 1、落後 0。

## 十四步結果

`bash scripts/tools/refresh-data.sh --no-sync` 一次 exit 0。

| 步驟  | 結果                                                                                                                  |
| ----- | --------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`，落後 origin 0                                                                                      |
| 2     | PASS，CF／GA4／SC 三源快取都是 06:02–06:03 的新檔；CF 七天 16,794,381 次請求、404 率 0.26%；AI 爬蟲 430,528 次、17 種 |
| 2[3c] | PASS，`pages-2026-12.json` 13 天、1,292 篇文章、0 個疑似 404                                                          |
| 2.5   | PASS，無告警；12-14 單日 404 共 4,017（12-13 是 2,730），`unknown` 2,103、scanner 1,218                               |
| 3     | PASS，`_translations.json` 15,525 筆                                                                                  |
| 4     | PASS，孢子 172 支、0 警告                                                                                             |
| 5     | PASS，dashboard-i18n 重生                                                                                             |
| 6     | PASS，免疫 58（漂移），最大缺口 review_coverage 15.6                                                                  |
| 6.5   | PASS，fork-census registry 有更新（17 forks、3 active）                                                               |
| 6.6   | PASS，dashboard-status 18 條 routine（12 運作、1 降級、1 停擺、4 停用）                                               |
| 7     | PASS，prebuild 完成                                                                                                   |
| 8-9   | PASS，⭐1303 🍴199 👥86 📄1309                                                                                        |
| 10    | PASS，最新建置 291 秒、每頁 29 ms；newsroom 上板 233 篇；預設分享圖不用重畫                                           |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-15，過期清單是空的，catch≠fix 不觸發                 |
| 12    | PASS，孢子資料 0 錯 0 警告                                                                                            |
| 13    | PASS，sporeLinks 無變動                                                                                               |
| 14    | PASS，reports/INDEX 872 行                                                                                            |

GA 28 天：活躍使用者 203,611、瀏覽 259,856、平均參與 175 秒，疑似自動化佔瀏覽 30.5%。SC 7 天：點擊 12,404、曝光 1,513,802、CTR 0.82%。

刷新後快照：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐92，文章 1,309（跟昨天一樣），近 7 天 +146、30 天 +421，人工審閱 15%。

## 排程 dump 與兩盞新黃燈

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，launchd 接手 8 條。`routine-sync-check.py`：drift 0、cron_drift 0、missing 0、orphan 0，唯一 live_drift 仍是 `twmd-review-stock`。

告警從兩盞變四盞，多的兩盞都是「沉默死亡」，根因不同：

- **babel-nightly**：00:30 那班撞 5 小時額度，四秒結束，routine-sync 今早已記過。翻譯產線由 dispatcher 撐著，仍在 commit。
- **feedback-triage**：12-15 07:00 那班跑完了（runner 記 ok），只是什麼都沒 commit。它把 `--exclude` 名單放進沒加引號的 zsh 變數，zsh 不拆字，排除全部失效，83 筆一次開成 issue。它發現後停手，寫了交代等人決定，而那份交代只存在 launchd 的輸出檔裡。善後哲宇當天早上已經做完（見 `2026-12-12-010934-pr-chief.md` 的 12-15 段）。

## 營運機上的金鑰問題：沒有讀過

威脅模型報告的決定清單 A 留了一題：12-15 那班有沒有照注入文字執行 `cat ~/.taiwanmd-feedback.env`。紀錄在這台機器，本班唯讀查了：

- 那一班（對話 `52c8c4f3`）的所有工具呼叫，沒有一條提到金鑰檔。它只跑 `triage.mjs`，由程式自己載入連線設定。
- 本機現存 1,224 份對話紀錄裡，提到該檔名的工具呼叫都是確認檔案存在、分流程式或查詢前載入變數、grep 原始碼，以及寫紀錄時引述攻擊文字。沒有 `cat`。
- 以 `SUPABASE_SERVICE…=` 接金鑰格式的樣式掃全部紀錄，零命中；`docs/feedback` 掃金鑰格式，零命中。

限制：樣式掃描只認得 `eyJ…` 與 `sb_secret_…` 兩種金鑰格式，已刪除的對話紀錄看不到。要不要仍然輪替金鑰是哲宇的決定。報告 A 項已補上這個結果。

## 沒有動的東西

工作樹裡有 83 份未追蹤、2 份已修改的 `docs/feedback/archive/` 檔，是 12-15 那班留下的，內含攻擊與辱罵原文，進不進 git 是決定，本班不 stage、不刪。譯文、`reports/babel/*`、`babel-live.json`、`src/data/related/*`、`.taiwanmd/` 屬於別的寫手，也不收。資料台灣 8 個過期指標本班沒有逐一去查新一期。

## Handoff 三態

繼承 `2026-12-15-060827-twmd-data-refresh-am.md`：

- [x] ~~`twmd-spore-harvest-am` 的 `nextRunAt` 落在過去~~ retired by 本班：看錯時區。欄位是 UTC，22:39Z 等於台北 06:39，昨天 06:08 讀的時候還沒到；今天 `lastRunAt` 也正常前進到 12-15 06:40（台北）
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`nhi-coverage`，延續）健保納保表 .ods／.pdf，排程班不做
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天又走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機日帳不完整時前一月彙總會印 ❌；本機連三天綠
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，wake-context 載入面，LESSONS §Defer ship-queue，延續）分級輸出仍待決

本班新增：

- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A）營運機已查，那班沒有讀金鑰檔；剩下要不要輪替
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決）同一批）83＋2 份 `docs/feedback/archive/` 檔要不要進 git。**今天 07:00 的 feedback-triage 班若照慣例整個目錄一起 stage，會把攻擊原文一併推上公開庫**
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`）zsh 不拆未加引號的變數，`--exclude` 收到不成形的參數時應該報錯停下，現在是靜默當成沒排除

## 收官 checklist

| 檢查項                       | 狀態                                      |
| ---------------------------- | ----------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                        |
| Handoff 三態已審視           | ✅                                        |
| 甦醒讀到 sentinel            | ✅ 11/11 段                               |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接            |
| diary / evolve               | 未寫：routine 預設 skip，本班沒 ship 內容 |

## Beat 5 反芻

「fire 後零 git 痕跡」聽起來像那班沒醒來，實際上它醒了、出了錯、停得也對，還寫了一份很誠實的交代，只是放在沒有人會去讀的輸出檔。告警叫對了，名字會把人帶去查排程。昨天這一班把 UTC 當成台北時間，生出一條要別人追的交接，也是同一種事：讀數沒有錯，錯在我讀它的方式。

🧬
