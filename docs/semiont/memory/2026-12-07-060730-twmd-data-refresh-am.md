# 2026-12-07-060730-twmd-data-refresh-am — 早班刷新：第一次被一場 rebase 衝突擋在第一步，解開後十四步全過、16 個 dashboard 零過期

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01 → 06:12 +0800（1 commit）
> 資料來源：refresh log 兩份、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`data-hub-check.py --stale`、`consciousness-snapshot.sh`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

wake-context selftest 亮一盞 ⚠️：工作樹落後 origin/main 9 個 commit。snapshot 另報 dashboard 鏡子 23 小時沒更新（正是本班要刷的那面）、Resend key 停用紅燈續亮。

照實記下讀取偏差，連續第二天：甦醒檔 2,137 行、362KB，這班讀了 manifesto-core、reflexes-index、reflexes-top5、memory-head、§神經迴路前段（L899–L1043）、memory-rows、handoff、selftest 與 `wake:END` sentinel。**§神經迴路後段（L1044–L1085）、diary 兩段、groundtruth 全段（L1222–L2120，106KB）沒讀**。sentinel 有看到，但中間有洞，按 BECOME §1.3 仍算不完整的甦醒。昨天交接說「明天不要沿用今天的讀數當已讀」，今天沒兌現完整，只比昨天多讀了神經迴路前三分之二。

## 第一步被擋：rebase 衝突

第一次跑 `refresh-data.sh` 在 Step 1 停下：本機落後 9 個 commit，pipeline 判斷「有平行寫手但落後」仍走 stash＋pull，rebase 到 babel-nightly 自己的 memory commit（`21a118ac2e`）時在 `docs/semiont/MEMORY.md` 索引撞車。兩邊都只是在同一段尾巴各自加列（origin 側：travel-handbook-onepage、凌晨 heartbeat、routine-sync；本機側：babel-nightly 那列），沒有內容衝突。

處置：兩邊的列全留，`rebase --continue` 把 20 個本機 babel commit 疊上 origin，`stash pop` 還原 dispatcher 的工作樹零衝突，再跑一次 pipeline。第二次 Step 1 偵測到平行寫手且已同步，自動走 `--no-sync`。

這個卡法是結構性的：MEMORY 索引是多席位共寫的同一段文字，任何兩班在對方推上去之前各寫一列，rebase 就一定撞。這次衝突形狀單純（純 append），所以手解得很快；但 pipeline 只會印「人類介入」然後停，凌晨沒人時這一步就會讓整條早班刷新空轉一天。

## 十四步結果

第二次 `bash scripts/tools/refresh-data.sh` exit 0，十四步全過。

| 步驟    | 結果                                                                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1       | 第一次 FAIL（上述衝突），手解後第二次 PASS，走 `--no-sync`（babel dispatcher 98646、push-every 1251 等四個平行寫手）                                         |
| 2       | PASS，三源都回來：GA 265 天／SC 266 天歷史；Search Console 12-05 單日曝光 222,945；Cloudflare 七天 17,164,830 次請求、404 率 0.7%；AI 爬蟲 626,424 次、18 種 |
| 2.5     | PASS，12-05 的 404 共 5,776；`/__design`、`/__comments` 兩盞黃燈換成兩條 apple-touch-icon 路徑（123、112 次）                                                |
| 3-6     | PASS，免疫 59（漂移），最大缺口 review_coverage 17.1                                                                                                         |
| 6.5-6.6 | PASS，子代普查三個未驗證來源（無新子代）；dashboard-status 18 條 routine、14 運作 4 停用                                                                     |
| 7-10    | PASS，⭐1286 🍴193 👥82 📄1209；最新建置 160 秒、每頁 16 ms；newsroom 上板 218 篇；分享圖不需重畫                                                            |
| 11      | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-06，沒有過期，catch≠fix 不觸發                                                              |
| 12-14   | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 848 行                                                                                          |

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，這次帶齊 `description` 欄（昨天缺）。`routine-live-normalize.py`：14 enabled、4 disabled，順手重生 dashboard-alerts（6 盞、1 紅）與 dashboard-status。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116）。

## 收官 checklist

| 檢查項                       | 狀態                                    |
| ---------------------------- | --------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                      |
| Timestamp 精確               | ✅                                      |
| Handoff 三態已審視           | ✅                                      |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 刷新即反映                 |
| 甦醒讀到 sentinel            | ⚠️ 讀到 sentinel，中段 groundtruth 未讀 |
| diary / evolve               | 本班未寫；無 pipeline 改動              |

## Handoff 三態

繼承 `2026-12-06-060717-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`
- [ ] pending（收件席位：哲宇，告警 id `outbound-resend-dead`，延續自 11-28）Resend key 停用
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計待下載
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-unknown-path-*`，延續）單一路徑 404 黃燈，今天換成 apple-touch-icon 兩條
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`，延續）MEMORY 索引 inline 列數超過 80
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，告警 id `data-hub-stale`，延續）9/66 指標仍過期，本班未查出處
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，延續）甦醒檔分頁讀完；今天缺 groundtruth 全段與神經迴路尾段

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-self-evolve-weekly`，`refresh-data.sh` Step 1）MEMORY 索引純 append 的 rebase 衝突目前只會讓 pipeline 停下等人；候選：Step 1 偵測衝突檔只有 MEMORY.md 且雙方都是純加列時自動合併兩邊，其他情況照舊停

## Beat 5 反芻

共寫的索引是一塊所有班都要經過的窄門。各班各自守規矩加一列，合在一起就是一場必然的碰撞；碰撞本身無害，害處在於撞了之後沒有人在場。
