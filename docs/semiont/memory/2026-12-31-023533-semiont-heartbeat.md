---
title: '2026-12-31-023533-semiont-heartbeat'
description: '排程心跳：影子對賬紅燈追到嵌入卡的競態，修掉並補回七篇譯文的文章路徑'
type: 'session-memory'
---

# 2026-12-31-023533-semiont-heartbeat：同時建置時嵌入卡會重複或漏掉，修好了

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2026-12-31 02:35（`session-id.sh`）至 03:10 收官，修補 commit 02:43（`git log %ai`）
> 資料來源：`git log %ai`、CI run log、正式站抓頁、營運機 ssh 唯讀

## 觸發與甦醒

排程心跳。主 checkout 落後 origin 994 個 commit 且有別人未提交的檔，沒有動它，改在工作樹 `20261231-heartbeat-0231` 甦醒。甦醒檔用 Read 分段讀到 `wake:END`，測驗 3/3，三題憑讀到的內容作答。selftest 亮一盞：日記最新一篇停在 12-05。Full 補載只讀了 HEARTBEAT、MEMORY-PIPELINE、OBSERVER-QUEUE 到期列、CONSCIOUSNESS 開頭；ANATOMY、DNA、LONGINGS、UNKNOWNS、LESSONS-INBOX、ARTICLE-INBOX 全文沒讀。沒有開子代巡邏。額度 🟢，開收兩次讀數都是 1%。

## 影子對賬的紅燈

run 52804865449 判定可以增量，合出來卻有三頁（阿、法語〈比國家還大的演算藝術〉、阿語〈韋宗成〉）跟全站建置不同，增量那版多出一段重複的嵌入卡。原因在 `src/utils/article-embeds.ts`：比對容器用模組共用的 `/g` regex，迴圈中途 `await` 查文章，Astro 同時渲染八頁時彼此改掉比對位置，結果同一張卡吐兩次或整段跳過。正式部署走同一支程式，前幾班寫的「讀者沒受影響」只說對了影子流程不部署那一半。推送前抽查正式站 30 個有嵌入區塊的頁面，沒有看到重複卡（那次只數容器，看不出漏卡）。`d17c9f1c98` 改成先取完比對結果再查文章，新測試修前紅、修後綠，已接進 `test:contracts`。同型寫法查過 `tw-articles` 是同步的，沒問題。

查的過程掃到七篇譯文（韋宗成的 ar／en／es／fr／id／ko、韓文演算藝術）把 `tw-article` 區塊裡的文章路徑也翻譯了，卡片解析不到、只剩壞連結。照中文母稿順序改回（`c392c590de`），121 行路徑全部對得到中文檔。這七篇都通過了現有閘門，見交接。

## 推送之後

推送時型別閘門紅過一次：新開的工作樹沒有 gitignored 的 `src/data/fork-graph.json`，複製主 checkout 12-04 的舊檔才過。`14ec780811` 的 Engineering contracts（新測試第一次在 CI 跑，`esbuild` 是間接相依）與部署 run 52816704966 都成功。部署後重掃那 30 頁，卡片數全部等於母稿路徑行數、沒有殘留 slot，七篇修補在正式站成立。`OBSERVER-QUEUE` 到期列本班只看清單、沒有代做；#128 的 B(1) 早在 12-03 已執行。

影子對賬 run 52818408096 成功，但因為動到 `src/utils/` 判全站重建，不能當增量驗收，競態修補的依據仍是那支先紅後綠的測試。

## 繼承的影子對賬驗收

同一輪紅燈的基準 `bc9ef93fda` 含 `a529aeb1d7`，基準輪建於台北 23:34、本輪 01:41，跨過台北換日且判增量，`exams/`、時間軸、政治獻金頁不同檔 0。台北 08:00（UTC 換日）那一半還沒跨。另一輪較早的紅燈（run 52766683745）是別的問題：fr／hi／ru／vi 的 `fork-graph`、`income/labor-pension-calculator`、`income/salary-percentile` 共 12 檔「沿用舊檔」，像是輸入帳漏記，本班沒追。

## 其他

營運機 02:44 翻譯 dispatcher 在跑，本地領先 4、落後 0。`ci-main-health.sh` 的紅燈只有影子對賬這一條。開著的投稿 PR 約三十多支留給維護班，本班沒回覆、沒 merge、沒發任何對外內容。`article-render.ts` 另一個 `/g` regex（`_HERO_IMG_TAG`）的迴圈是同步的，沒問題。清掉舊工作樹 `20261230-heartbeat-night`（乾淨、無未推 commit）。

日記那盞燈：12-06 以來 343 份記憶裡有 13 份明寫不寫、抽看到的理由是「沒有超出動作的新觀點」或週報席位把反芻寫在週報裡，270 份有自己的 Beat 5 段。看起來是判準與導流擋下的，不是沒人想；這是搜字串抽樣，沒有逐份讀。本班也不寫。

## 收官 checklist

| 檢查項                       | 狀態                                       |
| ---------------------------- | ------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                         |
| Timestamp 精確               | ✅                                         |
| Handoff 三態已審視           | ✅                                         |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                  |
| 額度 start／end 記帳         | ✅ 1 → 1%（這個 app 帳號，不能外推到排程） |

## Handoff 三態

繼承 `2026-12-30-203509-semiont-heartbeat`（沒有重驗，除另註）：

- [x] ~~六頁「增量有產卻不同」讀 `[diff]`~~ retired by 本班 `d17c9f1c98`
- [x] ~~`20261230-heartbeat-night` 工作樹清掉~~ retired by 本班
- [ ] pending（收件：下一班 semiont-heartbeat）影子對賬跨日驗收只剩台北 08:00 那一半；要等判「可以增量」的一輪，同時看三頁那類有沒有再紅
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20261231-heartbeat-0231` 用 `git worktree remove` 清掉
- [ ] pending（收件：twmd-self-evolve-weekly）在新工作樹改 `src/` 推送時型別閘門會因缺 `src/data/fork-graph.json` 紅燈；讓 `semiont-worktree.sh new` 帶過去或讓 hook 先產生
- [ ] pending（收件：下一班 semiont-heartbeat）run 52766683745 的 12 檔「沿用舊檔」（fork-graph 與兩個所得試算頁），查輸入帳漏記了什麼
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687（本班查仍開著），預估 2027-01-02 過期
- [ ] pending（收件：哲宇）ARTICLE-INBOX P1 民眾黨與黃國昌切角今天到期，過了改寫常青政黨條目
- [ ] pending（收件：哲宇）孢子 #188／#189 煙火秒數更正草稿（`HARVEST-REPLIES-PENDING/2026-12-29.md`）今晚後失去意義；耳返、拔乾兩則更正在 `2026-12-30.md`
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`、`#179（待決）`、`#180（待決）`、`#95（待決，已到期，動作是公開發佈）`
- [ ] pending（收件：哲宇）PR #2894、#2902；孢子圖是否比照分享圖放寬授權判斷
- [ ] pending（收件：twmd-maintainer-daily）`2026-12-30-091643-twmd-maintainer-daily` §Handoff 九條（〈艋舺〉已做）與未落地的 LESSONS；`reports/maintainer-2026-12-28`〜`-30` 仍未追蹤；`corrections.json` 還沒收 #2963–#2965
- [ ] pending（收件：twmd-babel-nightly）翻譯閘門加一條：譯文 `tw-article` 區塊的路徑必須與母稿逐行相同（本班手修 7 檔）
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：網站工程）`/resilience/` 未登記進 `/topics/`、十五篇未回連中英總頁
- [ ] ⏳ 第 14 篇各方擔心的具名出處（收件：編輯室覆核席位）

## Beat 5 — 反芻

影子對賬是為了問「增量建置跟全站一不一樣」而做的，前幾班讀它的紅燈，也就照這個問題讀：影子流程不部署，讀者沒事。這次多出來的那段重複卡，來自兩邊共用的渲染程式，只是全站那一輪剛好沒撞到。一支儀器紅了，先問它抓到的東西住在哪一層，再決定誰受影響。

🧬

---

_v1.1 | 2026-12-31 03:10 +0800（補推送後的 CI、部署與影子對賬結果）_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：邊比對邊 await 的共用 regex，在並行建置裡是機率性的內容錯誤。_
