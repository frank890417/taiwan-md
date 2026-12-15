---
spores: '#177, #178'
harvest_date: '2026-12-16 06:42'
harvest_window_day: 'D+14'
batch_reason: 'D+14 milestone（#177、#178 嵌入式小卡上線公告）；backfillWarnings 空'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: '兩支 permalink 頂層留言看完，零則新留言；動態頁沒掃（擴充未連線）；0 reply shipped'
harvest_status: 'partial (logged-out view: no activity tab, no nested replies, Threads views rounded)'
---

# batch-2026-12-16-2-spores — 嵌入式小卡兩支的 D+14，登出視角

## 開場

`list_connected_browsers` 兩次都回空陣列，Chrome 本身開著。改用內建瀏覽器的登出視角讀兩支 permalink，做法同 12-11。

## 抓到的數字

| #   | 平台    | D+N  | 瀏覽     | 讚  | 留言 | 轉發 | 分享／書籤 | 跟 12-10（D+8）比 |
| --- | ------- | ---- | -------- | --- | ---- | ---- | ---------- | ----------------- |
| 177 | Threads | D+14 | 「1.7K」 | 75  | 4    | 16   | 9          | 讚 +1，其餘持平   |
| 178 | X       | D+14 | 6,719    | 210 | 3    | 36   | 72（書籤） | 瀏覽 +59，讚 −1   |

canonical 在 `spore-metrics.json`。#177 的瀏覽沒有寫入：頁面只給約數 1.7K，比 D+5 的精確值 1,719 小，寫進去會讀成倒退。

兩支都停在高原上。X 的瀏覽約是 Threads 的四倍。

## 留言

- **#177**：@ethanwchsu「好棒！已收藏！！」、@alicia2024abc「擴」（E 桶，舊留言，D+7 後照表不回）；@cathy7studio 建議小卡用詞把「中國大陸」改成「中國」（D 桶，12-04 已記，帳號已回「感謝建議，我們來調整！」，頁面標 12/06/26）。
- **#178**：畫面列出帳號自己補的嵌入頁連結與 @shao「效果像這樣?」（Dec 2）。計數寫 3，登出視角只看到 2 則，差的那一則沒看到。

看得到的範圍內，新增的 A／B／C／D 桶是 0。動態頁、提及、巢狀回覆今天都沒看到。

## 處置

零送出，Pitfall 6 重試 0 次，文章沒有動。
