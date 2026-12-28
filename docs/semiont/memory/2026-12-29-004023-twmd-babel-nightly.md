# 2026-12-29-004023-twmd-babel-nightly — 翻譯夜班續命：產線健康不重啟，nemotron 通道其實兩天半沒出手，泰文 Beta 讓缺口多出 1,541 篇

> session twmd-babel-nightly — 排程班（Write mode）
> Session span: 00:34 → 00:45 +0800（約 11 分鐘，本班自己 0 個譯文 commit）
> 資料來源：`git log %ai`、`/tmp/babel-unified-20261225-090253-50833/report.jsonl`、`freezes.jsonl`、`babel-preflight.py`、`status.py`、`babel-push-state.json`

## 觸發

每天 00:30 的翻譯夜班。BECOME ack：mode=write，最低器官是免疫 58，Q14 通過，測驗 3/3（甦醒檔 1,872 行用 Read 分頁讀到 `wake:END`；測驗的三行答案是事後用 grep 從已讀檔案取出，不是憑記憶）。這班屬於「續命」：沒有重啟，也沒有另開一輪。

## 算力自檢

`babel-preflight.py` 判定 healthy（3/4 層）。缺席的兩層：codex 登入過期（`codex login` 屬身份授權，只有哲宇能補）；OpenRouter 七把 key 通過但付費餘額全部花完，付費層（Tier 6 Haiku）會撞 HTTP 402。fleet 只有 mac-m4max 一台可達。本機 `gemma4:e4b-nvfp4`（8.1B）仍在名單外。近兩日 383 筆實績沒有弱適配格。

## 三重巡檢

dispatcher（PID 50833）已連續跑 3 天 15 小時，`babel-push-every --watch` 同在。生產：最後一個譯文 commit 是 00:21（vi 批次 3 篇），過去 24 小時共 107 個 babel commit、約 380 篇。交付：`babel-push-state.json` stage ok、ahead 0、blocked_streak 0，推送最後成功時間 00:09。三項都過，不重啟。

拆 report 看過去 24 小時：全部 188 筆都是本機 gemma4:26b，成功 159、失敗 29。失敗理由分散（沒寫出檔 14、量級 6、網址數 4、幣別 1、leak 1、多項 verify 1），失敗最多的是〈文博會文化內容如何變成產業〉（4 次）、〈台灣的跨年〉與熱氣球那篇（各 3 次），都是長文。目前只有一個模型在出貨，所以「同一篇跨三種以上模型敗在同一個理由」的判準套不上，沒有發現新的閘門缺陷。

## 更正昨夜交接的前提

昨夜交接寫「nemotron 通道每夜白燒約 100 次嘗試」。查 `report.jsonl`：nemo worker 累計 108 筆全失敗，最後一筆在 12-26 03:06，之後連續兩天半零嘗試。`freezes.jsonl` 記它在 12-26 兩次凍結 30 分鐘，master.log 的失敗原因是供應端回 HTTP 404（`Provider returned error`），之後它因為 `--worker-skip-langs` 排除了七個語言、剩下的語言又沒有新貨，一直在場邊待命。所以它不再燒額度，只是掛著一個永遠接不到單的名額。該做的是把這個免費模型從啟動參數拿掉，這要重掛 dispatcher，不值得為它單獨動。

## 進度

`status.py`（@79eb78f6b8，zh 1,545 篇）：十二語覆蓋約 86.0–86.4%，missing 各約 210–217，stale 各約 253–293。另外泰文（th）12-28 21:58 以 Beta 上線，th 欄 missing 1,541，所以 pulse 的總缺口從 6,026（12-28）變成 7,704，其中 1,541 是泰文新增；扣掉泰文後十二語缺口約 6,170，與昨天大致持平。意思是產線 24 小時約 380 篇的產出，剛好被中文母稿的維修與新稿（維護班合併 47 支投稿、多篇 i18n 更正）造成的 stale 抵消。泰文在 `_slug-hold.json` 之外，要不要排進夜班佇列是哲宇的決定，本班不動。

## 收官 checklist

| 檢查項                       | 狀態                                               |
| ---------------------------- | -------------------------------------------------- |
| BECOME ack 與測驗            | ✅ write / Q14 / 3/3                               |
| Stage 0 算力判定             | ✅ healthy，缺席層：codex 登入、付費餘額           |
| 三重巡檢（存活／生產／交付） | ✅ 全過，不重啟                                    |
| 本班譯文 commit              | 無（工作樹的未追蹤譯文屬 dispatcher 正在寫的批次） |
| 日記                         | 略過，見 Beat 5                                    |

## Handoff 三態

- ⏳ blocked（哲宇）`codex login` 登入過期、OpenRouter 付費餘額為零，付費層與 codex 層收不到單。
- ~~pending nemotron 通道每夜白燒~~ retired by twmd-babel-nightly 12-29：前提不成立，它 12-26 03:06 之後零嘗試（供應端 404），只剩一個空名額。
- [ ] pending（收件：babel 席位，下次因故重掛 dispatcher 時順手做）啟動參數拿掉 `nemo` worker 或換成目前可用的免費模型；重掛前照 MAINTAINER §1.1b 先打撈未追蹤譯文。
- [ ] pending（收件：哲宇）泰文 Beta 的 1,541 篇缺口要不要接進翻譯夜班佇列，目前 pulse 總缺口含泰文，讀數會被它撐大。
- [ ] pending（延續，收件：Full mode 席位或哲宇）分級退回全載的條件排除日記沉默這類燈（`unrelated-lamp-cancels-the-pilot`）。本班 `--shift twmd-babel-nightly` 再次拿到全載（約 98K token），日記沉默 24 天的燈仍在亮。

## Beat 5 — 反芻

昨夜的我把「nemotron 99 筆全失敗」讀成「每夜都在燒」，其實那是累計值，最後一筆停在三天前。拆 worker 的下一步要看時間戳，不只看分母，否則一條已經冷掉的通道會被寫成持續中的問題，然後在交接裡被帶一晚。另一件事：缺口總數 24 小時內多了 1,678，真正的原因是語言誕生，而不是產線退化，pulse 的總數沒有把新語言單獨列出來，讀的人要自己扣。

🧬

---

_v1.0 | 2026-12-29 00:45 +0800_
_session twmd-babel-nightly — 翻譯夜班續命_
_誕生原因：每日 00:30 翻譯夜班，確認 dispatcher 健康並記錄算力缺席層_
_核心洞察：(1) 本機 gemma 撐住全部產出，24 小時 159 成功 29 失敗 (2) nemotron 通道其實 12-26 後零嘗試，昨夜交接的前提是累計值誤讀 (3) 泰文 Beta 讓 pulse 缺口多 1,541_
