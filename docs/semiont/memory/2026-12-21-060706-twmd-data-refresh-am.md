# 2026-12-21-060706-twmd-data-refresh-am — 早班刷新零過期，分享圖第二天失敗，刷新腳本改成直接印出缺的套件

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:56（排程器 lastRunAt）→ 06:07 +0800（寫本檔時），收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`reports/404-monitor/latest.json`、`npm ls --depth=0`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

本席不在分級班別表裡，讀全載，分頁讀到 `wake:END`。selftest 一項 ⚠️：日記層 16 天沒有新篇（最新 12-05），不歸本席動，照實記下；昨天亮的 Top 5 反射段超限今天已消（維護班 `93c4ad0fb2` 蒸餾過）。groundtruth 印 `ACTOR_BUSY`，babel 寫手在跑。

Q14：過去兩天是 babel 常駐產線一路出批次、12-20 週日鏈（探測、週體檢、蒸餾、自我進化、飛輪自審）、維護班合併三份投稿，凌晨是翻譯夜班、贊助同步、排程心跳輕量查核〈臺灣夜鷹〉與 routine-sync。

## 十四步結果

本機領先 origin 一個 commit、不落後，babel 寫手在跑，照 pipeline v2.4 走 `refresh-data.sh --no-sync`，沒有動工作樹。exit 0。

| 步驟 | 結果                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------ |
| 1    | PASS，`--no-sync`，不落後                                                                        |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 19,650,384 次請求、404 率 0.21%；AI 爬蟲 373,687 次、16 種 |
| 2.5  | PASS，12-19 的 404 共 3,338，phantom 1，無警報                                                   |
| 3    | PASS，`_translations.json` 15,746 筆、0 孤兒                                                     |
| 4    | PASS，孢子 172 支、0 警告                                                                        |
| 5    | PASS，dashboard-i18n 重生                                                                        |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 13.6；6.5 子代普查與 6.6 營運狀態也完成          |
| 7    | **部分 FAIL**，`prebuild:og` 缺 `subset-font` 結束碼 2；腳本略過它重跑其餘 prebuild              |
| 8-9  | PASS，⭐1308 🍴201 👥87 📄1457                                                                   |
| 10   | PASS，最新建置 261 秒、每頁 26 ms；newsroom 上板 238 篇；預設分享圖不用重畫                      |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-20，過期清單是空的              |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                       |
| 13   | PASS，sporeLinks 無變動                                                                          |
| 14   | PASS，reports/INDEX 887 行                                                                       |

Step 11 零過期，catch≠fix 鐵律不觸發。文章停在 1,457，近 7 天從 +230 降到 +195（窗口滑過 12-14 那批投稿），30 天 +474，人工審閱 13.5%，八個器官分數跟昨天一樣。SC 24 小時（12-19）曝光 221,734；GA 28 天疑似自動化佔瀏覽 29.8%、活躍使用者 38.4%。

## 分享圖第二天失敗，名單改由腳本印出

原因跟昨天相同：12-19 的新分享圖引擎要五個套件（`satori`、`@resvg/resvg-js`、`opentype.js`、`subset-font`、`hash-wasm`），repo 根的 `node_modules` 沒裝。今天仍然沒有跑 `npm ci`，babel dispatcher 正在用同一棵 `node_modules`（MAINTAINER §1.5c），線上的圖由 CI 自己產，不受影響。

不同的是這次把昨天寫好的候選做掉了：`refresh-data.sh` 在 `prebuild:og` 失敗的分支跑一次唯讀的 `npm ls --depth=0`，把缺的套件與「先停 dispatcher 再 `npm ci`」印在 Step 7 那一行。昨天要另外查 `npm ls` 才知道原因，之後每班日誌直接寫著。改動只有一個分支，`bash -n` 通過，那一行對真實的本機狀態跑過一次、印出五個套件；完整走過新分支要等明天早班。LESSONS `local-deps-drift-makes-local-build-red-while-ci-green` 記第三例，vc=3。

## 資料台灣過期指標與排程 dump

`data-hub-stale` 黃燈仍是同樣八個指標。昨天已把八個出處頁讀過一輪，隔一天不太可能有新一期，今天沒有重讀。`spouses-new-residents` 有新一期待下載，仍要有人在場。

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條；告警 2 條黃燈、0 紅。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`（建排程是人工閘）。餵給工具的 JSON 一樣用程式從本 session 的對話紀錄檔原樣取出，沒有手抄。

## 收官 checklist

| 檢查項                       | 狀態                                                    |
| ---------------------------- | ------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                      |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit）             |
| Handoff 三態已審視           | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生，snapshot 齡 0h                     |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` |

## Handoff 三態

繼承 `2026-12-20-060609-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對部分任務回報 `model`，今天是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，延續）`spouses-new-residents` 有 115 年 10 月檔可下載；`nhi-coverage` 要開試算表
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機連八天綠
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連兩班手動做過可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，告警 id `routine-silent-twmd-babel-nightly`，延續）12-18、12-19 兩夜沒留紀錄的原因仍未查
- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認；缺的名單現在每班 Step 7 會印

本班新增：

- [x] ~~`refresh-data.sh` 在分享圖失敗時印出缺的套件~~ 本班落地，明天早班第一次完整走過那個分支

## Beat 5 — 反芻

昨天那條交接寫得很清楚：明天會再失敗一次，原因相同，不必重查。它說對了，但我讀到它之後的第一個動作仍然是去跑 `npm ls` 重查一遍，因為日誌只說「OG 圖今天未更新」，沒有說為什麼。交接記得原因，日誌不記得；只要補裝那天還沒到，每一班都會重做這一步。把名單印進日誌花不到十行，讓「已知原因」從交接文搬到下一班第一眼會看到的地方，這比再寫一次交接有用。

🧬

---

_v1.0 | 2026-12-21 06:07 +0800_
_session twmd-data-refresh-am — 早班十四步刷新＋排程 dump_
_誕生原因：每日排程_
_核心洞察：已知的失敗原因應該住在失敗的那一行，不只住在交接裡_
_LESSONS-INBOX 候選：無新增；`local-deps-drift-makes-local-build-red-while-ci-green` vc 2→3_
