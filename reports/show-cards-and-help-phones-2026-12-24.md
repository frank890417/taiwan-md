# 中文字卡名單與求助電話（app 1.1，2026-12-24）

規格：`docs/design/ios-app-redesign-2026-12-24.md` 第八節、第十節之 3（目前在 `dept/chief-1224-43` 分支）。

## 交了什麼

| 檔案 | 內容 |
| --- | --- |
| `src/data/show-cards.json` | 117 張：食物 58、地點 59 |
| `scripts/tools/show-cards-check.py` | 欄位、文章存在、key 重複、簡體字、只放名稱；zh 超過 8 字提醒 |
| `scripts/tools/lib/simplified-only-chars.txt` | 簡體專用字表（由 OpenCC 1.4.2 STCharacters 產生，台灣慣用字沿用 `tw-variant-chars.mjs` 放行） |
| `tests/test_show_cards.py`、`tests/test_help_phones.py` | 16 個測試，CI 的 `pytest tests` 會自動收到 |

每筆欄位：`key`、`kind`、`zh`、`en`、`ja`、`pinyin`，台灣慣用拼法不同時多一欄 `romanTw`。

## 名單怎麼選

標準是一句話：把這幾個字拿給店家或司機看，對方看得懂，而且知道要什麼。

- 食物收點得到或買得到的品項與店名。文章標題帶副題或地名時，`zh` 改成菜單上的寫法，例如〈台灣滷肉飯〉寫「滷肉飯」、〈基隆乾麵早餐〉寫「乾麵」。
- 地點收司機能開到的目的地。文章名不是現在的叫法時改用現名：〈熱蘭遮城〉寫「安平古堡」、〈臺北公會堂〉寫「台北中山堂」、〈臺灣總督府〉寫「總統府」、〈綠島監獄〉寫「白色恐怖綠島紀念園區」。
- 選名單時看的是標題與摘要，少數查了內文。沒有逐篇讀完，也沒有逐一確認地點目前是否開放。

## 拿掉哪些

| 類別 | 例子 | 理由 |
| --- | --- | --- |
| 總論文章 | 台灣早餐文化、台灣小吃、台灣火鍋、台灣冰品文化、台灣手搖飲文化、夜市文化 | 店家不知道要給什麼 |
| 食材、產業、歷史 | 台灣番茄、萬丹紅豆、香蕉王國、名間埔中茶、醬油、飛魚、紅麴、營養午餐、會客菜 | 不是點餐或指路的名稱 |
| 本批先不放的食物 | 水潤餅、麥當樂、鳳梨罐頭、蘋果麵包、糖蔥、叭噗冰、蛋撻、紹興酒、彈珠汽水、丹丹漢堡、鬍鬚張、蘋果西打、黑松、東泉辣椒醬 | 販售點少、店已不在，或讀者多半在超商自己拿 |
| 縣市 | 22 縣市各篇 | 範圍太大，司機還是不知道去哪 |
| 路線與設施 | 各捷運線、縱貫鐵路、收費站、高速公路 | 不是目的地 |
| 已消失 | 圓山動物園、天馬茶房、臺北鐵道飯店、消失的遊樂園、八仙海岸 | 帶去會白跑 |
| 軍事、醫療、居住地 | 烏坵、漯底山、樂生療養院、和平醫院 | 不適合叫外國讀者前往，或屬醫療 |
| 區域太籠統 | 士林、大龍峒、烏日、豐原、竹山、西螺、林口、北大特區、中山北路條通、高雄港 | 司機會反問「哪裡」 |

沒列在表上的其他食物與地理文章多半屬前兩類。歷史、文化、生活等分類只挑了明顯是地點的，可能有漏。

## 請台灣人看一眼

| zh | 拿不準什麼 |
| --- | --- |
| 萬華艋舺 | 司機習慣聽「萬華」，要不要只寫萬華 |
| 公館商圈 | 台灣有多個公館 |
| 玉山 | 司機不知道要載到哪個登山口或遊客中心 |
| 阿里山、阿里山林業鐵路 | 前者是整片山區，後者要說哪一站 |
| 龜山島 | 不能直接開到，要到烏石港搭船並事先申請 |
| 白色恐怖綠島紀念園區 | 太長（10 字）。當地人可能講「綠島人權園區」 |
| 嘉義涼麵 | 在嘉義店裡只會說「涼麵」，白醋與否要另外講 |
| 麵線糊、飯湯、乾麵、米干 | 出了產地，店家不一定有或叫法不同 |
| 一串心、大麵羹、麻芛湯、吉古拉 | 地方限定。麻芛的拼音（máwěi）也請確認 |
| 紅烏龍茶、三峽碧螺春、金門高粱酒 | 是品類名，店家看得懂但會問品牌或大小 |
| 奇拿富 | 各部落叫法不同 |
| 鐵蛋 | 要不要保留「阿婆鐵蛋」（那是特定店家的名字） |

拼音是手寫的，沒有用工具比對。`ja` 全部是代理擬稿，待日文母語者看過。其中蚵仔煎、刈包這類菜名的台語讀法放在 `romanTw`。

## 求助電話（來源只有 `basics.json`）

查閱日 2026-12-24。七條都和 `basics.json` 一致，`basics.json` 沒有改。

| id（`basics.` 之後） | 中文／English（`claim` 原文） | 原核對日 | 週期（到期日） | 本次查閱的官方頁 |
| --- | --- | --- | --- | --- |
| emergency.110 | 110 是報案與交通事故專線。／Dial 110 to report a crime or a traffic accident. | 2026-12-06 | annual（2028-01-10） | [觀光署](https://www.taiwan.net.tw/m1.aspx?sNo=0001064) |
| emergency.119 | 119 是火警與緊急救護專線。／Dial 119 for fire and emergency ambulance. | 2026-12-06 | annual（2028-01-10） | [觀光署](https://www.taiwan.net.tw/m1.aspx?sNo=0001064)、[消防署](https://www.nfa.gov.tw/cht/index.php?code=list&flag=detail&ids=66&article_id=795) |
| emergency.112 | 112 是緊急救難專線。／112 is the emergency rescue number. | 2026-12-06 | annual（2028-01-10） | 同上兩頁 |
| emergency.165 | 165 是反詐騙專線，接到陌生來電或可疑訊息時可撥打查證。／Dial 165, the anti-fraud hotline, to check a suspicious call or message. | 2026-12-06 | annual（2028-01-10） | [警政署](https://www.npa.gov.tw/ch/app/data/view?module=wg036&id=19146&serno=97fe77b6-c153-443d-94bc-196a8d4447b2) |
| hotline.1990 | 內政部移民署設有 1990 外來人士在臺生活諮詢服務熱線，服務語言共 7 種，中、英、日文 24 小時全年無休。／The Immigration Agency runs the 1990 hotline for foreign residents, in 7 languages; Chinese, English and Japanese are available 24 hours a day, every day. | 2026-12-06 | semiannual（2027-06-24） | [移民署](https://www.immigration.gov.tw/5382/5385/5388/7181/100924/%E5%A4%96%E4%BE%86%E4%BA%BA%E5%A3%AB%E5%9C%A8%E8%87%BA%E7%94%9F%E6%B4%BB%E8%AB%AE%E8%A9%A2%E6%9C%8D%E5%8B%99%E7%86%B1%E7%B7%9A/) |
| hotline.tourism | 觀光署 24 小時免付費旅遊諮詢熱線是 0800-011-765。／The Tourism Administration runs a 24-hour toll-free travel information hotline: 0800-011-765. | 2026-12-06 | annual（2028-01-10） | [觀光署英文站](https://eng.taiwan.net.tw/m1.aspx?sNo=0002064) |
| phone.volte | 台灣 2024 年 6 月 30 日關閉 3G；手機若不支援 VoLTE（4G 語音），可能撥不通 110、112、119 等緊急電話。／Taiwan shut down its 3G network on June 30, 2024. A phone or SIM that does not support VoLTE (4G voice) may be unable to call 110, 112 or 119. | 2026-12-06 | semiannual（2027-06-24） | [觀光署英文站](https://eng.taiwan.net.tw/m1.aspx?sNo=0002064) |

到期日照 `travel-fact-check.py` 的天數算（annual 400 天、semiannual 200 天）。

### 號碼之外的發現（沒有改資料，請決定要不要補）

- [消防署頁面](https://www.nfa.gov.tw/cht/index.php?code=list&flag=detail&ids=66&article_id=795)寫 112 接通後是語音選單：按 0 轉 110，按 9 轉 119，有中英文語音，收訊好時應優先直撥 110 或 119。外國讀者不知道要按鍵，建議下次更新旅遊手冊時寫進 112 那條。
- 觀光署英文站把 112 標成「Emergency Call (For Bad Cell Phone Reception)」。
- 國家通訊傳播委員會的 112 頁面回 403，沒有讀到。
- 165 專線網站（165.npa.gov.tw）只讀到載入畫面，165 以警政署問答頁為準。

### 日文草稿（待人看過，不進正式資料）

| 號碼 | 草稿 |
| --- | --- |
| 110 | 110 は犯罪や交通事故の通報番号です。 |
| 119 | 119 は火事と救急の番号です。 |
| 112 | 112 は緊急救助の番号です。 |
| 165 | 165 は詐欺防止ホットラインです。不審な電話やメッセージはここで確認できます。 |
| 1990 | 内政部移民署の 1990 は、台湾で暮らす外国人向けの相談ホットラインです。7 言語に対応し、中国語・英語・日本語は 24 時間年中無休です。 |
| 0800-011-765 | 観光署の旅行相談ホットライン（通話無料・24 時間）は 0800-011-765 です。 |
| VoLTE | 台湾では 2024 年 6 月 30 日に 3G が終了しました。VoLTE（4G 音声通話）に対応していない端末や SIM では、110・112・119 などの緊急番号にかけられないことがあります。 |

## 沒做的

- app 程式沒有碰。規格要求「100 個名稱由台灣人看過一輪」，還沒做。
- 沒撥打任何電話，核對到官方網頁為止。
