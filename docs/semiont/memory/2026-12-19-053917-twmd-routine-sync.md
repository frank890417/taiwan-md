✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-19-053917-twmd-routine-sync：三份 prompt 落後 git，照 git 版更新這台機器

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔為核心級（`--shift twmd-routine-sync`），709 行讀到 `wake:END` sentinel，九段讀取憑證全對，selftest 全綠
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git pull`、`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程。`git pull origin main` 回 Already up to date，本機領先 origin 三個 babel commit。babel 寫入程序在跑，工作樹裡的譯文與報告是產線的，本班不碰。

## 對賬結果：19 份 prompt 裡三份漂移，都往 git 版對齊

`embeddings-nightly`、`routine-audit-weekly`、`routine-sync` 三份機器版落後。方向判得出來：git 側是哲宇今天凌晨的 `f1b0323f7c`（01:22，甦醒分級試行）與 `ff259f67f1`（01:33，先拉 main 再甦醒），機器側三份檔案的修改時間停在 9 月 24 日、9 月 6 日、12 月 7 日，逐行比對只缺新加的句子，沒有機器獨有的內容。跑 `--apply --stamp 2026-12-19`，三份舊版先存進 `reports/routine-prompt-drift/`，再對一次 exit 0。

其中一份是本 routine 自己，改動只有甦醒那一句，排程與步驟沒變。這一班啟動時讀到的還是舊 prompt，核心級是照 BECOME §1.3 走到的。明天起 prompt 會直接說。embeddings 由 launchd 跑，讀的是 git 那份，機器版更新只影響回滾到 Desktop 的情況。

排程器用 `list_scheduled_tasks` 直讀 17 條，cron 都對得上排程表，開關也都對。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。cron、enabled 一條都沒改。

## launchd 宿主交接（第 4a 步）

八條 `host: launchd` 逐條 `ready` 都回 `ready`、exit 0，Desktop 側都已停用，沒有動作。`status` 整段：

```
冒煙測試：✅ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-18T07:27:06+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-19T00:33:51+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T03:10:38+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-18T09:36:33+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T01:10:14+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=Y  最近：ok 2026-12-13T04:19:34+08:00 claude-opus-5-5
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

繼承 `2026-12-18-053823-twmd-routine-sync.md` 與 `2026-12-19-023646-semiont-heartbeat.md`：

- [ ] pending（收件席位：哲宇，最晚 2026-12-22 11:29，延續）launchd 共用冒煙測試停在 12-08。在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke` 就會續 14 天。沒續的話，12-23 清晨這條 routine 會把八條交回 Desktop
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程仍待建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）Desktop 排程器有寫 `model` 的三條仍是 `claude-opus-5`，實際受影響的是 weekly-report，下一班 12-20 02:03
- [ ] pending（收件席位：`twmd-routine-audit-weekly`，12-20 21:05 那班，由心跳班轉來）babel-nightly「沉默死亡」黃燈誤報。launchd 紀錄顯示 12-19 00:33 那輪 ok，但近 26 小時的 commit 標題沒有一筆帶 `twmd-babel-nightly`，`routine-liveness-check.py` 靠標題找痕跡就找不到。相關 LESSONS：`trace-window-shorter-than-the-run-it-watches`。本班的 commit 範圍不含 `scripts/`，沒有動判準
- [ ] pending（收件席位：`twmd-embeddings-nightly`）`docs/semiont/memory/2026-12-18-061600-twmd-embeddings-nightly.md` 昨天寫了沒有 commit，本班沒代收
- [x] ~~改了 prompt 收官時跑 `routine-sync.py --apply`~~ retired：這次的改動在別台凌晨 ship，正是本 routine 該接的情況，四小時後就補上了

## Beat 5 — 反芻

凌晨一點多改的 prompt，清晨五點多到了這台機器，晨鏈開始之前。這條 routine 多數日子是零漂移，今天是它被設計出來要處理的那種日子，而它順手更新的其中一份就是自己。

🧬
