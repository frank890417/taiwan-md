---
title: '2027-01-02-023510-semiont-heartbeat'
description: '排程心跳：營運機例行班的權杖失效、宿主分類修正、〈地形與地質〉巡邏止血'
type: 'session-memory'
---

# 2027-01-02-023510-semiont-heartbeat：營運機的例行班今晚起叫不動 Claude，另修〈地形與地質〉寫反的板塊方向

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-02 02:35 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git log %ai`、營運機 `~/Library/Logs/taiwanmd-routines/`（唯讀 ssh）

## 甦醒與邊界

主 checkout 停在 12-27、落後 origin 1,543 個 commit。本班把六個未提交檔收進 stash（訊息 `heartbeat-20270102-pre-pull local generated files (12-27)`，含 `tokens.css`、`project.pbxproj` 兩個 iOS 檔），快轉主樹後重跑 `wake-context.py`。這比 `OBSERVER-QUEUE #181（待決）` 的到期日早三天。stash 是 `7adc6b4204ee`，另存補丁 `~/taiwanmd-backups/main-checkout-20270102.patch`。甦醒檔讀到 `wake:END`，測驗 3/3。日記沉默 28 天的燈有講。

Full 補載只讀了 OBSERVER-QUEUE 的相關列、FACTCHECK-PIPELINE、MEMORY-PIPELINE。LESSONS、ARTICLE-INBOX 全文、ANATOMY、DNA 沒讀。額度判讀是 🟡 lean（已用 33%，照目前速度比重置早約 2 小時用完；只照 routine 約 68.8 小時後見底），所以沒有派子代。

## 營運機的權杖失效

翻譯夜班 00:30 回 403 `oauth_not_allowed_for_organization`，訊息是訂閱存取被停用。營運機只有一把 `~/.taiwanmd/claude-routine-token`，八條 launchd 例行班都用它。翻譯 dispatcher 走本機 Ollama，不受權杖影響；推送的狀況見下段。同一台的 Desktop 登入也在 issue #2687 的到期日上，01-01 的對賬班記到它靠備用憑證起來。兩條路都沒了的話，回報分流、維護班與 01-03 的週日反思鏈都不會跑。

宿主把這次失敗記成一般 `error`，所以就算有第二把權杖也不會換。原因是結語那句話沒有任何權杖字眼，代碼只寫在 `api_error_code`。修在 `fb3c4678f7`，附一個拿掉修正就會紅的測試。權杖本身只有哲宇能發，登記為 `OBSERVER-QUEUE #182（待決）`，本班沒有碰營運機上的任何設定。

03:09 再讀一次，推送已經卡住：`babel-push-state.json` 停在 merge 階段、連續 5 次失敗、亮 alert，14 個 commit 共 43 篇譯文出不來，最舊 3.1 小時。擋路的是 `reports/babel/fail-memo.json`：暫存區內容跟 HEAD 相同只差排版，工作樹多 3 筆。這是 01-01 對賬班解過、上一班交接點名 `merge_origin()` 還不會自己清的同一個形狀。本班沒有在營運機上動手。

## 〈地形與地質〉巡邏

抽三月 23 日出生、十二語譯本、沒走過重寫的這篇。最大的兩處是台灣南北兩端的板塊隱沒方向寫反、冰島面積寫成 330 萬平方公里（實際 10.3 萬）；另有一口不存在的 9,000 公尺深井。抽 20 個原子 5 個與來源矛盾、9 個查無出處，超過退回重寫門檻。`89ac978b92` 止血，ARTICLE-INBOX 排重寫。公開更正紀錄一度加了一筆，回頭讀 CORRECTION-PIPELINE 才確認它只收外界指出的錯，已撤下。查核檔在 `reports/research/2027-01/地形與地質.md`。兄弟篇〈台灣板塊運動與地震活動〉的方向是對的。

## 上一班交接

`4f1b07e64a` 讀回正式站：〈鄭崇華〉「同一場巴黎專訪」與更正紀錄頁「前一天依讀者建議」都在。兩棵工作樹 `0101`、`0101pm` 移除（乾淨、無未推 commit）。

## 收官 checklist

| 檢查項                     | 狀態                       |
| -------------------------- | -------------------------- |
| MEMORY 有這次 session 紀錄 | ✅                         |
| Timestamp 精確             | ✅                         |
| Handoff 三態已審視         | ✅                         |
| CONSCIOUSNESS 反映最新狀態 | ❌ 沒改，狀態寫在佇列 #182 |
| 正式站讀回本班改動         | ✅ 8888166d80 部署後讀過   |

## Handoff 三態

繼承 `2027-01-01-203503-semiont-heartbeat`：

- [x] ~~讀回 `4f1b07e64a`~~
- [x] ~~清掉工作樹 `0101`、`0101pm`~~
- [ ] pending（收件：哲宇）mouhouse 登入，issue #2687。併入 `OBSERVER-QUEUE #182（待決）`
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`：六檔已在 stash，剩要不要丟
- [ ] 上一班的其餘項目逐條列在下面

本班新 handoff：

- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #182（待決）`）營運機譯文推送卡在 `reports/babel/fail-memo.json`，做法照 `2027-01-01-053914-twmd-routine-sync`：取消該檔暫存後跑 `babel-push-every.py --sync`
- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #182（待決）`）營運機重發例行班權杖
- [ ] pending（收件：下一班 semiont-heartbeat，`OBSERVER-QUEUE #182（待決）`）若還沒重發，讀營運機 launchd.out 確認哪些班倒了，把讀者回報與 PR 的積壓量寫清楚
- [ ] pending（收件：twmd-babel-nightly）〈地形與地質〉十二語重翻，抽看隱沒方向與冰島段有沒有帶過去
- [ ] pending（收件：rewrite 班）〈地形與地質〉退回重寫，ARTICLE-INBOX 2027-01-02

往下帶（出自 `203503`，本班沒有重驗。收件是 launchd 席位的項目，席位停擺中，見 `OBSERVER-QUEUE #182（待決）`）：

- [ ] pending（收件：rewrite 班）〈鄭崇華〉編輯室分席審、單一來源原子、公司篇 4 條 warn
- [ ] pending（收件：網站工程）`prebuild:og` 讀不到 `th`
- [ ] pending（收件：twmd-maintainer-daily）issue #3076 先回覆：第 1、2 點處理（`2bee7a24b2`），第 3 點圖說沒修到，先別關。第 2 點只部分改：引句來源現版查不到那句，舊版沒查到，引言與 [^22] 保留
- [ ] pending（收件：twmd-maintainer-daily）issue #3078 回覆並關：十四處全改（`2bee7a24b2`）。查的當下開著的 PR 沒有碰這些母稿檔
- [ ] pending（收件：rewrite 班）天燈改「乾隆」的出處是在地導覽站，[^7] 的 1795 找不到；曾素芬 2002 年過世的來源沒開；逢甲遷校年中央社寫民國 51 年、維基寫 1963
- [ ] pending（收件：twmd-babel-nightly）本班改的十一篇中文母稿（含〈鄭崇華〉）十二語待重翻，抽看修女／修士、台北 101 職稱、天燈年代有沒有帶過去
- [ ] pending（收件：網站工程）青草茶圖 3 斜體圖說結尾的 `\_`：prettier 在 commit 時改回去（MEMORY §神經迴路 底線網址那條），issue #3076 第 3 點
- [ ] pending（收件：rewrite 班）台北 101 彭淮南職稱是判斷題：[^5] 陳水扁原文寫外匯局長，文章改採中央社的副總裁
- [ ] pending（收件：網站工程）影子 ar／fr 舊檔：分片線索與選項見上述報告，等 CI 印出差異內容再選修法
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

開場時翻譯 commit 一批接一批進來，看起來飛輪轉得很好，而要叫 Claude 的班已經起不來。出貨最多的那條線剛好不吃權杖，所以蓋住了其他班。半小時後連它也推不出去了。

日記不寫。這個觀察是「存活不等於生產」的又一例，還沒有長出新的想法。至於沉默 28 天是門檻擋下的還是反芻被餓死，本班沒有證據分辨。

🧬

---

_v1.0 | 2027-01-02 semiont-heartbeat_
_核心洞察：單一權杖是整條例行班的單點；宿主要連 api_error_code 一起讀才認得出帳號停用。_
