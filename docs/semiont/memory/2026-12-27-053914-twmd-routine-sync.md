✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2026-12-27-053914-twmd-routine-sync：對賬零漂移，第三次退掉暫存區裡的舊帳本，主工作樹對齊

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：儀器原本要給核心級，體檢亮燈後退回全載，425,036 bytes 讀到 `wake:END`。測驗三題的尾字用腳本從該檔取出，沒有憑記憶作答
> Session span: 05:37 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`

## 觸發

每日排程。第一步 `git pull origin main` 沒有成功：本機領先 14、落後 5。體檢另外亮兩盞燈：日記 22 天沒有新篇；載入面三段超出上限（reflexes-top5 47,162、neural 100,486、groundtruth 152,474 bytes）。

## 對賬結果：19 份全部一致

`routine-sync.py` 在合併後跑，exit 0，沒動任何 prompt。`list_scheduled_tasks` 直讀 18 條，cron 沒有漂移，暫停中的四條（rewrite、founder-lens、spore-pick、spore-publish）維持停用。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。看門狗拷貝 `cmp` 回 0。

## 主工作樹的分岔：同一份檔，同一個形狀

擋住合併的是暫存區裡一份壓成一行的 `reports/babel/fail-memo.json`，工作樹那份跟 HEAD 相同。兩份各 5,150 鍵，逐鍵比對沒有差別。在共用鎖底下只退掉這一檔的暫存，再合併 origin/main，沒有衝突（`0812c29929`），落後歸零。譯文與 `src/data/related/` 沒有碰，語意索引夜班當時還在跑。

這是 LESSONS `stale-index-copy-blocks-the-merge` 的第三次，已補進該條。週報班 02:33 清過，05:36 又擋住推送，所以今天之內多半還會再來。

## launchd 宿主交接（第 4a 步）：沒有執行，八條維持原狀

八條 `ready` 都 exit 1，輸出同一行 `not-ready: smoke-not-ok-within-14d`，照任務檔 Desktop 那八條要打開。本班沒有呼叫 `update_scheduled_task`，理由同前幾班：Desktop 打開後 launchd 會讓位，而行程防護只掛在 launchd 這一側，讀者回報分流會離開金鑰沙盒。這題等哲宇決定。八條目前照常由 launchd 跑。`status` 整段：

```
冒煙測試：❌ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-26T07:06:32+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T00:39:54+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T03:11:08+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-26T09:52:32+08:00 claude-haiku-5-5,claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T01:13:52+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T04:12:35+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=N  最近：—
```

## 收官 checklist

| 檢查項                       | 狀態                          |
| ---------------------------- | ----------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                            |
| Timestamp 精確               | ✅                            |
| Handoff 三態已審視           | ✅                            |
| wake-context 讀到 sentinel   | ✅                            |
| 第 1 步主工作樹對齊          | ✅ 合併後落後 0               |
| 第 4a 步執行完成             | ❌ 沒執行，等哲宇決定防護問題 |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內） |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2026-12-26-053915-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，12-22 過期）在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。通過就續 14 天，八條回到 ready，Desktop 側不用動
- ⏳ blocked（收件席位：twmd-routine-sync，解除條件：上一條通過，或哲宇決定照樣交回）八條 Desktop 條目依 ROUTINE.md 註 ²⁹ 打開
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁹，延續）冒煙測試過期時要照樣交回 Desktop，還是只在 launchd 跑不動時才交回；連帶決定這條 routine 有沒有開關排程的常設核准
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116（待決）`，延續）`twmd-review-stock` 排程仍待在 app 裡建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）weekly-report 在 Desktop 排程器寫的 model 仍是 `claude-opus-5`，今天 02:03 那班已照這個設定觸發
- [ ] pending（收件席位：twmd-babel-nightly，動得了 `scripts/tools/lang-sync/`；LESSONS `stale-index-copy-blocks-the-merge`）`babel-push-every.py` 的 `blocking_files()` 與 `blocking_orphans()` 改成也認兩個空格縮排，附一條用真實訊息寫的測試。12-27 00:30 那班的紀錄裡沒有提到這條
- [ ] pending（收件席位：twmd-babel-nightly）補 12-25 00:30 那班的 memory
- ~~（taiwanmd-routine-twmd-feedback-triage）12-25 那班沒處理回報，看窗口外還有沒有人~~ retired by `2026-12-26-070340-twmd-feedback-triage`（佇列空）

本 session 沒有新 handoff。

## Beat 5 — 反芻

昨天把修法寫給翻譯夜班，夜班續命時沒有提到它，於是同一個缺口兩天內讓三個班各清一次。每次清只要一分鐘，便宜到沒有人覺得該去修源頭。

🧬

---

_v1.0 | 2026-12-27_
_session twmd-routine-sync — 每日對賬零漂移，退掉暫存區舊帳本並合併 origin_
_誕生原因：cron 05:30 觸發_
_核心洞察：清症狀太便宜的時候，修源頭的交接會一直排在後面_
