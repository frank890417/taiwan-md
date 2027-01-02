# Taiwan.md 用語保存計畫｜送出清單

1.0.2，桌面版。2026-12-29 起只上 Chrome，Edge 與 Firefox 暫停送審，兩者的 1.0.1、1.0.2 尚未實測。1.0.0 會讓部分 React 網頁出錯，不要再送。1.0.2 改了什麼見 [README](../README.md#102動態網站)。送出前先確認[介紹頁](https://taiwan.md/terminology/extension/)和[隱私權政策](https://taiwan.md/terminology/extension/privacy/)均回 HTTP 200，並完成下方各家對應瀏覽器的試裝。帳號、商店條款、費用、發行範圍及送審由帳號持有人確認。

## 檔案與貼文欄位

| 商店                   | 上傳 ZIP                                                                                          | 商店圖像                                                                                                    | 截圖                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Chrome Web Store       | [chromium.zip](../packages/chromium.zip)                                                          | [128×128 圖示](icon-chrome-128.png)、[440×280 小圖](promo-440x280.png)、[1400×560 橫幅](promo-1400x560.png) | [標示](shots/chromium-mark.png)、[詞條提示](shots/chromium-context.png)                                                       |
| Microsoft Edge Add-ons | [edge.zip](../packages/edge.zip)                                                                  | [300×300 圖示](logo-edge-300.png)、[440×280 小圖](promo-440x280.png)、[1400×560 大圖](promo-1400x560.png)   | [共用標示圖](shots/chromium-mark.png)、[共用提示圖](shots/chromium-context.png)。此組為 Chromium 實拍，待 Edge 補實測與截圖。 |
| Firefox AMO            | [firefox.zip](../packages/firefox.zip)，另附 [firefox-source.zip](../packages/firefox-source.zip) | ZIP 內建 128×128 圖示                                                                                       | [標示](shots/firefox-mark.png)、[詞條提示](shots/firefox-context.png)                                                         |

截圖為 1280×800 實拍，示範文章是為此擴充功能撰寫的測試頁。Firefox 商店共用一組截圖，可為每張補中英說明。英文說明配合實際畫面，初版操作介面使用繁中。Chrome 與 Edge 可依語系上傳同一組畫面。商店欄位對照如下。[Chrome 圖像規格](https://developer.chrome.com/docs/webstore/images/) [Edge 商店欄位與圖像規格](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension) [Firefox 商店文案與截圖](https://extensionworkshop.com/documentation/develop/create-an-appealing-listing/)

- [雙語文案](listing.json)中，`zh_TW` 是主文案，`en` 是英文。複製各欄的文字內容。`name` 與 `summary` 已編進 ZIP；`description` 貼到商店的詳細說明欄。名稱、短描述、詳述的繁中長度為 16、42、358 字，英文為 21、112、1,130 字，皆含標點、空格與換行。Chrome manifest 名稱最多 75 字、短描述最多 132 字。Edge 詳述為 250–10,000 字。AMO 短描述最多 250 字。Chrome 公開文件說明了詳細描述欄，但未列本文所用欄位的數字上限，貼入時再核對表單計數。[Chrome manifest 欄位](https://developer.chrome.com/docs/extensions/reference/manifest) [Chrome 商店文案欄位](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)
- **網站／官方網址**　`https://taiwan.md/terminology/extension/`
- **支援網址**　`https://taiwan.md/contribute/#form`
- **隱私權政策網址**　`https://taiwan.md/terminology/extension/privacy/`
- **截圖說明，標示**　「保留原句，標示值得對照的詞。」／ `See highlighted terms in the original sentence.`
- **截圖說明，詞條提示**　「查看台灣說法、語境與詞條連結。」／ `See Taiwan usage, context, and a dictionary link.`
- **搜尋詞**　`台灣用語`、`台灣華語`、`繁體中文`、`用語對照`／ `Taiwan Mandarin`、`Traditional Chinese`、`Chinese terminology`、`reading aid`。Edge 每語系逐個填入。Chrome 用名稱與自然文案，AMO 用描述並按欄位提供情況選用標籤。
- **單一用途**　`Show Taiwan Mandarin equivalents and usage notes in the current web page, with optional local replacement and restoration.`
- **網站存取原因**　`The extension automatically highlights selected terms on HTTP and HTTPS pages, including frames embedded in them, and can replace eligible terms in the current view. Matching uses the bundled dictionary on the device. No page content is retained or transmitted.`
- **storage 原因**　`storage.local only saves hostnames the user explicitly pauses so the extension can leave those sites in their original wording. The preference stays in that browser profile.`
- **遠端程式與資料申報**　Remote code 選 No。依擴充功能 1.0.2 的行為，資料蒐集類型全部不勾，資料使用聲明依實際行為確認。Firefox 同樣在 manifest 宣告 `required: ["none"]`。[Firefox 內建資料同意](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/)
- **審核備註**　`No account is required. Open a regular HTTP(S) page with a plain paragraph containing 服務器 and 軟件. The original text is highlighted after refresh. Hover for the usage note. Open the toolbar popup to select Replace or Original and to see the list of terms found on the page. The site pause checkbox persists only the hostname in local extension storage. The interface is in Traditional Chinese.`

## Chrome Web Store

1. 前往 [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)，用負責管理的 Google 帳號登入。首次註冊接受開發者條款、確認聯絡信箱並處理一次性註冊費。依儀表板補發布者及商家身分資料。[Chrome 開發者帳號](https://developer.chrome.com/docs/webstore/register)
2. 選 **New item**，上傳 `chromium.zip`。名稱與短描述讀自 ZIP，確認預設語系為繁中，並有英文語系。
3. 在 **Store listing** 貼入兩個語系的詳述，分類選 **Education**，上傳圖示、兩張截圖及小圖。橫幅可一併上傳。填官方網站與支援網址，有需要時由持有人驗證網站。成熟內容選否，影片留空。[Chrome 分類](https://developer.chrome.com/docs/webstore/best-practices)
4. 在 **Privacy** 填單一用途、網站存取和 storage 的各自說明，確認遠端程式、資料類型與隱私網址。若出現審查或測試說明欄，貼審核備註。
5. 在 **Distribution** 確認免費、公開、地區範圍由持有人選定。**Submit for review** 前核對欄位；若畫面提供核准後手動發布，可選手動發布以便再確認。[Chrome 送審](https://developer.chrome.com/docs/webstore/publish)

## Microsoft Edge Add-ons

1. 用其 Microsoft 帳號登入 [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview)，在 Microsoft Edge 計畫建立開發者資料並由本人確認條款及聯絡資料。Microsoft 文件列此計畫無註冊費。[Edge 開發者註冊](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/create-dev-account)
2. 選 **Create new extension**，上傳 `edge.zip`。在 **Availability** 確認 **Public** 與市場範圍。
3. 在 **Properties** 選 **Productivity**，填網站及支援聯絡資料。若帳號畫面要求聯絡信箱，由持有人填已確認的公開支援信箱。
4. 在 **Privacy** 填單一用途、權限用途、遠端程式、資料使用及隱私網址。**Store listings** 依繁中、英文貼詳述，上傳 300×300 圖示和兩張截圖，附小圖和大圖。搜尋詞逐條貼入，影片留空。
5. 儲存草稿，到 **Certification testing notes** 貼審核備註，核對 **Submit** 對應的公開設定後再送出。[Edge 送審](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension)

## Firefox AMO

1. 登入 [AMO Developer Hub](https://addons.mozilla.org/developers/) 的 Mozilla 帳號，確認電子郵件與開發者協議。選 **Submit a New Add-on**，發行方式選 **On this site**。
2. 上傳 `firefox.zip`，讓 AMO 驗證。只選桌面 Firefox。識別碼為 `terminology@taiwan.md`，最低桌面 Firefox 140。這個清單沒有 Android 發行項目。
3. 原始碼詢問選 Yes，上傳 `firefox-source.zip`。解壓後的 `README.txt` 有還原包的建置步驟。主語系選 **繁體中文（台灣）**。名稱與摘要確認來源，若表單可編輯就貼入雙語文案對應欄。類別選 **Language Support**。英文翻譯若首送表單未提供，可在管理頁 **Edit Listing** 補齊。
4. 填介紹、支援網址、政策本文或連結。若欄名是 **Privacy Policy** 且是多行文字欄，貼官網隱私頁正文及政策網址。支援信箱若需要，由持有人核定。授權選 MIT（程式）。另外在授權或審核備註補 `Bundled terminology data: CC BY-SA 4.0.`。截圖以 Firefox 實拍上傳，可填雙語圖說。
5. 貼審核備註後核對桌面平台、文案、資料聲明及授權，再按 **Submit Version**。若介面把部分素材放在管理頁，回到 **Edit Listing** 核對。待 AMO 簽署後，再用正式安裝版驗一次。[Firefox 送審](https://extensionworkshop.com/documentation/publish/submitting-an-add-on/)
