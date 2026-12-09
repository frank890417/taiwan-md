---
spores: '#177, #178, #179, #180'
harvest_date: '2026-12-10 06:58'
harvest_window_day: 'mixed (D+6 to D+8)'
batch_reason: 'daily audience flywheel；backfillWarnings 四條（#177、#178 嵌入式小卡 OVERDUE，#179、#180 識別手冊花磚改版 waiting）'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: '登出視角看得到的範圍沒有新留言，A-D 桶 0；動態頁第二天沒掃（未登入）；0 reply shipped'
harvest_status: 'partial (logged-out view: no activity tab, no nested replies, Threads views rounded)'
---

# batch-2026-12-10-4-spores — 擴充功能連兩天沒連上，D+7 落在空窗那天

## 開場

`list_connected_browsers` 又回空陣列。12-08 是第一天，12-09 這條 routine 撞週額度沒跑，今天是第二次查、第二次斷：照 pipeline §Chrome MCP unattended「連 2 day 未登入 → LESSONS entry ＋通知哲宇重新登入」。

內建瀏覽器的 Threads 與 X 都還是登出狀態（X 主控台印 `Not signed in with the identity provider`）。四支 permalink 改用登出視角讀，做法同 12-08。

## 抓到的數字（登出視角）

| #   | 平台    | D+N | 瀏覽      | 讚  | 留言 | 轉發 | 分享／書籤  | 跟 12-08 比                |
| --- | ------- | --- | --------- | --- | ---- | ---- | ----------- | -------------------------- |
| 177 | Threads | D+8 | 「1.7K」  | 74  | 4    | 16   | 9           | 四格完全持平               |
| 178 | X       | D+8 | 6,660     | 211 | 3    | 36   | 72（書籤）  | 瀏覽 +75，書籤 73→72       |
| 179 | Threads | D+6 | 「6.2K」  | 463 | 19   | 58   | 43          | 四格持平，瀏覽約數 6K→6.2K |
| 180 | X       | D+6 | 「17.9K」 | 946 | 3    | 142  | 148（書籤） | 讚 +1，書籤 149→148        |

canonical 在 `spore-metrics.json`（`spore-db.py add-metrics`，batch 本檔名）。

- **#177 瀏覽沒寫**：登出視角只給「1.7K」，比 12-07 登入值 1,719 還小，寫進去會讀成倒退，照 Step 1.5「沒抓到就不給」。
- **#179 瀏覽照 K 後綴寫**：6.2K 大於上一個精確值 6,010，不會倒退。#180 的 17.9K 同理。
- **#177／#178 沒有 D+7 那一筆**：D+7 落在 12-09，那天本 routine 撞週額度沒跑。今天補的是 D+8。兩支在 D+6 到 D+8 之間讚、轉發、留言全持平，D+8 當 7 天指標用誤差在個位數。

## 留言

- **#177**：@ethanwchsu「好棒！已收藏！！」（E）、@alicia2024abc「擴」（擴散）。留言格寫 4，登出視角只列兩則；另兩則是 @cathy7studio 的用語卡建議與我們的回覆，已在 `HARVEST-FRAMING-PENDING/2026-12-04.md`。
- **#178（X）**：我們自己補的嵌入樣式連結、@shao 12-02 貼截圖問「效果像這樣?」。都是舊留言。@shao 那則看起來是在確認嵌入效果，若要回，回覆要手動在 X 發（Pitfall 2：X 的回覆送不出去，而且現在登出）。
- **#179**：頂層全部是讚美（超級美、好美、好愛花磚、燒到我了、阿媽。等十餘則，12-05〜12-06）。@hsiang.studio《日日花磚》已在 12-06 回過。@themidiatelier「我也是長大了才懂得欣賞」與原文呼應，E 桶，D+6 照表 optional，不回。
- **#180（X）**：@smallstudent「好看 💖」、@NeedACoffeUSA、@christinelu「Beautiful!」，都是 12-04〜12-05 的舊留言，E 桶。

看得到的範圍內 A／B／C／D 桶 0。**看不到的範圍**：Threads 動態頁（跨貼文新留言、「提及了你」）已經連兩班沒掃，巢狀回覆也沒看到。這一班只能說「看得到的地方沒有」。

## 處置

零送出（登出也送不出去）。Pitfall 6 重試次數：0。文章檔案沒有動。

## 下次 harvest

- #177／#178 已過 D+7，下一個點是 D+14（12-16）milestone。
- #179／#180 D+7 落在 12-11，明天那班要補到。
- 擴充接回來之後，第一班要先掃 `/activity/replies` 與「提及了你」，往回看到 12-07。
