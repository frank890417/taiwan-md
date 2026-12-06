# 全站分享圖換成花磚版（2026-12-06）

## 起因

12/05 一篇 Threads 推薦文帶來單日一萬多人。主線轉來一張截圖：讀者在 X 上轉貼首頁（`taiwan.md/#cover-story`），預覽卡還是 3 月手做的那張：深綠底、台灣地形圖、「60+ articles · 12 topics · Bilingual · AI-native」。那時候站上確實只有六十幾篇、兩種語言；現在是 1,209 篇、13 種語言、82 位寫作者。數字畫死在像素裡，沒有產生器，九個月沒人回去改。

那張圖不只首頁在用。查 `SEO.astro` 之後發現，除了 `/brand`、日記、週報三種頁面有自己的圖，首頁、14 個分類頁、展廳、專題、工具頁，還有九個語言（es、fr、vi、id、pt、hi、ar、ru、de）的每一篇文章，全部退回這張。逐篇分享圖只有中、英、日、韓四語。

新舊對照：

- 舊：[og-tile-share-2026-12-06/old-taiwan-social.jpg](og-tile-share-2026-12-06/old-taiwan-social.jpg)
- 新：[../public/images/og/zh-TW.jpg](../public/images/og/zh-TW.jpg)（13 語在同一個資料夾，`{lang}.jpg`）

## 這次做了什麼

### 一張圖長什麼樣

照首頁深色版的做法：首頁那面花磚牆（`docs/brand/tile/hero-wall.mjs` 切的 `hero-wall.webp`，最下面一排完整，往上一排比一排淡）疊在首頁同一條漸層 `#0e2018 → #1a3c34` 上。牆從圖的正中間裁 1200 寬，只在左右外緣切到磚；垂直方向底部對齊整排磚，一排 104 px。

上面置中四層：標準字（`taiwanmd-lockup-dark.svg`，拿掉自帶底色）、首頁標語、一句說明、三個數字。文字都讀站上現成的 i18n（`home.hero.subtitle`、`home.hero.description`、`home.live.*`），13 語都有自己的字串，沒有退回英文的。阿拉伯文整張由右到左，數字維持西方數字並隔離方向，跟首頁 `formatCount` 同一支函式。

字只用 OFL 骨架層（v3 報告 §七之三）：拉丁語系的標語用 Newsreader，中日韓用思源宋體（Noto Serif TC／JP／KR），俄文 Noto Serif，印地文 Noto Serif Devanagari，阿拉伯文 Noto Naskh Arabic；說明與標籤用對應的 Noto Sans。justfont 不進這張圖。

### 數字從哪裡來

跟首頁「三個活數字」（`src/components/home/home-data.ts`）同一套定義：

| 數字   | 來源                                                                                      | 現在 | 圖上   |
| ------ | ----------------------------------------------------------------------------------------- | ---- | ------ |
| 文章   | `knowledge/{14 個分類資料夾}/*.md`，排除 `_` 開頭（與 dashboard 的 totalArticles 同規則） | 1209 | 1,200+ |
| 語言   | `src/config/languages.mjs` 的 `ENABLED_LANGUAGE_CODES`                                    | 13   | 13     |
| 寫作者 | `public/api/contributors.json` 的 `totals.contributors`（committed，每天刷新）            | 82   | 80+    |

圖上的數字無條件捨去：文章捨到百位、寫作者捨到十位，有捨掉才加「+」，語言數照實。理由有兩個。社群平台會把分享圖快取好幾天，精確值一發出去就過期；捨去之後的寫法在下一個級距之前都是真的。另外圖是 commit 進 git 的二進位檔，捨去後的值沒變就不重畫，13 張圖大約每長一百篇才換一次，不會每天膨脹 repo。資料檔讀不到的那一格就不畫，不放備援數字。

### 產生器與兩道閘門

`scripts/core/generate-default-og.mjs`。用 Playwright 先畫兩倍再縮回 1200×630，JPG 85（4:4:4）。產出 13 張 `public/images/og/{lang}.jpg`，英文那張同時覆寫 `public/images/taiwan-social.jpg`，因為 feed.xml、JSON-LD 的 logo、站外熱連結還指著這個檔名，一起換新。旁邊的 `manifest.json` 記這次的輸入數字、圖上數字與簽章（產生器本身、牆、標準字、各語文字的雜湊）。

寫檔前要過兩道閘門，任一不過就停：

1. 字體：用 Chrome DevTools Protocol 問每個文字元素實際用到哪些字。只要有一個不是載入的網頁字型，就表示退回了系統字（在 Mac 上會是 Hiragino、蘋方之類，看起來很正常），直接停。`document.fonts.check` 擋不住這種情形。
2. 對比：把文字藏起來再截一次底圖，量每個文字框底下最亮的 5%，跟文字實際顏色比，要 ≥ 4.5:1（graph.md）。這次 13 張最低 7.6:1（英文說明那行）。

每張 99–111 KB。逐張看過原尺寸與 600×315（社群平台實際顯示的大小），越南文、印尼文的標語較長，自動縮了字仍是一行。JPG 壓過之後釉面浮雕、台灣島那片磚都還在。

### 接到哪裡

- `src/components/SEO.astro`：在逐篇圖的判斷之後加一段。仍是預設值（沒傳自訂圖、也沒找到逐篇圖）時，換成 `/images/og/{lang}.jpg`，檔案不存在才留舊路徑。prop 的預設值沒改，它是「沒傳自訂圖」的判斷依據。
- `scripts/tools/refresh-data.sh` Step 10c：資料刷新每天早晚各跑一次，跑完產生器，捨去後的數字變了才重畫，產出跟那次刷新一起 commit。失敗不擋流程，圖保持上一版。
- `docs/semiont/ANATOMY.md` §資源地圖 A 表補一列。

本機開發伺服器實測（worktree，12/06）：

| 頁面                         | og:image                         |
| ---------------------------- | -------------------------------- |
| `/`、`/en/`、`/ja/`、`/ar/`  | `/images/og/{該語}.jpg`          |
| `/people/`、`/fr/people/`    | `/images/og/zh-TW.jpg`、`fr.jpg` |
| `/about/`                    | `/images/og/zh-TW.jpg`           |
| `/fr/people/yang-dechang`    | `/images/og/fr.jpg`              |
| `/de/people/yang-dechang`    | `/images/og/de.jpg`              |
| `/people/楊德昌`（有逐篇圖） | `/og-images/people/楊德昌.jpg`   |
| `/brand/`                    | `/brand/og.jpg`（不變）          |

### 部署要注意的一件事

`SEO.astro` 是全站共用模板。這次之後，除了有逐篇圖的中英日韓文章，幾乎每一頁 HTML 的 `og:image` 都變了，第一次部署會把這些 HTML 全部重傳一次。之後圖檔名固定，數字變了只換 13 張 JPG，HTML 不會再動。

## 版式討論：五個方向，預設圖維持 A

上線後哲宇想先看幾個不同方向。同一天晚上畫了五個中文版，並排在 `og-tile-share-2026-12-06/variants/montage-thumbnails.jpg`：

| 方向           | 做法                                                  |
| -------------- | ----------------------------------------------------- |
| A 底部淡入     | 現行版，跟首頁開場同一個畫面，文字置中，牆從底部淡入  |
| B 右側整面牆   | 左邊文字，右邊兩排半深色磚從右緣出血（v3 報告原版式） |
| C 一片亮磚     | 整面沉進夜色的牆，其中一格換成全彩的台灣島磚          |
| D 牆上的說明牌 | 整面牆，中間一塊對齊磚縫、7×3 片的綠釉面板放文字      |
| E 十三類磚帶   | 深色底，底部一整排 13 片彩色類別磚                    |

結論：預設圖維持 A。哲宇也喜歡 C（`variants/C-zh-TW.jpg`），而 C 的結構正好可以給分類頁用，見下一節。

畫這五張的腳本存在 `variants/og-variants.mjs`，用法寫在檔頭，字體與對比兩道閘門同正式產生器。

## 其他頁面要不要也套花磚

### 已經順便換掉的

九個沒有逐篇分享圖的語言（es、fr、vi、id、pt、hi、ar、ru、de），每一篇文章原本都退回那張「Bilingual」的舊圖，現在自動換成該語言的花磚預設圖。這是約 1,209 × 9 ≈ 10,900 頁，佔全站文章頁的七成。

### 分類頁（14 類 × 13 語 ＝ 182 張）

做法（提案，待哲宇看樣張）：用上面的 C。整面深色牆，亮起來的那一格換成該類的類別磚（`public/brand/tile/render/cat-{類}@2x.webp`，13 類都已燒好；about 沒有類別磚，用預設圖即可）。預設圖亮的是台灣島，分類卡亮的是那一類的磚，縮圖時也分得出是哪個分類。標語換成分類名稱與分類說明（`src/utils/categoryConfig.ts` 與 i18n）。

成本：程式約半天。182 張每張約 100 KB，若 commit 進 git 約 18 MB，所以分類卡上不放篇數（數字留給預設圖），畫一次之後只在分類名稱或磚改了才重畫。SEO.astro 要多一個分支，分類頁傳 `categorySlug` 就讀 `/images/og/category/{lang}/{類}.jpg`。部署時分類頁 HTML 重傳一次，量很小。

### 展廳、專題頁

展廳（`/halls/`）與專題（health、housing、income）頁數少，可以跟分類頁一起做，牆用 `hub-*.webp`。建議等分類頁做完、哲宇看過版式再接。

### 文章逐篇分享圖（v3 報告列 P2）

現行 `generate-og-images.mjs` v4 是平塗深綠底＋標題＋說明，四語各一張，在 CI 產（只有文章內容有變時才裝 Playwright），存在 gitignored 的 `public/og-images/`。改成花磚版的做法是把模板右側換成該類的類別磚放大出血、文字欄縮窄。

成本與風險：

- 改這支檔案就會換掉 CI 的 OG 快取鍵，全部逐篇圖重畫一次。v4 實測約 30 秒／2,754 張，現在四語約 4,800 張，CI 多一分鐘左右；部署時這 4,800 張圖全部重傳（約 0.4 GB），GitHub Actions 快取也換一份新的。
- 擴到 13 語：約 15,700 張，CI 產圖時間約變三倍，Cloudflare 檔案數從約 3.2 萬升到約 4.3 萬（上限 10 萬，搬遷報告 §風險已列）。
- 這支現在只載 Noto Serif TC／JP／KR，其他文字在 CI runner 上會退回系統的 Noto（install-deps 裝的），本機跑則會退回 Mac 系統字。要擴語言，得先把本支的字體閘門搬過去。
- 標題長度落差大（中文 20 字、德文 80 字元），版面要先做最長情況的壓力測試。

建議順序：分類頁 → 展廳／專題 → 逐篇圖改版（先四語，字體閘門搬好再擴 13 語）。

## 怎麼重畫

```bash
node scripts/core/generate-default-og.mjs          # 數字或模板有變才重畫
node scripts/core/generate-default-og.mjs --force  # 全部重畫
```

首頁牆（`hero-wall.webp`）重燒、標語改字、或產生器本身改了，簽章都會變，下一次資料刷新就會重畫。

_2026-12-06 · ⟨OG 花磚分享圖線⟩_
