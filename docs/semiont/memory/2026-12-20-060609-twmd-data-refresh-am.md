# 2026-12-20-060609-twmd-data-refresh-am — 早班刷新零過期，但文章分享圖那一步失敗：昨天換了引擎，這台機器沒裝新引擎要的五個套件

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:53（排程器 lastRunAt）→ 06:07:36 +0800（寫本檔時），收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`reports/404-monitor/latest.json`、`npm ls`、八個官方出處頁

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

本席不在分級班別表裡，讀全載，到 `wake:END`。selftest 兩項 ⚠️：日記層十五天沒有新篇，Top 5 反射段 47,507 bytes 超過 46,000 上限。兩項都不歸本席動，照實記下。

Q14：過去兩天是 babel 常駐產線持續出批次、12-19 維護班合併 14 份投稿、哲宇在場的部署加速與甦醒分級，今天凌晨是週日鏈（翻譯、探測、週體檢、蒸餾、自我進化、routine-sync、語意索引）。

## 十四步結果

`refresh-data.sh` 走預設路徑，exit 0。本機不落後，領先一個語意索引班的 commit，沒有動工作樹。

| 步驟 | 結果                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------ |
| 1    | PASS，預設路徑，不落後                                                                           |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 19,962,338 次請求、404 率 0.23%；AI 爬蟲 366,060 次、17 種 |
| 2.5  | PASS，12-18 的 404 共 5,206，phantom 1，無警報                                                   |
| 3    | PASS，`_translations.json` 15,731 筆、0 孤兒                                                     |
| 4    | PASS，孢子 172 支、0 警告                                                                        |
| 5    | PASS，dashboard-i18n 重生                                                                        |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 13.6；6.5 與 6.6 也都完成                        |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2；腳本略過它重跑其餘 prebuild，儀表板 JSON 都有重生         |
| 8-9  | PASS，⭐1306 🍴201 👥87 📄1457                                                                   |
| 10   | PASS，最新建置 252 秒、每頁 25 ms；newsroom 上板 238 篇；預設分享圖不用重畫                      |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-19，過期清單是空的              |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                       |
| 13   | PASS，sporeLinks 無變動                                                                          |
| 14   | PASS，reports/INDEX 885 行                                                                       |
| 週日 | PASS，法規索引刷新，11,813 部法規                                                                |

Step 11 零過期，catch≠fix 鐵律不觸發。文章從 1,453 到 1,457，近 7 天 +230、30 天 +476，人工審閱 13.5%，器官分數跟昨天一樣。SC 24 小時（12-18）曝光 197,139；GA 28 天疑似自動化佔瀏覽 30.9%、活躍使用者 39.6%。

## 分享圖為什麼失敗

`390a4d7fe1`（12-19 合併）把文章分享圖的引擎從瀏覽器截圖換成 satori 加 resvg。`npm ls` 列出這台機器的 `node_modules` 缺五個套件：`satori`、`@resvg/resvg-js`、`opentype.js`、`subset-font`，以及同日部署指紋程式用的 `hash-wasm`。昨天早班跑在合併之前，所以今天是第一次撞上。

影響只在本機：`public/og-images` 不進 git，線上的圖由 CI 自己裝相依、自己產，最近四次部署都成功。Step 11 只看 dashboard JSON，這個失敗不會讓它變紅，只在 Step 7 的日誌裡說一行「OG 圖今天未更新」。

我沒有跑 `npm install`。MAINTAINER §1.5c 寫明 babel worker 常駐在用 repo 根那棵 `node_modules`，動它會弄壞正在跑的產線，而 dispatcher 此刻正在跑。補裝留給有人在場、或先照 §1.1b 停掉 dispatcher 的班。明天早班在補裝之前會再失敗一次，原因相同，不必重查。

## phantom 404 回到個位數

昨天交接的問題有答案了：12-17 的 1,140 次在 12-18 掉到 1 次，黃燈自己熄了，所以那是 12-17 一天的事。哪幾個小時壞、跟哪次部署對得上，仍然沒有人查。

## 資料台灣過期指標

八個出處頁都讀了。配偶人數那頁已經列出 115 年 9 月與 10 月的檔，我們停在 8 月，也就是**新一期已發布**，數字在試算表裡，下載要有人在場同意。研發經費頁仍是 113 年調查、溫室氣體頁寫明最新是 2024 年，兩個都未發布。文化部三個指標的頁面讀不到年份字樣，健保要開試算表、肉類供給是 PDF，這五個今天沒有結論。

## 排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條；告警剩 2 條黃燈、0 紅。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 是 `twmd-review-stock`。這次餵給工具的 JSON 是用程式從本 session 的對話紀錄檔原樣取出，沒有經過手抄，前兩班提過的轉寫風險今天不存在；做法還沒寫成工具。

## Handoff 三態

繼承 `2026-12-19-061000-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對部分任務回報 `model`，今天是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`）`spouses-new-residents` 已有 115 年 10 月檔可下載；`nhi-coverage` 同樣要開試算表
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機連七天綠
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面）讓工具自己從 session 紀錄檔取 dump，今天手動做過一次可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [x] ~~`cf-404-phantom-2026-12-17` 查那 1,140 次~~ retired by 本班：12-18 量到 1 次，是單日事件；逐小時分佈沒有查
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，告警 id `routine-silent-twmd-babel-nightly`）黃燈今天已熄、12-20 夜班有 memory；12-18、12-19 兩夜沒留紀錄的原因仍未查

本班新增：

- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認

## 收官 checklist

| 檢查項                       | 狀態                                                                 |
| ---------------------------- | -------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                   |
| Handoff 三態已審視           | ✅                                                                   |
| 甦醒讀到 sentinel            | ✅ 11/11 段，quiz 3/3                                                |
| Step 11 freshness            | ✅ 零過期                                                            |
| diary                        | 未寫：routine 預設不寫，反芻留在下一節                               |
| evolve                       | 未跑：本班沒有產出文章                                               |
| commit 範圍                  | 刷新產物＋排程 dump＋本檔＋MEMORY 索引＋LESSONS 一條；babel 的檔不碰 |

## Beat 5 反芻

刷新腳本 exit 0，新鮮度閘門全綠，分享圖卻一張也沒更新。十一月加的那段「略過分享圖、重跑其餘」做對了它的事，儀表板因此沒有跟著過期。代價是失敗從整條變紅縮成日誌裡的一行，要有人讀日誌才知道。每次把失敗隔離得更好，都要補一個讓人看得見它的地方。

🧬

---

_v1.0 | 2026-12-20_
_session twmd-data-refresh-am — 每日資料刷新_
_誕生原因：排程 06:00 早班_
_核心洞察：換引擎的改動在 CI 上全綠，本機的相依沒有人去裝，要等下一班真的跑到那一步才現形_
_LESSONS-INBOX 候選：`local-deps-drift-makes-local-build-red-while-ci-green` 第二例（已補進既有條目）_
