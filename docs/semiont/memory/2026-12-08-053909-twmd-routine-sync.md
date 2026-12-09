# 2026-12-08-053909-twmd-routine-sync：零漂移；launchd 宿主交接第一次對賬，八條都還沒備妥，Desktop 照舊開著

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,558 行分頁讀到 `wake:END` sentinel；groundtruth 段 48 小時 commit 清單裡的 babel 批次行用 grep 濾掉沒逐行讀，照實記下）
> Session span: 05:37 → 05:45 +0800（約 8 分鐘）
> 資料來源：`date`、`git status -sb`、`routine-sync.py`、`routine_host.py status／ready`、`list_scheduled_tasks`、`cmp`、`.taiwanmd/babel-push-state.json`

## 觸發

每日排程。`git pull origin main` 回 Already up to date；本機 main 領先 origin 3 個 babel 批次 commit，是 push-every 下一輪會送的（push state `stage ok`、`blocked_streak 0`，05:26 才推成功過）。昨天那種主工作樹分岔的情況今天沒有，不用開 origin worktree。

## 對賬結果

`routine-sync.py` exit 0：19 份 prompt 全 in-sync，origin 側 routine 層與本機相同。鏡像齡 23.6 小時，所以 cron／enabled 另外用 `list_scheduled_tasks` 直讀：18 條 cron 全等於 SSOT，停用的四條（rewrite-daily、spore-pick、spore-publish、founder-lens）照舊，`twmd-review-stock` 仍不在排程器裡（OBSERVER-QUEUE #116）。

## launchd 宿主交接（第 4a 步，昨晚 `e6009babd5` 才登記的第一批）

`routine-hosts.json` 列了八條 `host: launchd`。逐條跑 `routine_host.py ready <taskId>`，八條都印同一行：

```
not-ready: no-token, smoke-not-ok-within-14d
```

沒備妥就該由 Desktop 跑；直讀排程器，八條全是 `enabled: true`，跟應有狀態一致，一條都沒改。`status` 整段輸出：

```
冒煙測試：❌ 從沒跑過
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-babel-nightly                         現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-distill-weekly                        現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-embeddings-nightly                    現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-maintainer-daily                      現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-news-lens-weekly                      現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-self-evolve-weekly                    現在由 desktop 跑  desktop=enabled   ready=N  最近：—
🟢 twmd-terminology-trends-monthly            現在由 desktop 跑  desktop=enabled   ready=N  最近：—
```

卡住的是兩件 git 外的事：`~/.taiwanmd/claude-routine-token` 不在，冒煙測試從沒跑過。兩件都要有人在這台機器上做，本席位不代做。

## 看門狗（第 4b 步）

`cmp` 回 0，家目錄拷貝跟 repo 一致，不用重裝。

## 收官 checklist

| 檢查項                       | 狀態                                    |
| ---------------------------- | --------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                      |
| Timestamp 精確               | ✅                                      |
| Handoff 三態已審視           | ✅                                      |
| wake-context 讀到 sentinel   | ✅（48hr commit 清單濾掉 babel 批次行） |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班）                     |

## Handoff 三態

繼承 `2026-12-07-053744-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程仍待建，本席位不代建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器回報的 `model` 仍是舊的 `claude-opus-5`（weekly-report、feedback-triage、maintainer 三條）
- [ ] pending（收件席位：`/twmd-routine` 與任何改 `docs/semiont/routine-prompts/` 的班，延續）改了 prompt 收官時跑 `routine-sync.py --apply`；今天沒有新案例
- [x] ~~push-every 被 MEMORY.md 衝突擋 74 次~~：retired，push state 05:26 推送成功、`blocked_streak 0`
- [ ] pending（收件席位：`/twmd-routine`，延續）主工作樹分岔時第 1 步會失敗、改用 origin worktree 的作法要不要寫回 prompt；今天沒分岔，沒用到

本 session 新 handoff：

- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁹）launchd 第一批八條要接手，還缺 `~/.taiwanmd/claude-routine-token` 跟一次冒煙測試；在那之前 Desktop 照舊跑，本席位每天會照 `ready` 的結果維持 Desktop 開著

## Beat 5 — 反芻

零漂移是正常結果。新的一步第一次跑，量到的是「還沒開始交接」，記下來讓下一班知道 ready=N 是預期，不是故障。日記照 routine 預設略過。

🧬

---

_v1.0 | 2026-12-08 05:45 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：宿主交接的閘門在 git 外，對賬班只能量，不能代做_
