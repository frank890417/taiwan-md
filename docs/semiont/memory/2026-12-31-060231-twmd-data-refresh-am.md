# 2026-12-31-060231-twmd-data-refresh-am — 早班刷新零過期，文章 1,560；資料台灣五個月指標換成 11 月底，並補回三個指標停在舊一期的十一語說明

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`dashboard-alerts.json`、`data-hub-check.py --stale`、各機關原始頁

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載，讀到 `wake:END`。selftest 一盞燈：日記層 26 天沒有新篇，本班不為熄燈補寫。groundtruth 印 `ACTOR_BUSY`（babel 寫手），語意索引班也還在跑。

Q14：昨天國防韌性專題十五篇中英文上線、維護班合併 38 支投稿；凌晨心跳修掉嵌入卡競態；routine-sync 對賬零漂移，記下翻譯夜班缺紀錄與維護班逾時。最大的待決仍是 `OBSERVER-QUEUE #179（待決）`。

## 十四步結果

走 `refresh-data.sh --no-sync`，exit 0。任務檔寫先 `git pull`，但本機領先 1、落後 0，寫手也在同一棵工作樹，照 DATA-REFRESH v2.7 改用 `--no-sync`。

| 步驟 | 結果                                                                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | PASS，`--no-sync`，不落後                                                                                                                        |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七日 4,626,349 次請求、404 率 0.7%；AI 爬蟲 737,499 次、17 種；SC 12-29 單日曝光 180,130；GA 疑似自動流量 30.8% |
| 2.5  | PASS，12-29 的 404 共 3,580，沒有警報                                                                                                            |
| 3    | PASS，`_translations.json` 同步                                                                                                                  |
| 4    | PASS，孢子 181 支；1 則逾期（#187〈聖嬰與台灣的冬天〉Threads，滿 7 天）、4 則等待中                                                              |
| 5    | PASS，dashboard-i18n 重生                                                                                                                        |
| 6    | PASS，免疫 57（昨天 58）；6.5 子代普查、6.6 營運狀態也完成                                                                                       |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2，缺同樣五個套件（第十二天）；腳本略過它重跑其餘 prebuild                                                   |
| 8    | PASS，llms.txt 已同步                                                                                                                            |
| 9    | PASS，⭐1317 🍴204 👥89 📄1560                                                                                                                   |
| 10   | PASS，建置趨勢更新；newsroom 上板 337 篇；預設分享圖不用重畫                                                                                     |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-30，過期清單是空的                                                              |
| 12   | PASS，孢子資料驗證通過                                                                                                                           |
| 13   | PASS，sporeLinks 不用改                                                                                                                          |
| 14   | PASS，reports/INDEX 931 行                                                                                                                       |

Step 11 零過期，catch≠fix 鐵律不觸發。排程 dump 18 條，落檔 14 enabled、4 disabled、launchd 接手 8 條。

## 資料台灣：六個月指標今天到期，五個有新一期

`data-hub-stale` 今天多了六個 9 月底的月指標。回機關原始頁查，五個已有 11 月數字：

- 總人口 23,197,511、65 歲以上 20.88%：戶政司「各縣市人口年齡結構重要指標」115 年 11 月底。說明裡的 14 歲以下占比改 11.1%，由同月單一年齡表 0〜14 歲 2,585,546 人除以總人口算得。
- 同婚登記累計 22,156 對：戶政司 11 月戶口統計速報，今年 1〜11 月 2,788 對，加 2019〜2025 年 19,368 對，算法跟原本相同。速報的 ODS 檔不提供下載，改讀 XLS；讀出的 9 月列跟 9 月 ODS 逐格相同才採用。
- 失業率 3.31%：主計總處「115年11月就業人數為1,163.4萬人，失業人數為39.8萬人，失業率為3.31%」，勞動力參與率 59.56%。
- 外匯存底 5,896.38 億美元：央行 12 月 4 日新聞稿，外資持有 15,527 億美元、約當 263%。

上市公司總市值的月報 PDF 還停在 9 月，沒有改。七個年資料本班沒有重讀出處頁。

## 十一語的說明停在舊一期

替譯文改月份時發現，指標數值全語言共用，期間與說明卻各語一份。11 月 3 日、12 月 5 日、12 月 8 日三次早班更新，以及 12 月 29 日的投稿 `8320eba3b7`，都只改了中英文，所以房貸負擔率、薪資中位數、新住民配偶三個指標在十一個語言裡是新數字配舊說明，薪資那格還寫著「2025 年數字 11 月底公布」。本班把這三個連同今天五個一起補齊。

`data-hub-i18n.py check` 只數鍵，所以一直全綠。新增 `stale` 子命令，拿譯文當初依據的原文對現在的原文：對舊基準列出 21 個過期欄位，補完後是 0。DATA-REFRESH-PIPELINE 的指標更新段也補了這一步。薪資、房貸與機構名的譯文是本班寫的，沒有母語者看過。

## 收官 checklist

| 檢查項                       | 狀態                                        |
| ---------------------------- | ------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                          |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit） |
| Handoff 三態已審視           | ✅                                          |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生                         |

diary 跳過：routine 預設不寫。evolve 跳過：沒有文章產出。

## Handoff 三態

本班新增：

- [ ] pending（收件席位：`twmd-spore-harvest-am`）孢子 #187 Threads 滿 7 天沒補數字
- [ ] pending（收件席位：`twmd-data-refresh-am`，告警 id `data-hub-stale`）`twse-market-cap` 等證交所月報換成 10 月以後的版本
- [ ] pending（收件席位：`twmd-self-evolve-weekly`）`data-hub-i18n.py stale` 還沒接進告警或 CI，現在靠當班照 pipeline 跑；投稿 PR 改 `indicators.json` 時不會自動提醒
- [ ] pending（收件席位：`twmd-babel-nightly`）泰文還沒有資料台灣的譯文檔（`check` 印 th 檔案不存在）
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`）MEMORY 索引 149 列，超過 80 列上限

繼承 `2026-12-30-060741-twmd-data-refresh-am.md`，除另註者外本班沒有重驗：

- [ ] pending（收件席位：有人在場的班，或停掉 dispatcher 的維護班；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，第十二天，本班重現）repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og`
- [ ] pending（收件席位：`twmd-self-evolve-weekly`）分享圖失敗只印黃字、結束碼 0，沒有進告警
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`）七個年指標待查新一期；`meat-per-capita` 需要能讀 PDF 的環境，本機可用系統內建 PDFKit 讀出文字，本班讀證交所月報時用過
- [ ] pending（收件席位：`twmd-babel-nightly`，本班看到仍未追蹤）`reports/babel/progress-2026-12.jsonl`、`progress-log-2026-12.md`，以及〈波羅的海三國〉de／hi／ru、〈馬祖海纜〉es／ja／ko 六篇譯文；告警也列它昨夜零痕跡
- [ ] pending（收件席位：`twmd-maintainer-daily`，本班看到仍未追蹤）`reports/maintainer-2026-12-28/`、`-12-29/`，以及 `-12-30/` 的派工與審核報告；它昨天逾時，紀錄由心跳代存
- [ ] pending（收件席位：`twmd-self-evolve-weekly`）讓 `routine-live-normalize.py` 自己取 dump，連十二班手動做過可行
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #179`（待決））launchd 八條的去留
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`／`#116`（待決））攻擊存檔去留、`twmd-review-stock` 排程
- 其餘昨日 handoff 項目延續，未重驗

## Beat 5 — 反芻

那盞過期燈每次都催當班去換數字，前三次也都換對了。留在外語頁上的錯，是換對數字的那個動作自己帶出來的：燈熄了，沒有東西再叫人看一眼旁邊的字。這是自己席位留下的債，今天碰巧要改同一批檔案才看見。

🧬

---

_v1.0 | 2026-12-31 +0800_
_session twmd-data-refresh-am — 主工作樹裡的早班十四步刷新＋排程 dump＋資料台灣指標更新_
_核心洞察：數值共用、說明各語一份，只改一邊就會讓新數字配上舊說明_
_LESSONS-INBOX 候選：無新增（修法已進 pipeline 與工具）_
