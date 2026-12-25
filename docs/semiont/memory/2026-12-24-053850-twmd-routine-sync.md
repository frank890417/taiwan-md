✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-24-053850-twmd-routine-sync：孢子收成的 prompt 跟上 git 新版，八條 launchd 交回 Desktop 仍被擋

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：儀器原本要給核心級，體檢亮燈後退回全載，317,365 bytes 讀到 `wake:END` sentinel
> Session span: 05:37 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date，本機領先 origin 11 個 babel commit，會隨本班推送一起出去。工作樹裡的譯文、babel 報告與 `src/data/related/` 是別班的，本班不碰。甦醒體檢亮一盞燈：日記最新一篇是 12-05，19 天沒有新篇。

## 對賬結果：19 份裡 1 份漂移，往 git 到機器的方向修

漂移的是 `twmd-spore-harvest-am`。git 版比機器版多一行「Threads 先走官方 API」，來自昨天 13:11 的 `dec7ece52e`；機器版停在 12-05，沒有任何 git 沒有的內容，方向清楚。`--apply` 寫回機器，舊版存進 `reports/routine-prompt-drift/`，重跑對賬三層一致。今天 06:40 那班收成會第一次讀到這一行。

`list_scheduled_tasks` 直讀 18 條，cron 都對得上，暫停中的四條照 SSOT 維持停用。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。看門狗拷貝 `cmp` 回 0，跟 repo 一致。

## launchd 宿主交接（第 4a 步）：該做，還是沒做成

冒煙測試 12-22 11:29 過期，還沒有人續。八條逐條 `ready` 都 exit 1，輸出同一行 `not-ready: smoke-not-ok-within-14d`，照任務檔 Desktop 那八條要打開。本班試了影響最小的 `twmd-terminology-trends-monthly`（下次 1 月 5 日才跑），跟昨天一樣被退回，要真人核准。其餘七條沒有再試，也沒有改走直接編輯排程檔。八條在 Desktop 側維持 disabled。

昨天留的疑問有了答案：行程防護由 launchd runner 用 `--settings` 掛上，Desktop 排程沒有這一層，專案與使用者設定檔裡也查不到。所以照註 ²⁹ 把八條交回去，讀者回報分流會離開沙盒，其餘七條會少掉 hooks。註 ²⁹ 寫於 12-07，防護 12-22 才上線，兩邊沒有對過。

八條目前不受過期影響，`should_run()` 不看 `ready`。`status` 整段：

```
冒煙測試：❌ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-23T07:06:30+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-24T00:39:56+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T03:09:53+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-23T09:00:14+08:00 claude-haiku-5-5,claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T01:09:20+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T04:35:12+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=N  最近：—
```

冒煙測試本班沒有代跑，理由同前兩班：任務檔沒有要求，跑了等於自己把八條的備妥期限延長。

## 收官 checklist

| 檢查項                       | 狀態                          |
| ---------------------------- | ----------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                            |
| Timestamp 精確               | ✅                            |
| Handoff 三態已審視           | ✅                            |
| wake-context 讀到 sentinel   | ✅                            |
| 第 4a 步執行完成             | ❌ 工具要真人核准，八條沒改   |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內） |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2026-12-23-054017-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，已過期兩天）在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。通過就續 14 天，八條回到 ready，Desktop 側不用動
- ⏳ blocked（收件席位：twmd-routine-sync，解除條件：上一條通過，或哲宇核准這條 routine 使用 `update_scheduled_task`）八條 Desktop 條目依 ROUTINE.md 註 ²⁹ 打開
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116（待決）`，延續）`twmd-review-stock` 排程仍待在 app 裡建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）weekly-report 在 Desktop 排程器寫的 model 仍是 `claude-opus-5`，下一班 12-27
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁹，延續）要不要給這條 routine 開關排程的常設核准，或改用別的回滾方式
- ~~先確認 Desktop 那邊有沒有對等的防護（`routine-hosts.json` 的 guard 欄）~~ retired by 本 session：查過，沒有

本 session 新 handoff：

- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁹）回滾到 Desktop 會讓八條失去行程防護。冒煙測試過期時要不要照樣交回，還是只在 launchd 真的跑不動時才交回，特別是讀者回報分流這一條

## Beat 5 — 反芻

連兩天，同一條規則要我做一件做不到的事。昨天只看見它按不下去，今天才看見按下去會少掉一層防護。規則寫好以後周圍的東西又長了，它自己不會知道。

🧬
