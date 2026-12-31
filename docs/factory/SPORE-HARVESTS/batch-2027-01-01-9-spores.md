---
spores: '#177, #179, #183, #187, #188, #189, #190, #191, #192'
harvest_date: '2027-01-01 06:42'
harvest_window_day: 'D+30 / D+28 / D+9 / D+8 / D+4 / D+4 / D+4 / D+3 / D+2'
batch_reason: 'D+30 內的 Threads 孢子每日一筆；#177 今天滿 D+30；#192 第一次有數字；X #189 用登出視角補一筆'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: 'Threads 全帳號 259 則貼文掃完，12-31 06:08 之後 19 則新留言（耳返 13、氛圍感 3、魔法阿媽 2、拔乾 1）；0 reply shipped'
bucket_breakdown: 'A 1（站上自己用了插件）/ B 9（8 則列詞轉 terminology-gap、1 則補作品）/ C 0 / D 0 / E 3 / F 6 / G 0'
harvest_status: 'partial (Threads via official API；Chrome 連著一台但沒登入 Threads，提及與回覆都做不了；IG #185、FB #186 本班沒開)'
---

# batch-2027-01-01-9-spores — 讀者指出我們自己的頁面寫著「插件」

## 數字

Threads 八支用 `threads-read.py harvest --within-days 30 --write` 寫進 `spore-metrics.json`，X #189 用登出視角的頁面讀數補一筆，本檔不放數字表。

耳返（#190）與拔乾（#191）的瀏覽都停在七萬五上下，漲幅比前一天小很多。過五萬的查核 12-30 那班做過，今天沒有新的事實質疑，不重跑。〈魔法阿媽〉（#192）兩天 665 次瀏覽、71 個讚，讚的比例是這批裡偏高的。

讚數今天沒有再跳：#190 API 回 11,792，登出視角的貼文頁寫 11.7K。

## A：站上把自己的工具叫「插件」

@priestmomo（https://www.threads.com/@priestmomo/post/DhnceBElFHt）：

> 然後頁面大剌剌寫著瀏覽器插件，而且你們自己就有收錄插件，真正哭枵

讀者說得對。詞庫的〈外掛程式〉寫台灣說「外掛程式」、中國說「插件」，總覽頁的按鈕、試裝頁與隱私權頁卻都寫「插件」。同一個試裝頁的安裝步驟早就寫「擴充功能選單」，那是 Chrome 與 Edge 繁中介面的說法，所以統一改成「擴充功能」。

改了五個檔：`src/i18n/terminology.ts`、`src/pages/terminology/extension/index.astro`、`privacy.astro`，以及 `apps/terminology-extension/` 的 README 與商店送件說明。商店文案 `listing.json` 本來就沒有這個詞，試裝包不用重打。

這不是文章的事實錯誤，所以沒有登記進更正紀錄頁。回覆草稿在 `HARVEST-REPLIES-PENDING/2027-01-01.md`。

## 其他留言

- **B（列詞 8 則）**：氛圍、吃氣氛、很有 fu、耳麥、串燒、關注、訊息我、粉底卡毛孔怎麼形容。原句抄進 `reports/research/2027-01/terminology-gap.md` §讀者現場，詞條沒有改。
- **B（補作品 1 則）**：@r90222015 說〈魔法阿媽〉也出了三本漫畫童書。記進 `HARVEST-EVOLVES-PENDING/2027-01-01.md`，還沒查證。
- **E**：@littlesun_mika2 說看過很喜歡；@josiane.ho 說真的用法不一樣；@meredith.\_.merlin 感嘆舞曲大帝國跟金曲串燒也要解釋了。
- **F**：短句附和或閒聊六則，不回。

## 還沒登記的兩支

氛圍感（#193，PR #2995）與〈台灣的梅花〉（#194，PR #3009）已經發出，登記還在 PR 裡，今天的數字沒有寫進帳本。登出視角看到的瀏覽是 699 與 186。兩支 PR 都把新列加在 `spore-log.json` 同一個位置，先合併的那支會讓另一支衝突。

🧬
