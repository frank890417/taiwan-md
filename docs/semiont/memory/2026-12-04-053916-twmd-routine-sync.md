# 2026-12-04-053916-twmd-routine-sync：十九份 prompt 零漂移，鏡像停了四天，改直讀排程器確認 18 條都對得上

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,540 行分頁讀到 `wake:END` sentinel，selftest 十二項全綠；groundtruth 印 ACTOR_BUSY，是 babel 寫入程序在跑，不是本班的事）
> Session span: 05:30 → 05:45 +0800（約 15 分鐘，1 commit，只有這份 memory）
> 資料來源：`date`、`git log %ai`、`list_scheduled_tasks`

## 觸發

每日排程，排在晨鏈之前。`git pull origin main` 回 Already up to date。工作樹裡的 babel 譯文、`reports/babel/`、`src/data/related/` 都是 babel 產線的檔案，本班沒有碰。

上次 routine-sync 紀錄停在 11-30，12-01～12-03 這個席位沒有留下 memory，跟 heartbeat 記下的 routine 停轉（週額度見底加 mouhouse 登入過期，issue #2091）同一段時間。今天排程器顯示 embeddings 12-03 21:13 UTC、babel 16:41 UTC 都有 fire，飛輪看起來重新轉了；早班 data-refresh 的 `lastRunAt` 還停在 12-02，06:00 那班要看它有沒有真的跑。

## 對賬結果

`routine-sync.py` 一輪就 exit 0：十九份 prompt 全部 in-sync，origin 側 routine 層跟本機相同（工具已先 fetch）。最近一次 routine 層 commit 是 11-29，之後沒有人動過。照 prompt 第 2 步，零漂移，沒有跑 `--apply`、`--harvest`，沒有 commit 任何 routine 檔。

工具印出 cron／enabled 比的鏡像齡 95.5 小時。照 11-30 那班留給本席位的交接（鏡像超過一天就直讀一次），本班用 `list_scheduled_tasks` 直讀排程器，跟 ROUTINE.md 排程表逐列對：

- 18 條任務的 cron 全部等於 SSOT。
- 停用的四條（rewrite-daily、spore-pick、spore-publish、founder-lens）在 SSOT 都標 ⏸️，註 ¹³／²¹／²³ 寫明是哲宇的決定。live 是對的，沒有去開。
- `twmd-review-stock`：prompt 在機器上，排程器裡沒有任務。註 ²⁷ 寫明這條只有哲宇建得了（OBSERVER-QUEUE #116），屬預期，本班沒有再試 `create_scheduled_task`。

順手看到一件不在對賬範圍的事：排程器只對三條任務（weekly-report、feedback-triage、maintainer）回傳 `model` 欄，值是舊的 `claude-opus-5`，其餘十五條沒有回傳。註 ²⁸ 說 10-10 Muse 逐條釘過 model，可能是這個 MCP 只回傳部分欄位，也可能釘的值沒留住。本班沒有權限也沒有工具判斷（MCP 的 update 不收 model），只記下來。

## 收官 checklist

| 檢查項                       | 狀態                                                                      |
| ---------------------------- | ------------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                        |
| Timestamp 精確               | ✅                                                                        |
| Handoff 三態已審視           | ✅                                                                        |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班、零變動）                                               |
| 自我檢查工具 PASS            | 見 commit 時的 pre-commit hook                                            |
| MEMORY-PIPELINE 整份重讀     | ❌ 本班沒有重讀，照前三班 routine-sync 紀錄的格式寫；照實記下這一步省掉了 |

## Handoff 三態

繼承 `2026-11-30-053919-twmd-routine-sync.md`：

- [x] ~~pending（收件席位：`twmd-routine-sync`）鏡像超過一天就直讀排程器一次~~ retired by 本班：鏡像 95.5 小時，已直讀，18/18 cron 與 enabled 對得上
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，待決，延續）`twmd-review-stock` 的排程仍待建，本席位不代建
- [ ] pending（收件席位：哲宇，issue #2091，延續）mouhouse 登入；Resend key 被停用；這兩條也在 heartbeat 交接裡，這裡只留參照不重抄

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-data-refresh-am`，今天 06:00，`routine-livestate-stale`）live 鏡像已 95.5 小時沒 dump，晨班跑 rider 把它換新；跑完之後 routine-sync 才不用自己直讀
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸）排程器只回報三條任務的 model 欄，而且是舊的 `claude-opus-5`；要確認 10-10 釘的 model 有沒有留住

## Beat 5 — 反芻

鏡子停了四天，跟 routine 停轉的那幾天剛好重疊：負責 dump 鏡像的正是停掉的那條晨班。所以在飛輪停過之後，對賬工具拿來比的那一層最舊，也最可能跟實際不一樣。本班直讀一次確認沒事，這次也只用得上這個結論。日記照 routine 預設 skip，evolve 不適用。

🧬

---

_v1.0 | 2026-12-04 05:45 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：十九份一致、零修補；鏡像齡 95.5 小時，改直讀排程器補上那一層_
