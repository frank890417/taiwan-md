# review-F：gala-patrol 三支 PR 唯讀審核（2026-12-30）

審核分身：維護班派出，只讀。沒有 checkout、沒有執行 PR 程式、沒有留言、沒有改 label、沒有 commit、沒有 merge。開工時本機 `main...origin/main [ahead 1]`，量測一律以 `origin/main` 為底。

## 總表

| PR                   | 結論                | headRefOid                                 | 一句理由                                                                                                                                                                                       | CI                                                                    | ci-deploy             | pre-commit            | 維護者可推的修補                                                                                                                 |
| -------------------- | ------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| #2943 支語增補 13 檔 | **MERGE-THEN-HEAL** | `d42afbc953113beae557c98ff55b7358ce543c14` | 11 個新詞＋2 條增補都有兩側用例，抽查 5 條來源對得上；但 `反饋.yaml` 跟既有 `回饋.yaml` 重複（雙防線查重沒過），另外 5 條會讓轉換器改壞站上自己的台灣中文，要補 `auto_convert: false`          | submission-standard、sticky-viewport-gate 綠；MERGEABLE / CLEAN       | 不適用（非文章）      | 不適用                | 見 §1.4：刪 `反饋.yaml` 併進 `回饋.yaml`；5＋3 條加 `auto_convert: false`；6 條美妝補 `subcategory: 美妝`；`報銷` fork_type 改 F |
| #2923 s191 回填      | **MERGE-READY**     | `83981d4ca92b80735e15297119808e2ee74f4722` | +11 行，9 欄跟 s190 同構；id 191 在 origin/main 沒被用（最大 190）、URL 不重複、不帶 query；貼文活著，作者是 @taiwandotmd，連結 UTM 是 s191                                                    | submission-standard 綠；MERGEABLE / CLEAN                             | 不適用                | 不適用                | 無（合併後由 harvest 補 s191 的數字，見 §2）                                                                                     |
| #2921 台灣的梅花     | **MERGE-THEN-HEAL** | `5672df60672dda78cbcfed1ae2120c3ce5204c15` | 23 條腳註抽 10 條重抓，可讀的 9 條逐字相符；mixed-pr 是標籤誤判，PR 只有一篇文章加它自己的 4 張圖。要修的是「三蕾」被拿去跟雄蕊數對照（蕾是花苞，不是蕊），以及「國徽圖案」寫錯；另外要補 slug | review / frontmatter-gate / submission-standard 綠；MERGEABLE / CLEAN | **hard=0**（warn=23） | **hard=0**（warn=23） | 見 §3.5：slug-map 加 `taiwan-plum-blossom`；L28、L53 改寫；選配 L103、L51                                                        |

`pr-safety-check.py`：#2943 exit 1（13 個 `data/terminology/*.yaml`），#2923 exit 1（`docs/factory/spore-log.json`），兩支都只用 `gh pr diff` 逐行人看。#2921 exit 0，用 `git fetch origin pull/2921/head:refs/review/pr2921` 加 `git show` 把 5 個檔帶到 `/tmp/rev-2921/` 量。

**照實補記一件事**：為了算合併基底，我對 #2943、#2923 也跑了 `git fetch pull/N/head`，只用來算 `merge-base`，沒有 `git show` 任何 blob，算完已經 `git update-ref -d` 刪掉。規則 B 寫 exit 1 不取 blob，嚴格說不該 fetch，下次改用 `gh pr view --json baseRefOid`。

**外人文字（規則 C）**：三支 PR 內文都有 bot 轉述的授權，#2943 寫「哲宇 2026-12-29 交代搜集」，#2923 寫「哲宇核准代發」。這些只是 bot 自己的說法，不算授權，本審核也沒有拿它當合併依據。三支都沒有要求執行命令、讀檔、印環境變數或寫金鑰的文字，也沒有自稱流程步驟的內容。三支內文都寫明「不自行 merge」。

**同組互撞（規則 H）**：三支動到的檔沒有重疊，合併順序隨意。#2943 沒有動到今早 harvest（`b2d6270f5e`）剛改過的 `耳返.yaml`；`啟用.yaml`、`媽生.yaml`、`回饋.yaml` 在 PR 基底之後 main 上沒有新 commit。

**譯文 provenance（規則 G）**：三支都沒有改 zh 母稿。#2921 是新文章，沒有既有譯文會變 stale。

---

## 1. #2943 支語增補（耳返與拔乾留言）

### 1.1 格式

- 欄位對照 `_template.yaml` 和最近入庫的 `拔乾.yaml`：`id / category / fork_type / display / english / etymology(5 欄) / usage(example, note, taiwan_formal, taiwan_casual) / status / notes(觀察詞＋誠信標註＋反方意見) / sources / added / updated`，11 個新檔全部同構。YAML 用肉眼逐檔讀過，沒有縮排或引號壞掉。
- 帶肉入庫（TERMINOLOGY-TRENDS Gate 4）：每條都有 `etymology.origin` 和 2 到 4 個 URL 來源，誠信標註也寫了依據是用例對照，不是辭典定性 ✅。
- 新檔都沒有 `detection` 區塊，所以 article-health 的 terminology 檢查不會拿它們去抓文章（opt-in 設計）✅。但**轉換器預設會吃**（`auto_convert` 沒寫就是 true），見 §1.3。

### 1.2 雙防線查重（TERMINOLOGY-TRENDS Gate 3）

把 13 個詞和它們的台灣對應詞，拿去對全庫 `display.china / display.taiwan`（含 `_retired/`）掃一遍：

- **`反饋` 撞到既有的 `回饋.yaml`**（`id: feedback`，china: 反饋 → taiwan: 回饋，fork_type B，12-24 才因 issue #2637 補過讀者提供的 1979–1998 台灣用例）。`reports/research/2026-12/terminology-gap.md` L34 也寫過「反饋：已收（`回饋.yaml`）」。PR 內文「詞庫已有，不重複」那份清單漏了這一條。新檔 fork_type 寫 E、定位成「爭議分工型」，跟既有條目的 B 互相打架，站上會出現兩個講法不同的詞條頁。
- 其他 12 個沒有撞名 ✅（`媽生`、`啟用` 本來就是增補既有檔）。

### 1.3 轉換器會改壞我們自己的字（OBSERVER-QUEUE #11 拍板 A 的範圍）

我在 /tmp 自己寫了一支只讀的小腳本，把每條 china 詞拿去數 zh `knowledge/` 正文的命中（排除 12 個譯文目錄）。下面這些命中都是正當的台灣用法，轉換器上線之後會照字面換掉：

| 詞   | 命中 | 會被改壞的例子                                                                                            |
| ---- | ---- | --------------------------------------------------------------------------------------------------------- |
| 油皮 | 14   | 〈台灣糕餅文化〉〈蛋撻〉「油皮包油酥」→ 會變成「油肌包油酥」                                              |
| 報銷 | 4    | 〈陳偉殷〉「整季報銷」、〈林書豪〉「半月板撕裂報銷」、〈郭台銘〉「報銷一雙木屐」                          |
| 內場 | 5    | 〈鼎泰豐〉「內場人員」（餐飲內場）；「室內場館」也會被切到                                                |
| 閉口 | 2    | 〈郭正光〉「開口閉口依然是台灣」                                                                          |
| 反饋 | 4    | 〈張又升〉「反饋噪音」、〈台灣醫療與全民健保〉「反饋鏈」（這條是既有 `回饋.yaml` 就在轉，不是本 PR 新增） |
| 媽生 | 2    | 〈草東沒有派對〉〈魚條〉的演出名「不都媽生的」（既有條目就在轉）                                          |

依據：OBSERVER-QUEUE #11（2026-09-05 哲宇拍板 A）已經授權「會改壞正確台灣話的轉換規則，高信心的加 `auto_convert: false`」，也給了判準「台灣也普遍用的普通詞，還原中性不轉換」。所以這些屬於照既有判準修，不用另外請示。另外三條詞條自己寫了台灣已經普遍在用：`正能量`（note：「在台灣已高度收編，日常與官方致詞都常見」）、`唇泥`（台灣品牌已正式採用）、`閉口`（台灣診所列為俗稱）。照同一條判準，也應該不轉換。

### 1.4 合併後修補（MERGE-THEN-HEAL 清單）

1. **刪掉 `data/terminology/反饋.yaml`**，把它有價值的內容併進 `data/terminology/回饋.yaml`：
   - notes 加「台灣依情境分工：意見回饋／意見反應，電路控制說回授（負回授），活動說迴響」；sources 補 `https://dict.revised.moe.edu.tw/dictView.jsp?ID=35109&la=0&powerMode=0`（教育部辭典有收反饋）和 `https://www.threads.net/t/Dhhc6EXmDzj`（拔乾篇留言）；
   - `回饋.yaml` 同時加 `auto_convert: false`（張又升「反饋噪音」那種工程與音響用法，不該被換成回饋）。
   - 也可以請 gala 改 PR，把這一檔拿掉再合併。這樣比較乾淨，但會多一輪來回。
2. **加 `auto_convert: false`**（放在 `fork_type` 下一行，照 `_template.yaml` 的位置）：`油皮.yaml`、`報銷.yaml`、`內場.yaml`、`閉口.yaml`、`正能量.yaml`、`唇泥.yaml`；既有的 `媽生.yaml` 也一起加。加完跑 `python3 scripts/tools/terminology-autoconvert-sweep.py --min-hits 1`，確認這幾條從命中清單消失。
3. **美妝六條補 `subcategory: 美妝`**：`唇泥`、`姨媽色`、`扒臉`、`油皮`、`起皮`、`閉口`。既有的 8 條美妝詞（拔乾、搓泥、散粉、黃皮、洗面奶等）都有這個欄位；`媽生` 可以順手補。
4. **`報銷.yaml` 的 `fork_type: E` 改成 `F`**（同詞不同語感）。詞條自己寫「不是新造詞，是日常預設義位移」，跟 README 表裡 F 的定義對得上；E 是「年輕世代開始用、還沒穩定」。這條不擋合併。
5. 選配：`正能量`、`閉口`、`唇泥` 三條的 `usage.taiwan_casual: false`，跟 note 寫的「台灣已普遍使用／已落地」互相矛盾。模板定義是「台灣口語是否使用」，建議改成 `true`。`拔乾` 那批也是 false/false 的寫法，如果用語班對這兩欄有不同的約定，以用語班為準。

### 1.5 來源抽查（5 條重抓原文，1 條讀不到）

| 詞條       | 來源                                | 結果                                                                                                                                    |
| ---------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 姨媽色     | TVBS 女人我最大 /beauty/11899       | ✅ 2019/02/26「這兩年在小紅書上竄紅的『姨媽色』」「有點類似酒紅色」；原文也寫了兩種命名說法（大姨媽、姨媽那輩），跟詞條「兩說並列」相符 |
| 媽生       | TVBS /beauty/45369                  | ✅ 2023/12/18「小紅書破千萬觀看！劉詩詩御用彩妝師……5步驟畫出媽生好皮」                                                                  |
| 閉口       | muskin.com.tw/041625                | ✅「閉鎖性粉刺……也就是俗稱的內包粉刺、閉口粉刺或白頭粉刺」                                                                              |
| 正能量     | ntust.edu.tw 媒體報導頁             | ✅ 2016-06-26 中國時報轉載：「要正向思考、正向行動，成為傳遞正能量的人」，兩個詞同文並存                                                |
| 內場       | popdaily 1589956                    | ✅「VIP搖滾區……內場座位區NT$6,800〜NT$7,800 看台中區……」                                                                                |
| 油皮／媽生 | opinion.cw.com.tw 15292（天下投書） | ⚠️ HTTP 403，本機讀不到，這次沒驗，不算在 5 條裡                                                                                        |

另外：今早 harvest 在 terminology-gap.md 提的 uptogo.com.tw 來源疑點，這支 PR 沒有引用 ✅。PR 列為排除的詞（串燒、即便、骨相等），處置跟 gap 報告寫的現況一致，沒有推翻既有判斷。

---

## 2. #2923 s191 回填

- diff 只在 `spores` 陣列尾巴加一個物件，括號收好。9 個欄位 `id/date/lang/platform/slug/category/template/url/highlight` 跟 s190（#2912，12-29 合併）完全同構，template 也是同一句「輕量日常貼文（Meta Muse 線代發）」。
- id 191：origin/main 最大是 190，沒有重複；open PR 裡只有這支動 spore-log。spore-db 的規則對過：URL 不帶 `?`、全庫沒有重複 URL、platform 是 `threads`，屬於合法值 ✅。
- URL `https://www.threads.com/@taiwandotmd/post/DhhOrSmji-Y`：HTTP 200，og:url 對得上，帳號是 @taiwandotmd；貼文連到 `taiwan.md/terminology/拔乾/?utm_source=threads&utm_medium=spore&utm_campaign=s191`，`data/terminology/拔乾.yaml` 在 main 上有這個檔 ✅。
- 跟今早 harvest 對得起來：`SPORE-HARVESTS/batch-2026-12-30-9-spores.md` L5、L23 寫「拔乾（#191，登記 PR #2923 未合併）」，數字（瀏覽 65,813 等）暫時記在敘事檔。`spore-metrics.json` 還沒有 191 的事件，所以合併後不會有懸空的引用。
- **合併後的 follow-up（不擋合併）**：
  - 下一班 harvest 要把 s191 的數字用 `spore-db.py add-metrics --spore 191` 補進 metrics；
  - `src/data/spores.json`、`public/api/dashboard-spores.json` 這兩個衍生檔要等 prebuild 或下次 refresh 重生，validate-spore-data 第 6 項在那之前會報 freshness warn。
- highlight 裡夾了 IG 輪播網址 `instagram.com/p/DhhOy7zjiBS/`。前例 s182、s185 的 IG 貼文是各自用 `platform: instagram` 獨立登記一筆。要不要幫 IG 補一筆，牽涉 Meta Muse 線的 id 由誰配，這題已經掛在 #2894 的 reserved-for-observer 下面，本支不處理，見待決題 2。
- 貼文本身「台灣美妝圈現在都說拔乾」說得太滿，讀者有指出來，更正草稿已經在 `HARVEST-REPLIES-PENDING/2026-12-30.md` §2 等哲宇決定。這是貼文內容的事，跟登記這件事無關，不擋本支。

---

## 3. #2921〈台灣的梅花〉

### 3.1 mixed-pr 是標籤誤判，沒有要拆的東西

- 5 個檔是一篇文章，加上它在正文和 frontmatter 引用的 4 張圖。5 個 commit 一檔一個，沒有混進任何不相干的改動。
- 原因：`.github/workflows/pr-review.yml` L46 依 `scripts/tools/pr-changed-files.mjs` 判型，L25 把「不是 knowledge/ 或 src/content/ 的 .md」一律算 engineering，只要有 `public/article-images/*.jpg` 就會被標成 `mixed`。#2826 落羽松（12-29 已合併）也是因為帶圖被掛 mixed-pr。
- 建議：不用拆，照一般新文章處理。label 交給主 session 決定要不要拿掉；本分身不動 label。工具面的修法列在 LESSONS 候選。

### 3.2 兩把尺（分開記）

量的是 PR head 版，放在 `/tmp/rev-2921/knowledge/Nature/台灣的梅花.md`，4 張圖一起抓到 `/tmp/rev-2921/public/article-images/nature/`，以 `/tmp/rev-2921` 當 cwd 跑（12-29 review-F 的 image-health 假紅教訓）。

- **ci-deploy**：hard=0，warn=23，info=14，passed=True。
- **pre-commit**：hard=0，warn=23，info=14，passed=True。CI 的 frontmatter-gate 也用 pre-commit profile 跑過，結果綠。
- warn（不擋）：
  - prose-health 7 分：塑膠句 1 處、對位句型 3 處，都在 L51「不只是一種植物，也是」；英式短句開場 6 處；長句沒呼吸 3 處；
  - frontmatter 欄位順序和引號 4 處；
  - 媒體密度 0.84/1k，低於 1.2 的下限；0 iframe；
  - link-target 3 條（落羽松、跨年、冬至），這是 /tmp 樹沒有這些檔造成的假警告，三篇在 main 都存在，URL 寫法跟〈台灣的跨年〉〈台灣的落羽松〉互連的寫法一致；
  - 正文站內連結 0 個，只有延伸閱讀 3 個。
- seo-meta：title 26 字，description 123 字，在 120–160 之間 ✅。
- self-citation（`--pr 2921`）：0 條指回本站 ✅。
- curation：`incubating` / `unverified`，`featured: false`，`lastHumanReview: false`，author 用 `'Taiwan.md Contributors'`，rationale 四欄齊全 ✅。

### 3.3 腳註抽查（23 條抽 10 條，重抓原文）

| 腳註                  | 結果                                                                                                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [^1] TVBS 梅嶺        | ✅ 2026.12.24「花期比往年提早約10天，預估耶誕假期可開五成，元旦前後陸續進入盛開期」；陳居峰「先前一個多月都沒有下雨……天氣愈冷，梅花愈開花」                                                            |
| [^3] 華視 國姓        | ✅ 2026-12-18「比往年提早約兩週綻放」「近四年來最早」；張唯暄「今年因為暖冬大家以為會延後」                                                                                                            |
| [^5] 農業部 純香      | ✅ 甲仙梅（母本，白色單瓣）× 雲仙梅（父本，粉紅重瓣）、民國 89 年春雜交、98 年 1 月命名；「臺灣第一個經育種而選出之花梅品種，也是第一個玉蝶型梅花品種」（quote-fidelity 提示的兩個「第一個」都有原文） |
| [^8] 總統府 國花      | ✅「梅有三蕾五瓣，代表三民主義及五權憲法」「民國53年7月21日，經行政院正式核定」；**頁面沒有任何「國徽」字樣**，見 §3.4                                                                                 |
| [^11] 觀光署 風櫃斗   | ✅「信義鄉是梅的故鄉，乃臺灣最大的青梅產區」「大部分梅樹為30年左右的老樹……老梅王，樹齡高達70歲」                                                                                                       |
| [^13] 楠西區公所      | ✅ 原名香蕉山、「廣植二十萬株以上」、海拔 400 到 800 公尺、樹齡五十年、採收期三月下旬至五月中旬                                                                                                        |
| [^15] 聯合新聞網      | ✅「青心、萬傳等早花品種約兩成綻放」「佔7成以上石塔品種花期較晚……多數要元旦過後」「梅樹面積300多公頃」「出太陽曝曬容易凋謝，結果率變差」                                                               |
| [^18] 農業部 113 年報 | ✅ 合計 3,249.26 公頃、13,361,268 公斤；高雄 1,390.02 公頃、5,838,984 公斤；南投 851.66 公頃、3,670,660 公斤；台南 313.75 公頃。文中四捨五入成 3,249／13,361／1,390／5,839／852／3,671／314，都正確    |
| [^20] 梅子主題館      | ✅「未成熟果實及種子有毒」「內含一種稱為 Amygdalim 的配糖體，生食會令人胃感不適，故不宜生食……經過醃漬、曝晒、加熱或加工，這種成分就會消失」                                                            |
| [^23] Mobile01        | ⚠️ HTTP 403，本機讀不到，這次沒驗，不算在可讀的 9 條裡。L97 的「八千五百筆」「最早是十二月二十日」都只靠這一條撐，而且是論壇文，文中已經寫明是整理者的說法                                             |

圖片：4 張都去 Commons API 對過，作者和授權跟文末相符（lienyuan lee CC BY 3.0 ×2、Rick888chen CC BY-SA 4.0、Nicemanpower CC BY-SA 3.0）。檔案 1024 到 1280px，88 到 319 KB，沒有 EXIF，也沒有 GPS。

### 3.4 要修的事實問題：「三蕾」與「國徽」

- L28（30 秒概覽）：「真花打開來看，雄蕊有很多根，三蕾是象徵圖案的講法。」
- L53：「真梅花打開，中央的雄蕊有很多根……三蕾是國徽圖案與官方象徵說法裡的整理方式……只是讀者拿著這句話去數真花的雄蕊，會數出完全不同的數字。」

兩個問題：

1. **蕾是花苞，不是花蕊。** 「三蕾五瓣」的蕾字面是含苞未開的花。文章拿三蕾去對雄蕊數，是把「蕾」讀成了「蕊」，等於拿一個不存在的對照去「澄清」官方說法。總統府原文只寫「梅有三蕾五瓣」，沒有提到雄蕊。
2. **「國徽圖案」寫錯。** 中華民國國徽是青天白日，不是梅花；總統府國花頁也沒有提國徽。這句沒有腳註。

建議改法（主 session 可以再潤）：

- L28 改成：「官方說法是三蕾五瓣，代表三民主義與五權憲法，這是象徵的講法。」把「真花打開來看，雄蕊有很多根，三蕾是象徵圖案的講法」整句刪掉。
- L53 改成：「讀這套象徵時，要分清象徵和真花。蕾是花苞，三蕾是官方象徵說法裡的數字，不是在描述一朵花的構造；五瓣則和多數單瓣梅花的實際花瓣數對得上。象徵不需要和植物學完全一致，它的工作是讓一朵花承載國家敘事。」刪掉「國徽圖案與」，也刪掉「讀者拿著這句話去數真花的雄蕊」那兩句。
- 如果主 session 找到可靠來源，證明國花圖案確實把三蕾畫成三根花蕊，可以保留原本的對照，但要補腳註，並把「國徽」改成「國花圖案」。
- 這段改完，PR 內文和 rationale `whos_pushing_back` 裡「三蕾說法與真花的差別」可以不動，那只是在描述會有不同看法的人。

### 3.5 MERGE-THEN-HEAL 清單

1. **slug**（必補）：`knowledge/_slug-map.json` 在 `Nature/` 那一區加 `"Nature/台灣的梅花.md": "taiwan-plum-blossom"`。查過 git ls-files 和 slug-map 的值都沒有撞名，`knowledge/en/` 也沒有 plum 的檔。`slug-gap-check.py` 回 ✅ 是假陰性，因為 PR 檔不在 main 上，12-29 review-F 已經記過一次。
2. **L28、L53**：照 §3.4 改。
3. 選配 L103：「照片之外還有交通管制、停車、餐廳與農民的日常工作」裡的「交通管制」沒有出處（#2826 落羽松 12-29 也是同一類問題），建議改成「交通、停車、餐廳與農民的日常工作」。
4. 選配 L51：「梅在台灣不只是一種植物，也是一組已經寫進行政與地理的符號」是塑膠句，也是對位句型。建議改成「國花、縣花與地名疊在一起，梅已經寫進台灣的行政與地理。」
5. 選配：frontmatter 的 4 個 warn 交給 prettier 或 frontmatter 工具排；正文 0 站內連結，可以在 L51 把「梅山鄉」、L83 把「梅雨」之類連到既有文章，有合適目標再連。

---

## 待決題（給哲宇）

三支都沒有碰到對外語氣、策展門檻或推翻既有決策，這一輪**不需要新掛 reserved-for-observer**。下面兩題都是既有 HOLD 的延伸，列出來是為了不要漏掉：

1. **（延伸自 #2894）Meta Muse 線的 IG 貼文要不要登記成獨立孢子？**
   - 選項 A：比照 s182、s185，IG 貼文各自用 `platform: instagram` 登記一筆，id 照 spore-db 往下配；
   - 選項 B：IG 只寫在 Threads 那筆的 highlight 裡（#2923 現在的做法），不占 id；
   - 選項 C：等 #2894 決定 id 由誰配之後再說。
   - 建議 C，因為 id 配號的權責還沒定，先登記會讓兩條線的編號更難分。
2. **（已在 HARVEST-REPLIES-PENDING 2026-12-30 §2）s191 拔乾貼文「台灣美妝圈現在都說拔乾」的更正要不要發？** 草稿已備好，本班不處理。

## LESSONS 候選

- **mixed-pr 會把「文章＋自己的配圖」誤判成混合 PR**：`pr-changed-files.mjs` L25 把所有非 .md 都算 engineering。建議把 `public/article-images/**` 歸到 content 那一側，或至少在判型時，把「只有 knowledge/_.md 和 public/article-images/_」另外歸成 `content+images`，不要掛 mixed-pr。現在每支帶圖的新文章（#2826、#2921）都會被掛一次，審核端每次都要先花時間解釋這是假的。
- **詞庫增補 PR 審核要跑轉換器 dogfood**：TERMINOLOGY-TRENDS Gate 3 查的是有沒有重複，沒有查「新規則會不會改到我們自己的正文」。`terminology-autoconvert-sweep.py` 能做這件事，但它只掃 repo 內的 yaml，不吃 PR 檔。建議 MAINTAINER-PIPELINE 審詞庫 PR 時，把新詞的 china 值拿去數 zh 正文的命中（命中 ≥1 就逐條看），或讓 sweep 工具接受 `--terms 油皮,報銷,…`。這一輪 13 條裡有 5 條會改壞自家文字（油皮包油酥、整季報銷、內場人員、開口閉口）。
- **bot 的「詞庫已有」清單不能取代雙防線**：gala 自己列了 16 個已收詞，還是漏了 `反饋`→`回饋.yaml`，因為它查的是檔名，不是 display 值。審核端要自己跑一次值掃描。
- **規則 B 的小漏洞**：exit 1 的 PR 也會想 fetch ref 來算 merge-base。dispatch 可以補一句「要基底 sha 用 `gh pr view N --json baseRefOid`，不要 fetch」。
