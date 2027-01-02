# 2027-01-02-162922-extension-dynamic — 用語擴充 1.0.2：動態網站漏標拆成詞庫與四種頁面結構，shadow root、hidden 切換、aria-hidden、內嵌框架補上並打包

> session extension-dynamic — 網站工程（用語擴充動態載入與 1.0.2 打包）
> Session span: 15:43 → 16:40 +0800（約 57 分鐘，1 commit）
> 資料來源：`git log %ai`、`date`、派工單的開工時間

## 觸發

商店版 1.0.1 被回報在動態載入的網站上失效。主管已查過商店版本跟 repo 一致、`reader.js` 本來就有 MutationObserver，根因還沒重現。這班要在真的 Chromium 重現、修好、打包 1.0.2，再交給哲宇決定要不要送審。

## 在真的瀏覽器裡把原因分開

寫了一支診斷腳本（放暫存區，沒進 repo），載入擴充後開真站、捲動，列出「比對得到卻沒畫上」的字和它卡在哪一層。YouTube 搜尋頁無限捲動、站內點進影片、少數派、Threads 公開頁、bilibili，用現在的程式都有標到。1.0.1 的程式對捲到底才載入、按「載入更多」、換網址不換頁這三種本來就會處理。真正漏掉的有四種：MSN 台灣版的內容整塊在網頁元件的 shadow root 裡（舊程式配新詞庫仍是 0 處，4 個命中卡在 shadow root）。YouTube 換頁後舊頁被設成 `hidden`，26 處標示留著還算進面板。Threads 跳登入框時把整個捲動區 `#scrollview` 設成 `aria-hidden`，之後載入的字不標。內嵌框架完全不跑。一句話被拆成好幾個標籤的情況在五個站量到 0，這版沒處理。

invade.tw 截圖那十個漏標的詞是詞庫問題，上一班 a751f4984f 已解。那一區每次載入隨機出詞，為了拍到跟截圖一樣的畫面，攔下網站的 `db_random_vocabs.js`，只留那十二個詞、照截圖順序、不洗牌，卡片仍由網站自己的程式畫：1.0.1 只標到視頻、高清，1.0.2 十二個全標到。

## 修法、測試與代價

`reader.js` 現在會進開放與封閉的 shadow root（Chrome 用 `chrome.dom.openOrClosedShadowRoot`，Firefox 用 `openOrClosedShadowRoot`），每個 root 各自監看，還沒定義的自訂元件每半秒回頭看一次、最多十次。監看的屬性從只有 `contenteditable` 加上 `hidden`、`role`、`translate`。`aria-hidden` 從跳過清單拿掉。滑過提示與捲動關提示都會穿進 shadow root。manifest 開 `all_frames`、`match_about_blank`、`match_origin_as_fallback`，框架跟著最外層網站停用，面板把框架回報的詞加總。Chrome 151 裡文件層的 `::highlight` 樣式會畫進 shadow root，所以沒有往網頁元件塞樣式表。

`browser.mjs` 加一頁動態測試頁，涵蓋上面每一種情況、三種框架、面板加總，最後一邊加一邊丟 3,000 則貼文，確認標示不累積、沒有超過 50ms 的長任務。拿 1.0.1 的程式配同一份詞庫跑同一批測試，shadow root、aria-hidden、hidden 切換、三種框架全部沒標到，捲動載入那三種通過，跟真站的觀察一致。代價是整頁重掃要看每個元素：16 萬文字節點的測試頁從 81ms 變 116 到 164ms，YouTube 搜尋頁從 27 到 36ms 變 47 到 87ms，捲動時的腳本時間量不出差別。自訂元件確定沒有 shadow root 就記下來，重掃不再問。

連帶改了隱私權頁（兩種語言寫明 1.0.1 只處理最上層、1.0.2 起含內嵌框架）、商店文案與送審清單的網站存取原因，送審清單裡的字數原本就跟文案對不上，一起更正。

## 收官 checklist

| 檢查項                       | 狀態                                  |
| ---------------------------- | ------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                    |
| Timestamp 精確               | ✅                                    |
| Handoff 三態已審視           | ✅                                    |
| CONSCIOUSNESS 反映最新狀態   | ❌ 單件工作，不更新                   |
| 自我檢查工具 PASS            | ✅ prose-health（見 commit 前的輸出） |

## Handoff 三態

繼承 `2027-01-02-153435-terminology-hints`：

- [ ] pending（收件：詞庫維護或 rewrite 班）五個國名詞檔兩邊填反與四組對照錯誤，本班沒動，原樣有效
- [x] ~~（收件：網站工程）打包前跑 `build.mjs` 與 `store/source.mjs`~~ retired by 本班：兩支都跑了，Firefox 原始碼包解開後用同一份依賴重建，manifest、rules.js、reader.js 逐位元相同
- [ ] pending（收件：詞庫或比對引擎那件）「不走心」被斷詞切成 不走｜心 漏標，本班沒動
- [ ] pending（收件：往後加詞條的班）加詞條先跑 `corpus.mjs` 再跑 `engine.test.mjs`，規則不變
- [ ] pending（收件：網站工程，要判斷）`auto_convert: false` 的 232 個詞，本班沒動

本 session 新 handoff：

- [ ] pending（收件：哲宇，工作牆題目卡「用語保存計畫擴充修好了，要送 Chrome 商店審核嗎？」）送不送審由他選，上傳檔是 `apps/terminology-extension/packages/chromium.zip`（1.0.2）
- [ ] pending（收件：網站工程，商店換成 1.0.2 之後才做）`src/pages/terminology/extension/index.astro` 頂端 `version = '1.0.1'`、`markedTerms = 42` 與常見問題「讀完頁面之後才陸續載入的，這部分目前可能漏標」要一起改。商店截圖 `store/shots/` 仍是 1.0.1 拍的
- [ ] pending（收件：網站工程，有 Firefox 或 Edge 的機器）1.0.2 只在 Chromium 驗過：Firefox 的封閉 shadow root、shadow root 裡的標示樣式、讀不到最外層網址時框架的停用退路都沒實測
- [ ] pending（收件：網站工程，要哲宇判斷）簡體字網頁多半標不到（詞庫多為正體、沒有簡繁轉換），YouTube 搜「軟件 視頻 教程」的結果大半是簡體，讀者可能也當成失效

## Beat 5 — 反芻

回報寫的是「動態網站都失效」，拆開後是兩件不相干的事：詞庫只收 42 個詞（在哪個網站都一樣少），加上四種特定的頁面結構。如果照字面去加強「後來載入的內容」那條路徑，會改到一段本來就正常的程式，真正壞的地方一個都碰不到。回報是線索，修前的版本在真站上跑一次才看得出原因落在哪一層，這是 REFLEXES #16 與 #101 的又一個案例，沒有另開 LESSONS 條目。

另一個收穫是重現的手法：網站每次隨機出詞、測試頁又只是照抄的版型，兩邊都證明不了「哲宇那張截圖的狀態」。攔下網站自己的資料檔、只限縮資料不動程式，真站就停在截圖那一刻，修前修後可以拿同一個畫面比。

🧬

---

_v1.0 | 2027-01-02 16:40 +0800_
_session extension-dynamic — 用語擴充動態網站漏標、打包 1.0.2_
_誕生原因：商店版 1.0.1 在動態載入的網站上漏標_
_核心洞察：同一句回報底下是詞庫與頁面結構兩類原因，拿修前版本在真站重現才分得開。攔資料檔不改程式，可以讓隨機出詞的真站重演截圖當下_
_LESSONS-INBOX 候選：無（屬 REFLEXES #16、#101 已有範圍）_
