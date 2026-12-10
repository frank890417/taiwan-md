---
spores: '#179, #180'
harvest_date: '2026-12-11 06:40'
harvest_window_day: 'D+7'
batch_reason: 'daily audience flywheel；backfillWarnings 兩條（#179、#180 識別手冊花磚改版，D+7 主要 KPI 點）'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: '登出視角看得到的範圍沒有新留言，A-D 桶 0；動態頁連三班沒掃（未登入）；0 reply shipped'
harvest_status: 'partial (logged-out view: no activity tab, no nested replies, Threads views rounded)'
---

# batch-2026-12-11-2-spores — 花磚兩支的 D+7，擴充第三班沒連上

## 開場

`list_connected_browsers` 第三班回空陣列（12-08、12-10、今天）。內建瀏覽器的 Threads 頁面右上仍是「Log in」，X 側欄是登入框。兩支 permalink 改用登出視角讀，做法同前兩班。

## 抓到的數字（登出視角）

| #   | 平台    | D+N | 瀏覽     | 讚  | 留言 | 轉發 | 分享／書籤  | 跟 12-10（D+6）比            |
| --- | ------- | --- | -------- | --- | ---- | ---- | ----------- | ---------------------------- |
| 179 | Threads | D+7 | 「6.3K」 | 463 | 19   | 58   | 43          | 四格持平，瀏覽約數 6.2K→6.3K |
| 180 | X       | D+7 | 17,976   | 946 | 3    | 142  | 148（書籤） | 四格持平，瀏覽 17.9K→17,976  |

canonical 在 `spore-metrics.json`（`spore-db.py add-metrics`，batch 本檔名）。

- **#179 瀏覽照 K 後綴寫**：6.3K 大於上一個精確值 6,010（D+3），不會讀成倒退。
- **#180 瀏覽是精確值**：X 登出視角的按鈕群組 aria-label 直接給「17976 views」。
- D+4 起兩支的讚、轉發、留言幾乎不動，D+7 這一點落在高原上。7 天成績：Threads 6.3K／463 讚，X 約 1.8 萬／946 讚。X 的瀏覽是 Threads 的近三倍，讚也是兩倍；這支在 X 上的表現比 Threads 好，跟多數孢子相反。

## 留言

- **#179（Threads）**：登出視角只列兩則頂層：我們自己補的識別手冊連結，以及 @hsiang.studio「我也是欸！⋯⋯後來喜歡到自己做了《日日花磚》」（E 桶，12-06 已回）。留言格寫 19，其餘十餘則是 12-05〜12-06 的讚美，前幾班已分過桶。
- **#180（X）**：@smallstudent「好看 💖」、@NeedACoffeUSA「很棒～👍🏼👏🏻」、@christinelu「Beautiful!」，都是 12-04〜12-05 的舊留言，E 桶，D+7 照表不回。

看得到的範圍內 A／B／C／D 桶 0。**看不到的範圍**：Threads 動態頁（跨貼文新留言、「提及了你」）連三班沒掃，回看缺口已是 12-07 到今天五天；巢狀回覆也沒看到。這一班只能說「看得到的地方沒有」。

## 處置

零送出（登出也送不出去）。Pitfall 6 重試次數：0。文章檔案沒有動。

## 下次 harvest

- #177〜#180 四支都過了 D+7。下一個點是 D+14：#177／#178 在 12-16，#179／#180 在 12-18。
- 在那之前 backfillWarnings 會是空的，明天起若擴充仍斷線，本 routine 每班是 no-op；動態頁的回看靠登入恢復後第一班，往回看到 12-07。
