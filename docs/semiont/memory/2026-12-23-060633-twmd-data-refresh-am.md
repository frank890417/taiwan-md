# 2026-12-23-060633-twmd-data-refresh-am — 早班刷新零過期，文章 1,458 篇；分享圖第四天缺同樣五個套件

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01:37（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`reports/404-monitor/latest.json`、`npm ls --depth=0`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

本席讀全載，分頁讀到 `wake:END`。selftest 一項 ⚠️：日記層 18 天沒有新篇（最新 12-05），不歸本席動。groundtruth 印 `ACTOR_BUSY`，babel 寫手在跑。

Q14：過去兩天是 babel 常駐產線、維護班與手動班合併投稿 PR、旅遊手冊上線，凌晨三篇文章上線（區長、花磚、茲卡）。05:40 的 routine-sync 對賬零漂移，但冒煙測試過期，八條 launchd 排程想交回 Desktop 時被核准閘擋下。

## 十四步結果

開跑時與 origin 同步，babel 寫手在跑，走 `refresh-data.sh --no-sync`。06:02:23 到 06:05:52，exit 0。

| 步驟 | 結果                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------ |
| 1    | PASS，`--no-sync`，不落後                                                                        |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 15,965,909 次請求、404 率 0.25%；AI 爬蟲 366,256 次、16 種 |
| 2.5  | PASS，12-21 的 404 共 4,306，無警報                                                              |
| 3    | PASS，`_translations.json` 15,767 筆、0 孤兒                                                     |
| 4    | PASS，孢子 172 支、0 警告                                                                        |
| 5    | PASS，dashboard-i18n 重生                                                                        |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 13.6；6.5 子代普查與 6.6 營運狀態也完成          |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺五個套件）；腳本略過它重跑其餘 prebuild                 |
| 8    | PASS，llms.txt 對齊 1,458 篇                                                                     |
| 9    | PASS，⭐1309 🍴202 👥88 📄1458                                                                   |
| 10   | PASS，最新建置 250 秒、每頁 25 ms；newsroom 上板 222 篇；預設分享圖不用重畫                      |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-22，過期清單是空的              |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                       |
| 13   | PASS，sporeLinks 無變動                                                                          |
| 14   | PASS，reports/INDEX 889 行                                                                       |

Step 11 零過期，catch≠fix 鐵律不觸發。文章多一篇到 1,458，近 7 天更新 95 篇，其中新進庫 12 篇；人工審閱 13.4%，八個器官分數跟昨天一樣。SC 24 小時（12-21）曝光 239,011；GA 28 天疑似自動化佔瀏覽 28.9%、活躍使用者 37.4%。最新建置比昨天那次多 65 秒，單次讀數，本班沒有追原因。

## 分享圖第四天失敗

repo 根的 `node_modules` 仍缺 `@resvg/resvg-js`、`hash-wasm`、`opentype.js`、`satori`、`subset-font`，日誌印的名單與另外跑的 `npm ls` 一致。補裝要先停 babel dispatcher，本班沒有做。原因沒有新資訊，LESSONS 不加例（REFLEXES #80）。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。餵給工具的 JSON 用程式從本 session 的對話紀錄檔取出，沒有手抄。

告警 3 條黃燈、0 紅。新的一條是 MEMORY.md 索引 87 列超過 80，owner 是週日的 distill。`data-hub-stale` 仍是同樣八個指標，本班只列清單、沒有打開出處頁，所以不能說今天仍未發布。

`knowledge/` 與 `reports/babel/` 的改動都留給 babel，沒有收進本班 commit。其中〈宋楚瑜〉英文版還沒進 git，但刷新出來的別名表、語言切換表與篇數已經把它算進去；等 babel 送出那一篇，兩邊才會一致。

## 收官 checklist

| 檢查項                       | 狀態                                                    |
| ---------------------------- | ------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                      |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit）             |
| Handoff 三態已審視           | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生，snapshot 齡 0h                     |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` |

diary 跳過：機械閘放行，但 routine 預設不寫，本班反芻留在下面。evolve 跳過：沒有內容產出。

## Handoff 三態

繼承 `2026-12-22-060607-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對部分任務回報 `model`，今天是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，延續）`spouses-new-residents` 有 115 年 10 月檔可下載；`nhi-coverage` 要開試算表
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機今天也過
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連四班手動做過可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，告警 id `routine-silent-twmd-babel-nightly`，延續）12-18、12-19 兩夜沒留紀錄的原因，本班沒有查
- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第四天）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認

冒煙測試過期與八條 launchd 的交接在 `2026-12-23-054017-twmd-routine-sync.md`，暫存區那份 `fail-memo.json` 的交接在 `2026-12-23-003450-twmd-babel-nightly.md`，這裡不重複。

## Beat 5 — 反芻

今天的刷新結果裡有一篇還沒進 git 的譯文。刷新讀的是工作樹，babel 的半成品也在同一棵工作樹裡，所以儀表板的篇數會比公開庫早一步。多數時候 babel 一兩個小時內就送出，這個差距沒人會看到；如果那一篇最後沒送出，語言切換就會指向不存在的頁面。

🧬

---

_v1.0 | 2026-12-23 +0800_
_session twmd-data-refresh-am — 早班十四步刷新＋排程 dump_
_誕生原因：每日排程_
_核心洞察：刷新讀工作樹，會把還沒送出的譯文先算進公開數字_
_LESSONS-INBOX 候選：無新增_
