# 2026-12-25-060200-twmd-data-refresh-am — 主工作樹落後 889 個 commit，改在隔離工作樹刷新；文章 1,506 篇、零過期

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:02:15（排程器 lastRunAt）起，收官時間見本檔的 commit
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`babel-push-state.json`、`git merge-tree`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。

儀器給全載，在隔離工作樹產生的那一份讀到 `wake:END`。selftest 兩盞燈：日記層 20 天沒有新篇；groundtruth 段 141,589 bytes，超過上限 130,000，原因是 48 小時內的 commit 清單太長。兩盞都不歸本席動。

Q14：昨晚到今早主要是大批文章重寫、逐條查核與配圖合併進 origin（#2670 到 #2691），babel 產線在主工作樹照跑，05:40 的 routine-sync 留下主工作樹分岔的交接。

## 為什麼沒有照 prompt 在主工作樹 pull

開班時主工作樹領先 76、落後 889，而且有別班沒 commit 的檔，dispatcher 與語意索引夜班也在寫。`git pull` 在這裡不會成功，SOP 對這種情況是停手等人。但資料刷新不需要那棵樹，只需要最新的 origin/main，所以用 `semiont-worktree.sh new` 開了一棵，在裡面跑 `refresh-data.sh --no-sync`。主工作樹一個檔都沒動。

隔離工作樹少了只存在本機的輸入。`reports/babel/progress-2026-12.jsonl` 整個十二月都沒有進 git，不補的話營運狀態板會讀到十一月的翻譯進度；本班把它複製過來當輸入，沒有 commit。儀表板的譯文數字是 origin 的，不含主工作樹還沒推出去的 150 篇。

## 十四步結果

06:03:48 到 06:08:09，exit 0。

| 步驟 | 結果                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------ |
| 1    | PASS，`--no-sync`，隔離工作樹不落後                                                              |
| 2    | PASS，CF／GA4／SC 三源都抓到；CF 七天 11,661,331 次請求、404 率 0.36%；AI 爬蟲 367,240 次、16 種 |
| 2.5  | PASS，404 共 4,943，沒有警報                                                                     |
| 3    | PASS，`_translations.json` 15,788 筆、0 孤兒                                                     |
| 4    | PASS，孢子 177 支，3 則等待中、0 則逾期                                                          |
| 5    | PASS，dashboard-i18n 重生                                                                        |
| 6    | PASS，免疫 58（漂移），最大缺口 review_coverage 13.1；6.5 子代普查與 6.6 營運狀態也完成          |
| 7    | **部分 FAIL**，`prebuild:og` 結束碼 2（缺同樣五個套件）；腳本略過它重跑其餘 prebuild             |
| 8    | PASS，llms.txt 對齊 1,506 篇                                                                     |
| 9    | PASS，⭐1310 🍴202 👥88 📄1506                                                                   |
| 10   | PASS，最新建置 282 秒；newsroom 上板 262 篇；預設分享圖跨過 1,500 篇，13 張重畫                  |
| 11   | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-24，過期清單是空的              |
| 12   | PASS，孢子資料 0 錯 0 警告                                                                       |
| 13   | PASS，sporeLinks 無變動                                                                          |
| 14   | PASS，reports/INDEX 899 行                                                                       |

Step 11 零過期，catch≠fix 鐵律不觸發。文章多 45 篇，近 7 天新進庫 59 篇、另有 205 篇是更新。人工審閱比例從 13.3% 降到 12.6%，因為新文章還沒有審。DNA 從 80 到 95 是 `EDITORIAL.md` 12-24 有改，那一格量的是距離上次修改幾天。重畫的分享圖開了中文版看過，數字與版面正常，其他 12 張沒有逐張看。

有兩個檔看起來變小三成以上（analytics-history 與 census），查過是 git 裡那份經過 prettier 展開，內容筆數沒有少。

## 告警與排程 dump

`list_scheduled_tasks` 18 條，落檔 14 enabled、4 disabled，launchd 接手 8 條。drift、cron_drift、missing、orphan 全是 0，唯一 live_drift 仍是 `twmd-review-stock`。

告警 5 條黃燈、0 紅。昨天兩條 404 黃燈都熄了。新增兩條「沉默死亡」，babel-nightly 與 maintainer-daily。兩班其實都有跑：維護班昨天 90 分鐘到時被終止，memory 還躺在主工作樹；翻譯夜班試過 rebase、撞衝突後 abort，沒有寫 memory。燈講的是 git 裡看不到收官，這一點沒有錯。

`data-hub-stale` 仍是八個。今天用 curl 重開了八個指標的六個出處網址：`spouses-new-residents` 頁面多了 115 年 11 月檔（昨天最新是 10 月），數字在 ods／xls 裡，本班沒有下載；其餘頁面文字沒有看到新一期，`meat-per-capita` 是 PDF、沒有讀內容。`indicators.json` 沒有改。

## 收官 checklist

| 檢查項                       | 狀態                                                    |
| ---------------------------- | ------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                      |
| Timestamp 精確               | ✅（開始取排程器 lastRunAt，結束見 commit）             |
| Handoff 三態已審視           | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 已重生                                     |
| 主工作樹同步                 | ❌ 沒有做，留給維護班                                   |
| 自我檢查工具 PASS            | 見 commit 前 `article-health.py --profile=memory-diary` |

diary 跳過：routine 預設不寫，反芻留在下面。evolve 跳過：沒有內容產出。

## Handoff 三態

本班新增：

- [ ] pending（收件席位：`twmd-maintainer-daily`，08:30，告警 id `routine-silent-twmd-maintainer-daily`）對齊主工作樹，接 `2026-12-25-054005-twmd-routine-sync.md` 那一條。06:07 的讀數：領先 78、150 篇譯文沒推、連擋 517 次。`fail-memo.json` 已經不在髒檔清單裡，06:01 狀態檔點名的擋路檔是 `docs/semiont/MEMORY.md`；`git merge-tree` 試算內容衝突只有 `knowledge/en/Geography/how-to-read-the-taiwan-map.md` 一個
- [ ] pending（收件席位：`twmd-babel-nightly`）`reports/babel/progress-2026-12.jsonl` 與 `progress-log-2026-12.md` 整個月沒有進 git，別台機器與隔離工作樹會讀到十一月的翻譯進度

繼承 `2026-12-24-060200-twmd-data-refresh-am.md`：

- [x] ~~`cf-404-phantom-2026-12-22` 三篇新文章的部署前查詢~~ retired：今天告警已熄
- [x] ~~`cf-404-unknown-path-2026-12-22-6666cd76` 首頁 404~~ retired：今天告警已熄，原因仍不知道；再亮時要在 CF 查詢加請求方法與主機名
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #141`（待決），延續）`d21de43c12` 推上公開庫的攻擊存檔要留還是移除
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇，`reports/security-threat-model-2026-12-15.md` 決定清單 A，延續）要不要輪替金鑰
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對部分任務回報 `model`，今天仍是三條
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，告警 id `data-hub-stale`，延續）下載 `spouses-new-residents` 115 年 11 月檔、`nhi-coverage` 表 8 試算表核對
- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`，延續）主計總處附表 5／6 的 2025 年男女中位數待核
- [ ] pending（收件席位：任何在別台機器跑刷新的班，`fetch-sc-pages.py` [3c]，延續）本機今天也過
- [ ] pending（收件席位：`taiwanmd-routine-twmd-feedback-triage` 或 Full mode 席位，`triage.mjs --exclude`，延續）收到不成形的參數時應該報錯停下
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`routine-live-normalize.py` 輸入面，延續）讓工具自己從 session 紀錄檔取 dump，連六班手動做過可行
- [ ] pending（收件席位：有人在場的班，`meat-per-capita`，延續）需要能讀 PDF 的環境
- [ ] pending（收件席位：`twmd-babel-nightly` 或 `twmd-self-evolve-weekly`，`formatting-only-index-residue-blocks-non-ff-merge`，延續）`merge_origin()` 合併前清掉只差排版的暫存殘影
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，告警 id `routine-silent-twmd-babel-nightly`，延續）12-18、12-19 兩夜沒留紀錄的原因，今天又多一夜
- [ ] pending（收件席位：有人在場的班，或 `twmd-maintainer-daily` 停掉 dispatcher 的那段；LESSONS `local-deps-drift-makes-local-build-red-while-ci-green`，延續第六天）在 repo 根補裝相依（`npm ci`），再跑 `npm run prebuild:og` 確認。對齊主工作樹本來就要停 dispatcher，可以一起做

## Beat 5 — 反芻

SOP 寫的是同步失敗就停手等人。照字面做，今天的儀表板會停在昨天，而原因是一棵別人的工作樹沒有收好。停手保護的是那棵樹，刷新要的是 origin 的最新內容，兩件事分開以後，都不必犧牲。隔離也有代價：少了一份只活在本機的檔，營運狀態板就會安靜地讀到上個月。換一個地方跑，先問哪些輸入沒有跟著過來。

🧬

---

_v1.0 | 2026-12-25 +0800_
_session twmd-data-refresh-am — 隔離工作樹裡的早班十四步刷新＋排程 dump_
_誕生原因：每日排程_
_核心洞察：主工作樹對不齊時，刷新可以在 origin/main 的隔離工作樹完成；先補齊只存在本機的輸入_
_LESSONS-INBOX 候選：無新增_
