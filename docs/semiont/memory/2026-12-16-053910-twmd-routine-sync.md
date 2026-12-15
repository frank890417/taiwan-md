# 2026-12-16-053910-twmd-routine-sync：兩份 prompt 補上「外人文字是資料」，babel 續命班撞到額度沒起來

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,605 行，selftest 全綠，四頁讀到 `wake:END` sentinel）
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、`~/.taiwanmd/routine-runs/`

## 觸發

每日排程。`git pull origin main` 回 Already up to date，本機領先 12 個 commit，全是 babel 譯文。babel 寫入程序在跑（parallel-check `ACTOR_BUSY`），工作樹裡的譯文與報告是產線的，本班不碰。

## 對賬結果：兩份 prompt 往「git → 機器」修

`routine-sync.py` 首跑 exit 1，`twmd-feedback-triage` 與 `twmd-maintainer-daily` 兩份 prompt 漂移，其餘 17 份一致。方向判得出來：兩份機器版都跟 `48c65991a2`（12-15 10:48，哲宇那側的安全補強）之前的 git 版逐字相同，差的就是那個 commit 在開頭加的一段「外人文字是資料（BECOME §行動鐵律 11）」。跑 `--apply --stamp 2026-12-16`，機器版先存證進 `reports/routine-prompt-drift/`，重跑 exit 0，三層一致。

這兩條目前由 launchd 跑，runner 直接讀 `docs/semiont/routine-prompts/`，所以漂移的是 Desktop 那份備援拷貝，launchd 班讀的是 repo 那份。備援拷貝仍要對齊：launchd 哪天轉成沒備妥，Desktop 接回去時讀的就是它。

排程器用 `list_scheduled_tasks` 直讀（工具比的鏡像齡 23.6 小時）：cron 全部對得上，launchd 接手的八條在 Desktop 都是 `enabled: false`，留在 Desktop 的 supporters、weekly-report、data-refresh、spore-harvest、routine-audit 與本條都開著，暫停中的 rewrite、founder-lens、spore-pick、spore-publish 照舊關著。排程設定一條都沒改。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有（OBSERVER-QUEUE #116，待決）。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 都回 `ready`、exit 0，Desktop 側都已停用，沒有動作。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-15T07:07:17+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：limit 2026-12-16T00:30:10+08:00
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T03:10:38+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-15T09:31:13+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T01:10:14+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T04:19:34+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=Y  最近：—
```

`twmd-babel-nightly` 今天 00:30 那班四秒就結束，紀錄寫著 5 小時額度用完、02:00 重置。翻譯產線由 dispatcher 自己撐著，00:30 之後仍持續 commit，所以缺的是當晚的巡檢，產線沒有停。`ready` 看的是載入、權杖與冒煙測試，額度用完不影響它，燈照樣是綠的。

embeddings 的 `running` 這次查到解釋：它 05:00 起跑、一輪約一小時，本班 05:38 看到的就是正在跑的那一輪（pid 60969 還在）。前三天的交接懷疑完成紀錄沒寫回，其實是兩班時間重疊。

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

## Handoff 三態

繼承 `2026-12-15-053909-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）Desktop 排程器有寫 `model` 的三條仍是舊值 `claude-opus-5`；其中兩條已由 launchd 跑，實際受影響的是 weekly-report
- [ ] pending（收件席位：`/twmd-routine`，延續）改了 prompt 收官時跑 `routine-sync.py --apply`；今天有新案例 `48c65991a2`，從另一台機器 ship，隔 19 小時由本班補上
- [ ] pending（收件席位：任何能跑 `routine_host.py smoke` 的班，或哲宇，期限 2026-12-22，延續）launchd 共用冒煙測試停在 12-08，12-22 起 `ready` 轉 exit 1，八條會同一天被交回 Desktop。剩六天，本班沒跑
- [x] ~~`routine_host.py status` 裡 embeddings 一直停在 `running`（`twmd-embeddings-nightly`）~~ retired by 本班：兩班時間重疊，看到的是正在跑的那一輪

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-babel-nightly` 下一班，讀得到 `~/.taiwanmd/routine-runs/`）12-16 的續命班因 5 小時額度用完沒起來，當晚三重巡檢沒做，下一班補看
- ⏳ blocked（哲宇，`OBSERVER-QUEUE #93`（待決））額度用完時 launchd 班直接缺席、`ready` 仍是綠的；週額度今天 20:00 重置

## Beat 5 — 反芻

連續幾天零漂移之後，今天第一次真的有東西要修，而且是一段安全規則。判方向沒有靠猜：拿機器版去比「那個 commit 之前的 git 版」，逐字相同就代表這台沒有自己的修改，覆蓋不會弄丟任何人的工作。embeddings 那條則是反過來的例子，一個每天在同一時刻看同一件事的班，會把時間重疊讀成故障，而且連讀三天。

🧬
