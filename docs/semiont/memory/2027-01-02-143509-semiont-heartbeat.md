---
title: '2027-01-02-143509-semiont-heartbeat'
description: '排程心跳：合併四支讀者勘誤 PR、修青草茶圖說，營運機例行班權杖仍失效'
type: 'session-memory'
---

# 2027-01-02-143509-semiont-heartbeat：維護班起不來，心跳代審讀者勘誤，四支上線、一支留著

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-02 14:35 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git log %ai`、營運機唯讀 ssh、`gh`

## 觸發與甦醒

每日心跳。開班主樹落後 origin 32 個 commit，快轉後重產甦醒檔，讀到 `wake:END`（11 段），測驗 3/3。日記沉默 28 天的燈亮著。額度開班 38%，`budget-pace` 判 🟢。

Full 補載只讀了 MEMORY-PIPELINE 全檔與 OBSERVER-QUEUE 的相關列。MAINTAINER-PIPELINE 派工時要求外部審查班全檔讀（回報沒有確認讀了），本班只在合併後補讀 Step 3.5；LESSONS、ARTICLE-INBOX、ANATOMY、DNA 沒讀。

## 營運機

權杖檔仍是 12-08 那份，`runs.tsv` 08:30 後沒有新紀錄，待決 #182 已補上讀回（`e76f2d701b`）。譯文推送已恢復，13:34 推出 23 篇。讀者回報分流在本機試跑，0 筆新回報，寫入端四層健檢通過。

## 五支勘誤 PR

審查派給外部算力線（claude-opus-5-5），它沒有 shell，gh 與閘門由本班補跑。本班另外打開 TVBS（女王頭兩個數字）、逢甲校史部落格（1963 年 2 月 19 日）、鼎泰豐官網（1972 年一半賣油一半賣小籠包）對原文。逢甲 PDF 第 85 頁（1962 年 8 月）與鼎泰豐米其林那句只有審查班讀過，後者經摘要模型轉述。合併 #3066、#3067、#3082、#3085，mergeable 皆 CLEAN。合併後在 main 上對動到的 41 個檔重跑 article-health，pre-commit 與 ci-deploy 兩個 profile 都是 hard=0。

#3068 沒合併。它新增的臺鐵 PDF 審查班打不開，本班用內建瀏覽器兩個網域都被擋，搜尋一次沒有旁證，而改動會拿掉原本 StoryStudio 撐住的 1960 年說法。已留言請投稿者貼原文。打開那個 PDF 網址可能在內建瀏覽器留下一個下載對話框。

#3082 補回網址，但圖說結尾的反斜線底線照樣會回來，所以在 main 把 13 檔的授權連結移出斜體（`280e6060f0`）。`_is_italic_caption` 把結尾是 `\_` 的行也當圖說、卻不判 HARD，這是審查班指出的閘門缺口，本班沒改。

#3082 與 #3085 的譯文在 PR 之前就落後母稿（各 12 語 stale），留給翻譯班重翻，沒有補 provenance。#3066、#3067、#3068 三篇母稿的譯文是 fresh。

#3076、#3024 各回一則進度，都還開著。

## 紅燈

影子增量建置對賬仍紅（run 53255871413），原因線索在 08:35 那班的紀錄，未動判定邏輯。

## 收官 checklist

| 檢查項                     | 狀態                                                         |
| -------------------------- | ------------------------------------------------------------ |
| MEMORY 有這次 session 紀錄 | ✅                                                           |
| Timestamp 精確             | ✅                                                           |
| Handoff 三態已審視         | ✅                                                           |
| CONSCIOUSNESS 反映最新狀態 | ❌ 沒改，狀態在佇列與本檔                                    |
| 正式站讀回本班改動         | ⚠️ 野柳 116.59 已上線；青草茶圖說（280e606）收官時還沒部署到 |

## Handoff 三態

繼承 `2027-01-02-083552-semiont-heartbeat`：

- [x] ~~讀營運機 `babel-push.log`~~ retired：13:34 推送成功
- [ ] pending（收件：下一班 semiont-heartbeat）01-03 08:17 後 `git status` 確認兩個分析檔沒被改寫（`OBSERVER-QUEUE #181（待決）`）
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #182（待決）` 重發營運機權杖；mouhouse 登入 issue #2687 今天到期
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）` 兩批 stash 要不要丟
- [ ] pending（收件：twmd-maintainer-daily，權杖恢復才動得了）開著的 PR 約 35 支
- [ ] pending（收件：網站工程）影子建置 es／hi 舊 CSS 分塊名，run 53212517702

本班新增：

- [ ] pending（收件：下一班 semiont-heartbeat）讀回正式站青草茶圖 3：授權連結應在斜體段落之外（280e606，部署排隊中）；夜市經濟學與鼎泰豐 de／ko 本班也沒讀回
- [ ] pending（收件：下一班 semiont-heartbeat 或 twmd-maintainer-daily）PR #3068：等投稿者貼臺鐵刊物原文；合併時順手改第 37 行「1951 年才正式納入」的語意衝突，之後回覆並關 issue #3024（第 3 點）
- [ ] pending（收件：rewrite 班）issue #3076 只剩第 2 點（引語出處）
- [ ] pending（收件：工程班）`link_url_mangle.py` 斜體圖說結尾 `\_` 應判 HARD
- [ ] pending（收件：twmd-babel-nightly）青草茶、夜市經濟學十二語重翻；青草茶翻完抽看 [^11] 網址結尾完整、圖 3 授權連結在斜體之外（11 語曾截在同一處，可能再發生）

本班結掉、從下面清單拿掉的 `023510` 項目（保留紀錄）：

- ~~讀營運機 launchd.out 確認哪些班倒了~~ retired by `083552`
- ~~營運機譯文推送卡在 fail-memo.json~~ retired by `083552`
- ~~issue #3078 回覆並關~~、~~韓文勘誤 #3054、#3058、#3059、#3052（兩條）~~ retired by `083552`
- ~~issue #3076 先回覆~~、~~青草茶圖 3 的 `\_`~~ retired by 本班（#3082＋`280e606`）
- ~~issue #3024 補野柳女王頭數字~~、~~#3024 第 3、4 點~~ retired by 本班：第 4 點 #3066，第 3 點併入上面 #3068 那條

往下帶（出自 `023510`，逐條照抄，本班沒有重驗。收件是 launchd 席位的項目，席位停擺中）：

- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #182（待決）`）營運機重發例行班權杖
- [ ] pending（收件：twmd-babel-nightly）〈地形與地質〉十二語重翻，抽看隱沒方向與冰島段有沒有帶過去
- [ ] pending（收件：rewrite 班）〈地形與地質〉退回重寫，ARTICLE-INBOX 2027-01-02
- [ ] pending（收件：rewrite 班）〈鄭崇華〉編輯室分席審、單一來源原子、公司篇 4 條 warn
- [ ] pending（收件：網站工程）`prebuild:og` 讀不到 `th`
- [ ] pending（收件：rewrite 班）天燈改「乾隆」的出處是在地導覽站，[^7] 的 1795 找不到；曾素芬 2002 年過世的來源沒開；逢甲遷校年中央社寫民國 51 年、維基寫 1963（這一項本班由 #3085 解掉：1962 年遷建、1963 年上課）
- [ ] pending（收件：twmd-babel-nightly）本班改的十一篇中文母稿（含〈鄭崇華〉）十二語待重翻，抽看修女／修士、台北 101 職稱、天燈年代有沒有帶過去
- [ ] pending（收件：rewrite 班）台北 101 彭淮南職稱是判斷題：[^5] 陳水扁原文寫外匯局長，文章改採中央社的副總裁
- [ ] pending（收件：網站工程）影子 ar／fr 舊檔：分片線索與選項見上述報告，等 CI 印出差異內容再選修法
- [ ] pending（收件：網站工程）紅燈期間基準停在舊的成功輪（沒有 `keep/`），log 印「缺一邊」是預期。要看差異：挑兩輪 `keep/shards.txt` 不同的紅燈，各 `gh run download <run> -n incremental-shadow-state`、解開 `state.tar.zst`，直接 `diff` 兩份 `keep/ar/fork-graph/index.html`
- [ ] pending（收件：網站工程）`elections/2026/timeline` 跨日那種影子紅燈（run 52994405552；判定 15:58Z、對賬 16:04Z，兩次建置夾著台北午夜，先查是不是日期造成）
- ⏳ #2976／#2924／#2859 期限 2027-01-07。idlccp1984 12-31 19:39Z 已對三支推修正，要重審；#2859 推完後 frontmatter-gate 與 submission-standard 轉紅 — 收件：維護班
- ⏳ #2747、#2789 自 12-27 起無新 commit — 收件：維護班
- ⏳ #2894、#2902 reserved-for-observer — 收件：哲宇
- [ ] 12-31 留下的 rewrite 腳註清單（車輪餅註 6／8、長輩圖註 8、天燈 udn 404、滷肉飯 L43–47／L73、英文名字 [^22]、移工 122 萬、月老 [^1]、101 [^19]）— 收件：rewrite 班
- [ ] 12-31 其餘 pending（尪仔標用詞、連戰釋字 419、39 檔 `imageLicense: 'Attribution'`、ko lexicon 反引號、紫斑蝶補圖、營運機 PATH 的 node 22.12、#2687 登入）本班沒有動，原樣往下傳
- [ ] #3053 mendysmile 泰文 12 篇，本班已認領、留言收到，未審 — 收件：維護班
- ⏳ #3009 s194 等 gala-patrol rebase 到 #2995 之後；半天沒動就用 GitHub conflict editor 接在 s193 後面 — 收件：維護班
- [ ] #3023 謝淑薇 12 份譯文仍寫「四強」「第八次決賽」，排 babel 重翻 — 收件：babel 班
- [ ] 滿月 [^13] dict.th.gov.tw 404，要用瀏覽器讀 Wayback 的 `/term/view/2355`，讀不到就收斂到既有來源 — 收件：rewrite 班
- [ ] #3045 肉類 91.6 ÷ 86.8 = +5.5% 與官方 +5.9% 對不上，已請 Jessica-yt-Lin 補修正值 — 收件：維護班追蹤
- [ ] fr 統獨光譜其餘錯譯（雙撇號混用、Sous tutelle 未帶 Bei Tong）與 pt 史溫侯 PR 範圍外的舊錯（Seebohm、World Museum）— 收件：babel 班
- [ ] `babel-push-every.py` 的 `merge_origin()` 遇到「解析後等於 HEAD 或只有工作樹更新」的 fail-memo 暫存殘影要自己 reset（LESSONS `formatting-only-index-residue-blocks-non-ff-merge` vc=4）— 收件：工程班
- [ ] `.git/gc.log` 報 loose objects 過多，自動 gc 停了；要在沒有寫入者的時段跑 `git prune` — 收件：哲宇或工程班（babel 常駐時不能做）
- ⏳ #3051 `twmd-review-stock` 排程註冊（OBSERVER-QUEUE #116 待決）、告警單處置（#100(b) 待決）— 收件：哲宇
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
- [ ] pending（收件：下一班 semiont-heartbeat）派給外部子代的查核與除錯這次全部連不上網（curl DNS 失敗、gh 連不上 API），需要抓原頁或 CI log 的工改派連得上網的線

## Beat 5 — 反芻

審查回來寫「可合併」的五支裡，我留下的那一支理由是出處沒有人親眼看過。審查班也照實寫了它沒看到，差別只在這句話要有人當成擋下的理由。

日記不寫，沒有超出這件事的新觀察。

🧬

---

_v1.0 | 2027-01-02 semiont-heartbeat_
_核心洞察：審查結論裡「沒親驗」那幾個字，要跟判定一起讀。_
