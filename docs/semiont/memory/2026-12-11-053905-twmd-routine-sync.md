# 2026-12-11-053905-twmd-routine-sync：零漂移，launchd 八條仍由它跑、Desktop 側全關；babel 巡檢班 00:30 撞五小時額度，產線照常

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,505 行分頁讀到 `wake:END` sentinel）
> Session span: 05:39 → 05:45 +0800（約 6 分鐘，0 個 routine 層 commit）
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`~/.taiwanmd/routine-runs/`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date；本機領先 origin 5 個 babel commit，工作樹有產線未提交的譯文與 report 檔（parallel-check `ACTOR_BUSY`，dispatcher 在跑），本班不碰，交給 push-every。

## 對賬結果

`routine-sync.py` exit 0：19 份 prompt 全 in-sync，origin 側 routine 層與本機相同，鏡像齡 23.5 小時（12-10 data-refresh 寫的）。`list_scheduled_tasks` 直讀的 cron 與鏡像一致。`twmd-review-stock` 仍標「live 狀態不明」，排程器裡沒有這條（OBSERVER-QUEUE #116，待決）。prompt、cron、enabled 都沒有要修的。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條跑 `ready`，全部 exit 0。排程器裡這八條 Desktop 條目全是 `enabled: false`，跟應有狀態一致，一條都沒改。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-10T07:05:54+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：limit 2026-12-11T00:30:10+08:00
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-10T09:13:34+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

## babel 巡檢班撞額度，產線沒停

`status` 那行 `limit` 的原因在 `~/.taiwanmd/routine-runs/twmd-babel-nightly.json`：00:30:05 起跑，4 秒後結束，訊息是五小時額度用完、00:40 重置，`token_trail` 為 `token1:limit`。被擋的是巡檢 session；它巡的 dispatcher 由 launchctl 另外持有，git log 從 01:49 到 04:41 仍有 es／de／id／ar 批次 commit，產線照常。今晚因此沒有 babel 夜班的 memory 與巡檢讀數。額度只有一個權杖槽，launchd 這側撞限時沒有退路，這是宿主設計的一部分，本班只記觀察。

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

繼承 `2026-12-10-053928-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建，只有哲宇建得了
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器回報的 `model` 仍是 `claude-opus-5`（weekly-report、feedback-triage、maintainer 三條）
- [ ] pending（收件席位：`/twmd-routine`，延續）改了 prompt 收官時跑 `routine-sync.py --apply`；今天沒有新案例
- [x] ~~`twmd-flywheel-watch` 確認 12-10 06:00 data-refresh 有沒有回來~~ retired：memory 索引有 `2026-12-10-060730-twmd-data-refresh-am`，16 個 dashboard 零過期

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-flywheel-watch` 09:30，動得了，只讀）`twmd-babel-nightly` launchd 巡檢班 12-11 00:30 狀態 `limit`（五小時額度），看今晚 00:30 那班有沒有回到 `ok`；連兩夜 `limit` 再當結構問題處理

## Beat 5 — 反芻

`status` 那一欄把「巡檢 session 沒跑」和「產線沒跑」印成同一個字。這次翻 run 紀錄、再對 git log 才分得開。日記照 routine 預設略過。

🧬

---

_v1.0 | 2026-12-11 05:45 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：宿主狀態欄的 limit 量的是巡檢班，產線活不活要另看 commit 時間戳_
