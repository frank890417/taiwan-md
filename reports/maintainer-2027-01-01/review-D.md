# Review-D：Jessica-yt-Lin 的 7 支 PR（郭雪湖／來源分級表／資料台灣／resilience 深色／長輩圖／滿月／英文名字）

> 唯讀審核分身，2027-01-01。量測基準 origin/main（`78110ade54`，fetch 於審核當下；本機 main ahead 12 個 babel commit，沒有一個碰到本組檔案）。
> 沒有 merge、push、留言、改 label 或 commit。臨時檔都放在 /tmp/rev-D/。
> `pr-safety-check.py`：#3034 #3048 #3049 #3050 exit 0（只動內容檔），用 `git fetch pull/N/head:refs/review/prN` 取 blob，帶進 main 樹量測，量完 `git checkout --` 還原，還原前後 `git status` 都是乾淨的。#3035 #3045 #3047 exit 1（動到內容檔以外的路徑），只讀 `gh pr diff`，沒有取 blob，也沒有執行 PR 裡的任何程式。#3035 的 JSON 是拿 diff 套在 main 版檔案的 /tmp 副本上，再由 **main 的** `scripts/tools/lib/source_registry.py` 讀取。
> 七支 PR 都是 MERGEABLE／CLEAN、maintainerCanModify=true，assignee 是 frank890417。七支的 PR 內文都沒有指令注入。每支 PR 改到的檔案，從 merge-base 之後 main 都沒有再動過（逐支 `git diff --name-only <mb> origin/main -- <files>` = 0）。七支之間沒有共用檔案，合併順序不限。

## 總表

| PR | 結論 | headRefOid | 一句理由 | CI | ci-deploy | pre-commit | 維護者可推修補 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #3034 郭雪湖 | MERGE-READY | 8c89559adeac1cc4bab7cae0c353404e23829517 | 把維基、部落格、轉載換成館藏、論文、原刊。抽查 4 條腳註原文，3 條逐字相符、1 條版面吻合。#2941 之後 main 補的 heal（ae70739905 的合理使用授權標示、1987 時間軸）都還在 | 5 pass（其餘 skipped） | hard=0 warn=5（main 現版 warn=6） | hard=0 warn=5 | 選修：影片圖說的 `<p style=…#6a7d72>` 改成 `_…_`；`[^53]` 描述補上 1937 停辦 |
| #3035 來源分級表 +30 | MERGE-READY（等級見 Q2） | bf54bdb4749875fe036edb863660d3cd0b6a7bd7 | 只新增 30 筆（高 18／中 12）。用 main 的 lib 量：`validate` 0 錯、`table_diff` 空、無重複網域、SOURCES.md 只動 marker 之間的表 | 7 pass | N/A（非文章） | N/A | 無 |
| #3045 資料台灣 2025 | MERGE-READY（小瑕疵見 Q3） | 2c32d4ab8ba926ed1890549e5467dd5d868f02b3 | 兩個數字對過官方原件：國科會 PDF 研發經費 11,380 億、占 GDP 3.96%、113 年 4.08%、民間出資 86.2%、名目 GDP 11.6%；農業部頁面肉類 91.6 公斤、+5.9%。11 語的數字全數同步 | 8 pass | N/A | N/A | 選修：見 Q3（86.8 與 +5.9% 對不上） |
| #3047 resilience 深色 | MERGE-READY | b6a9f2ec6471fda4de3a3925046e53aba4d02eea | 在既有 `:where()` 排除清單加一項 `.rz [class*='card']`，權重不變。`.rz` 全站只出現在 `resilience.template.astro` 的 `<main class="rz">`（/resilience 與 /en/resilience）。頁上卡片都自帶 `--color-surface`，拿掉 6% 疊色是正確的 | 9 pass（含 rtl-safe-css） | N/A | N/A | 無 |
| #3048 長輩圖 12 語 | MERGE-READY | e91857ccdb670a5b2d50be04e145228ac33e9b88 | 把 main f9f6747c33 的三處 zh 修正同步到 12 語（main 上只改了 zh）。12 份 provenance 都 = f9f6747c3 + zh 現值 hash `68184281270ec9bd`，合併後就是 fresh | 4 pass | 12 檔 hard=0 warn=0 | 12 檔 hard=0（1 檔 warn=1） | 無 |
| #3049 滿月 12 語 | MERGE-THEN-HEAL | f0bd59d9ceb9b445b4caae3f652523e0ae69bf14 | 方向和 main 一致：全面改用「喊鴟鴞／喊鷂婆」，13 檔的「利鷂」殘留歸零，沒有宣稱「利鷂是台語」。但新腳註 `[^14]` 的網址接錯頁（13 檔都一樣），`[^13]` 目前 404 | 5 pass | 13 檔 hard=0（zh warn=9，main 現版 warn=10） | 13 檔 hard=0 | 必修：`[^14]` 換網址，`[^13]` 修路徑（見下）。合併後 bump provenance |
| #3050 英文名字 8 處 12 語 | MERGE-THEN-HEAL（或 HOLD，見 Q1） | 9f0c2ab90f72254702a97527ee9e559db65e2972 | 把 main 只改了 zh 的修正同步到 12 語，價值高。但有兩處和 main 或原始來源相反：加回 main 決定不加的「ゆたか」（連同「全名吉成豐」、「阿美語母音轉讀」），並刪掉 PTT 推文裡實際寫著的「前面有 12 個 YC_chen」 | 5 pass | 13 檔 hard=0（zh warn=20 = main 現版） | 13 檔 hard=0（譯文各 warn 1–2） | 必修：13 檔的兩處（見下）。合併後 bump provenance |

兩把尺都在 main 樹、用 main 的 `article-health.py` 量。譯文的 pre-commit warn 是 seo-meta 那一類，不是這幾支 PR 新造成的。#3034 的 seo-meta：title 26 字、description 130 字，在 120–160 範圍內。
self-citation（`--pr N`，四支內容 PR）：腳註指回本站的都是 0 條。
slug-map：本組沒有新的 zh 檔名，不適用。diff 也沒有新增站內連結（以三點 diff 確認）。
翻譯比率（`translation-ratio-check.sh --pr`）：#3048 12/12 PASS，#3050 12/12 PASS。#3049 12/12 WARN，起因是 PR 把 zh 的 `## 延伸閱讀` 改成粗體，又新增 3 條腳註，工具拿 main 版 zh 去比。用 PR 版逐檔數過，zh 與 12 語都是 h2=6、腳註=14，兩邊一致。
主權詞：四支內容 PR 新增的行裡沒有 PRC 用語。#3050 出現「Taiwan Province」只在 1946 年《臺灣省人民回復原有姓名辦法》這個法規專名裡，屬於正當用法。
babel 重疊（規則 L）：12 語的 main 版本都是既有譯文，PR 是在上面修改，不是另開一版。本機 babel 未 commit 的工作（git status）沒有碰到這 37 個譯文檔。

---

## 逐支說明

### #3034 郭雪湖（MERGE-READY）

- **和 #2941／ae70739905 的關係**：#2941 已經合併，ae70739905 又在 main 上做了 heal（四幅北美館畫作改標「評論用途合理使用」、1987 時間軸照中央社、拿掉對位句）。PR 版把這些都保留下來：imageLicense 仍是 Fair use，圖說裡「合理使用」出現 5 次，授權段逐條寫明「館方開放宣告只涵蓋館方權利」。沒有倒退。
- **#2960**（待授權畫作聯繫窗口）是另一條線，這支 PR 沒有新增任何未授權圖檔，反而刪掉一張重複的〈南街殷賑〉靜態圖。新增的只有 YouTube 官方導覽 iframe，寫法和全站 `video-embed` 慣例一致。
- **腳註抽查（Step 3.4，4 條）**：
  - `[^34]` taifuten〈臺展 閉會在即〉：頁面逐字是「△臺灣教育會購買的部分（東洋畫）…〈圓山附近〉（三〇〇圓、郭雪湖作）」，日文原文「円山附近（三〇〇円、郭雪湖作）」，翻譯者李淑珠。✅
  - `[^17]` 內政部臺灣宗教文化地圖：頁面寫「當時看中蘇斐然…位於南街的地，蘇亦慷慨捐地」，地址迪化街一段 61 號。✅
  - `[^23]` 自由時報 2017-01-05：頁面寫「蔡總統致贈瓜地馬拉總統莫拉雷斯…郭雪湖的作品『大稻埕-南街殷賑』黃金複製畫」。✅
  - `[^53]` 蔡幸伶論文（撐「1937 年臺展停辦一年，隔年改成府展」這句）：PDF 的中文字型沒有 ToUnicode，抽不出文字。表格數字的版面是「(1927-1936) … 1937 … (1938-1943)」，和臺展十屆、停辦、府展六屆的結構吻合，算部分確認。另外，腳註描述只寫了第一屆的日程，沒提到停辦，是描述和用途對不上的小問題（選修 heal）。
- **選修 heal（P2，不擋合併）**：
  1. knowledge/People/郭雪湖.md 影片下方的圖說 `<p style="…color:#6a7d72…">…</p>` 寫死了 hex 色，深色模式下不會跟著換色。建議改成全站慣例的 `_臺北市立美術館官方導覽短片：…_`。
  2. `[^53]` 描述補一句「並整理臺展 1937 年停辦、1938 年起改由總督府主辦為府展的沿革」，要等有人實際讀到 PDF 內文才補。
- 譯文：main 上沒有任何 `translatedFrom: People/郭雪湖.md`，不會產生 stale。
- PR 內文有一題留給維護者：紙本書用 Google 圖書或國圖 primo 連結要怎麼分級。不擋合併，合併到 Q2 一起回。

### #3035 SOURCES.md＋registry.json（MERGE-READY）

- registry.json 從 2026-12-31（fcb18da726）起是 SSOT。PR 改的就是 registry.json，再用 `--write-table` 重產 SOURCES.md，做法正確。我把 diff 套到 main 版兩個檔的副本上：乾淨套用（也就是說 d3108ba675 那 5 個網域也還在），main lib 量出 190 筆、`validate()` 0 錯、`table_diff()` 為空。SOURCES.md 的變更只在 `source-registry:domains` marker 之間。
- 30 筆都是新網域，和既有網域沒有重複，也沒有被更長的既有規則覆蓋。用 main 的 `citation-score.py --unlisted` 量站上實際用量：wowlavie 36 筆／32 篇、twcenter 17/16、taifuten 15/2（其中 13 筆在郭雪湖）、tdri 14/10、taiwantoday 14/13。limeishu／moca／shungye 目前站上 0 引用，是預先登錄。
- 類型用詞新增了「博物館典藏」「研究資料庫（含社群整理）」「當事人代理機構官網」「官方新聞媒體」等 6 個。私立美術館不該用既有的「國家級典藏」，所以新增類型合理，但用詞表會變得比較散。等級判斷見 Q2。

### #3045 資料台灣（MERGE-READY）

- 國科會 PDF（新聞稿 attachments/e77dd038…）我自己寫解析器讀出了內文：圖 1 數列「8,206 8,980 9,373 10,493 11,380」「3.77 3.93 3.97 4.08 3.96」；內文「較 113 年減 0.11 個百分點」「11.6%」；經費來源「9,810 (86.2%)」。PR 的 `2024: 4.08` 修正有依據（舊值 4.1 是四捨五入後的標題數）。8.5%、11,380 億、86.2% 都相符。
- 農業部 Indicator.aspx：「每人每年肉類純糧食供給量 91.6 公斤 +5.9% 114年」「每人白米純糧食供給量 41.8 公斤」。✅
- 11 語內容檔都有 91.6／86.2，也都沒有殘留 85.8 或 10,493。threads.json 同步了。indicators 的 `decimals: 2` 可以顯示 3.96。
- 小瑕疵見 Q3。

### #3047 dark-polish.css（MERGE-READY）

diff 只有 +4/−1：註解加兩行，`:where(.hub-card, …)` 多加一項 `.rz [class*='card']`。檢查結果：
- 範圍：`.rz` 只出現在 `src/templates/resilience.template.astro:257 <main class="rz">`，用到它的只有 `src/pages/resilience.astro` 與 `src/pages/en/resilience.astro`。其他頁面不受影響。
- 權重：新增項在 `:not(:where(…))` 裡面，`:where` 權重為 0，後面各頁的覆寫不會被影響。
- 效果：`.rz-hero-card`、`.rz .rz-card`、`.rz .rz-qcard`、`.rz-open-card` 都在 resilience.css／resilience-intro.css 裡自己設了 `background: var(--color-surface)`。`.rz-cards`／`.rz-open-cards` 是格線容器，拿掉 6% 疊色才是對的。框線規則另外一條，不受影響。
- 沒有 hex、沒有 @apply，不碰 JS 也不碰 workflow。安全，範圍也夠小。

### #3048 長輩圖 12 語（MERGE-READY）

- main 的 f9f6747c33 只改了 zh（3 檔 stat 裡沒有譯文），這支 PR 補上譯文。12 語每檔都是 +9/−9，三處修正（心理學科普文章、「還記得你」＋鮮花和佛祖、巴哈姆特會員文章）逐語都到位，我抽看了 en／ja／ko／ar。
- provenance：sourceCommitSha=f9f6747c3（= main 上 zh 的最新 commit），sourceContentHash=`68184281270ec9bd`、sourceBodyHash=`a9d2690be8c17f2e`，和我用 main 的 status.py 算出的 zh 現值完全相同。合併後 status 為 fresh（same-commit）。
- 後續（不擋合併）：PR 提醒 `[^8]` 的巴哈姆特頁面現在顯示「查無此作品」，zh 母稿需要換來源或改存檔連結，可以另開 issue。

### #3049 滿月 12 語（MERGE-THEN-HEAL）

- **和 main 9c58724929／c11680e457 的關係**：main 已經把 zh 改成「喊鴟鴞」，客家改為「喊鷂婆」並引劉淑貞論文，也拒絕了「利鷂是台語」的說法。這支 PR 沒有走回頭路：沒有宣稱利鷂是台語，只是用教育部辭典補上「鴟鴞」的台語音讀。教育部頁面我逐字對過：主音讀 bā-hio̍h，宜蘭偏漳腔 lāi-hiō，臺南混合腔 lāi-hio̍rh。✅ 13 檔「利鷂／li iqu／利鹞／리요」在 main 上有 1–6 處，PR 版全部 0 處。
- **必修 heal（P2，合併後同一個 push 週期做完；因為是內容出處，不是格式債，所以不推進對方分支）**：
  1. **`[^14]` 網址接錯頁**：`https://www.moi.gov.tw/cl.aspx?n=3124` 實際是內政部「103 年簡易生命表」的 .ods 下載頁（curl 與 WebFetch 都確認 title 是「103年」），和《現代國民生育禮》無關。13 個檔（zh＋12 語）都是這個網址。可換成 `https://www.taiping.taichung.gov.tw/media/719993/%E7%8F%BE%E4%BB%A3%E5%9C%8B%E6%B0%91%E7%94%9F%E8%82%B2%E7%A6%AE.pdf`（內政部 105 年 1 月編，放在太平區公所網站，`.gov.tw`）。PDF 內文我讀到：「主家送親友滿月禮通常是男嬰送油飯、女嬰送蛋糕，今無論新生兒性別，油飯或蛋糕都可以選擇」，撐得住 zh 那句「生男孩送油飯…生女孩送蛋糕」與「現代不拘性別」。腳註標題建議改成「內政部《現代國民生育禮》（105 年 1 月編印，臺中市太平區公所網站收錄）」。如果找得到內政部官網版，優先用官網版。
  2. **`[^13]` 404**：`http://dict.th.gov.tw/term/index/2355` 走 https 是 404，走 http 從本機連線逾時。Wayback 有 `http://dict.th.gov.tw/term/view/2355`（2016-08-12）的快照，正確路徑應該是 `/term/view/`。這條腳註撐的是「抱嬰出外、持雞箠、喊鴟鴞」與「留部分紅龜回禮」，是本 PR 最核心的出處，但我沒讀到原文（Wayback 回 429）。建議 heal 時先把 13 檔改成 `/term/view/2355`，由主 session 用瀏覽器讀一次原文確認。讀不到就把這兩句的出處收斂成 `[^1]`／`[^11]` 既有來源。
  3. 選修：en 版把「鴟鴞」寫成華語拼音 _chī-xiāo_／_hǎn chī-xiāo_，再說「In Taiwanese Hokkien, eagles are called chī-xiāo」，等於把華語拼音當成台語詞。建議改成「called 鴟鴞 (bā-hio̍h …)」，拿掉華語拼音。其他語言沒有逐一看。
- **provenance（規則 G）**：12 份都是 sourceCommitSha=`c11680e45`（= main 上 zh 目前最新的 commit，不是 PR 的 commit），hash=`20fc4914964134ca`／body=`8a8ea75c56cbd295`，等於 PR 版 zh。合併後 zh 會多一個 commit（f0bd59d9ce），status 判成 **metadata-stale**（body hash 相符），babel 不會重翻。heal 完之後對 12 份跑 `bump-source-sha.py` 指到 heal commit 就會乾淨。腳註定義行不計入 body hash，所以 heal 1、2 不會讓它們變 body-drift。

### #3050 英文名字（MERGE-THEN-HEAL；Q1 選 B 則 HOLD）

- **和 main 47b3c18837／659be399d4／ab2c0a9575 的關係**：659be399d4 和 ab2c0a9575 只改了 zh。47b3c18837 改了 13 檔，但只處理 Kolas 這一處。這支 PR 把其餘修正（2001 國小英語、護照施行細則 14 條 2、4 款、長頸鹿沿革、張姓四套拼音、1946/5/21、別名規費）同步到 12 語，價值很高。
- **已核對的原文**：
  - 全國法規資料庫施行細則第 14 條：第二款「申請人首次申請護照時，無外文姓名者，以中文姓名之國家語言讀音逐字音譯為拉丁字母。」第四款列出政府外文身分證明、醫院出生證明、立案學校在學證明或畢業證書。✅
  - 領事局規費頁：「國內申請護照規費為每本新臺幣1,300元」「於受理後10個工作天（不含例假日）領取」。✅
  - `[^41]` 從 fp- 改成 cp-：兩個網址都回 200，標題相同。✅
- **必修 heal 一：PR 把 main 正確的 YC13_chen 句子改錯了**。PTT 原文推文（ww，11/28 16:15）逐字是：「我有個朋友公司email是YC13_chen@xx 問他13是什麼意思」「他說公司前面有12個YC_chen他是第十三個」。main 的寫法「因為公司裡前面已經有 12 個 YC_chen」是有來源的。PR 以「移除原帖未載的推論」為理由拿掉這句，改成泛稱的「公司裡同名縮寫太多時」，`[^25]` 也改成「呈現大型科技公司以編號區分同名縮寫信箱的職場實況」（來源沒寫是大型科技公司）。建議 zh 正文與 `[^25]` 改回 main 的寫法，12 語同步。
- **必修 heal 二（也是 Q1）：Kolas 父親日本名**。main 的決定是只寫「漢字寫作『豐』」，不加讀音，issue #3012 也回覆了「名字旁邊沒有加『ゆたか』的讀音」。PR 在 13 檔的 3 處加上「日文寫作『豊，ゆたか』（漢字作『豐』，全名吉成豐）」，`[^2]` 主連結從維基換成 nippon.com 栖來光專欄，描述寫「阿美語母音轉讀為 Yotaka」。我對了兩個原文：
  - Kolas 本人的文章（n.yam.com 2022-07-10，摘自《愛是一條線》）：「祖父母自然為父親起了個日本名，單名『豐』（讀音為Yotaka），全名『吉成 豐』。」**本人說讀音是 Yotaka，沒有寫ゆたか。**
  - nippon.com 栖來光（2018-08-01）：「『Yotaka』這個名字繼承自她的祖父，她的祖父在日本統治期曾取名『豐（ゆたか…“Yutaka”）』」。**這篇說是祖父，和本人的文章衝突**，而且兩篇都沒有「阿美語母音轉讀」的說法。
  - 結論：PR 新加的三個元素裡，「ゆたか」只有一篇把人物寫錯的二手專欄撐著，「阿美語母音轉讀」沒有任何來源，「全名吉成豐」確實是本人公開寫過的，但涉及在世公眾人物的家人，對文章也沒有加分。建議 13 檔都回到 main 的寫法：「漢字寫作『豐』」。`[^2]` 主連結可以保留換掉維基的改善，改成以 Kolas 本人文章為主連結，nippon.com 最多列為延伸。
  - 旁證：譯文把栖来光拼成「Hikari Sumirai」，正確是 Sumiki Hikari。如果保留 nippon.com，要一併改。
  - 根因之一：main 在 #3012 的回覆寫「改成『豊』」（新字體），commit 裡卻是「豐」。投稿者很可能是照著回覆去補「豊，ゆたか」。見 LESSONS 候選 2。
- **provenance**：12 份都是 sourceCommitSha=`ab2c0a9575`（main 上 zh 的最新 commit），body=`2ba7730398d20d8d`，等於 PR 版 zh 的 body。但 sourceContentHash=`af75c6534e7876e4` 和 PR 版 zh 的實值 `da651de6b794292c` 對不上，也對不上 main 現值 `53a8697d1ce662ee`，算是標錯。合併後 status 一樣會因 body 相符判成 metadata-stale。heal 一、二會改到正文，所以 zh 和 12 語要在**同一個 heal commit** 一起改，再把 12 份 bump 到那個 commit；不這樣做，babel 會把它們判成 body-drift 重翻，蓋掉投稿者的手工修改。

---

## 要派工的人決定的題目

### Q1：#3050 的「ゆたか／吉成豐」要怎麼處理？（也決定 #3050 是 MERGE-THEN-HEAL 還是 HOLD）

- A. 先合併，main 上同一個 heal commit 把 13 檔改回「漢字寫作『豐』」、`[^2]` 改以本人文章為主連結、YC13_chen 改回有來源的寫法，再 bump 12 份 provenance。留言說明原因：本人寫的讀音是 Yotaka；nippon.com 寫成祖父；PTT 推文原文確實寫了 12 個。
- B. HOLD，請投稿者自己改這兩處再合併（她 48 小時內有 7 支 PR，照 Step 3.7 走累積式留言）。
- C. 接受 PR 的寫法。
- **建議 A**。其餘 6 處修正和 12 語同步都是對的，不值得為兩處卡住。這兩處是內容判斷，照 §1b 不推進對方分支，在 main 上 heal。

### Q2：#3035 的 18 個「高」要不要照單全收？

事實：這份名單就是專業引用分的尺，一改全站分數就跟著變。18 個高裡，公立或捐助機構（TOAJ、TDRI、衛武營、臺中歌劇院、TIDF、C-LAB、MoCA）與檔案庫（taifuten、chengpo、TCAA、吳三連）照 §4.1「原件或原件保存者」的判準都站得住。要多想一下的是私立美術館（朱銘、奇美、順益、楊英風、李梅樹），還有 taifuten：它在投稿者自己的 #3034 郭雪湖裡有 13 條腳註，升成高會直接拉高那篇的分數。不過 taifuten 保存臺府展原刊，原件性質很清楚。
- A. 全收（建議）。
- B. 私立美術館降為中，其餘照收。
- C. 全部 HOLD，等哲宇過目。
- **建議 A**。判準一致，而且比 12-31 那班自己補 PBS 等網域的做法更嚴謹（每筆都附理由）。順便回覆投稿者提出的書籍連結問題（Google 圖書／archive.org／國圖 primo）：這是真的缺口，可以記進 SOURCES 的待議事項。

### Q3：#3045 肉類那句「比前一年增加 5.9%…2024 年（86.8 公斤）」要不要修？

91.6 ÷ 86.8 = +5.5%，不是 +5.9%。農業部很可能把 113 年修正成約 86.5 公斤（91.6 ÷ 1.059）。讀者自己一算就會發現兩個數字對不上。
- A. 合併後把 insight 裡的「（86.8 公斤）」拿掉，保留官方的 +5.9%（建議，一行修改，11 語也要同步拿掉）。
- B. 查農業部糧食供需年報的 113 年修正值，替換 86.8。
- C. 不動。
另外，meat 的 source.url 改成 agrstat 的「重要統計指標」頁，這頁會隨年度滾動更新，明年點進去看到的就不是 91.6。可以考慮補一個 `download` 欄位指向年報。

## 合併順序與衝突

七支 PR 的檔案沒有交集，順序不限。#3035 會改變 #3034 的引用分（taifuten 升為高），但兩支不會互相衝突。合併時用 `--merge --match-head-commit <上表 sha>`，不要 squash：#3049、#3050 譯文裡的 sourceCommitSha 指的是 main 上既有的 commit，squash 不影響它們，但 `--merge` 才能保住投稿者的譜系。

## LESSONS 候選

1. **投稿者刪掉「原帖未載」的句子前，維護者同樣要回原帖核對**：#3050 把 main 上有來源的「前面有 12 個 YC_chen」當成推論刪掉，而 PTT 原推文寫得很清楚。外部的查核回報和投稿 PR 都只是線索（REFLEXES #31 反方向也成立），包括它們說「這句沒來源」的時候。
2. **回覆 issue 時寫的字要和 commit 一字不差**：#3012 的回覆寫「改成『豊』」，commit 裡卻是「豐」，投稿者照著回覆補上「豊，ゆたか」。回覆時直接貼 commit 裡的原句，不要再重述一次。
3. **腳註網址要逐條打開看 title**：#3049 的 `[^14]` 標題、描述都很完整，網址卻是生命表下載頁。AI 協助（PR 內文寫明用了 Gemini）產生的「機構首頁式網址」（`cl.aspx?n=`）最容易張冠李戴，抽查時先抽這類網址。
4. **#3049／#3050 把 sourceCommitSha 釘在 main 上 zh 的舊 commit、hash 卻填 PR 版**，合併後一律變成 metadata-stale。這可能是投稿端工具的慣例。可以考慮讓 `check-translation` CI 提示「hash 對應的是 PR 版 zh，合併後請 bump」，或由維護班合併後固定跑一次 bump。
