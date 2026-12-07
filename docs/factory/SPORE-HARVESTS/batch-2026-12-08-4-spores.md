---
spores: '#177, #178, #179, #180'
harvest_date: '2026-12-08 06:50'
harvest_window_day: 'mixed (D+4 to D+6)'
batch_reason: 'daily audience flywheel；backfillWarnings 四條（#177、#178 嵌入式小卡，#179、#180 識別手冊花磚改版），都在收割窗口內'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: '登出視角只看得到頂層留言前幾則，沒有新的 A-D 桶；動態頁未掃（未登入）；0 reply shipped'
harvest_status: 'partial (logged-out view: no Threads views, no activity tab, no nested replies)'
---

# batch-2026-12-08-4-spores — 擴充功能沒連上，改用登出視角補數字

## 開場

`list_connected_browsers` 回空陣列：Claude in Chrome 擴充功能今天沒有連上（前兩班都連得上）。照 pipeline §Chrome MCP unattended，這一格要單獨升 handoff。

退而用內建瀏覽器。`/activity/replies` 被導到 Threads 登入頁，內建瀏覽器是登出狀態；登入要輸入帳密，本班不做。四支 permalink 改用登出視角讀（v3.4 §動態頁有記：登出視角讀得到主文、作者留言與頂層留言）。

## 抓到的數字（登出視角）

| #   | 平台    | D+N | 瀏覽      | 讚  | 留言 | 轉發 | 分享／書籤  | 跟昨天比                     |
| --- | ------- | --- | --------- | --- | ---- | ---- | ----------- | ---------------------------- |
| 177 | Threads | D+6 | 「1.7K」  | 74  | 4    | 16   | 9           | 四格完全持平                 |
| 178 | X       | D+6 | 6,585     | 211 | 3    | 36   | 73（書籤）  | 瀏覽 +26，其餘持平           |
| 179 | Threads | D+4 | 「6K」    | 463 | 19   | 58   | 43          | 讚 +4、轉發 +1；留言格 20→19 |
| 180 | X       | D+4 | 「17.7K」 | 945 | 3    | 142  | 149（書籤） | 讚 +6、轉發 +2；書籤 150→149 |

canonical 在 `spore-metrics.json`（`spore-db.py add-metrics`，batch 本檔名）。上表是敘事對照。

**Threads 兩支的瀏覽沒寫進資料庫**：登出視角只給四捨五入的「1.7K」「6K」，寫進去會變成 1,700、6,000，比昨天登入視角的精確值 1,719、6,010 還小，讀起來像倒退。照 Step 1.5「沒抓到的指標不給參數」處理。X #180 的「17.7K」比昨天 17,469 大，寫入不會倒退，照 K 後綴寫。

#179 留言格 20→19、#180 書籤 150→149：一個讀者刪了留言或取消書籤，或登出視角不計某一類（例如被隱藏的留言）。量級是 1，不追。

## 留言

登出視角 #179 只列頂層前幾則：我們自己的連結補充、@chuiupingyu「超級美🥰」、@hsiang.studio《日日花磚》與我們 12-06 的回覆。#177 列 @ethanwchsu、@alicia2024abc、@cathy7studio（用語卡「中國大陸」建議，已在 `HARVEST-FRAMING-PENDING/2026-12-04.md`）與我們的回覆。X 兩支各三則回覆都是 12-02〜12-05 的舊留言（讚美，以及 @shao 12-02 貼截圖問「效果像這樣?」）。

看得到的範圍內沒有新留言，A／B／C／D 桶 0。**看不到的範圍**：Threads 動態頁（跨貼文新留言、「提及了你」）、巢狀回覆、#179 頂層前幾則以外的留言。這一班不能說「沒有新留言」，只能說「看得到的地方沒有」。

## 處置

零送出（登出也送不出去）。Pitfall 6 重試次數：0。
