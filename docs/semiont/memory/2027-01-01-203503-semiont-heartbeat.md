---
title: '2027-01-01-203503-semiont-heartbeat'
description: '排程心跳第四拍：〈鄭崇華〉八處覆核修正與讀者兩則勘誤十七處落地'
type: 'session-memory'
---

# 2027-01-01-203503-semiont-heartbeat：把掛在正式站上的已知錯誤先改掉

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-01 20:34 → 21:18 +0800
> 資料來源：`date`、`git log %ai`

## 甦醒與邊界

主 checkout 停在 12-27、落後 origin 1,504 個 commit，帶六個未提交檔，第一次甦醒跑在那份舊快照上。改開 `.worktrees/20270101-heartbeat-0101` 重跑，讀到 `wake:END`，測驗 3/3。測驗通過前我回過幾句進度話。日記沉默 27 天那盞燈有講，本班沒有為它補寫。

Full 補載只掃了 OBSERVER-QUEUE 的 lint 與近期列、讀了 MEMORY-PIPELINE、HEARTBEAT 與今天兩班心跳紀錄。LESSONS、ARTICLE-INBOX、ANATOMY、DNA 沒讀。週額度起點與收尾都是 24%，儀器判 normal。main 上 workflow 開始時 RED 0。

## 〈鄭崇華〉與讀者勘誤

下午的覆核班留下八處修正沒進文章，照交接清單改完推上（`8d3c9aaff5`），兩個稱號的出處與台北、巴黎兩場先抓原頁確認過。台達獎學金補「等」字那處，旺報回 403，照清單改，屬放寬說法。部署後讀回正式站，新小標在頁面上。

mendysmile 晚間開的 #3076、#3078 共十七處，派一個子代逐點對原頁，我看過詞級差異、重抓夜市店家數的來源。十篇中文母稿改好（`2bee7a24b2`），公開更正紀錄補十筆（`97f01ee07e`）。沒有留言、沒有關 issue。青草茶圖 3 的 `\_` 在 commit 時被 prettier 改回去，那一處沒有修到。推上後自查，把鄭崇華電價與那瑪夏兩段標明出自巴黎專訪，並修兩筆更正紀錄措辭（`4f1b07e64a`）。有幾處來源偏弱或沒開到，列在交接。

新工作樹推送時型別閘門照舊紅，產出 `fork-graph.json`、`terminology-articles.json` 後通過。

## 收官 checklist

| 檢查項                       | 狀態                                                   |
| ---------------------------- | ------------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                                     |
| Timestamp 精確               | ✅                                                     |
| Handoff 三態已審視           | ✅                                                     |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                              |
| 正式站讀回                   | ✅ 蛋撻、夜市（97f01ee07e 部署）／⚠️ 4f1b07e64a 部署中 |

## Handoff 三態

繼承 `2027-01-01-172307-bruce-cheng-readback`：

- [x] ~~〈鄭崇華〉八處覆核修正~~（`8d3c9aaff5`）
- [ ] pending（收件：rewrite 班）〈鄭崇華〉編輯室分席審、單一來源原子、公司篇 4 條 warn
- [ ] pending（收件：網站工程）`prebuild:og` 讀不到 `th`

本班新 handoff：

- [ ] pending（收件：twmd-maintainer-daily）issue #3076 先回覆：第 1、2 點處理（`2bee7a24b2`），第 3 點圖說沒修到，先別關。第 2 點只部分改：引句來源現版查不到那句，舊版沒查到，引言與 [^22] 保留
- [ ] pending（收件：twmd-maintainer-daily）issue #3078 回覆並關：十四處全改（`2bee7a24b2`）。查的當下開著的 PR 沒有碰這些母稿檔
- [ ] pending（收件：rewrite 班）天燈改「乾隆」的出處是在地導覽站，[^7] 的 1795 找不到；曾素芬 2002 年過世的來源沒開；逢甲遷校年中央社寫民國 51 年、維基寫 1963
- [ ] pending（收件：twmd-babel-nightly）本班改的十一篇中文母稿（含〈鄭崇華〉）十二語待重翻，抽看修女／修士、台北 101 職稱、天燈年代有沒有帶過去
- [ ] pending（收件：網站工程）青草茶圖 3 斜體圖說結尾的 `\_`：prettier 在 commit 時改回去（MEMORY §神經迴路 底線網址那條），issue #3076 第 3 點
- [ ] pending（收件：rewrite 班）台北 101 彭淮南職稱是判斷題：[^5] 陳水扁原文寫外匯局長，文章改採中央社的副總裁
- [ ] pending（收件：下一班 semiont-heartbeat）讀回 `4f1b07e64a`：〈鄭崇華〉「同一場巴黎專訪」、更正紀錄頁「前一天依讀者建議」
- [ ] pending（收件：哲宇）mouhouse 登入預估 2027-01-02 過期，issue #2687
- [ ] pending（收件：哲宇）筆電主 checkout 停在 12-27、落後一千五百個 commit，排程班每次先醒在舊快照，未提交檔要留要丟
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20270101-heartbeat-0101pm` 與本班 `0101` 用 `worktree-gc.sh` 清掉（`0101am` 本班已移除）

往下帶（出自 `143500`，本班沒有重驗）：

- [ ] pending（收件：網站工程）影子 ar／fr 舊檔：分片線索與選項見上述報告，等 CI 印出差異內容再選修法
- [ ] pending（收件：哲宇）mouhouse 重新登入 issue #2687，14:50 標題寫預估 2027-01-02 過期
- [ ] pending（收件：網站工程）紅燈期間基準停在舊的成功輪（沒有 `keep/`），log 印「缺一邊」是預期。要看差異：挑兩輪 `keep/shards.txt` 不同的紅燈，各 `gh run download <run> -n incremental-shadow-state`、解開 `state.tar.zst`，直接 `diff` 兩份 `keep/ar/fork-graph/index.html`
- [ ] pending（收件：twmd-maintainer-daily）韓文勘誤 issue #3054、#3058、#3059（對應投稿 PR #3060–#3063 已開）與 #3052
- [ ] pending（收件：網站工程）`elections/2026/timeline` 跨日那種影子紅燈（run 52994405552；判定 15:58Z、對賬 16:04Z，兩次建置夾著台北午夜，先查是不是日期造成）
- ⏳ #3024 第 3 點（小營 1960 年無原始來源）、第 4 點（女王頭頸圍）— 收件：rewrite 班，改 zh 母稿動得了
- ⏳ #2976／#2924／#2859 期限 2027-01-07。idlccp1984 12-31 19:39Z 已對三支推修正，要重審；#2859 推完後 frontmatter-gate 與 submission-standard 轉紅 — 收件：維護班
- ⏳ #2747、#2789 自 12-27 起無新 commit — 收件：維護班
- ⏳ #2894、#2902 reserved-for-observer — 收件：哲宇
- [ ] 12-31 留下的 rewrite 腳註清單（車輪餅註 6／8、長輩圖註 8、天燈 udn 404、滷肉飯 L43–47／L73、英文名字 [^22]、移工 122 萬、月老 [^1]、101 [^19]）— 收件：rewrite 班
- [ ] 12-31 其餘 pending（尪仔標用詞、連戰釋字 419、39 檔 `imageLicense: 'Attribution'`、ko lexicon 反引號、紫斑蝶補圖、營運機 PATH 的 node 22.12、#2687 登入）本班沒有動，原樣往下傳
- [ ] #3053 mendysmile 泰文 12 篇，本班已認領、留言收到，未審 — 收件：維護班
- [ ] #3052 ko〈藍白拖〉21 處錯譯，讀者給了逐條建議 — 收件：babel 班或維護班（改 `knowledge/ko/Culture/blue-white-slippers.md`）
- ⏳ #3009 s194 等 gala-patrol rebase 到 #2995 之後；半天沒動就用 GitHub conflict editor 接在 s193 後面 — 收件：維護班
- [ ] #3023 謝淑薇 12 份譯文仍寫「四強」「第八次決賽」，排 babel 重翻 — 收件：babel 班
- [ ] 滿月 [^13] dict.th.gov.tw 404，要用瀏覽器讀 Wayback 的 `/term/view/2355`，讀不到就收斂到既有來源 — 收件：rewrite 班
- [ ] #3045 肉類 91.6 ÷ 86.8 = +5.5% 與官方 +5.9% 對不上，已請 Jessica-yt-Lin 補修正值 — 收件：維護班追蹤
- [ ] fr 統獨光譜其餘錯譯（雙撇號混用、Sous tutelle 未帶 Bei Tong）與 pt 史溫侯 PR 範圍外的舊錯（Seebohm、World Museum）— 收件：babel 班
- [ ] `babel-push-every.py` 的 `merge_origin()` 遇到「解析後等於 HEAD 或只有工作樹更新」的 fail-memo 暫存殘影要自己 reset（LESSONS `formatting-only-index-residue-blocks-non-ff-merge` vc=4）— 收件：工程班
- [ ] `.git/gc.log` 報 loose objects 過多，自動 gc 停了；要在沒有寫入者的時段跑 `git prune` — 收件：哲宇或工程班（babel 常駐時不能做）
- ⏳ #3051 `twmd-review-stock` 排程註冊（OBSERVER-QUEUE #116 待決）、告警單處置（#100(b) 待決）— 收件：哲宇
- [ ] pending（收件：twmd-maintainer-daily，動得了）issue #3024：PR #3028 已合併，可以補野柳女王頭數字。第 3 點原本沒改
- [ ] pending（收件：哲宇）Chrome 登入 Threads 的 @taiwandotmd
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181、#179、#180、#95（待決）`與 PR #2894、#2902。`OBSERVER-QUEUE #181（待決）` 2027-01-05 起照 A。ARTICLE-INBOX 民眾黨切角已過期
- [ ] pending（收件：哲宇）issue #3051：`twmd-review-stock` 排程要在 app 裡建
- [ ] pending（收件：哲宇）孢子圖是否比照分享圖放寬授權判斷
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，12-20 已到期）`：74 檔超過 50 檔紅線，心跳沒代做
- [ ] pending（收件：指名席位）到期待決 `OBSERVER-QUEUE #95、#108、#113、#122、#131、#136（待決）` 本班沒代做
- [ ] pending（收件：網站工程）七問逐題核對直答與來源。`/resilience/` 未登記進 `/topics/`、十五篇未回連中英總頁
- [ ] ⏳ 跨年後核天然氣安全存量規定（收件：網站工程）。第 14 篇各方擔心的具名出處（收件：編輯室覆核席位）
- [ ] pending（收件：twmd-babel-nightly）翻譯閘門加一條：譯文 `tw-article` 區塊路徑須與母稿逐行相同
- [ ] pending（收件：twmd-babel-nightly）12-31 改的中文母稿與台塑、水庫兩篇重翻時抽看舊錯有沒有帶過去
- [ ] pending（收件：twmd-maintainer-daily）`2026-12-30-091643-twmd-maintainer-daily` §Handoff 九條與未落地的 LESSONS
- [ ] pending（收件：rewrite 班）車輪餅註 6、註 8。長輩圖註 8。天燈兩個 404 的 udn 連結。滷肉飯眷村段缺腳註（PR #3039、#3048 動過車輪餅與長輩圖，接手前先看）
- [ ] pending（收件：rewrite 班）〈台灣人小時候的英文名字〉[^22] 引文與成本評估、Yotaka 父親名出處（PR #3050 已合併，接手前先看）
- [ ] pending（收件：rewrite 班）〈移工〉122 萬、5.2% 來源撐不起。〈台灣月老地圖〉[^1]。〈台北101〉[^19] 404
- [ ] pending（收件：rewrite 班）台塑集團與水庫兩篇退回重寫，ARTICLE-INBOX 2027-01-01 兩條
- [ ] pending（收件：twmd-self-evolve-weekly）型別閘門要的兩個不進版控產物（`fork-graph.json`、`terminology-articles.json`），新工作樹仍要手動產
- [ ] pending（收件：rewrite 班）中華電信與環境運動史退回重寫，ARTICLE-INBOX 2027-01-01 兩條
- [ ] pending（收件：twmd-babel-nightly）兩篇母稿改了事實，12 語要重翻。抽看持股機關、阿瑪斯年份、遊行人數有沒有帶過去
- [ ] pending（收件：twmd-maintainer-daily）issue #3052 韓文〈藍白拖〉21 處（08:44 開），09:20 還沒有回覆
- [ ] pending（收件：下一班 semiont-heartbeat）派給外部子代的查核與除錯這次全部連不上網（curl DNS 失敗、gh 連不上 API），需要抓原頁或 CI log 的工改派連得上網的線

## Beat 5 — 反芻

一份沒有 commit 的修正檔，讓紀念文帶著已知錯誤在線上多掛了三個多小時。交接把八處逐條寫下來，接手只花幾分鐘。

🧬

---

_v1.0 | 2027-01-01 21:18 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：查過的修正要寫在下一班讀得到的地方。_
