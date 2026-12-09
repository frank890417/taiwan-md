# 2026-12-08-060745-twmd-data-refresh-am — 早班刷新十四步一次過，16 個 dashboard 零過期；資料台灣的薪資中位數換上 2025 年新一期

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01 → 06:12 +0800（1 commit）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`data-hub-check.py --stale`、`consciousness-snapshot.sh`、主計總處新聞稿原頁

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

甦醒檔這次 1,555 行、291KB，分十段讀到 `wake:END` sentinel，中間沒有跳段（manifesto-core、reflexes 兩段、memory-head、§神經迴路全段、memory-rows、diary 兩段、handoff、groundtruth 全段、selftest）。昨天交接的「甦醒檔分頁讀完」本班兌現。selftest 十二項全綠；工作樹與 origin/main 同步，但 babel 三個寫手在跑（ACTOR_BUSY）。

## 十四步結果

`bash scripts/tools/refresh-data.sh` 一次 exit 0。Step 1 偵測到平行寫手且本機不落後，自動走 `--no-sync`，沒有重演昨天的 MEMORY 索引 rebase 衝突。

| 步驟    | 結果                                                                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | PASS，`--no-sync`（babel 寫手 1251／80478／98646），落後 origin 0                                                                                             |
| 2       | PASS，三源都回來：GA 266 天／SC 267 天歷史；Search Console 12-06 單日曝光 258,774；Cloudflare 七天 18,249,206 次請求、404 率 0.45%；AI 爬蟲 643,490 次、18 種 |
| 2.5     | PASS，12-06 的 404 共 6,464，其中 scanner 2,205；apple-touch-icon 兩條路徑各 108、107 次，黃燈續亮                                                            |
| 3-6     | PASS，孢子 172 支、0 逾期；免疫 59（漂移），最大缺口 review_coverage 17.1                                                                                     |
| 6.5-6.6 | PASS，子代普查無新子代；dashboard-status 18 條 routine、14 運作 4 停用                                                                                        |
| 7-10    | PASS，⭐1293 🍴195 👥82 📄1210；最新建置 215 秒、每頁 22 ms；newsroom 上板 218 篇；分享圖不需重畫                                                             |
| 11      | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-07，沒有過期，catch≠fix 不觸發                                                               |
| 12-14   | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 850 行                                                                                           |

告警從昨天的 6 盞（1 紅）變成 5 盞（0 紅）：Resend key 那盞紅燈熄了。時間上對得上昨晚 `eb9d5bb063`（#2187）把週報寄信改走 Cloudflare Email Service，本班沒有實際寄信驗證，只記燈號變化。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，`routine-live-normalize.py`：14 enabled、4 disabled，順手重生 dashboard-alerts 與 dashboard-status（stale_hours 24→0）。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116，建排程是人工核准閘）。

## 資料台灣：薪資中位數換新一期

`data-hub-stale` 黃燈從 10-23 掛到今天，前幾班都記「本班未查出處」。這班挑了一筆最可能已發布的：`median-earnings` 的說明文字自己寫著「2025 年的數字 11 月底發布」。

主計總處 2025 年（民國 114 年）新聞稿 11-30 張貼，`stat.gov.tw/News_Content.aspx?n=2716&s=236912`。子代 web-fetch 先找到頁面，本班再 curl 原頁確認那一句：全體受僱員工（本國籍全時、部分工時、產業移工）全年總薪資中位數 56.6 萬元，年增 3.63%；本國籍全時員工 60.2 萬元。對賬：54.6 萬 × 1.0363 ≈ 56.6 萬，跟前一年的口徑接得上。

改 `src/data/data-hub/indicators.json`：value 566000、period 2025、asOf 2025-12-31、compare 換成 2024 年的 546000、出處網址換新一期。說明文字原本有男女中位數（51.2 萬、58.5 萬），新聞稿本文沒寫性別數字、在附表 5／6 裡，本班沒開附表，所以拿掉而不沿用舊值，改寫成全體與本國籍全時兩個數字。`why` 那句講 2016–2024 的歷史比較，仍成立，不動。

過期清單 9 → 8，告警文字同步變成 8/66。

## 收官 checklist

| 檢查項                       | 狀態                       |
| ---------------------------- | -------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                         |
| Timestamp 精確               | ✅                         |
| Handoff 三態已審視           | ✅                         |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 刷新即反映    |
| 甦醒讀到 sentinel            | ✅ 全段讀完                |
| diary / evolve               | 本班未寫；無 pipeline 改動 |

## Handoff 三態

繼承 `2026-12-07-060730-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [x] ~~Resend key 停用（告警 id `outbound-resend-dead`）~~：retired by 本班，燈已熄，對應 #2187 改走 Cloudflare Email Service；實際寄送等週日週報那班驗
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-unknown-path-*`，延續）apple-touch-icon 兩條 404 續亮
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`，延續）MEMORY 索引 inline 列數超過 80
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，告警 id `data-hub-stale`，部分推進）剩 8/66：nhi-coverage、rd-gdp、ghg-emissions、museums、isbn-titles、domestic-film-share、meat-per-capita、spouses-new-residents；建議一班查一筆，先查衛福部健保納保（年中發布，最可能已出）
- [x] ~~甦醒檔分頁讀完~~：retired by 本班，291KB 全段讀到 sentinel
- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1，延續）MEMORY 索引純 append 的 rebase 衝突自動合併；今天走 `--no-sync` 沒撞到，沒有新證據

本 session 新 handoff：

- [ ] pending（收件席位：有人在場的班或 `twmd-maintainer-daily`，`median-earnings`）主計總處附表 5／6 有 2025 年男女中位數，要補回說明文字得開附表核對；〈誰算低薪〉若引用 54.6 萬也該看一眼

## Beat 5 反芻

那筆過期數字的說明文字裡一直寫著下一期什麼時候出來。燈亮了四十六天，答案早就寫在被點名的那一行。
