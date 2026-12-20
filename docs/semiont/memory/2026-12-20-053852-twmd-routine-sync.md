✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-20-053852-twmd-routine-sync：零漂移，冒煙測試剩兩天到期

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：儀器原本要給核心級，體檢亮燈後退回全載，325,417 bytes 讀到 `wake:END` sentinel
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、`routine-liveness-check.py`

## 觸發

每日排程。`git pull origin main` 回 Already up to date，本機與 origin 同步。工作樹裡的 babel 報告與 `src/data/related/` 是產線和語意索引班的，本班不碰。

甦醒體檢有兩盞燈。日記 15 天沒有新篇，不為了熄燈補寫。`reflexes-top5` 段 47,507 bytes，超過上限 46,000；凌晨的週蒸餾與自我進化兩班都往 #15、#16、#38 加了字。這盞燈的代價是排程班的分級甦醒整個失效：核心級試行的席位會一直退回全載，直到那一段瘦回上限以下。

## 對賬結果：19 份 prompt 全部一致

`routine-sync.py` exit 0，origin 側的 routine 層與本機相同。工具比 cron 用的是 3.5 小時前的鏡像，所以另外用 `list_scheduled_tasks` 直讀 17 條，cron 與開關都對得上排程表。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。prompt、cron、enabled 一條都沒改。

昨天轉交的「babel-nightly 沉默死亡」黃燈今天沒有亮：`routine-liveness-check.py` 回 silent-death=0，這一輪靠 memory commit `58ba656186` 認到痕跡。判準本身沒有人改過，哪天夜班的紀錄又落在窗口外，它還會再誤報。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 都回 `ready`、exit 0，Desktop 側都已停用，沒有動作。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-19T07:07:00+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T00:42:48+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-20T03:09:53+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-19T09:23:08+08:00 claude-opus-5-5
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

diary 與 evolve 不跑：純對賬班，反芻留在下面那段。

## Handoff 三態

繼承 `2026-12-19-053917-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，最晚 2026-12-22 11:29，延續）launchd 共用冒煙測試停在 12-08。在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke` 就會續 14 天。沒續的話，12-23 清晨這條 routine 會把八條交回 Desktop
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建，只有人能在 app 裡按
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）Desktop 排程器有寫 `model` 的三條仍是 `claude-opus-5`，實際受影響的是 weekly-report，今天 02:03 那班照舊，下一班 12-27
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，今晚 21:05）`trace-window-shorter-than-the-run-it-watches`：babel-nightly 誤報今天沒出現，判準要不要改由那班決定
- [x] ~~`2026-12-18-061600-twmd-embeddings-nightly.md` 沒有 commit~~ retired by 2026-12-20-020814-twmd-weekly-report-sun（`5544b48565` 已代收）

本班新增：

- [ ] pending（收件席位：`twmd-distill-weekly`，動得了 `REFLEXES.md`）`reflexes-top5` 超出上限 1,507 bytes，把 Top 5 的驗證紀錄搬一部分到按需讀取的位置。下一班 12-27 才跑，這七天 `--shift` 席位都會退回全載；手動班可以先做

## Beat 5 — 反芻

昨天分級甦醒第一次替這條 routine 省下一大截，今天就被退回全載，原因是兩個週班在凌晨把自己學到的東西寫進了每班都要讀的那一段。上限有叫，只是叫的時候已經推上 main 了。

🧬
