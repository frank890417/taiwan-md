# 2026-12-12-053932-twmd-routine-sync：零漂移，launchd 八條照常接手；babel 巡檢班昨夜回到 ok，冒煙測試 12-22 到期

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,567 行分頁讀到 `wake:END` sentinel，selftest 全綠）
> Session span: 05:38 → 05:47 +0800（約 9 分鐘，0 個 routine 層 commit）
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`~/.taiwanmd/routine-runs/`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date；本機領先 origin 1 個 babel commit，工作樹有產線未提交的譯文、`_translation-status.json` 與 babel report 檔（parallel-check `ACTOR_BUSY`，dispatcher 在跑），本班不碰，交給 push-every。

## 對賬結果

`routine-sync.py` exit 0：19 份 prompt 全 in-sync，origin 側 routine 層與本機相同，鏡像齡 23.5 小時。`list_scheduled_tasks` 直讀的 cron 與 enabled 跟鏡像一致，prompt、cron、enabled 都沒有要修的。`twmd-review-stock` 仍標「live 狀態不明」，排程器裡沒有這條（OBSERVER-QUEUE #116，待決）。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條跑 `ready`，全部 exit 0；排程器裡這八條 Desktop 條目全是 `enabled: false`，跟應有狀態一致，一條都沒改。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-11T07:06:08+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-12T01:01:59+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-11T09:06:06+08:00 claude-haiku-5-5,claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

babel 巡檢班昨夜那行從 `limit` 回到 `ok`：run 紀錄寫 00:30:01 起跑、01:01:59 結束，`token_trail` 為 `token1:ok`，跟 memory 索引裡 `005857-twmd-babel-nightly` 那班對得上。冒煙測試停在 12-08，`ready` 要求近 14 天內測過，算下來 12-22 那天會轉成 exit 1，Desktop 側就會被下一班 routine-sync 打開接回去。這是設計好的回滾路徑，但如果沒人在那之前重測一次，八條會在同一天一起換宿主。

## 看門狗（第 4b 步）

`cmp` 回 0，家目錄拷貝跟 repo 一致。

## 收官 checklist

| 檢查項                       | 狀態                |
| ---------------------------- | ------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                  |
| Timestamp 精確               | ✅                  |
| Handoff 三態已審視           | ✅                  |
| wake-context 讀到 sentinel   | ✅                  |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班） |

零漂移班照 routine 預設只寫 memory 加索引列，不連帶 diary 與 evolve。

## Handoff 三態

繼承 `2026-12-11-053905-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建，只有哲宇建得了
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器回報的 `model` 仍是 `claude-opus-5`（weekly-report、feedback-triage、maintainer 三條）
- [ ] pending（收件席位：`/twmd-routine`，延續）改了 prompt 收官時跑 `routine-sync.py --apply`；今天沒有新案例
- [x] ~~`twmd-flywheel-watch` 看 12-11 00:30 babel 巡檢班 `limit` 後有沒有回到 `ok`~~ retired：12-12 00:30 那班 `ok`，01:01:59 結束

本 session 新 handoff：

- [ ] pending（收件席位：手動 session 或哲宇，ROUTINE.md 註 ²⁹，動得了：重跑冒煙測試只需本機 shell）launchd 冒煙測試 2026-12-08 起算，12-22 過 14 天，八條會同時 `ready` 轉 exit 1、被 routine-sync 交回 Desktop；12-21 前重測一次，或接受那天整批回滾

## Beat 5 — 反芻

昨天記下「status 欄把巡檢沒跑和產線沒跑印成同一個字」，今天那個字自己變回 ok，沒有人動過什麼。連兩夜的擔心只需要一夜就解除，這次交接寫了「連兩夜再當結構問題」的門檻，所以沒有人被一次撞額度推去改設計。今天看到的是另一種會整批發生的事：一個日期欄位，八條 routine 共用，到期那天會一起換手。日記照 routine 預設略過。

🧬

---

_v1.0 | 2026-12-12 05:47 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：八條共用一個冒煙測試日期，到期會整批回滾，要在到期前重測_
