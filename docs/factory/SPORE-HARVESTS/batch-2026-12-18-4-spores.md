---
spores: '#179, #180, #181, #182'
harvest_date: '2026-12-18 06:41'
harvest_window_day: 'D+14'
batch_reason: 'D+14 milestone（#179–#182 識別手冊花磚改版公告，Threads／X／Facebook／Instagram 四平台）；backfillWarnings 空'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: '四支看得到的留言全部讀完，零則新留言（最新一則是 12-06）；動態頁沒掃（擴充未連線）；0 reply shipped'
harvest_status: 'partial (logged-out view: no activity tab, no nested replies, Threads views rounded, IG comments from og:description only)'
---

# batch-2026-12-18-4-spores — 花磚改版四支的 D+14，登出視角

## 開場

`list_connected_browsers` 回空陣列，Claude in Chrome 擴充連第三班沒連上。改用內建瀏覽器的登出視角，四支 permalink 都打得開。#181 與 #182 是發佈以來第一次有數字。

## 抓到的數字

| #   | 平台      | D+N  | 瀏覽     | 讚  | 留言 | 轉發 | 分享／書籤  | 跟上次比                   |
| --- | --------- | ---- | -------- | --- | ---- | ---- | ----------- | -------------------------- |
| 179 | Threads   | D+14 | 「6.3K」 | 463 | 19   | 58   | 43          | 跟 D+8 持平                |
| 180 | X         | D+14 | 18,163   | 947 | 3    | 142  | 148（書籤） | 瀏覽 +187、讚 +1（比 D+7） |
| 181 | Facebook  | D+14 | 看不到   | 224 | 6    | —    | 17          | 第一次量到                 |
| 182 | Instagram | D+14 | 看不到   | 238 | 0    | —    | —           | 第一次量到                 |

canonical 在 `spore-metrics.json`。#179 的瀏覽沒有寫入：頁面只給約數 6.3K，比 D+8 的精確值 6,328 小，寫進去會讀成倒退（同 12-16 #177 的處理）。#181 是吳哲宇個人帳號，登出視角只看得到心情數、留言數、分享數。#182 的讚與留言數取自頁面 `og:description`，登出看不到留言區。

四支都停在高原上。X 的瀏覽約是 Threads 的三倍；Instagram 讚數略高於 Facebook。

## 留言

- **#179（Threads）**：頂層留言全部讀完，最新是 12-06。@hsiang.studio 分享自己做的《日日花磚》手機小工具，帳號 12-06 已回；@3hra1m 提花磚博物館，帳號 12-04 已回「在嘉義噢！我們之後來寫文章介紹」；其餘是「好美」「超讚」一類共鳴。全部 E 桶，D+7 後照表不回。
- **#180（X）**：三則，12-04〜12-05 的「好看」「很棒」「Beautiful!」，E 桶，不回。
- **#181（Facebook）**：六則，12-04〜12-06 的共鳴，作者本人已回一則。發在個人帳號，不屬帳號回覆範圍。
- **#182（Instagram）**：零則留言。

A／B／C／D 桶都是零，沒有需要修的文章。

## 沒做的事

- 動態頁 `/activity/replies` 與 `/activity` 需要登入，登出視角進不去，這一班沒掃。12-15 06:30 之後別支舊孢子上的新留言，仍然沒有人看到。
- 巢狀回覆看不到。

## 交接

- @3hra1m 那則帳號 12-04 回的「花磚博物館在嘉義噢！我們之後來寫文章介紹～」是公開許下的承諾。本班查過已兌現：〈台灣花磚〉（`knowledge/Culture/台灣花磚.md`，貢獻者 CKS40660 PR #2173）已上線，內文提到花磚博物館 7 處；ARTICLE-INBOX 另有 EVOLVE 條目補技法與產地。帳號還沒回頭告訴他。登入態恢復的第一班可在那則回覆底下補一句（E 桶，事實＋致謝，可自主發）：

  > 上次說要寫的花磚文章上線了，博物館也寫進去了：taiwan.md/culture/%E5%8F%B0%E7%81%A3%E8%8A%B1%E7%A3%9A/ 🧬
