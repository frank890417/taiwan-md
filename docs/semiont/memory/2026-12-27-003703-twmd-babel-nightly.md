# 2026-12-27-003703-twmd-babel-nightly — 翻譯夜班續命：產線健康，補 39 篇缺 slug

> session twmd-babel-nightly，排程夜班（續命）
> Session span: 00:30 → 00:50 +0800

BECOME ACK：`✅ BECOME ack: mode=write / 8 organ 最低=免疫 58 / Q14=PASS / quiz=未做`。甦醒檔讀到 `wake:END` 那一行，但 groundtruth 中間約 2,000 行是 48 小時 commit 清單（逐行對過，全是 commit 條目，沒有其他內容），我沒有逐行讀。測驗三題剛好都抽在那段，我選擇不為了過關回頭查那三行，所以不寫成通過。selftest 亮兩盞：日記最新一篇 12-05 距今 22 天（不補寫）、groundtruth 245KB 超出載入面上限 130KB（調上限要哲宇同意）。

## Stage 0 算力判定

`healthy`（3/4 層可用），缺席的層：

- codex：登入過期，要在這台機器重新 `codex login`，身份授權層，收件人哲宇。
- OpenRouter 七把 key 都通過但付費餘額全部花完，Tier 6 haiku 會撞 HTTP 402（經費決定）。
- 雲端 nemotron 通道近兩日 150 筆通過率 0%（ar/en/es/fr/ru 全 0），過去 24 小時 15 筆全是 no output written。
- 本機 gemma4:26b 生成探測 60 秒沒回應，但產線實際在出貨（見下）。

## 這班是哪一種

續命，沒有重啟，沒有另開一輪。launchd 持有的 dispatcher（PID 50833，12-25 09:02 起跑）與 push-every（PID 50835）都在。三重巡檢：存活過；生產過（近 24 小時 macm4max 157 通過／26 失敗，最後一筆 00:34，最後一個翻譯 commit 00:08）；第二訊號源過（fleetctl 核發 macm4max 三個 label，push-state 無阻塞、ahead 0）。

## 這班做的事

- 缺 slug 39 篇（雲門舞集、台灣番茄、墾丁、楊牧等）十二語都排不進佇列。`slug-suggest.py` 的預設免費模型回 404（跟 10-21 記的是同一個），改手寫 slug：先對 `_slug-map.json` 全部值與 `knowledge/en/` 檔名查過無碰撞，再合進去，commit `65046b59c3`，只 stage 這一個檔。〈鐵窗牌美食〉沒登記，投稿 PR #2671 還在等配圖與腳註，翻了會馬上過期。複查後 preflight 的缺 slug 只剩這一篇。

## 各語進度（status.py，zh 1,526 篇）

12 語覆蓋率 86.2%–86.6%，fresh 約 980–1,030、stale 256–292、missing 205–211、metastale 25–59。今晚中間沒有舊基準可比，delta 不寫。

## 失敗拆解（近 24 小時 macm4max）

26 筆失敗：no output 11、leak 4、currency 4、URL count 3、magnitude 2，沒有同一篇跨三種以上模型敗在同一個理由的閘門缺陷。nemo 的 15 筆全數失敗。

## Handoff 三態

- [ ] nemotron 通道 0% 還在吃 worker 位置，dispatcher 的 `--worker nemo=...` 要拿掉得重啟，本班不為此重啟。收件：下一個有重啟理由的班或 Full mode 席位（先確認 OpenRouter 是 404 還是額度）
- ⏳ codex 重新登入、OpenRouter 儲值，收件：哲宇
- [ ] `slug-suggest.py` DEFAULT_FREE_MODEL 404，改成可用模型。收件：Full mode
- [ ] 〈鐵窗牌美食〉#2671 定稿後補 slug。收件：維護班
- [ ] LESSONS `wake-context-prints-the-commit-list-twice` 這班又實測一次：groundtruth 中間 2,000 行 commit 清單讓讀完與測驗互相抵觸。收件：哲宇（放寬上限或截清單）

## Beat 5

這班唯一的新東西是補 slug 這個動作本身：偵測器每晚都在叫，但偵測器的建議工具壞了，所以叫了十幾天沒人修。工具壞掉讓該做的動作變貴，而提醒仍然免費。
