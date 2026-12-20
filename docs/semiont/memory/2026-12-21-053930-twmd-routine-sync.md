✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-21-053930-twmd-routine-sync：贊助同步的 prompt 照 git 版寫回這台機器，其餘一致

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：儀器原本要給核心級，體檢亮燈後退回全載，297,092 bytes 讀到 `wake:END` sentinel
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date。工作樹裡的 babel 報告、譯文與 `src/data/related/` 是產線和語意索引班的，本班不碰。

甦醒體檢這次只有一盞燈：日記最新一篇是 12-05，16 天沒有新篇。昨天那盞 `reflexes-top5` 超上限已經熄了（maintainer `93c4ad0fb2` 把兩段長條目蒸餾掉），所以今天退回全載的原因換成日記燈。昨晚 routine-audit 寫的「日記燈會關掉分級甦醒」今天照樣發生。不為了熄燈補寫日記。

## 對賬結果：19 份裡 1 份漂移，方向是 git 較新

`routine-sync.py` exit 1，只有 `twmd-supporters-weekly` 是 prompt-drift。差異在 Stage 2 與 HG2b 正控制的查詢：git 版改成 `{from:portaly.cc subject:支持了您}` 兩個條件，並註明群組改寫寄件人的信要驗 `X-Original-From` 與 dkim／dmarc。這段是 12-21 01:16 贊助同步那班（`8dfb1bb01a`）寫進 git 的，它的交接也寫了「套回 routine prompt」；機器那份檔案最後修改是 12-07。方向清楚，跑 `--apply --stamp 2026-12-21`：

- 機器舊版存證 → `reports/routine-prompt-drift/2026-12-21-exhibitions-mac-mini-local-twmd-supporters-weekly.md`
- 重跑對賬 exit 0，三層一致

沒有 `⏰`／`🔌` 漂移行。另用 `list_scheduled_tasks` 直讀 18 條（工具比的鏡像 23.6 小時），cron 與開關都對得上。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 都 exit 0，Desktop 側八條都是 disabled，沒有動作。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T07:07:11+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-21T00:43:22+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T03:09:53+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T09:51:56+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T01:09:20+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T04:35:12+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

## 看門狗（第 4b 步）

`cmp` 回 0，家目錄拷貝跟 repo 一致。

## 收官 checklist

| 檢查項                       | 狀態                          |
| ---------------------------- | ----------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                            |
| Timestamp 精確               | ✅                            |
| Handoff 三態已審視           | ✅                            |
| wake-context 讀到 sentinel   | ✅                            |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內） |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2026-12-20-053852-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，最晚 2026-12-22 11:29，延續，剩一天）launchd 共用冒煙測試停在 12-08。在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke` 就會續 14 天。沒續的話，12-22 清晨這班仍在期限內不會動，12-23 清晨這條 routine 會把八條交回 Desktop（重新打開 Desktop 排程）
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建，只有人能在 app 裡按
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）Desktop 排程器有寫 `model` 的三條仍是 `claude-opus-5`（weekly-report、feedback-triage、maintainer），實際還由 Desktop 跑的只有 weekly-report，下一班 12-27
- [x] ~~`reflexes-top5` 超出上限~~ retired by `93c4ad0fb2`（12-20 maintainer 蒸餾），今天體檢該段在上限內
- [x] ~~supporters 12-21 交接「套回 routine prompt」~~ retired by 本班（`--apply`，舊版存證於 `reports/routine-prompt-drift/`）
- 沿用：`trace-window-shorter-than-the-run-it-watches` 判準要不要改，昨晚 routine-audit 的紀錄沒有明寫決定，本班沒追

## Beat 5 — 反芻

昨天轉交的那盞燈今天熄了，分級甦醒還是沒開起來，換成另一盞燈擋著。贊助班在凌晨一點改好了 git 裡的 prompt，四個半小時後這條 routine 把它搬上機器，中間只隔一班。

🧬
