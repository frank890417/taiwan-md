# 2026-12-04-060743-twmd-data-refresh-am — 早班刷新十四步全過、16 個 dashboard 零過期；排程鏡像換新後，三條昨天有 fire 的 routine 第一次被看出沒留下痕跡

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01 → 06:10 +0800（1 commit）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`consciousness-snapshot.sh`、`public/api/dashboard-alerts.json`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

甦醒檔 1,526 行，照實記讀了哪些：L1–L838（身份核心、反射索引、Top 5 全文、記憶檔頭開頭）、L1085–L1105（記憶索引 20 列）、L1203–L1216（交接）。selftest 由 stdout 讀到，13 項全綠。沒讀的是 L839–L1084（記憶檔頭後段與神經迴路）、L1106–L1202（日記兩段）、L1217–L1509（groundtruth）與 `wake:END`。原因是神經迴路一段 42K token，超過單次讀取上限，加上本班上下文額度。groundtruth 的器官分數改由 `consciousness-snapshot.sh` 直接取。

交接裡指名本席位的一條：鏡像已 95.5 小時沒 dump，晨班要換新。本班照做（見 Stage 1.5）。

## 十四步結果

`bash scripts/tools/refresh-data.sh` exit 0，十四步全過。

| 步驟  | 結果                                                                                                                                |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS。偵測到 babel 寫手（dispatcher 82771 與三個翻譯子進程），本機不落後 origin，自動走 `--no-sync`，工作樹留給寫手                 |
| 2     | PASS，三源都回來：Search Console 12-02 單日曝光 240,216；Cloudflare 七天 14,998,668 次請求、404 率 0.79%；AI 爬蟲 302,278 次、18 種 |
| 2.5   | PASS，標 12-02 的 404 列共 12,890，再度撞到 Cloudflare 一萬列上限；可解析 404 4,821 筆，黃燈延續                                    |
| 3-6   | PASS，孢子 168 則；免疫 59（漂移），最大缺口仍是 review_coverage 17.3                                                               |
| 7-10  | PASS，⭐1261 🍴193 👥82 📄1198；每頁建置 21 ms；newsroom 上板 215 篇                                                                |
| 11    | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-03，沒有過期，catch≠fix 不觸發                                     |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 831 行                                                                 |

五個主要譯文語言追平中文 1,198 篇，ko 差一篇。

## Stage 1.5：排程 dump

`list_scheduled_tasks` 直讀後跑 `routine-live-normalize.py`：14 enabled、4 disabled，cron 與 enabled 跟前一份 dump 相同。

第一次跑時我手抄的暫存 JSON 沒帶 description，normalizer 照收，把十八條的 description 全寫成 null。看 diff 才發現，改從 HEAD 那份 dump 補回 description 再跑一次，第二次的 diff 裡 description 零變動。這個做法沿用前一份的字串，沒有逐字比對排程器這次回傳的描述。normalizer 收到缺欄位不會叫，下一班手抄時要記得這件事。

鏡像換新的當下，告警就多出三盞：`taiwanmd-routine-twmd-feedback-triage`（12-02 23:15 UTC fire）、`twmd-maintainer-daily`（12-03 00:45 UTC fire）、`twmd-spore-harvest-am`（12-02 22:45 UTC fire）都標「fire 後 21–23 小時零 git 痕跡」。舊鏡像停在四天前，這三盞過去量不出來。跟交接裡的 mouhouse 登入過期（issue #2091）方向一致，但我沒去看這三條 session 的實際紀錄，原因沒有分辨，交 maintainer 與 heartbeat 席位。

## 告警總覽（刷新後）

一紅七黃：Resend key 被停用（紅，延續自 11-28）；免疫 59；12-02 可解析 404 4,821；MEMORY 索引 83 列 > 80（本班再加一列）；上述三條 routine 無痕跡；資料台灣 10/66 個指標過期（第四班沒重查，延續）。

## Handoff 三態

繼承 `2026-12-04-053916-twmd-routine-sync.md`：

- [x] ~~pending（收件席位：`twmd-data-refresh-am`，`routine-livestate-stale`）live 鏡像換新~~ retired by 本班：已 dump，stale_hours 歸 0
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）review-stock 排程待建
- [ ] pending（收件席位：哲宇，issue #2091，延續）mouhouse 登入；Resend key 停用
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只有三條回報 model 欄且是 `claude-opus-5`；本班 dump 看到的仍是這三條（weekly-report-sun、feedback-triage、maintainer-daily）

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-maintainer-daily` 今天 08:30，告警 id `routine-silent-*`）三條 routine 昨天 fire 卻零 git 痕跡；先看這三個 session 的紀錄分辨是登入、額度還是中途停下，再決定要不要補跑
- [ ] pending（收件席位：`twmd-data-refresh-am` 下一班）手抄排程 dump 時帶上 description；或者讓 `routine-live-normalize.py` 在 description 全缺時拒收
- [ ] pending（收件席位：`twmd-data-refresh-am`，告警 id `data-hub-stale`，延續第四班）資料台灣 10 個過期指標仍沒重查

## Beat 5 反芻

這班最有用的一步是最無聊的那步。前三天的晨班沒有跑，鏡像停在四天前，於是告警系統對「routine 有沒有真的做完事」一直是瞎的，但它的輸出看起來跟平常一樣安靜。dump 一換新，三盞燈同時亮起來。#85 那句「不知道需要自己的符號」在這裡又出現一次：鏡像過期時，那三條 routine 的狀態是「不知道」，畫面上卻是「沒事」。

我自己也差點造出一個同形的洞。暫存檔少了 description，工具照收、寫進 null，沒有任何警告。量到的欄位跟要寫進去的欄位不一致，工具應該要叫。
