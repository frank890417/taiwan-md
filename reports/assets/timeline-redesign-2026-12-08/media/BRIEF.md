# 找封面圖：共同規則

工作根目錄：`/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/income-topic-58df62`（都用絕對路徑；不要碰 `/Users/cheyuwu/Projects/taiwan-md` 主工作區）。

背景：台灣歷史時間軸頁（/timeline）引用的文章有 70 篇沒有封面圖，卡片上現在是一個大字或什麼都沒有。你負責其中一批：替每篇文章在 Wikimedia Commons 找一到三張候選封面，查清楚授權與尺寸，寫成一份候選清單。**你不下載圖、不改任何文章檔**；之後會有人逐張看圖、定稿、用既有工具入庫。

## 每篇文章怎麼做

1. 讀文章：`knowledge/<分類>/<檔名>.md`（讀標題、description、前幾段與小標就夠，知道這篇在講什麼、開場講的是哪個場景）。封面要是**這篇文章真的在講的東西**。
2. 到 Commons 找圖。走 API，不要爬網頁：
   - 搜尋檔案：`https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=20&srsearch=<關鍵字>`（中文、英文、日文關鍵字都試；也可以用 `incategory:"<分類名>"`）。
   - 看分類底下的檔案：`action=query&list=categorymembers&cmtitle=Category:<分類名>&cmtype=file&cmlimit=50`。
   - 也可以從中文或英文維基百科條目查它用了哪些圖：`https://zh.wikipedia.org/w/api.php?action=query&format=json&prop=images&imlimit=50&titles=<條目>`，再回 Commons 查那些檔（**只有在 Commons 上的檔才算**；中文維基本地上傳的圖不收）。
   - 查授權與尺寸（一次最多 40 個檔名，用 `|` 接）：`action=query&format=json&prop=imageinfo&iiprop=size|extmetadata|url&titles=File:<檔名>|File:<檔名2>`。看 `extmetadata.LicenseShortName`、`Artist`、`DateTimeOriginal`、`ImageDescription`、`width`、`height`。
   - 請求時帶 `User-Agent: Taiwan.md cover-ingest/1.0 (https://taiwan.md)`（跟專案既有工具同一個）。每個請求之間停至少 1.5 秒，被回 429 就等 60 秒再試，不要連打。
3. 篩選（硬規定，任何一條不過就不能列）：
   - 授權（`LicenseShortName`）只收：`CC BY x.x`、`CC BY-SA x.x`、`CC0`、`Public domain`、`OGDL-Taiwan-1.0`。只有 GFDL 的、`Attribution` 自訂模板、`Fair use`、`No restrictions` 之外不明的，都不收。
   - 原圖寬度 ≥ 800 px。
   - 比例（寬 ÷ 高）在 0.75 到 2.5 之間。直幅肖像（比例小於 0.75）不收，不要建議裁切。
   - 作者欄要有東西（或你能從檔案頁確定作者是誰）。
   - 不要 SVG、GIF、PDF、TIFF；地圖與書影可以，但要夠清楚。
4. 判斷（這是重點，寧缺勿濫）：
   - 圖要對題。上一批補封面落地後又撤掉 6 張：全藍的拖鞋配〈藍白拖〉、加了特效的船配〈台灣造船業〉、攝於別的事件現場的照片配〈選舉造勢〉、林間拱橋配〈自來水〉。**檔名或分類看起來相關，不代表畫面對題**，請讀 `ImageDescription` 與拍攝日期確認年代、地點、事件真的對得上。
   - 當小卡片封面會被裁成橫幅或方形，主體要在畫面中間、夠大。
   - 歷史主題優先用當時的圖像（古地圖、舊照片、版畫、公文書影），其次是今天的遺址或紀念地。
   - **人物**：優先本人的肖像或照片。直幅過不了比例的話，改找橫幅的照片（合照裡本人清楚可辨、演講或工作中的橫幅照），或跟這個人直接相關的東西（故居、紀念館、手稿、他蓋的建築、他的作品）。在世人物只用公開場合、授權清楚的本人照片；政治人物不要挑競選造勢或對立衝突的畫面，選就職、公開演說、正式場合的。
   - 找不到對題又合規的圖，就照實寫「沒有」，並說你找過哪些地方。不要為了湊數塞一張勉強的。
5. 檔名（`name`）：小寫英文加連字號、描述畫面內容、結尾帶四位數年份（拍攝或製作年；不知道就不加），例如 `fort-zeelandia-vingboons-1635`。不要跟 `public/article-images/<分類小寫>/` 底下既有的檔名重複（先 `ls` 看一下）。

## 產出格式

寫到指定的檔（JSON 陣列，每篇一個物件，順序照你拿到的清單）：

```json
[
  {
    "article": "knowledge/History/熱蘭遮城.md",
    "candidates": [
      {
        "file": "Commons 檔名（不含 File: 前綴，照 API 回的原樣）",
        "name": "fort-zeelandia-vingboons-1635",
        "credit": "作者（照 Commons 的 Artist 欄整理成乾淨的名字；機構就寫機構名）",
        "license": "Public domain",
        "width": 3000,
        "height": 2000,
        "aspect": 1.5,
        "year": "1635",
        "page": "https://commons.wikimedia.org/wiki/File:…",
        "note": "畫面是什麼、為什麼對題（一兩句，中文）",
        "risk": "任何疑慮：授權依據、年代不確定、畫面可能不對題（沒有就空字串）"
      }
    ],
    "none_reason": ""
  }
]
```

- 每篇最多三個候選，最推薦的放第一個。一個都沒有時 `candidates` 是空陣列，`none_reason` 寫找過什麼、為什麼沒有。
- `width`、`height`、`license` 一定要是 API 實際回的值，不能憑印象填。

## 收尾

- 只准新建你被指定的那一個 JSON 檔。不要 `git add`、不要 commit、不要下載圖檔進 repo。
- 回報（簡短）：幾篇有候選、幾篇沒有；每篇一行（文章 → 第一候選的檔名與授權，或「沒有：原因」）；你覺得需要人特別看一眼的幾張。沒查過的東西不要寫成查過。
