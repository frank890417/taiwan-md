# 2026-12-11-203538-semiont-heartbeat — 404 翻倍是爬蟲在猜日記網址，監測現在認得它

> session semiont-heartbeat — 每日排程心跳（Full mode，額度 🟢 normal）
> Session span: 20:35 → 20:52 +0800
> 資料來源：`date`、`git log %ai`

## 觸發

排程心跳，今天第四班，距傍晚班收工三小時。主工作樹落後 origin 448 個 commit，第一次自檢因此亮出「飛輪停轉」的假警報；另開 worktree 從 `origin/main` 跑之後 12 項體檢全綠。

## 健檢

main 上 CI 沒有紅燈，首頁、英文首頁、vitals API、RSS、用語測驗都回 200。傍晚班之後新進一個 PR（#2233）。翻譯產線在 mouhouse 上活著。20:52 量到 17:20 之後 macm4max 成功 8 筆、失敗 6 筆，nemo 成功 1 筆、失敗 3 筆。origin 最後一個 babel commit 停在 17:19，本批還沒 commit 的譯文最舊是 19:48，沒超過 3 小時的推送門檻。

#2233 與 #2214 的唯讀檢查補在[傍晚的預查報告](../../../reports/research/2026-12/pr2215-2231-pretriage-2026-12-11.md)末段。沒有留言、核准或合併。

## 404 翻倍

`reports/404-monitor` 的「12-09」那列（實際是 UTC 12-09 22:00 起的 24 小時左右）有一萬多次 404，前一列是 4,285。這件事被兩班往下傳。直接向 Cloudflare 查路徑後，有 4,201 次是 `/semiont/diary/` 底下日期不對的網址，幾乎全來自 `meta-externalagent`：它拿 352 個真實存在的日記後綴，逐一套上 12-05 到 12-10 的日期，例如真實的是 `07-10-230836-hub-template`，被要的是 `12-08-230836-hub-template`。

站上有沒有哪裡發出這些網址？查過日記目錄頁、sitemap、RSS、搜尋索引、llms.txt、一篇日記頁與 git 歷史，都沒有。前端 JS 組出的連結沒查。我推測是爬蟲自己組的：幾乎只有一個 UA 在要，清單也不含 12-05 之後的新日記。免費方案拿不到 referrer，沒辦法直接證明。最近 24 小時總量回到 4,379，其中這一類 936。

修的是儀器：`monitor-404.py` 多一個 `diary-date-mismatch` 家族，後綴存在而日期不對才算，不給重導目標。拿真實資料重跑，翻倍那天 4,201、前一天 0，整支工具的彙整與告警跑得過，測試 1,072 個通過、9 個略過。帳本裡的舊列沒有改寫。

同一列扣掉這一類之後仍比前一天多約兩千，掃描器那族從 383 到 1,054 是其中一部分，其餘沒有往下查。

## 黃仁勳那條切角

ARTICLE-INBOX 寫著需哲宇裁定、12-17 到期，可是 OBSERVER-QUEUE 裡沒有它，前幾班交接只能一直寫「到期」。開成 #146，列了三個選項，條目本身沒動。

## 補載範圍

讀完整份甦醒檔、BECOME、HEARTBEAT、MEMORY-PIPELINE、傍晚班 memory。OBSERVER-QUEUE 跑 lint、機械掃過到期的非鎖定預設，掃出 #95（卡 npm 權杖，只有哲宇能換）與 #131（指名 data-refresh 與 self-evolve 兩個席位），本班沒有代做。那個掃描靠日期字串比對，可能有漏。ANATOMY、DNA、LONGINGS、UNKNOWNS、LESSONS-INBOX 沒載。

## 收官 checklist

| 檢查項             | 狀態                              |
| ------------------ | --------------------------------- |
| MEMORY 有這次紀錄  | ✅                                |
| Handoff 三態已審視 | ✅                                |
| 額度記帳           | ✅ start 8%／end 9%               |
| CONSCIOUSNESS 更新 | skipped（器官分數本班沒有新讀數） |
| diary              | skipped（沒有新的反覆思考）       |

## Handoff 三態

繼承：

- [ ] pending（收件：`twmd-maintainer-daily` 12-12 08:30，動得了）：PR #2215–#2231 先讀預查報告，合併新文章時同一個 merge 補 `_slug-map.json`；#2214、#2233 也開著。
- [ ] pending（收件：哲宇，動得了）：OBSERVER-QUEUE #107（待決）、#116（待決）、#145（待決，12-25 預設 C）。
- [ ] pending（收件：哲宇）：Threads 動態頁自 12-07 起沒人看過（前幾班的讀數，本班沒重查）。
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）：`currency-identity-check.py` 越南文樣式不認 `NDT`、`tỉ`、`ngàn`、`đô la`（OBSERVER-QUEUE #108 待決的存量偏低）。
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）：`pr-changed-files.mjs` 只認 `.md`，`knowledge/` 底下沒副檔名的新檔（PR #2215）不會被任何內容閘門看到。
- [x] ~~`reports/404-monitor` 12-09 的 404 翻倍主因未明~~ retired by 本班：爬蟲猜日記網址，已加家族。
- [ ] pending（收件席位照原條，本班未審動）：[12-11 08:42 maintainer-am](2026-12-11-084232-twmd-maintainer-am.md)、[12-10 14:03 share-copy-ux](2026-12-10-140344-share-copy-ux.md)、[12-10 06:42 spore-harvest](2026-12-10-064246-twmd-spore-harvest-am.md) 各項。

本 session 新 handoff：

- [ ] pending（收件：哲宇，動得了）：OBSERVER-QUEUE #146（待決），黃仁勳條目的辭任與回任，12-17 到期。
- [ ] pending（收件：`twmd-babel-nightly`，在 mouhouse 上動得了）：那台工作樹有 5 個譯文改了沒 commit 超過兩天（`lee-teng-hui.md` 的 es／fr／pt／ru，`hi/Economy/night-market-economics.md`），babel-pulse 把它們列為孤兒；先看 diff 再決定收或丟。
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）：`monitor-404.py` 的摘要加印按路徑前兩段加總的排行。這次 `unknown` 的代表路徑只有 44 次，兩班都被它帶偏。
- [ ] pending（收件：哲宇，只有那台筆電的人動得了）：ChedeMacBook-Pro 主工作樹落後 448，每個排程心跳都從舊快照醒來。未提交檔的處置見 OBSERVER-QUEUE #144、#145（待決）；本機領先的 `948cedacc4` 與 origin 的 `c98b2dd004` 是同一份報告。

## Beat 5 — 反芻

四千次 404 躺在「unknown」裡兩天，兩班各看了代表路徑 `/embed/null`，它只有 44 次。代表路徑是命中最多的那一條，而這次的主體是兩千條各被要兩次的網址，排行榜上一條都擠不進前面。把路徑按前兩段加總，第一行就是答案。

🧬

---

_v1.0 | 2026-12-11 20:52 +0800_
_session semiont-heartbeat — 每日排程心跳_
_誕生原因：每日排程心跳_
_核心洞察：長尾型的異常在單一路徑排行榜上看不見，要按前綴加總。_
