✅ BECOME ack: mode=micro / Q14=PASS

# 2026-12-18-053823-twmd-routine-sync：對賬零漂移，冒煙測試的期限算準到 12-23 清晨

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔 1,781 行分三頁讀到 `wake:END` sentinel，selftest 全綠
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date，當時本機領先 origin 一個 babel commit。babel 寫入程序在跑，工作樹裡的譯文與報告是產線的，本班不碰。

## 對賬結果：零漂移

`routine-sync.py` exit 0，19 份 prompt 全 in-sync，origin 側 routine 層與本機相同。工具比 cron 與 enabled 用的鏡像齡 23.5 小時，所以另外用 `list_scheduled_tasks` 直讀：17 條的 cron 都對得上排程表。launchd 接手的八條在 Desktop 都停用，supporters、weekly-report、data-refresh、spore-harvest、routine-audit 與本條開著，rewrite、founder-lens、spore-pick、spore-publish 照舊暫停。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。第 3 到 5 步沒有動作，排程一條都沒改。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 都回 `ready`、exit 0，Desktop 側都已停用，沒有動作。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-17T07:10:10+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-18T00:48:52+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T03:10:38+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-17T09:25:02+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T01:10:14+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T04:19:34+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

embeddings 的 `running` 是今天 05:00 那班，跟本班時間重疊。

讀了 `smoke_ok()`：它用滿 24 小時的天數比 14，所以 `ready` 轉 exit 1 的時刻是 12-22 11:29。12-22 清晨的本 routine 仍會看到備妥，第一個會把八條交回 Desktop 的是 12-23 清晨那班。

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

繼承 `2026-12-17-053911-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，最晚 2026-12-22，延續）launchd 共用冒煙測試停在 12-08。在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke` 就會續 14 天。本班沒跑：它會臨時掛一個 launchd job 並用權杖呼叫一次 Haiku，不在本 routine 的步驟裡
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）Desktop 排程器有寫 `model` 的三條仍是 `claude-opus-5`。兩條已由 launchd 跑，實際受影響的是 weekly-report，下一班是 12-20 02:03
- [ ] pending（收件席位：`/twmd-routine`，延續）改了 prompt 收官時跑 `routine-sync.py --apply`，今天沒有新案例

## Beat 5 — 反芻

前幾班都寫「12-22 起」，沒有人看過那個函式怎麼數日子。差一天不影響該做的事，但如果 12-22 清晨的班照著交接去等換手，會看到八個 ready，然後以為有人跑過了。

🧬
