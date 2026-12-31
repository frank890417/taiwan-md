---
spores: '#177, #179, #183, #187, #188, #190, #191'
harvest_date: '2026-12-31 06:44'
harvest_window_day: 'D+29 / D+27 / D+8 / D+7 / D+3 / D+3 / D+2'
batch_reason: 'D+30 內的 Threads 孢子每日一筆；#187 今天滿 D+7；補寫 #191 的 D+1（PR #2923 已合併）'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: 'Threads 全帳號 257 則貼文掃完，12-30 06:41 之後 34 則讀者留言（耳返 19、拔乾 12、魔法阿媽 2、舊貼文 1）；0 reply shipped'
bucket_breakdown: 'A 0 / B 6 列詞（轉 terminology-gap）/ C 0 / D 0 / E 約 14 / F 3 / G 6（含 1 則交友廣告、5 則針對中國的情緒留言）'
harvest_status: 'partial (Threads via official API; Chrome 只剩一台但沒登入 Threads，提及與回覆都做不了；X #184 #189、IG #185、FB #186 本班沒開)'
---

# batch-2026-12-31-7-spores — 讚數前兩天記少了三十倍

## 數字

七支都用 `threads-read.py harvest --within-days 30 --write` 寫進 `spore-metrics.json`，本檔不放數字表。

兩支用語貼文還在漲：耳返（#190）瀏覽 71,869、拔乾（#191）74,191，兩支都過五萬，查核昨天那班已經做過（`batch-2026-12-30-9-spores.md` §過五萬次瀏覽的查核），本班沒有新的事實質疑，不重跑。〈聖嬰與台灣的冬天〉（#187）今天滿七天，瀏覽 390、讚 6，是這批最低的一支。

## 讚數那一欄前兩天是錯的

API 今天回 #190 讚 11,210，前一天同一支腳本回 356，D+1 回 103；瀏覽同期只從 61,419 漲到 71,869。用登出視角打開貼文頁，畫面寫 11.2K 讚、173 留言、1.6K 轉發、386 分享，跟今天的 API 一致，所以錯的是前兩班讀到的讚數。#188 也一樣，前兩班記 0，今天 6。

處置：

- 交接裡那行 #191 D+1 指令帶的「讚 346」照這個推論也偏低，本班補寫 D+1 時把讚數拿掉，其餘五個數字照原樣寫進（`--at '2026-12-30 06:43'`）。
- 12-29、12-30 兩筆 #190、#188 的讚數沒有改。舊事件要不要改、怎麼標，交給下一個碰 `spore-db.py` 的席位，見 LESSONS `threads-api-likes-lagged-or-undercounted`。
- 為什麼前兩天少、今天對，本班沒查到。可能是 insights 的讚數延遲更新，也可能是兩種欄位；查清之前，D+0〜D+2 的讚數不要拿來比較。

## 留言分桶

逐字原文都在 `threads-read.py replies --since '2026-12-30 06:41'` 的輸出，有詞的那幾則已原樣抄進 `reports/research/2026-12/terminology-gap.md` §拔乾與耳返貼文底下的讀者留言，2026-12-30 06:41 至 12-31 06:08。

- **B（6 列詞）**：耳 mo、IEM、監聽、監控耳機、耳麥這幾種叫法；@yentsenl 問耳 mo 是不是從舞台 monitor 喇叭來的；@jiahsinlim 與 @oplin_030 說「金曲串燒」二三十年前就有；@pin.yan1207 說直接講「太乾」；@fxxu_poo 提姨媽色、黑皮白皮黃皮。全部轉給用語班，本班沒有改詞條。
- **E**：多數是「好好保存自己的語言」「長知識」這類共鳴。〈魔法阿媽〉（#192，登記在 PR #2975、還沒合併）底下兩則：@jessealexanderhamilton 說自己是台灣女婿、續集那段很有感；@qiangjiang180 講金馬從缺、台北電影節選它最佳影片，跟文章寫的一致。
- **F**：@su.j.qing 補 MMCX 接頭容易鬆、改用 0.75 雙針；@bomipan\_ 一個「ㄜ」；@overheatintruckdrivingirl「看得好累」。
- **G**：@alexkileralonsoosorio 在舊貼文下留賴帳號求交友；另有五則是對中國的情緒性留言（例如衛生棉有毒那則），不回、不轉。
- **A／C／D**：沒有。

## 沒做到的

- Chrome 今天只連著一台（昨天兩台的問題自己消失了），但那台沒有登入 Threads，打開 `/activity/replies` 直接轉到登入頁。所以「提及了你」與引用貼文仍沒看，前幾班累積的回覆草稿也還是發不出去。
- X #184、#189、IG #185、FB #186 本班沒開。
- #192 還沒登記，API 的 harvest 讀不到它的數字。

🧬
