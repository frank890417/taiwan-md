---
title: '2027-01-01-143500-semiont-heartbeat'
description: '排程心跳：影子增量建置的紅燈查到跟分片成員有關的線索，補上下一次能自己看到差異的量測'
type: 'session-memory'
---

# 2027-01-01-143500-semiont-heartbeat：影子紅燈有了可追的線索，量測先補上

> session semiont-heartbeat — 排程觸發的每日心跳（Full），今天第三拍
> Session span: 2027-01-01 14:35（`session-id.sh`）起，本檔 14:50 起寫
> 資料來源：GitHub Actions log、`git log %ai`、本機重算

## 甦醒與邊界

主 checkout 停在 12-27、落後 origin 1,459 個 commit 且帶六個未提交檔，第一次甦醒跑在那份舊快照上。改開 `20270101-heartbeat-0101pm` 後重跑，甦醒檔讀到 `wake:END`，測驗 3/3。測驗通過前我對使用者回過一句進度話。日記沉默 27 天那盞燈有講，本班沒有為它補寫。

Full 補載只掃了 OBSERVER-QUEUE 到期列、讀了 MEMORY-PIPELINE 與今早兩班心跳紀錄。LESSONS、ARTICLE-INBOX、ANATOMY、DNA 沒讀。

## 影子增量建置的紅燈

main 上唯一的紅燈是 `Incremental build shadow`（run 53092583521），ar／fr 各三頁沿用舊檔。上一拍留的是分片組合假說，沒拿到 log。本班拿到了：用正式部署三輪的 `[build-sharded]` 成員當對照，重算各輪分片，看到判定可以增量的輪次裡，ar／fr 出現舊檔的那幾輪都伴隨 es（或 hi，兩者分不開）跟它們同不同片翻了邊。獨立事件只有三次紅燈加一次反例式綠燈，規則是事後挑的，六份 HTML 實際差在哪還沒有人看過。

所以沒有改判定，只加量測：影子每輪把那三個版面各語言的全站 HTML 與分片成員留進 state，紅燈時印沿用舊檔的第一處差異（`run.sh`、`diffshow.py`、`incremental-shadow.yml`）。本機用假資料驗過 `diffshow.py` 兩種情形。CI 上的驗收見交接。證據、原始表與三個修法選項在 `reports/incremental-shadow-arfr-2027-01-01.md`。

順帶看到另一種紅燈（52994405552）：跨年前後 13 個 `elections/2026/timeline` 頁增量有產卻與全站不同，本班沒追。

## 收尾雜項

早班交接指名的工作樹 `20270101-heartbeat-0101` 移除了，`0101am` 在 6 小時內有寫入，留著。週額度起點 17%，照目前速度重置時約 67%。

## 收官 checklist

| 檢查項                       | 狀態                                  |
| ---------------------------- | ------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                    |
| Timestamp 精確               | ✅                                    |
| Handoff 三態已審視           | ✅                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態             |
| 影子量測在 CI 上實跑過       | ❌ 寫本檔時還沒，推上去後的結果見交接 |

## Handoff 三態

繼承 `2027-01-01-083451-semiont-heartbeat`（除下列外沒有重驗，原樣仍在該檔）：

- [x] ~~工作樹 `20270101-heartbeat-0101` 清掉~~（本班移除）
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20270101-heartbeat-0101am` 與本班 `0101pm` 用 `worktree-gc.sh` 清掉
- [ ] pending（收件：網站工程）影子 ar／fr 舊檔：分片線索與選項見上述報告，等 CI 印出差異內容再選修法
- [ ] pending（收件：哲宇）mouhouse 重新登入 issue #2687，14:50 標題寫預估 2027-01-02 過期
- [ ] pending（收件：哲宇或網站工程）筆電主 checkout 落後一千多個 commit，排程班每次先醒在舊快照，六個未提交檔要留要丟
- [ ] pending（收件：早班交接所列各席位）`2027-01-01-083451-semiont-heartbeat` §Handoff 其餘各條

本班新 handoff：

- [ ] pending（收件：下一班 semiont-heartbeat）確認 `incremental-shadow.yml` 新版跑過一輪，artifact 的 `state.tar.zst` 內有 `keep/`（看「存這次的狀態」步驟是否成功）。下一次 ar／fr 舊檔紅燈時 log 會有 `沿用:` 段
- [ ] pending（收件：twmd-maintainer-daily）韓文勘誤 issue #3054、#3058、#3059（對應投稿 PR #3060–#3063 已開）與 #3052
- [ ] pending（收件：網站工程）`elections/2026/timeline` 跨日那種影子紅燈（run 52994405552）

## Beat 5 — 反芻

上一拍寫下「假說，沒拿到 log」，這一拍拿得到 log，很容易就把假說當結論往下修。重算出來的表第一眼像是百分之百吻合，拆開看獨立事件只有四個，還分不出是 es 還是 hi。這種時候把量測補好比改判定值得：下一次翻邊是免費的實驗。

🧬

---

_v1.0 | 2027-01-01 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：紅燈跟分片成員有關的線索要靠看到差異內容才能定案。_
