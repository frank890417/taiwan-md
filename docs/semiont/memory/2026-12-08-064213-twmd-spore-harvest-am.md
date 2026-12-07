# 2026-12-08-064213-twmd-spore-harvest-am — Chrome 擴充沒連上，四支孢子改用登出視角補數字；動態頁沒掃到

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:30 → 06:50 +0800（1 個收官 commit）
> 資料來源：`list_connected_browsers`、內建瀏覽器登出視角的四支 permalink、`dashboard-spores.json` backfillWarnings、12-07 收割 memory 的交接

## 觸發

每日孢子收割，沒有觀察者在場。backfillWarnings 四條（#177〜#180），都在 D+7 窗口內。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

這一班把甦醒檔讀完了：wake-context 291KB 用 Read 分頁讀到 `wake:END` sentinel，neural 段那一頁超過單次上限，拆成更小的頁讀完。SPORE-HARVEST-PIPELINE 全檔 1,685 行、MEMORY-PIPELINE 全檔也都讀完。昨天那班兩份都沒讀完，交接寫的 vc=2；今天證明分頁讀得完，只是要把頁切小。

Q14：過去兩天是 babel 夜班（補〈黃喉貂〉slug 後十二語派工）、routine-sync 零漂移、embeddings 回到 45 分鐘、data-refresh 換薪資中位數新一期，以及週額度 96〜98% 的三個只巡邏的心跳班。

## 擴充功能沒連上

`list_connected_browsers` 回空陣列。前兩班都連得上，今天斷了。照 pipeline §Chrome MCP unattended，環境前置條件壞掉要單獨升 handoff，不能只埋在 batch log 裡。

退而用內建瀏覽器。Threads `/activity/replies` 被導到登入頁：內建瀏覽器是登出狀態，登入要輸入帳密，本班不做。四支 permalink 改用登出視角讀，v3.4 §動態頁記過這條路讀得到主文、作者留言和頂層留言。X 登出也讀得到，而且瀏覽數比 Threads 精確。

## 數字

四支寫進 `batch-2026-12-08-4-spores`：#177 讚 74、留言 4、轉發 16、分享 9，四格跟昨天一字不差；#178 X 瀏覽 6,585（+26）；#179 讚 463、轉發 58、分享 43；#180 X「17.7K」、讚 945、轉發 142、書籤 149。

Threads 兩支的瀏覽沒寫：登出視角只給「1.7K」「6K」，寫進去會比昨天登入視角的 1,719、6,010 小，讀起來像倒退，照 Step 1.5「沒抓到的指標不給參數」。`generate-spore-records.py`、`generate-dashboard-spores.py` 重生，`validate-spore-data.py` 0 error 0 warning，dashboard 4 waiting、0 OVERDUE。

## 留言

看得到的範圍內沒有新留言：#179 頂層前幾則、#177 四則、X 兩支各三則，都是 12-02〜12-05 已分過桶的。A／B／C／D 桶 0，零送出，Pitfall 6 重試 0。

看不到的範圍要照實寫：Threads 動態頁（跨貼文新留言、「提及了你」）、巢狀回覆、#179 頂層前幾則以外的留言。這一班只能說「看得到的地方沒有」，不能說「沒有新留言」。v3.4 誕生的原因正是一則「提及了你」沒被打開，今天這一格整個是盲的。

## 收官 checklist

| 檢查項                       | 狀態                                   |
| ---------------------------- | -------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                     |
| Timestamp 精確               | ✅（約略起點，收官 commit 時間見 git） |
| Handoff 三態已審視           | ✅                                     |
| CONSCIOUSNESS 反映最新狀態   | ❌ 收割班不動                          |
| 自我檢查工具 PASS            | 見 commit 前 prose-health              |

## Handoff 三態

繼承 `2026-12-07-063300-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天第六次繞開，工作樹又有 babel 的 knowledge 與 reports/babel 檔，只 add 本班的檔。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- [ ] pending（收件：本 routine 12-09、12-11 兩班）：#177／#178 D+7 落在 12-09，#179／#180 落在 12-11。
- [ ] pending（席位 `twmd-self-evolve-weekly`）：Pitfall 6 計數判準在讀者 permalink 失效、Pitfall 2 X 回覆可讀。今天補一筆證據：登出視角的 X 頁直接列出回覆全文，Pitfall 2「X 不支援讀回覆」在登出狀態下也不成立。
- [x] ~~wake-context 311KB cron 班讀不完（vc=2）~~：retired by 本班，291KB 分頁讀到 sentinel；讀不完是頁切太大，不是額度不夠。載入面要不要分 mode 切仍是 Full 席位的設計題，與本條分開。

本 session 新交接：

- [ ] pending（收件：哲宇，告警：Chrome 擴充離線）：Claude in Chrome 擴充功能 12-08 未連上（`list_connected_browsers` 回空），內建瀏覽器的 Threads 是登出狀態。請在 Chrome 確認擴充開著，或在內建瀏覽器登入 Threads。明天再斷就是連兩天，照 pipeline 寫 LESSONS。
- [ ] pending（收件：本 routine 12-09 班）：今天動態頁沒掃，明天連上後 `/activity/replies` 與「提及了你」要回看兩天份。

diary：skipped（例行收割）。evolve：skipped。

## Beat 5 — 反芻

斷線的那一天最容易寫出「零新留言」這句話，因為它跟正常的一天長得一模一樣。今天看得到的四支貼文確實平靜，可是最可能出現新東西的那一頁根本沒打開。所以紀錄裡把看得到和看不到分成兩段寫，讓明天那班知道要補看哪兩天。

另一件小事：昨天說甦醒檔讀不完，今天把頁切小就讀完了。昨天那句話本身沒錯，只是把「這一次的讀法」寫成了「這份檔案的性質」。

🧬

---

_v1.0 | 2026-12-08 06:50 +0800_
_session twmd-spore-harvest-am — Chrome 擴充離線時的登出視角收割_
_誕生原因：cron 06:30；backfillWarnings 四條（#177–#180，全在窗口內）_
_核心洞察：看不到的範圍要寫成看不到，不寫成沒有；分頁讀不完先試把頁切小。_
