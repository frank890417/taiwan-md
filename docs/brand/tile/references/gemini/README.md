# 主題磚的構思參考：Gemini 生成圖（2026-12-04）

十三張都是 Google Gemini（網頁版）生成的圖，**不是實物花磚，也不是《萬花磚》作品的一部分**。主題磚第三輪拿它們來構思構圖與畫法，最後的磚還是用 `lib/ornament.mjs` 一筆一筆畫、配色只用釉色的深淺（見 [DRAWING.md](../../DRAWING.md) §八、§九）。不上 /brand，不當識別素材用。

- 12/04 17:1x 哲宇：「你也用gemini產圖來輔助你構思」。
- 17:3x 他看了這十三張：「我傻眼生圖的花磚也太好看🤣🥺😹🥹」「你參考Gemini大幅度優化我們的花磚設計」。
- 17:5x 他要把這十三張存起來當參考：「Gemini的也存起來作爲參考（當然我覺得還是要以演算法為主，未來才能演化」。

**以演算法為主**：磚是程式畫的，換題材、換釉、換框、整面牆一起長，都是改程式就能重來；生成圖只能看，不能演化。照圖畫的時候學它的構圖、粗細與畫法，不描它的形狀。

## 檔案

600 × 600 px WebP，從生成的原圖縮放，沒有調色。

| 檔名              | 主題 | 底釉   | 已知問題（照畫時不能抄）       |
| ----------------- | ---- | ------ | ------------------------------ |
| `history.webp`    | 歷史 | 紅磚   | 卷軸的畫上冒出一個假字         |
| `geography.webp`  | 地理 | 相思   |                                |
| `culture.webp`    | 文化 | 九重葛 |                                |
| `food.webp`       | 美食 | 奶油黃 |                                |
| `art.webp`        | 藝術 | 九重葛 |                                |
| `music.webp`      | 音樂 | 九重葛 |                                |
| `technology.webp` | 科技 | 苦楝   |                                |
| `nature.webp`     | 自然 | 相思   |                                |
| `people.webp`     | 人物 | 藍鵲   | 側臉是生成的，不是任何真實人物 |
| `society.webp`    | 社會 | 藍鵲   |                                |
| `economy.webp`    | 經濟 | 苦楝   |                                |
| `lifestyle.webp`  | 生活 | 奶油黃 | 機車外型接近真實車款           |
| `politics.webp`   | 政治 | 紅磚   |                                |

## 怎麼生的

同一個 Gemini 對話裡連續生，只送文字（不上傳圖、不寫專案名或人名）。第一則寫清楚技法，之後每則只換底釉與母題，整套才像同一個系列。第一則（美食）：

```text
Please generate an image of a single square ceramic majolica relief tile, the kind made in Japan in the 1920s and 1930s for houses and temples in Taiwan.

View: straight-on front view, the tile fills the whole square image edge to edge, no background, no perspective, no hands, no table.

Technique: every colour area is enclosed by a raised, tube-lined cream outline of one uniform, fairly bold thickness everywhere (like cloisonné). Outlines are clean closed shapes with smooth confident curves. Inside the outlines are glossy translucent glazes that pool slightly darker at the edges, with soft gradients inside each shape. Small details are made with colour blocks, not thin lines. Leaves are half light, half dark green with a midrib. The forms are large and overlap each other, painted by a skilled traditional artisan.

Layout: in each of the four corners a quarter of a four-petal flower (four tiles together make one whole flower), a small bud at the middle of each edge, and the central motif large in the middle, kept inside a cross-shaped area away from the corners.

Ground glaze: warm butter yellow.
Central motif: a pineapple, a peach and two bananas piled together; the pineapple overlaps the peach, the bananas curve across the bottom, two peach leaves on top.

No text, no letters, no numbers, no signature.
```

之後每一則的格式：

```text
Same tile series, same technique, same corner quarter-flowers and edge buds, same uniform bold cream raised outlines. Start a completely new composition for this tile.

Ground glaze: {底釉}.
Central motif: {母題}

No text, no letters, no numbers, no signature.
```

| 主題 | 底釉（Ground glaze）       | 母題（Central motif）                                                                                                                                                                                                       |
| ---- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 音樂 | deep bougainvillea magenta | a Taiwanese yueqin (round-bodied moon lute with a short neck and tuning pegs) tied with a pink silk ribbon bow, and a sprig of plum blossoms crossing behind it.                                                            |
| 政治 | warm red-brick terracotta  | a ballot box seen from the front, with a ballot paper being dropped into its slot, decorated like a lacquered casket, with a sprig of plum blossoms and a ribbon. The ballot paper is blank.                                |
| 社會 | Formosan blue magpie blue  | six small stylised people holding hands in a ring, seen from above like a garland, each figure a simple rounded shape in a different glaze colour, with leaves and small flowers between them. The figures have no faces.   |
| 歷史 | warm red-brick terracotta  | a half-unrolled hand scroll with jade end knobs, showing a small blue-green mountain landscape painting, tied with a silk cord and tassel, with a sprig of plum blossoms. The scroll painting has no writing.               |
| 地理 | deep acacia green          | a tall mountain peak like Yushan made of stacked contour bands, from teal at the foot to pale cream snow at the top, with auspicious clouds curling around its waist, a winding river at the foot and two small pine trees. |
| 文化 | deep bougainvillea magenta | a small traditional Taiwanese temple seen from the front, with curved swallowtail ridge roofs in teal tiles, red pillars, a pair of red lanterns, and plum blossoms on both sides.                                          |
| 藝術 | deep bougainvillea magenta | a wooden painter's palette with a thumb hole and glossy dabs of paint, two bamboo-handled brushes crossed behind it, and a small flower sprig.                                                                              |
| 科技 | chinaberry lilac purple    | a square microchip like a lacquered box with gold pins on all four sides and an inlaid die in the centre, with a spray of moth orchids (phalaenopsis) curving around it.                                                    |
| 自然 | deep acacia green          | a white Formosan lily in full bloom seen from the front, six pointed petals with faint purple streaks, two buds and long slender leaves.                                                                                    |
| 人物 | Formosan blue magpie blue  | an oval cameo brooch with a beaded gold frame, a cream relief profile of a woman with her hair in a bun and a small flower in her hair, a pink ribbon bow on top and laurel sprigs on both sides. Not a real person.        |
| 經濟 | chinaberry lilac purple    | three overlapping old round bronze coins with square holes, tied with a red cord into a knot with a tassel, with a pair of leaves behind. The coins carry only ornaments, no characters.                                    |
| 生活 | warm butter yellow         | a classic step-through scooter in side view, glossy teal body, round headlight, spoked wheels, a woven front basket full of market greens and a few flowers, a small ribbon.                                                |

生成圖裡的框（階梯十字凸框、八瓣角花、帶葉子的邊花）是 Gemini 自己長出來的，prompt 只寫了「四角四分之一朵花、四邊中點小花苞」。
