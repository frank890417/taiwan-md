# 2027-01-02-151122-extension-page-listed — 用語擴充功能上架 Chrome 商店，介紹頁改寫成安裝與使用說明

> session extension-page-listed — 網站工程，單頁改寫
> Session span: 15:02 → 15:11 +0800
> 資料來源：`date`、Chrome 更新伺服器、商店 ZIP 裡的 manifest 與詞表

## 觸發

用語保存計畫的瀏覽器擴充功能已在 Chrome 線上應用程式商店上架（更新伺服器回 `version="1.0.1"`）。`/terminology/extension/` 還寫著「下載桌面試裝包、開發人員模式載入」，首位是三顆 ZIP 下載鈕。

## 做了什麼

頁首換成商店安裝按鈕，正文改成七節加附錄：能做什麼、安裝、怎麼用、設定、隱私、常見問題、回報問題，附錄留 macOS 文字替代。截圖全部重拍：把商店版 `chromium.zip` 解開，用 Playwright 載入，在自己寫的示範文章〈社區大學的數位課〉上拍標示、可替換小卡、看語境小卡、工具列面板、替換後五張，放在 `public/images/terminology-extension/`。舊的 `shots/popup.png` 是 1.0.0 的面板（沒有詞清單），沒有沿用。

數字照商店包實算：42 個詞主動標示，21 個可替換。這兩個數字寫死在頁面頂端的常數，版本更新時要一起改。Edge 與 Firefox 的 1.0.1 沒實測，頁面照實寫。Firefox 測試包連結保留在常見問題裡，Chrome 與 Edge 的 ZIP 不再從頁面連出，下載路由沒動。隱私權政策頁的版本標記改為 1.0.1，內容不變。

## 驗證

`verify-project.py taiwanmd --page` 在本機 dev 站跑：中文排版、標題錨點、390 與 1440 兩種寬度開頁都過。另外自己拍全頁，兩種寬度都沒有破圖、沒有橫向超出，目錄七個錨點都對得到標題。

## Handoff 三態

- [ ] pending（收件：網站工程）動態網站漏標修好、詞庫擴增上架後，改頁面頂端 `version`、`markedTerms`、`replaceableTerms`，拿掉常見問題「陸續載入的文字可能漏標」那句，詞數多了再重拍截圖
- [ ] pending（收件：網站工程）Edge 從 Chrome 商店安裝、Firefox 測試包 1.0.1 實測後，改「還沒逐一實測」與「預覽版」兩句
- [ ] pending（收件：網站工程）推送後讀回正式站 `https://taiwan.md/terminology/extension/`，確認安裝按鈕與五張截圖

🧬

---

_v1.0 | 2027-01-02 15:11 +0800_
_session extension-page-listed — 擴充功能上架後改寫介紹頁_
