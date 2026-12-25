# 聲景調查第一部分：站內盤點（2026-12-25）

> **這份還不是完整的調查報告。** 外部平台調查、供給量估計、選輯題目和完整的改版規劃都還沒做，因為對外查詢的權限被擋下。以下只寫從 repo 裡直接量到的事，沒有任何外部平台的描述。完整報告的檔名保留給 `reports/soundscape-research-2026-12-25.md`。

## 一、結論

聲景頁現在是一張分類清單，收了 28 段錄音，全長約 12 分 20 秒。改版前最需要處理的有四件事：

1. **地理偏在三個縣市。** 台北 14 段、台中 8 段、新北 6 段（依地名判讀），其他 19 個縣市沒有錄音。
2. **六個分類有三個是空的。** 廟會、原住民、正在消失的聲音都是 0 段，只有徵集清單。
3. **每段錄音都沒有授權欄位。** 其中 15 段捷運錄音在 repo 裡找不到授權條款。
4. **音量落差約 30 LU。** 最小聲 −44.4 LUFS，最大聲 −14.3 LUFS。連續播放時，聽者會先聽不到，接著被嚇到。

## 二、現有錄音

| 分類                         | 錄音 | 徵集項目 | 說明                                |
| ---------------------------- | ---: | -------: | ----------------------------------- |
| 都市日常（`urban`）          |    9 |        5 | 7 段在台中                          |
| 捷運聲景（`mrt-soundscape`） |   15 |        0 | 大禾音樂 2018-03 錄製，每段約 8 秒  |
| 廟會宗教（`sacred`）         |    0 |        5 |                                     |
| 原住民（`indigenous`）       |    0 |        4 |                                     |
| 自然（`nature`）             |    4 |        5 | 3 段在新北石門，1 段在台中          |
| 正在消失（`vanishing`）      |    0 |        4 |                                     |
| 合計                         |   28 |       23 | `public/assets/sounds/` 共約 19 MB  |

各檔長度與響度（ffprobe 量長度，ffmpeg `ebur128` 量整段響度）：

| 檔案                                                       | 秒數  | LUFS         |
| ---------------------------------------------------------- | ----: | -----------: |
| `erpingding-trail-birds-insects.mp3`                       |  49.7 |        −39.4 |
| `fugui-cape-birds-insects.mp3`                             |  65.3 |        −44.4 |
| `fugui-cape-ocean-waves.mp3`                               |  78.6 |        −36.2 |
| `mrt-soundscape-*.mp3`（15 檔）                            | 各 8.1 | −43.4～−20.4 |
| `new-taipei-banqiao-garbage-truck-melody-fur-elise.mp3`    |  24.2 |        −18.6 |
| `taichung-dadu-711-buying-drink.mp3`                       |  70.8 |        −26.2 |
| `taichung-dali-bin-lorry-melody-fur-elise.mp3`             |  27.3 |        −19.6 |
| `taichung-dali-street-and-automobile.mp3`                  |  31.0 |        −29.9 |
| `taichung-green-museumbrary-crickets.mp3`                  |  19.2 |        −14.3 |
| `taichung-north-familymart-buying-drink.mp3`               | 100.3 |        −27.5 |
| `taichung-south-taichung-south-hoshinchun-truck.mp3`       |  45.8 |        −19.4 |
| `taichung-taiping-politician-greeting.mp3`                 |  35.6 |        −17.9 |
| `taichung-west-changyiantong-truck.mp3`                    |  41.6 |        −19.8 |
| `taipei-nangang-garbage-truck-melody-maidens-prayer.mp3`   |  30.1 |        −30.8 |

頁面請貢獻者錄 30 秒到 2 分鐘，現有 28 段裡有 18 段不到 30 秒。改版的列表和選輯要能容納 8 秒的短片段。

## 三、頁面現況

`src/templates/soundscape.template.astro` 依分類往下排卡片。每張卡片有圖示、地點、描述、錄音者、日期，以及瀏覽器內建的 `<audio controls>`。

- **找聲音**：只能一路往下捲。沒有地圖、搜尋、篩選，單段錄音也沒有自己的連結。
- **聽聲音**：各卡片的播放器互不相干，可以同時響。沒有波形、連播、音量校正。
- **授權**：`Sound` 型別沒有授權和來源欄位，頁面也沒告訴貢獻者錄音會以什麼條款釋出。只有舊資料夾的 `assets/sounds/README.md` 提到「專案的開放授權」。
- **資料**：沒有座標，日期只到月份，沒有錄音時刻。地圖和「一天的時辰」都缺資料才做不出來。
- **多語**：13 個語言都有頁面。最新 3 段錄音只有中英文描述，其他語言會退回英文或走翻譯層。
- **量測**：每段錄音首次播放會送一次 `sound_play`，帶檔名、分類、語言。改版要保留檔名這個參數，前後才能比較。

## 四、盤點時看到的錯（這次沒有改）

1. 兩篇文章的延伸閱讀都寫 21 段錄音，現在是 28 段。
2. `src/i18n/contribute.ts` 仍把貢獻者帶去舊的 `assets/sounds/`，那裡的檔案不會上站。舊資料夾有告示，但多繞一步。
3. 頁尾的貢獻按鈕固定連到 `/contribute`，外語讀者會落到中文頁。
4. 徵集清單仍列「選舉宣傳車」，站上已經有兩段。
5. `taichung-west-changyiantong-truck.mp3` 的檔名寫西區，資料寫南屯，要問錄音者。
6. 〈台灣聲音地景〉說北部垃圾車主要放〈致愛麗絲〉、北部人聽到〈少女的祈禱〉會覺得怪，站上台北南港那段放的就是〈少女的祈禱〉。這段說法需要重查。

## 五、不靠外部調查就能定的規格

以下是初稿。瀏覽方式、播放器樣式和選輯要等平台調查完再定。

**資料欄位**，加在 `Sound` 上：

| 欄位                 | 內容                                                         | 必填             |
| -------------------- | ------------------------------------------------------------ | ---------------- |
| `id`                 | 固定代號，用於單段連結，例如 `/soundscape/#s=⟨id⟩`           | 是               |
| `lat`、`lng`         | 座標，敏感物種或私人地點只給概略位置                         | 是               |
| `locationPrecision`  | `exact`、`area`、`county`                                    | 是               |
| `county`             | 縣市，寫法與 `taiwan-country.topo.json` 一致                 | 是               |
| `recordedAt`         | 錄音日期，知道多少寫多少                                     | 是               |
| `timeOfDay`          | 錄音時刻，不知道就留空，不從內容猜                           | 否               |
| `durationSec`、`lufs` | 由腳本量出，不手填                                          | 是               |
| `license`、`licenseUrl` | 授權代碼與條款連結，查不到寫 `unknown`                    | 是               |
| `sourceUrl`          | 原始頁面                                                     | 外部來源必填     |
| `changes`            | 剪輯、轉檔、調音量等改動                                     | 有改動時必填     |

**地圖**：沿用 `src/components/elections/CountyMap.astro` 的做法，建置時把 `public/assets/geo/taiwan-country.topo.json` 轉成 SVG。它已處理金門、連江的插圖框和鍵盤聚焦，也不必在瀏覽器端載入地圖函式庫。`map.template.astro` 會從 CDN 載入 D3，聲景頁用不到互動縮放前不必載入。

**音量**：用 `lufs` 在播放時調整增益，不改原檔。自然錄音本來就安靜，增益要設上限，免得底噪蓋過鳥聲。上限值要實際聽過再定。

**播放**：全頁共用一個播放器，一次只響一段。

**人聲**：便利商店對話和宣傳車錄音裡有路人與小孩的聲音。新收的錄音要先聽過，能辨識私人談話的不收。

**檢查程式**：缺授權、缺座標、檔案不存在、`id` 重複，都要讓檢查失敗。15 段捷運錄音授權查清楚前標 `unknown`，不算進合格數。

## 六、還沒做的

- 國內外平台至少 15 個（國內至少 5 個），逐一打開查看並附連結與日期
- 每個平台採用什麼、不採用什麼、原因
- 各開放來源的供給量，分清楚查到的和估的
- 瀏覽方式定案、播放器與波形、六個以上的選輯題目、手機配置、鍵盤操作、授權標示

## 七、怎麼重量一次

```bash
ffprobe -v error -show_entries format=duration,bit_rate -of csv=p=0 ⟨檔案⟩
ffmpeg -nostats -i ⟨檔案⟩ -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1
```

錄音數、分類與語言取自 `src/data/soundscape-data.ts`，基準是主線 `ef1d096fb0`。
