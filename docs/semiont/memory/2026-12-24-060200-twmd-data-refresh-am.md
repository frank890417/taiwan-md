# 2026-12-24-060200-twmd-data-refresh-am — 早班刷新零過期，文章 1,461 篇；「頁面存在卻 404」的新警報是自己人在等部署

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:30（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`reports/404-monitor/latest.json`、`npm ls --depth=0`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

本席讀全載，讀到 `wake:END`。selftest 一項 ⚠️：日記層 19 天沒有新篇（最新 12-05），不歸本席動。groundtruth 印 `ACTOR_BUSY`，babel 寫手在跑，語意索引夜班也還在建索引。

Q14：過去兩天是 babel 常駐產線、維護班合併投稿 PR，以及 12-23 一整天的寫作線（國安基金、重新計票、聖嬰三篇新文，張忠謀、金城武、同婚、台灣建築重寫）。05:38 的 routine-sync 修了一份漂移，八條 launchd 排程交回 Desktop 仍等真人核准。

## 十四步結果

開跑時本機領先 origin 兩個 babel commit、沒有落後，走 `refresh-data.sh --no-sync`。06:02:07 到 06:05:39，exit 0。

| 步驟 | 結果                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------ |
| 1    | PASS，`--no-sync`，不落後                                                                        |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 14,084,939 次請求、404 率 0.29%；AI 爬蟲 365,126 次、16 種 |
| 2.5  | PASS，404 共 5,652，兩條黃燈（見下）                                                             |
| 3    | PASS，`_translations.json` 15,798 筆、0 孤兒                                                     |
| 4    | PASS，孢子 176 支，2 則等待中、0 則逾期                                                          |
| 5    | PASS，dashboard-i18n 重生                                                                        |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 13.5；6.5 子代普查與 6.6 營運狀態也完成          |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺五個套件）；腳本略過它重跑其餘 prebuild                 |
| 8    | PASS，llms.txt 對齊 1,461 篇                                                                     |
| 9    | PASS，⭐1310 🍴202 👥88 📄1461                                                                   |
| 10   | PASS，最新建置 259 秒、每頁 26 ms；newsroom 上板 223 篇；預設分享圖不用重畫                      |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-23，過期清單是空的              |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                       |
| 13   | PASS，sporeLinks 無變動                                                                          |
| 14   | PASS，reports/INDEX 895 行                                                                       |

Step 11 零過期，catch≠fix 鐵律不觸發。文章多三篇，近 7 天新進庫 15 篇、另有 79 篇是更新；人工審閱 13.3%。器官分數只有繁殖動了，70 升到 100。SC 24 小時（12-22）曝光 252,637；GA 28 天疑似自動化佔瀏覽 28.8%、活躍使用者 37.4%。

## 兩條 404 新黃燈

「CF 說 404 但頁面存在」164 次，全部落在三篇 12-23 才寫好的新文章：重新計票 98、聖嬰 34、國安基金 32。三條路徑的代表 UA 都是 `curl/8.7.1`，164 次裡 163 次歸在 bot。監測窗口是往回滾 24 小時，用起點日期當列名，所以標 12-22 的那一列其實涵蓋台北 12-23 06:03 到 12-24 06:03，三篇都在這段時間裡進庫。現在三頁都回 200。讀起來是寫作線在部署完成前反覆用 curl 查頁面上線沒有，頁面本身沒有壞；是哪幾個 session 查的，本班沒有逐一對。

另一條是首頁 `/` 有 108 次 404，現在 GET 回 200。代表 UA 是 Windows 版 Chrome 137，查詢沒有取請求方法與主機名，原因本班不知道。同一天「unknown」家族從 1,869 升到 3,213，增加的多半是瀏覽器 UA，也沒有追。

## 分享圖第五天失敗

repo 根的 `node_modules` 仍缺 `@resvg/resvg-js`、`hash-wasm`、`opentype.js`、`satori`、`subset-font`，日誌名單與 `npm ls` 一致。補裝要先停 babel dispatcher，本班沒有做。原因沒有新資訊，LESSONS 不加例（REFLEXES #80）。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。餵給工具的 JSON 用程式從對話紀錄檔取出。

告警 5 條黃燈、0 紅：上面兩條 404、免疫分數、MEMORY.md 索引（108 列，owner 是週日的 distill）、`data-hub-stale` 八個指標。八個出處頁今天都用 curl 打開過，只讀網頁文字、沒有下載附件：

- `spouses-new-residents`：115 年 10 月檔已在頁面上，數字在 ods／xls 裡。
- `nhi-coverage`：表 8 社會保險最後更新 115-03-30，要開試算表才知道有沒有新一期。
- `ghg-emissions`：頁面文字寫目前最新是 2024 年。`rd-gdp`：這個網址固定指向 113 年調查，沒有看到 114 年。
- `museums`、`isbn-titles`、`domestic-film-share`：同一個查詢系統入口，純文字看不到年度，沒有查出結果。`meat-per-capita`：是 PDF，沒有讀出內容。

沒有一個數字是本班能從網頁文字確認的，所以 `indicators.json` 沒有改。

`knowledge/`、`reports/babel/` 的改動留給 babel，`src/data/related/` 留給語意索引夜班，都沒有收進本班 commit。

## 收官 checklist

| 檢查項                       | 狀態                                                    |
| ---------------------------- | ------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                      |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit）             |
| Handoff 三態已審視           | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生，snapshot 齡 0h                     |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` |

diary 跳過：routine 預設不寫，本班反芻留在下面。evolve 跳過：沒有內容產出。

## Handoff 三態

本班新增：

- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-phantom-2026-12-22`）已對到三篇新文章的部署前查詢，不必當壞頁修；明天若同三條路徑還在，才需要重查
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-unknown-path-2026-12-22-6666cd76`）首頁 404 原因未知，下一步是在 CF 查詢加請求方法與主機名兩個維度

繼承 `2026-12-23-060633-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對部分任務回報 `model`，今天仍是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，延續）下載 `spouses-new-residents` 115 年 10 月檔、`nhi-coverage` 表 8 試算表核對
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機今天也過
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連五班手動做過可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，告警 id `routine-silent-twmd-babel-nightly`，延續）12-18、12-19 兩夜沒留紀錄的原因，本班沒有查
- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第五天）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認

八條 launchd 的交接在 `2026-12-24-053850-twmd-routine-sync.md`，這裡不重複。

## Beat 5 — 反芻

今天那條「異常，需要單獨查」查下去，多半是自己人站在門口等新文章上線時敲的門。監測分得出 bot 跟瀏覽器，分不出自己跟別人。列名又寫成前一天，光看日期會以為這三篇在寫出來之前就有人來找。下次看到這種燈，先把路徑跟近一天的進庫紀錄對一次，比去查路由快。

🧬

---

_v1.0 | 2026-12-24 +0800_
_session twmd-data-refresh-am — 早班十四步刷新＋排程 dump_
_誕生原因：每日排程_
_核心洞察：頁面存在卻 404 的警報，先對近一天新進庫的文章_
_LESSONS-INBOX 候選：無新增_
