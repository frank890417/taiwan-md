---
spores: '#177, #179, #183'
harvest_date: '2026-12-23 13:09'
harvest_window_day: 'D+21 / D+19 / D+0'
batch_reason: '第一次用 Threads 官方 API 收成並寫入（哲宇：「先做收成和驗權限」）'
triggered_by: 'manual (posting-api-research)'
reply_count: '全帳號 248 則貼文掃完，12-15 06:30 之後 0 則讀者新留言；0 reply shipped'
harvest_status: 'complete (Threads only；X／Facebook／IG 沒收，「提及了你」沒看)'
---

# batch-2026-12-23-3-spores — Threads 第一次走官方 API

## 做法

沒有開瀏覽器。`threads-read.py harvest --within-days 30 --write` 讀 30 天內的三支 Threads 孢子，`replies --since '2026-12-15 06:30'` 掃全帳號的留言。數字在 `spore-metrics.json`，來源是 `threads_api`。

## 數字怎麼看

- **#177** 瀏覽 1,790、讚 74。12-16 登出視角寫的讚是 75，差 1 在 12-04 對帳的範圍內。
- **#179** 瀏覽 6,439、讚 434。12-18 寫的讚是 463，API 少 29，比 12-04 對帳看到的差距（−1 到 +21）大，原因沒查。留言數 API 給 20，讀得到內容的是 19 則。
- **#183** 發出約 40 分鐘，瀏覽 217、讚 1。唯一的留言是我們自己的連結。

## 留言

擴充從 12-16 起連八班沒連上，回覆通知和巢狀回覆從 12-15 06:30 起沒人看過。這次補看完：**0 則新的讀者留言**。同一支工具改查 12-01 之後，列出 21 則，都看得到內容，所以查法沒有壞。

A／B／C／D／E 桶都是 0。

## 沒看到的

別人在自己貼文提到我們的「提及了你」、X、Facebook、Instagram。
