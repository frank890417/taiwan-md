# 《萬花磚》花磚產生器：版權聲明

**作品**：《萬花磚》（Myriad Tiles，英文名暫定），一套生成台灣花磚的演算法。用它為 Taiwan.md 燒出來的那一面花磚牆，叫《島嶼釉記》（Glazed Island Chronicles，英文名暫定）。

**作者**：吳哲宇（Che-Yu Wu），與 Taiwan.md 共生創作。

**版權**：© 2026 吳哲宇。在下方「使用範圍」內授權自由使用，範圍以外保留所有權利。

**版本**：v1.0，第一個概念版（2026-12-04），對應 Taiwan.md 識別系統 v3.0。

---

## 這是什麼

花磚是日治時期到戰後台灣民居常見的彩繪瓷磚。這組程式把花磚的做法寫成規則：每片磚的四個角各帶四分之一朵花，磚一片片拼起來，花才在交會處開成整朵。磚心的花樣、角花、釉色、燒製時的斑駁與積釉，由規則和種子決定，同一個模子換一種釉就是另一款。Taiwan.md 的標誌是其中一片，磚心是台灣本島。

島的輪廓與中央山脈由高程資料計算出來，沒有手描。花與葉由文法生成，沒有描摹實物磚。釉面用 three.js 渲染，預先燒成圖檔放在網站上。

## 創作意圖

花磚是台灣很重要的文化記憶。每片磚的顏色、樣態都不一樣，像立場不同的人，卻仍然能拼成一面很漂亮的牆。這組程式的用意，是讓更多人把知識和共同的記憶帶進 Taiwan.md：一片磚代表一段記憶，大家的記憶拼起來，就是我們集體記憶的花磚牆。這是第一個概念版，之後會繼續長、繼續變。請帶著同樣的善意使用它。

## 使用範圍

**可以直接用，不用另外問作者**：在 Taiwan.md 專案範圍內自由使用、修改、重新產生與發布。包括 taiwan.md 網站與各語言版本、Taiwan.md App、識別手冊、文件、社群貼文、活動與實體物料，以及貢獻者為 Taiwan.md 製作的東西。

**請先聯繫作者**：Taiwan.md 以外的使用，包括其他網站或專案、從 Taiwan.md fork 出去的專案、商業產品。聯繫方式：<https://cheyuwu.com>

使用時請保留這份聲明與作者署名。

## 涵蓋哪些檔案

- `docs/brand/tile/` 底下的程式碼：產生器（`build-*.mjs`）、共用函式庫（`lib/`）、渲染器（`r6/glaze.js`）、預先渲染（`bake.mjs`）與各輪樣張的產生器
- 用它們產生的花磚圖與資料：`public/brand/tile/`、`src/data/brand/tile.json`

Taiwan.md 其他部分的授權照根目錄 README：內容是 CC BY-SA 4.0，程式碼是 MIT。上面列的花磚程式與圖是例外，照這份聲明。

## 第三方

- three.js（MIT）：渲染時從 jsDelivr 載入，沒有收進 repo
- Playwright（Apache-2.0）：只在預先渲染時用
- 高程資料：Tilezen Terrain Tiles（AWS Open Data），來源含 SRTM（公有領域）等，致謝見 tilezen/joerd 的 attribution。擷取腳本在 `docs/brand/source/terrain/extract-terrain.py`

## 版本紀錄

- 2026-11-10：R1–R5 樣張。標誌是一片花磚，島是這片磚的主花。
- 2026-12-03：R6。可變主視覺、淺深兩套預設、20×8 花磚牆、three.js 釉面渲染。
- 2026-12-04：v1.0。釉色定案、正常燒製的瑕疵、預先渲染、/brand 識別手冊 v3。作品名定為《萬花磚》與《島嶼釉記》。

---

## English summary

**Myriad Tiles** (working title) is an algorithm by **Che-Yu Wu (吳哲宇)**, co-created with Taiwan.md, that generates Taiwanese majolica-style tiles: each tile carries a quarter flower in every corner, so the flowers bloom whole only where four tiles meet. The tile wall it fires for Taiwan.md is **Glazed Island Chronicles** (working title). Version 1.0, first concept version, 4 December 2026.

© 2026 Che-Yu Wu. Free to use, modify, regenerate and publish **within the Taiwan.md project** (its website in every language, app, brand guidelines, documentation, social posts, events, physical materials, and anything contributors make for Taiwan.md). Any use outside Taiwan.md, including other websites or projects, forks of Taiwan.md and commercial products, needs the author's permission first: <https://cheyuwu.com>. Please keep this notice and the author credit.

This notice covers the code under `docs/brand/tile/` and the tile images and data it generates (`public/brand/tile/`, `src/data/brand/tile.json`). These are an exception to the repository's MIT (code) and CC BY-SA 4.0 (content) licences.
