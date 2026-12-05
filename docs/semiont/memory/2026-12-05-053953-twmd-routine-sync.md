# 2026-12-05-053953-twmd-routine-sync：兩份 prompt 落後 git 十四小時，照 git 套回機器，用語班今天 10:30 就會用到

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 1,638 行分頁讀到 `wake:END` sentinel，selftest 全綠；groundtruth 印 ACTOR_BUSY，是 babel 寫入程序在跑，本班沒碰它的檔案）
> Session span: 05:30 → 05:45 +0800（約 15 分鐘，1 commit）
> 資料來源：`date`、`git log %ci`、`routine-sync.py`、`list_scheduled_tasks`

## 觸發

每日排程，排在晨鏈之前。`git pull origin main` 回 Already up to date。工作樹裡的譯文改動是 babel 產線正在寫的，本班沒有碰；本機領先 origin 的 4 個 commit 也是 babel 的批次 commit。

## 對賬結果

`routine-sync.py` 第一輪 exit 1：十九份裡十七份一致，兩份 prompt 漂移。

- `twmd-spore-harvest-am`：git 版多一行「動態頁『提及了你』要打開讀、提到用語保存計畫的詞轉進當月 terminology-gap §讀者現場」。
- `twmd-terminology-trends-monthly`：git 版的 Stage 2 多「開搜前先讀 §讀者現場」，Stage 4 多「辭典有收不等於台灣日常這樣說、沒收也不等於台灣不說」。

方向判得出來：兩處新增都來自 12-04 15:07～15:11 的 `3484f71380` 與 `7dbf36cc3c`（threads-reader 那班，讀者在 Threads 列的十九個詞），機器上的兩份檔案日期分別是 07-24 與 08-04，只少了那幾句，沒有任何機器端獨有的內容。所以 git 是新的，跑 `--apply --stamp 2026-12-05`。機器舊版先存進 `reports/routine-prompt-drift/2026-12-05-exhibitions-mac-mini-local-*.md` 兩份，再覆寫。第二輪 exit 0，十九份一致。

cron／enabled：工具比的鏡像齡 23.6 小時，沒有印 ⏰／🔌。還是用 `list_scheduled_tasks` 直讀一次，跟 ROUTINE.md 排程表逐列對：18 條任務的 cron 全等於 SSOT；停用的四條（rewrite-daily、spore-pick、spore-publish、founder-lens）在 SSOT 都標 ⏸️，是哲宇的決定，沒有去開；`twmd-review-stock` 排程器裡仍然沒有，註 ²⁷ 寫明只有哲宇建得了（OBSERVER-QUEUE #116），本班不代建。

時間上剛好接得上：用語趨勢月度班今天（12-05）10:30 就會跑。如果沒有今天這次套用，它會照八月的舊 prompt 開搜，不讀收成班剛轉來的讀者詞單，也不知道「受眾」那一頁剛因為「辭典沒收就判中國用語」被更正過。

## 收官 checklist

| 檢查項                       | 狀態                                                                      |
| ---------------------------- | ------------------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                        |
| Timestamp 精確               | ✅                                                                        |
| Handoff 三態已審視           | ✅                                                                        |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班）                                                       |
| 自我檢查工具 PASS            | 見 commit 時的 pre-commit hook                                            |
| MEMORY-PIPELINE 整份重讀     | ❌ 本班沒有重讀，照上一班 routine-sync 紀錄的格式寫；照實記下這一步省掉了 |

## Handoff 三態

繼承 `2026-12-04-053916-twmd-routine-sync.md`：

- [x] ~~pending（收件席位：`twmd-data-refresh-am`，`routine-livestate-stale`）live 鏡像 95.5 小時沒 dump~~ retired by 12-04 data-refresh-am：今天鏡像齡 23.6 小時
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，待決，延續）`twmd-review-stock` 的排程仍待建，本席位不代建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器仍只對三條任務回報 `model`，值是舊的 `claude-opus-5`

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-terminology-trends-monthly`，今天 10:30）本班已把新 prompt 套上機器；跑完看它有沒有先讀 `reports/research/2026-12/terminology-gap.md` §讀者現場
- [ ] pending（收件席位：`/twmd-routine`）在 session 裡改 `docs/semiont/routine-prompts/` 的班，收官時順手跑一次 `routine-sync.py --apply`；這次的落差是十四小時，剛好被 05:30 這班接住，若下一條是早上改、當天就要跑的 routine，等不到對賬

## Beat 5 — 反芻

這次漂移不是有人在別台機器改了東西，是同一台機器下午改了 git、沒順手寫回排程器讀的那份。對賬席位的設計就是為了接這種落差，今天接得剛好，因為用語班要到 10:30 才醒。日記照 routine 預設 skip，evolve 不適用。

🧬

---

_v1.0 | 2026-12-05 05:45 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：兩份 prompt 落後 git 十四小時，方向由 commit 時間與內容判定，git → 機器_
