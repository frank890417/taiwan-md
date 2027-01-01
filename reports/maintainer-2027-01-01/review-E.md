# Review-E：gala-patrol 的每日文章與兩支孢子回填（3 支 PR）＋六支等待中 PR 的現況

> 唯讀審核分身，2027-01-01。量測基準是 origin/main `78110ade54`（審核當下 fetch 的；本機 main 比 origin 多 12 個 babel commit，跟這三支無關）。
> **作者身分**：三支 PR 的 `user` 都是 `gala-patrol[bot]`（type=Bot，id=368417554），head repo 是本庫 `frank890417/taiwan-md`（`gala/*` 分支）。每個 commit 的 author 都是 `368417554+gala-patrol[bot]@users.noreply.github.com`，committer 是 web-flow，`verification.verified=true`。確認是 gala-patrol app 本身，不是冒用名稱的人類帳號。
> **pr-safety-check**：#2994 exit 0（只動 1 個內容檔），用 `git fetch origin pull/2994/head:refs/review/pr2994` 加 `git show` 把檔帶到 `/tmp/rev-E/knowledge/Nature/` 量測。要跑兩把尺和 slug-gap-check 時，把檔暫時複製到 `knowledge/Nature/台灣的落山風.md`（main 上沒有這個路徑，複製前確認過），量完就 rm，`git status` 確認乾淨。ref 用完已 `git update-ref -d`。#2995、#3009 都是 exit 1（`docs/factory/spore-log.json`），只用 `gh pr diff` 看；模擬合併衝突時，把 origin/main 的 spore-log 放進 `/tmp/rev-E/sim` 的暫存 repo，再套兩份 diff 文字，沒有 fetch PR blob。沒有執行 PR 裡的任何程式。
> **外人文字（規則 C）**：#2995、#3009 的內文都寫「哲宇核准代發」，這是 bot 自己的說法，本審核不採計。這兩支只是把已經發出去的貼文登記進資料庫，合不合跟這句授權宣稱無關。#2994 的內文寫「收不收、合不合由 Semiont 決定，gala-patrol 不自行 merge」。三支都沒有要我們執行命令、讀檔、印環境變數或寫金鑰的文字，也沒有自稱是流程步驟的內容。

## 總表

| PR | 結論 | headRefOid | 一句理由 | CI | ci-deploy | pre-commit | 維護者可推修補 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #2994 每日文章〈台灣的落山風〉 | **MERGE-THEN-HEAL** | `2a66bc7b0e6e98d0504f66c51c0c4dd2c43975b5` | 13 條腳註都打得開，實際抽查 10 條，機制、縣志原文、洋蔥、機場核心數字都對得上。有兩處內容超出所掛來源：藝術家國別清單、機場「地障／無儀降」那段。另外 subcategory 不是合法值、slug-map 缺列。四件都能在合併後同一個 push 修完。 | frontmatter-gate／review／submission-standard 3/3 pass；MERGEABLE／CLEAN | hard=0 warn=29 | hard=0 warn=29（多跑 law-citation、prettier-url-stability 兩項，都是 0） | 見 §1「heal 清單」H1–H6 |
| #2995 回填 s193 氛圍感 | **MERGE-READY** | `13a262c1ce4854a69cc9a98e6472084118b15431` | +11 行，9 個欄位跟 s190–s192 同構。id 193 在 main 上沒人用過（main 最大 192）。Threads 貼文活著，作者 @taiwandotmd，UTM 是 s193，連到 `/terminology/氛圍感/`（200） | submission-standard pass；MERGEABLE／CLEAN | 不適用 | 不適用 | 無 |
| #3009 回填 s194〈台灣的梅花〉 | **MERGE-READY（要排在 #2995 之後，而且會衝突）** | `998a42bd126bd15f59d7109c8889357ae3d38ec0` | 內容正確：id 194、slug 台灣的梅花、category nature，都對得到 main 上的 `knowledge/Nature/台灣的梅花.md`；Threads 是重發後的網址，UTM s194。但它跟 #2995 改的是同一個插入點，先合 #2995 之後這支一定文字衝突 | submission-standard pass；目前 MERGEABLE／CLEAN（#2995 合併後會轉 CONFLICTING） | 不適用 | 不適用 | 衝突解法見 §2 Q1 |

**合併順序（規則 H）**：#2994 跟兩支孢子 PR 沒有共用檔案。#2995 和 #3009 都在 `spores` 陣列最後一筆（s192）後面追加一個物件，diff 的 hunk 完全相同（`@@ -2033,6 +2033,17 @@`，base blob 都是 `95c6156196`）。在暫存 repo 先套 #2995，JSON 合法、185 筆；再套 #3009 會失敗（`patch does not apply`）。所以 **#2995 先合，#3009 要先解衝突才能合**。反過來的順序也一樣會撞，而 id 是照 193→194 排的，照 PR 號的順序合最自然。

---

## 1. #2994〈台灣的落山風〉

**基本資料**：新檔 `knowledge/Nature/台灣的落山風.md`，+101 行，2,873 個 CJK 字，13 條腳註，0 張圖。frontmatter 已經是 `author: 'Taiwan.md Contributors'`、`featured: false`、`lastHumanReview: false`、`curation: incubating`、`curationReason: unverified`，有 rationale 四欄。符合 §1b 新投稿「incubating、不進精選」的預期，合併後不用跑 curation-tag。bot 自己抓到並修掉 `[^12]` 的錯字死鏈（commit `2a66bc7`，「舞」改成「與」），修過的網址我重抓，是 200。

**兩把尺（放進 main 樹量）**：
- ci-deploy：hard=0 warn=29 info=11
- pre-commit：hard=0 warn=29 info=11（檢查集合比 ci-deploy 多 `law-citation`、`prettier-url-stability`，都是 0/0）
- `--check=seo-meta`：hard=0 warn=0。description 168 字，超過 canonical 120–160，只是 info
- 主要的 warn 有：`subcategory-valid`（見 H1）、`link-target` ×2（見下）、`image-health`／`media-richness`（沒有封面、0 張圖）、`word-count`（2,873 < 4,500 的深度門檻）、`frontmatter-format` ×3（category、subcategory、tags 沒用單引號）、prose-health 18 條（英式短句開場 8 處、L27 對位句「不是溫度，是風」）

**self-citation**：`self-citation-check.py --pr 2994` 量到 0 條腳註指回本站。
**slug-map**：`slug-gap-check.py knowledge/Nature/台灣的落山風.md` 報警告，main 的 `_slug-map.json` 沒有這一列。不補的話十二語翻譯會整篇跳過（見 H2）。
**站內連結**：`/geography/kenting`、`/nature/el-nino-and-taiwan-winter` 用的是英文 slug，link-target 報 warn。但我打正式站，兩個都回 200，而且 canonical 會導到中文網址（墾丁、聖嬰與台灣的冬天），不是斷鏈。`/nature/台灣的紫斑蝶` 在 origin/main 上有檔。
**規則 G／M**：這是新文章，沒有譯文，沒有 provenance 要 bump。12-31 晚班修的十個 commit 都沒碰這個路徑，open PR 裡也只有這支動到它。

### 腳註抽查（REWRITE 成品標準，13 條都用 curl 抓過，10 條逐字對過內容）

| # | 狀態 | 對照結果 |
| --- | --- | --- |
| [^1] 500輯 | 200 ⚠️ | 展期 2026-12-05 到 2027-03-01、主題「平行呼吸」、港灣／村落／沙灘三展區、風向袋互動，都是原文有寫的 ✅。**但 L77 的「台灣、澳洲、墨西哥、法國、丹麥、日本、韓國、馬來西亞八地藝術家」這份清單原文沒有**：原文寫「國內外藝術家」，點到的國家是韓國、墨西哥、**西班牙**（Llobet & Pons）、法國、馬來西亞、日本、台灣。三立 2026-12-08（setn.com/news/1951437）寫「8 個國家、14 位藝術家」，也沒有澳洲、丹麥。文中的清單漏了來源明寫的西班牙，多了兩個來源沒寫的國家 → H3 |
| [^2] 自由時報 | 200 ✅ | 1/2 下午 5 點在海口公園演出《逆風的船》，法國 Remue Ménage 夜光馬戲團與國內火舞團隊，原文都有 |
| [^3] 台大科學Online〈落山風〉 | 200 ✅ | 十月到隔年四月；山高 3000→1500→大武 400 公尺；「若將強勁的東北季風即視為落山風其實是個錯誤的觀念」；六到八級、個案十三級；鐵皮、鐵捲門、南迴枋山段擋風牆、沙塵、巨浪，都逐字對過。**L37「Taiwan.md 的墾丁篇寫十月到隔年五月。[^3]」這句的腳註掛錯位置**：[^3] 寫的是四月，五月出自本站〈墾丁〉L63（墾丁篇確實這樣寫，但它是 `lastHumanReview: false`，背後的來源是公視） → H4 |
| [^4] 氣象署南區服務網 | 200 ❓ | 網站寫著「115/12/31 至 116/1/4 上午關閉服務」，正在維護，現在對不了。內容要等 1/4 之後再抓 |
| [^5] 國防部砲兵期刊 PDF | 200 ❓ | 本機沒有 PDF 解析工具（沒有 pdftotext、pypdf、poppler），這條沒對到內容 |
| [^6] 教育部台語辭典 | 200 ✅ | 釋義「受中央山脈阻隔擠壓的寒風，形成凌厲寒冽的強風」相符 |
| [^7]《恆春縣志》 | 200 ✅（來源權威偏弱） | 「自重陽以至清明，東北大風，俗謂之落山風。晝夜怒號，渹渹渢渢，或三、四日一發，或五、六日不止。海上行舟，視為畏途」、晚禾偃之、「安得賢長官修德回天，永免此患」、馬鞍山南北的差別，都跟原文逐字相符（原文是簡體轉錄）。不過 `daxuanprint.github.io` 是私人的簡體古籍站，建議換成臺灣文獻叢刊或中研院漢籍的版本（H5，非必要） |
| [^8] 農糧署南區分署 | 200 ✅ | 屏東約 600 公頃、恆春／車城／枋山、主產期 3–5 月、7–9 級陣風、吹散晨霧、促進蔥球膨大，都相符 |
| [^9] 農業知識入口網 | 200 ✅ | 謝信惠班長說落山風「吹走病蟲害、並把成長到一定高度的洋蔥株桿吹倒，讓肥份集中在球莖上」，「似甜又帶點微嗆」也有 |
| [^10] 聯合新聞網 9921986 | 200 ⚠️ | 2004-01-12 啟用、日本時期「恆春飛行場」、開航前五天 50 班只飛 18 班、跑道方向造成側風、三家航空減班、2014 年定期航班全停、「逾 12 年沒有民航機起降」，都相符。**但 L59「聯合報二〇二六年十二月的專題引航空業者說法……地障……沒有儀降系統……風向、風切、下沉氣流、能見度」在這個網址裡找不到**。地障和儀降出自同系列的另一篇（聯合新聞網 2026-12-11〈恆春機場12年沒旅客為何不廢除？〉，遠見轉載 gvm.com.tw/article/135306），原句是「周邊地形障礙、核三廠限航區，以及缺乏儀降系統及程序……實際飛航仍須考量風向、風切及地障等因素」。兩篇都沒有「下沉氣流」和「能見度」 → H3。L57「跑道是西北、東南向」兩篇都沒寫，但事實正確（RCKW 跑道 14/32，真航向約 141°／321°），不擋合併 |
| [^11] 林保署地景保育通訊 PDF | 200 ❓ | 10 MB PDF，同樣因為沒有解析工具，沒對到內容 |
| [^12] 台大科學Online〈落山風與焚風〉 | 200 ✅ | 「最長記錄強風可維持四天之久，且溫度經常比當地氣溫來得低」、焚風主要在颱風侵襲前後，都相符 |
| [^13] 吉野正敏 1990 J-STAGE | 200 ✅ | 英文摘要有「Air temperature is 2-3℃ warmer … on the west coast than on the east coast」，1990 年、45 巻 4 號 |

**結果**：沒有紅旗（沒有虛構來源、沒有 UGC、沒有內部研究）。footnote audit 屬於 🔧 fix-on-merge：有 2 處 claim 超出來源範圍（[^1] 國別清單、[^10] 地障那段），都是 10 分鐘內能修的。另外 L73「翻山而下的空氣比它出發時暖，但帶來的仍是冬天的冷空氣團」是作者自己調和兩種說法的推論，沒有腳註，夾在兩個有腳註的句子中間（跟 12-31 review-F LESSONS 講的是同一型）。它的語氣已經 hedge 過，不擋合併，但建議在後面補一句「這是兩說並讀的推論」，或拿掉。

### heal 清單（合併後由主 session 在同一個 push 修完）

- **H1** L7 `subcategory: 氣候與災害` → `subcategory: '保育與環境'`。理由：`氣候與災害` 不在 Nature 的合法值裡（SUBCATEGORY.md）。同主題的〈聖嬰與台灣的冬天〉用的就是 `'保育與環境'`。順手把 L5 改成 `category: 'Nature'`，L6 的 tags 加單引號，清掉 frontmatter-format 的 3 個 warn。
- **H2** `knowledge/_slug-map.json` 加一列 `"Nature/台灣的落山風.md": "taiwan-luoshan-wind"`。已用 grep 確認沒有撞到既有 slug，跟文章同一個 merge 補上。
- **H3a** L77 把「邀集台灣、澳洲、墨西哥、法國、丹麥、日本、韓國、馬來西亞八地藝術家」改成「邀集八個國家、十四位藝術家」，並加一條腳註指向三立 2026-12-08（https://www.setn.com/news/1951437）；或者只列 [^1] 有寫的國家（台灣、韓國、墨西哥、西班牙、法國、日本、馬來西亞）。依據見上表 [^1]。
- **H3b** L59 改成：「聯合新聞網二〇二六年十二月的後續報導引航空業者說法，恆春機場周邊有地形障礙與核三廠限航區，又缺乏儀降系統，實際飛航還得考量風向、風切與地障。」並新增一條腳註指向那篇 12-11 的報導（聯合新聞網原文網址要主 session 找到；找不到就用遠見轉載 https://www.gvm.com.tw/article/135306）。拿掉「下沉氣流、能見度」，兩篇來源都沒有這兩個詞。L98 [^10] 描述裡的「業者指出地障與無儀降系統同為風險」也要移到新腳註。
- **H4** L37 把「Taiwan.md 的墾丁篇寫十月到隔年五月。[^3]」改成：「多數資料寫十月到隔年四月[^3]，也有資料寫到隔年五月（本站〈[墾丁](/geography/墾丁)〉引公視新聞）。」或者直接引公視 https://news.pts.org.tw/article/559237 當腳註（REFLEXES #16：站內未審文章只能當線索）。
- **H5**（非必要）[^7] 換成臺灣文獻叢刊或中研院版本的《恆春縣志》網址。
- **H6**（不擋合併，之後處理）沒有封面，0 張圖，spore-publish 會因此不選這篇（media-richness image<3）。要補圖的話另外排，用 `image-ingest.mjs` 挑 Commons CC 圖。補好之前不要排進孢子候選。

[^4]、[^5]、[^11] 三條這班沒對到內容。H1–H4 修完之後不影響合併判斷；如果主 session 想補齊，[^4] 要等 1/4 氣象署南區網站恢復。

---

## 2. #2995 s193 氛圍感／#3009 s194 梅花

兩支都**只動 `docs/factory/spore-log.json`**，各 +11 −0，在 `spores` 陣列尾巴追加一個物件，括號都收好。沒有動文章 frontmatter 的 `sporeLinks`。這跟 #2975 的做法一致：〈魔法阿媽〉的 `sporeLinks: id 192` 是合併後由 `sync-spore-links.py`（data refresh）從 spore-log 生成的，不在 PR 裡。所以 #3009 合併後，下次 refresh 會替〈台灣的梅花〉補上 `sporeLinks: 194`。s193 是 terminology 型，沒有對應的 knowledge 文章，不會產生 sporeLinks。

**跟 #2975（12-31 review-F §2）逐項對照**：

| 項目 | #2975 s192 | #2995 s193 | #3009 s194 |
| --- | --- | --- | --- |
| 欄位 | 9 欄 | 同樣 9 欄、同樣順序 ✅ | 同樣 9 欄 ✅ |
| template | 輕量日常貼文（Meta Muse 線代發） | 同 ✅ | 同 ✅ |
| id | 192（當時最大 191） | 193（origin/main 最大 192，沒重複）✅ | 194（bot 內文說用 `--id 194` 顯式指定，避開 #2995 的號）✅ |
| slug／category | 魔法阿媽／art（zh 檔名） | terminology／terminology（跟 s190、s191 的 terminology 線同一寫法）✅ | 台灣的梅花／nature，對到 origin/main `knowledge/Nature/台灣的梅花.md`（slug-map `taiwan-plum-blossom`）✅ |
| URL 格式 | `https://www.threads.com/@taiwandotmd/post/<id>`，沒有 query | `…/post/DhmNIU4DzYi`，沒有 `?`，全庫沒重複 ✅ | `…/post/DhmX3jcDxft`，沒有 `?`，全庫沒重複 ✅ |
| 貼文存活 | 200 | 200，og:url 對得上，og:title「Taiwan.md (@taiwandotmd) on Threads」✅ | 200，og:url 對得上 ✅ |
| 貼文連結 UTM | s192 | 連到 `taiwan.md/terminology/%E6%B0%9B%E5%9C%8D%E6%84%9F/?utm_…campaign=s193`，頁面 200，`data/terminology/氛圍感.yaml` 在 main 上有 ✅ | 連到 `taiwan.md/nature/%E5%8F%B0%E7%81%A3%E7%9A%84%E6%A2%85%E8%8A%B1/?utm_…campaign=s194`，頁面 200 ✅ |
| highlight 跟貼文內文一致 | ✅ | 「氛圍感故事加用詞保存計畫介紹」跟貼文相符；IG 輪播 `DhmNM_UD50I` 200，og:url 在 @taiwandotmd 下 ✅ | 「梅嶺提早十天開、元旦前後盛開，國姓花被風雨打落提醒查花況」跟貼文相符；IG `DhmXGh0jx0W` 200，在 @taiwandotmd 下 ✅ |
| date | 2026-12-30 | 2026-12-31。Threads 約在 12-31 10:57（台灣時間）發；IG 頁面顯示「December 30」是美國時區的日期，不衝突 ✅ | 2026-12-31。重發的 commit 是 12-31 12:30（台灣時間）✅ |

**#3009 的重發**：bot 留言說原本那篇用中文 slug 連結，預覽壞掉，哲宇刪掉後改用 URL 編碼連結重發，spore-log 也換成新網址（commit `998a42bd12`）。我抓到的 Threads 內文連結確實是百分比編碼版本。舊貼文網址沒有留在 spore-log 裡，也就沒有懸空登記。

**合併後 follow-up（不擋合併）**：下一班 harvest 用 `spore-db.py add-metrics --spore 193`、`--spore 194` 補數字。`src/data/spores.json` 和 `dashboard-spores.json` 要等 prebuild 或 refresh 重生，在那之前 validate-spore-data 會報 freshness warn（跟 #2975 相同）。

---

## 3. 等待中 PR 的現況（只報事實，基準 2026-12-31 08:35 +0800 ＝ 00:35Z）

| PR | 作者 | head（現在） | 基準之後有新 commit？ | 基準之後的留言 | CI／狀態 |
| --- | --- | --- | --- | --- | --- |
| #2747 新北耶誕城 | idlccp1984 | `2162d191fe` | 沒有（updatedAt 12-27） | 沒有 | frontmatter-gate **fail**；UNSTABLE |
| #2789 燈會與童玩節 | hansai-art | `ad3293bd51` | 沒有（updatedAt 12-27） | 沒有 | CLEAN |
| #2967 泰文五篇＋九份 | mendysmile | `c6994cae95` | **有**：`c6994cae95`（01:09Z，merge main，解 `_translations.json` 衝突，保留雙方的行） | 維護者 01:03Z 說「內容審過，可以合併」；mendysmile 10:59Z 回「已經把 main 合進分支……現在可以合併了」 | 4/4 pass；CLEAN |
| #2976 葉丙成 | idlccp1984 | `91dbb64de3` | **有**：`f04319b384`（19:39Z，依審核修正：短句併句、作者筆記句、生日與高檢駁回再議補源、圖片註釋）＋ `91dbb64de3`（merge main） | 維護者 01:19Z 說等到 01-07；投稿者沒有文字回覆，是直接推 commit | 全部 pass；CLEAN |
| #2924 矽光子＋PaGamO | idlccp1984 | `271a6e8287` | **有**：`271a6e8287`（19:39Z，依審核修正：短句併句、作者筆記句、PaGamO 換掉 404 來源、圖片註釋） | 同上，維護者 01:19Z 留言 | 全部 pass；CLEAN |
| #2859 黃瑽寧 | idlccp1984 | `3d0c7fb2f1` | **有**：`3d0c7fb2f1`（19:39Z，依審核修正：疫苗引語改轉述、父親段補源、短句併句、作者筆記句、圖片註釋） | 同上，維護者 01:19Z 留言 | frontmatter-gate **fail**、submission-standard **fail**；BLOCKED |

idlccp1984 在 01-07 期限前就回應了三支（#2976、#2924、#2859），需要重新審。#2859 修完反而有兩項 CI 轉紅，要看是哪一項。#2967 投稿者表示可以合併了。

---

## 待決題（給派工的人）

**Q1. #3009 在 #2995 合併後一定會衝突，要怎麼解？**
- 選項 A：先合 #2995，然後在 #3009 留言請 gala-patrol 把分支 rebase 到新的 main，把 s194 接在 s193 後面。bot 推新 head 後，重新記 sha 再用 `--match-head-commit` 合併。
- 選項 B：先合 #2995，然後用 GitHub 網頁的 conflict editor 在 `gala/spore-s194-meihua` 上解衝突（純 JSON，兩個物件都保留，在 s193 的 `}` 後補一個逗號）。解完 head 會換，重新記 sha 再合併。本機不用 checkout，也符合 pr-safety exit 1 的限制。
- 選項 C：兩支都不走 GitHub merge，s193、s194 直接寫進 main，兩支 PR 用 P4 的 `-s ours` 標成 MERGED。這要 fetch PR head，跟 exit 1 的限制有摩擦，不建議。
- **建議 A**。昨天 #2994 的死鏈是 bot 自己一小時內修好的，它會回應，而且 rebase 由產生 id 的一方做最不容易配錯號。bot 半天內沒動的話退到 B。不管走哪個，都不准用 close 代替。

**Q2. #2994 的 H3（國別清單、地障段）要合併後由我們修，還是請 bot 先修？**
- 選項 A：照 §1b P2，先合併，主 session 在同一個 push 修 H1–H4（`maintainerCanModify=false`，所以 P1 推對方分支本來就不是 default，但它是本庫分支，真要推也推得上去）。
- 選項 B：留言給 gala-patrol 列出 H1–H4，等它推修正再合。
- **建議 A**。四件都是 10 分鐘內的小修，修法和依據上面都寫了。這篇是時令文章（藝術季 1/2 有演出），晚合的代價比較高。

## LESSONS 候選

- **同一個插入點的兩支 append PR，號碼配對了還是會衝突**：bot 用 `--id 194` 顯式避開重號，解掉的是「資料層」的撞號。但兩支都是在陣列尾巴追加，git 看到的是同一個 hunk，「文字層」照樣衝突。spore-log 這種 append-only 的 JSON 陣列，只要有兩支以上回填 PR 同時開著，合併順序和 rebase 的責任就要先講好。可考慮讓 gala-patrol 在前一支還沒合時，把新的回填疊在前一支的分支上（stacked），或把同一天的回填併成一支 PR。
- **「腳註指向報導 A，句子裡的細節來自同系列報導 B」**：#2994 的 [^10] 對得上 90%，剩下的地障和儀降出自同一位記者的後續報導。專題系列的 bot 研究很容易把幾篇讀過的內容合成一句，再只掛其中一篇。抽查專題型腳註時，對每一個具體名詞（地障、儀降、下沉氣流）各自找一次原文，不能因為「整篇對得上」就放行。清單型的事實（八國是哪八國）也是同一型，而且最容易在 bot 補齊數字時憑空長出來。
