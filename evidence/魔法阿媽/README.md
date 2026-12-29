# 〈魔法阿媽〉影片轉錄摘錄

這個資料夾放 2026-12-29 為〈魔法阿媽〉增補研究轉錄的八支公開影片的**摘錄**，每段附時間碼，可回到原影片對照。研究稿在 [reports/research/2026-12/魔法阿媽.md](../../reports/research/2026-12/魔法阿媽.md) §9。

## 為什麼只放摘錄

`evidence/` 沒有被 `.gitignore` 排除，放進來的檔案會進公開 repo。影片的著作權屬各頻道，所以這裡只留研究需要的短段落加時間碼。完整逐字稿留在維護者本機、不進版控。音檔只暫存在本機暫存區，轉完即不保留，沒有進 repo。

## 怎麼轉的

- 七支中文影片沒有字幕，用 yt-dlp 只下載音軌，以本機 mlx-whisper（`whisper-large-v3-turbo`，語言設 zh）轉錄，再用 OpenCC（s2twp）轉成繁體。
- 一支英文影片（蘇格蘭台灣影展訪談）有頻道上傳的英文字幕，直接抓字幕，另外也下載音軌轉錄，對照王小棣的中文原話。
- **機器轉錄會聽錯人名與台語**。摘錄裡方括號 `［］` 是人工依上下文或其他來源校正的字（例：轉錄寫「邁仁傑」，校為［麥人杰］），校正不了的標「聽不清」。台語段落轉錄品質差，沒有摘。
- 引用到文章前，請回放該時間碼再聽一次，確認逐字。

## 清單

| 檔案 | 影片 | 頻道 | 上傳日 | 長度 |
| --- | --- | --- | --- | --- |
| [01-金馬影展映後座談-2021.md](01-金馬影展映後座談-2021.md) | [2021 金馬影展映後座談｜魔法阿媽](https://www.youtube.com/watch?v=FY1nXM7H8Ac) | 金馬影展 TGHFF | 2021-11-17 | 17:35 |
| [02-影視聽中心-假鬼假怪-2021.md](02-影視聽中心-假鬼假怪-2021.md) | [假鬼假怪 EP.1 《魔法阿媽》｜王小棣](https://www.youtube.com/watch?v=H-0-AKphoFY) | 國家電影及視聽文化中心 | 2021-12-30 | 11:33 |
| [03-影視聽中心-聽聽影視聽-2021.md](03-影視聽中心-聽聽影視聽-2021.md) | [聽聽影視聽 EP1 魔法阿嬤重返大銀幕 Ft. 王小棣](https://www.youtube.com/watch?v=7V-z_qwUr4o) | 國家電影及視聽文化中心 | 2021-11-22 | 44:03 |
| [04-ETtoday-二十週年-2018.md](04-ETtoday-二十週年-2018.md) | [文英阿姨「生前影像」獨家曝光！王小棣淚憶《魔法阿媽》20周年](https://www.youtube.com/watch?v=iTigsMWYYUI) | ETtoday 星光雲 | 2018-04-03 | 11:06 |
| [05-ETtoday-豆豆本尊黃遠.md](05-ETtoday-豆豆本尊黃遠.md) | [《魔法阿媽》真有其人！豆豆本尊是金鐘視帝黃遠](https://www.youtube.com/watch?v=NXDRDVTkccw) | ETtoday 星光雲 | 2020-12-09 | 5:51 |
| [06-ETtoday-配音幕後-2021.md](06-ETtoday-配音幕後-2021.md) | [《魔法阿媽》文英阿姨珍貴畫面公開 王小棣談配音幕後](https://www.youtube.com/watch?v=VwdzXJTofHI) | ETtoday 星光雲 | 2021-12-01 | 4:03 |
| [07-ETtoday-豆豆小扁重聚-2018.md](07-ETtoday-豆豆小扁重聚-2018.md) | [《魔法阿媽》豆豆小扁駕到！與王小棣20年後相見歡](https://www.youtube.com/watch?v=T3ks5cNwTHI) | ETtoday 星光雲 | 2018-04-11 | 3:36 |
| [08-蘇格蘭台灣影展訪談-2022.md](08-蘇格蘭台灣影展訪談-2022.md) | [Grandma and Her Ghosts with Director Wang Shaudi](https://www.youtube.com/watch?v=ILlLDLlQbuM) | Taiwan Film Festival in Scotland | 2022-07-12 | 19:20 |
