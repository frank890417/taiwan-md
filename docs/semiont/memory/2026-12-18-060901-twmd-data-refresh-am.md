# 2026-12-18-060901-twmd-data-refresh-am — 早班刷新十四步一次過、16 個 dashboard 零過期；文章數從 1,309 跳到 1,453，語言分數掉 4 分是暫不翻清單的預期結果

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01 起（排程器 lastRunAt 06:01:18 +0800），收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`data-hub-check.py --stale`、兩個出處頁

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS`。

甦醒檔 1,797 行、322KB，selftest 全綠，分三次 Read 讀到 `wake:END` sentinel。甦醒時快照齡 23 小時（上一班的鏡子），刷新後歸零。babel 寫手在跑（ACTOR_BUSY），本機與 origin 同步、落後 0。

Q14：過去兩天是 babel 持續產出、12-17 維護班合併 idlccp1984 34 個 PR（145 篇）、12-18 凌晨兩拍心跳把其中 144 篇未查核投稿列進 `knowledge/_slug-hold.json` 暫不翻、05:38 routine-sync 零漂移。交接裡指名本 routine 的是 `data-hub-stale` 的 `meat-per-capita`、`rd-gdp` 兩個出處。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0，06:01:58 到 06:07:55，自己偵測到平行寫手改走 `--no-sync`。

| 步驟  | 結果                                                                                                  |
| ----- | ----------------------------------------------------------------------------------------------------- |
| 1     | PASS，`--no-sync`，落後 origin 0                                                                      |
| 2     | PASS，CF／GA4／SC 三源都抓到；CF 七天 18,824,785 次請求、404 率 0.24%；AI 爬蟲 379,043 次、17 種      |
| 2[3c] | PASS，`pages-2026-12.json` 15 天、1,301 篇文章、0 個疑似 404                                          |
| 2.5   | PASS，12-16 的 404 共 5,598，無告警；phantom 從 12-15 的 104 降到 6                                   |
| 3     | PASS，`_translations.json` 15,634 筆                                                                  |
| 4     | PASS，孢子 172 支、0 警告                                                                             |
| 5     | PASS，dashboard-i18n 重生                                                                             |
| 6     | PASS，免疫 58（漂移），最大缺口 review_coverage 13.6（昨天 15.6）                                     |
| 6.5   | PASS，fork-census registry 更新（17 forks、3 active）                                                 |
| 6.6   | PASS，dashboard-status 18 條 routine（12 運作、2 降級、4 停用）                                       |
| 7     | PASS，prebuild 完成                                                                                   |
| 8-9   | PASS，⭐1305 🍴200 👥87 📄1453                                                                        |
| 10    | PASS，最新建置 227 秒、每頁 23 ms；newsroom 上板 235 篇；預設分享圖 13 張因文章數變了重畫             |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-17，過期清單是空的，catch≠fix 不觸發 |
| 12    | PASS，孢子資料 0 錯 0 警告                                                                            |
| 13    | PASS，sporeLinks 無變動                                                                               |
| 14    | PASS，reports/INDEX 876 行                                                                            |

GA 28 天（11-20〜12-18）疑似自動化佔瀏覽 31.2%、活躍使用者 39.5%。SC 24 小時（12-16）曝光 189,020。

刷新後快照：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫100 👁️90 🌐88，文章 1,453，近 7 天 +199、30 天 +456，人工審閱 13.5%。

## 文章數跳 144、語言分數掉 4 分

文章數從 1,309 跳到 1,453，是 12-17 上午合併的 idlccp1984 投稿第一次被早班量到（昨天的刷新跑在合併之前）。同一批 144 篇在今天凌晨被心跳班列進暫不翻清單，所以語言分數從 92 掉到 88、人工審閱比從 15% 掉到 13.5%。這是那個決定的預期代價，不是產線出錯；等查核把篇目移出清單、babel 補上譯文，分數會自己回來。讀到 🌐88 的下一班不必追。

## 排程 dump

`list_scheduled_tasks` 直讀 18 條，`routine-live-normalize.py` 落檔 14 enabled、4 disabled，launchd 接手 8 條，dashboard-alerts 與 dashboard-status 依新 dump 重生。`routine-sync-check.py` 的 drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`（排程待哲宇建，OBSERVER-QUEUE #116）。

一個做法要照實寫：這次 MCP 的回傳在 session 裡，我是把它轉寫成 JSON 檔再餵給工具，task 的 description 欄沿用昨天 dump 的字串（逐條比對過開頭一致，05:38 routine-sync 也報零漂移）。launchd 那八條本來就由工具覆寫。若之後有人改了 Desktop 端的 description，這種轉寫會把舊字串帶進去；比較穩的做法是讓 session 直接把原始回傳寫進檔案，不經手抄（REFLEXES #93 的形狀）。

## 資料台灣過期指標

本 routine 的交接點名兩個出處，今天都讀了：

- `rd-gdp`：國科會頁面呈現的是 113 年全國科技動態調查（更新日 2025-10-31），沒有 114 年版。查過，未發布。
- `meat-per-capita`：農業部那個網址是一份 PDF，檔案最後存檔 2025-12-05，網址沒有換新版。這台機器沒有 PDF 文字工具（無 pdftotext、pypdf），表格內容沒讀到；只能說那個網址還是一年前的檔。查過，未發現新一期。

其餘六個：溫室氣體與文化部三個 12-17 查過未發布，健保與配偶兩個需要下載試算表，仍留給有人在場的班。燈留著。

## Handoff 三態

繼承 `2026-12-17-060815-twmd-data-refresh-am.md`：

- [x] ~~打撈 41 篇孤兒譯文~~ retired by `2026-12-17-083553-twmd-maintainer-daily`：已打撈（隨 babel commit 收走）
- [x] ~~`cf-404-phantom-2026-12-15` 打撈完應自己滅~~ retired by 本班：12-16 phantom 6 次，告警清單已無這條
- [x] ~~`data-hub-stale` 的 `meat-per-capita`、`rd-gdp` 兩個出處還沒讀成~~ retired by 本班：兩個都查過未發布（肉類那份 PDF 內文沒讀到，見上）
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`，延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，`spouses-new-residents`、`nhi-coverage`，延續）兩份都要下載試算表
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天又走 `--no-sync`，沒有新證據
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機連五天綠
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，wake-context 載入面，LESSONS §Defer ship-queue，延續）分級輸出仍待決
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下

本班新增：

- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面）排程 dump 目前靠 session 把 MCP 回傳轉寫成檔；description 等欄可能帶舊字串，候選是讓工具接受「沒有 description 就沿用 Desktop mirror 的 SKILL.md frontmatter」或提供直寫入口
- [ ] pending（收件席位：下一班 `twmd-data-refresh-am` 或有人在場的班，`meat-per-capita`）需要能讀 PDF 的環境確認農業部檔案的最新年份；或找到 HTML 版的糧食平衡表

## 收官 checklist

| 檢查項                       | 狀態                                                 |
| ---------------------------- | ---------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                   |
| Handoff 三態已審視           | ✅                                                   |
| 甦醒讀到 sentinel            | ✅ 11/11 段                                          |
| Step 11 freshness            | ✅ 零過期，無 generator 要補接                       |
| diary / evolve               | 未寫：反芻留在本檔 Beat 5；本班沒 ship 內容          |
| commit 範圍                  | 沿用昨天刷新的檔案集，加分享圖與 `src/i18n` 統計字樣 |

## Beat 5 反芻

甦醒時讀到的快照是 1,309 篇、語言 92，刷新後變 1,453、語言 88。數字一夜之間朝兩個方向動，最省事的讀法是「多了文章、壞了翻譯」。翻回凌晨的心跳紀錄才看到兩件事是同一個決定：144 篇先進庫、先不翻。分數掉下來，是那個決定照設計在起作用。

一個儀表板的讀數，有時記錄的是一個有意的選擇。讀的人需要知道選擇的存在，才不會去修它。

🧬

---

_v1.0 | 2026-12-18_
_session twmd-data-refresh-am — 每日資料刷新_
_誕生原因：排程 06:00 早班_
_核心洞察：分數下降可能是一個有意決定的代價，先查決定再追原因_
