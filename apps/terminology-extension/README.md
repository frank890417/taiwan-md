# Taiwan.md 用語保存計畫｜瀏覽器版

讀到「服務器」時，保留原句，在字下畫線。滑過就能看到「伺服器」、用法與詞條連結。確定想換再從工具列選「換成台灣用語」。回到「原文」可解除標示與替換。工具列也能開啟網站的投稿頁回報新詞。

## 第一版取捨

- Chrome、Edge 與 Firefox 桌面版共用 Manifest V3。在 HTTP(S) 網頁與頁面裡的內嵌框架執行，預設標示。模式限當頁，重新載入回到標示。勾選「這個網站永遠顯示原文」才記住完整主機名，取消就恢復標示。跳過表單、可編輯區、程式碼和引文。一個詞被拆在兩個標籤裡、圖片和 PDF 裡的字不處理。沒有整頁簡繁轉換，簡體字的網頁多半標不到。
- 標示用瀏覽器的 [CSS Custom Highlight](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API) 畫在原本的文字上，不插入標籤。1.0.0 會把文字節點換成標籤，React 網頁更新時找不到原節點就會出錯，1.0.1 改掉。替換也只改節點裡的字，節點本身留給網頁使用。Chrome 需要 105 以上。
- 命中後用瀏覽器內建斷詞檢查前後文，跨詞湊出來的字不標，例如「收視頻率」「國內存款」「出租車位」。斷詞抓不到的專名寫在 [dictionary.mjs](dictionary.mjs) 的 `extraExceptions`。
- 詞條頁的收錄、清洗及去重交給 [共用讀取器](../../src/utils/terminology-load.mjs)。再依[詞庫規範](../../data/terminology/README.md)挑出有 detection 的詞。A、B 是編輯判斷，沒有機率分數。逐處比對 false_positives，例如「電視頻道」不標，同句另一個「視頻」仍可標。只有 A 級、未禁換、單一明確譯法才可換。多義、同形多解與需判斷的詞只提示，優先顯示語境說明。沒有 detection 的詞條也收進來，一律只提示、不給換。收之前先刷掉單字詞、跟台灣說法同形的詞、簡體字形轉成正體就是台灣說法的詞，以及設了 `auto_convert: false` 的詞，再拿 knowledge/ 的正文當誤判量尺：台灣文章裡常出現的詞逐個看過，剔除的寫原因，留下的補例外，決定都在 [hints.mjs](hints.mjs)。即使如此，專名和斷詞仍可能判錯，引用原文前請先還原。
- 本機比對，不記錄瀏覽紀錄、頁面文字或命中。自動標示需要讀寫一般網頁的權限，storage.local 只記停用的主機名。停用時不掃內文。無背景服務、遙測、雲端詞庫或遠端程式。只有讀者主動點連結才前往 Taiwan.md，連結不附來源頁、選字或其他內容。頁面本身的程式可以觀察到文字或標記改變，敏感網站建議限制擴充功能的網站存取權。
- 沿用總覽的深綠、花磚和中文標題。實線代表可換，虛線代表看語境，並用文字重述，避免只靠顏色辨識。後續先收誤判例句，在詞檔補例外並跑回歸測試，再擴大自動替換範圍。

## 1.0.2：動態網站

商店版 1.0.1 在動態載入的網站上會漏標。在真的 Chromium 載入 1.0.1 逐站重現，捲到底才載入、按「載入更多」、換網址不換頁這三種 1.0.1 本來就會標；漏掉的是下面幾種，1.0.2 都補上：

- **網頁元件的 shadow root**：MSN 這類用網頁元件做的網站，內容整塊在 shadow root 裡，1.0.1 一個字都沒標。1.0.2 會進開放與封閉的 shadow root、巢狀的元件，各自監看後來加的字；還沒定義的元件會回頭再看，定義後長出的內容也補標。滑過元件裡的字同樣會出現提示。
- **拿 hidden 切換的內容**：分頁、YouTube 站內換頁都是拿 hidden 開關整塊內容。1.0.1 只在載入時看一次，藏著時載入的字打開後不標，藏起來的舊頁標示還算進面板。1.0.2 監看 hidden、role、translate、contenteditable 的變動，打開就補標，藏起來就還原。
- **aria-hidden 的內容**：aria-hidden 只對報讀軟體隱藏，畫面上照樣看得到。Threads 跳出登入框時會把整個捲動區設成 aria-hidden，1.0.1 在這段時間不標新載入的字，框關掉後也不回頭補。1.0.2 不再跳過 aria-hidden。
- **內嵌框架**：留言區、嵌入貼文常放在內嵌框架裡。1.0.2 在同網域、別的網域與 srcdoc 框架裡都會標，面板把框架裡的詞一起算進去，切換模式時框架跟著換。框架跟著最外層網站停用；Firefox 讀不到最外層網址時，改看框架的來源頁或自己的網域。

invade.tw 截圖那十個漏標的詞（學渣、大面積、抽風、魔怔、拉滿、酸奶、牛逼、實時、社牛、走心）是詞庫的問題：1.0.1 只收有偵測設定的 42 個詞，1.0.2 另外收進 1,761 個只提示的詞。被拆成好幾個標籤的同一句話在 YouTube、Threads、MSN 量過都沒有遇到，這版沒改。

代價：整頁重掃要多看每個元素有沒有 shadow root。16 萬個文字節點的測試頁從 81ms 變 116 到 164ms，YouTube 搜尋頁從 27 到 36ms 變 47 到 87ms，頁面載入與切換模式時各一次；捲動時在頁面上多花的時間量不出差別。

## 同類開源工具

[新同文堂](https://github.com/tongwentang/tongwentang-extension/blob/master/docs/preferences/preferences_zh-tw.md)提供繁簡轉換、動態頁面和網址規則。這裡把閱讀時看見兩地用法與出處放在前面。[zhtw-mcp](https://github.com/sysprog21/zhtw-mcp)在 AI 助手裡校對文字，[twlinter](https://github.com/TakalaWang/twlinter)也能檢查用語與語境。這兩者都符合部分描述，沒有原始連結，無法認定讀者看到哪一套。瀏覽器版直接處理讀者眼前的文章，不需要 AI。上述工具只用於比較。

## 造詞

同時產生 macOS 文字替代 plist 與 UTF-8 TSV，僅匯出可換且無例外規則的詞。捷徑加上「tw」前綴，例如 tw服務器，避免寫到原詞就被改掉。先核對 TSV，依 [Apple 的備份與分享說明](https://support.apple.com/zh-tw/guide/mac-help/mchl2a7bd795/mac)備份後再將 plist 拖入 Mac 的文字替代清單。iPhone、iPad 可透過已設定的 iCloud 同步。Windows 注音需要可靠的讀音，Gboard 的匯入格式與語系也要實機驗證，這兩者先提供 TSV 供人工選用。匯出不會修改系統詞典。

## 安裝與還原

1. Chrome 解開 [chromium.zip](packages/chromium.zip)，Edge 解開 [edge.zip](packages/edge.zip)，在 `chrome://extensions` 或 `edge://extensions` 的開發人員模式選「載入未封裝項目」，選取含 manifest.json 的資料夾。
2. Firefox 140 以上解開 [firefox.zip](packages/firefox.zip)，在 `about:debugging#/runtime/this-firefox` 選「載入暫時附加元件」，選取 manifest.json。這是未簽署的測試包，重開瀏覽器後需重新載入。
3. 已開的網頁請重新整理，從工具列開啟[面板](shots/popup.png)。要恢復頁面可選「原文」，或停用擴充功能後重新整理。工具列面板會列出這一頁出現的詞，可用鍵盤打開詞條，Esc 關閉提示。
4. 造詞另附 [Mac 文字替代](packages/Text%20Substitutions.plist)和[對照表](packages/phrases.tsv)，不需安裝擴充功能。

## 建置和測試

在有專案依賴、Node.js 和 Python 3 的專案根目錄執行。

```sh
node apps/terminology-extension/build.mjs
node --test apps/terminology-extension/engine.test.mjs
```

建置會更新本目錄的 packages 和未封裝的 build/{chromium,edge,firefox}。第一版從 2,339 筆詞條取得 42 個主動偵測詞，其中 21 個可替換。現在從 2,355 筆詞條另外收進 1,761 個只提示的詞。詞條有增減後，執行 `node apps/terminology-extension/corpus.mjs` 重跑誤判量尺，它會列出台灣文章裡命中、還沒人看過的提示詞，以及每一類沒收的詞有幾個；沒看過的詞命中兩篇以上就以失敗結束。「內存」可能跨詞，「地鐵站」與「煤氣」涉及實際交通或燃料差異，這三個詞額外降為提示。停用網站以主機名為準，子網域分開處理。

瀏覽器回歸測試自帶測試頁，建置後執行 `node apps/terminology-extension/browser.mjs`。它會在真的 Chromium 載入擴充功能，檢查標示不改動網頁、滑過提示、面板、停用網站、嚴格 CSP、換頁，並隨機增刪改搬網頁文字各 3,000 次，確認畫面與網頁自己的狀態一致。動態頁檢查捲到底才載入、按了才載入、換網址不換頁、hidden 切分頁、aria-hidden、開放／封閉／巢狀／晚定義的元件、三種內嵌框架與面板加總，最後一邊加一邊丟 3,000 則貼文，確認標示不會越積越多、沒有超過 50ms 的卡頓。`EXT` 可改測其他解開的擴充功能資料夾。

以下是 1.0.0 首版的截圖：

| 實測截圖                      | 原文與作者紀錄                                                |
| ----------------------------- | ------------------------------------------------------------- |
| [原文標示](shots/mark.png)    | [維基百科〈服務器〉](https://zh.wikipedia.org/zh-hant/服务器) |
| [滑過解說](shots/hover.png)   | [維基百科〈軟件〉](https://zh.wikipedia.org/zh-hant/软件)     |
| [替換結果](shots/replace.png) | [維基百科〈數據庫〉](https://zh.wikipedia.org/zh-hant/数据库) |

原文由各頁維基百科貢獻者撰寫，作者見各頁歷史。截圖含版面重排、標示及部分文字替換，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享。此表是首版 Chromium 回放。商店版素材、測試畫面與各家送審欄位見[送出清單](store/SUBMISSION.md)。

Firefox 審查用原始碼 ZIP 可執行 `node apps/terminology-extension/store/source.mjs` 重建。

商店截圖使用 [原創示範頁](store/demo.html)。以只綁定本機的 HTTP 伺服器提供 `store/`，把網址設為 `BASE`。已建置包後，執行 `node apps/terminology-extension/store/capture.mjs chromium` 或以 `edge` 跑已安裝的 Edge。Firefox 使用 `python3 apps/terminology-extension/store/capture-firefox.py`，以 `FIREFOX` 指定已安裝的 Firefox 執行檔。若 Edge 版本未接受啟動參數，可用開發人員模式載入解開的 ZIP，再從同一頁截圖。
