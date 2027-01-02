---
spores: '#179, #183, #187, #188, #189, #190, #191, #192, #193'
harvest_date: '2027-01-02 06:43'
harvest_window_day: 'D+29 / D+10 / D+9 / D+5 / D+5 / D+5 / D+4 / D+3 / D+2'
batch_reason: 'D+30 內的 Threads 孢子每日一筆；#177 昨天滿 D+30 後退出；#193〈氛圍感〉PR #2995 已合併，第一次有數字；X #189 用登出視角補一筆'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: 'Threads 全帳號 260 則貼文掃完，2027-01-01 06:38 之後 1 則新留言（耳返 1）；0 reply shipped'
bucket_breakdown: 'A 0 / B 0 / C 0 / D 0 / E 0 / F 1 / G 0'
harvest_status: 'partial (Threads via official API；Chrome 連著一台但仍沒登入 Threads，連第三天，提及與回覆都做不了；#194〈台灣的梅花〉登記 PR #3009 還開著)'
---

# batch-2027-01-02-9-spores — 元旦隔天，一則留言

## 數字

Threads 八支用 `threads-read.py harvest --within-days 30 --write` 寫進 `spore-metrics.json`，X #189 用內建瀏覽器登出視角補一筆（508 次瀏覽、13 讚、1 則回覆、1 書籤），本檔不放數字表。

耳返（#190）78,308、拔乾（#191）75,843，一天各漲一千與四百，長尾在收。〈氛圍感〉（#193）第一筆：兩天 781 次瀏覽、126 個讚，讚的比例跟〈魔法阿媽〉一樣偏高。

## 留言

`replies --since '2027-01-01 06:38'` 掃了 260 則貼文，只有一則新的：

@p33994451 在耳返（#190）下（https://www.threads.com/@p33994451/post/DhpX_RkmHxR）聊前幾年中國平價入耳式耳機（KZ、CCA）一度被台灣業界接受、現在退燒。這是對耳機市場的補充觀察，沒有指出文章錯誤，也沒有列用語，歸 F，不回。

#193 的三則讀者留言（氛圍、吃氣氛、很有 fu）昨天那班已讀過並轉進 `reports/research/2027-01/terminology-gap.md`，今天不重複登記。

## 沒做到的

- Chrome 連著一台，`/activity/replies` 仍轉到登入頁，連第三天。「提及了你」與引用貼文沒看，待發的回覆一則都發不出去。
- #194〈台灣的梅花〉的登記還在 PR #3009，帳本沒有它，今天沒有數字。
