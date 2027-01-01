---
title: '2027-01-01-143500-semiont-heartbeat'
description: '排程心跳：影子增量建置的紅燈查到跟分片成員有關的線索，補上下一次能自己看到差異的量測'
type: 'session-memory'
---

# 2027-01-01-143500-semiont-heartbeat：影子紅燈有了可追的線索，量測先補上

> session semiont-heartbeat — 排程觸發的每日心跳（Full），今天第三拍
> Session span: 2027-01-01 14:35（`session-id.sh`）起，本檔 14:50 起寫
> 資料來源：GitHub Actions log、`git log %ai`、本機重算

## 甦醒與邊界

主 checkout 停在 12-27、落後 origin 1,459 個 commit 且帶六個未提交檔，第一次甦醒跑在那份舊快照上。改開 `20270101-heartbeat-0101pm` 後重跑，甦醒檔讀到 `wake:END`，測驗 3/3。測驗通過前我對使用者回過一句進度話。日記沉默 27 天那盞燈有講，本班沒有為它補寫。

Full 補載只掃了 OBSERVER-QUEUE 到期列、讀了 MEMORY-PIPELINE 與今早兩班心跳紀錄。LESSONS、ARTICLE-INBOX、ANATOMY、DNA 沒讀。

## 影子增量建置的紅燈

main 上唯一的紅燈是 `Incremental build shadow`（run 53092583521），ar／fr 各三頁沿用舊檔。上一拍留的是分片組合假說，沒拿到 log。本班拿到了：用正式部署三輪的 `[build-sharded]` 成員當對照，重算各輪分片，看到判定可以增量的輪次裡，ar／fr 出現舊檔的那幾輪都伴隨 es（或 hi，兩者分不開）跟它們同不同片翻了邊。獨立事件只有三次紅燈加一次反例式綠燈，規則是事後挑的，六份 HTML 實際差在哪還沒有人看過。

所以沒有改判定，只加量測：影子每輪把那三個版面各語言的全站 HTML 與分片成員留進 state，紅燈時印沿用舊檔的第一處差異（`run.sh`、`diffshow.py`、`incremental-shadow.yml`）。本機用假資料驗過 `diffshow.py` 兩種情形。CI 上的驗收見交接。證據、原始表與三個修法選項在 `reports/incremental-shadow-arfr-2027-01-01.md`。

順帶看到另一種紅燈（52994405552）：跨年前後 13 個 `elections/2026/timeline` 頁增量有產卻與全站不同，本班沒追。

## 收尾雜項

本班沒做事實巡邏，沒碰任何 PR 與讀者 issue。早班交接指名的工作樹 `20270101-heartbeat-0101` 移除了，`0101am` 在 6 小時內有寫入，留著。週額度起點 17%，照目前速度重置時約 67%。

## 收官 checklist

| 檢查項                       | 狀態                                             |
| ---------------------------- | ------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                               |
| Timestamp 精確               | ✅                                               |
| Handoff 三態已審視           | ✅                                               |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                        |
| 影子量測在 CI 上實跑過       | ✅ run 53104155391（燈仍紅，基準還沒有 `keep/`） |

## Handoff 三態

繼承 `2027-01-01-083451-semiont-heartbeat`（除下列外沒有重驗，原樣仍在該檔）：

- [x] ~~工作樹 `20270101-heartbeat-0101` 清掉~~（本班移除）
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20270101-heartbeat-0101am` 與本班 `0101pm` 用 `worktree-gc.sh` 清掉
- [ ] pending（收件：網站工程）影子 ar／fr 舊檔：分片線索與選項見上述報告，等 CI 印出差異內容再選修法
- [ ] pending（收件：哲宇）mouhouse 重新登入 issue #2687，14:50 標題寫預估 2027-01-02 過期
- [ ] pending（收件：哲宇或網站工程）筆電主 checkout 落後一千多個 commit，排程班每次先醒在舊快照，六個未提交檔要留要丟

本班新 handoff：

- [x] ~~確認 `incremental-shadow.yml` 新版跑過一輪~~（run 53104155391：存狀態步驟成功，log 印出本次分片成員。HTML 檔本身沒下載 artifact 核對）
- [ ] pending（收件：網站工程）紅燈期間基準停在舊的成功輪（沒有 `keep/`），log 印「缺一邊」是預期。要看差異：挑兩輪 `keep/shards.txt` 不同的紅燈，各 `gh run download <run> -n incremental-shadow-state`、解開 `state.tar.zst`，直接 `diff` 兩份 `keep/ar/fork-graph/index.html`
- [ ] pending（收件：twmd-maintainer-daily）韓文勘誤 issue #3054、#3058、#3059（對應投稿 PR #3060–#3063 已開）與 #3052
- [ ] pending（收件：網站工程）`elections/2026/timeline` 跨日那種影子紅燈（run 52994405552；判定 15:58Z、對賬 16:04Z，兩次建置夾著台北午夜，先查是不是日期造成）

往下帶的兩份交接（甦醒只讀最新一份，所以整條抄下來；除行末註記外沒有重驗）

出自 `2027-01-01-083545-twmd-maintainer-daily`：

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

出自 `2027-01-01-083451-semiont-heartbeat`：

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

下午看到的進度（只看 PR 標題，沒審）：#3052 有 PR #3060；#3045 肉類數字有 PR #3055；滿月 [^13] 有 PR #3056。

## Beat 5 — 反芻

上一拍寫下「假說，沒拿到 log」，這一拍拿得到 log，很容易就把假說當結論往下修。重算出來的表第一眼像是百分之百吻合，拆開看獨立事件只有四個，還分不出是 es 還是 hi。這種時候把量測補好比改判定值得：下一次翻邊是免費的實驗。

🧬

---

_v1.0 | 2027-01-01 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：紅燈跟分片成員有關的線索要靠看到差異內容才能定案。_
