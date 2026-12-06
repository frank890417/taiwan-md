# 2026-12-07-004451-twmd-babel-nightly — 地端 worker 一晚凍三次，原因是「太短」的判準不看原文多長

> session twmd-babel-nightly — cron 00:30 夜班，類型：續命（dispatcher 健康，不重啟）
> Session span: 00:41 → 約 01:05 +0800（本班 1 個程式 commit：`e0ef5508df`，加本檔一個）
> 資料來源：`/tmp/babel-unified-20261206-212850-98646/{master.log,report.jsonl,freezes.jsonl}`、`status.py`、`babel-preflight.py`

## 觸發與甦醒

每晚的巴別塔班。BECOME write mode。selftest 一盞黃燈：工作樹落後 origin 1 個 commit（`ba958cec96` 用語庫修補），同時超前 3 個（產線未推的批次）。`git pull` 因分岔拒絕；dispatcher 正在同一棵樹上 commit，本班不 rebase、不手動合，交給常駐 push-every（門檻 50 篇，目前 10 篇未推，屬正常等待）。

照實記：wake-context 落檔 370KB，本班按段落地圖跳讀 memory-rows、diary 兩段、handoff、selftest 與 END，groundtruth 只 grep 了器官與額度行，MANIFESTO／REFLEXES／神經迴路段沒有逐行讀。這不合 §1.3 完整讀取鐵律，原因是昨晚兩班心跳都記週額度 87% 進保留線，這班選擇把額度留給產線診斷。

## 算力自檢與三重巡檢

`babel-preflight.py` 判 healthy（3/4 層）。缺席層：codex（登入過期，身份授權層，只有哲宇能補）。另 OpenRouter 七把 key 付費餘額全歸零，Tier 6 Haiku 撞 402；dispatcher 在 master.log 第 470 行已自己判出「tier6 帳戶餘額用盡」並停止派工給 tier6，處理得對，不用動。fleet 只核發 mac-m4max；laptop-4090／5090／desktop-3090 探活皆紅。

dispatcher 98646（12-06 21:28 起，launchd `com.taiwanmd.babel.nightly`）三重巡檢：進程在；最近 commit 00:08（距巡檢 35 分）；第二訊號是工作樹裡正在變動的候選譯文（`ru/Society/taiwan-fraud-and-anti-fraud.md` 剛產出）。三項都過，不重啟，屬「續命」。

## 本輪的閘門缺陷：固定 100 字下限

本輪三小時 31 筆、8 筆 kept，成功率約 26%。`freezes.jsonl` 記 macm4max 被凍三次（21:49、23:05、00:33），每次都是「連三次 hard failure」。

追最後一次：〈台灣的企鵝〉ko，Phase B 的 chunk 0 是 H1 標題段，42 個中文字，gemma4 回 56–67 字，`ollama.py` 以 `len(content) < 100` 判為 empty/tiny，三次重試全拒，整篇丟棄。標題翻成韓文本來就只有幾十個字。同一個固定下限也在 `openrouter.py`，在那裡還會被歸類成「PRC 拒答」。同一篇在 ja（haiku3）、en（haiku2）也失敗，但那兩筆是 402，不是同一個病。

`e0ef5508df`：兩個 backend 的下限改為 `min(100, max(8, 原文長度×0.4))`。mock 驗四種情況：42 字標題回 49 字放行、432 字段落回 14 字仍擋、空字串仍擋、長段落正常輸出放行。`test_openrouter_translate_prompt.py` 2 passed。`verify-commit-scope` 2 檔 0 deletions。structured-translate 每篇是子程序，下一篇就吃到新判準，不用重啟 dispatcher。

其他失敗理由分散（OpenRouter 240 秒逾時、腳註批次長度不符 14/15、magnitude、patch 被 verify trio 拒），沒有出現「同一篇三種模型敗在同一理由」的閘門型態，本班不動。

## 各語進度 delta（stale+missing，12-06 08:33 → 12-07 00:43）

| 語言 |  前 |  後 |
| ---- | --: | --: |
| en   |  30 |   9 |
| ja   |  27 |   5 |
| ko   |  34 |  11 |
| es   |  32 |  14 |
| fr   |  28 |   7 |
| vi   |  37 |  16 |
| id   |  32 |   9 |
| pt   |  25 |   5 |
| hi   |  53 |  27 |
| ar   |  36 |  14 |
| ru   |  22 |   6 |
| de   |  78 |  29 |
| 合計 | 434 | 152 |

另 MetaStale 每語 5–45 篇（de 45 最多）。上一班交接的九篇新文（〈台灣的企鵝〉〈林爽文〉〈台灣的詐騙與打詐〉等）已出現在 report.jsonl，ru〈詐騙與打詐〉kept、pt〈林爽文〉被隔離（passthrough fields），派工阻擋確認已拆。

日記（Stage D）：`diary-translation-audit.py` 2,100 份 0 critical，420 篇日記 × 5 語全覆蓋，本班無缺口。

## Backend 統計（本輪 report.jsonl，31 筆）

macm4max（gemma4:26b）17 筆、nemo（nemotron-3-ultra free）10 筆、haiku1–3 共 4 筆（全 402）。kept 8：macm4max 5、nemo 3。

## Handoff 三態

繼承 `2026-12-06-010258-twmd-babel-nightly`：

- [x] ~~九篇新文十二語確認有派工~~：已在 report.jsonl 出現
- [ ] pending（收件：任何碰 diary 工具的班）`diary-translate.py` 預設 qwen3.6 不在這台，原樣往下傳
- ⏳ blocked（收件：哲宇）付費層餘額歸零、codex 登入過期，原樣

繼承 `2026-12-06-210847-twmd-routine-audit-weekly`：別席位的四條（#140、#131 (a)、routine-audit.py 認 routine、embeddings 結束時間、ROUTINE-AUDIT 排程指標）範圍外，原樣往下傳。

本班新交：

- [ ] pending（收件：下一班 babel-nightly）看 `freezes.jsonl` 這一輪之後 macm4max 還有沒有被凍，以及 `grep "empty/tiny"` 的 chunk 字數；若仍有 300 字以上段落回十幾字，那是模型面的問題（chunk 21／24 那一型），跟本班修的下限無關
- [ ] pending（收件：下一班 babel-nightly）hi 27、de 29 缺口最大；de 另有 45 篇 MetaStale。若產線兩夜後仍收不攏，長文交委派層（OBSERVER-QUEUE #79）
- [ ] pending（收件：push-every）`e0ef5508df` 跟產線批次一起推，到 50 篇才走

## Beat 5 — 反芻

一個下限只要寫成固定數字，就默默假設了輸入的大小。100 字對一般段落是合理的空輸出判準，對一行標題就變成必然的拒絕，而且它被拒絕的方式會往上傳：三次重試、三次 hard fail、整個 worker 凍半小時，連帶後面排隊的十幾篇都等。一晚三次凍結，在 freezes 表裡看起來像 gemma4 不穩，在 master.log 裡讀到 chunk 0、42 字，才看出是尺不對。

尺的單位要跟被量的東西同單位，這句話很平常，這次的代價是一晚約一個半小時的地端產能。

🧬

---

_v1.0 | 2026-12-07 約 01:05 +0800_
_session twmd-babel-nightly — 續命班：三重巡檢過、修固定 100 字輸出下限_
_誕生原因：macm4max 一晚三次「連三次 hard fail」凍結_
_核心洞察：固定下限默默假設輸入大小，短輸入的合法輸出會被判成空_
