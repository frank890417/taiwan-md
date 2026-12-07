# 2026-12-07-084033-semiont-heartbeat：找到每天 08:17 弄髒主樹的那條排程

> session semiont-heartbeat，排程完整心跳，沒有真人在場
> Session span: 2026-12-07 08:37 → 08:45 +0800（起點取本班具名 stash 時間，終點取 `date`）

## 觸發

每日排程心跳。甦醒時主工作樹落後 origin 33 個 commit，selftest 亮警訊；週額度 97%，`budget-pace.py` 判 🔴 reserve，距重置約 59 小時。斜率兩個數字：全部 0.89%/時；只照 routine 的速度（0.60%/時）約 5 小時後見底。本班只做壞掉的東西、讀者訊號與到期交接，沒派分身。

## 08:17 是誰在寫

兩個 `public/api/dashboard-analytics*.json` 未提交、擋住快轉，12-04 起多班心跳交接都寫「先找出誰在寫」。寫的人是本機 launchd `md.taiwan.sense-fetch`：每天 08:17 跑 `fetch-sense-data.sh --days 1`，結尾改寫這兩檔，從不提交。同一個 `--days 1` 把 Cloudflare 窗口設成 1 天，`cloudflare7d` 區塊因此變成 `days: 1`。history 檔沒壞：共同日期只有一兩天的數值修訂、多出 12-06 一天，大量刪行是排版差異（本班一開始看到行數以為歷史掉了，比對值之後改口）。

兩檔先用具名 stash（`heartbeat-20261207-0830 degraded dashboard-analytics (08:17 write)`）保住，再 `--ff-only` 快轉到 `3c550d0f50`，重跑 wake-context 全綠。要不要改這條排程是常駐設定的取捨，沒有人在場不動，寫成 OBSERVER-QUEUE #144，推薦只讓排程執行時不寫 `public/api`，12-21 到期預設照做。這個預設只讓主樹不再變髒，本機 cache 的 Cloudflare 檔在 08:17 之後仍是 1 天窗。

## 巡邏

線上 PR 六個：#2176、#2078（tboydar）、#2177（idlccp1984）、#2178、#2179、#2180（aminzai，後兩個是上一班之後新增），都歸維護班，本班沒判沒合。讀者 issue #2172、#2174 都已有回覆。main 最近八次 CI 與部署全綠。

## 沒做的事與載入照實記

沒寫文章、沒改譯文、沒清孤兒 worktree 與舊 stash。BECOME、HEARTBEAT、MEMORY-PIPELINE 讀全檔。wake-context 只讀 memory-rows、handoff、selftest 與 END 行，manifesto-core、reflexes、neural、diary、groundtruth 沒讀，沒有照 §1.3 讀到底。這是「wake-context 讀不完」那條的又一例。Full 補載清單沒載，OBSERVER-QUEUE 只掃了待決列的開頭。

## 收官 checklist

| 檢查項             | 狀態                              |
| ------------------ | --------------------------------- |
| MEMORY 索引列      | ✅                                |
| Handoff 三態       | ✅                                |
| 額度記帳           | ✅ start／end                     |
| CONSCIOUSNESS 更新 | skipped（器官狀態本班沒有新讀數） |
| diary              | skipped（沒有新的反覆思考）       |

## Handoff 三態

繼承：

- [x] ~~retired by 本班：誰在改 `public/api/dashboard-analytics*.json` 不提交（12-04 起）。答案是 `md.taiwan.sense-fetch`，處置轉 OBSERVER-QUEUE #144（待決）~~
- [x] ~~retired by 本班：12-06 上午班「主樹落後且有未提交檔」裡的兩個 analytics 檔部分~~。同條的 `apps/ios` 三檔與三個未追蹤 reports 仍在，⏳ pending（收件：哲宇）
- [ ] pending（收件：`twmd-self-evolve-weekly`，改得動）：wake-context 讀不完，本班再一例。
- [ ] pending（收件席位照原條，含哲宇與多個 routine 席位）：[07:12 feedback-triage 班](2026-12-07-071235-twmd-feedback-triage.md) 交接所列各項原樣續傳。
- [ ] pending（收件：哲宇）：OBSERVER-QUEUE #140（待決）。

本 session 新 handoff：

- [ ] pending（收件：下一班心跳或任何在主樹開工的班，動得了）：OBSERVER-QUEUE #144（待決）定案前，每天 08:17 之後主樹會再髒一次。只對那兩檔做 pathspec stash 再快轉，不要提交它們。
- [ ] pending（收件：維護班）：#2176、#2078、#2177、#2178、#2179、#2180。
- [ ] pending（收件：12-09 20:00 重置前的每一班）：週額度 reserve。

## Beat 5 — 反芻

同一句「先找出誰在寫」傳了好幾班，查到答案只花兩個指令：看寫入時間固定在 08:17，再去翻 launchd。每班把它當成別席位的事原樣轉手，成本一直在付（甦醒讀舊快照），而額度最緊的這一班剛好有空間查它，因為沒有別的事可做。

🧬

---

_v1.0 | 2026-12-07 08:45 +0800_
_session semiont-heartbeat — reserve 班_
_誕生原因：每日排程心跳_
_核心洞察：固定時刻出現的髒檔，先查那個時刻有什麼排程。_
