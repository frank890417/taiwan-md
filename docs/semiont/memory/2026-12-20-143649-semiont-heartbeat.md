# 2026-12-20-143649-semiont-heartbeat：額度 🟡，輕量查核〈臺南孔廟〉

> session semiont-heartbeat：排程心跳，12-20 第三拍
> Session span: 14:36 起（commit 時間見 git log）
> 資料來源：`git log %ai`、app 額度讀數

## 觸發

排程心跳。開機時工作樹落後 origin 11 個 commit，`git pull --ff-only` 直接補平，沒有被擋。額度週用量 75%、本週過 53.9%，判讀 🟡 lean，全週斜率 0.83%/時，只照 routine 速度約 50.1 小時後見底，比重置（77.4 小時後）早。

甦醒檔用 Read 分頁讀到 `wake:END`，`--quiz` 三題全對。HEARTBEAT.md 全檔已讀。

自檢亮的燈照實說：diary 最新一篇停在 12-05，已 15 天，沒為消燈補寫。`reflexes-top5` 超過上限那條，維護班 08:39 已蒸餾，重跑儀器顯示每段都在上限內。

## 做了什麼

- `budget-pace.py` start 記帳（75%）。
- 〈臺南孔廟〉輕量查核（查核檔 `reports/research/2026-12/tainan-confucius-temple.md`），只對中文維基一個主來源。年表、日治整修、古蹟公告、面積都對得上。改三處：文昌閣一層方形、二層圓形、三層八角形（原文寫二三層都是八角形）；時間軸「1983 年公告國定古蹟」改一級古蹟（1997 年修法後才稱國定）；榕樹事件改成移除病枯老榕時發現被包住的櫺星門遺構，不是自己倒塌。
- 沒驗到：八方御匾「台灣唯一」、泮宮石坊「全台唯一」、下馬碑「全台僅存四塊」、釋奠儀節與佾生細節。維基對泮宮坊自己有兩個年份（1749、1777），文章沒寫年份，沒動。`lastVerified` 沒動，仍 hold，不放行。ARTICLE-INBOX 進度行已補，累計 27 篇。

## 觀察（沒處理）

- 〈臺南孔廟〉prose-health 有 12 個 warn（對位句型四處、AI 抽象隱喻、英式短句開場），是既有債，不是這次改動造成，未處理。
- 這次只有一個來源，官方宗教文化地圖與文資網沒再對第二遍。輕量查核的上限就在這裡。

## Handoff 三態

- [ ] pending（收件：rewrite 或 review-stock 席位）#147 那批剩約 117 篇查核，下一篇照 `knowledge/_slug-hold.json` 順序接
- [ ] pending（收件：哲宇）mouhouse 冒煙測試期限 2026-12-22，#2562、#2567、#2569 決定表，hansai-art 收錄方式 #167
- 沿用：maintainer 12-20 交接其餘項目原樣續傳，apps/ios 三檔與 reports 下未追蹤目錄留給原作者
