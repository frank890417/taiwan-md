# 聲景資料

頁面：`/soundscape/`（13 語共用 `src/templates/soundscape.template.astro`）。

| 檔案                | 內容                                                                     |
| ------------------- | ------------------------------------------------------------------------ |
| `batches/*.json`    | 聲音，一檔一批（陣列）。加檔就會出現，不用改程式                         |
| `collections.json`  | 主題選輯（陣列）。檔案不存在時頁面不顯示選輯                             |
| `legacy-extra.json` | 原有 28 個錄音的長度、波形、行政區。`batches` 有同檔名的那筆後就不再使用 |

## 一筆聲音

`id`、`file`（檔名，音檔放 `public/assets/sounds/`；沒有就填 `null`）、`embedUrl`（`https` 的內嵌播放網址或 `null`，兩者至少一個）、`title` 與 `description`（各語言的物件，至少 `zh-TW` 與 `en`）、`category`（`urban`、`mrt-soundscape`、`sacred`、`indigenous`、`nature`、`vanishing`）、`tags`、`county`（「臺北市」這種寫法或 `null`）、`place`、`lat`、`lng`、`locationPrecision`（`exact`、`approx`、`county`、`unknown`）、`recordedAt`（`YYYY-MM-DD`、`YYYY-MM`、`YYYY` 或 `null`）、`recordedTime`（`HH:MM` 或 `null`，不知道就留空，不要猜）、`duration`（秒）、`peaks`（96 個 0 到 100 的整數或 `null`）、`author`、`authorUrl`、`license`、`licenseUrl`、`sourceName`、`sourceUrl`、`changes`（剪輯說明；空字串表示原檔）、`verifiedAt`、`articles`（如 `Culture/台灣聲景`）。

`place`、`changes`、`sourceName` 可以寫字串，也可以寫各語言的物件。只寫中文字串時，其他語言的頁面會略過那段字，所以建議寫成物件。

只知道縣市的聲音不必有座標：`locationPrecision` 填 `county`，`lat`、`lng` 留 `null`。

## 一份選輯

`id`、`title`、`intro`、`sounds`（有順序的陣列，每項是 `id` 與 `note`）、`articles`。文字欄位都是至少有 `zh-TW` 與 `en` 的物件。

- 每份 6 到 12 個聲音。`intro` 說為什麼把這幾段放在一起、為什麼照這個順序聽；`note` 說這一段要聽什麼。
- `note` 只寫聽得到、頻譜看得到，或原始頁面有寫的。沒有的不寫，猜的不寫。
- 第一個聲音要是站上有檔的，「整輯播放」才有東西可以開始；外站嵌入的不會被連播。
- 只放授權合格的聲音，`unverified` 不進選輯。
- 同一份裡，同一位錄音者的聲音不超過一半。
- `articles` 只放真的相關的。文章裡的事實要寫進 `note` 或 `intro` 之前，先看那篇有沒有人審過（`lastHumanReview`）；沒審過的不當出處。

## 授權

合格的有 CC0（寫成 `CC0-1.0` 也認得）、公眾領域、CC BY、CC BY-SA、政府資料開放授權。限非商業（NC）與禁止改作（ND）不收。錄音者同意本站使用、但沒有釋出開放授權的，寫 `site-permission`：算合格，`licenseUrl` 填 `null`、`permissionNote` 寫同意的依據，頁面標「站方已取得同意」，不標成 CC。還沒查清楚的寫 `unverified`，頁面會標「授權確認中」，也不算進合格數。

## 檢查

```bash
npm run check:soundscape
```
