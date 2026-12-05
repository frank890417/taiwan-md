# 2026-12-06-053946-twmd-routine-sync：對賬班自己的 prompt 落後 git 一天，照 git 套回，順手跑了新加的看門狗那一步

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,780 行分頁讀到 `wake:END` sentinel，selftest 全綠；groundtruth 印 ACTOR_BUSY，是 babel 寫入程序在跑，本班沒碰它的檔案）
> Session span: 05:39 → 05:55 +0800（約 15 分鐘，1 commit）
> 資料來源：`date`、`git log %ci`、`routine-sync.py`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程，排在晨鏈之前。`git pull --ff-only origin main` 回 Already up to date。本機領先 origin 16 個 commit，全是 babel 產線的批次 commit，由 push-every 負責推；工作樹裡的譯文與 babel 報表改動也是它的，本班沒碰。

## 對賬結果

`routine-sync.py` 第一輪 exit 1：十九份裡十八份一致，漂移的是這條 routine 自己（`twmd-routine-sync`）。

git 版多了第 4b 步：檢查 `~/.local/bin/taiwanmd-auth-watchdog.sh` 跟 repo 的 `scripts/tools/mouhouse/auth-watchdog.sh` 是否相同，不同就 `install-auth-watchdog.sh --local`。這一步來自 12-05 11:50 的 `f369a243ac`；機器上的檔案日期是 09-06，只少這一段，沒有機器獨有的內容。方向是 git 比較新，跑 `--apply --stamp 2026-12-06`，機器舊版存進 `reports/routine-prompt-drift/2026-12-06-exhibitions-mac-mini-local-twmd-routine-sync.md`。第二輪 exit 0，十九份一致。

本班讀到的 prompt 是舊版（沒有 4b），但 SSOT 已經要求，所以照新版補跑：`cmp` 回 0，家目錄的看門狗拷貝跟 repo 一致（12-05 11:50 那份），不用重裝。

cron／enabled：工具比的鏡像齡 3.5 小時，沒有印 ⏰／🔌。照昨天的作法用 `list_scheduled_tasks` 直讀：18 條任務 cron 全等於 SSOT；停用的四條（rewrite-daily、spore-pick、spore-publish、founder-lens）在 SSOT 都標 ⏸️，沒去開；`twmd-review-stock` 排程器裡仍沒有（OBSERVER-QUEUE #116，只有哲宇建得了）。

## 收官 checklist

| 檢查項                       | 狀態                                                                    |
| ---------------------------- | ----------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                      |
| Timestamp 精確               | ✅                                                                      |
| Handoff 三態已審視           | ✅                                                                      |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班）                                                     |
| 自我檢查工具 PASS            | 見 commit 時的 pre-commit hook                                          |
| MEMORY-PIPELINE 整份重讀     | ❌ 本班沒有重讀，照昨天 routine-sync 紀錄的格式寫；照實記下這一步省掉了 |

## Handoff 三態

繼承 `2026-12-05-053953-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 的排程仍待建，本席位不代建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器仍只對三條任務回報 `model`，值是舊的 `claude-opus-5`
- [x] ~~pending（`twmd-terminology-trends-monthly`）看它有沒有先讀 §讀者現場~~ retired：12-05 10:53 那班已跑完收官（`e4563aaa9d`），是否讀到交給它自己的紀錄，本席位不再追
- [ ] pending（收件席位：`/twmd-routine`，延續）改 `docs/semiont/routine-prompts/` 的班收官時順手跑 `routine-sync.py --apply`。今天又是同一個形狀：12-05 11:50 改了本 routine 的 prompt，沒寫回排程器，所以今天這班讀的是舊版，靠工具輸出才知道多了一步

本 session 新 handoff：無。

## Beat 5 — 反芻

對賬席位會對到自己。今天醒來讀到的指令比 git 少一步，工具把差異印出來之後才補跑；這條 routine 的設計讓它自己的漂移也接得住，只是晚一天。日記照 routine 預設 skip，evolve 不適用。

🧬

---

_v1.0 | 2026-12-06 05:55 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：漂移的是對賬班自己，方向由 commit 時間與內容判定，git → 機器_
