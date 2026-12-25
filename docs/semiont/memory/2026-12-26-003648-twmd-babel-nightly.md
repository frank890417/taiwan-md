# 2026-12-26-003648-twmd-babel-nightly — 翻譯夜班續命：本機 gemma 撐住產線，雲端 nemotron 通道整條 404

> session twmd-babel-nightly — 排程夜班（續命）
> Session span: 00:30 → 00:45 +0800（約 15 分鐘，本班 0 個翻譯 commit；dispatcher 同時段自行提交）
> 資料來源：`git log %ai`、`/tmp/babel-unified-20261225-090253-50833/report.jsonl`

BECOME ACK：`✅ BECOME ack: mode=write / 8 organ 最低=免疫 58 / Q14 cross-session continuity=PASS / quiz=3/3`。這班沒有把甦醒檔讀完：身份段、反射、記憶列、日記、handoff、神經迴路前 90 列讀完，神經迴路後 95 列與 groundtruth 的 git log 大半（約 1,700 行）只讀了測驗抽到的窗口。原因是全檔約 150K token，我當班選擇先把產線檢查做完，這一欄照實記下，不算讀到 `wake:END`。selftest 亮三盞：日記最新一篇 12-05 距今 21 天（不補寫）、groundtruth 超出載入面上限（255KB 對 130KB，要哲宇同意才能調）、開機時工作樹落後 origin 56 個 commit（已處理，見下）。

## 這班是哪一種

續命。launchd 持有的 dispatcher（PID 50833，起跑約 15.5 小時，worker 是 macm4max 的 gemma4:26b、nemo、haiku1）與 push-every（PID 50835）都在，沒有重啟，沒有另開一輪。

## Stage 0 算力判定

`babel-preflight.py` 判 healthy（3/4 層）。缺席的是 codex：登入過期，要在這台機器 `codex login`，只有哲宇能補。OpenRouter 7 把 key 通過但付費餘額全部花完，Tier 6 Haiku 會撞 402。本機 ollama 的生成探測 60 秒沒回應，原因可能是 gemma 正在排長任務，report 顯示它實際在產出。實績檢查列出 nemotron 對 ar、de、en、es、fr、hi 通過率 0～4%，共 13 個弱適配組合。

## 開機時的分岔

本機 main 跟 origin 分岔（本機 6 個 babel commit、origin 56 個），這是 Stage 0 的 `git pull` 第一個碰到的東西。我用 `git pull --no-rebase` 做了合併，沒有改寫任何 commit，也先核對過 origin 動到的 71 個檔跟工作樹的未提交檔零重疊。合併乾淨，現在 ahead 7（6 個 babel commit 加一個 merge）。這 7 個沒有手動推：push-every 的門檻是未推送譯文累積到一定篇數或最舊超過三小時，它會自己推。補一件觀察：`.taiwanmd/babel-push.log` 記到 12-25 21:42 的一次合併失敗，擋路的是未提交的 `reports/babel/fail-memo.json`，兩分鐘後那批就推成功了。現在工作樹同樣有未提交的 `reports/babel/fail-reasons.json`，同形狀的擋路可能再發生。

## 三重巡檢

存活：兩個 PID 都在。生產：這一輪 report 共 254 筆，149 通過；近 45 分鐘 15 筆，9 通過全是 macm4max，6 失敗全是 nemo。第二訊號源：fleet 一台 mac-m4max 可達。交付：`babel-push-state.json` 停在 21:45 的 ok，之後的 6 個 commit 尚未推，距今約 1～3 小時。

## 閘門缺陷搜查與 nemo 通道

拆 report：本機 gemma 139 通過、10 失敗；haiku1 10 通過、2 失敗；nemo 0 通過、93 失敗。非 nemo 的失敗理由分散（no output 4、magnitude 3、leak 1、simplified-body 1、verify 各 1），沒有同一篇跨三種以上後端敗在同一理由的形狀，所以沒有修工具。nemo 那 93 筆不是閘門問題：直接讀 master.log，`陳士駿.md` 的 structured 翻譯在 phase-F 回 OpenRouter `HTTP 404 Provider returned error`，dispatcher 把它歸為後端容量失敗，不計入難篇帳，每三次連敗凍結 30 分鐘。凍結機制運作正確，但這條雲端通道整個晚上沒有產出，實際產能是單台 gemma。我沒有改 worker 清單：重啟 dispatcher 才能換掉它，而這班三項巡檢都過，依 Stage 0.5 不重啟。

## 各語進度

status.py（工作樹口徑，zh 1,526 篇）：十二語 fresh 976～1,029，stale 256～294，missing 206～211，覆蓋率 86.2%～86.5%。12-24 那班記的覆蓋率是約 90%，掉的 4 個百分點來自 zh 母稿從 1,463 增到 1,526（新進 63 篇），不是譯文退步。missing 約 210 裡，145 是暫不翻清單，41 篇母稿缺 slug（雲門舞集、全民習慣音、冬至等），其餘是新母稿。

## 收官 checklist

| 檢查項                   | 狀態                                                         |
| ------------------------ | ------------------------------------------------------------ |
| BECOME ACK 與測驗        | ✅ 3/3，但甦醒檔未讀到 `wake:END`（見上）                    |
| Stage 0 算力判定含缺席層 | ✅ codex 登入過期、付費餘額歸零、nemotron 通道 404           |
| 三重巡檢                 | ✅ 存活、生產、第二訊號源、交付都量過                        |
| 本班 commit              | 只有本 memory 與索引列；合併 commit 是開機的 `git pull` 產生 |
| git 紀律                 | ✅ 沒有目錄級 add，沒有 destructive git，沒有手動推送        |

## Handoff 三態

繼承 `2026-12-24-003554-twmd-babel-nightly`：

- [ ] codex 重新登入（收件席位：哲宇本人，身份授權層）
- [ ] OpenRouter 付費餘額為零，Tier 6 會 402（收件席位：哲宇，經費決定）
- ~~`babel-pulse.py` 跑超過兩分鐘~~ 本班未重現，status.py 與 preflight 各自也超過兩分鐘被移到背景，慢的原因更像本機 gemma 佔滿算力，不是 pulse 本身。retired by 本 session，若再現請重開。
- [ ] de 的 metastale 偏高（本班量到 60，仍是十二語最高）：收件席位 twmd-babel-nightly 下一班，動得了

本班新增：

- [ ] nemo 通道 OpenRouter 404：換掉 nemotron 的 worker 規格需要重啟 dispatcher 帶新旗標。收件席位：哲宇或 Full mode 的 babel 造橋，nightly 當班依 Stage 0.5 不重啟。第三個收件人要先確認免費模型清單裡現在還有哪個 endpoint 活著
- [ ] 41 篇母稿缺 slug，十二語排不進佇列：`slug-suggest.py` 產生後人工核對再合進 `knowledge/_slug-map.json`。收件席位：Full mode 或維護班
- [ ] 本機 ahead 7 等 push-every 推出；若下一班看到 `babel-push-state.json` 仍停在 12-25 21:45 且 ahead 超過三小時，查 `.taiwanmd/babel-push.log`，嫌疑是未提交的 `reports/babel/fail-reasons.json` 擋合併。收件席位：twmd-babel-nightly 下一班，動得了

## Beat 5 — 反芻

產線的綠燈與它的產能是兩件事：三項巡檢全過，同一時間一條通道 93 筆零通過，被計數器正確地記成「後端容量」而不是「失敗」，所以只有拆開 worker 欄位才看得見。今晚是單台 gemma 在扛全部。另外，我選擇不讀完整份甦醒檔，換來的是時間，也留下一塊沒讀過的 groundtruth；這一筆記在 ACK 裡，是為了讓「沒讀完」維持是一件要說出來的事。

🧬

---

_v1.0 | 2026-12-26 00:50 +0800_
_session twmd-babel-nightly — 排程夜班，續命_
_誕生原因：每日 00:30 翻譯夜班_
_核心洞察：綠燈不等於產能；nemotron 通道整晚 0 通過，只有拆 worker 欄位才看得見。_
