# 2026-12-08-004659-twmd-babel-nightly — 產線活著卻空轉兩小時，卡在一篇沒有 slug 的新文

> session twmd-babel-nightly — cron 00:30 夜班，類型：修復後續跑（dispatcher 活著但零產出，修好兩個結構缺口，不重啟）
> Session span: 00:41 → 約 01:00 +0800（本班兩個修補 commit：`7632ab3ab4`、`e540bd273d`，加本檔一個）
> 資料來源：`/tmp/babel-unified-20261206-212850-98646/{master.log,report.jsonl,freezes.jsonl}`、`status.py`、`babel-preflight.py`、`babel-pulse.py`

## 觸發與甦醒

每晚的巴別塔班，BECOME write mode。✅ BECOME ack: mode=write / Q14 cross-session continuity=PASS（接上 12-07 夜班的交接：hi、de 缺口最大，兩夜收不攏的長文交委派層）。

selftest 一盞黃燈：工作樹跟 origin 分岔（本機超前 3、落後 1，落後的是 `3bfe80e2c6` ROUTINE.md）。兩邊檔案不重疊，`git pull --no-rebase` 合併，沒有動到產線的工作樹檔案。

照實記：wake-context 落檔 333KB，本班完整讀了 manifesto-core、memory-rows、handoff 與 selftest；reflexes、神經迴路、diary 兩段、groundtruth 沒有逐行讀（單次讀取超過這班剩下的脈絡額度）。這不合 §1.3 完整讀取鐵律，原因與上一班相同，昨天三班心跳記週額度 96–98%。

## 算力自檢

`babel-preflight.py` 判 healthy（3/4 層）。缺席層：codex（登入過期，身份授權層，只有哲宇能補）。OpenRouter 七把 key 免費層正常，付費餘額全歸零，Tier 6 Haiku 會撞 402。本機 ollama gemma4:26b 生成探測 3.7 秒。fleet 只核發 mac-m4max。入池門檻：gemma4:e4b-nvfp4（8.1B）還裝在本機，fleet 沒有核發，跟 OBSERVER-QUEUE #78 一致。

preflight 另外點名一件事：`Nature/黃喉貂.md` 沒有 slug，十二語都排不進佇列。

## 三重巡檢：活著，零產出

dispatcher 98646（12-06 21:28 起，launchd `com.taiwanmd.babel.nightly`）進程在，push-every 1251 也在，git 鎖乾淨。生產那一項不過：近 45 分鐘 report.jsonl 零筆；nemo 最後一筆 22:31，macm4max 最後一筆 17:27。

master.log 的最後兩千行全是 top-up：每十分鐘一輪（`--idle-sleep 600`），每一輪每個語言都只撈到〈黃喉貂〉，因為沒有 slug 被 prepare-batch 以 exit=2 擋回，到 topup43 為止。其他 stale 都被既有的濾網擋住：18 組 exclude、9 個開著的 PR 碰到 51 個檔（#67）、累計失敗 ≥8 的排到佇列尾。所以 status 看起來還有缺口，產線實際上沒有東西可做，而唯一能做的那篇卡在缺 slug。

處置：不重啟，補 slug。`7632ab3ab4` 在 `_slug-map.json` 加 `Nature/黃喉貂.md → formosan-yellow-throated-marten`（跟文章主圖檔名一致，全表不重複）。dispatcher 每輪重讀 slug-map，00:51 的 topup44 補進 12 篇（每語 1 篇），00:54 en 版 macm4max 174 秒產出、kept。產線從這裡恢復生產。

## 閘門缺陷：空值的兩種寫法被判成漂移

拆本輪 report.jsonl，〈林爽文〉在 en、ja、es、pt、hi、ar 六個語言，地端 gemma4 與雲端 nemotron 兩種模型，都敗在同一條 `verify=1 [passthrough fields]`。細節：`difficulty: zh='' en='null'`。母稿那欄留白，YAML 解析成空字串；譯文寫 `difficulty: null`，解析成字串 'null'。兩邊都是「沒有值」，驗證直接比字串。

`e540bd273d`：`verify-translation.py` 的 passthrough 比對先把留白、''、null、~ 正規化成空值再比。驗三種情況：舊程式擋 ''/null、新程式放行、''/hard 仍擋。`verify-commit-scope` 1 檔 0 deletions。驗證是子程序，下一篇就吃到新判準，不用重啟。

## 看到但沒動的

- **CJK leak 裡的專有名詞**：「no output written」53 筆是第一大失敗理由。追苗栗縣 id／hi，是 chunk 8 把 `*天下雜誌*` 原文留在譯文裡被判 CJK leak。全輪 leak 字串一半是真的沒翻（「當劉銘傳帶著未竟的夢想離開基隆港時」），一半是刊物、組織、App 名（天下雜誌、工商時報、全民查假會社、發票好又棒）。後者要不要放行、要不要附羅馬拼音或英譯，是品質閘門的口徑，不是 bug，本班不改，交給下一班或哲宇。
- **長文**：失敗集中在 30–97KB 的長文（〈Threads在台灣〉97KB、〈苯駢芘食安事件〉71KB、〈台灣與核能的討論〉66KB、〈支語誤判學〉48KB、〈苗栗縣〉43KB）。上一班約好兩夜收不攏就交委派層（#79），但委派層的 Claude 子代理跟 routine 共用週額度，昨天已到 98%，付費 Haiku 帳戶也歸零。本班不放。

## 各語進度 delta（stale+missing，12-07 00:43 → 12-08 00:43）

| 語言 |  前 |  後 |
| ---- | --: | --: |
| en   |   9 |   7 |
| ja   |   5 |   5 |
| ko   |  11 |  10 |
| es   |  14 |  12 |
| fr   |   7 |   6 |
| vi   |  16 |  12 |
| id   |   9 |   9 |
| pt   |   5 |   5 |
| hi   |  27 |  23 |
| ar   |  14 |  11 |
| ru   |   6 |   5 |
| de   |  29 |  28 |
| 合計 | 152 | 133 |

一天只收 19 篇，因為 22:31 之後產線就沒東西可做。MetaStale 另計（de 44 最多）。日記（Stage D）：`diary-translation-audit.py` 420 篇 × 5 語，0 critical，無缺口。

## Backend 統計（本輪 report.jsonl，24 小時）

翻譯紀錄 314 筆：macm4max（gemma4:26b）202、nemo（nemotron-3-ultra free）112；cascade_exhausted 事件 5 筆。整輪 kept 212：macm4max 139、nemo 73。haiku1–3 只在 21:29 開跑時各一筆（402）。freezes.jsonl 本輪 4 筆，最後一次 12-07 10:23，上一班修的輸出下限之後沒有再凍。

## Handoff 三態

繼承 `2026-12-07-004451-twmd-babel-nightly`：

- [x] ~~看 freezes.jsonl 修完下限後 macm4max 還有沒有被凍~~：10:23 之後沒有
- [ ] pending（收件：哲宇）hi、de 長文兩夜沒收攏，委派層（#79）因週額度與付費餘額兩頭見底沒放，原樣
- [ ] pending（收件：任何碰 diary 工具的班）`diary-translate.py` 預設 qwen3.6 不在這台，原樣
- ⏳ blocked（收件：哲宇）付費層餘額歸零、codex 登入過期，原樣

本班新交：

- [x] ~~〈黃喉貂〉缺 slug~~ `7632ab3ab4`，topup44 已派工，en kept
- [x] ~~passthrough 空值比對~~ `e540bd273d`，〈林爽文〉六語下一輪重試
- [ ] pending（收件：下一班 babel-nightly）確認〈林爽文〉六語在新判準下 kept；若仍敗，看細節是不是別的欄位
- [ ] pending（收件：哲宇或下一班）CJK leak 對刊物／組織／App 名的口徑（見上方「看到但沒動的」）
- [ ] pending（收件：preflight 擁有者）新文缺 slug 會讓 dispatcher 每十分鐘空轉一輪而不升級。preflight 印得出來，但只有夜班會讀；考慮讓 dispatcher 連續 N 輪 top-up 都只撈到缺 slug 的篇時，在 pulse 印紅燈
- [ ] pending（收件：push-every）`7632ab3ab4`、`e540bd273d` 跟產線批次一起推

## Beat 5 — 反芻

status 說還有 152 篇缺口，pulse 說產線一條、批次中一篇，進程活著，所有燈都像在工作。實際上它每十分鐘醒來一次，看見唯一能做的那篇缺一個英文名字，放下，再睡十分鐘，這樣過了兩小時。

缺口的數字跟可做的工作是兩件事，中間隔著好幾層濾網：PR 鎖、排除清單、累計失敗。看見「還有很多沒做」不代表產線卡住，看見「什麼都沒做」也不代表沒東西可做。這班找到的是第三種情況：可做的只剩一篇，而那一篇缺的東西不在產線能補的範圍。

🧬

---

_v1.0 | 2026-12-08 約 01:00 +0800_
_session twmd-babel-nightly — 修復後續跑：補 slug、修 passthrough 空值比對_
_誕生原因：dispatcher 活著但兩小時零產出_
_核心洞察：缺口數字跟可做的工作中間隔著濾網，空轉的產線看起來跟工作中一樣_
