# 12 條查證結果

擷取日：2026-12-02（台北時間 23:32–23:40）。每條都由查證員親開原始頁面或直接打 API；研究員的話只當線索。

| #   | 項目                     | 判定           | 要點                                                                                                                                   |
| --- | ------------------------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 臺灣大百科               | ⚠️             | 2014-06 併入、2014-07-15 關站一致；但「9,000／2,700」出自 2009-03-17 自由時報，是 2009 年數字，不是 2014 年；zh.wikipedia 頁面無條目數 |
| 2   | opendata.culture.tw 關閉 | ✅             | 原文一致                                                                                                                               |
| 3   | Taiwan Today 下架        | ✅             | 新頭殼 2026-03-08 原文一致                                                                                                             |
| 4   | 報導者                   | ✅             | 8,000 人、5,298 萬、3,447 萬皆對得上（金額為徵信頁原始數字四捨五入）                                                                   |
| 5   | Wikimedia FY24-25        | ✅             | 三組數字原文一致                                                                                                                       |
| 6   | npm 捐款研究             | ✅             | 中位數 US$55 原文；「30% 零收入」是由「575 個（70%）收到任何錢」反推                                                                   |
| 7   | 公益勸募條例             | ✅             | 第 5、7 條與第 24 條罰鍰 4 萬至 20 萬，原文一致                                                                                        |
| 8   | Halfaker 2013            | ✅（措辭注意） | 研究頁寫「rejection predicts decline in retention」，revert 是拒絕的操作化                                                             |
| 9   | 編輯松六個月留存         | ⚠️             | 同一頁兩處不一致：5%（19/354）與 7%（19 人）                                                                                           |
| 10  | iNaturalist 台灣         | ✅             | 觀察 3,332,728；觀察者 53,678；鑑定者 19,873                                                                                           |
| 11  | 台灣獨曆                 | ✅             | 2025：647647／394；2024：693408／431                                                                                                   |
| 12  | Arkansas                 | ✅             | Oversight 21 人、Editorial 44 人、5 人重複、共 60 人                                                                                   |

## 1. 臺灣大百科全書 ⚠️

- 網址：https://zh.wikipedia.org/zh-tw/臺灣大百科全書
- 摘錄：「2014年6月，[中華民國文化部]將臺灣大百科全書詞條併入「國家文化資料庫」，不再開放協作。」「2014年7月15日，臺灣大百科全書網站正式關閉。」
- 該頁沒有任何條目數，只有「分為大眾版及專業版」。
- 條目數的來源：https://art.ltn.com.tw/article/paper/288199 ，頁面標示「2009/03/17 06:00」。摘錄：「至今年2月份，「大眾版」的詞條已超過九千條」「內容約2700個詞條，已送交文建會」。
- 差異：九千條是 2009 年 2 月、2,700 是 2009 年 3 月前已交件的專業版第一期，兩者都不是 2014 關站時的規模。研究員稿件把它們放在「2014 年」那條時間線旁，有誤導風險。建議寫成「2009 年初大眾版逾 9,000 條、專業版第一期約 2,700 條」。

## 2. 文化部開放資料平台 ✅

- 網址：https://opendata.culture.tw/cms/7650923
- 摘錄：「本平台已於115年11月16日起永久關閉並停止服務」（原句後接導向 data.gov.tw）。115 年 11 月 16 日即 2026-11-16。

## 3. Taiwan Today ✅

- 網址：https://newtalk.tw/news/view/2026-03-08/1023275 （頁面顯示發布 2026.03.08 23:17）
- 摘錄：「《今日台灣》則將持續運作至今年12月31日，之後正式下架」。
- 備註：2026-12-02 的今天尚未到下架日；若報告發表在 2026-12-31 之後，須重查是否已實際下架。

## 4. 報導者 ✅

- Podcast：https://www.twreporter.org/a/podcast-2025-10-09 。摘錄：「定期定額贊助者也從上線第一個月只有4人，到現在收到每月8,000位支持者的信任。」原文是「8,000位」，沒有「約」字；「約」是研究員加的，可保留但勿當原話。
- 勸募收支：https://www.twreporter.org/a/credit-donate-mohw2022 。摘錄：「募款收入： 34,466,301」（111/1/1~111/12/31）、「募款收入：52,983,790」（頁面上的 2025 年度）。換算 3,447 萬與 5,298 萬正確。
- 影響力報告頁（impact-and-annual-report）沒有這些數字，不能拿它當出處。

## 5. Wikimedia FY24-25 ✅

- 網址：https://meta.wikimedia.org/wiki/Fundraising/2024-25_Report
- 摘錄：「The average donation across all donations and funding sources was US$10.15」；「falling from 7.9 million in FY23-24 to 7.7 million」；「from 2.6 million in FY23-24 to 2.3 million」。
- 備註：10.15 是「所有捐款與資金來源」的平均，不是只算個人小額捐款。

## 6. npm 捐款研究 ✅

- 論文：Overney, Meinicke, Kästner, Vasilescu, "How to Not Get Rich", ICSE 2020，PDF 取自 https://par.nsf.gov/servlets/purl/10190350
- 摘錄：「817 npm projects using the Patreon and OpenCollective … min 0 USD, median 55 USD, mean 6108 USD, max 589,382 USD in the observed 9 month window」；「only 575 (70 %) received any funding at all」。
- 差異：「30% 零收入」論文沒有直接寫，是 100%−70% 的推算（約 242 個專案）。母體是「817 個已使用 Patreon／OpenCollective 的 npm 專案」，截止日 2019-05-23，不是「所有接受捐款的 npm 專案」。

## 7. 公益勸募條例 ✅

- 網址：https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050138 （修正日 109-01-15 版）
- 第 5 條：「本條例所稱勸募團體如下： 一、公立學校。 二、行政法人。 三、公益性社團法人。 四、財團法人。」另有第二項處理政府機關（構）。個人不在列舉範圍。
- 第 7 條：「勸募團體基於公益目的募集財物…應備具申請書及相關文件，向勸募活動所在地之直轄市、縣（市）主管機關申請許可。」
- 第 24 條：「經制止仍不遵從者，處新臺幣四萬元以上二十萬元以下罰鍰」；第一款「非屬第五條規定之勸募主體發起勸募」，第二款「勸募活動未經許可」。
- 備註：罰則要「經制止仍不遵從」才成立；寫成「個人募款即罰 4–20 萬」會過度。

## 8. Halfaker 等 2013 ✅（措辭注意）

- 網址：https://meta.wikimedia.org/wiki/Research:The_Rise_and_Decline （並取 action=raw）
- 摘錄：「These good-faith newcomers are more likely to have their work rejected.」「This rejection predicts the observed decline in retention.」
- 出版：American Behavioral Scientist 57(5), 664–688。
- 備註：頁面用「rejected」，revert 是其操作化（圖說：reverted in their first session）。頁面沒有「strong」字樣；external-commons.md 寫「強負向預測」是研究員加的強度詞，不要引為原文。

## 9. 編輯松六個月留存 ⚠️

- 網址：https://meta.wikimedia.org/wiki/Grants:Evaluation/Evaluation_reports/2015/Editathons/Outcomes （實際在 Learning_and_Evaluation 路徑，經轉址）
- 摘錄 A（User recruitment and retention 節）：「Of 354 new users … 19 (5%) were retained as active editors 6 months after」。
- 摘錄 B（New users 節）：「At the six-month follow-up window, 19 new users (7%) were retained as active editors」。
- 差異：同一頁兩個百分比。19/354 = 5.4%，故 5% 算術正確、7% 疑似原文錯植（7% 同時也是「surviving」的比例）。引用請寫「19 人、約 5%（354 位新手中）」，並附註原頁有 5%／7% 不一致。一個月為 122 人（34%）；既有編輯者六個月 433/853（51%）。80 場活動有六個月資料。

## 10. iNaturalist 台灣 ✅

- 指令：`api.inaturalist.org/v1/observations?place_id=7888&per_page=0`、`/observations/observers?...&per_page=1`、`/observations/identifiers?...&per_page=1`，2026-12-02 23:32:56 +0800 執行。
- total_results：觀察 3,332,728；觀察者 53,678；鑑定者 19,873。`/v1/places/7888` 回傳名稱 Taiwan。
- 備註：這是即時數字，會隨時間增加；報告應寫「截至 2026-12-02」。

## 11. 台灣獨曆 ✅

- 2025：https://www.flyingv.cc/projects/35999 ，頁面：募資金額「647647」、「贊助人次 394」、目標 NTD$100000、647.65%。
- 2024：https://www.flyingv.cc/projects/34611 ，頁面：「693408」、「431」、693.41%、專案募資成功。
- 備註：金額欄位沒有「元」字樣，依目標與達成率推為新台幣；單位是「贊助人次」。

## 12. Encyclopedia of Arkansas ✅

- 網址：https://encyclopediaofarkansas.net/about-the-encyclopedia/oversight-and-editorial-boards/
- 摘錄：「guided by two boards: an Oversight Board that helped to define policy」「an Editorial Board that oversaw the editorial aspects」。
- 名單：Oversight 21 人、Editorial 44 人；Tom Dillard、Carl Moneyhon、Wendy Richter、Jeannie M. Whayne、Jonathan Wolfe 同時在兩邊，唯一人數 60。
- 備註：原文用過去式「was guided by」，描述的是 CALS 時期的架構，現況需另查。

---

## 主 session 補驗（2026-12-02 23:40，participation-research）

查證員沒覆蓋、但報告要用的自算數字，主 session 直接打官方 API 重算：

| 說法                                            | 指令                                                                                                                            | 結果                                                    | 判定       |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------- |
| iNaturalist 台灣前 0.19% 觀察者貢獻約一半觀察   | `curl 'https://api.inaturalist.org/v1/observations/observers?place_id=7888&per_page=102'`，加總 `observation_count` ÷ 3,332,728 | 前 102 位（102/53,678 = 0.19%）合計 1,661,657 筆，49.9% | ✅         |
| 台灣維基愛古蹟 2013 年 2,826 張、2025 年 835 張 | Commons API `prop=categoryinfo`，`Category:Images_from_Wiki_Loves_Monuments_{2013,2025}_in_Taiwan`                              | 2013 files=2,826；2025 files=835                        | ✅         |
| 2025 年 37 位上傳者、一人占 48%                 | 未重算                                                                                                                          | —                                                       | 報告不採用 |

報告依本表修正：編輯松留存寫「354 人裡 19 位（約 5%）」；Halfaker 一句改用研究頁原文、拿掉「強」；臺灣大百科不引條目數（9,000／2,700 是 2009 年數字），「專業版與大眾版並行」標為僅見搜尋摘要；Women in Red、WikiJournal、Our World in Data 的比例數字未查證，報告拿掉數字。
