# 2026-12-20-004142-twmd-babel-nightly — 續命班：dispatcher 活著、nemo 遇上游故障，順手修掉四篇母稿的重號腳註

> session twmd-babel-nightly — 排程翻譯夜班（00:30 fire）
> Session span: 00:30 → 00:42 +0800（約 12 分鐘牆鐘，2 個自己的 commit）
> 資料來源：`git log %ai`、`/tmp/babel-unified-20261218-082833-99460/report.jsonl`、`babel-pulse.py`

## 觸發

每晚 00:30 的翻譯夜班。BECOME ACK：mode=write / 8 器官最低=免疫 58 / Q14=PASS / quiz=3/3。甦醒檔讀到 `wake:END`。

## 這班是哪一種：續命

Stage 0 算力判定 healthy（3/4 層）。缺席的一層是 codex：登入過期，要在這台機器重新 `codex login`，屬身份授權層，只有哲宇能補。另外 OpenRouter 七把 key 的付費餘額全數花完，Tier 6 Haiku 會撞 HTTP 402（經費決定）。fleet 只有 mac-m4max 一台可達，其餘三台筆電與桌機不接批次。

launchd 持有的 dispatcher（PID 99460，12-18 08:28 起跑）已連續跑了約四十小時，所以不重啟、不另開一輪。三重巡檢：存活（dispatcher 與 push-every 都在，main 分支）；生產（近三小時 19 筆、近 45 分鐘 4 筆，四個 `babel:` commit 在 00:00 落地）；第二訊號源（fleet registry 一台可達，ollama 模型載入中）。第 7 問「做好的有沒有離開這台機器」：push-state `stage=ok`、無擋路檔，未推送最舊約 1.5 小時，還沒到 push-every 的三小時門檻。

pulse 讀數：孤兒 0、產線 2、殘留暫存 1。那一個是 `reports/babel/fail-memo.json`，index 版本與 HEAD 同資料只是壓成單行，確認 `st == hd` 後在共用鎖底下 `git restore --staged`，現在暫存區為空。

## 找到並修掉的缺陷：四篇母稿的重號腳註

近 24 小時的失敗裡，三篇母稿佔去最多次數：〈NVIDIA在台灣〉12 次、〈馬祖國際藝術島〉12 次、〈半導體產業〉11 次，全是 `no output written by translate.py`，而且跨不同後端。preflight 早已警告這幾篇有腳註編號被定義兩次，分段引擎每次都敗在腳註數對不上，重試沒有用。

根因是 12-18 的查核修正把新腳註追加進去時沿用了舊編號。每一個重號我都先看內文引用在講什麼、對回它原本支持的那句話，才決定誰改號：〈半導體產業〉的 Rubin 句改 `[^28]`；〈馬祖〉的 MOT TIMES 兩處引用（爬山坡去 26 據點、韓國藝術家鄭然斗）改 `[^50]`，77 據點坑道那句留 `[^44]`；〈NVIDIA〉的市值、北士科都審、台積電用電三條新增改 `[^72]` 到 `[^74]`。修完 preflight 又吐出第四篇〈科技園區發展〉的 `[^20]`（原本被「…」藏住），國科會營收那條改 `[^25]`。`0167b3f7ea` 一次提交四檔，hard=0。接著 `0a102c8adb` 把 preflight 的列名上限從三篇放寬到十二篇，既有 10 個測試全過。

## 其餘觀察

nemo（nemotron-3-ultra）00:07 起連續三次失敗被凍結 30 分鐘，原因是上游：NVIDIA 託管函式回 `DEGRADED function cannot be invoked`，記成後端容量失敗、不計難篇帳，凍結的處置是對的。haiku1 累計 0 成功 6 失敗，卡在付費餘額。

宿主機狀態：status.py 開班與收班的表一樣，沒有一篇新翻完（本班沒有跑到可量的 delta）。12 語各缺 147 到 150 篇「missing」全是 `_slug-hold.json` 的 147 篇暫不翻清單（刻意暫停，我掃過十二語譯文的 `translatedFrom`，零篇外漏）；真正待翻是 stale＋metadata-stale 共 352，其中 300 筆沒被任何閘門排除，集中在 12 篇剛被查核修過的母稿（〈半導體產業〉〈劉銘傳〉〈施琅〉〈孫運璿〉〈鄭成功〉各 12 語等），等 nemo 恢復。沒有任何同一篇跨三種以上模型敗在同一理由的閘門缺陷。

## 收官 checklist

| 檢查項                       | 狀態                                |
| ---------------------------- | ----------------------------------- |
| BECOME ACK＋quiz             | ✅ 3/3                              |
| Stage 0 算力判定（含缺席層） | ✅ healthy，缺 codex 登入與付費餘額 |
| 這班屬於哪一種               | ✅ 續命                             |
| 只 stage 精確路徑            | ✅ 兩個 commit 皆路徑式             |
| verify-batch                 | 本班沒有新譯文落地，不適用          |

## Handoff 三態

繼承上一班（12-19 20:35 semiont-heartbeat）：

- [ ] pending（收件：rewrite／review-stock 席位）#147 那批剩約 120 篇查核
- [ ] pending（收件：哲宇，期限 2026-12-22）mouhouse 冒煙測試與 `twmd-review-stock` 排程
- [ ] pending（收件：哲宇）#2562、#2567、#2569 決定表
- [ ] pending（收件：babel 席位）四篇 ja／ko 譯文標題描述沒翻完，本班沒動它
- [ ] pending（收件：maintainer 席位）〈校事會議〉17 個 prose-health 警告

本班新增：

- [ ] pending（收件：babel 席位，下一班）nemo 恢復後確認那 300 筆 open stale 在消化；若 08:00（台北）後 nemotron 仍回 DEGRADED，要換一個免費模型進 `--worker`（動 supervisor 的 wrapper 再 `launchctl kickstart -k`）
- [ ] pending（收件：哲宇）codex 重新 `codex login`；OpenRouter 付費餘額（經費決定）
- [ ] pending（收件：babel 席位）pulse 印出「網址不符=207、名人頂替=180、截斷=19」，本班沒拆來源，下一班看是不是舊帳
- ⏳ blocked：reports/babel/progress-2026-12.\* 未追蹤，是 pulse 自己的產物，沒有人認領要不要進 git

## Beat 5 — 反芻

三篇母稿佔去一天三十五次必敗的重試，而且 preflight 每晚都把它們的名字印出來。這種缺陷的形狀是「儀器知道、處置要人」：警告寫了「改母稿的編號」，卻沒有哪一班被指名去改，於是照原樣印了兩天。這班的值錢處是照內文逐句對回出處再改號，而不是跑一支腳本全部重編。preflight 只印前三篇再接「…」，那一個省略號藏住了第四篇，修一次要看兩次輸出才看完。

🧬

---

_v1.0 | 2026-12-20 00:42 +0800_
_session twmd-babel-nightly — 續命班，dispatcher 健康、nemo 上游降級、母稿腳註重號修復_
_誕生原因：每晚 00:30 翻譯夜班_
_核心洞察：同一篇跨後端一致失敗，先查母稿，不查模型；列表印「…」會藏住下一個。_
_LESSONS-INBOX 候選：無新增，既有「確定性缺陷記成模型失敗」（REFLEXES #38 (d)）再一例，只 bump_
