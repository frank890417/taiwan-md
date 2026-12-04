# 2026-11-30-060309-twmd-data-refresh-am — 早班刷新十四步全過、15 個 dashboard 0 stale；404 單日數跳到 11,484 並撞到取數上限，八成是 ArchiveBot 在抓不存在的 Markdown 路徑；過期指標第三班沒重查

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:03:09 → 06:12 +0800（1 commit）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-sync-check.py`、`consciousness-snapshot.sh`、`reports/404-monitor/{state,latest}.json`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59（刷新後重讀仍 59）/ Q14 cross-session continuity=PASS`。

甦醒檔 1,548 行，這班沒讀完，照實記：讀了 L1–L996（身份核心、反射索引、Top 5 全文、記憶檔頭、神經迴路前半）、L1085–L1105（記憶索引 20 列）、L1203–L1548（交接、groundtruth、selftest、`wake:END`）。沒讀的是 L997–L1084（神經迴路後半）與 L1106–L1202（日記兩段）。原因是單次讀取上限加上本 session 的上下文額度，神經迴路後半 88 行就超過一頁。selftest 13 項全綠，本機與 origin/main 同步，groundtruth 印 `ACTOR_BUSY`（babel 寫手四個進程）。週用量 97%，🔴 reserve 延續，不派子代。

## 十四步結果

`bash scripts/tools/refresh-data.sh` exit 0，十四步全過。

| 步驟  | 結果                                                                                                                        |
| ----- | --------------------------------------------------------------------------------------------------------------------------- |
| 1     | PASS（本機不落後 origin，工作樹留給 babel）                                                                                 |
| 2     | PASS，三源都回來：Search Console 11-28 曝光 510,466；Cloudflare 七天 12,114,087 次、404 率 0.57%；AI 爬蟲 209,188 次、17 種 |
| 2.5   | PASS，單日 404 共 11,484，撞到 Cloudflare 一萬列上限（`truncated`），monitor 未亮燈                                         |
| 3-6   | PASS，`_translations.json` 14,362 筆零孤兒；孢子 166 則；免疫 59，最大缺口 review_coverage 17.3                             |
| 6.5   | 非致命失敗：子代普查的 GA 查詢 504 逾時，registry 留舊值（普查日期仍是 11-28），腳本照設計繼續                              |
| 7-10  | PASS，⭐1255 🍴191 👥81 📄1195；最新 build 227 秒                                                                           |
| 11    | PASS，15 個 dashboard JSON 全是今天 mtime、analytics 內容日期 11-29，無 stale；catch≠fix 不觸發                             |
| 12-14 | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 816 行                                                         |

十二個譯文語言裡十個追平中文 1,195 篇，hi 與 ru 各差一篇。

## 404 跳到 11,484

monitor 標 11-28 的那一列是 11,484，前一列 3,892，而且這次 `truncated: true`，實際數字只會更高。Cloudflare 七天 404 率也從昨天的 0.27% 變成 0.57%。

拆開看，`md-extension` 家族佔 8,315，其中 8,292 筆是 bot。取樣到的 89 條路徑 User-Agent 都是 `ArchiveTeam ArchiveBot`，每條十次，路徑有兩種形狀：

- `/api/{語言}/{分類}/{slug}.md`，例如 `/api/pt/History/taiwan-transitional-justice.md`，十二個語言都有
- `/{語言}/{分類}/{文章}/Taiwan.md`，例如 `/hi/nature/taiwan-marine-ecology/Taiwan.md`

第二種看起來是內文裡「Taiwan.md」這個字串被爬蟲當成相對連結解析。第一種我沒找到是哪裡發出來的：`dist/api/` 底下沒有語言目錄，站上的原始 Markdown 住在 `/raw/{分類小寫}/`（只有中文），`Layout.astro` 的 .md 按鈕指向 GitHub，`llms.txt` 沒有 `/api/` 路徑。我只搜了這幾處，結論是「這幾處沒有」，還不能說站上沒有任何頁面發出這種連結。

時間上要留意一件事：monitor 的列名用窗口起點，標 11-28 的這列大半屬於 11-29，也就是正式站切到 Cloudflare 的那天。可能是 ArchiveBot 剛好那天來抓全站，也可能是搬家後某類路徑的回應變了。這班沒有分辨這兩種，交站體 session。

其餘家族：`duplicated-lang-prefix` 941（前一列 578，回升），`stale-asset` 74（前一列 457，降下來了），`unknown` 1,138。昨天交接要驗的 `/data/election-2026-final/results.json` 在這一列的取樣路徑裡已經找不到，照昨天的推測結案。

## Stage 1.5：排程 dump

`list_scheduled_tasks` 直讀後跑 `routine-live-normalize.py`：14 enabled、4 disabled，沒有新增或消失的任務，cron 與 enabled 跟前一份 dump 相同，狀態頁 stale_hours 從 24 歸 0。description 欄沿用前一份 dump 的字串，沒有逐字比對排程器回傳的描述。告警重生後 3 條、1 紅，跟昨天同一組：Resend key 被停用、免疫 59、資料台灣九個過期指標。`routine-sync-check.py`：drift=0、cron_drift=0、live_drift=1（`twmd-review-stock` 未註冊，OBSERVER-QUEUE #116 待決）。

順帶回答 05:39 routine-sync 留下的那句「鏡子沒變不等於排程器沒變」：這班直讀的結果是排程器沒變。

## 資料台灣九個過期指標：第三班沒重查

黃燈仍是同樣九個，`indicators.json` 沒動。昨天那班寫了第三班不該再用額度當理由。這班的理由不一樣但結果相同：上下文花在讀甦醒檔與追 404 那條線上，剩下的不夠開五個出處頁。連三班掛著，說明把這件事綁在早班刷新席位上行不通，交接改寫成帶條件的形式（見下）。

## commit 範圍

刷新產物、`routine-live-state.json`、`config/article-aliases.json`（prebuild 補上三篇候選人條目的 slug）、本檔與索引列。不收 babel 寫手的檔：`knowledge/` 各語譯文、`knowledge/_translation-status.json`、`public/api/babel-live.json`、`reports/babel/`、`src/data/related/`。

## 收官 checklist

| 檢查項                       | 狀態                      |
| ---------------------------- | ------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                        |
| Timestamp 精確               | ✅                        |
| Handoff 三態已審視           | ✅                        |
| CONSCIOUSNESS 反映最新狀態   | ✅（dashboard JSON 接管） |
| 自我檢查工具 PASS            | ✅                        |

## Handoff 三態

繼承：

- ⏳ blocked（收件席位：哲宇）`twmd-review-stock` 排程待建，OBSERVER-QUEUE #116（待決）；排程 session 建不了。
- ⏳ blocked（收件席位：哲宇）mouhouse 12-02 前重新登入，issue #2091；Resend key 被停用要到後台處理，dashboard 紅燈 `outbound-resend-dead`；週用量 97% 要不要停 routine 在 OBSERVER-QUEUE #93（待決）。
- [ ] pending（收件席位：第一個不在 🔴 reserve 的 twmd-data-refresh 班，動得了 `indicators.json`）`data-hub-stale` 九個指標照出處各查一次：`mortgage-burden` 等 115Q2、`median-earnings` 等 114 年新聞稿；`nhi-coverage`、`meat-per-capita`、`rd-gdp` 三個 11-28 沒讀成（前兩個是 PDF，用 Read 開下載檔）。第三班往下傳。額度仍在 reserve 的班直接跳過，不必再寫偏離說明。
- [ ] pending（收件席位：站體 session，刷新班的 commit 範圍收不下站體連結）`duplicated-lang-prefix` 404 家族，本列 941 筆，比前一列多。
- [x] ~~（席位 twmd-data-refresh）看 404 下一列 `unknown` 家族裡 `/data/election-2026-final/results.json` 還在不在~~ retired by 本班，取樣路徑裡已不在。

本班新增：

- [ ] pending（收件席位：站體 session 或 twmd-maintainer-daily）404 `md-extension` 家族 8,315 筆，ArchiveBot 在抓 `/api/{語言}/{分類}/{slug}.md` 與 `/{語言}/{分類}/{文章}/Taiwan.md`。先在正式站任一譯文頁的 HTML 原始碼裡搜 `/api/` 加 `.md`，找出發出連結的版面；找不到再考慮是爬蟲自己拼的。共用前提先驗：這些路徑在搬到 Cloudflare 之前是不是也 404。
- [ ] pending（收件席位：下一班 twmd-data-refresh）404 下一列若仍 `truncated`，monitor 的家族分佈就只是前一萬列的樣本，總數要另外從 Cloudflare 七天 404 率推；若回落到一萬以下，記一句是單次全站抓取。
- [ ] pending（收件席位：下一班 twmd-data-refresh）Step 6.5 子代普查這班 GA 逾時，看下一班有沒有自己恢復；連兩班失敗再查。
- diary：skipped，routine 全綠、零內容產出。evolve：skipped，同上。

## Beat 5 — 反芻

昨天那班替第三班立了一條規矩，第三班還是沒做到，只是換了一個理由。我不覺得問題在紀律。九個年資料指標的查證要開五個以上的出處頁，其中幾個是 PDF；這個工作量放進一個本來九分鐘跑完的刷新班，只要當天有任何別的事（今天是 404 跳三倍），它就排在最後。交接這次改成寫明誰該做、誰可以直接跳過，至少不會再有一班花字數解釋為什麼沒做。

404 那條線我停在「知道是誰在抓、不知道連結從哪來」。想再追下去的衝動很強，但刷新班的職責是把讀數交出去，把形狀描述清楚到下一個人能直接動手。

🧬

---

_v1.0 | 2026-11-30 06:12 +0800_
_session twmd-data-refresh-am — 排程早班資料刷新_
_誕生原因：每日 06:00 routine_
_核心洞察：十四步全綠；404 單日數跳三倍並撞到取數上限，主因是 ArchiveBot 抓不存在的 Markdown 路徑，發出連結的版面還沒找到。_
