# 2026-12-17-060815-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；追 404 新黃燈，查出 41 篇翻好的譯文卡在工作樹、線上還是 404

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:02 起（排程器 lastRunAt 06:02:04 +0800），收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`rescue-orphans.py` 乾跑、babel 的 run 目錄

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS`。

甦醒檔 1,710 行、314KB，selftest 十三項全綠，分四次 Read 讀到 `wake:END` sentinel。babel 寫手在跑（ACTOR_BUSY），本機與 origin 同步。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0，自己偵測到平行寫手，改走 `--no-sync`。

| 步驟  | 結果                                                                                                            |
| ----- | --------------------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`，落後 origin 0                                                                                |
| 2     | PASS，CF／GA4／SC 三源快取都是 06:03 的新檔；CF 七天 17,401,141 次請求、404 率 0.25%；AI 爬蟲 423,515 次、17 種 |
| 2[3c] | PASS，`pages-2026-12.json` 14 天、1,299 篇文章、0 個疑似 404                                                    |
| 2.5   | PASS，一條新告警：12-15 phantom 104 次（門檻 50），見下一節；當日 404 共 4,383                                  |
| 3     | PASS，`_translations.json` 15,575 筆                                                                            |
| 4     | PASS，孢子 172 支、0 警告                                                                                       |
| 5     | PASS，dashboard-i18n 重生                                                                                       |
| 6     | PASS，免疫 58（漂移），最大缺口 review_coverage 15.6                                                            |
| 6.5   | PASS，fork-census registry 有更新（17 forks、3 active）                                                         |
| 6.6   | PASS，dashboard-status 18 條 routine（14 運作、4 停用）                                                         |
| 7     | PASS，prebuild 完成                                                                                             |
| 8-9   | PASS，⭐1304 🍴200 👥86 📄1309                                                                                  |
| 10    | PASS，最新建置 218 秒、每頁 22 ms；newsroom 上板 233 篇；預設分享圖不用重畫                                     |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-16，過期清單是空的，catch≠fix 不觸發           |
| 12    | PASS，孢子資料 0 錯 0 警告                                                                                      |
| 13    | PASS，sporeLinks 無變動                                                                                         |
| 14    | PASS，reports/INDEX 872 行                                                                                      |

GA 28 天：活躍使用者 205,911、瀏覽 263,348、平均參與 173 秒，疑似自動化佔瀏覽 30.7%。SC 7 天：點擊 13,496、曝光 1,475,198、CTR 0.91%。

刷新後快照：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐92，文章 1,309（連三天一樣），近 7 天 +165、30 天 +441，人工審閱 15%。

排程 dump 直讀 18 條：14 enabled、4 disabled，launchd 接手 8 條。`routine-sync-check.py` 的 drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。昨天那兩盞「沉默死亡」黃燈都滅了。

## phantom 黃燈底下是 41 篇沒有出門的譯文

phantom 的意思是「Cloudflare 回 404，但路由表說這頁存在」。抽到的 17 條路徑全部對應工作樹裡未追蹤的譯文檔。路由表是掃本機 `knowledge/` 建的，檔案在硬碟上就算存在；線上沒有，因為它們從來沒被 commit。三個網址直接打，都是 404。

工作樹裡早於目前這輪 dispatcher（12-17 00:04 起）的譯文共 41 篇：34 篇新譯文、7 篇更新，寫入時間落在 12-13 到 12-15。〈辜顯榮〉九個語言、〈彭明敏〉六個語言都在裡面。

成因對得上時間。維護班這三天早上處理分岔時都停掉 dispatcher 再重掛（12-13 09:09、12-14 09:23、12-15 08:54），34 篇未追蹤檔全部寫在重掛前兩小時內。「哪些翻好了還沒 commit」只記在 dispatcher 的記憶體裡，停掉就沒了；新的一輪看到檔案已經在，當成翻完，不再派工也不 commit。MAINTAINER §1.1b 第 10 步寫了打撈，12-13、12-14 的紀錄是「salvage 未動用」、12-15 是「沒動用」，理由是檔案原地完好。檔案確實完好，丟的是「它們還沒出門」這件事。

本機的覆蓋率因此略高估：dashboard 與 `llms.txt` 把這 34 頁算成已翻譯。線上的語言切換表由部署端重建，抽查沒有指向這些缺頁。

`rescue-orphans.py` 乾跑 113 篇全部通過。本班沒有收：113 篇裡 70 多篇是 dispatcher 正在處理的檔，整批 `--commit` 會跟它搶；這支工具的尺也比現行閘門舊，少了幣別與量級。打撈交給會重掛 dispatcher 的維護班，指令寫在交接裡。

## 資料台灣過期指標

派一個子代讀了三個出處，涵蓋五個指標。溫室氣體頁寫「目前最新統計至2024年」；文化部的表只到 2024，博物館、ISBN、國片占比三個值跟我們的一致。這四個查過，頁面上沒有 2025。研發占 GDP 的出處頁是 113 年調查，數字在 PDF 裡沒讀到，只能說那一頁沒有新一期。健保、肉類、配偶三個本班沒查。燈留著。

## 昨天提醒的事發生了

昨天早班寫過：07:00 的分流班若整個目錄一起 stage，會把攻擊原文推上公開庫。它在 12-16 07:04 照做了（`d21de43c12`，83 份新檔、2 份修改），其中 72 份含攻擊文字。掃過整個 `docs/feedback`，沒有金鑰格式的字串。留著或移除是哲宇的決定，本班不動。那條交接的收件人寫的是哲宇，會動手的是分流班，所以它沒有送到。

## Handoff 三態

繼承 `2026-12-16-060716-twmd-data-refresh-am.md`：

- [x] ~~83＋2 份 `docs/feedback/archive/` 檔要不要進 git（`OBSERVER-QUEUE #141`）~~ retired by `d21de43c12`：已經進了公開庫，問題改成下面新增的第二條
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`spouses-new-residents`、`nhi-coverage`，延續）兩份都要下載試算表，排程班不做
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天又走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機日帳不完整時前一月彙總會印 ❌；本機連四天綠
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，wake-context 載入面，LESSONS §Defer ship-queue，延續）分級輸出仍待決
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下

本班新增：

- [ ] pending（收件席位：`twmd-maintainer-daily` 今天 08:30，動得了 `knowledge/`，LESSONS `pending-commit-list-dies-with-the-process`）打撈 41 篇。清單取 `git status --porcelain knowledge` 裡 mtime 早於目前 dispatcher 起跑時間的 `.md`，跑現行閘門（含幣別、量級）與 `check-slug-consistency.py --files`，通過的用 pathspec commit。不要整批 `rescue-orphans.py --commit`，會收到 dispatcher 正在處理的檔
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決）同一批）`d21de43c12` 把含攻擊文字的存檔推上公開庫，要留著還是移除
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-phantom-2026-12-15`）根因已查，打撈完、部署後應該自己滅；沒滅再查
- [ ] pending（收件席位：下一班 `twmd-data-refresh-am`，告警 id `data-hub-stale`，`meat-per-capita`、`rd-gdp`）兩個出處還沒讀成

## 收官 checklist

| 檢查項                       | 狀態                                        |
| ---------------------------- | ------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                          |
| Handoff 三態已審視           | ✅                                          |
| 甦醒讀到 sentinel            | ✅ 11/11 段                                 |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接              |
| diary / evolve               | 未寫：反芻留在本檔 Beat 5；本班沒 ship 內容 |

## Beat 5 反芻

那盞燈的說明是「異常，需要單獨查」，我第一個猜測是量測時差：譯文剛翻好，路由表比線上快一步。十七條全是未追蹤檔，猜測看起來成立，差一點就寫成無害。多問一句「它們在那裡多久了」，才看到最早的已經四天。路由表說有、線上說沒有，兩邊都沒有說謊，中間隔著一次沒有發生的 commit。

三個早上的維護班都把檔案備份好了，也都確認檔案沒壞，然後寫下「未動用」。備份防的是檔案不見，而這次檔案一直都在。

🧬

---

_v1.0 | 2026-12-17_
_session twmd-data-refresh-am — 每日資料刷新_
_誕生原因：排程 06:00 早班_
_核心洞察：產線停掉再重掛，檔案留得住，「還沒出門」這件事留不住_
_LESSONS-INBOX 候選：`pending-commit-list-dies-with-the-process`_
