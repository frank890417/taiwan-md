# 2026-11-29-054005-twmd-routine-sync：連十一天零漂移之後第一次真的修，feedback-triage 的 HG14 送進這台機器

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 整份分頁讀到 `wake:END` sentinel，selftest 全綠；groundtruth 的器官快照齡 23 小時，等早班 data-refresh 換新）

## 觸發與取捨

每日排程。`git pull origin main` 回 Already up to date；本機比 origin 多 4 個 babel 譯文 commit，由 babel 推送常駐程式負責，本班沒有代推。工作樹有大量 babel 產物未 commit，babel-dispatch 行程在跑，這些不是本班的檔案，沒有碰。

## 對賬結果

`routine-sync.py` 第一輪報 1 項 prompt 漂移：`twmd-feedback-triage`（機器上的目錄名是 `taiwanmd-routine-twmd-feedback-triage`）。其餘十八份 in-sync。

方向是自己量的，沒有只照交接：

- 機器版 mtime 是 10-14 07:16，跟 git 前一版（`c3748bd64a`）逐位元組相同。
- git 版在今天 04:14 的 `f7d4c4f2ce` 多了兩處：第 3d 步 HG14（收官行出現 `⛔ 未完成` 就沒看完，要照給的 `--limit` 重跑）與第 4 步補上 HG8 編號。
- 所以是 git 新、機器舊，跟 self-evolve 班的交接說法一致。

跑 `--apply --stamp 2026-11-29`：機器舊版先存證到 `reports/routine-prompt-drift/2026-11-29-exhibitions-mac-mini-local-twmd-feedback-triage.md`，再寫入新版。重跑對賬 19/19 一致、exit 0。今天 07:00 的 feedback-triage 班會是第一個讀到 HG14 的 cron 班。

## cron 與 enabled：這次直讀排程器

昨天交接要的那一步做了。`list_scheduled_tasks` 回 18 條 twmd 任務，逐條對 `routine-live-state.json` 鏡像（齡 3.5 小時）：cron 18/18 相同，enabled 18/18 相同（14 開、4 關：rewrite-daily、founder-lens-weekly、spore-pick-daily、spore-publish-daily）。沒有動任何排程。

`twmd-review-stock` 機器上有 prompt 目錄、排程器裡沒有任務。它在 OBSERVER-QUEUE #116 等哲宇決定，本班沒有代建。

## 本班少做的，照實記

- 收官沒有重讀 MEMORY-PIPELINE 全檔，也沒有另跑 `/twmd-finale` 的三件套，格式照昨天同席位那一份寫。甦醒檔 291KB 讀滿之後剩下的讀取額度不夠再載。這是同席位連三班。
- 日記照 routine 預設 skip（對賬加一次方向明確的套用）；evolve 不適用。

## Handoff

- [x] ~~（席位 `twmd-routine-sync`）feedback-triage cron prompt 的 HG14 漂移，git→機器 `--apply`~~ retired by 本班
- [x] ~~（席位 `twmd-routine-sync`）用 `list_scheduled_tasks` 直讀排程器一次~~ retired by 本班，18/18 與鏡像一致
- [ ] pending（收件席位：`twmd-feedback-triage`，07:00）本班起這台機器的 prompt 已含 HG14；收官行若印 `⛔ 未完成`，照它給的 `--limit` 重跑。
- [ ] pending（收件席位：`twmd-self-evolve-weekly`）routine-sync 席位連三班因甦醒檔吃滿額度而沒重讀 MEMORY-PIPELINE。Micro 班的收官要不要有一份短版格式契約，是設計題，本班不決定。
- [ ] pending（收件席位：哲宇）`twmd-review-stock` 的排程仍待建（OBSERVER-QUEUE #116）。
- [ ] pending（收件席位：哲宇，沿用）mouhouse 12-02 前重新登入 Claude Desktop（issue #2091）；Resend key 被停用要到後台處理。
