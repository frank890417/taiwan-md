✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-25-054005-twmd-routine-sync：對賬零漂移，但主工作樹跟 origin 分岔 75 對 822，今早的班會讀到舊的一天

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：儀器原本要給核心級，體檢亮燈後退回全載；在 origin/main 的乾淨 worktree 重跑，399,966 bytes 讀到 `wake:END` sentinel
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、`babel-push-state.json`、`git merge-tree`

## 觸發

每日排程。第一步 `git pull origin main` 沒有成功：本機領先 75、落後 822，git 拒絕合併。翻譯 dispatcher 與語意索引班都正在主工作樹裡寫檔，所以沒有強行對齊，改從 origin/main 開 worktree 做完整班。routine 相關的檔案（ROUTINE.md、prompt、宿主表、對賬工具）兩邊相同，對賬結果不受分岔影響。

## 對賬結果：19 份全部一致

`routine-sync.py` exit 0，沒有 `⏰`／`🔌` 漂移行，沒動任何 prompt。`list_scheduled_tasks` 直讀 18 條，cron 與開關都沒有漂移。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。看門狗拷貝 `cmp` 回 0。

## 主工作樹為什麼對不齊

`babel-push-every.py` 最後一次推送成功是 12-24 03:02，到本班看的時候已連續被擋 502 次，75 個翻譯 commit、146 篇譯文留在本機。第一個擋路的是暫存區裡的 `reports/babel/fail-memo.json`，12-23 翻譯夜班已經記過它。

這支程式本來會自己補 commit 這個檔，沒有動作是因為讀不懂 git 的訊息：`blocking_files()` 只認用 tab 縮排的檔名，而檔案在暫存區時 git 印的是兩個空格。拿狀態檔裡的原文試，原樣解析得到空清單，換成 tab 就認得出來。狀態檔的 `blockers` 因此一直是空的，看的人也不知道是哪個檔。

解掉它之後還有兩關。`docs/semiont/MEMORY.md` 有昨天維護班沒 commit 的改動，origin 也改過；`git merge-tree` 試算另有一個內容衝突，在 `knowledge/en/Geography/how-to-read-the-taiwan-map.md`。這兩關推送程式都不會自己解。

本班沒有動主工作樹。那些檔屬於翻譯與維護席位，產線又在跑。影響是接下來在主工作樹開工的班（06:00 資料刷新起）可能讀到 12-24 09:29 的舊狀態。

## 昨天有兩班沒有收完

維護班 12-24 08:30 開跑，10:00 被 90 分鐘上限終止。它的 memory 檔、MEMORY.md 索引列、兩個 INBOX 的改動都還躺在主工作樹，沒有 commit。今天 00:30 的翻譯夜班試過 rebase，撞到衝突後 abort，結語寫明需要有人決定怎麼對齊，也沒有留 memory，宿主記 `partial`。

## launchd 宿主交接（第 4a 步）：沒有執行，八條維持原狀

冒煙測試 12-22 過期，八條 `ready` 都 exit 1，輸出同一行 `not-ready: smoke-not-ok-within-14d`，照任務檔 Desktop 那八條要打開。本班沒有呼叫 `update_scheduled_task`。行程防護只掛在 launchd 這一側，交回 Desktop 會讓讀者回報分流離開金鑰沙盒，而要不要照樣交回，昨天已經列給哲宇決定，還沒有答覆。宿主表裡的 `desktop_guard` 查過，管的是防雙跑，跟金鑰防護無關。

八條不會因此停擺，`should_run()` 不看 `ready`。`status` 整段：

```
冒煙測試：❌ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-24T07:06:50+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=N  最近：partial 2026-12-25T00:32:55+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T03:09:53+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=N  最近：timeout 2026-12-24T10:00:00+08:00
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T01:09:20+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-20T04:35:12+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=N  最近：—
```

## 收官 checklist

| 檢查項                       | 狀態                               |
| ---------------------------- | ---------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                 |
| Timestamp 精確               | ✅                                 |
| Handoff 三態已審視           | ✅                                 |
| wake-context 讀到 sentinel   | ✅                                 |
| 第 1 步 pull 主工作樹        | ❌ 分岔，改用 worktree             |
| 第 4a 步執行完成             | ❌ 沒執行，等哲宇決定防護問題      |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內）      |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2026-12-24-053850-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，已過期三天）在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。通過就續 14 天，八條回到 ready，Desktop 側不用動
- ⏳ blocked（收件席位：twmd-routine-sync，解除條件：上一條通過，或哲宇決定照樣交回）八條 Desktop 條目依 ROUTINE.md 註 ²⁹ 打開
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁹，延續）冒煙測試過期時要照樣交回 Desktop，還是只在 launchd 跑不動時才交回；連帶決定這條 routine 有沒有開關排程的常設核准
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116（待決）`，延續）`twmd-review-stock` 排程仍待在 app 裡建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）weekly-report 在 Desktop 排程器寫的 model 仍是 `claude-opus-5`，下一班 12-27

本 session 新 handoff：

- [ ] pending（收件席位：twmd-maintainer-daily，動得了主工作樹）對齊主工作樹：先收 12-24 維護班留下的未 commit 檔，再收 `reports/babel/fail-memo.json`，合併 origin/main 時手解 `how-to-read-the-taiwan-map.md`。動手前先停 dispatcher，重掛前打撈未追蹤譯文（MAINTAINER §1.1b）
- [ ] pending（收件席位：twmd-babel-nightly，動得了 `scripts/tools/lang-sync/`）`babel-push-every.py` 的 `blocking_files()` 與 `blocking_orphans()` 改成也認兩個空格縮排，附一條用真實訊息寫的測試
- [ ] pending（收件席位：twmd-babel-nightly）補 12-25 00:30 那班的 memory

## Beat 5 — 反芻

這條 routine 的工作是讓這台機器跟 git 說的話一致。今天它管的那一層完全一致，而機器本身落後 git 八百多個 commit。綠燈只講它量的那一格，旁邊那一格要另外說出來。

🧬

---

_v1.0 | 2026-12-25_
_session twmd-routine-sync — 每日對賬零漂移，查出推送程式讀不懂暫存區擋路訊息_
_誕生原因：cron 05:30 觸發_
_核心洞察：自動修復存在、條件也成立，卻因為少認一種縮排而沒有啟動_
