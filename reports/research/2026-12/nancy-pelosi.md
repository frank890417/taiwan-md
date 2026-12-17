---
title: '裴洛西 事實查核'
type: 'research'
status: 'audit'
---

# knowledge/People/裴洛西.md 事實查核（2026-12-18）

> 對文章最後 commit `730b698a82` 執行 FACTCHECK-PIPELINE Phase 3–6（v2.16 判定規則）。只查核，未改文章。
> 判定依 pipeline Phase 3／6：句子掛的腳註不支持該 claim 記 ❌（換源）。沒掛腳註、但開過的外部原文支持的記 ✅。一列可能含同一句的數個原子。

## Audit Summary

- 查核列數：81（每列至少一個原子）
- ✅ 59、⚠️ 6、❌ 10、👻 0、🔴 3、💬 3
- ❌ 分兩類：內容或歸屬錯 6（E1–E6）；事實另有外部原文支持、但掛的腳註沒有 4（E7–E10，修法＝換源）
- 依 pipeline（❌＋👻）／（總數－💬）＝ 10/78 ＝ 12.8%，**超過 10% 退回門檻**。只算內容或歸屬錯為 6/78 ＝ 7.7%，低於門檻。是否退回重寫由呼叫端決定；10 處都可局部修。

## 篇內一致性（Phase 5）

- 不一致：L56「兩次政黨輪替」對 L143 時序與 [^5]（E1）。
- 不一致：L110 標題與 L147 直述飛彈越台，L114 與 rationale 則寫成美日推估。
- 通過：1997→2022＝25 年；1999→2022 實差 22.8 年，外交部作「時隔22年」；1979→2022＝43 年；1987→1991 解嚴四年；8/2 22:43 抵達到 8/3 傍晚約 19 小時。

## 必修（❌）

### E1 政黨輪替次數（L56）

- 原句：「中間隔著台灣兩次政黨輪替、中國軍力大幅成長……」
- 來源：[^5] https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=117&pid=220461 「2000年政黨輪替、2016年3度政黨輪替」。1999-10 到 2022-08 之間是 2000、2008、2016 三次。與 L143（1999 時「正要第一次政黨輪替」）對照亦然。
- 改法：「兩次」改「三次」。

### E2 抵台聲明沒有「一中政策」（L64）

- 原句：「裴洛西在抵台聲明中回應的方式……她說這趟訪問不違背美國長期的一中政策」
- 抵台聲明 https://pelosi.house.gov/news/press-releases/pelosi-congressional-delegation-statement-on-visit-to-taiwan 原文：「it in no way contradicts longstanding United States policy」。全文沒有 one China。
- 「一中」措辭出自同日投書 https://speakeremeritapelosi.house.gov/newsroom/8222-3 ：「in no way contradicts the long-standing one-China policy」。
- 改法：「抵台聲明」段改「不違背美國長期政策」；或保留「一中政策」，改寫為「她在同日的《華盛頓郵報》投書中說」並補該腳註。

### E3 蔡英文的話不在致詞裡（L78）

- 原句：「蔡英文在致詞中說，台灣致力維持台海現狀，國會議員團訪台是朋友間的正常往來，中國的軍事演習是不必要的反應，台灣對建設性對話持開放態度。[^4]」
- [^4] https://www.president.gov.tw/News/26854 的致詞內容是三點（不退縮、強化自衛、可信賴夥伴），grep「不必要」「往來」「對話」無此段。
- 話本身存在：中央社英文 https://www.globalsecurity.org/wmd/library/news/taiwan/2022/taiwan-220803-cna15.htm 「"Military drills are unnecessary responses. Taiwan has always been open to constructive dialogue," she said」；中文 zh.wikipedia 訪台條目引述中央社：「中國大陸軍事演習是不必要的反應」。
- 改法：「蔡英文在致詞中說」改「蔡英文當天表示」，腳註換成中央社。不可再掛 [^4]。

### E4 CSIS 沒有引國防部官員說飛彈越台（L114）

- 原句：「CSIS 引用美國國防部官員說法，稱中國發射短程彈道飛彈越過台灣。[^14]」
- [^14] https://www.csis.org/analysis/speaker-pelosis-taiwan-visit-implications-indo-pacific 原文：「The Biden administration argued that the People's Liberation Army's (PLA) military exercises, including sending short-range ballistic missiles over Taiwan, was a "manufactured" crisis」。其後的國防部次長 Kahl 引句是「Nothing about the visit changed one iota of the U.S. government's policy toward Taiwan.」，與越台無關。
- 改法：「CSIS 的分析轉述拜登政府立場時，也提到解放軍向台灣上空發射短程彈道飛彈。」

### E5 「史上紀錄」已被打破（L43，L38 連帶）

- 原句：「70.8 萬人 | SPAR19 抵台時同時追蹤人數 | Flightradar24 史上紀錄」
- [^2] 當時寫「the most tracked live flight in Flightradar24 history」（2022-08-02）。2022-09 英女王靈柩航班：「set an all-time flight tracking record on Flightradar24」 https://web.archive.org/web/2023id_/https://www.flightradar24.com/blog/flight-tracking-news/special-event/final-flight-of-queen-elizabeth-ii-sets-all-time-flight-tracking-record/
- 限定：女王那篇沒給同時在線峰值，不能寫「70.8 萬這個數字已被超過」；被打破的是「最多人追蹤的航班」紀錄。
- 改法：tw-stat 改「當時 Flightradar24 紀錄」；L38「創下」前加「當時」。

### E6 葛來儀沒有談中線（L124）

- 原句：「她指出，中國的回應雖然在預期範圍內，但飛彈飛越台灣與無人機飛越外島是新的做法，海峽中線的默契被打破了。[^16]」
- [^16] https://libmod.de/en/the-us-must-better-explain-its-china-policyr-zurnedden/ 原文：「it is new that missiles were fired over Taiwan and drones flew over the island.」全頁 grep median 0 次。
- 改法：刪「，海峽中線的默契被打破了」；「外島」改「島嶼上空」。中線一事由 L116／[^9] 承擔（對照表左欄來源列的是混合來源，可保留）。

### E7 情報委員會掛錯源（L72）

- 原句：「此行團員來自外交、退伍軍人、歲計、情報等委員會」「情報委員會成員克利胥納莫提……[^1]」
- [^1] https://www.mofa.gov.tw/News_Content.aspx?n=95&s=98233 原文：「聯邦眾議院政府監督及改革委員會經濟及消費者政策小組主席克利胥納莫提」；[^5] 只寫「相關委員會」。
- 事實有支持：https://www.twreporter.org/a/pelosi-speech-in-taiwan 「情報委員會成員、同時也在防疫等許多事務上有所著力的議員克里斯納莫托西」。
- 改法：在該句補上報導者致詞全文腳註。

### E8 離台聲明掛錯源（L80）

- 原句：「她在離台聲明中說，國會代表團的訪問應被視為一個強而有力的宣示：美國與台灣站在一起。……堅若磐石。[^8]」
- [^8] https://www.taiwannews.com.tw/news/4615100 是美聯社稿，「ironclad」有、「stands with」0 次。
- 支持原文 https://pelosi.house.gov/news/press-releases/pelosi-statement-on-congressional-delegation-visit-to-taiwan ：「Our Congressional delegation's visit should be seen as a strong statement that America stands with Taiwan.」
- 改法：[^8] 換成這頁。

### E9 推文掛錯源（L94）

- 原句：「裴洛西事後在社群媒體發文，說代表團與前政治犯一起參訪……帶著敬意離開。[^10]」
- [^10] https://www.taipeitimes.com/News/taiwan/archives/2022/08/04/2003782951 是會前到場報導，沒有推文。
- 支持原文與改法見下 S1。

### E10 制裁掛錯源（L118）

- 原句：「同日中國宣布制裁裴洛西及其直系親屬。[^12]」
- [^12] http://ss.china-embassy.gov.cn/eng/spokersperson/202208/t20220805_10735706.htm 只列八項反制措施。
- 支持原文 https://us.china-embassy.gov.cn/chn/zt_1/twwt/stzxbt/202208/t20220805_10735491.htm ：「对佩洛西及其直系亲属采取制裁措施」。
- 改法：該句另掛此腳註。

## 🔴（沒找到支持，不是證偽）

### R1 追蹤人數（L141）

- 原句：「她的專機離開松山機場時，追蹤人數遠不如來時，因為懸念已經結束。」
- 搜過："SPAR19 departs Taipei ... how many people tracking departure"；grep [^2]、zh.wikipedia 訪台條目，無離台追蹤數字。
- 改法：刪整句。

### R2 漁船與防空警報（L116）

- 原句：「對台灣人來說，變化是日常的：航班改道、漁船避開演習區、防空警報的討論重新回到晚間新聞。」
- 搜過：漁／fishing／fisher／防空／air raid，對全部腳註頁（含存檔版）grep。[^3] 支持航班改道；其餘無支持此句的內容。
- 改法：留「航班改道」，刪後兩項，或補當時報導。

### R3 「首度」（L114）

- 原句：「這是 1996 年台海危機以來，中國首度在台灣周邊發射彈道飛彈」
- 搜過：「1996年以來／首度」grep zh.wikipedia、TVBS 1868026；since 1995/1996／first time 對全部腳註頁。
- 改法：改成「上一次中國向台灣周邊試射飛彈是 1995 到 1996 年的台海危機」並補源，或刪「首度」。

## ⚠️ 重點

- S1（L94）：推文不在 [^10]。原文見 Commons 檔案頁說明（引 https://twitter.com/SpeakerPelosi/status/1554776977579679744 ）：「a tribute to heroes who suffered & fought for Taiwan's Democracy. Then we heard from civil society leaders on human rights. We came to listen & learn; we left inspired by their courage.」改「帶著敬意離開」為「深受他們的勇氣鼓舞」，腳註改指 https://commons.wikimedia.org/wiki/File:Nancy_Pelosi_at_National_Human_Rights_Museum_01.png 或 RFA https://www.rfa.org/english/news/china/peloi-rights-08032022184842.html 。
- L80 見 E8。原文：https://pelosi.house.gov/news/press-releases/pelosi-statement-on-congressional-delegation-visit-to-taiwan 「a strong statement that America stands with Taiwan」。
- L118 見 E10。原文：https://us.china-embassy.gov.cn/chn/zt_1/twwt/stzxbt/202208/t20220805_10735491.htm 「对佩洛西及其直系亲属采取制裁措施」。

## Atom 表

| #   | 行             | 原子                                                   | 判定 | 依據                                                                                                                                     |
| --- | -------------- | ------------------------------------------------------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | L3             | description 8/2 晚抵松山、70.8 萬人追蹤                | ✅   | FR24                                                                                                                                     |
| 2   | L3             | 停留約 19 小時                                         | ✅   | 公視 593430 https://news.pts.org.tw/article/593430（「結束19小時訪問」離台報導）                                                         |
| 3   | L3/36          | 25 年來首位訪台美國眾院議長                            | ✅   | [^1]                                                                                                                                     |
| 4   | L3/114         | 11 枚彈道飛彈、六個海空域                              | ✅   | [^9]、TVBS 國防部數字                                                                                                                    |
| 5   | L36            | 1940 年生                                              | ✅   | en.wikipedia Nancy Pelosi                                                                                                                |
| 6   | L36            | 眾院首位女性議長                                       | ✅   | [^1]（「首位且迄今唯一的女性眾院議長」）、pelosi.house.gov/biography                                                                     |
| 7   | L36            | 獲頒特種大綬卿雲勳章                                   | ✅   | [^4]                                                                                                                                     |
| 8   | L38            | 吉隆坡起飛、C-40C、呼號 SPAR19                         | ✅   | [^2]、zh.wikipedia 訪台條目                                                                                                              |
| 9   | L38            | 起飛時已是最受追蹤航班；708,000；292 萬                | ✅   | [^2]                                                                                                                                     |
| 10  | L38            | 目的地起飛前未獲官方證實                               | ✅   | zh.wikipedia（目的地「未知」）                                                                                                           |
| 11  | L38            | 議長與五名眾議員                                       | ✅   | [^1]                                                                                                                                     |
| 12  | L40            | 往東南經印尼、菲律賓東側北上、約七小時                 | ✅   | [^3]（站內瀏覽器開頁）、[^2]                                                                                                             |
| 13  | L40            | 直飛約五小時                                           | ✅   | zh.wikipedia（繞路多約 2 小時，換算）                                                                                                    |
| 14  | L43            | 「Flightradar24 史上紀錄」                             | ❌   | 見下 E5                                                                                                                                  |
| 15  | L52            | 1997/4/2、約三小時、會見李登輝                         | ✅   | 公視 593178（停留不到 3 小時）                                                                                                           |
| 16  | L52            | 1979 斷交後首位訪台眾院議長                            | ✅   | zh.wikipedia（裴洛西為第二位任內訪台者）                                                                                                 |
| 17  | L52            | 先赴北京見江澤民、經東京來台                           | ✅   | [^13]（存檔版）、公視 593178                                                                                                             |
| 18  | L52            | 北京不滿但吞下                                         | ✅   | [^13]（存檔版）                                                                                                                          |
| 19  | L54            | 金瑞契共和黨、柯林頓民主黨；裴洛西與拜登同黨           | ✅   | 公視 593178                                                                                                                              |
| 20  | L54            | 「睽違25年」「時隔22年」                               | ✅   | [^1]                                                                                                                                     |
| 21  | L56            | 1999 年 10 月、921 後來訪                              | ✅   | [^4]（zh.wikipedia 作 12 月，見盲區）                                                                                                    |
| 22  | L56            | 「兩次政黨輪替」                                       | ❌   | 見下 E1                                                                                                                                  |
| 23  | L58/60         | 1991、天安門黑白橫幅                                   | ✅   | [^13]（black-and-white banner）                                                                                                          |
| 24  | L60            | 橫幅英文全句                                           | ✅   | [^11]                                                                                                                                    |
| 25  | L62            | 2019《香港人權與民主法》、國務院每年檢視               | ✅   | govinfo PL 116-76                                                                                                                        |
| 26  | L62            | 蔡其昌列舉天安門、香港法案、《台北法》誓言             | ✅   | [^5]                                                                                                                                     |
| 27  | L64            | 「抵台聲明」稱不違背「一中政策」                       | ❌   | 見下 E2                                                                                                                                  |
| 28  | L64            | 《台灣關係法》、三公報、六項保證、反對片面改變現狀     | ✅   | pelosi.house.gov 抵台聲明（"Joint Communiques"）                                                                                         |
| 29  | L64            | 中國事前警告、美方內部有憂慮                           | ✅   | [^13]                                                                                                                                    |
| 30  | L70            | AIT 早餐                                               | ✅   | 公視 593317（文章無腳註，建議補）                                                                                                        |
| 31  | L70            | 游錫堃快篩陽性、蔡其昌接見、四黨團總召                 | ✅   | [^5]、自由 4012622                                                                                                                       |
| 32  | L70            | 議事槌、蝴蝶蘭法藍瓷、珍奶、視訊致意                   | ✅   | [^5]                                                                                                                                     |
| 33  | L72            | 三目的：安全、經濟、治理                               | ✅   | [^5]                                                                                                                                     |
| 34  | L72            | 米克斯、高野、戴碧妮、金安迪職銜                       | ✅   | [^1]                                                                                                                                     |
| 35  | L72            | 克利胥納莫提「情報委員會成員」                         | ❌   | 掛的 [^1][^5] 沒有，見 E7                                                                                                                |
| 36  | L74            | 蔡其昌「捍衛民主自由人權」轉述                         | ✅   | [^5]、自由 4012622                                                                                                                       |
| 37  | L78            | 蔡英文頒授勳章、感謝事由                               | ✅   | [^4]                                                                                                                                     |
| 38  | L78            | 「致詞中說」維持現狀、朋友往來、軍演不必要、建設性對話 | ❌   | 見下 E3                                                                                                                                  |
| 39  | L80            | 43 年、《台灣關係法》為承諾與基石                      | ✅   | [^4][^7]                                                                                                                                 |
| 40  | L80            | 「離台聲明」美台站在一起、兩院兩黨、堅若磐石           | ❌   | 掛的 [^8] 沒有，見 E8                                                                                                                    |
| 41  | L82            | 台北賓館午宴六人名單                                   | ✅   | [^7]                                                                                                                                     |
| 42  | L82            | 「下午」與企業界會面                                   | ⚠️   | [^18] 只說當天見 industry leaders；zh.wikipedia 顯示張忠謀、劉德音出席的是中午午宴。刪「下午」                                           |
| 43  | L82            | 晶片是「最想談的題目」                                 | 💬   |                                                                                                                                          |
| 44  | L86            | 媒體互動會圖說、作者、CC BY 2.0                        | ✅   | Commons API                                                                                                                              |
| 45  | L88/90         | 景美園區、戒嚴時期軍事法庭與看守所                     | ✅   | 公視 593415、RFA                                                                                                                         |
| 46  | L90            | 陳菊導覽、曾在此受審                                   | ✅   | RFA、公視 593415（[^7] 只支持圓桌，建議補源）                                                                                            |
| 47  | L90            | 圓桌論壇                                               | ✅   | [^7]                                                                                                                                     |
| 48  | L92            | 李明哲、林榮基、吾爾開希、2:40pm、林榮基受訪語         | ✅   | [^10]                                                                                                                                    |
| 49  | L94            | 推文內容，掛 [^10]；「帶著敬意離開」                   | ❌   | 掛的 [^10] 沒有，見 E9                                                                                                                   |
| 50  | L98            | 景美參訪圖說、公有領域                                 | ✅   | Commons API                                                                                                                              |
| 51  | L112           | 8/3 傍晚離台赴南韓                                     | ✅   | [^7]（「下午搭乘美國專機離台」）、[^8]（departure for South Korea）、公視 593430                                                         |
| 52  | L112           | 抵台當晚宣布 8/4 起六區軍演                            | ✅   | [^9]                                                                                                                                     |
| 53  | L112           | CSIS 以七區追蹤                                        | ✅   | [^9]                                                                                                                                     |
| 54  | L114           | 東風系列、北部南部東部海域、11 枚                      | ✅   | TVBS 1868026（國防部稿）、[^9]                                                                                                           |
| 55  | L114           | 日本 9 枚、5 枚落入 EEZ                                | ✅   | [^9]                                                                                                                                     |
| 56  | L114           | 「CSIS 引用美國國防部官員說法」越台                    | ❌   | 見下 E4                                                                                                                                  |
| 57  | L114           | 1996 年以來「首度」在台灣周邊射彈道飛彈                | 🔴   | 文章腳註無；grep [^9][^14]、TVBS、zh.wikipedia「1996年以來／首度」無支持句（TVBS 只說威脅遠甚 1996）                                     |
| 58  | L114           | 規模超過 1995                                          | ✅   | [^9]（far exceed 1995–1996 危機；落點比較未另證）                                                                                        |
| 59  | L116           | 軍演至 8/10、第四次台海危機、封鎖能力                  | ✅   | [^9]                                                                                                                                     |
| 60  | L116           | 航班改道                                               | ✅   | [^3]                                                                                                                                     |
| 61  | L116           | 漁船避開、防空警報討論重回晚間新聞                     | 🔴   | 腳註頁無此句；未另找到來源                                                                                                               |
| 62  | L118           | 八項反制措施                                           | ✅   | [^12]                                                                                                                                    |
| 63  | L118           | 同日制裁裴洛西及直系親屬                               | ❌   | 掛的 [^12] 沒有，見 E10                                                                                                                  |
| 64  | L122           | 一週年聲明內容、蔡英文訪美見議長                       | ✅   | [^15]                                                                                                                                    |
| 65  | L122           | 外交部「極具意義、成果豐碩」                           | ✅   | [^7]                                                                                                                                     |
| 66  | L124           | 葛來儀：更不安全、成本高於收益                         | ✅   | [^16]                                                                                                                                    |
| 67  | L124           | 葛來儀：飛彈越台、無人機飛越「外島」                   | ⚠️   | [^16] 原文 "drones flew over the island"，沒有外島                                                                                       |
| 68  | L124           | 葛來儀：「海峽中線的默契被打破」                       | ❌   | 見下 E6                                                                                                                                  |
| 69  | L124           | CSIS 敘事爭奪、雙方自稱合乎比例                        | ✅   | [^14]                                                                                                                                    |
| 70  | L126           | 8/8–9 民調 52.9／24／33.6／78.3                        | ✅   | [^17]（站內瀏覽器開頁，存檔版取文）                                                                                                      |
| 71  | L126           | 聯合報 35／44                                          | ✅   | [^18]                                                                                                                                    |
| 72  | L132           | 「美中軍事與氣候對話中斷」                             | ⚠️   | 2022 年屬實；2023 年 11 月後軍事管道恢復（armscontrol.org），建議加「一度」                                                              |
| 73  | L141           | 續赴南韓、日本                                         | ✅   | 抵台聲明行程、[^15]                                                                                                                      |
| 74  | L141           | 離台時追蹤人數「遠不如來時」                           | 🔴   | 搜過 "SPAR19 departs Taipei how many people tracking"；grep [^2]、zh.wikipedia，無離台追蹤數字                                           |
| 75  | L141           | 2023 蔡麥會、中國再度軍演                              | ✅   | 中央社 202304080003、202304090180；[^15]                                                                                                 |
| 76  | L143           | 1991 時解嚴四年、無總統直選；1999 正要第一次政黨輪替   | ✅   | [^5] 年表、算術                                                                                                                          |
| 77  | L110/147       | 飛彈「越過台灣上空」作定論標題與結語                   | ⚠️   | 內文與 rationale 有限定（美日推估）；國防部說主要路徑在大氣層外。建議標題改「飛彈射向台灣周邊」                                          |
| 78  | 90/124/151/152 | 陳菊、葛來儀、蔡英文職稱                               | ⚠️   | 陳菊監察院長任期至 2026-01-31（zh.wikipedia）；葛來儀現為 GMF 印太計畫 managing director；蔡英文已卸任（L151「台灣總統」）。前加「時任」 |
| 79  | L103           | 1999「裴洛西首次訪台」                                 | ⚠️   | [^4][^1] 只說曾訪台；zh.wikipedia 作「首次」，需補源                                                                                     |
| 80  | L137           | 收益台美共享、成本台灣單獨承擔                         | 💬   | 與 L118（代價落在美中關係）、L114（日本 EEZ）有張力                                                                                      |
| 81  | L145/147       | 經濟奇蹟、選票與轉型正義、兩條線等結語                 | 💬   |                                                                                                                                          |

## 前次 left_items 處置

- [^16] 「ugc／間接來源」：libmod.de 是具名記者（Christina zur Nedden）訪談、2022-08-15 刊出的智庫網站訪談，可保留；但引用內容有 E6 問題。
- [^2][^17] 403：curl 仍 403。站內瀏覽器兩頁皆開得到（[^2] 有「708,000」、[^17] 有「33.6」），不是死連結。
- 圓桌：[^7] 原文有「進行圓桌論壇」，成立。
- L28 圖片網址 prettier 改寫：非事實原子，仍交維護者。

## Phase 3 腳註可達性

- curl 200 且 grep 過：[^1][^4][^5][^7][^9][^10][^11][^12][^15][^16][^18]
- curl 403、站內瀏覽器開得到：[^2][^3][^8][^14][^17]
- [^13]：curl 回 202 空頁；內容取自 web.archive.org 存檔版（https://web.archive.org/web/2023id_/https://japannews.yomiuri.co.jp/news-services/ap/20220729-48011/ ）。瀏覽器未開該站（工具要求使用者指定，未繞過），現站可達性未驗。

## Self-judge

- A：腳註 17 條全部取得正文（[^13] 為存檔版）；❌ 10（內容 6、掛錯源 4）、👻 0。
- B：[^2] 寫累計 292 萬，FR24 女王那篇回顧寫 2.2 million，兩者口徑不同，日後可能被質疑。zh.wikipedia 把裴洛西 1999 訪台寫成 12 月，總統府寫 10 月，本次從總統府。
- C：部分 ✅ 依賴 zh／en.wikipedia（斷交後首位、直飛時數、目的地未定）。E3 的中文場合（致詞後的受訪或互動會）未取得總統府逐字稿（試過 News/26852、26853、26855–26861）。漁船、防空警報、1996 以來首度三處未做深度搜尋，屬「沒找到」，不是「證偽」。

## Phase 6 套用（2026-12-18 semiont-heartbeat）

主 session 對必修項覆驗來源後套用到文章，範圍見同一個 commit 的 diff。⚠️ 與 🔴 只處理了其中一部分，整篇仍列在 knowledge/\_slug-hold.json、暫不翻譯。
