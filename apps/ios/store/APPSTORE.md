# Taiwan.md iOS App：App Store 上架資料（v1.0 草稿）

> 送審前停點的確認包。哲宇說「送」才送。規劃：[reports/ios-app-implementation-plan-2026-11-02.md](../../../reports/ios-app-implementation-plan-2026-11-02.md) §十一。

## 一、App 資訊

| 欄位               | 值                                              |
| ------------------ | ----------------------------------------------- |
| 名稱               | Taiwan.md                                       |
| Bundle ID          | md.taiwan.app（Widget：md.taiwan.app.widget）   |
| SKU                | taiwanmd-ios                                    |
| 主要語言           | 繁體中文                                        |
| 主類別／副類別     | 參考（Reference）／教育（Education）            |
| 版本               | 1.0.1（1.0 於 2026-11-10 上架）                 |
| 價格               | 免費，無 App 內購買                             |
| 銷售地區           | 全部國家或地區，**排除中國大陸**                |
| 版權               | 2026 Taiwan.md contributors                     |
| 支援網址           | https://github.com/frank890417/taiwan-md/issues |
| 行銷網址           | https://taiwan.md/                              |
| 隱私權政策網址     | https://taiwan.md/privacy/                      |
| 聯絡信箱（審查用） | taiwanmd@monoame.com                            |

## 二、商店文案

### 繁體中文

**副標題**（30 字內）：台灣開源知識庫，離線也能讀

**宣傳文字**（170 字內）：一千多篇有出處的台灣長文，13 種語言，沒有網路也能讀、也能搜。內容每天跟網站同步。

**描述**：

Taiwan.md 是一個開源的台灣知識庫。一千多篇策展長文，從二二八、珍珠奶茶到台積電，從原住民族到金曲獎，用台灣人自己的話寫，每一篇都附出處，再翻譯成 13 種語言。

這個 App 把全部內容裝進手機。

・離線閱讀：中文、英文、日文內建在 App 裡，第一次打開就能讀；其他 10 種語言在設定裡下載
・離線搜尋：標題、摘要、全文都搜得到，查一個字也可以
・時間軸：從三萬年前的南島原鄉到今天，八個時代，每個事件連到對應的文章
・今日一篇：每天一篇長文，也能放在主畫面小工具
・收藏與閱讀進度：讀到一半的文章，下次從同一個地方接著讀
・13 種語言：同一篇文章可以直接切換語言，阿拉伯文由右到左排版
・閱讀設定：字級、深色模式；腳註點一下就看得到出處

內容以 CC BY-SA 4.0 授權，由 Taiwan.md 貢獻者共同撰寫。每篇都能在 GitHub 上看到原始檔與修改紀錄，發現錯誤可以直接回報。App 的程式碼以 MIT 授權公開。

不需要帳號，沒有廣告，不追蹤，不收集任何資料。

**關鍵字**（100 字元內）：台灣,知識庫,台灣史,歷史,文化,離線閱讀,原住民,美食,人物,教育,旅遊,Taiwan

**此版本新增內容**：1.0 第一版。1.0.1 起各語系文字寫在 `metadata.json` 的 `whatsNew`，用 `asc.py whats-new` 寫進 App Store Connect。

### English

**Subtitle**: Open knowledge of Taiwan, offline

**Promotional text**: 1,000+ sourced long-form articles about Taiwan in 13 languages. Read and search everything without a connection; content syncs with the website daily.

**Description**:

Taiwan.md is an open-source knowledge base about Taiwan. More than a thousand curated long-form articles, from the 228 Incident and bubble tea to TSMC, from Indigenous peoples to the Golden Melody Awards, written in Taiwanese people's own words, each with sources, and translated into 13 languages.

This app keeps all of it on your phone.

• Read offline: Chinese, English and Japanese are built in and work on first launch; download the other 10 languages in Settings
• Search offline: titles, summaries and full text, even single-character queries
• Timeline: eight eras from Austronesian origins 30,000 years ago to today, each event linked to its article
• Today's read: one long-form article a day, also as a Home Screen widget
• Bookmarks and reading progress: pick up where you left off
• 13 languages: switch any article to another language; Arabic reads right to left
• Reading options: text size, dark mode, and tap a footnote to see its source

Content is by Taiwan.md contributors under CC BY-SA 4.0. Every article's source file and edit history is public on GitHub, and anyone can report a correction. The app's code is MIT-licensed.

No account, no ads, no tracking, no data collected.

**Keywords**: Taiwan,history,culture,offline,reader,knowledge,Indigenous,food,travel,Taipei,Formosa,education

**What's New**: First release.

### 日本語

**サブタイトル**：オフラインで読める台湾の知識

**プロモーションテキスト**：出典付きの台湾の長文記事が千本以上、13 言語。ネットがなくても読めて検索できます。コンテンツは毎日サイトと同期します。

**説明**：

Taiwan.md は台湾についてのオープンソースの知識ベースです。二二八事件やタピオカミルクティー、TSMC から先住民族、金曲獎まで、千本以上の長文記事を台湾の人びと自身の言葉で書き、すべてに出典を付け、13 言語に翻訳しています。

このアプリはそのすべてを端末に保存します。

・オフライン閲覧：中国語・英語・日本語を内蔵し、初回からすぐ読めます。ほかの 10 言語は設定からダウンロード
・オフライン検索：タイトル、概要、本文まで検索できます
・年表：3 万年前のオーストロネシアの源郷から現在まで 8 つの時代。出来事ごとに記事へ
・今日の一篇：毎日一本の長文。ホーム画面のウィジェットにも
・ブックマークと読書位置：読みかけの記事は次回同じ場所から
・13 言語：記事ごとに言語を切り替えられます。アラビア語は右から左に表示
・読書設定：文字サイズ、ダークモード。脚注をタップすると出典を表示

コンテンツは Taiwan.md 貢献者による CC BY-SA 4.0。すべての記事の原文と編集履歴は GitHub で公開され、誤りはだれでも報告できます。アプリのコードは MIT ライセンスです。

アカウント不要、広告なし、トラッキングなし、データ収集なし。

**キーワード**：台湾,歴史,文化,オフライン,知識,先住民,グルメ,旅行,台北,教育,Taiwan

**新機能**：初回リリース。

## 三、App 隱私（App Privacy）

- 是否收集資料：**否，我們不會從這個 App 收集資料**（Data Not Collected）
- 依據：App 內沒有分析、廣告或當機回報 SDK；沒有帳號；收藏、進度、設定只存本機；網路請求只抓 GitHub Release 的內容包與 taiwan.md 的圖片，不帶識別碼。
- Privacy Manifest：`App/Resources/PrivacyInfo.xcprivacy`（NSPrivacyTracking=false；UserDefaults CA92.1、File timestamp C617.1、Disk space E174.1）

## 四、年齡分級問卷（預期結果 13+）

| 題項                                           | 答案       | 理由                                         |
| ---------------------------------------------- | ---------- | -------------------------------------------- |
| 寫實暴力                                       | 偶爾／輕微 | 二二八、白色恐怖、戰爭、霧社事件等以文字敘述 |
| 成人或暗示性主題（含戰爭、政治動盪、真實犯罪） | 偶爾／輕微 | 同上                                         |
| 槍枝或其他武器                                 | 偶爾／輕微 | 戰爭與國防相關文章                           |
| 恐怖、性、粗話、賭博、醫療                     | 無         | –                                            |
| 不受限制的網頁存取                             | 否         | 外部連結一律交給 Safari                      |
| 使用者產生內容、私訊、社群                     | 否         | –                                            |
| 抽獎、競賽                                     | 否         | –                                            |

## 五、其他設定

| 項目       | 答案                                                               |
| ---------- | ------------------------------------------------------------------ |
| 出口合規   | 只用系統 HTTPS，Info.plist 已設 ITSAppUsesNonExemptEncryption = NO |
| 歐盟 DSA   | 非 trader（免費、無營利、非職業活動）※ 需哲宇本人確認              |
| 內容權利   | 含第三方內容：是（CC BY-SA 內容與各自授權的圖片），已取得使用權    |
| 廣告識別碼 | 否                                                                 |

## 六、審查備註（App Review Information → Notes，英文）

```text
Taiwan.md is an open-source, non-commercial knowledge base about Taiwan (https://taiwan.md, source: https://github.com/frank890417/taiwan-md). This app is a native reader for its 1,150+ curated, sourced articles in 13 languages.

- All content works offline. Chinese, English and Japanese are bundled in the app; feel free to test in Airplane Mode. Other languages can be downloaded in Settings > Offline packs.
- Native features: offline full-text search, a timeline of Taiwan's history, bookmarks and reading progress, a Today's Read widget, per-article language switching, and Universal Links for taiwan.md.
- Content updates: the app downloads updated content packs from the project's public GitHub Release "app-packs". Each pack is a SQLite database containing article text and HTML only; no executable code is downloaded.
- No accounts, no user-generated content, no ads, no analytics, no tracking. External links open in Safari.
- Some history articles describe violence (for example the 228 Incident and the martial law era) in text; our age rating answers reflect this.
```

不需要示範帳號。

## 七、截圖（6.9 吋 iPhone，1320 × 2868）

1. 今日：今日一篇、精選、分類
2. 文章：首圖、標題、正文（深色或淺色擇一）
3. 搜尋：全文搜尋結果與片段
4. 時間軸：八個時代
5. 多語：同一篇切成日文或英文

檔案在 `apps/ios/store/screenshots/`，由 `tools/screenshots.sh` 產生。
