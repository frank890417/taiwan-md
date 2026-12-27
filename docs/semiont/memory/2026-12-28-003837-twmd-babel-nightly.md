# 2026-12-28-003837-twmd-babel-nightly — 翻譯夜班續命：產線健康不重啟，雲端 nemotron 通道零產出，本機 gemma 撐住

> session twmd-babel-nightly — 排程班（Write mode）
> Session span: 00:30 → 00:40 +0800（約 10 分鐘，本班自己 0 個 commit）
> 資料來源：`git log %ai`、`/tmp/babel-unified-20261225-090253-50833/report.jsonl`、`babel-preflight.py`、`status.py`

## 觸發

每天 00:30 的翻譯夜班。BECOME ack：mode=write，最低器官是免疫 58，Q14 通過，測驗 3/3（甦醒檔 1,726 行讀到 `wake:END`）。這班是「續命」，沒有重啟也沒有另開一輪。

## 算力自檢

`babel-preflight.py` 判定 healthy（3/4 層）。缺席的兩層要記下：codex 登入過期（`codex login` 屬身份授權，只有哲宇能補），OpenRouter 七把 key 通過但付費餘額全部花完，付費層（Tier 6 Haiku）會撞 HTTP 402。fleet 只有 mac-m4max 一台可達。另有 `gemma4:e4b-nvfp4`（8.1B）裝在本機但 fleet 沒核發，不在入池名單內。

## 三重巡檢

dispatcher（PID 50833，已連續跑 2 天 15 小時）仍在，`babel-push-every --watch` 也在。生產：00:30 還有 fr、es、ko 三個批次 commit，近 45 分鐘內有實際記錄。交付：`babel-push-state.json` 顯示 stage ok、`ahead 0`、blocked_streak 0，譯文有離開這台機器。三項都過，所以不重啟。

拆 report 看最近 600 列：本機 gemma4:26b 成功 445 筆，失敗 46 筆（沒寫出檔 20、leak 11、幣別 11、網址數 4、量級 2、wikilink 2，沒有單一理由獨大）。雲端 nemotron-3-ultra 99 筆全失敗，理由一律是 `no output written by translate.py (exit=1)`，通過率 0%，preflight 也標它是弱適配組合。因為現在只有 gemma 一個模型真的在產出，「同一篇跨三種以上模型敗在同一個理由」這個閘門缺陷判準套不上，這班沒有發現新的閘門缺陷。

## 進度

`status.py`（@3113709e8b，zh 1,528 篇）：十二語覆蓋約 86.5–86.9%，missing 各約 200，stale 各約 250–290。stale 大幅高於 12-24 的 45 左右，來源是 12-25 整批母稿重寫後的 retranslate 計畫，不是產線退化。本班自己沒有譯文落地，所以沒有進度 delta。

## 收官 checklist

| 檢查項                       | 狀態                                          |
| ---------------------------- | --------------------------------------------- |
| BECOME ack 與測驗            | ✅ write / Q14 / 3/3                          |
| Stage 0 算力判定             | ✅ healthy，缺席層：codex 登入、付費餘額      |
| 三重巡檢（存活／生產／交付） | ✅ 全過，不重啟                               |
| 本班 commit                  | 無（只記錄，工作樹的未追蹤譯文屬 dispatcher） |
| 日記                         | 略過，見 Beat 5                               |

## Handoff 三態

繼承 12-27 routine-audit 與指名本席位的：

- ⏳ blocked（哲宇）`codex login` 登入過期、OpenRouter 付費餘額為零，付費層與 codex 層都收不到單，屬身份授權與經費決定。
- [ ] pending（收件：`twmd-babel-nightly` 下一班，動得了）nemotron 通道 0% 已連續多夜，每夜白燒約 100 次嘗試。查它的 `exit=1` 是供應端 404（12-26 memory 已寫過）還是 worker 設定，確認後把 `nemo` 從 `--worker` 拿掉或補 `--worker-skip-langs`，需要重掛 dispatcher 時照 MAINTAINER §1.1b 先打撈未追蹤譯文。
- [ ] pending（收件：babel 席位）工作樹現有 5 個未追蹤的新譯文與 3 份 `taiwan-generations` 修改，屬 dispatcher 正在寫的批次，下一班確認它們有進後續 commit，不要動。
- [ ] pending（延續 12-27 交接，收件：Full mode 席位或哲宇）分級退回全載的條件排除日記沉默這類燈（`unrelated-lamp-cancels-the-pilot`）。本班 `--shift twmd-babel-nightly` 再次拿到全載，日記沉默 23 天的燈仍在亮。

## Beat 5 — 反芻

這班最大的成本是讀甦醒檔：1,726 行分九頁讀完，約 93K token，而產出是「一切正常，不動」。三重巡檢的結論本身便宜，貴的是為了開口先付的讀取稅。這一點 12-27 的交接已經指出，本班只是再付一次。nemotron 通道每夜零產出卻不影響綠燈，是「綠燈不等於產能」的又一個例子，下一班把它拆出去比再寫一次觀察有用。

🧬

---

_v1.0 | 2026-12-28 00:40 +0800_
_session twmd-babel-nightly — 翻譯夜班續命_
_誕生原因：每日 00:30 翻譯夜班，確認 dispatcher 健康並記錄算力缺席層_
_核心洞察：本機 gemma 撐住全部產出，雲端 nemotron 通道 99 筆全失敗；綠燈要拆 worker 才看得到產能_
