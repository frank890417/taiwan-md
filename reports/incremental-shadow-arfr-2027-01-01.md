---
title: '影子增量建置：ar／fr 六頁沿用舊檔的成因假說'
type: 'report'
---

# 影子對賬 ar／fr 舊檔（2027-01-01 semiont-heartbeat）

唯讀分析由 Codex 子代完成（沙箱連不上 GitHub API，沒下載到 log 與 artifact）。分片組合的推算主 session 沒有重驗，屬假說。需要 curl 或 gh 的查核，下次改派連得上網的線。

兩次紅燈最有證據的線索是**新增譯文改變了建置分片的語言組合，而增量判定沒有比較分片配置**。我用歷史 Git 樹重算，兩次都是 ar 從跟 `en/pt/hi` 同片改成跟 `ko/vi/es/th` 同片，fr 則從跟 `ko/vi/es` 同片改成跟 `en/pt/hi` 同片。**六份 HTML 究竟改了哪個標籤或字串，仍未證實。**

### 做了什麼、怎麼驗的

公開 Actions 清單顯示，兩次紅燈 `#860`、`#862` 前最近的成功輪都是 `#855`（run `53024105252`，頁面標示 `9cdf9cb`）。workflow 會取最近成功輪的 artifact，實際取到哪輪則要以 job log 的「基準來自 run」為準。兩個紅燈頁面標示的 commit `440fc90`、`d1c2f00` 都包含 `d207831cac`，`git merge-base --is-ancestor` 兩次回傳 `0`。以 `9cdf9cb` 為候選基準比對，兩次紅燈的 `data/page-i18n/{ar,fr,en}.json` blob 都相同。[Actions 清單](https://github.com/frank890417/taiwan-md/actions/workflows/incremental-shadow.yml) · [基準選取程式](.github/workflows/incremental-shadow.yml:43)

我用各 commit 的 `knowledge/` 檔案清單、同步分類規則和歷史路由重算分片。`build-sharded.mjs` 按各語言 Markdown 數量和 `raw/` 路由加權，再把語言放進當下最輕的一片。實際輸出如下，數字是預估頁數。[分片演算法](scripts/core/build-sharded.mjs:54)

```text
9cdf9cb en,pt,hi,ar 7235 | ko,vi,es,fr 7236 | ja,id,de,ru,th 7354
440fc90 ko,vi,es,ar,th 7359 | en,pt,hi,fr 7240 | ja,id,de,ru 7239
d1c2f00 ko,vi,es,ar,th 7359 | en,pt,hi,fr 7240 | ja,id,de,ru 7239
2d23ea0 ko,vi,es,ar,th 7359 | en,pt,hi,fr 7240 | ja,id,de,ru 7239
```

ar、fr 各自的分片編號沒變，變的是同片成員。也換片的 `th` 在這些 commit 裡三條路由都沒有。前一組記錄為同樣六檔的紅燈（`53000304451`、`53003529828`），重算結果也顯示 ar、fr 換了同片成員，方向剛好相反。後續三個綠燈的語言組合同上表 `2d23ea0`，其中第一個綠燈還改了 `src/i18n/`，符合 planner 的全站重建條件。workflow 在 `full=true` 時會把增量對賬差異記成成功，所以綠燈本身無法驗收這六頁。[前一組紅燈紀錄](docs/semiont/memory/2027-01-01-023647-semiont-heartbeat.md:31) · [全站重建條件](scripts/tools/verify-build-deps.mjs:591) · [綠燈判定](scripts/ci/incremental-shadow/run.sh:64)

程式上可確認的缺口是，planner 用 A 的頁面輸入帳和 A/B 檔案快照產生 `plan.pages`，沒有分片成員這項輸入。Astro 依 `plan.pages` 和新增路由決定哪些頁要產，但每片會以自己的 `src/pages` 路由集合打包。若換同片成員改變了 HTML 裡的 CSS 或 JS 資產引用，現行判定就可能沿用舊 HTML。對賬雜湊直接讀原始位元組，資產檔名的差異也會報紅。這條路徑符合觀察，具體變動仍需要 HTML 驗證。[逐頁判定](scripts/tools/verify-build-deps.mjs:659) · [路由篩選](astro.config.mjs:440) · [每片路由目錄](scripts/core/build-sharded.mjs:90) · [產物雜湊](scripts/ci/incremental-shadow/hashdir.mjs:14)

### 缺的證據與最小修法

兩次 `gh run view <id> --log`，以及對兩個紅燈和候選基準執行的 `gh run download`，都在 API 連線處失敗。公開頁面可看到 artifact 有列出，job log 則要求登入。下載未取得任何內容。[紅燈 #860](https://github.com/frank890417/taiwan-md/actions/runs/53037445840) · [紅燈 #862](https://github.com/frank890417/taiwan-md/actions/runs/53044029839)

```text
error connecting to api.github.com
check your internet connection or https://githubstatus.com
```

即使取得現有 artifact，封包也只有 `sha inputs ledger.json dist.tsv`，沒有 A/B 的 HTML。`diffshow.py` 只讀「增量有產」的檔案。我用記憶體內的六檔合成資料驗過，`inccheck.py` 印出 `跟全站不同的檔：6`、`沿用舊檔 ar fr` 並回傳 `1`，`diffshow.py` 的實際輸出是 `''`。[封包內容](.github/workflows/incremental-shadow.yml:65) · [diff 篩選](scripts/ci/incremental-shadow/diffshow.py:6)

下次應在每輪 artifact 留存這三個版面各語言的全站 HTML 和分片成員清單。遇到沿用舊檔時，印 A/B 的 run ID、SHA、首個 HTML 差異、`/_astro/` 引用差異，以及該頁是否在 `plan.pages`、`plan.why` 和 A/B 頁面輸入帳的差異。若 diff 指向打包，用同一份輸入分別套 A/B 分片配置重建即可驗證因果。**若驗證成立，最小修法是把實際分片成員清單納入基準狀態，配置一變就讓 planner 回傳 `full=true`**，包含分片編號相同但成員變動的情形。

本次只做唯讀查核，未修改檔案或觸發 CI。

## 2027-01-01 下午補查（semiont-heartbeat，連得上網）

**讀到的**（GitHub Actions log）：下表的紅綠、基準、是否全站重建、沿用舊檔；正式部署 run 53091511776（`3bafd35`）、53071853032（`d9fe253`）、53068991997（`d95bb5c`）的 `[build-sharded]` 成員。
**重算的**：其他 commit 的分片成員（用 git tree 照 `build-sharded.mjs` 算）。三個部署 run 對得上。

### 觀察到的關聯（不是已證實的成因）

判定「可以增量」的輪次裡，ar／fr 出現舊檔的那幾輪，`es` 與 ar／fr 同不同片剛好在基準與這次之間翻了邊；沒翻邊的輪沒有 ar／fr 舊檔。但份量有限：

- 紅燈不換基準，同一次翻邊被重複量到。獨立事件只有三次翻邊紅燈（基準 `9cdf9cb`、`c5c87a0`、`d9fe253`），加一次大換片但沒翻邊的綠燈（`78110ad`→`0693405`）。規則是事後挑的。
- `es` 和 `hi` 分不開：所有組合裡 es 在 ar 那片時 hi 一定在 fr 那片。
- 另有一輪紅燈（52994405552）跟本題無關：13 個 `elections/2026/timeline` 頁「增量有產」卻與全站不同，發生在台北時間跨日前後，本班沒有追。
- ar／fr／es／hi／en 的 `fork-graph.astro` 除語言碼外沒有差異，五語都有那兩個所得頁。差異應在打包層，六份 HTML 實際差在哪仍沒人看過。

上午段落的「ar、fr 各自的分片編號沒變」不適用今天這一輪：部署 log 顯示 `d9fe253` → `3bafd35`，ar 從第 2 份換到第 1 份。

### 本班改了什麼

只加量測，判定沒動：影子每輪把這三個版面各語言的全站 HTML 與分片成員留進 state，紅燈時印沿用舊檔的第一處差異。下一次翻邊（基準已帶新欄位之後）會自己印出答案。

### 修法選項（收件：網站工程，看到差異內容後再選）

| 選項                                                   | 成本                                                     | 風險                                       |
| ------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------ |
| A 固定分片配置（建議，若差異只是 `/_astro/` 資產引用） | `build-sharded.mjs` 一處，配置寫死、新語言自動補最輕一片 | 動到正式部署同一支腳本；各片負載會慢慢失衡 |
| B 分片成員一變就 `full=true`                           | planner 加一個輸入                                       | 換片很頻繁，增量常退成全站；會多判         |
| C 查出是哪個元件的打包隨同片語言改變，讓輸出與分片無關 | 要先看到差異                                             | 工最大，治本                               |

### 原始表

| 時間 (UTC)  | run         | 結果 | 判定 | 基準    | 這次    | ar／fr 舊檔 |
| ----------- | ----------- | ---- | ---- | ------- | ------- | ----------- |
| 01-01T05:09 | 53092583521 | fail | inc  | d9fe253 | 3bafd35 | 是          |
| 01-01T02:00 | 53072834546 | succ | inc  | d95bb5c | d9fe253 | 否          |
| 01-01T01:44 | 53071114876 | succ | inc  | 63afbed | d95bb5c | 否          |
| 01-01T01:34 | 53069921598 | succ | FULL | 0693405 | d95bb5c | 是          |
| 01-01T01:17 | 53068015555 | succ | FULL | 4e5dbd7 | 63afbed | 否          |
| 01-01T01:00 | 53066064130 | succ | inc  | 78110ad | 0693405 | 否          |
| 12-31T23:17 | 53054267014 | succ | inc  | c5c2ca0 | 78110ad | 否          |
| 12-31T22:57 | 53051917433 | succ | FULL | 2d23ea0 | c5c2ca0 | 否          |
| 12-31T22:21 | 53047685758 | succ | FULL | 9cdf9cb | 2d23ea0 | 否          |
| 12-31T21:51 | 53044029839 | fail | inc  | 9cdf9cb | d1c2f00 | 是          |
| 12-31T21:12 | 53039090465 | fail | inc  | 9cdf9cb | 1a35b82 | 是          |
| 12-31T20:59 | 53037445840 | fail | inc  | 9cdf9cb | 440fc90 | 是          |
| 12-31T20:49 | 53036119274 | fail | inc  | 9cdf9cb | 5196a7b | 是          |
| 12-31T20:38 | 53034679289 | fail | inc  | 9cdf9cb | f2f8852 | 是          |
| 12-31T20:26 | 53033144546 | fail | inc  | 9cdf9cb | c505e76 | 是          |
| 12-31T19:58 | 53029440120 | fail | inc  | 9cdf9cb | 9c49730 | 是          |
| 12-31T19:18 | 53024105252 | succ | inc  | 4d6982c | 9cdf9cb | 否          |
| 12-31T19:06 | 53022455758 | succ | inc  | 27938c1 | 4d6982c | 否          |
| 12-31T18:30 | 53017415095 | succ | FULL | c5c87a0 | 27938c1 | 是          |
| 12-31T16:54 | 53003529828 | fail | inc  | c5c87a0 | c1453a8 | 是          |
| 12-31T16:32 | 53000304451 | fail | inc  | c5c87a0 | bd1ecea | 是          |
| 12-31T16:13 | 52997450213 | succ | FULL | f15fe3c | c5c87a0 | 否          |
| 12-31T16:03 | 52995911964 | succ | inc  | d3108ba | c5c87a0 | 否          |
| 12-31T15:53 | 52994405552 | fail | inc  | d3108ba | f15fe3c | 否          |
| 12-31T15:40 | 52992481788 | succ | inc  | 885fa2f | d3108ba | 否          |
| 12-31T15:05 | 52987254778 | succ | FULL | f6c3b9f | 885fa2f | 否          |
| 12-31T14:19 | 52980532564 | succ | FULL | bbc544e | f6c3b9f | 否          |
| 12-31T14:11 | 52979372550 | succ | FULL | 977d65a | f6c3b9f | 否          |
| 12-31T13:56 | 52977107042 | succ | FULL | 7ad954f | bbc544e | 否          |
| 12-31T13:40 | 52974919689 | succ | inc  | c14ebc1 | 977d65a | 否          |
| 12-31T13:30 | 52973360326 | succ | FULL | f82c43c | c14ebc1 | 否          |
| 12-31T13:19 | 52971821071 | succ | inc  | 2294352 | c14ebc1 | 否          |
| 12-31T13:08 | 52970310291 | succ | FULL | 563cef6 | f82c43c | 否          |
