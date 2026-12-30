# 2026-12-30-233500-supporters-display-fix — 贊助者名單把「無」當留言、把續扣當新的人

> session supporters-display-fix — 手動，哲宇問線上贊助者名單是不是沒抓對
> Session span: 2026-12-30 23:20 → 23:50 +0800（1 commit）
> 資料來源：正式站 `/about/` 與 `/api/about-supporters.json`、`data/supporters/transactions.json`、本機 astro dev 截圖

## 觸發

哲宇覺得關於頁的贊助者名單「好像沒正確抓到」。先對了資料流：Portaly 通知信由週一排程讀 Gmail 寫進 SSOT，prebuild 派生兩個視圖。正式站的 JSON 跟 SSOT 一致，都是 24 筆，最後抓取 12-20；12-28 那班查過兩種條件都是零封，抓取這段沒有壞。

## 壞的是顯示

打開頁面看才知道哪裡不對。Portaly 在贊助者沒留言時，「留言」欄寫一個「無」，解析器照抄，派生視圖把它當留言放進泡泡，沈宗杰的卡片排了七個「無」。第二件是人數：匿名定額每扣一次是一封新信、一個新的支持編號，派生時每筆算一位，所以頁面寫「另有 14 位匿名支持者」，其中 8 筆是三位定額者的續扣。

兩件都改在 `generate-supporters-data.js`，SSOT 不動。「無」與空白在派生時濾掉；匿名定額用「匿名＋每月＋同金額」歸成一位，有訂閱編號時改用編號。代價寫在程式註解：兩位匿名者剛好定額同金額會被算成一位，寧可少算不灌水。儀表板的支持者人數用同一條歸戶規則，兩邊數字一致。結果：總人數 17 → 11，匿名 14 → 8，具名三位不變，24 筆都有歸屬。

`tests/supporters-data.test.mjs` 守這兩條加隱私分流，另一條比對名單檔跟 SSOT 重算結果，改了 SSOT 忘記重算會紅；已接進 `test:contracts`。把兩處修正拿掉重跑，6 條紅 5 條。

## Handoff 三態

- [ ] pending（收件：下一班 twmd-supporters-weekly）Stage 5 多跑一次 `node --test tests/supporters-data.test.mjs`（pipeline v1.3 已寫）
- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #75（待決）`）定額缺月仍只有 Portaly 後台分得開，原樣延續

🧬
