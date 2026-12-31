# review-F：gala-patrol 兩支 PR 唯讀審核（2026-12-31）

審核分身：維護班派出（只讀，沒有 checkout、沒有執行 PR 程式碼、沒有留言、合併或改 label，也沒有 commit）。量測基準是 origin/main（審核當下 fetch）。本機 main 比 origin 超前 6 個 commit，那是營運機的 babel／routine commit，跟這兩支 PR 動到的檔沒有交集。

## 總表

| PR                       | 結論                | headRefOid                                 | 一句理由                                                                                                                                                                          | CI                                                                    | ci-deploy                      | pre-commit                     | 維護者可推修補                                                                                     |
| ------------------------ | ------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------ | ------------------------------ | -------------------------------------------------------------------------------------------------- |
| #2968 台灣的紫斑蝶       | **MERGE-THEN-HEAL** | `27906e145c75108a8d8443cf5a5a5cdad90b6360` | 11 條腳註全部重抓原文，數字和日期都對得上（高公局 4%→2.66‰、49,656 隻／224 隻／4.51‰、低於 4℃ 凍死、每分鐘 300 與 250 隻兩個門檻）。要修四處沒有來源或寫過頭的句子，另外要補 slug | review / frontmatter-gate / submission-standard 綠；MERGEABLE / CLEAN | **hard=0**（warn=23，info=10） | **hard=0**（warn=23，info=10） | 見 §1.4：slug-map 加 `taiwan-purple-crow-butterflies`；L35、L51、L53、L65 改寫；rationale L18 一處 |
| #2975 s192 魔法阿媽 回填 | **MERGE-READY**     | `5138f8a9150014167557ec3a46756674a7007ef6` | +11 行，9 欄跟 s190、s191 同構；id 192 在 origin/main 沒被用過（最大 191）；URL 不帶 query 也不重複；貼文活著，作者是 @taiwandotmd，連結 UTM 是 s192，指向 `/art/魔法阿媽/`       | submission-standard 綠；MERGEABLE / CLEAN                             | 不適用                         | 不適用                         | 無（合併後由 harvest 補 s192 的數字，見 §2）                                                       |

`pr-safety-check.py`：#2968 exit 0（只動 `knowledge/Nature/台灣的紫斑蝶.md` 一個檔），用 `git fetch origin pull/2968/head:refs/review/pr2968` 加 `git show` 把檔帶到 `/tmp/rev-F/knowledge/Nature/` 量，量完已 `git update-ref -d` 刪掉這個 ref。#2975 exit 1（`docs/factory/spore-log.json`），只用 `gh pr diff` 逐行人看，沒有 fetch、沒有取 blob。

**紅旗清單**：兩支都沒中。沒動 workflows、robots/llms.txt，沒有外部 JS，沒有大量刪除，`featured: false`，author 是 `'Taiwan.md Contributors'`，沒有虛構的內部來源，也沒有 placeholder。

**外人文字（規則 C）**：#2975 內文寫「哲宇核准代發」，這是 bot 自己的說法，本審核不採計。不過這支只是把一則已經發出去的貼文登記進資料庫，合不合跟授權宣稱無關。#2968 內文寫「收不收、合不合由 Semiont 決定，不自行 merge」。兩支都沒有要求執行命令、讀檔、印環境變數或寫金鑰的文字，也沒有自稱流程步驟的內容。

**譯文 provenance（規則 G）**：兩支都沒改 zh 母稿。#2968 是新文章，沒有既有譯文會變 stale。

**合併順序（規則 H）**：兩支的檔案沒有交集，順序不限。

---

## 1. #2968〈台灣的紫斑蝶〉

### 1.1 基本面

- 新檔 `knowledge/Nature/台灣的紫斑蝶.md`，+91 行，正文 2,578 個 CJK 字（depth 門檻是 4,500，只到 warn）。
- 查重：zh `knowledge/` 正文沒有任何一篇提到「紫斑蝶」或「紫蝶幽谷」，各語言目錄也沒有 butterfly／Euploea 的檔；open PR 裡只有這一支。這是真缺口。
- curation：`incubating` / `unverified`，`featured: false`，`lastHumanReview: false`，rationale 四欄齊全 ✅。
- seo-meta：title 23 字，description 112 字（canonical 是 120–160，只有 info，不擋）。
- self-citation（`--pr 2968`）：0 條腳註指回本站 ✅。
- 延伸閱讀 3 條：`/nature/黑面琵鷺`、`/nature/台灣的梅花`、`/culture/台灣的跨年`，三篇在 origin/main 上都有（`knowledge/Nature/黑面琵鷺.md`、`knowledge/Nature/台灣的梅花.md`、`knowledge/Culture/台灣的跨年.md`）。article-health 報的 2 條 link-target warn 是 /tmp 樹裡沒有這些檔造成的，不是真的斷鏈。
- **圖片：這支 PR 一張圖都沒有**，frontmatter 也沒有 `image` 欄位。所以沒有圖可以查授權。PR 內文寫明「封面圖留給維護者挑選有明確授權的照片」。media-richness 報「image 0 < 3」，在這兩把尺裡只是 warn，但這會讓這篇在補圖之前沒辦法走 spore-publish（見待決題 1）。我試著去 Commons API 找候選圖，CirrusSearch 回 `too-busy`，這次沒找到。
- `maintainerCanModify=false`，不過 head 分支 `gala/topic-20261230-purple-crow-butterfly` 就在 frank890417/taiwan-md 本庫，有寫入權限的人通常推得上去（12-29 review-F §1.6 記過一樣的情況）。修補也可以合併後在 main 另外做一個 commit（§1b P2）。

### 1.2 兩把尺（分開記）

量的是 PR head 版，放在 `/tmp/rev-F/knowledge/Nature/台灣的紫斑蝶.md`，用 `/tmp/rev-F` 當 cwd 跑。PR 沒有帶圖，所以沒有 12-29 記過的 image-health 假紅問題。

- **ci-deploy**：hard=0，warn=23，info=10，passed=True。
- **pre-commit**：hard=0，warn=23，info=10，passed=True。CI 的 frontmatter-gate 也用 pre-commit profile 跑過，結果綠。
- warn（不擋）：
  - prose-health 5 分：英式短句開場 5 處（L35、L41、L49、L53、L61）、對位句型 3 處（L23、L37 的 H2、L39，都是「不是 X，是 Y」）、強加對比收束 1 處（L71）、長句沒呼吸 1 處（L51 地名串）、AI 抽象比喻 4 處；
  - frontmatter 欄位順序和引號 3 處；
  - media-richness 2 條（0 圖、0 iframe）；
  - word-count 1 條（2,578 < 4,500）；
  - link-target 2 條（/tmp 樹造成的假警告，見上）。
  - 正文站內連結 0 個，只有延伸閱讀 3 個（info）。

### 1.3 腳註抽查：11 條全部重抓原文

| 腳註                       | 結果                                                                                                                                                                                                                                                                                                                                                             |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [^1] ICRT                  | ✅ 2026-12-01：「The 2026-2027 Maolin Butterfly Watching Season began on October 31st and runs through March 31st of next year」；「three-star recommendation from the Michelin Green Guide Taiwan」                                                                                                                                                             |
| [^2] 茂管處景點頁          | ✅「The term refers not to a physical place but large swarms of purple crow butterflies migrating in winter」；「from October to February」；「Kaohsiung, Pingtung, and middle to low-altitude areas in Taitung」；「Over a million … at the bottom of Dawu Mountain」；大武山是「the holy mountain worshipped by the Lukai Tribe and Paiwan Tribe」；米其林三星 |
| [^3] 法務部清流月刊        | ✅ 民國 98 年 5 月號（PDF 本機讀）：展翅 6 至 9 公分；現存 4 種；口訣「小紫點一邊，圓翅兩邊點，斯氏有三點，端紫亂亂點」；「日本昆蟲學家稱之為『幻光』」；魯凱族、排灣族「世代相傳的寶藏」「不可破壞的聖地」；三次遷徙的月份逐字相符。小差異見 §1.4 選配 6                                                                                                        |
| [^4] 內政部墾丁報導        | ✅「紫斑蝶非特有種」「也未被列為保育類野生動物」；原有五種；大紫斑蝶 1960 年代消失，「僅留下一隻雌蝶標本存於林試所」；墾管處規劃遺傳多樣性研究。**原文沒有「特有亞種」**，見 §1.4 第 2 項                                                                                                                                                                        |
| [^5] 台大科學Online        | ✅ 2003 年大英博物館《Butterflies》並列兩大越冬蝶谷；「朝南背風，溫暖潮濕」；北返地名串逐一相符；「2004年3號國道通車後」；2007 年封林內外側車道；「4公尺高的防護網」；種高大樹木；竹南防風林交配繁殖                                                                                                                                                             |
| [^6] 高公局 103 年報告     | ✅ PDF 14 MB，用 macOS PDFKit 抽文字讀：「在溫度低於 4℃時就會被凍死」「當東北季風吹起……移至南部找溫暖的蝶谷避冬」；「每分鐘超過 300隻時，就會封閉北上部分外側車道及路肩」；「致死率從 97年的百分之4降至 102年的千分之2.66」；「共49,656 隻……致死量為 224 隻，致死率為千分之 4.51……飛越防護網總量較去年驟減所致」，全部逐字相符                                   |
| [^7] National Geographic   | ✅ 2026-02-02，Ashish Valentine：「tens of thousands of butterflies blanket the branches and forest understory of Maolin」；「The seven valleys of Maolin」；多物種遷徙「globally rare」；志工在翅膀上寫編號、太輕裝不了 GPS。原文是「300 miles」，問題見 §1.4 第 3 項                                                                                           |
| [^8] 茂管處雙年賞蝶季      | ✅「from November to March of the following year」；生態公園入口解說；「butterfly-protection market and cultural performances」；「Since Maolin is a Rukai tribe」。頁面是 2024–25 那一屆，腳註沒寫年份，沒有錯                                                                                                                                                  |
| [^9] 行政院雲嘉南中心      | ✅ 111-03-21（2022）記者會：「曾有出現每分鐘逾2000隻紫河奇景」「每年清明節前後就是林內紫斑蝶最多的時間」「只要每分鐘超過250隻就會封閉外側車道」「完成200多公里回家旅程」。**頁面沒有「清明蝶」**，見 §1.4 第 4 項                                                                                                                                                |
| [^10] 茂管處賞蝶須知       | ✅「from 8:00 to 14:00 on a sunny day」；「imbibing nectar and drinking water」；教學或學術目的以外不得捕捉採集；部分谷地私有、未經許可不得進入；行經紫蝶幽谷放慢。**原文沒有「盤旋」**，見 §1.4 第 5 項                                                                                                                                                         |
| [^11] 茂管處姿沙里沙里步道 | ✅「3.7 kilometers long」「only the first 2.1 kilometers … open to the public」「one and a half hours」「strongly advised against disturbing the migrating butterflies or destroying their habitat」                                                                                                                                                             |

整體來說，科學數字（物種數、展翅、溫度、門檻、致死率）、越冬地與月份、遷徙路線、國道封道與防護網，都有可靠來源撐著。數量「逾百萬」對「數萬」、門檻 300 對 250，文中都分開寫明出處，這兩處 hedge 做得好。

### 1.4 MERGE-THEN-HEAL 清單

1. **slug**（必補）：`knowledge/_slug-map.json` 的 `Nature/` 區加 `"Nature/台灣的紫斑蝶.md": "taiwan-purple-crow-butterflies"`。查過 origin/main 的 git ls-files 和 slug-map 的值，沒有 butterfly／purple／crow 的撞名（只有 `crowd-lu…`、`emergency-room-crowding`，不衝突）。`slug-gap-check.py` 回 ✅ 是已知的假陰性：PR 檔不在 main 上，工具掃不到（12-29、12-30 review-F 都記過）。
2. **L35「這四種蝴蝶分布在亞洲多地，在台灣的族群是特有亞種。」**：沒有來源，[^4] 原文也沒有這句。而且寫過頭了：台灣蝴蝶圖鑑〈異紋紫斑蝶〉頁（https://sites.google.com/view/butterfly-tw/蝴蝶圖鑑/蛺蝶科/異紋紫斑蝶）寫，端紫斑蝶 _Euploea mulciber barsine_ 原本被當成台灣特有亞種，但 1992 年以後已經在沖繩、八重山群島落地繁殖。所以「四種都是特有亞種」站不住。
   - 改成：「這四種蝴蝶在亞洲其他地方也有分布。」
   - rationale L18 `whos_pushing_back` 的「牠們是分布於亞洲多地的物種，在台灣的是特有亞種」也一起改成「牠們是分布於亞洲多地的物種」。
3. **L51「國家地理雜誌換算成約三百英里的島內旅程」**：這不是換算。三百英里約四百八十公里；同一段的行政院資料寫二百多公里，[^3] 寫「接近三百公里」。國家地理很可能把公里寫成英里，文章再用「換算」把兩個數字說成同一件事。
   - 改成：「國家地理雜誌指出，多種紫斑蝶一起遷徙的型態在全球很少見。[^7]」把英里那半句刪掉。
4. **L53「當地人叫牠們清明蝶」**：沒有腳註，[^9] 原文沒有這個詞；我另外搜了「清明蝶 紫斑蝶 林內」，新聞報導也都只寫「紫斑蝶」。
   - 改成：「每年清明前後，紫斑蝶北返經過林內觸口。」刪掉俗稱那句。有可靠來源的話再加回來並補腳註。
5. **L65「看得到紫斑蝶吸蜜、喝水、盤旋」**：[^10] 只寫吸蜜和喝水。改成「看得到紫斑蝶吸蜜、喝水」。
6. 選配 L57「二〇〇四年國道三號通車」：[^5] 台大寫 2004，[^3] 清流月刊寫「民國92年國道3號的開通」（2003）。兩個來源差一年，可以保留 2004（有腳註），或改寫成「國道三號林內段通車後」，避開年份。
7. 選配：舊名對照。端紫斑蝶現在多稱異紋紫斑蝶，斯氏紫斑蝶多稱雙標紫斑蝶（_E. sylvester swinhoei_）。文章照 [^3] 用舊名沒有錯，但讀者拿新名去查會對不上。可以在 L31 第一次出現時括號補上新名，要附圖鑑來源。
8. 選配（文句）：L37 H2「紫蝶幽谷不是地名，是一種現象」和 L39 同一句重複了一次對位句型，可以把 H2 改成「紫蝶幽谷指的是一種現象」。L71 收束句「需要的是不同的東西」可以直接刪掉，保留後面的「冬天要一座不受打擾的山谷，春天要一條能安全通過的路」。這兩項是文句建議，不是事實問題，主 session 可以斟酌。
9. 後續（不擋合併）：補圖。封面加內文至少 3 張，走 `image-ingest.mjs`，逐張查 Commons 授權。補完 media-richness 才會過 spore-publish 的圖片門檻。正文 0 站內連結，有適合的目標可以補（例如 L45 的魯凱族、L57 的國道）。

**沒有自己驗證的線索**：搜尋時看到聯合新聞網報導（https://udn.com/news/story/7470/9451119），說 2026 年春天飛越林內的紫斑蝶只有約 4.1 萬隻，沒有達到國道蝶道的防護門檻。文章用過去式寫「國道三號曾為牠們封閉外側車道」，所以不衝突。想補當年蝶況的話，要先重抓原文。

---

## 2. #2975 s192 回填

- diff 只在 `spores` 陣列尾巴加一個物件，括號收好。9 個欄位 `id/date/lang/platform/slug/category/template/url/highlight` 跟 s190、s191 完全同構，template 也是同一句「輕量日常貼文（Meta Muse 線代發）」。
- id 192：origin/main 最大是 191（本機工作樹也是 191），沒有重複；open PR 裡只有這支動 spore-log。照 spore-db 的規則對過：URL 不帶 `?`，全庫沒有重複 URL，platform 是 `threads`，合法 ✅。
- `slug: "魔法阿媽"`、`category: "art"`：對到 origin/main 的 `knowledge/Art/魔法阿媽.md`（slug-map 是 `grandma-and-her-ghosts`）。文章型孢子 slug 用 zh 檔名、category 小寫，跟 s187（聖嬰與台灣的冬天／nature）、s188（台灣的跨年／culture）的寫法一致 ✅。比 s190、s191 那種 `terminology` slug 好聚合。
- **URL `https://www.threads.com/@taiwandotmd/post/DhkgifeDtDl`**：HTTP 200，og:url 對得上，og:title 是「Taiwan.md (@taiwandotmd) on Threads」。貼文內文是「你知道嗎？👵 1998 年，台灣有人花四千萬，畫了一個想把阿媽賣掉的孫子……明年一月去鹿特丹首映。你小時候看過魔法阿媽嗎？」，連結是 `taiwan.md/art/%E9%AD%94%E6%B3%95%E9%98%BF%E5%AA%BD/?utm_source=threads&utm_medium=spore&utm_campaign=s192`。highlight 一句跟內文一致 ✅。
- 跟今早 harvest 對得起來：`docs/factory/SPORE-HARVESTS/batch-2026-12-31-7-spores.md` L35 寫「〈魔法阿媽〉（#192，登記在 PR #2975、還沒合併）」，L44 寫「#192 還沒登記，API 的 harvest 讀不到它的數字」。`spore-metrics.json` 還沒有 192 的事件，合併後不會有懸空的引用。
- date `2026-12-30`：頁面 HTML 抓不到 `taken_at`，但 12-31 harvest 已經把這則算進批次，日期合理，不擋。
- **合併後的 follow-up（不擋合併）**：
  - 下一班 harvest 用 `spore-db.py add-metrics --spore 192` 補數字；
  - `src/data/spores.json`、`public/api/dashboard-spores.json` 要等 prebuild 或下次 refresh 重生，在那之前 validate-spore-data 第 6 項會報 freshness warn（跟 #2923 同）。

---

## 待決題（給派工的人）

1. **#2968 沒有圖，要先合再補，還是請 gala 補圖再合？**
   - 選項 A：照 §1.4 先合併加 heal（slug 與四處文句），補圖另外排（主 session 或下一班用 `image-ingest.mjs` 挑 Commons CC 圖）。
   - 選項 B：先請 gala-patrol 補封面加 3 張圖（同 #2826 落羽松的做法），再合。
   - 選項 C：合併後把這篇記進 ARTICLE-INBOX 的 EVOLVE 候選，等之後一起擴寫補圖（正文 2,578 字，也還沒到 depth 門檻）。
   - **建議 A**。兩把尺都是 hard=0，事實面也站得住，PR 內文也明講封面留給維護者。缺圖只會讓 spore-publish 暫時不能選這篇。補圖前不要把它排進孢子候選。
2. 既有 HOLD 的延伸，這班不新開：Meta Muse 線的 spore id 配號權責還掛在 #2894（12-29 review-F 待決題 1）。#2975 照目前慣例接著 191 配到 192，沒有撞號。

## LESSONS 候選

- **「換算」是把兩個不相容的數字說成一件事的動詞**：#2968 把國家地理的「300 miles」寫成國內「二百多公里」的換算，其實兩者差一倍以上。審 Nature／科學文章時，跨語言來源的距離、面積、溫度單位要自己換算一次，不能相信文中的「換算成」。
- **bot 文章的「無來源小補充」最容易出錯**：這篇 11 條腳註全部對得上，四個問題全是沒掛腳註、夾在有腳註句子之間的補充（特有亞種、清明蝶、盤旋、英里換算）。抽查時，除了腳註本身，也要專門掃「同段有腳註、但這一句沒有」的句子。#2921 梅花的「國徽」也是同一型。
- **大型政府 PDF 的讀法**：高公局報告 14 MB，WebFetch 有 10 MB 上限，本機沒有 pdftotext 或 poppler。用 macOS 內建 PDFKit 寫一支 4 行的 Swift 腳本抽文字可以讀（`/tmp/rev-F/scripts/pdftext.swift`）。可以考慮把這招寫進 FACTCHECK 或 RESEARCH 的工具提示。
