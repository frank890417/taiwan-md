# 旅途母題磚的構思參考：Gemini 生成圖（2026-12-06）

十一張都是 Google Gemini（網頁版）生成的圖，**不是實物花磚，也不是《萬花磚》作品的一部分**。旅遊手冊頁首的花磚牆（一格一物）拿它們來構思構圖與畫法，計畫見 `reports/design-taiwan-travel-handbook-2026-12-06.md` §十八。最後的磚還是用程式畫（`lib/travel-tiles.mjs`；原則見 [DRAWING.md](../../../DRAWING.md) §八）。不上站，不上 /brand，不當識別素材用。

照圖畫的時候學它的構圖、粗細與畫法，不描它的形狀。

## 檔案

單片磚是 600 × 600 px WebP（從 Gemini 頁面上 1024 × 1024 的生成圖縮放）；兩面牆是 1456 × 720 px WebP（頁面上的生成圖就是這個尺寸，只轉格式）。都沒有調色。

| 檔名                        | 母題                                                   | 底釉     | 已知問題（照畫時不能抄）                                                                                                                                                              |
| --------------------------- | ------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `t01-breakfast.webp`        | 早餐：一盤切段的蛋餅、一杯插吸管的飲料、蔥花、一枝葉子 | 奶油黃   |                                                                                                                                                                                       |
| `t02-wall-6x3.webp`         | 6 × 3 整面牆，十八格各一物                             | 每格不同 | 交通卡的彩色色塊與感應符號接近真實票卡的卡面；電鍋外型接近真實家電款式；垃圾車、湯碗配板凳摺疊桌、天燈、溫泉、腳踏車五格沒有十字凸框；雨傘雨衣那格連角花、邊花都沒有                  |
| `t03-wall-title-panel.webp` | 6 × 3 牆，第二排中間留一塊素面奶油色面板               | 每格不同 | 同 t02 的交通卡；第二排中間三格的位置由面板與一張香爐＋芒果冰的雙圖磚分掉（面板約 1.6 格寬、雙圖磚約 1.3 格寬，疊 6 欄格線量的），豎線跟上下排對不齊；雨傘雨衣那格沒有角花、邊花      |
| `t04-sweet-potato.webp`     | 一條地瓜、四片心形葉、兩道捲鬚                         | 深青綠   |                                                                                                                                                                                       |
| `t05-tea-egg.webp`          | 一鍋茶葉蛋、八角、肉桂棒、三縷蒸氣、一枝茶葉           | 奶油白   | 奶油白底配奶油色凸框，十字框幾乎看不出來；鍋子畫成寫實的金屬漸層，不像色塊；蛋殼偏金黃，大理石紋不明顯                                                                                |
| `t06-trash-truck.webp`      | 垃圾車側面（黃車頭、白車斗）、三個音符、腳邊一叢小花   | 藍鵲     | prompt 寫黃色車身，圖裡只有車頭黃、車斗整個白；prompt 寫圓弧駕駛室，圖裡駕駛室是方的；車斗的板線細節多，偏插畫畫法                                                                    |
| `t07-lantern.webp`          | 一大一小兩盞天燈、星星、如意雲                         | 靛藍夜色 | 燈身用噴槍式漸層與光暈，燈身上的凸線很細                                                                                                                                              |
| `t08-hot-spring.webp`       | 石頭圍成的溫泉池、蒸氣、木桶、楓葉                     | 相思     | prompt 寫木桶放在石頭上，圖裡木桶泡在水邊；只有一道蒸氣；楓葉加木桶的組合整體偏日式溫泉（prompt 本來就這樣寫）                                                                        |
| `t09-drink.webp`            | 一杯珍珠奶茶、吸管、茉莉花枝                           | 九重葛   | prompt 寫平的封膜，圖裡畫成拱起、帶波浪邊的杯蓋；底釉偏暗的莓紅                                                                                                                       |
| `t10-transit.webp`          | 空白感應卡貼在閘門讀卡機上，後面一列捷運               | 紅磚     | 列車白車身配藍色腰帶，接近真實捷運車款的塗裝；讀卡機圓圈裡有一個卡片加波紋的感應圖示；列車與閘門都畫成斜透視（prompt 寫列車側面），閘門蓋到十字框的右下角；列車旁有一團來源不明的白煙 |
| `t11-umbrella.webp`         | 一把開著的傘、斜雨、連帽雨衣、香蕉葉                   | 苦楝     | prompt 寫雨衣掛著，圖裡雨衣像一個空的人形站著；底釉偏灰粉紫                                                                                                                           |

t04 到 t11 都沒有出現字、數字、簽名或商標，都沒有重生。t10 讀卡機上的卡片加波紋看起來是通用的感應圖示，沒有品牌字樣。

**單片磚共同**（t01、t04 到 t11）：四角都長成整朵四瓣花、四邊中點是三瓣花苞接藤蔓。t04 到 t11 的開頭寫的是 same corner quarter-flowers（四分之一朵花），圖裡卻是整朵，四片拼起來不會合成一朵。階梯十字凸框在 t04 到 t11 是開頭那句 same stepped cross-shaped frame 指定的。

## 怎麼生的

同一個 Gemini 對話裡連續生，只送文字（不上傳圖、不寫專案名或人名）。t01 到 t03 先生（12/06 21:59–22:02），t04 到 t11 接在同一個對話後面（存檔時間 22:17–22:25），一則一張。

### t01 早餐（第一則）

```text
Please generate an image of a single square ceramic majolica relief tile, the kind made in Japan in the 1920s and 1930s for houses and temples in Taiwan.

View: straight-on front view, the tile fills the whole square image edge to edge, no background, no perspective, no hands, no table.

Technique: every colour area is enclosed by a raised, tube-lined cream outline of one uniform, fairly bold thickness everywhere (like cloisonné). Outlines are clean closed shapes with smooth confident curves. Inside the outlines are glossy translucent glazes that pool slightly darker at the edges, with soft gradients inside each shape. Small details are made with colour blocks, not thin lines. Leaves are half light, half dark green with a midrib. The forms are large and overlap each other, painted by a skilled traditional artisan.

Layout: in each of the four corners a quarter of a four-petal flower (four tiles together make one whole flower), a small bud at the middle of each edge, and the central motif large in the middle, kept inside a cross-shaped area away from the corners.

Ground glaze: warm butter yellow.
Central motif: a Taiwanese breakfast: a folded egg crepe (dan bing) cut into thick slices on a small round plate, overlapped by a tall cup of soy milk sealed with a plastic film lid and a straw, a few spring onion pieces, and a small sprig of leaves.

No text, no letters, no numbers, no signature.
```

### t02 整面牆 6 × 3

```text
Same tile series, same technique, same corner quarter-flowers and edge buds, same uniform bold cream raised outlines.

Now generate a wide image of a whole wall of these tiles: 6 columns by 3 rows of square tiles set edge to edge with thin pale grout lines, straight-on front view, filling the whole image, no perspective, no room, no people. Like the cover of an illustrated travel guidebook made entirely of tiles: every tile is a different small scene of everyday life in Taiwan, and the ground glazes vary from tile to tile (deep teal green, warm butter yellow, Formosan blue magpie blue, deep bougainvillea magenta, warm red-brick terracotta, chinaberry lilac purple, deep acacia green), arranged so no two neighbours share a colour.

The eighteen central motifs, one per tile:
a cup of bubble milk tea with black pearls and a thick straw; an electric rice cooker with steam curling out; a small yellow garbage truck in side view with a few musical notes floating above it; a red plastic stool beside a small round folding table with a bowl of noodles; a glowing paper sky lantern rising among stars; a bamboo steamer of soup dumplings; a clay teapot with two small tea cups and tea leaves; a folded umbrella and a raincoat poncho with rain drops; skewers grilling over charcoal at a night market stall with a hanging light bulb; a railway lunch box with a chicken leg, an egg and pickles; a pair of blue-and-white rubber slippers; a bronze incense burner with three incense sticks and smoke; a bowl of shaved ice topped with mango cubes; a hot spring pool with steam among rocks and a maple leaf; a plain contactless transit card beside a small train in side view; a basket of tropical fruit with a pineapple and wax apples; a bicycle with a front basket of flowers; a pair of mahjong-free plain playing cards replaced by a fan and a cup of iced tea.

No text, no letters, no numbers, no signature, no logos.
```

（最後一個母題的寫法是主 session 打字時的筆誤，原樣保留；Gemini 畫成扇子與冰茶。）

### t03 留面板的牆

```text
Same tile series, same technique, same wall of tiles with thin pale grout lines, straight-on front view, no perspective.

Now a wider wall, 8 columns by 3 rows, like the cover of an illustrated travel guidebook. In the centre of the wall, the middle 2 columns of the middle row are replaced by one plain rectangular panel of smooth warm off-white paper-like glaze with a thin raised cream border and nothing on it, left empty for a title. All the other tiles keep the everyday-life-in-Taiwan motifs with varied ground glazes, no two neighbours the same colour: bubble milk tea, electric rice cooker with steam, small yellow garbage truck with musical notes, red plastic stool with a bowl of noodles, rising sky lantern, bamboo steamer of soup dumplings, clay teapot with tea cups, umbrella and raincoat in the rain, night-market skewers under a hanging bulb, railway lunch box, blue-and-white rubber slippers, incense burner with smoke, mango shaved ice, steaming hot spring among rocks, transit card with a small train, basket of pineapple and wax apples, bicycle with a basket of flowers, a folding fan with iced tea, a scooter with a helmet, a breakfast egg crepe with soy milk, a betel-free plain roadside fruit stand umbrella.

No text, no letters, no numbers, no signature, no logos. The central panel must stay completely blank.
```

（要的是 8 × 3，Gemini 生成 6 × 3。）

### t04 到 t11

每則的格式：

```text
Same tile series, same technique, same corner quarter-flowers and edge buds, same uniform bold cream raised outlines, same stepped cross-shaped frame around the centre. This time a single square tile again, straight-on front view, filling the whole image edge to edge. Start a completely new composition for this tile.

Ground glaze: {底釉}.
Central motif: {母題}

No text, no letters, no numbers, no signature, no logos.
```

| 檔名               | 底釉（Ground glaze）       | 母題（Central motif）                                                                                                                                                                                                   |
| ------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `t04-sweet-potato` | deep teal green            | one whole sweet potato lying diagonally, plump and gently curved, rosy purple-red skin with a few small eyes, one broken end showing golden-orange flesh, with two heart-shaped sweet potato leaves and a curling vine. |
| `t05-tea-egg`      | glossy creamy white        | a small round metal pot of marbled tea eggs simmering in dark tea, the eggs' cracked shells showing brown marbled patterns, one star anise and a cinnamon stick floating, steam curling up, with a sprig of tea leaves. |
| `t06-trash-truck`  | Formosan blue magpie blue  | a small yellow garbage truck in side view with a rounded cab and a white rear loader, a few musical notes floating above it, and a sprig of small flowers at its feet.                                                  |
| `t07-lantern`      | deep indigo night blue     | a glowing paper sky lantern rising, warm cream and pale yellow paper panels with a small flame inside, among small stars and curling clouds, with a second smaller lantern further away.                                |
| `t08-hot-spring`   | deep acacia green          | a steaming hot spring pool among rounded rocks, pale blue-green water, soft curls of steam, a small wooden bucket on a rock, and a maple sprig.                                                                         |
| `t09-drink`        | deep bougainvillea magenta | a tall cup of bubble milk tea with black tapioca pearls at the bottom, sealed with a plain film lid and a thick straw, beside a sprig of white jasmine flowers.                                                         |
| `t10-transit`      | warm red-brick terracotta  | a plain blank contactless card with nothing printed on it, held against the round reader of a metro fare gate, with a small train in side view passing behind.                                                          |
| `t11-umbrella`     | chinaberry lilac purple    | an open umbrella tilted against slanted rain drops, a hooded raincoat poncho hanging beside it, and a few broad banana leaves.                                                                                          |
