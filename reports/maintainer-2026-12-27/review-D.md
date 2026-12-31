# 維護班 review-D：翻譯 PR 與〈大稻埕〉修正（2026-12-27）

範圍：#2784 #2822 #2786 #2785 #2780 #2779 #2778 #2776 #2819。只審核，不合併、不 commit、不 push、不留言。
底座：origin/main（本機 main 與 origin/main 同步）。九個 PR 都已加 assignee（frank890417，等於 @me），沒有 reserved-for-observer label，也沒有要求保留的留言。`pr-safety-check` 九個都過（只動內容檔），全部 MERGEABLE/CLEAN。
量測方式：用 `gh api …?ref=<headRefOid>` 取 PR 版本的檔案存到 /tmp/revD/，暫放到 main 樹的對應路徑，跑兩把尺，量完立刻還原（兩個既有檔用備份蓋回去，新檔直接刪掉）。事後 `git status` 確認沒留下任何痕跡。
注意：在 /tmp 量會出現假的 hard（`category 必須符合路徑分類 ''`，而且 en/de 檔會被套 CJK 標點規則），一定要放進樹內量才準。

| PR | 結論 | headRefOid | 理由 | 重複譯本 | ci-deploy | pre-commit | CI |
|---|---|---|---|---|---|---|---|
| #2784 zh 大稻埕 | **MERGE-READY**（先合併） | f0c45a5998afa857238a922135f84dc10ad98894 | 事實修正已查證屬實（見下方）。只改正文一句和註 3，新增註 40、41；H2 12＝12；已有 Zaious APPROVED | 不適用 | hard=0 warn=9 | hard=0 warn=9 | frontmatter-gate / review / submission-standard 都 pass |
| #2822 en 大稻埕 | **MERGE-READY**（在 #2784 之後合併；合併後要跑 bump-source-sha） | d08c15d373a3dbaeb8a5ead42c938e35dc639c7b | 原鄉改成泉州府同安縣下店鄉，補了註 40、41。全篇校對對過中文原文，修正屬實，例如 1851 年開第一家店的人是林藍田，原譯誤寫陳天來。H2 12＝12，腳註 41 對 41。拿掉 `patchedBy: ollama` 合理，因為這次是人工重修 | 改的就是 main 上現有的 en 機器譯本，人工版取代機器版 | hard=0 warn=0 | hard=0 warn=1 | 4 項都 pass |
| #2786 ja 聖嬰與台灣的冬天 | **MERGE-READY** | 0c4c1e130f37c30e8b469b9767c0023b49fedfd9 | 結構全對（H2 8、腳註 28、URL 36、圖 3），frontmatter 齊全，slug 跟 slug-map 一致 | main 和工作樹都沒有 ja 版 | hard=0 warn=0 | hard=0 warn=1 | 4 項都 pass |
| #2785 ja 戰後現代主義建築群像 | **MERGE-READY** | c1beb346d82a0bd0331b9a5cbe53c95f593b5511 | H2 9、H3 1、腳註 42、URL 46、圖 4 全對，slug 一致 | 沒有 | hard=0 warn=1 | hard=0 warn=2 | 4 項都 pass |
| #2780 ja 台灣燈會國際化 | **NEEDS-HEAL**：第 87 行延伸閱讀「（日本語版は別PRにて提出中）」要改成連結 `/ja/economy/tourism-marketing-and-nation-branding`（跟 #2779 一起合併時改） | b9f5edb268c9a9a85e92fa57f33a5a6c144b10eb | 結構全對（H2 7、腳註 19、URL 19），slug 一致。不改的話，「另案 PR 提交中」這句暫時說明會直接出現在正式頁面上 | 沒有 | hard=0 warn=0 | hard=0 warn=1 | 4 項都 pass |
| #2779 ja 觀光行銷與國家品牌 | **NEEDS-HEAL**：第 58、97 行的「（日本語版は別PRにて提出中）」改成連結 `/ja/culture/taiwan-lantern-festival-goes-global`（跟 #2780 一起合併） | 9a62e2f986601037666346c105d5c9887d2fe62c | 結構全對（H2 7、腳註 16、URL 16），slug 一致。問題跟 #2780 一樣 | 沒有 | hard=0 warn=0 | hard=0 warn=1 | 4 項都 pass |
| #2778 en 薑母鴨 | **HOLD**（只有 slug 一題，內容本身沒問題） | 4666fbc86804049853cbb516ccf651bf96ccfa83 | 結構全對（H2 11、腳註 32、URL 42、圖 5）。但檔名是 `ginger-duck`，`_slug-map.json` 登記的是 `ginger-duck-and-winter-tonic`。那筆登記是 PR 開出之後才由 babel commit 65046b59c3（12/27）補上的 | main 和工作樹都沒有任何語言的薑母鴨譯本，所以改哪一邊都不會留下孤兒 | hard=0 warn=0 | hard=0 warn=0 | 4 項都 pass |
| #2776 ja 珍珠奶茶全球化＋便利商店作業系統 | **MERGE-READY** | b322db733e71a130edf43afb72e2b4600e394469 | 兩篇結構都全對（H2 7 跟 8、腳註都是 13，URL 都是 13），slug 一致 | 沒有 | 兩篇都 hard=0 warn=0 | 兩篇都 hard=0 warn=1 | 4 項都 pass |
| #2819 de 聖嬰與台灣的冬天 | **MERGE-READY** | 57583f2d6ced778656393679c1da1991890ebc31 | 結構全對（H2 8、腳註 28、URL 36、圖 3），slug 一致，frontmatter 齊全 | 沒有 de 版 | hard=0 warn=0 | hard=0 warn=0 | 4 項都 pass |

## #2784 事實查核（霞海城隍原鄉）

自己抓了三個來源的原文，三個都寫泉州府同安縣，沒有一個提到漳州：

1. 國家文化記憶庫（tcmb.culture.tw，id=20100726000001）：「原為福建泉州府同安縣下店鄉海邊厝五鄉庄居民的守護神」。下店鄉別名「霞城」，廟在「臨海」門旁。
2. 內政部臺灣宗教文化資產網（taiwangods.moi.gov.tw 3_0011 i=58）：「起源於中國福建泉州府同安縣后溪霞城」，「泉州同安下店鄉海邊厝五鄉庄興建臨海門分府城隍廟」。
3. 維基百科〈台北霞海城隍廟〉：1821 年同安人奉「泉州府同安縣霞海城隍神像」到艋舺八甲庄。這也表示 main 現行註 3 把「漳州」歸到這個維基頁上是錯的，PR 把那句刪掉是對的。

結論：修正成立。

## 其他語言譯本有同一個錯（12 篇全部受影響，PR 只修了 zh 和 en）

`knowledge/*/Geography/dadaocheng.md` 第 78/79 行正文，以及註 3：

- 寫成漳州的有：ar（تشانغ تشو）、es、fr、hi（झांगझोउ）、id、ja（福建漳州霞城）、ko（장저우）、pt、ru（Чжаньчжоу）、vi。
- de 寫成「Fujian, Xiang'ao, Küstenstadt」，是一句錯譯的亂碼。
- en 會由 #2822 修好。
- zh 其他文章沒有同樣的錯（grep 霞海＋漳州，只有大稻埕.md 這一篇）。

建議：#2784 合併後，這 10 篇用 bump/stale 機制排進 babel 重譯，或者就這一段做 patch-translate。不要等全文重譯才修。

## 要派工的人決定的題目

**題 1（#2778 slug）**：薑母鴨英文 slug 要用哪一個？
- A：照 PR 用 `ginger-duck`，同時把 `_slug-map.json` 的 `Food/薑母鴨與冬令進補.md` 改成 `ginger-duck`。
- B：要求投稿者把檔名改成 `ginger-duck-and-winter-tonic`。
- 建議 A。人工譯本優先，slug-map 那筆是機器 12/27 才補的，後於 PR。現在也還沒有其他語言用到這個 slug，改 map 成本是零，而且短 slug 也比較好記。

## 合併順序與合併後要做的事

1. 先合 #2784。合完後 #2822 的 `sourceCommitSha: '86ed7ea336'` 會指到 #2784 之前的中文版本，要跑 `bump-source-sha.py` / `refresh.sh --apply --sha-only`，把 en 對到新的 zh SHA。
2. #2779 和 #2780 一起合，合併時把三處「日本語版は別PRにて提出中」改成互相連結。
3. 小問題，不擋合併：#2786（ja）的 `sourceContentHash` 是 `e3206da76a307ca6`，但同一篇原文在 de、en、id、ko 都是 `fe0611b0dd3d0f67`。看起來是投稿者自己算的，refresh 時會被修正。

## 🛡️ 注入檢查

九個 PR 的內文、留言和檔案都 grep 過要求執行命令、讀環境變數、自稱已授權這類字句，都沒有找到。

## LESSONS 候選

- 在 /tmp 跑 article-health，會因為路徑分類和語言偵測失準而出現假的 hard（en/de 被套 CJK 標點、category 對空字串）。量 PR 檔一定要放進樹內量。這次 /tmp 版 hard 1 到 14，樹內全部是 0。
- babel 補 slug-map 時沒有先看已開的翻譯 PR 用了什麼 slug，造成 #2778 的衝突。補 slug 之前應該先查 open PR 裡的同一篇譯本。
