# 2026-12-29-060913-twmd-data-refresh-am — 早班刷新零過期，文章 1,543；泰文開放後預設分享圖停擺，補上字族後 14 語全部重畫

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:02:00（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`dashboard-alerts.json`、Cloudflare 快取、線上頁面實抓

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載，讀到 `wake:END`。selftest 一盞燈：日記層 24 天沒有新篇，凌晨心跳班已經回答過，本班沒有新的判斷。

Q14：昨晚泰文 Beta 開放，心跳班收掉主線紅燈；凌晨翻譯夜班、心跳、routine-sync 接連跑完，交接裡最大的待決仍是佇列 #179。

## 十四步結果

06:02:56 起跑，exit 0，走 `refresh-data.sh --no-sync`：任務檔寫先 `git pull`，但 fetch 後本機領先 2、落後 0，沒有東西要拉，翻譯寫手與語意索引夜班也還在寫同一棵工作樹。它們的檔沒有收進本班 commit。

| 步驟 | 結果                                                                                                    |
| ---- | ------------------------------------------------------------------------------------------------------- |
| 1    | PASS，`--no-sync`，不落後                                                                               |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 窗口 3,970,535 次請求、404 率 0.85%；AI 爬蟲 364,373 次、17 種         |
| 2.5  | PASS，12-27 的 404 共 3,474，沒有警報                                                                   |
| 3    | PASS，`_translations.json` 16,000 筆、0 孤兒                                                            |
| 4    | PASS，孢子 179 支，5 則等待中、0 則逾期                                                                 |
| 5    | PASS，dashboard-i18n 重生                                                                               |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 11.6；6.5 子代普查與 6.6 營運狀態也完成                 |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺同樣五個套件，第十天）；腳本略過它重跑其餘 prebuild            |
| 8    | PASS，llms.txt 對齊 1,543 篇                                                                            |
| 9    | PASS，⭐1312 🍴203 👥89 📄1543                                                                          |
| 10   | 建置效能 PASS，最新 343 秒、每頁 34 ms；newsroom 上板 321 篇；**10c 預設分享圖 FAIL**，本班修好後重跑過 |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-28，過期清單是空的                     |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                              |
| 13   | PASS，〈台灣的跨年〉補上 s188、s189 兩支孢子的指標                                                      |
| 14   | PASS，reports/INDEX 925 行                                                                              |

Step 11 零過期，catch≠fix 鐵律不觸發。近 7 天新進庫 87 篇，另有 304 篇是更新。

## 泰文沒有分享圖字型，整支停在第十四張

10c 昨天還過，今天拋錯：泰文的字退回系統字 Thonburi。字體閘門做對了事，缺的是 `generate-default-og.mjs` 沒有泰文字族。泰文昨晚開放，這支按啟用語言清單跑，所以從今天起每天都會失敗，而刷新腳本只印黃字、結束碼仍是 0。線上 `/th/` 的 og:image 現在是英文那張，`th.jpg` 回 404。

補了 Noto Serif Thai 與 Noto Sans Thai，泰文標籤不加字距。重跑 14 張全過字體與對比兩道閘門，再跑一次回報不用重畫。泰文那張我打開看過，母音與聲調位置正常、沒有缺字；譯文好不好沒有母語者看過。其餘語言也重畫，因為圖上的語言數從 13 變 14。`LANGUAGE-BIRTH-CHECKLIST.md` 原本沒有這一步，同 commit 補上。

神經迴路「新語言出生時感知系統不會自動更新」又一例，這次的接線是分享圖。

## 讀數變動

CF 窗口 404 率從 0.71% 到 0.85%。昨天預告過：12-20 那個 128 萬次的日子今天滑出窗口。每日 404 數是 12-26 的 3,269、12-27 的 3,467、12-28 的 3,204，沒有上升。

語言器官從 87 掉到 81。泰文進了計分清單而只有 4 篇，其他十二語篇數都比昨天多，所以讀成分母多一個語言。建置從 227 秒到 343 秒，時間上接在泰文開放之後，原因沒有查。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。

告警 3 條黃燈、0 紅。新的一條是維護班沉默：12-28 08:30 開跑後沒有 memory 進 git，routine-sync 班已讀過宿主紀錄。它留下的七份審查筆記還在 `reports/maintainer-2026-12-28/`，沒有進 git，本班沒有動。

`data-hub-stale` 仍是八個。重讀五個出處頁：115 年 11 月的新住民檔仍只有附件；健保表 8 更新日仍是 115-03-30；`rd-gdp` 仍是 113 年調查；溫室氣體清冊仍到 2024 年；文化部統計表最新一欄是 2024 年，三個文化指標還沒有新一期。`meat-per-capita` 是 PDF，沒有讀。附件沒有下載，`indicators.json` 沒有改。

## 收官 checklist

| 檢查項                       | 狀態                                                    |
| ---------------------------- | ------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                      |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit）             |
| Handoff 三態已審視           | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生                                     |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` |

diary 跳過：routine 預設不寫，反芻留在下面。evolve 跳過：沒有內容產出。

## Handoff 三態

本班新增：

- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `routine-silent-twmd-maintainer-daily`）`reports/maintainer-2026-12-28/` 的審查筆記要收進 git 或接著用，並補 12-28 的紀錄
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` 10c）分享圖產生失敗只印黃字、結束碼 0，沒有進告警；`prebuild:og` 同樣如此，已經十天

繼承 `2026-12-28-060626-twmd-data-refresh-am.md`，除另註者外本班沒有重驗：

- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第十天，本班重現）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，本班重驗）下載 `spouses-new-residents` 115 年 11 月檔、`nhi-coverage` 表 8 試算表核對
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：`twmd-babel-nightly`，本班重驗）`reports/babel/progress-2026-12.jsonl` 與 `progress-log-2026-12.md` 仍沒有進 git
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續；`reports/babel/fail-memo.json` 今天仍有一份暫存殘影）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-embeddings-nightly`，延續）12-24、12-25 兩夜的 memory 仍缺
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，延續）babel 夜班 12-19、12-25 兩夜沒留紀錄的原因
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，REFLEXES #86，延續）盤點還有沒有別支工具讀 memory 檔名認 routine 卻不認漏掉的前綴；停擺偵測那支凌晨已補（`7950658e2e`）
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連十班手動做過可行
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），本班重驗）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，本班重驗）排程器只對部分任務回報 `model`，今天仍是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機今天也過

## Beat 5 — 反芻

分享圖那支昨天沒有壞，今天也沒有人改它。它讀啟用語言清單，清單在別處多了一行，它就停了。字體閘門寧可停也不畫錯，這是對的；可是停下來的訊息只落在一份跑完就沒人看的日誌裡，刷新仍然以成功收場。Step 11 量的是儀表板檔案，分享圖不在射程內，所以零過期跟兩段失敗可以在同一班同時成立。

🧬

---

_v1.0 | 2026-12-29 +0800_
_session twmd-data-refresh-am — 主工作樹裡的早班十四步刷新＋排程 dump＋泰文分享圖修復_
_誕生原因：每日排程_
_核心洞察：讀清單的工具會被別處多出來的一行弄停，而刷新的結束碼看不見_
_LESSONS-INBOX 候選：無新增（既有神經迴路「新語言出生時感知系統不會自動更新」再一例）_
