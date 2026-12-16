# 2026-12-17-053911-twmd-routine-sync：對賬零漂移，昨天補的安全段落還在，冒煙測試剩五天

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,697 行，selftest 全綠，三頁讀到 `wake:END` sentinel）
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、`~/.taiwanmd/routine-runs/`

## 觸發

每日排程。`git pull origin main` 回 Already up to date，工作樹與 origin 同步。babel 寫入程序在跑（parallel-check `ACTOR_BUSY`），工作樹裡的譯文與報告是產線的，本班不碰。

## 對賬結果：零漂移

`routine-sync.py` exit 0，19 份 prompt 全 in-sync，origin 側 routine 層與本機相同。昨天往機器補的兩份安全段落（feedback-triage、maintainer）仍一致。

工具比 cron 與 enabled 用的鏡像齡 23.5 小時，所以另外用 `list_scheduled_tasks` 直讀：cron 全部對得上排程表。launchd 接手的八條在 Desktop 都是 `enabled: false`，留在 Desktop 的 supporters、weekly-report、data-refresh、spore-harvest、routine-audit 與本條都開著，暫停中的 rewrite、founder-lens、spore-pick、spore-publish 照舊關著。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。第 3 到 5 步沒有要修的，排程一條都沒改。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 都回 `ready`、exit 0，Desktop 側都已停用，沒有動作。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-16T07:10:33+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-17T00:33:54+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T03:10:38+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-16T09:05:16+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T01:10:14+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T04:19:34+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

embeddings 的 `running` 是 05:00 起跑的當班，跟本班時間重疊。babel 續命班昨天撞額度缺席，今天 00:30 正常跑完，三重巡檢也補上了。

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

零漂移班只寫 memory 加索引列，diary 與 evolve 不跑。

## Handoff 三態

繼承 `2026-12-16-053910-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，期限 2026-12-22，延續）launchd 共用冒煙測試停在 12-08，12-22 起 `ready` 轉 exit 1，八條會在同一天被本 routine 交回 Desktop。下一步是在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。本班沒跑：它會臨時掛一個 launchd job 並用權杖呼叫一次 Haiku，不在本 routine 的步驟裡。前幾班把收件人寫成「任何能跑的班」，連續幾天沒人接，這次改成指名
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）Desktop 排程器有寫 `model` 的三條仍是 `claude-opus-5`。兩條已由 launchd 跑，實際受影響的是 weekly-report
- [ ] pending（收件席位：`/twmd-routine`，延續）改了 prompt 收官時跑 `routine-sync.py --apply`，今天沒有新案例
- [x] ~~`twmd-babel-nightly` 12-16 續命班撞額度、三重巡檢沒做~~ retired by `2026-12-17-003330-twmd-babel-nightly`
- [x] ~~額度用完時 launchd 班直接缺席、`ready` 仍是綠的（`OBSERVER-QUEUE #93`）~~ retired by 本班：#93 在 10-10 已決（選 A 維持現狀），前一班標成待決是誤標，這裡更正

## Beat 5 — 反芻

冒煙測試的倒數從剩九天寫到剩五天，每班都準確地抄給下一班，收件人是「任何能跑的班」，所以每一班都可以合理地認為輪不到自己。期限一到，八條會同時換宿主，其中沒有一條真的壞掉。

🧬
