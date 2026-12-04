# 紙紋（首頁四展廳那段的紙）

2026-12-04 20:0x 哲宇看首頁「展廳／認識台灣」那段：「這整個section 淡黃色我覺得沒有很好看 可以試試紙的材質（去找可以用的」。

- **來源**：ambientCG〈Paper 001〉，https://ambientcg.com/a/Paper001 ，下載 1K-JPG 版（2026-12-04）。
- **授權**：CC0 1.0（公眾領域），可商用、不用標示。這裡照樣寫出處，方便之後追。
- **做法**（`grain.mjs`）：顏色貼圖的明暗（紙纖維）× 法線貼圖打左上方的光（紙面起伏），輸出一張灰階、平均約 0.97 的圖（第一版 0.957；20:3x 哲宇「背景的紙材質淡30%」，離白色的距離乘 0.7） `public/brand/paper/paper-grain.webp`（1024 見方，可無縫重複）。網頁上用 `background-blend-mode: multiply` 疊在底色上，淺色、深色模式共用同一張。
- **用在**：`src/styles/home-bands.css` 的 `.home-band--paper`（整段）、`src/components/home/HallBook.astro` 的 `.book-cover-card`（花磚牆上的那張紙）。
- 一起比較過的 ambientCG〈Paper 006〉是牛皮紙，對讀字的底太深，沒用。

重做：

```bash
node docs/brand/paper/grain.mjs <Paper001_1K-JPG 解壓的資料夾> public/brand/paper/paper-grain.webp 2.4 0.7
```
