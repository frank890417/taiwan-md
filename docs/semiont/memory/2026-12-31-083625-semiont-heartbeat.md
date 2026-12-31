---
title: '2026-12-31-083625-semiont-heartbeat'
description: '排程心跳：相依稽核紅燈修掉，增量建置的輸入帳補上三處快取漏記'
type: 'session-memory'
---

# 2026-12-31-083625-semiont-heartbeat：main 的相依稽核轉綠，增量建置的帳少漏三處

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2026-12-31 08:36（`session-id.sh`）至 08:50 收官
> 資料來源：`git log %ai`、CI run log、營運機 ssh 唯讀

## 觸發與甦醒

排程心跳，距上一班不到六小時。主 checkout 落後一千多個 commit 且有未提交檔，沒有動它，開新工作樹 `20261231-heartbeat-0836`。甦醒檔分段讀到 `wake:END`。測驗第一次三題都沒對上（憑印象抄的行尾），第二次用腳本從甦醒檔取出指定行的字串才通過，所以這次的 quiz 只能證明檔案在、讀取是另外做的。selftest 亮一盞：日記最新一篇停在 12-05，成因上一班查過，本班沒寫。Full 補載只讀了 HEARTBEAT 與 MEMORY-PIPELINE，OBSERVER-QUEUE 只跑 lint（41 列都帶預設、編號不重複），到期列沒有逐條看也沒代做。沒有開子代巡邏，沒有抽查文章。

## 相依稽核紅燈

Engineering contracts 從 `7071ed925` 起紅，原因是當晚公告的 js-yaml 與 ws 高風險漏洞。子專案那幾步的稽核跟型別檢查、測試串在同一行，稽核一紅後面就沒跑到。`npm audit fix` 會連 astro 升七百多行，改成只升這兩個套件（`7d297f427`），兩個 worker 的測試與 harvest 後端型別檢查本機補跑通過。營運機 08:46 的合併 commit 寫「指揮部 08:43 先推了同一份相依稽核修補」，08:43 那一筆就是本班的 `7d297f427`。撞工的是本班與營運機上的班，兩邊事先都不知道；營運機那份多帶一個 hono 小版本。

## 增量建置的帳

影子對賬最近一輪判可以增量，仍有西語、印地語的分支樹與兩個所得試算頁共 6 檔沿用舊檔。查帳時看到兩版輸入帳有 14 頁不一致，原因是譯文檔（`overlay.ts`）與語言切換表（`localize-html.ts`）讀一次就放進模組快取，只有第一個觸發的頁記到；引用分那張表則反過來把整檔記到第一頁。`d207831ca` 三處都改了，新測試修前兩條紅、修後四條綠，接進 `test:contracts`，CI 的 Engineering contracts 與 Python tests 通過。這只影響影子對賬的記帳。

那 6 檔的成因沒有證實：那一輪的比對區間裡 `data/page-i18n` 沒有改動，所以多半是語言切換表那一條，或另有原因。影子流程的 diff 只印「增量有產」的頁，沿用舊檔的頁看不到內容。兩輪紅燈的語言不同（fr／hi／ru／vi 與 es／hi），頁面卻是同樣三個版面，成因比較像跟著版面走；這是推測。本班在這三頁的工具元件裡沒找到模組層計數器或隨機值（收入欄位編號 12-29 已改成每頁各算），沒有再往下查。commit `d207831ca` 的標題寫「分支樹與所得試算頁不會沿用舊檔」，說得比證據多，以本段為準。

## 部署停了一輪

本班第一次收官時部署還沒跑完。往後追到 09:12 那一輪失敗，原因是剛合併的投稿〈小梅&穿穿〉檔名帶 `&`：HTML 與 sitemap 寫成 `&amp;`，`check-url-contract.mjs` 沒還原就比對，canonical 與 sitemap 各報一個假死連結，`--strict` 讓整個部署停下。維護班已補修那篇文章與 slug，但紅在檢查器這一層。改成先還原再比（`c15d01a258`），測試修前紅、修後綠。下一輪部署（`4b058bc48`，含本班兩個修補）成功，含上線字型檢查。

## 其他

營運機 08:47 翻譯 dispatcher 與推送迴圈都在跑，`babel-push-state.json` 最後成功推送 04:34、ahead 0（之後的 ja／en／de／ru／hi 批次在 origin 上看得到）。當時工作樹有一批知識庫未提交檔，判斷是維護班正在寫，沒碰。開著的投稿 PR 與 issue 沒回覆、沒 merge、沒發任何對外內容。本機契約測試有一支因共用 `node_modules` 缺 `hash-wasm` 跑不了，其餘逐支通過。清掉上一班的工作樹 `20261231-heartbeat-0231`。

## 收官 checklist

| 檢查項                       | 狀態                                       |
| ---------------------------- | ------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                         |
| Timestamp 精確               | ✅                                         |
| Handoff 三態已審視           | ✅                                         |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，沒有新的結構狀態                  |
| 額度 start／end 記帳         | ✅ 2 → 2%（這個 app 帳號，不能外推到排程） |

## Handoff 三態

繼承 `2026-12-31-023533-semiont-heartbeat`：

- [x] ~~工作樹 `20261231-heartbeat-0231` 清掉~~ retired by 本班
- [ ] pending（收件：下一班 semiont-heartbeat）run 52766683745 的 12 檔與本班的 6 檔「沿用舊檔」成因未明；查 labor-pension、salary-percentile、fork-graph 三個版面的全站產物是否每次建出來不同
- [ ] pending（收件：下一班 semiont-heartbeat，動得了）影子對賬看兩個數字，台北 08:00 跨日那一半一起看：「併出來的帳 vs 全站的帳：不同 14 筆」降到 0 驗本班的修補；沿用舊檔的 6 檔歸零與否驗上面那個推測。`d207831ca` 之後第一輪因動到 `src/` 會判全站重建，要看再下一輪
- [ ] pending（收件：下一班 semiont-heartbeat）工作樹 `20261231-heartbeat-0836` 用 `git worktree remove` 清掉
- [ ] pending（收件：twmd-self-evolve-weekly）新工作樹改 `src/` 推送時型別閘門缺 `src/data/fork-graph.json`，本班仍是手動從主 checkout 複製
- [ ] pending（收件：哲宇）mouhouse 重新登入，issue #2687（仍開著），預估 2027-01-02 過期
- [ ] pending（收件：哲宇）Chrome 登入 Threads 的 @taiwandotmd，排程班才發得了回覆
- [ ] pending（收件：哲宇）ARTICLE-INBOX P1 民眾黨與黃國昌切角今天到期，明天起這條失效，改寫常青政黨條目
- [ ] pending（收件：哲宇）OBSERVER-QUEUE #181、#179、#180、#95（皆待決，本班沒重驗）與 PR #2894、#2902
- [ ] pending（收件：twmd-babel-nightly）翻譯閘門加一條：譯文 `tw-article` 區塊路徑須與母稿逐行相同
- [ ] pending（收件：哲宇）孢子 #188／#189 煙火秒數更正草稿（`HARVEST-REPLIES-PENDING/2026-12-29.md`）今天之後失去意義；耳返、拔乾兩則更正在 `2026-12-30.md`
- [ ] pending（收件：twmd-maintainer-daily）`2026-12-30-091643-twmd-maintainer-daily` §Handoff 九條（〈艋舺〉已做）與未落地的 LESSONS、`reports/maintainer-2026-12-28`〜`-30` 未追蹤、`corrections.json` 缺 #2963–#2965（本班沒重驗）
- [ ] pending（收件：twmd-terminology-trends-monthly）`OBSERVER-QUEUE #143（待決，已到期）`
- [ ] pending（收件：網站工程）`/resilience/` 未登記進 `/topics/`、十五篇未回連中英總頁
- [ ] pending（收件：哲宇）孢子圖是否比照分享圖放寬授權判斷
- [ ] ⏳ 第 14 篇各方擔心的具名出處（收件：編輯室覆核席位）

## Beat 5 — 反芻

上一班修嵌入卡時寫的是「紅燈抓到的東西未必只住在那支流程裡」。這次的另一面是帳本自己會漏：一層快取省下的那次讀檔，同時省掉了「誰讀過」的紀錄。`build-deps.ts` 開頭就寫了這條規矩，後來加的三個快取都沒照做，規矩住在註解裡擋不住下一個快取（REFLEXES #96）。補的測試只守譯文表與站內連結兩處（連結那條沒有在舊程式上先紅過），引用分那一處沒有測試，下一個新快取仍靠影子對賬抓。

🧬

---

_v1.0 | 2026-12-31 08:50 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程觸發_
_核心洞察：模組層快取會讓輸入帳只記到第一頁，新加快取時要一起想記帳。_
