# /timeline 改版設計報告

> 2026-12-08 ｜ EVOLVE Mode 4（思考 → 發散 → 報告 → 實作）｜ 分支 `claude/timeline-redesign-37d590`
>
> 哲宇原話（主線轉達）：「派一個 fable semiont 用視覺看過 https://taiwan.md/timeline/ 頁面，讓他指揮 opus 軍團徹底升級 UI/UX、資訊架構、文章 block 用模組，還有補足那些沒有的縮圖，還有根據識別手冊也完整融入改版，參考我們首頁的改版經驗。」
>
> 本報告先於任何實作 commit。合進 main 之前停下來，等哲宇看過。

## 〇、先講結論

時間軸頁從 2026-07-16 那一版到現在沒動過，站上其他地方已經換成花磚識別、紙與墨、文章列帶縮圖。這頁還停在深棕色塊、每個時代一個代表色、沒圖的大卡用一個大字頂著。

這次要做五件事：

1. **頁面骨架換成一本年表冊**：歷史花磚牆封面加紙卡 → 八個時代的總覽（先給全貌）→ 八章 → 收尾。桌機左側放常駐的時代目錄。
2. **每章的區塊全部換成站上既有的模組**：關鍵時刻用文內年表模組的樣式，文章用共用文章卡（大卡帶封面、列表帶小縮圖），人物改成帶頭像的小卡。
3. **補縮圖**：這頁引用 87 篇文章，70 篇沒有封面，12 篇主幹文章全缺。分三層補，補不到的位置一律用分類花磚，不再出現大字佔位。
4. **對齊識別手冊**：色碼全部走 `--id-*`，拿掉八個時代色，直角細線，數字用等寬字，章號用襯線大數字。
5. **補齊七個語言的內容**：時代資料目前只有六語，越南文、印尼文、葡萄牙文、印地文、阿拉伯文、俄文、德文的時間軸頁上，時代標題、導言、四十條事件全是中文。

## 一、我看到的問題

用 Playwright 拍了正式站（1440 與 390 兩個寬度整頁、八個時代分段、頂部與底部特寫），另外實際點了時代導覽。截圖在 `reports/assets/timeline-redesign-2026-12-08/before/`。

| #   | 問題                                                                                                                                                                                                             | 證據                                                                            |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | **開頭跟全站對不上。** 頁首是深棕純色塊（寫死 `#26201a`）加白字，沒有花磚。首頁是沉進夜色的花磚牆，旅遊手冊是彩色花磚牆上放紙卡，主題頁是同色系牆加紙卡。                                                        | `before-crop-top-1440.webp`、`ref/ref-home-top.webp`、`ref/ref-travel-top.webp` |
| 2   | **看不到全貌。** 進頁面只有一排八顆膠囊鈕，沒有任何地方告訴讀者八個時代各有多長、哪一段最久。要知道得一路捲到底。                                                                                                | `before-full-1440.webp`                                                         |
| 3   | **主幹文章的大卡沒有圖。** 12 篇主幹文章全部沒有封面，卡片右側是淡色塊上一個大字（「史」「荷」「鄭」「清」「日」「二」「戒」「台」「太」）。                                                                     | `before-postwar-1440.webp`、`before-austronesian-1440.webp`                     |
| 4   | **文章列沒有縮圖。** 「這個時代的文章」兩欄列表只有分類標籤、狀態標籤、標題、一行描述。首頁書頁與旅遊手冊的同類列表已經有小方縮圖（有封面用封面，沒有用分類花磚）。                                              | `before-contemporary-1440.webp`、`ref/ref-travel-top.webp`                      |
| 5   | **人物只有名字。** 「這個時代的臉」是一排純文字膠囊，26 位人物沒有一張臉。                                                                                                                                       | `before-japanese-1440.webp`                                                     |
| 6   | **四個區塊是模板裡手刻的。** 關鍵時刻年表、人物膠囊、沙漠提示、收尾的統計與按鈕都寫在 604 行的模板裡，樣式各自為政。站上已經有文內年表模組（`.tw-timeline`，全站載入），這頁沒用。                               | `src/templates/timeline.template.astro`                                         |
| 7   | **八個時代色當介面色用。** 每個時代一個代表色，拿來做膠囊、區段底色的淡漸層、左側直線、右上角的大編號。識別手冊規定介面色只有紙、墨、臺灣青與九重葛，分類靠編號、圖示與照片分辨，不靠顏色。                      | `before-full-1440.webp`；手冊條文 `src/i18n/brand-zh-TW.ts:302-310`             |
| 8   | **寫死色碼、圓角與陰影。** 模板裡 5 處寫死色碼（`#26201a`、`#8a6d3b`、`#1a3c34`、`#64748b`），9 處 `rounded-` 或 `shadow-`，完全沒有用到 `--id-*`。深色模式靠 Tailwind 的 `dark:` 逐處補。                       | 同上                                                                            |
| 9   | **每章長得一樣。** 八章都是同一套五層直排（標題、人物、年表、大卡、列表），從頭捲到尾像一份排版過的清單。桌機寬度沒被用到，內容擠在左邊一欄。                                                                    | `before-full-1440.webp`                                                         |
| 10  | **手機版太長。** 390 寬整頁 23,688 px，約 28 個螢幕。大卡與列表在手機上每篇都佔一大塊。                                                                                                                          | `before-full-390.webp`                                                          |
| 11  | **頂端黏住的東西太高。** 導覽列加時代膠囊列：桌機 130 px（語言提示條沒關時 174 px），手機 113 px（沒關時 153 px，佔 844 高螢幕的 18%）。                                                                         | `before-click-chip5-1440.webp`、`before-click-chip5-390.webp`                   |
| 12  | **七個語言的頁面內容是中文。** `timeline-eras.json` 的 136 個多語欄位只有 zh-TW、en、ja、ko、es、fr。其他七語退回中文。正式站 `/de/timeline/`、`/vi/timeline/`、`/ar/timeline/` 的章節標題都是「島的第一批人」。 | `curl https://taiwan.md/de/timeline/`；`src/data/timeline-eras.json`            |
| 13  | **收尾是寫死的深綠色塊。** 終章統計與三顆按鈕放在 `#1a3c34` 的色塊上，緊接著頁尾的花磚條與深色頁尾，三層深色疊在一起。                                                                                           | `before-crop-bottom-1440.webp`                                                  |

互動實測（`reports/assets/timeline-redesign-2026-12-08/interact.mjs`）：點第五顆膠囊會跳到日治時期，網址變成 `#japanese`，膠囊正確標成目前位置，章節標題沒有被黏住的列遮到。這部分沒壞，改版時保留同樣的錨點與行為。

### 縮圖清點

用腳本逐篇讀 `knowledge/` 的 frontmatter（清點腳本的結果附在第六節）：

- 這頁引用 87 篇不重複的文章，**70 篇沒有 `image`**。
- 12 篇主幹文章全部沒有。
- 26 位人物有 23 位沒有（有的三位：莫那·魯道、馬英九、蔡英文）。
- 沒封面的 70 篇裡，內文已經有圖、可以直接升成封面的只有 2 篇（台南市、蓬萊米，兩篇都是外連 Wikimedia 的圖，要先入庫）。

## 二、三個方向與取捨

| 方向                     | 做法                                                                               | 好處                                                         | 代價                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| **甲、年表冊（選這個）** | 維持一頁到底。封面、總覽、八章、收尾。桌機左側常駐目錄，章內改兩欄，區塊全換模組。 | 網址與錨點不變；一路捲完四百年的閱讀感保留；所有內容預設可見 | 頁面仍然長，要靠列表變緊、桌機兩欄來縮                                                                    |
| 乙、總覽加八個分頁       | `/timeline` 只放總覽，每個時代一頁（`/timeline/qing/` 等）。                       | 每頁短；每個時代有自己的網址可以分享與被搜尋                 | 13 語 × 8 頁 = 104 個新頁面檔，超過 50 檔的線；一路讀下來的敘事被切斷；首頁、展廳貳、既有外連都要改指向   |
| 丙、等比例橫向時間軸     | 一條可以橫向拖的時間軸，事件照年份落點。                                           | 比例最直觀                                                   | 哲宇說過「橫向滾動都不是一個好的 UI UX」；手機難用；07-16 已經否決過（AI 讀不到落點）；文章入口退到第二層 |

選甲。丙的優點（看得到比例）用總覽段的比例條補上，那條是靜態的 HTML 加 CSS，不用拖也不用 JS。乙留作後續：如果之後想讓每個時代有自己的分享網址，可以在甲的基礎上再拆。

### 對 07-16 否決項的回應

| 當時否決                 | 當時的理由       | 這次                                                                                                                             |
| ------------------------ | ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 每個時代配歷史圖片       | 圖片覆蓋率太低   | 覆蓋率現在還是低（17／87）。這次的做法是把圖補起來，而且每章的圖就用主幹文章的封面，不另外找八張「時代圖」。補不到的用分類花磚。 |
| 人物頭像                 | 同上             | 同上。23 位人物的肖像列在第二層補圖。                                                                                            |
| 等比例時間軸             | 手機與 AI 可讀性 | 只在總覽段放一條靜態比例條，旁邊有文字列出每段年數。                                                                             |
| 同時期世界對照、捲動敘事 | 範圍太大、可讀性 | 維持否決。                                                                                                                       |

## 三、新的資訊架構

```
封面        歷史花磚牆 ＋ 紙卡（小標、頁名、一句話、8 個時代・40 個關鍵時刻・89 篇文章）
序          兩句話：這條軸怎麼讀、史觀出處（連到〈臺灣島史觀〉）
總覽        「1624 年以來的四百年，清治佔了一半以上」
            比例條（八段，照年數）＋ 八列時代索引（編號、年份、名稱、慣稱、年數、小縮圖）
─────────────────────────────────────────────
第 01–08 章（每章同一套零件，桌機兩欄）
  章首      大編號 ＋ 年份（等寬字）＋ 標題 ＋ 慣稱 ＋ 一條墨線
  左欄      導言
  右欄      關鍵時刻（年表模組）
  整欄      從這篇讀起（主幹文章大卡，帶封面）
  整欄      這個時代的臉（頭像小卡，有才出現）
  整欄      這個時代的文章（兩欄列表，帶小縮圖）
─────────────────────────────────────────────
收尾        三個數字 ＋ 一段話 ＋ 三個連結（寫文章、看歷史分類、看地圖）
頁尾        全站頁尾（已有花磚條，不另加）
```

跟現在的差別：

- **多了總覽**。讀者第一屏之後就知道有八段、各多長、點哪裡跳過去。
- **章內順序調整**。現在是標題 → 人物 → 年表 → 大卡 → 列表。改成標題與導言 → 年表 → 大卡 → 人物 → 列表：先知道發生了什麼，再選一篇開始讀，再看是哪些人，最後是其餘文章。
- **拿掉「這一章還薄」的提示框**。八個時代的資料裡都沒有這個欄位，模板裡那一段是從沒被畫出來的死碼。
- **導覽移到左側**（桌機）。頂端少一條 66 px 的黏住列。手機維持頂端一排可橫捲的錨點鈕，跟旅遊手冊同一個做法。
- **時代的 id 不變**（`austronesian`、`age-of-sail`、`tungning`、`qing`、`japanese`、`postwar`、`democratization`、`contemporary`）。首頁展廳貳、既有外連、JSON-LD 都靠它。

## 四、版面與互動

### 封面

- 牆用 `public/brand/tile/render/hub-history.webp`（歷史主題的同色系牆，卷軸・紅磚），跟主題頁頁首同一個做法：牆重複鋪滿、高度取整數排、切在磚縫上。
- 牆上放一張紙卡：等寬小字的小標（`FROM PREHISTORY TO TODAY`）、頁名（沿用 `hero-title`，正式站會套日星宋體）、一句副標、一行數字。文字只放在紙上，不壓在牆上。
- 深色模式：牆不換圖，降一點亮度與彩度（跟頁尾花磚條同一個寫法）；紙卡走 `--id-paper`。
- 手機：牆縮成兩排磚，紙卡往下蓋住半排。

### 總覽

- 標題說重點：「1624 年以來的四百年，清治佔了一半以上」（1683–1895 共 212 年，佔 1624 到今年的 52.7%）。
- 一條比例條：1624 到今年照年數分七段，最前面一小段代表史前，用斷線記號表示不照比例。每段標編號，滑過或聚焦時整段變臺灣青。這條是裝飾性的對照，`aria-hidden`；資訊在下面的列表。
- 八列索引（`<ol>`）：編號、年份、名稱、慣稱、年數（「212 年」）、主幹文章的小縮圖。整列可點，跳到那一章。桌機排成兩欄四列，手機一欄。
- 不做捲動動畫，不做展開收合。

### 章

- 版心用 `--container-wide`（1560），左側目錄 200 px，內容區 12 欄格線。
- 章首照識別手冊的章首樣式：Newsreader 的大編號（`clamp(4rem, 9vw, 9.5rem)`，行高 0.78）、等寬字年份、宋體標題、底下一條 1 px 墨線。
- 章與章之間不換底色，靠大編號、墨線與留白分段；總覽與收尾兩段用 `--id-paper-2` 的色帶。不用時代色。（原本想讓單雙數章交替底色，但左側有常駐目錄，色帶只會鋪到內容欄邊緣，切口不好看，改掉。）
- 導言欄寬控制在中文 28–38 字一行。
- 關鍵時刻：年份欄用等寬字，事件名是連結（有對應文章時），說明一行。
- 主幹文章大卡：用文章卡的 `premium` 樣式（封面在上）。兩篇時並排；只有一篇的章，大卡佔左半，右半放人物或文章列，讓各章的排法不完全一樣。
- 人物：56 px 方形頭像加名字，直角，1 px 線。沒有肖像的用人物分類磚。
- 文章列：桌機兩欄，手機一欄；每列 48 px 小方縮圖、標題、一行描述。狀態標籤保留。

### 導覽

- 桌機（≥1024）：左側常駐目錄，八項，「01 史前與南島起源」這種格式；目前所在的章標成 `aria-current="location"`。
- 手機與平板：封面下方一排黏住的錨點鈕，可橫捲，高度壓到 44 px 的觸控區。目前所在的鈕自動捲進可見範圍（只捲那一排自己，**不用 `scrollIntoView`**，07-16 修過這個會把整頁往上拉的問題）。
- 沒有 JS 時是普通的錨點連結。
- 進度條拿掉（左側目錄已經標出位置）。

### 頁面長度

手機整頁目標從 23,688 px 降到 19,000 px 以下（約少兩成），做法是文章列變緊、大卡在手機改成圖在上的緊湊版。所有內容維持預設可見，不用「展開更多」收起來，這一點跟「縮短頁面」有衝突，我選保留可見。桌機因為加了封面圖與總覽，不設縮短目標，只要求不比現在長超過一成。

### 深色模式與右到左

- 顏色全部用 `--id-*`，深色模式自動切換，不再逐處寫 `dark:`。
- class 名不用 `card` 字樣（`dark-polish.css` 會對含 `card` 的 class 在深色模式鋪半透明底）。
- 方向全部用邏輯屬性（`inline-start`／`inline-end`、`margin-inline`、`padding-inline`）。阿拉伯文頁的目錄在右側。封面牆容器固定 `direction: ltr`，牆不鏡像。
- `scripts/tools/check-rtl-safe-css.sh` 的檢查清單目前沒有時間軸的檔案，這次把新檔案加進去。

## 五、模組對照

| 現在（模板內手刻）                                        | 換成                                                                                                                                                                                                                                                                                                                          | 檔案                                                                      |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `PageHero`（深棕純色）                                    | 新元件：歷史花磚牆加紙卡（寫法照 `category-hub.template.astro` 的 `.hub-band` 與 `HallBook.astro` 的封面）                                                                                                                                                                                                                    | `src/components/timeline/TimelineCover.astro`                             |
| 沒有                                                      | 新元件：比例條加八列索引；起訖年沿用 `home-data.ts` 的 `getEraBand()`，不另外算                                                                                                                                                                                                                                               | `src/components/timeline/TimelineOverview.astro`                          |
| `#era-bar` 膠囊列與進度條                                 | 新元件：桌機側邊目錄、手機錨點列（結構照 `TravelToc.astro`）                                                                                                                                                                                                                                                                  | `src/components/timeline/TimelineToc.astro`                               |
| 章首（浮水印編號、年份、標題、導言）                      | 新元件：識別手冊的章首樣式                                                                                                                                                                                                                                                                                                    | `src/components/timeline/TimelineChapter.astro`                           |
| `ol.era-events`（手刻格線）                               | 文內年表模組的 HTML 結構與 class（`.tw-timeline`、`.tw-timeline-item`、`-year`、`-node`、`-title`、`-desc`，樣式在全站載入的 `article-modules.css`）。由元件自己輸出同一套結構，不經 `renderVizBlock()`：那支會把整格文字跳脫，40 條事件裡 35 條的連結放不進去。年份欄寬在頁面層放寬（模組預設 3.6em，「約 3 萬年前」會擠到） | 同上                                                                      |
| 沙漠提示 `aside`                                          | 刪掉（死碼，資料裡沒有任何一個時代用到）                                                                                                                                                                                                                                                                                      | —                                                                         |
| 主幹文章 `ArticleCard density="detailed"`，沒圖時大字佔位 | `ArticleCard density="premium"`（封面在上的大卡），`coverImage` 一定有值：文章封面，沒有就給分類花磚 512 版                                                                                                                                                                                                                   | `src/components/timeline/TimelineAnchors.astro`、`TimelineArticles.astro` |
| 文章列 `ArticleCard density="row"`，沒有縮圖              | 同一個 `ArticleCard`，加 `rowThumb` 與 `rowThumbIsTile`                                                                                                                                                                                                                                                                       | 同上                                                                      |
| 縮圖規則（首頁與旅遊各抄一份）                            | 抽成共用函式：有封面且有 160 px 縮圖版就用，否則用分類花磚 256 版。這次只給時間軸用，首頁與旅遊那兩份之後再換過來                                                                                                                                                                                                             | `src/utils/article-thumb.ts`                                              |
| `.figure-chip`（純文字膠囊）                              | 新元件：頭像小卡（方形縮圖加名字）                                                                                                                                                                                                                                                                                            | `src/components/timeline/TimelineFigures.astro`                           |
| 終章深綠色塊                                              | 紙底、三個等寬字數字、文字連結，併進模板                                                                                                                                                                                                                                                                                      | `src/templates/timeline.template.astro`                                   |
| 模板內 `<style>` 與 Tailwind 寫死色                       | 頁面層的變數與格線                                                                                                                                                                                                                                                                                                            | `src/styles/timeline.css`                                                 |

外層的 `.timeline-page` class 保留：`dark-polish.css` 有一批深色模式的文章卡補丁掛在它底下。

**譯文頁的圖。** 譯文卡片讀的是譯文檔自己的 `image` 欄位，沒有自動退回中文原文的機制。這次只在中文原文補封面，模板取圖時先看本語言的文章、沒有就用中文原文的封面，改一處，13 語的時間軸頁就都有圖。把封面四欄抄到 12 語譯文檔（`lang-sync/bump-source-sha.py --apply --zh-list`，11/19 第一批補封面時的做法）會動到八百多個檔，而且翻譯產線每幾分鐘往 main 寫一次，這一步不放進這個分支，列為後續，由哲宇決定要不要做、誰做。在那之前，譯文的文章頁本身與其他列表頁上，這些文章仍然沒有封面。譯文是否過期是看內文雜湊，frontmatter 加封面不會讓譯文被標成要重翻。

## 六、縮圖補齊

### 規則

站上 11/19 已經做過一批補封面（`reports/cover-image-health-2026-11-19.md`），工具與踩過的坑都在。這次照同一條路走，不另造工具。

- **工具**：`python3 scripts/tools/cover-ingest.py --manifest <清單> --apply`。它會對 Commons API 再核一次授權與作者、檢查尺寸與比例、自己下載（Wikimedia 只放行標準寬度的縮圖，被限流時最長等四分鐘）、交給 `image-ingest.mjs` 清 EXIF 與 GPS、轉 WebP、壓到 600 KB 以內，最後寫 frontmatter 四欄（`image`、`imageCredit`、`imageLicense`、`imageSource`）。
- **授權**：只收 CC BY、CC BY-SA、CC0、公有領域、政府資料開放授權（OGDL-Taiwan-1.0）。只有 GFDL 的、自訂 Attribution 模板的、合理使用的都不收。以 Commons API 回的授權欄為準。
- **尺寸與比例**：原圖寬度 ≥ 800，比例 0.75–2.5。直幅肖像過不了就換主題（故居、紀念館、手稿、跟這個人直接相關的建築），不硬裁。
- **挑圖是判斷，不是搜尋**。第一批落地後又撤掉 6 張，原因是圖跟文章對不上（全藍的拖鞋、加了特效的船、攝於別的事件現場）。這次每張候選圖我都親眼看過才放進清單，看三件事：畫面是不是這篇文章在講的東西、年代與地點對不對、放在卡片上裁切後主體還在不在。
- **在世人物**：只用授權清楚、公開場合的本人照片。政治人物不挑帶競選或對立場面的畫面。找不到合適的就留空，用人物分類磚。
- **只改 frontmatter，不動正文**。pre-commit 會對每個被碰到的檔跑一次格式化；沒整理過的文章第一次被碰到，正文會被重排，12 語譯文就被判成要重翻。70 篇裡量過，會被動到正文的有兩篇：〈荷西明鄭時期〉與〈蓬萊米〉。**這兩篇這次不碰**，用分類磚。這是 11/19 報告第九節留給哲宇的待決事項（預設選項是先不碰）。所以這次最多補 68 篇。
- **不補 `## 圖片來源` 段**：補這段要動正文。封面的作者、授權、來源連結會顯示在文章頁的圖說裡。
- 入庫後跑 `node scripts/tools/article-thumbs.mjs` 產生 160 px 縮圖並一起 commit（這支不在 build 流程裡）。
- 只動 `knowledge/` 的中文原文與 `public/article-images/`，不動 `src/content/`。
- **預期補得到幾張**：第一批 96 篇裡落地 33 篇。這次是從頭找圖，議題類與近代人物會有一部分找不到授權清楚又對題的圖。我不設張數目標，找不到的照實留空。

### 分三層，停在任何一層頁面都完整

| 層  | 內容     | 篇數 | 版面上的位置           | 沒補到時           |
| --- | -------- | ---- | ---------------------- | ------------------ |
| 一  | 主幹文章 | 12   | 每章的大卡、總覽的縮圖 | 歷史或社會分類花磚 |
| 二  | 人物     | 23   | 頭像小卡               | 人物分類花磚       |
| 三  | 其餘文章 | 35   | 文章列的小縮圖         | 各分類花磚         |

合計 70 篇，扣掉上面說的兩篇，最多動 68 個 `knowledge/` 檔案（每檔加四行 frontmatter）。這超過 50 檔的線。任務明講要「補足那些沒有的縮圖」，內容是加欄位、不改內文，我照做，在這裡寫明數字，合併前回報實際補了幾張、哪幾張。

### 第一層的找圖方向

實際用哪一張，以子代理在 Commons 查到、我看過授權頁的為準；落地後把每張的來源與授權回填到本節最後的附表。

| 主幹文章           | 方向                                       |
| ------------------ | ------------------------------------------ |
| 史前時代與原住民   | 卑南遺址月形石柱，或八仙洞遺址             |
| 荷西明鄭時期       | 這次不碰（格式化會動到正文），用歷史分類磚 |
| 熱蘭遮城           | 十七世紀的熱蘭遮城圖                       |
| 鄭成功             | 鄭成功畫像（清代或日治摹本）               |
| 東寧王國           | 臺南孔廟或赤崁樓，或東寧時期相關古地圖     |
| 清治時期           | 康熙臺灣輿圖，或清代臺灣府城圖             |
| 日治時期           | 日治時期的臺灣總督府舊照                   |
| 二二八事件         | 1947 年專賣局臺北分局前的照片，或同年版畫  |
| 戒嚴時期           | 景美看守所，或戒嚴時期的公文書影           |
| 台灣民主轉型       | 野百合學運現場，或中正紀念堂廣場           |
| 太陽花學運         | 2014 年立法院議場內外                      |
| 台灣同婚與性別平權 | 2019 年 5 月立法院外，或同志遊行           |

### 沒封面的 70 篇

主幹（12）：史前時代與原住民、荷西明鄭時期、熱蘭遮城、鄭成功、東寧王國、清治時期、日治時期、二二八事件、戒嚴時期、台灣民主轉型、太陽花學運、台灣同婚與性別平權。

人物（23）：朱一貴、郁永河、劉銘傳、馬偕、史溫侯、蔣渭水、八田與一、杜聰明、賴和、鄧雨賢、陳澄波、蔣中正、孫運璿、陳映真、三毛、郭金發、李登輝、鄭南榕、施明德、呂秀蓮、陳菊、陳水扁、賴清德。

其餘（35）：台灣原住民族歷史與正名運動、福爾摩沙、台灣島嶼博物學、台灣海洋貿易史、西班牙北台灣十六年、台南市、虱目魚粥、蚵仔煎、清法戰爭、羅發號事件與卓杞篤、19世紀的樟腦戰爭、乙未之役、日治時期臺灣社會運動、蓬萊米、日治時期文學、國民政府遷台與戰後重建、台灣白色恐怖、台灣眷村歷史、十大建設、退出聯合國、美麗島事件、心戰、外省人、台灣民歌運動、民主化、野百合學運、台灣選舉與政黨政治、臺灣前途決議文、民主制度、台灣轉型正義、台海危機與兩岸關係發展、赤燭遊戲、滅火器樂團、台灣媒體與新聞自由、台灣環境運動史。

### 附表：實際入庫的圖

70 篇補了 64 篇：63 張新入庫，〈虱目魚粥〉沿用〈台灣早餐文化〉已入庫的同一張。六位子代理在 Commons 找了 186 張候選，授權、寬度、比例先用腳本過硬規定；每批排成樣張（附方形裁切預覽），我逐張看過才定稿。選圖理由逐張寫在 `reports/assets/timeline-redesign-2026-12-08/media/picks.json`。

看圖時改掉的幾類：

- **同一張圖只給一篇。** 自由時代總編輯室給〈台灣民主轉型〉（文章開場就是那裡），〈鄭南榕〉改用紀念館外觀；孔廟大成殿給〈東寧王國〉，〈台南市〉改用黃昏的赤崁樓；景美第一法庭內景給〈美麗島事件〉，〈戒嚴時期〉用戒嚴佈告、〈民主化〉用法庭外觀。
- **人物封面要在小方縮圖裡認得出人。** 就職典禮、演講側背照都換成正面照；本人照片過不了比例或太小的，用跟他直接相關的東西（史溫侯用以他命名的藍腹鷴，陳澄波用他的〈淡水夕照〉）。
- **文章立場與封面要一致。** 〈八田與一〉持批判立場，不用銅像，用 1929 年他向總督簡報的工作照；〈羅發號事件〉不用把族人稱作海盜的 Harper's 版畫；〈台灣原住民族正名運動〉選 16 族代表的合照，不選總統為主角的道歉儀式照。
- **沒補的 6 篇：** 陳映真、郭金發、赤燭遊戲（Commons 沒有合規的圖）；三毛（唯一對題的 Telde 故居照大半是馬路）；荷西明鄭時期、蓬萊米（pre-commit 的 prettier 會動到正文，見 11/19 報告 §九）。這 6 篇維持分類花磚。
- **在世政治人物的場合再看一次原尺寸。** 〈台灣選舉與政黨政治〉原選 2020 年宜蘭廟裡開票照，原尺寸看得到計票板上某位候選人領先，改用 2000 年選舉公報（五組候選人並列）。
- **蔣中正的縮圖**改成從上緣裁切；`article-thumbs.mjs` 預設的 attention 裁切會切掉頭。〈八田與一〉的縮圖同理改成從左緣裁（他站在畫面最左）。之後有人用 `--force` 重產縮圖，這兩張要再手動處理一次。

| 文章                               | 檔名                                                           | 作者                                  | 授權            | 來源                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------- | -------------------------------------------------------------- | ------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Art/日治時期文學                   | `taiwan-minpao-display-sin-hong-choon-2017.webp`               | 寺人孟子                              | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E8%8A%B3%E6%98%A5%E8%8C%B6%E8%A1%8C%E5%85%A7%E5%B1%95%E7%A4%BA%E7%9A%84%E8%87%BA%E7%81%A3%E6%B0%91%E5%A0%B1.jpg)                                                                                                                                                                           |
| Food/虱目魚粥                      | `taiwan-breakfast-tainan-milkfish-congee.webp`                 | Sin-siōng                             | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E8%87%BA%E5%8D%97%E9%A3%B2%E9%A3%9F_%E8%99%B1%E7%9B%AE%E9%AD%9A%E9%B9%B9%E7%B2%A5.jpg)                                                                                                                                                                                                              |
| Food/蚵仔煎                        | `oyster-omelette-liuhe-night-market-2015.webp`                 | Chi-Hung Lin                          | CC BY-SA 2.0    | [Commons](https://commons.wikimedia.org/wiki/File:Oyster_omelette_closeup_in_Liouho_Night_Market.jpg)                                                                                                                                                                                                                                                  |
| Geography/台南市                   | `chihkan-tower-tainan-dusk-2018.webp`                          | Kdm852                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Chihkan_Tower,_Tainan_at_dusk.jpg)                                                                                                                                                                                                                                                                   |
| History/19世紀的樟腦戰爭           | `great-camphor-tree-stopel-1898.webp`                          | Karl Theodor Stöpel                   | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Great_Camphor_tree_1898.jpg)                                                                                                                                                                                                                                                                         |
| History/乙未之役                   | `yellow-tiger-flag-national-taiwan-museum-2018.webp`           | 林高志                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Flag_of_the_Republic_of_Formosa_in_National_Taiwan_Museum_20180123.jpg)                                                                                                                                                                                                                              |
| History/二二八事件                 | `terrible-inspection-huang-rong-can-1947.webp`                 | 黃榮燦（署名力軍）                    | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:228_by_Li_Jun.jpg)                                                                                                                                                                                                                                                                                   |
| History/十大建設                   | `north-link-railway-opening-train-1980.webp`                   | 行政院新聞局                          | CC BY 4.0       | [Commons](https://commons.wikimedia.org/wiki/File:%E5%8C%97%E8%BF%B4%E9%90%B5%E8%B7%AF%E9%80%9A%E8%BB%8ADR2700%E5%9E%8B%E6%9F%B4%E6%B2%B9%E8%BB%8A%E6%96%BC%E5%8D%97%E8%81%96%E6%B9%96%E7%AB%99.jpg)                                                                                                                                                   |
| History/台海危機與兩岸關係發展     | `uss-independence-taiwan-strait-crisis-1996.webp`              | U.S. Navy                             | Public domain   | [Commons](<https://commons.wikimedia.org/wiki/File:USS_Independence_(CV-62)_underway_at_sea_on_10_March_1996.jpeg>)                                                                                                                                                                                                                                    |
| History/台灣原住民族歷史與正名運動 | `indigenous-16-peoples-representatives-2014.webp`              | 中華民國總統府                        | CC BY 2.0       | [Commons](<https://commons.wikimedia.org/wiki/File:103%E5%B9%B48%E6%9C%881%E6%97%A5_%E9%A6%AC%E8%8B%B1%E4%B9%9D%E7%B8%BD%E7%B5%B1%E6%8E%A5%E8%A6%8B%E5%85%A8%E5%9C%8B%E5%8E%9F%E4%BD%8F%E6%B0%91%E6%97%8F16%E6%97%8F%E4%BB%A3%E8%A1%A8%E5%8F%8A%E5%8E%9F%E4%BD%8F%E6%B0%91%E6%97%8F%E7%B1%8D%E7%AB%8B%E6%B3%95%E5%A7%94%E5%93%A1_(14614053520).jpg>)   |
| History/台灣民主轉型               | `freedom-era-weekly-editor-office-2026.webp`                   | Dy0ykidd                              | CC BY 4.0       | [Commons](https://commons.wikimedia.org/wiki/File:%E8%87%AA%E7%94%B1%E6%99%82%E4%BB%A3%E7%B8%BD%E7%B7%A8%E8%BC%AF%E5%AE%A4.jpg)                                                                                                                                                                                                                        |
| History/台灣海洋貿易史             | `taijiang-dutch-port-de-vera.webp`                             | Pedro de Vera                         | Public domain   | [Commons](<https://commons.wikimedia.org/wiki/File:Description_of_the_Dutch_port_on_Formosa_Island_(Taiwan),_drawing_1626.jpg>)                                                                                                                                                                                                                        |
| History/台灣白色恐怖               | `white-terror-judgment-document-1953.webp`                     | 中華民國政府                          | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Archived_document_judgement_white_terror_Taiwan_1953.jpg)                                                                                                                                                                                                                                            |
| History/台灣眷村歷史               | `xianguang-second-village-guishan-2008.webp`                   | Ignooor                               | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E6%A1%83%E5%9C%92%E7%B8%A3%E9%BE%9C%E5%B1%B1%E9%84%89%E6%86%B2%E5%85%89%E4%BA%8C%E6%9D%91.JPG)                                                                                                                                                                                                      |
| History/台灣轉型正義               | `tsai-kun-lin-press-conference-2014.webp`                      | 美國之音 張永泰                       | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E6%94%BF%E6%B2%BB%E5%8F%97%E9%9B%A3%E8%80%85%E8%94%A1%E7%84%9C%E9%9C%96_20140623.jpg)                                                                                                                                                                                                               |
| History/台灣選舉與政黨政治         | `presidential-election-bulletin-2000.webp`                     | 臺灣省臺北縣選舉委員會                | Public domain   | [Commons](<https://commons.wikimedia.org/wiki/File:Public_announcement_papers_of_Presidential_Election_of_Republic_of_China_(Taiwan)_2000.jpg>)                                                                                                                                                                                                        |
| History/史前時代與原住民           | `baxian-caves-changbin-2011.webp`                              | Bernard Gagnon                        | CC BY-SA 3.0    | [Commons](https://commons.wikimedia.org/wiki/File:Bashian_Caves_01.jpg)                                                                                                                                                                                                                                                                                |
| History/國民政府遷台與戰後重建     | `land-reform-acts-display-2021.webp`                           | Solomon203                            | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Land_for_tilling_20210313.jpg)                                                                                                                                                                                                                                                                       |
| History/心戰                       | `kinmen-beishan-broadcasting-wall-2013.webp`                   | Mnb                                   | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E9%87%91%E9%96%80%E5%8C%97%E5%B1%B1%E6%92%AD%E9%9F%B3%E7%AB%99.jpg)                                                                                                                                                                                                                                 |
| History/戒嚴時期                   | `martial-law-proclamation-1949.webp`                           | 臺灣省政府、臺灣省警備總司令部        | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Martial_law_order_taiwan_may_1949.jpg)                                                                                                                                                                                                                                                               |
| History/日治時期                   | `government-general-building-taihoku.webp`                     | 臺灣教育會（《臺灣寫真大觀》）        | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Government-General_Building_in_Taihoku.jpg)                                                                                                                                                                                                                                                          |
| History/日治時期臺灣社會運動       | `police-law-incident-badges-2019.webp`                         | 寺人孟子                              | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E6%B2%BB%E8%AD%A6%E4%BA%8B%E4%BB%B6%E5%85%A5%E7%8D%84%E6%AD%A3%E7%BE%A9%E7%AB%A0%E8%88%87%E5%87%BA%E7%8D%84%E7%B4%80%E5%BF%B5%E7%AB%A0.jpg)                                                                                                                                                         |
| History/東寧王國                   | `tainan-confucius-temple-dacheng-hall-2017.webp`               | Nick-D                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Exterior_of_Tainan_Confucius_Temple_in_November_2017.jpg)                                                                                                                                                                                                                                            |
| History/民主化                     | `jingmei-first-court-exterior-2021.webp`                       | 人人生來平等                          | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E6%99%AF%E7%BE%8E%E4%BA%BA%E6%AC%8A%E6%96%87%E5%8C%96%E5%9C%92%E5%8D%80%E8%AD%A6%E5%82%99%E7%B8%BD%E5%8F%B8%E4%BB%A4%E9%83%A8%E8%BB%8D%E6%B3%95%E8%99%95%E7%AC%AC%E4%B8%80%E6%B3%95%E5%BA%AD%E5%A4%96%E9%83%A8-1.jpg)                                                                               |
| History/清治時期                   | `taiwan-dili-tu-kangxi-map-section.webp`                       | 佚名（清康熙年間）                    | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Taiwan_di_li_tu.jpg)                                                                                                                                                                                                                                                                                 |
| History/清法戰爭                   | `la-galissonniere-bombards-keelung-1887.webp`                  | Charles-Lucien Huard                  | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:La_Galissonniere_at_Keelung.jpg)                                                                                                                                                                                                                                                                     |
| History/熱蘭遮城                   | `fort-zeelandia-vingboons-1635.webp`                           | Johannes Vingboons                    | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Zeelandia_from_Dutch.jpg)                                                                                                                                                                                                                                                                            |
| History/福爾摩沙                   | `formosans-dapper-1670.webp`                                   | Olfert Dapper                         | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Formosans.jpg)                                                                                                                                                                                                                                                                                       |
| History/羅發號事件與卓杞篤         | `rover-case-south-formosa-map-legendre-1869.webp`              | Charles W. Le Gendre                  | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Notes_of_travel_in_Formosa_1869.jpg)                                                                                                                                                                                                                                                                 |
| History/美麗島事件                 | `jingmei-first-court-bench-2023.webp`                          | 吳蕙宇                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E7%AC%AC%E4%B8%80%E6%B3%95%E5%BA%AD01.jpg)                                                                                                                                                                                                                                                          |
| History/臺灣前途決議文             | `lin-cho-shui-voa-2012.webp`                                   | 美國之音 張永泰                       | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E5%8F%B0%E7%81%A3%E6%96%B0%E7%A4%BE%E6%9C%83%E6%99%BA%E5%BA%AB%E9%A1%A7%E5%95%8F%E6%9E%97%E6%BF%81%E6%B0%B4.jpg)                                                                                                                                                                                    |
| History/西班牙北台灣十六年         | `fort-santo-domingo-tamsui-2017.webp`                          | Sdfery                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E7%B4%85%E6%AF%9B%E5%9F%8E%E4%B9%8B%E7%BE%8E.jpg)                                                                                                                                                                                                                                                   |
| History/退出聯合國                 | `un-general-assembly-hall-2011.webp`                           | Basil D Soufi                         | CC BY-SA 3.0    | [Commons](<https://commons.wikimedia.org/wiki/File:United_Nations_General_Assembly_Hall_(3).jpg>)                                                                                                                                                                                                                                                      |
| Music/台灣民歌運動                 | `tamkang-palace-style-classrooms-2025.webp`                    | 阿道                                  | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Tamkang_University_Chinese_Palace-style_Classrooms_04_20250804.jpg)                                                                                                                                                                                                                                  |
| Music/滅火器樂團                   | `fire-ex-sam-yang-new-year-concert-2017.webp`                  | 總統府                                | CC BY 2.0       | [Commons](<https://commons.wikimedia.org/wiki/File:01.01_%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B106%E5%B9%B4%E5%85%83%E6%97%A6%E7%B8%BD%E7%B5%B1%E5%BA%9C%E5%8D%87%E6%97%97%E9%9F%B3%E6%A8%82%E6%9C%83%E4%B8%AD,%E6%BB%85%E7%81%AB%E5%99%A8%E6%A8%82%E5%9C%98%E4%B8%BB%E5%94%B1%E6%A5%8A%E5%A4%A7%E6%AD%A3%E7%9A%84%E6%BC%94%E5%87%BA_(31977417766).jpg>) |
| Nature/台灣島嶼博物學              | `formosan-landlocked-salmon-cijiawan-2018.webp`                | Kyo chen                              | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E6%B0%B4%E6%B3%A2%E5%85%89%E5%BD%B1%E4%B8%AD%E7%9A%84%E6%AB%BB%E8%8A%B1%E9%89%A4%E5%90%BB%E9%AE%AD.jpg)                                                                                                                                                                                             |
| Nature/台灣環境運動史              | `anti-nuclear-march-pregnant-mothers-1995.webp`                | 陳裕琪                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:1995.9.3_%E5%85%A8%E5%9C%8B%E5%8F%8D%E6%A0%B8%E5%A4%A7%E9%81%8A%E8%A1%8C_%E5%A4%A7%E8%82%9A%E5%AD%90%E9%9A%8A.jpg)                                                                                                                                                                                   |
| People/八田與一                    | `hatta-yoichi-briefing-ishizuka-wushantou-1929.webp`           | 佚名（來源：ncpi.ntmofa.gov.tw）      | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Governor-General_Ishizuka_visits_Wushantou_and_received_a_briefing_on_the_progress_of_construction_of_Kanan_Irrigation_System.jpg)                                                                                                                                                                   |
| People/劉銘傳                      | `liu-mingchuan-bust-daqian-pavilion-2024.webp`                 | 阿道                                  | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Bust_of_Liu_Mingchuan_in_Da_Qian_Pavilion_20240401.jpg)                                                                                                                                                                                                                                              |
| People/史溫侯                      | `swinhoes-pheasant-male-daxueshan-2014.webp`                   | Charles Lam                           | CC BY-SA 2.0    | [Commons](<https://commons.wikimedia.org/wiki/File:Lophura_swinhoii,_male,_Daxueshan,_Taichung,_Taiwan_(12576730894).jpg>)                                                                                                                                                                                                                             |
| People/呂秀蓮                      | `annette-lu-maritime-forum-legislative-yuan-2013.webp`         | 美國之音 張永泰                       | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E5%89%8D%E5%89%AF%E7%B8%BD%E7%B5%B1%E5%91%82%E7%A7%80%E8%93%AE.jpg)                                                                                                                                                                                                                                 |
| People/孫運璿                      | `sun-yun-suan-chongqing-south-road-residence-2015.webp`        | Leeilan54                             | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%AE%9C%E8%98%AD-%E5%AD%AB%E9%81%8B%E7%92%BF%E9%87%8D%E6%85%B6%E5%8D%97%E8%B7%AF%E5%AF%93%E6%89%80.jpg)                                                                                                                                                                                   |
| People/施明德                      | `shih-ming-teh-election-review-forum-2014.webp`                | 美國之音 張永泰                       | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Shih_Ming-teh_20141201.jpg)                                                                                                                                                                                                                                                                          |
| People/朱一貴                      | `yamuliao-xingan-temple-neimen-2022.webp`                      | Pbdragonwang                          | CC BY-SA 4.0    | [Commons](<https://commons.wikimedia.org/wiki/File:%E9%B4%A8%E6%AF%8D%E5%AF%AE%E8%88%88%E5%AE%89%E5%AE%AE_(cropped).jpg>)                                                                                                                                                                                                                              |
| People/李登輝                      | `lee-teng-hui-taipei-mayor-shuiyuan-road-inspection-1979.webp` | 台灣新生報                            | OGDL-Taiwan-1.0 | [Commons](https://commons.wikimedia.org/wiki/File:%E8%87%BA%E5%8C%97%E5%B8%82%E9%95%B7%E6%9D%8E%E7%99%BB%E8%BC%9D%E5%B7%A1%E8%A6%96%E6%B0%B4%E6%BA%90%E5%BF%AB%E9%80%9F%E9%81%93%E8%B7%AF%E5%B7%A5%E7%A8%8B_01.jpg)                                                                                                                                    |
| People/杜聰明                      | `tu-tsung-ming-chiang-wei-shui-medical-students.webp`          | 佚名（文化部國家文化記憶庫）          | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E8%94%A3%E6%B8%AD%E6%B0%B4%E8%88%87%E6%9D%9C%E8%81%B0%E6%98%8E%E7%AD%89%E4%BA%BA.jpg)                                                                                                                                                                                                               |
| People/蔣中正                      | `chiang-kai-shek-official-portrait.webp`                       | 佚名                                  | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Chiang_Kai-shek%EF%BC%88%E8%94%A3%E4%B8%AD%E6%AD%A3%EF%BC%89.jpg)                                                                                                                                                                                                                                    |
| People/蔣渭水                      | `chiang-wei-shui-portrait-1922.webp`                           | 佚名                                  | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Chiang_Wei-shui_photo.jpg)                                                                                                                                                                                                                                                                           |
| People/賴和                        | `lai-ho-public-order-police-law-incident-release.webp`         | 吳慶堂／旭周寫真館（賴和紀念館提供）  | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E6%B2%BB%E8%AD%A6%E4%BA%8B%E4%BB%B6%E5%87%BA%E7%8D%84%E7%B4%80%E5%BF%B5%E7%85%A7.jpg)                                                                                                                                                                                                               |
| People/賴清德                      | `lai-ching-te-order-of-sun-yat-sen-2024.webp`                  | 中華民國總統府                        | CC BY 4.0       | [Commons](https://commons.wikimedia.org/wiki/File:%E8%B3%B4%E6%B8%85%E5%BE%B7%E4%B8%AD%E5%B1%B1%E5%8B%B3%E7%AB%A0_1.jpg)                                                                                                                                                                                                                               |
| People/郁永河                      | `longfenggu-geothermal-beitou-2017.webp`                       | 寺人孟子                              | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E9%BE%8D%E9%B3%B3%E8%B0%B7%E5%9C%B0%E7%86%B1%E6%99%AF%E8%A7%80%E5%8D%80.jpg)                                                                                                                                                                                                                        |
| People/鄧雨賢                      | `teng-yu-hsien-bust-longtan-lake-2016.webp`                    | Outlookxp                             | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E9%BE%8D%E6%BD%AD%E5%A4%A7%E6%B1%A0_%E9%84%A7%E9%9B%A8%E8%B3%A2%E8%83%B8%E5%83%8F_20160417.jpg)                                                                                                                                                                                                     |
| People/鄭南榕                      | `nylon-cheng-liberty-foundation-building-2009.webp`            | MiNe                                  | CC BY 2.0       | [Commons](<https://commons.wikimedia.org/wiki/File:%E9%84%AD%E5%8D%97%E6%A6%95%E7%B4%80%E5%BF%B5%E6%9C%83%E9%A4%A8_MiNe-KissX_103-5082RG_(3415446310).jpg>)                                                                                                                                                                                            |
| People/鄭成功                      | `zeelandia-surrender-koxinga-tent-1675.webp`                   | Jan van Baden                         | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:Surrender_of_Zeelandia.jpg)                                                                                                                                                                                                                                                                          |
| People/陳水扁                      | `chen-shui-bian-228-memorial-speech-2008.webp`                 | davidreid                             | CC BY-SA 2.0    | [Commons](<https://commons.wikimedia.org/wiki/File:Taiwan_President_Chen_Shui-bian_(%E9%99%B3%E6%B0%B4%E6%89%81%E7%B8%BD%E7%B5%B1)_giving_a_speech_at_the_228_Memorial_in_Taipei.jpg>)                                                                                                                                                                 |
| People/陳澄波                      | `chen-cheng-po-sunset-in-tamsui.webp`                          | 陳澄波                                | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E3%80%8A%E6%B7%A1%E6%B0%B4%E5%A4%95%E7%85%A7%E3%80%8B%E9%99%B3%E6%BE%84%E6%B3%A2.jpg)                                                                                                                                                                                                               |
| People/陳菊                        | `chen-chu-national-human-rights-commission-opening-2020.webp`  | 中華民國總統府（攝影：Wang Yu Ching） | CC BY 2.0       | [Commons](https://commons.wikimedia.org/wiki/File:Chen_Chu_at_the_opening_ceremony_of_National_Human_Rights_Commission_at_Control_Yuan_20200801.jpg)                                                                                                                                                                                                   |
| People/馬偕                        | `george-leslie-mackay-portrait.webp`                           | 佚名                                  | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E9%A6%AC%E5%81%95%E7%89%A7%E5%B8%AB%E7%85%A7%E7%89%87.jpg)                                                                                                                                                                                                                                          |
| Society/台灣同婚與性別平權         | `same-sex-marriage-bill-rainbow-flag-2019.webp`                | 葉又嘉                                | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:%E5%8F%B0%E7%81%A3%E5%90%8C%E5%A9%9A%E6%B3%95%E6%A1%88.jpg)                                                                                                                                                                                                                                          |
| Society/台灣媒體與新聞自由         | `ctv-auricon-news-film-camera-2015.webp`                       | Solomon203                            | CC BY-SA 4.0    | [Commons](https://commons.wikimedia.org/wiki/File:Bach_Auricon_PRO-600_Special_of_China_TV_20150912_1.jpg)                                                                                                                                                                                                                                             |
| Society/外省人                     | `tachen-evacuees-arrive-keelung-1955.webp`                     | 行政院新聞局                          | Public domain   | [Commons](https://commons.wikimedia.org/wiki/File:%E7%BE%A9%E8%83%9E%E6%8A%B5%E5%8F%B0%E5%A4%A7%E9%99%B3%E5%B3%B6%E6%92%A4%E9%80%80.jpg)                                                                                                                                                                                                               |
| Society/太陽花學運                 | `sunflower-occupied-legislative-chamber-2014.webp`             | 美國之音（Voice of America）          | Public domain   | [Commons](<https://commons.wikimedia.org/wiki/File:Occupy_Taiwan_Legislature_by_VOA_(1).jpg>)                                                                                                                                                                                                                                                          |
| Society/民主制度                   | `presidential-office-judicial-yuan-aerial-2005.webp`           | Allen Timothy Chang                   | CC BY-SA 3.0    | [Commons](https://commons.wikimedia.org/wiki/File:Presidential_Building_and_Judicial_Yuan_Building_20050702.jpg)                                                                                                                                                                                                                                       |
| Society/野百合學運                 | `wild-lily-students-cks-square-1990.webp`                      | 台灣新生報                            | OGDL-Taiwan-1.0 | [Commons](https://commons.wikimedia.org/wiki/File:%E5%BE%9E%E4%BA%8C%E6%9C%88%E6%94%BF%E7%88%AD%E5%88%B0%E4%B8%89%E6%9C%88%E5%AD%B8%E9%81%8B_01.jpg)                                                                                                                                                                                                   |

共 64 篇。

## 七、識別手冊落地點

| 手冊條文                                                 | 這頁怎麼做                                                                                                                        |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 介面色只用 `--id-*`；面積比例紙 70、紙次 12、墨 12、青 5 | 模板與新元件不出現寫死色碼。臺灣青只用在連結、目前位置、比例條的聚焦段                                                            |
| 釉色與類別色不上介面                                     | **八個時代色從介面拿掉**。`timeline-eras.json` 的 `color` 欄位保留不刪（首頁或之後的資料圖可能用到），模板不再讀                  |
| 九重葛一頁一處                                           | 這頁不用                                                                                                                          |
| 標誌與文字放在素色底上；牆切在磚縫、高度整數排           | 封面文字全部在紙卡上                                                                                                              |
| 直角、細線、留白；卡片 8 px、標籤 16 px；卡片不加陰影    | 新元件的圓角只有 0、8、16 三種，不加陰影。紙卡照主題頁與首頁的既成做法（2 px 圓角加淡投影），這一項跟條文不同，沿用哲宇看過的版本 |
| 章首：大章號、標題、1 px 墨線；數字用等寬字              | 章首與所有年份、年數、統計數字                                                                                                    |
| 字體                                                     | 頁面自己載 Newsreader 與 IBM Plex Mono（跟 `/brand`、`/travel`、`/data` 同一行 link）。中文標題走全站掛鉤，不借別頁的外層 class   |
| 版心：列表、資料、時間軸歸在 wide                        | `--container-wide`                                                                                                                |
| 花磚牆不進文章內文；文章卡不放花磚                       | 牆只在封面。沒有封面的文章用單片分類磚當縮圖，這是首頁書頁與旅遊手冊已經上線的做法                                                |
| 頁尾已有一排磚                                           | 收尾段不再加磚                                                                                                                    |
| 狀態色不能只靠顏色                                       | 文章的狀態標籤沿用 `ArticleCard` 的圖示加文字                                                                                     |

拿掉時代色是這次最大的視覺改變。如果哲宇看了覺得太素，退路是只在總覽的比例條上放回八個色（當資料色用，旁邊有文字標籤），介面其他地方仍然不用。

## 八、多語

- **時代資料補七語**（vi、id、pt、hi、ar、ru、de）：136 個欄位（8 個時代的標題、慣稱、導言、年份標示；40 條事件的年份、名稱、說明；26 個人名；提示文字）。每個語言一個子代理，各自寫一份補丁檔，不直接改 `timeline-eras.json`；由一支腳本合併。翻譯照各語言的 `docs/` 翻譯規範與主權用詞表。
- **不改既有欄位的型別**。`timeline-eras.json` 有三個讀取端：這支模板、首頁的 `getEraBand()`、iOS App（`apps/ios/App/Model/Era.swift`，解不開時整條時間軸靜默消失）。這次只在既有的多語物件裡加語言鍵，不改名、不把字串改成物件、`color` 欄位留著。
- **翻譯與審稿分開**：每份補丁由另一個乾淨脈絡的子代理對照英文與中文審一遍（用詞、年份、專名、主權相關措辭）。
- **機器閘門**：合併腳本同時是檢查腳本，確認每個多語欄位 13 語齊全、沒有空字串、非中日韓語言的欄位裡沒有漢字（專名括注除外）。
- **新增的介面字串**（13 語都要有）：

  | 鍵                       | zh-TW                                      | en                                                                  |
  | ------------------------ | ------------------------------------------ | ------------------------------------------------------------------- |
  | `timeline.overviewLabel` | 八個時代                                   | Eight eras                                                          |
  | `timeline.overviewTitle` | 1624 年以來的四百年，清治佔了一半以上      | Since 1624, Qing rule accounts for more than half of four centuries |
  | `timeline.overviewNote`  | 橫條長度照年數畫。史前沒有起點，不照比例。 | Bar length follows the number of years. Prehistory is not to scale. |
  | `timeline.durationYears` | {n} 年                                     | {n} years                                                           |
  | `timeline.tocLabel`      | 時代                                       | Eras                                                                |

- **驗收**：13 語各自 build 出來的頁面，章節標題不得出現中文（zh-TW、ja 除外）；跑 `check:ui-lang`、`check:tmpl-lang`、`check:rendered-lang`（ar 與其餘新補的六語）。

## 九、分工

Fable 負責規劃、派工、看圖驗收；實作交給 Opus 子代理，每個一件事、乾淨脈絡、互不改同一個檔。

### 第一波（同時進行，檔案互不重疊）

| 代號  | 做什麼                                                                                                                    | 只能動的檔案                                                                                                                     | 驗收                                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| L1    | 封面與總覽                                                                                                                | `src/components/timeline/TimelineCover.astro`、`TimelineOverview.astro`                                                          | 元件能單獨被引入；沒有寫死色碼；邏輯屬性；比例條的段寬由資料算出                                   |
| L2    | 導覽（桌機側邊目錄、手機錨點列、目前位置標示）                                                                            | `src/components/timeline/TimelineToc.astro`                                                                                      | 沒有 JS 時是錨點；不用 `scrollIntoView`；`check:sticky` 過                                         |
| L3    | 章首、導言、關鍵時刻、提示                                                                                                | `src/components/timeline/TimelineChapter.astro`                                                                                  | 年表用 `.tw-timeline` 結構；章 id 不變                                                             |
| L4    | 文章大卡、文章列、人物小卡、共用縮圖函式                                                                                  | `src/components/timeline/TimelineAnchors.astro`、`TimelineArticles.astro`、`TimelineFigures.astro`、`src/utils/article-thumb.ts` | 每張卡都有圖或磚；譯文頁取得到中文原文的封面                                                       |
| U1    | 新增五個介面字串，13 語                                                                                                   | `src/i18n/timeline.ts`                                                                                                           | 13 語齊全；`check:ui-lang` 過                                                                      |
| D1–D7 | 時代資料翻成七語，一語一個                                                                                                | `reports/assets/timeline-redesign-2026-12-08/i18n/eras.<lang>.json`（補丁檔）                                                    | 136 欄齊全；專名與年份對得上英文版                                                                 |
| I1–I6 | 找圖：每個子代理約 12 篇，在 Commons 找候選、用 API 查授權與尺寸，寫成 `cover-ingest.py` 的清單格式（每篇可列兩三個候選） | `reports/assets/timeline-redesign-2026-12-08/media/candidates-<n>.json`                                                          | 每筆有 Commons 檔名、作者、授權、像素尺寸、為什麼挑這張；授權在允收清單內、比例 0.75–2.5、寬 ≥ 800 |

### 第二波（等第一波回來）

| 代號  | 做什麼                                                                                   | 只能動的檔案                                                                                                                 | 驗收                                                                  |
| ----- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| L5    | 整合：模板改成組裝五個元件，加頁面層樣式與收尾段，拿掉舊樣式與時代色                     | `src/templates/timeline.template.astro`、`src/styles/timeline.css`、`scripts/tools/check-rtl-safe-css.sh`                    | 本機 build 過；13 語頁面都出得來；JSON-LD 不變                        |
| R1–R3 | 審七語補丁（越印、葡德俄、印地阿拉伯），只列問題不改檔                                   | 不動檔，回報問題清單                                                                                                         | 每語列出要改的欄位與理由                                              |
| M1    | 合併腳本加檢查，把審過的補丁併進資料檔                                                   | `scripts/tools/timeline-eras-i18n.mjs`、`src/data/timeline-eras.json`                                                        | 13 語齊全檢查過                                                       |
| G1    | 入庫：我把候選圖逐張看過、定稿成一份清單後，跑 `cover-ingest.py --apply`（串行）、產縮圖 | `reports/assets/timeline-redesign-2026-12-08/media/manifest.json`、`public/article-images/**`、`knowledge/**` 的 frontmatter | 工具乾跑全過才 apply；落地的檔只有 frontmatter 差異；出處表回填本報告 |

### 第三波

我拍圖看圖（1440 與 390、亮暗、zh-TW／en／ar／de），列出要修的地方，一項一個子代理修。修到第十節的門檻都過為止。

## 十、驗收門檻

1. 本機 build 成功，`postbuild` 的網址契約檢查過。
2. `check:types`、`check:sticky`、`check:ui-lang`、`check:tmpl-lang`、`check:rendered-lang`、`test:contracts`、RTL 檢查都過；pre-commit 不繞過。
3. 13 語的時間軸頁都出得來，八個章節 id 都在；非中日文頁的章節標題沒有漢字。
4. 模板與新元件裡沒有寫死色碼（`grep '#[0-9a-fA-F]\{6\}'` 為零，SVG 內的 `currentColor` 除外），沒有 `shadow-`，圓角只有 0、8、16（紙卡的 2 px 除外）。
5. 頁面上沒有大字佔位：每張大卡、每列文章、每位人物都有圖或花磚。
6. 1440 與 390 兩個寬度沒有橫向溢出；手機整頁 ≤ 19,000 px。
7. 深色模式逐段看過，文字對比 ≥ 4.5:1。
8. 沒有 JS 時所有內容可見、導覽可用。
9. 前後對照截圖放進 `reports/assets/timeline-redesign-2026-12-08/after/`。
10. 既有的 GA 標記（`data-ga-*`）名稱不變。

### 驗收結果（2026-12-08 21:40，build 版 `dist/` 實測）

| #   | 門檻                           | 結果                                                                                                                                                                                                                                             |
| --- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | build 與網址契約               | 過。`npm run build` exit 0，postbuild 公告網址 dead 0                                                                                                                                                                                            |
| 2   | 各項檢查                       | 過。`check:types` 0 error、`check:ui-lang`、`check:tmpl-lang`、`check:rendered-lang`（/ar/timeline 只剩語言選單的「中文、日本語」5 字）、`test:contracts`、RTL 檢查（23 檔）；`check:sticky` 對 zh／en／de／ar 四頁最高 13%。pre-commit 沒有繞過 |
| 3   | 13 語、8 個章節 id、標題無漢字 | 過。13 語每頁 8 章都在；中日以外 11 語的章標題漢字 0                                                                                                                                                                                             |
| 4   | 色碼、陰影、圓角               | 過。色碼 0、`shadow-`／`rounded-` 0；圓角只有 0、8、16 與紙卡 2px                                                                                                                                                                                |
| 5   | 沒有大字佔位                   | 過。12 張大卡、51 列文章、26 位人物都有照片或花磚                                                                                                                                                                                                |
| 6   | 不橫向溢出；手機 ≤ 19,000 px   | **一半沒過**。溢出 0（12 組語言×寬度，含 ar 390）；頁長 zh 1440 為 17,015、390 為 23,487（改版前 13,982／23,688），手機超出門檻約 4,500                                                                                                          |
| 7   | 深色對比 ≥ 4.5:1               | 過。最低是小標與年份：亮色 5.02、深色 5.66                                                                                                                                                                                                       |
| 8   | 無 JS 可用                     | 過。8 章、40 事件、51 列文章、26 位人物都在，錨點可跳                                                                                                                                                                                            |
| 9   | 前後對照截圖                   | 已放 `after/`（含 `compare-qing-1440.webp`、`compare-postwar-390.webp`）                                                                                                                                                                         |
| 10  | GA 標記不變                    | 過。舊名都在，新增 `toc_link`、`overview_era`                                                                                                                                                                                                    |

第 6 條的頁長：門檻是寫報告時估的，沒算到新加的封面、序、總覽、收尾（合計約 1,800 px）與每列文章的縮圖。第二輪修正把桌機左欄空白補上、間距收一級，手機已比改版前短 200 px，桌機多出約 3,000 px。再壓得改章首排法、封面比例或把內容收起來，跟「全部預設可見」衝突，這次停在這裡，列入第十一節。

## 十一、風險與還沒決定的事

- **拿掉時代色**：照手冊做，但這是哲宇第一次看到沒有時代色的時間軸。退路寫在第七節。
- **圖補不滿**：第一批的落地率約三分之一，這次不會是 68 張全到。停在任何一層頁面都完整。合併前回報實際張數與留空的原因。
- **譯文的文章頁還沒有封面**：見第五節，列為後續。
- **在世政治人物的照片選擇**：只用公開場合、授權清楚的照片，不挑帶立場暗示的畫面。有疑慮的寧可用花磚。
- **總覽的標題是一句判斷**（清治佔一半以上）：數字是算出來的，1624 作為起算點是這條軸既有的分段，不是新的史觀主張。如果哲宇覺得這句不妥，換成中性的「八個時代，一條軸」。
- **字體在本機看不準**：justfont 只在 taiwan.md 網域生效，本機截圖的中文標題是備援字。合併後要在正式站再看一次。
- **頁長沒達標**（見第十節第 6 條）：還能縮的選項有手機章首大編號改放標題旁（約 −300～−480）、桌機大卡封面 2:1 改 5:2（約 −350）、手機人物頭像改小（約 −150～−250）。都會改動現在的規格，等哲宇看過頁面再決定。
- **戰後那一章左右欄仍差最多**（桌機約 300 px，德文更長）；只有一篇主幹的章，大卡下方會留 150～350 px 空白。
- **`src/content/` 是衍生檔**：build 前會由 `sync.sh` 從 `knowledge/` 重新產生，我只改 `knowledge/`。

🧬
