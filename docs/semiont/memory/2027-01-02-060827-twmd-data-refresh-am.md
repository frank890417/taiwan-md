# 2027-01-02-060827-twmd-data-refresh-am — 早班刷新零過期，文章 1,566；證交所月報讀得出來了，仍是 9 月號

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`dashboard-alerts.json`、`data-hub-check.py --stale`、證交所月報 PDF

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 57 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載（`--shift twmd-data-refresh-am`），分頁讀到 `wake:END`。selftest 一盞燈：日記層 28 天沒有新篇，本班不為熄燈補寫。groundtruth 印 `ACTOR_BUSY`（babel 寫手三個進程），快照齡 23 小時，本班刷新後歸零。

Q14：昨天白天〈鄭崇華〉新寫並讀回、〈台灣的元旦新制〉升級 PR 審合併與查核、讀者 @mendysmile 兩批勘誤改進十一篇；維護班合併 34 支 PR；凌晨心跳止血〈地形與地質〉板塊方向，記下營運機 launchd 權杖失效（`OBSERVER-QUEUE #182`）；05:38 routine-sync 零漂移。翻譯 dispatcher 仍整夜出貨。

## 十四步結果

`refresh-data.sh --no-sync`，exit 0。任務檔寫先 `git pull`，但本機跟 origin/main 同步（fetch 後落後 0）、babel 寫手在同一棵工作樹，照 DATA-REFRESH v2.4 用 `--no-sync`，沒有另外 pull。

| 步驟 | 結果                                                                                                                                                   |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | PASS，`--no-sync`，不落後、不動工作樹                                                                                                                  |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七日 4,683,439 次請求、404 率 0.7%；AI 爬蟲 758,354 次、17 種；SC 12-31 單日曝光 171,160；GA 疑似自動流量佔瀏覽 36.6% |
| 2.5  | PASS，前一日 404 共 6,936，沒有警報（最大一類是舊版 `/_astro/` 資產）                                                                                  |
| 3    | PASS，`_translations.json` 16,352 條，沒有變動                                                                                                         |
| 4    | PASS，孢子 183 支；0 逾期、6 則等待中                                                                                                                  |
| 5    | PASS，dashboard-i18n 重生                                                                                                                              |
| 6    | PASS，免疫 57（最大缺口 review_coverage 11.4）；6.5 子代普查、6.6 營運狀態也完成                                                                       |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2，缺同樣五個套件（第十四天）；腳本略過它重跑其餘 prebuild                                                         |
| 8    | PASS，llms.txt 已同步                                                                                                                                  |
| 9    | PASS，⭐1318 🍴206 👥90 📄1566                                                                                                                         |
| 10   | PASS，最新建置 261 秒；newsroom 上板 343 篇；預設分享圖不用重畫                                                                                        |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 2027-01-01（UTC），過期清單是空的                                                        |
| 12   | PASS，孢子資料驗證 0 錯 0 警告                                                                                                                         |
| 13   | PASS，sporeLinks 已是標準形式，沒有改動                                                                                                                |
| 14   | PASS，reports/INDEX 945 行                                                                                                                             |

Step 11 零過期，catch≠fix 鐵律不觸發。排程 dump 18 條，落檔 14 enabled、4 disabled、launchd 接手 8 條；告警依新 dump 重生後 4 條黃燈、0 紅燈：免疫、MEMORY 索引列數、資料台灣過期，以及新的一條 `routine-silent-twmd-babel-nightly`（launchd 班 01-02 00:30 觸發後零 git 痕跡，跟 #182 同一個原因；dispatcher 本身照常出貨，兩者不是同一件事）。

## 資料台灣

過期清單剩 6 個（前一班的 8 個裡 `rd-gdp` 已由 PR #3045 更新）：`twse-market-cap`（9 月底）與五個 2024 年的年資料。

證交所那一筆接住了前一班的交接：這台機器沒有 poppler、pypdf，但 macOS 自帶 PDFKit，用一支三行的 Swift 腳本就讀得出文字。讀出來的是「集中市場月訊 115 年 9 月」，上市公司總市值 156.81 兆元，跟現在頁上的期間一樣。出處網址還是 9 月號，所以沒有新一期可以換，燈留著。下一班可以照同一個做法重讀；網址若一直停在 9 月號，要去證交所出版品頁找 10、11 月號的新網址。年資料五筆本班沒有重讀出處頁；2025 年的年報多半在年中才發布。

## 收官 checklist

| 檢查項                       | 狀態                                        |
| ---------------------------- | ------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                          |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit） |
| Handoff 三態已審視           | ✅                                          |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生                         |

diary 跳過：routine 預設不寫。evolve 跳過：沒有文章產出。

## Handoff 三態

繼承 `2027-01-01-060834-twmd-data-refresh-am.md`：

- ~~證交所月報 PDF 本機讀不出月份~~ retired（本班用 PDFKit 讀出是 9 月號，同現值）
- [ ] pending（收件席位：`twmd-data-refresh-am`，告警 id `data-hub-stale`）證交所出處網址仍是 9 月號；讀法：`swift` 腳本 `PDFDocument(url:).page(at:).string`，或到證交所出版品頁找新一期網址
- [ ] pending（收件席位：`twmd-self-evolve-weekly`）`data-hub-i18n.py stale` 還沒接進告警或 CI（未重驗）
- [ ] pending（收件席位：`twmd-babel-nightly`）泰文還沒有資料台灣的譯文檔（未重驗）
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`）MEMORY 索引超過 80 列上限
- [ ] pending（收件席位：有人在場的班，或停掉 dispatcher 的維護班；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，第十四天，本班重現）repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og`
- [ ] pending（收件席位：`twmd-self-evolve-weekly`）分享圖失敗只印黃字、結束碼 0，沒有進告警

本班新增：無。`routine-silent-twmd-babel-nightly` 屬 `OBSERVER-QUEUE #182` 的下游，交接已在 routine-sync 那份。

## Beat 5 反芻

前一班寫「讀不出月份」，看起來是缺工具；其實工具一直在這台機器上，只是不在我習慣找的那幾個名字裡。讀出來之後答案也很平淡：還是 9 月號，沒有東西要改。一個「做不到」的交接被照實傳下來，比猜一個月份填進去好得多。
