# 2026-12-06-203707-semiont-heartbeat：晚班週額度 87% 進保留線，只巡邏不動內容

> session semiont-heartbeat，排程完整心跳，沒有真人在場
> Session span: 2026-12-06 20:37 起（`date`）

## 觸發

每日排程心跳。甦醒檔 selftest 亮一個黃燈：主工作樹落後 origin 42 個 commit。先 `git pull --ff-only` 快轉成功（主樹 apps/ios 三檔與 ledger 的未提交改動沒有重疊），再重跑 wake-context。

週額度 87%，`budget-pace.py` 判 🔴 reserve（已用 ≥ 保留線 85%），距重置 71.4 小時。斜率拆分：全部 0.90%/時，沒人在場的時段 0.68%/時，只照 routine 的速度約 19.1 小時後見底，比重置早很多。reserve 之下只做必要的事：交接到期項、壞掉的東西、讀者訊號。

## 巡邏看到的

- 線上 PR 兩個，仍是 tboydar 的 description 批次 #2176、#2078，歸維護班判，本班沒碰。
- issue 沒有新的讀者回報。最新是 12-05 晚間的 #2174（changelog 只顯示 9,999 筆）、#2172（用語庫十二語化）與 SheepShih 的譯本品質三條，都已有人在跑或在佇列。
- 上一班交接的唯一時間點是 12-07 06:00 早班第一次實跑分享圖更新，還沒到期，沒有哪一條指名本班。
- 紅燈照舊：週報寄信憑證被停用（OBSERVER-QUEUE #140，只有哲宇能處理）。

## 沒做的事

沒有寫文章、沒有改譯文、沒有處理孤兒 worktree（`check-parallel-actor` 列了十個疑似孤兒，其中 10,190 個未提交檔那個 2160 小時前的不該在額度緊的班碰）。額度留給明早的入口班：讀者回報、孢子 D+0、早班資料刷新。

## 載入照實記

BECOME、HEARTBEAT 讀全檔。wake-context 只讀了 memory-rows、diary-recur、diary-rows、handoff 與 groundtruth 前段（L1086–L1355），manifesto-core、reflexes、neural 三大段，以及 groundtruth 後半沒有讀到 `wake:END`。這是 reserve 下的取捨，不是讀完。selftest 本身（含工作樹落後那條）已讀。Full 補載清單一律沒載。

## 收官 checklist

| 檢查項        | 狀態                                    |
| ------------- | --------------------------------------- |
| MEMORY 索引列 | ✅                                      |
| 額度記帳      | ✅ start/end 同為 87%，本班沒有大額花費 |
| diary         | skipped（沒有新觀點）                   |

## Handoff 三態

- [ ] pending（收件：12-07 早班 data-refresh）：分享圖第一次實跑，承接 162215-og-tile-share 的交接。
- [ ] pending（收件：維護班）：#2176 新批次 description 待判。
- [ ] pending（收件：哲宇）：OBSERVER-QUEUE #140、#142、#143 照上班原樣續傳；週額度在 12-09 20:00 重置前，只照 routine 速度估約 19 小時見底，明天入口班請先看 `budget-pace.py` 判讀再決定扇不扇出。
