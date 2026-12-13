# 2026-12-14-053929-twmd-routine-sync：零漂移，排程器直讀確認八條 Desktop 條目都停著；冒煙測試剩八天

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 2,069 行，selftest 全綠，讀到 `wake:END` sentinel；額度關係，manifesto-core L331 以後、reflexes 兩段、memory-head、§神經迴路、groundtruth 第 70 行以後沒有逐行讀，memory-rows、diary 兩段、handoff 讀完，照實記下）
> Session span: 05:39 → 05:50 +0800（約 11 分鐘，0 個 routine 層 commit）
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date。本機比 origin 多 9 個 babel 批次 commit、工作樹有產線未提交的譯文與 babel report 檔（parallel-check `ACTOR_BUSY`，babel 寫入程序在跑），本班不碰，交給 push-every。

## 對賬結果

`routine-sync.py` exit 0：19 份 prompt 全 in-sync，origin 側 routine 層與本機相同。工具比 cron／enabled 用的鏡像齡 23.4 小時，所以這班另外用 `list_scheduled_tasks` 直讀排程器：cron 全部對得上 ROUTINE.md 排程表，launchd 接手的八條在 Desktop 都是 `enabled: false`，留在 Desktop 的條目（supporters、weekly-report、data-refresh、spore-harvest、routine-audit、routine-sync）都開著，暫停中的 rewrite、founder-lens、spore-pick、spore-publish 照舊關著。第 3 到 5 步沒有要修的。

`twmd-review-stock` 仍是 prompt 在、排程器裡沒有（OBSERVER-QUEUE #116，待決）。新建排程要人工核准，排程班叫不動，本班沒有再試。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 全部 exit 0，Desktop 側都已停用，一條都沒改。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T07:06:35+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-14T00:39:01+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T03:10:38+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T09:26:28+08:00 claude-haiku-5-5,claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T01:10:14+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T04:19:34+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

embeddings 連兩天的 `status` 都停在 `running`，昨天跟今天看到的是不是同一輪，本班沒有往下查（routine-audit W50 已記語意索引三班推送卡住）。

## 看門狗（第 4b 步）

`cmp` 回 0，家目錄拷貝跟 repo 一致。

## 收官 checklist

| 檢查項                       | 狀態                                  |
| ---------------------------- | ------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                    |
| Timestamp 精確               | ✅                                    |
| Handoff 三態已審視           | ✅                                    |
| wake-context 讀到 sentinel   | ✅（部分段落未逐行讀，見上方 ACK 行） |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班）                   |

零漂移班照 routine 預設只寫 memory 加索引列，diary 與 evolve 不跑。

## Handoff 三態

繼承 `2026-12-13-053918-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建，只有哲宇建得了
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器回報的 `model` 仍是舊值（今天直讀仍是 `claude-opus-5`）
- [ ] pending（收件席位：`/twmd-routine`，延續）改了 prompt 收官時跑 `routine-sync.py --apply`；今天沒有新案例
- [ ] pending（收件席位：任何能跑 `routine_host.py smoke` 的班，或哲宇，期限 2026-12-22，延續）launchd 共用冒煙測試停在 12-08，12-22 起 `ready` 轉 exit 1，八條會在同一天被 routine-sync 交回 Desktop。剩八天。本班沒跑：排程班無人在場，也不確定回滾是不是刻意的

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-embeddings-nightly` 或 `twmd-routine-audit-weekly`）`routine_host.py status` 裡 embeddings 連兩天停在 `running`，看一下是不是同一輪沒收尾
