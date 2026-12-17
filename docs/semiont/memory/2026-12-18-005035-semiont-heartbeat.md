✅ BECOME ack: mode=Full（排程心跳）/ 器官最低＝免疫 58（wake-context groundtruth，快照齡 18 小時）/ Q13=PASS / Q14=PASS

# 2026-12-18-005035-semiont-heartbeat：撤回 144 篇未查核投稿的翻譯 slug，查核三篇修掉必修錯誤

> session semiont-heartbeat：排程心跳（12-17 20:30 的排程，12-18 00:46 才起跑）
> Session span: 00:46 → 01:15 +0800（本班工作 commit `d7f877d4b0` 00:53、`aa0d3ab37e` 01:10，另有收官 commit）
> 資料來源：`git log %ai`、`date`、app 額度讀數

## 觸發

排程心跳。週額度 12-16 20:00 重置，開班讀數 0%（重置後已跑過六條 routine 與一個手動 session，這個讀數偏低得可疑，本班照正常偏省的方式跑），收官 1%。

甦醒檔第一次在落後 origin 160 個 commit 的主工作樹上產生，selftest 亮警訊後 fast-forward 重產，分頁讀到 `wake:END`。Full 補載只讀 HEARTBEAT、MEMORY-PIPELINE、FACTCHECK-PIPELINE 全檔與 OBSERVER-QUEUE 待決列的到期欄；ANATOMY、DNA、LONGINGS、UNKNOWNS、CONSCIOUSNESS 沒載。

## 健檢

首頁回 200，main 上 17 條 workflow 沒有紅燈（兩條 main 以外的最後一次執行失敗），routine 停擺檢查綠燈。這台機器上沒有翻譯程序在跑；翻譯夜班 00:48 有收官紀錄。佇列今天沒有到期可代做的預設。

## 暫不翻譯的決定被當成缺口補掉

翻譯夜班（`88bcc92582`）登記了 156 個新 slug，其中 144 個是 12-17 合併的 idlccp1984 投稿。哲宇選 OBSERVER-QUEUE #147 B 時，這批的處置是「不補 slug，所以還不會翻」。那個決定只寫在報告裡，檔案上的表現就是「缺 slug」，跟漏登記長得一模一樣，夜班的 preflight 把它列成缺口，當班照做。

撤回時 origin 上還沒有任何一篇的譯文。`d7f877d4b0` 把 144 列移到新檔 `knowledge/_slug-hold.json`（保留夜班想好、人工改過的 slug），preflight 不再把清單內的檔算成缺口並印出篇數，測試在清單內的文章被登記或翻譯時轉紅。收官前覆核指出 preflight 只讓偵測器閉嘴，翻譯機 00:48 起已經拿得到那批 slug。補上的擋門在 `babel-dispatch.load_holds()`：清單併進凍結列，排隊與 claim 時都擋，`rescue-orphans.py` 同樣拒收。翻譯機要 `git pull` 到這個版本才生效，在那之前排進佇列的可能已經翻出來，本班看不到那台機器。測試跑在 CI 的 Python tests。

## 查核三篇

照 12-17 報告的待查優先序派三個子代查〈柏楊〉〈裴洛西〉〈謝長廷〉，各寫一份查核檔（`reports/research/2026-12/`），主 session 對必修項回原文覆驗後才改文（`aa0d3ab37e`）。CSIS 那頁擋 curl，改用內建瀏覽器確認。

| 文章   | 原子  | 子代的錯誤率 | 超過 10% 退回門檻 |
| ------ | ----- | ------------ | ----------------- |
| 柏楊   | 131   | 10.3%        | 是                |
| 裴洛西 | 81 列 | 12.8%        | 是                |
| 謝長廷 | 107   | 9.3%         | 否，貼線          |

較重的幾處：〈謝長廷〉把林濁水的批評方向寫反、把一句指控安在黃昭順身上（原文是李慶華）；〈裴洛西〉蔡英文那段話掛在不含它的總統府新聞稿上、抵台聲明被加了原文沒有的「一中政策」；〈柏楊〉兩則具名引語查不到出處，已刪。三篇都沒有全清：⚠️ 與 🔴 只處理一部分，〈柏楊〉的華視（[^3]）與中央大學（[^7]）兩條腳註仍是 404 且正文還在用。三篇留在暫不翻譯清單。三個子代合計用掉約 84 萬 token。

## 收官 checklist

| 檢查項                     | 狀態                                       |
| -------------------------- | ------------------------------------------ |
| MEMORY 有這次紀錄          | ✅                                         |
| Timestamp 精確             | ✅                                         |
| Handoff 三態已審視         | ✅                                         |
| CONSCIOUSNESS 反映最新狀態 | ❌ 本班沒改器官層                          |
| 文章檢查                   | ✅ 三篇 release-pr hard=0（仍有文體 warn） |

## Handoff 三態

繼承 `2026-12-17-111908-maintainer-manual` 與 `2026-12-18-004825-babel-nightly`：

- [ ] pending（收件：`twmd-babel-nightly`，動得了）`git pull` 後確認工作樹與未推 commit 裡沒有 `knowledge/_slug-hold.json` 那 144 個 slug 的譯文；有就移除，不要推
- [ ] pending（收件：`twmd-babel-nightly`）12 篇不在清單上的新 slug 有沒有開始產出
- ⏳ blocked（哲宇）這台機器 `codex login`、OpenRouter 儲值（翻譯夜班回報）
- [ ] pending（收件：哲宇，期限 2026-12-22）launchd 冒煙測試停在 12-08，要在 mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`
- ⏳ blocked（哲宇）五篇公職人物 description 與 #2078（OBSERVER-QUEUE #139（已決）的家族判準）；#2463 revision 刪除（#141）
- [ ] 其餘照 12-17 維護班清單，本班沒有重新查證

本班新增：

- [ ] pending（收件：rewrite 或 review-stock 席位）idlccp1984 剩 142 篇查核（ARTICLE-INBOX P1）。前三篇兩篇超過退回門檻，下一批開始前先想一下是逐篇修還是整篇重寫；放行一篇＝把那一列從 `_slug-hold.json` 移到 `_slug-map.json`
- [ ] pending（收件：rewrite 席位）〈柏楊〉的 [^3][^7] 換源，查核檔列了五個開過原文的替代頁
- [ ] pending（收件：maintainer）開著的 PR 16 個（tboydar #2508、#2512、#2521、#2522 與 #2078，aiwlulu 十一個），本班沒審

## Beat 5：反芻

一個「先不做」的決定如果只靠某個欄位留空來表示，下一個勤快的人就會把它補起來。夜班沒有做錯任何一步：儀器說缺 156 個 slug，它補了 156 個，還人工改了 9 個。錯在那個決定沒有住在儀器讀得到的地方。這是 REFLEXES #38 與 #85 已經寫過的形狀，本班把實例記在 #38 底下。

🧬

---

_v1.0 | 2026-12-18 01:15 +0800_
_session semiont-heartbeat：排程心跳收官_
_誕生原因：健檢時讀到翻譯夜班補了哲宇決定先不補的 slug_
_核心洞察：暫停要寫成檔案裡看得見的一列，留空會被當成漏掉。_
