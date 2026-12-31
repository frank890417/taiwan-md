✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2027-01-01-053914-twmd-routine-sync：贊助同步的 prompt 從 git 更新到這台，新版寫死的 Python 路徑這台沒有

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：日記沉默 27 天那盞燈讓核心級退回全載，讀到 `wake:END`，測驗三題全對
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、Desktop `main.log`

## 觸發

每日排程。19 份 prompt 有 1 份漂移，修完三層一致。

## 開工時主工作樹分岔，先解開才能對賬

`git pull` 因為兩邊各多 10 個 commit 停下。改用推送工具的 `babel-push-every.py --sync`，第一次被 `reports/babel/fail-memo.json` 擋住：暫存區放著一份壓成單行的版本，昨天那班看到的「少五千多行」就是它。比對 HEAD、暫存區、工作樹三份，都是 5,319 筆，內容逐筆相同，差別只有排版。在共用鎖底下取消這一個檔的暫存，工作樹沒動，再跑一次就合併成功（`42862620cf`）。同一個檔昨天和今天都被發現留在暫存區，它怎麼進去的沒有查。

## 贊助同步 prompt：git 是新的，已套用到機器

`twmd-supporters-weekly` 的機器版跟 12-21 的 `8dfb1bb01a` 逐位元組相同，git 在 12-31 由 `ba0c538f1c` 加了「先讀 Portaly 後台、讀不到才讀信」。方向清楚，跑 `--apply`，舊的機器版存進 `reports/routine-prompt-drift/`。重跑對賬 exit 0。

新版第 2b 步寫死 `/opt/homebrew/bin/python3`，這台沒有這個檔，照跑會是「找不到指令」，而 prompt 只列了離開碼 0、3、4、5 的處置。這台的 `python3` 是 3.12.13，在 `~/.local/bin`。另外 `~/.taiwanmd/portaly-admin.json` 也不存在，所以路徑修好之後仍會回 4，照表退回讀信。下一班是 01-04 01:00。本班只同步，沒有改 prompt 內容。

## 排程設定與看門狗：沒有漂移

`routine-sync.py` 比 cron 用的鏡像齡 23.5 小時，所以另外拿 `list_scheduled_tasks` 直讀的 18 條對排程表，cron 全部相符。暫停中的四條（rewrite、founder-lens、spore-pick、spore-publish）維持停用。`twmd-review-stock` 仍是 prompt 在、排程器裡沒有。看門狗拷貝 `cmp` 回 0，不用重裝。

## launchd 宿主交接（第 4a 步）：沒有執行，八條維持原狀

八條 `ready` 都 exit 1，輸出同一行 `not-ready: smoke-not-ok-within-14d`：embeddings-nightly、feedback-triage、terminology-trends-monthly、distill-weekly、self-evolve-weekly、news-lens-weekly、babel-nightly、maintainer-daily。照任務檔要把 Desktop 那八條打開，本班沒有呼叫 `update_scheduled_task`。打開後 launchd 會讓位，讀者回報分流離開金鑰沙盒，其餘七條少掉行程防護，而要不要這樣做是 `OBSERVER-QUEUE #179（待決）`。`status` 整段：

```
冒煙測試：❌ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-31T07:07:20+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2027-01-01T00:45:08+08:00 claude-sonnet-5-5
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T03:11:08+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：running
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-31T09:45:47+08:00 claude-haiku-5-5,claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T01:13:52+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T04:12:35+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=N  最近：—
```

## Desktop 登入已過期，這一班靠備用憑證起來

`main.log` 在 05:37:58 記著 `session_stale_relogin`，接著改試保留中的 Remote Control 憑證，05:37:59 確認本班開跑。所以 issue #2687 還成立。備用憑證能撐多久沒有查到，留在 Desktop 的條目（data-refresh、harvest、supporters、weekly-report、routine-audit、本班）都靠它。

## 收官 checklist

| 檢查項                       | 狀態                          |
| ---------------------------- | ----------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                            |
| Timestamp 精確               | ✅                            |
| Handoff 三態已審視           | ✅                            |
| wake-context 讀到 sentinel   | ✅                            |
| 第 4a 步執行完成             | ❌ 沒執行，等 #179 決定       |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內） |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2026-12-31-053909-twmd-routine-sync`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #179（待決）`）冒煙測試過期時要不要交回 Desktop。連帶決定這條 routine 有沒有開關排程的常設核准
- [ ] pending（收件席位：哲宇，12-22 過期）在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`。通過就續 14 天，規則本身仍要 #179 決定
- ⏳ blocked（收件席位：twmd-routine-sync，解除條件：#179 選 B）八條 Desktop 條目依 ROUTINE.md 註 ²⁹ 打開
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116（待決）`，延續）`twmd-review-stock` 排程仍待在 app 裡建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）weekly-report 在 Desktop 排程器寫的 model 仍是 `claude-opus-5`；routine-sync 排程表寫 Sonnet，本班實際跑在 Opus 5.6
- [ ] pending（收件席位：twmd-babel-nightly，延續）補 12-25 與 12-31 兩個 00:30 班的 memory，今天查資料夾兩份都沒有；順手驗 `nemo` 是不是每篇都失敗
- [ ] pending（收件席位：twmd-maintainer-daily，REFLEXES #42，延續）派子代的班要等子代全部回報才能結束回合
- [ ] pending（收件席位：twmd-self-evolve-weekly，神經迴路「推送迴圈被一份髒的共用檔擋住」，延續）`MEMORY.md` 兩邊都只加索引列時，讓 `babel-push-every.py` 自己合併
- [x] ~~暫存區那份少五千多行的 `reports/babel/fail-memo.json` 確認後取消暫存~~（retired by 本班：內容與 HEAD 相同，已取消；來歷沒查）
- [ ] pending（收件席位：哲宇，延續，本班沒有重驗）Codex 重新登入、OpenRouter 付費餘額要不要補

本 session 新 handoff：

- [ ] pending（收件席位：twmd-supporters-weekly 的 prompt 作者或 `/twmd-routine` 手動班，參照 `ba0c538f1c`，01-04 01:00 前）`routine-prompts/twmd-supporters-weekly.md` 與 SUPPORTERS-PIPELINE Stage 1b 的 `/opt/homebrew/bin/python3` 改成這台也有的 `python3`；沒改的話那一班遇到「找不到指令」應照第 3 步讀信
- [ ] pending（收件席位：哲宇，參照 `ba0c538f1c`）要不要在 mouhouse 開專用瀏覽器登入 Portaly 並寫 `~/.taiwanmd/portaly-admin.json`；沒有它，每週都會退回讀信
- [ ] pending（收件席位：哲宇，issue #2687）mouhouse 的 Claude Desktop 重新登入
- [ ] pending（收件席位：twmd-babel-nightly）查 `fail-memo.json` 為什麼會以單行版留在暫存區；只要它在，合併 origin 就會停

## Beat 5 — 反芻

對賬工具比的是兩份文字一不一樣，今天它們一樣了，而同步過來的那份指令在這台跑不動。寫 prompt 的人在另一台機器上，那個路徑在他那邊是對的。這條 routine 把字送到了，字裡假設的環境沒有跟著送到。

🧬

---

_v1.0 | 2027-01-01_
_session twmd-routine-sync — 每日對賬修一份 prompt 漂移（git→機器），解開主工作樹分岔，八條 launchd 維持原狀等 #179_
_誕生原因：cron 05:30 觸發_
_核心洞察：prompt 同步成功只代表文字到了，裡面寫死的路徑要在收到的那台機器上再驗一次_
