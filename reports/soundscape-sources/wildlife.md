# 聲景收集：台灣的生物與自然聲音

查證日期：2026-12-25。資料在 `src/data/soundscape/batches/wildlife.json`，音檔在 `public/assets/sounds/wildlife-*.mp3`。

## 結果

收了 50 段，合計 13.3 MB、1103 秒，在 40 到 50 段的目標內。**沒有人聽過這些聲音**：挑選與剪輯靠聲譜圖判斷，上站前要有人逐段聽一次。

| 分布          | 內容                                                                                                                                                 |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 來源          | iNaturalist 46、xeno-canto 3、Wikimedia Commons 1                                                                                                    |
| 授權          | CC-BY-4.0 43、CC-BY-SA-4.0 6、CC0-1.0 1                                                                                                              |
| 類群          | 鳥 15、蛙 14、蟬 8、哺乳類 8、蟋蟀 2、螽斯 1、蝙蝠 1、爬蟲類 1                                                                                       |
| 縣市（15 個） | 花蓮縣 8、南投縣 8、新北市 6、臺中市 6、嘉義縣 4、雲林縣 3、臺南市 3、高雄市 3、嘉義市 2、臺北市 2、宜蘭縣 1、彰化縣 1、屏東縣 1、新竹縣 1、臺東縣 1 |
| 地點精度      | 確切 24、只到縣市 15、大約 11                                                                                                                        |

- 錄音者共 27 位，最多的一位 7 段。
- 沒有收到的縣市：基隆市、桃園市、新竹市、苗栗縣、澎湖縣、金門縣、連江縣。離島只有蘭嶼一段。
- 高山或中高海拔的有高山姬春蟬、可禮大蟬、臺灣噪眉、臺灣獼猴。

## 怎麼查的

- **iNaturalist**：`place_id=7887`、有聲音、聲音授權為 CC0／CC BY／CC BY-SA，共 2,362 筆觀察。授權看的是**那一段聲音自己的** `license_code`，不是觀察或照片的授權。收錄的每一筆都再查過一次，授權與學名相符。
- iNaturalist 的觀察頁對程式回 403，所以是用它的公開介面讀同一筆資料，**沒有打開網頁本身**。覆核時請用瀏覽器抽看幾頁。
- iNaturalist 的授權代碼不帶版本號，4.0 是我填的：CC BY 與 CC0 對得上 GBIF 對這批資料的標示，CC BY-SA 四筆 GBIF 不收，沒有第二個來源可對。
- **Xeno-canto、Wikimedia Commons**：三頁 Xeno-canto 原始頁讀過授權、日期、時間、座標；Commons 那筆由它的公開介面讀授權與說明。Commons 的搜尋當天過載，只成功查到一組關鍵字，可能還有漏掉的。
- **物種鑑定**：iNaturalist 46 筆裡 44 筆是「研究等級」。臭鼩與疣尾蜥虎還沒有其他人確認，說明文字裡已寫明。
- **保育類**：依農委會保育類名錄修正對照表與 2019 年修正內容。保育類與原站模糊化座標的物種，座標與地名都留空，只寫縣市。
- 臺灣紫嘯鶇、臺灣噪眉、臺灣葉鼻蝠棲所也只寫縣市。前兩種沒查到最新名錄的確定結果，先從嚴；蝙蝠是避免棲所受打擾。東勢的山羌則是原站沒給座標。
- 標題、說明、背景音與錄音者備註提到的物種也照同一條規則。「小卷尾趕鳳頭蒼鷹」錄到的是鳳頭蒼鷹的巢，鳳頭蒼鷹是保育類，所以只寫雲林縣。50 筆都重查過，沒有別筆要改。
- 保育類的現行公告全文沒有取得，標籤依上述兩份資料。
- **特有種**：臺北樹蛙、高山姬春蟬、陽明山暮蟬補上標籤（iNaturalist 標為特有，並各有另一個來源）。台灣熊蟬在華南、越南、寮國、柬埔寨也有（[Plazi](https://tb.plazi.org/GgServer/html/4B598785FFCA9467FF68A9BBFA46FBD9)），不是特有種。臺灣大赤鼯鼠有的來源當成獨立種，有的當成大赤鼯鼠的台灣亞種，所以沒有標。

## 「大約」是什麼意思

11 筆「大約」都不是原站模糊化：iNaturalist 介面對這 11 筆都回 `obscured: false`，觀察者也沒有設定隱藏。座標一律取到小數兩位，約一公里。

| 原因                                  | 聲音                                                 |
| ------------------------------------- | ---------------------------------------------------- |
| 原站沒有給定位誤差                    | 臺灣騷蟬、高山姬春蟬、日本紡織娘、花生大蟋、疣尾蜥虎 |
| 原站定位誤差較大                      | 沼蛙（98 公尺）、黑冠麻鷺（193 公尺）                |
| 原站誤差 5 到 13 公尺，整理時主動取粗 | 莫氏樹蛙、雲斑金蟋、臺灣獼猴、長吻松鼠               |

面天樹蛙、長吻松鼠、台灣竹雞的地名留空，是因為原站只寫到臺北或高雄，沒有更細的地名，不自己推。

## 時刻

只有裝置時區是台灣時間的才填。下列六筆填 null：

- 腹斑蛙、拉都希氏赤蛙、領角鴞：原站時區是美國或歐洲。
- 烏頭翁（02:24）、陽明山暮蟬（00:44）、臺灣騷蟬（21:38）：時刻與這些動物的習性不合，可能是上傳時間。

## 檔案處理

- 45 秒以內、單聲道 MP3 96 kbps，檔內附帶資訊已清除。每段的剪輯與音量寫在 `changes`。
- 音量調向 −23 LUFS，最多提高 24 dB，真峰值不超過約 −1.5 dBTP。原錄音很小聲的，提高後背景的沙沙聲也會變大。
- 只有三段濾過低頻：陽明山暮蟬、臺灣葉鼻蝠、黑翅草蟬。
- 用 0–4 kHz 聲譜圖找過人聲。可禮大蟬與棕耳鵯的第一選擇疑似有人說話，已換成別段。這個檢查不能保證完全沒有人聲。

## 不收的，與原因

| 項目                                                                                                                                                                       | 原因                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| GBIF 的 Xeno-canto 與 Observation.org 資料                                                                                                                                 | 台灣的聲音紀錄 14,663 筆中，13,468 筆是非商業授權（NC）。抽看的多為 BY-NC-SA 或 BY-NC-ND |
| Xeno-canto 的 _Tadarida insignis_、_Myotis fimbriatus_、_Pipistrellus abramus_（三種蝙蝠）、_Gryllotalpa orientalis_（螻蛄）、_Teleogryllus occipitalis_（蟋蟀）、橙腹樹蛙 | NC 授權                                                                                  |
| Xeno-canto XC948615、XC1133568、XC1177866                                                                                                                                  | 授權合格，但頁面標示鑑定不確定                                                           |
| Xeno-canto XC1177872、XC1177875                                                                                                                                            | 授權合格，是輔大校園的混合鳥聲，不是單一物種；可給環境聲那件用                           |
| Commons〈Bird squeak Taiwan〉                                                                                                                                              | 錄音者只寫「可能是」白腰鵲鴝                                                             |
| iNaturalist 193598870 瓶鼻海豚                                                                                                                                             | 花蓮壽豐鄉、等級為 casual，判斷是圈養個體                                                |
| iNaturalist 東亞家蝠兩筆                                                                                                                                                   | 鑑定未確認，而且是人耳聽不到的超音波                                                     |
| iNaturalist 臺灣爺蟬、球翅螽蟴、艾氏樹蛙                                                                                                                                   | 只有音質壓得很低的檔案                                                                   |
| iNaturalist 八色鳥、冠羽畫眉、白頭鵯、小彎嘴、星鴉等                                                                                                                       | 授權合格，為了控制鳥的數量或避免同一人太多而沒收，可當備選                               |

**鯨豚：0 段。** 沒有找到授權合格、在台灣海域錄的聲音。

## 還可以補的

林業試驗所的蛙類聲景是**政府資料開放授權**，每 15 分鐘一段 30 秒，附錄音時刻：[蓮華池二號量水堰](https://data.gov.tw/dataset/15866)、[五號量水堰](https://data.gov.tw/dataset/15868)、[藥園](https://data.gov.tw/dataset/15870)、[木屋](https://data.gov.tw/dataset/15871)、[巨竹林](https://data.gov.tw/dataset/15872)、[六龜濕地](https://data.gov.tw/dataset/15876)。清單讀得到，但音檔主機 `iesn.tfri.gov.tw` 今天試兩次都逾時。主機恢復後值得再試；內容沒有標物種。

## 收錄清單

| 聲音                   | 縣市   | 錄音者             | 授權         | 原始頁                                                                                  |
| ---------------------- | ------ | ------------------ | ------------ | --------------------------------------------------------------------------------------- |
| 諸羅樹蛙               | 雲林縣 | Chen Jia Hong      | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/114663153)                       |
| 莫氏樹蛙               | 嘉義縣 | Sus scrofa         | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/226402959)                       |
| 臺北樹蛙               | 宜蘭縣 | 呂一起(Lu i-chi)   | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/149462870)                       |
| 翡翠樹蛙               | 新北市 | Cheng-Te Hsu       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/188649484)                       |
| 沼蛙（貢德氏赤蛙）     | 彰化縣 | 曾唐鋒             | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/164119679)                       |
| 小雨蛙                 | 花蓮縣 | Yung-Lun Lin       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/152128369)                       |
| 花狹口蛙               | 嘉義市 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/155714693)                       |
| 澤蛙                   | 南投縣 | Yung-Lun Lin       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/151720806)                       |
| 腹斑蛙                 | 南投縣 | Lin Scott          | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/12446449)                        |
| 布氏樹蛙               | 花蓮縣 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/154679716)                       |
| 拉都希氏赤蛙           | 花蓮縣 | Cheng-Te Hsu       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/71614594)                        |
| 黑眶蟾蜍               | 臺北市 | Che Wei Liu        | CC0-1.0      | [iNaturalist](https://www.inaturalist.org/observations/151299772)                       |
| 面天樹蛙               | 新北市 | ncueeleo           | CC-BY-SA-4.0 | [iNaturalist](https://www.inaturalist.org/observations/272417643)                       |
| 斯文豪氏赤蛙           | 南投縣 | 黃美滿             | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/257886883)                       |
| 北埔蟬                 | 臺中市 | Licheng Shih       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/388246285)                       |
| 高砂熊蟬               | 臺中市 | jengru             | CC-BY-SA-4.0 | [iNaturalist](https://www.inaturalist.org/observations/166532764)                       |
| 臺灣騷蟬               | 南投縣 | Peter Chen 2.0     | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/377958338)                       |
| 可禮大蟬               | 南投縣 | Min-Hsuan NI       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/242235718)                       |
| 台灣熊蟬               | 花蓮縣 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/122437271)                       |
| 高山姬春蟬             | 南投縣 | Licheng Shih       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/350529696)                       |
| 陽明山暮蟬             | 臺北市 | 胡正恆(Jackson Hu) | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/223136291)                       |
| 花生大蟋               | 臺南市 | MIMI               | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/399175856)                       |
| 雲斑金蟋               | 花蓮縣 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/62308223)                        |
| 日本紡織娘             | 新北市 | Cheng-Te Hsu       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/180109116)                       |
| 黑翅草蟬               | 屏東縣 | Min-Hsuan NI       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/284979602)                       |
| 山羌                   | 臺中市 | Jidanni            | CC-BY-SA-4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dongshi_Taiwan_Muntjac.oga) |
| 赤腹松鼠               | 新竹縣 | 呂一起(Lu i-chi)   | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/138223970)                       |
| 臺灣獼猴               | 嘉義縣 | Cheng-Tao Lin      | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/16130751)                        |
| 臺灣大赤鼯鼠           | 嘉義市 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/188233515)                       |
| 臺灣葉鼻蝠             | 新北市 | Lin Scott          | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/45546408)                        |
| 長吻松鼠               | 高雄市 | Redbird Wu         | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/83733657)                        |
| 黃喉貂                 | 高雄市 | Redbird Wu         | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/42376166)                        |
| 臺灣野山羊（長鬃山羊） | 花蓮縣 | 呂一起(Lu i-chi)   | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/193679309)                       |
| 臭鼩（錢鼠）           | 臺南市 | MIMI               | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/339759564)                       |
| 疣尾蜥虎（壁虎）       | 臺南市 | MIMI               | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/368866144)                       |
| 五色鳥                 | 嘉義縣 | Sandy              | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/111045389)                       |
| 台灣藍鵲               | 南投縣 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/192453723)                       |
| 臺灣夜鷹（南亞夜鷹）   | 雲林縣 | Chen Jia Hong      | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/113399678)                       |
| 領角鴞                 | 臺中市 | Thibaud Aronson    | CC-BY-SA-4.0 | [iNaturalist](https://www.inaturalist.org/observations/24300802)                        |
| 大冠鷲                 | 新北市 | 胡正恆(Jackson Hu) | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/339711933)                       |
| 黑冠麻鷺               | 花蓮縣 | 呂一起(Lu i-chi)   | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/193677967)                       |
| 台灣竹雞               | 高雄市 | 林正文             | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/151453797)                       |
| 白耳畫眉               | 嘉義縣 | Sandy              | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/111159865)                       |
| 臺灣紫嘯鶇             | 臺中市 | vrxz               | CC-BY-SA-4.0 | [iNaturalist](https://www.inaturalist.org/observations/236249595)                       |
| 烏頭翁                 | 花蓮縣 | chiuluan           | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/80508946)                        |
| 棕耳鵯                 | 臺東縣 | Min-Hsuan NI       | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/414078974)                       |
| 臺灣噪眉（金翼白眉）   | 南投縣 | Cheng-Tao Lin      | CC-BY-4.0    | [iNaturalist](https://www.inaturalist.org/observations/187868443)                       |
| 大彎嘴                 | 新北市 | Khe-Lok Kua        | CC-BY-4.0    | [xeno-canto](https://xeno-canto.org/995388)                                             |
| 小卷尾趕鳳頭蒼鷹       | 雲林縣 | Scott Lin          | CC-BY-SA-4.0 | [xeno-canto](https://xeno-canto.org/178198)                                             |
| 麻雀                   | 臺中市 | Yiting liao        | CC-BY-4.0    | [xeno-canto](https://xeno-canto.org/948614)                                             |

原檔已移到垃圾桶，要重做時從原始頁重抓。還原：刪掉這份報告、`wildlife.json` 與 `wildlife-*.mp3` 即可，沒有動到其他檔案。
