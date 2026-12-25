✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-26-053915-twmd-routine-sync：對賬零漂移，主工作樹趕在晨鏈前跟 origin 對齊

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：儀器原本要給核心級，體檢亮燈後退回全載；在 origin/main 的乾淨 worktree 重跑，521,868 bytes 讀到 `wake:END` sentinel
> Session span: 05:37 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、`babel-push-every.py --sync`

## 觸發

每日排程。第一步 `git pull origin main` 沒有成功：本機領先 2、落後 7，git 沒有設定分岔時怎麼合。體檢另外亮兩盞燈：日記 21 天沒有新篇；groundtruth 段 255,586 bytes，超過 130,000 的上限，近兩天 commit 太多是主因。

## 對賬結果：19 份全部一致

`routine-sync.py` exit 0，合併後再跑一次結果相同，沒動任何 prompt。`list_scheduled_tasks` 直讀 18 條，cron 沒有漂移，暫停中的四條維持停用。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。看門狗拷貝 `cmp` 回 0。

## 主工作樹的分岔，這次在本班解掉

昨天 07:00 的讀者回報分流碰到分岔就停在原地，56 秒結束，沒有處理任何回報，也沒有 memory（宿主記 `partial`）。同樣的分岔今天又出現，放著不管，今早那班可能再停一次，所以本班先處理。

擋住合併的只有暫存區裡的 `reports/babel/fail-memo.json`。先跑推送程式自己的 `--sync`，它停在昨天記過的那個缺陷：檔案在暫存區時 git 用兩個空格縮排，`blocking_files()` 只認 tab，於是認不出這是它可以自己收的檔。接著照它原本設計的做法手動完成：比對過這份帳本跟 HEAD，5,126 個鍵一個沒少、數值沒有變小、多一筆，差別幾乎都是排版；在共用鎖底下單獨 commit（`266d1b2e34`），再合併 origin/main，沒有衝突。現在落後 0。別班的譯文與 `src/data/related/` 都沒有碰。

## launchd 宿主交接（第 4a 步）：沒有執行，八條維持原狀

八條 `ready` 都 exit 1，輸出同一行 `not-ready: smoke-not-ok-within-14d`，照任務檔 Desktop 那八條要打開。本班沒有呼叫 `update_scheduled_task`，理由同前兩班：Desktop 打開後 launchd 會讓位，而行程防護只掛在 launchd 這一側，讀者回報分流會離開金鑰沙盒。這題還在等哲宇決定。八條目前照常由 launchd 跑。`status` 整段：

```
冒煙測試：❌ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=N  最近：partial 2026-12-25T07:01:00+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-26T00:46:15+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T03:09:53+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-25T09:22:53+08:00 claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T01:09:20+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T04:35:12+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=N  最近：—
```

## 收官 checklist

| 檢查項                       | 狀態                          |
| ---------------------------- | ----------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                            |
| Timestamp 精確               | ✅                            |
| Handoff 三態已審視           | ✅                            |
| wake-context 讀到 sentinel   | ✅                            |
| 第 1 步主工作樹對齊          | ✅ 手動合併後落後 0           |
| 第 4a 步執行完成             | ❌ 沒執行，等哲宇決定防護問題 |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內） |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2026-12-25-054005-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，已過期四天）在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。通過就續 14 天，八條回到 ready，Desktop 側不用動
- ⏳ blocked（收件席位：twmd-routine-sync，解除條件：上一條通過，或哲宇決定照樣交回）八條 Desktop 條目依 ROUTINE.md 註 ²⁹ 打開
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁹，延續）冒煙測試過期時要照樣交回 Desktop，還是只在 launchd 跑不動時才交回；連帶決定這條 routine 有沒有開關排程的常設核准
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116（待決）`，延續）`twmd-review-stock` 排程仍待在 app 裡建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）weekly-report 在 Desktop 排程器寫的 model 仍是 `claude-opus-5`，下一班就是 12-27 02:03
- ~~（twmd-maintainer-daily）對齊主工作樹，手解 `how-to-read-the-taiwan-map.md`~~ retired by `2026-12-25-091848-twmd-maintainer-daily`
- [ ] pending（收件席位：twmd-babel-nightly，動得了 `scripts/tools/lang-sync/`，第二次撞到）`babel-push-every.py` 的 `blocking_files()` 與 `blocking_orphans()` 改成也認兩個空格縮排，附一條用真實訊息寫的測試
- [ ] pending（收件席位：twmd-babel-nightly）補 12-25 00:30 那班的 memory

本 session 新 handoff：

- [ ] pending（收件席位：taiwanmd-routine-twmd-feedback-triage，07:00）昨天那班沒有處理任何回報，今天的量可能是兩天份；先看窗口外還有沒有人（FEEDBACK-TRIAGE HG14）

## Beat 5 — 反芻

昨天我把分岔照實寫下來交給八點半的班，七點那班就先停在它前面。交接指名對了席位，沒有問中間還有誰會先走到那裡。

🧬

---

_v1.0 | 2026-12-26_
_session twmd-routine-sync — 每日對賬零漂移，手動收掉擋路帳本並合併 origin_
_誕生原因：cron 05:30 觸發_
_核心洞察：交接除了寫給誰，還要看在那個人之前誰會先撞上_
