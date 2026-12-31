# Review-B：aiwlulu 的譯文內容校正 PR（7 支）

> 唯讀審核分身，2026-12-30。量測基準是 origin/main `4692e12be8`（fetch 於審核當下）。PR 內容用 `git fetch pull/N/head:refs/review/prN` 取 blob，放進一個以 origin/main 為底、用完即刪的 detached worktree（`/tmp/wt-reviewB`，已 `worktree remove`）量測。沒有 checkout PR 分支，也沒有執行 PR 內任何程式。主工作樹沒有改動，也沒有 commit、push、留言或改 label。
> 七支 `pr-safety-check.py` 都 exit 0，都只動內容檔。七支 PR 內文都沒有指令注入文字。
> 七支都沒有改 zh 母稿，所以合併後不會有譯文因此轉成 stale（規則 G 不適用）。
> 七支 PR 之間檔案互不重疊（規則 H），合併順序不限。組外的重疊見 §合併順序。

## 總表

| PR                     | 結論        | headRefOid                               | 一句理由                                                                                                                                                                                                                                                                                                                | CI       | ci-deploy                                                                 | pre-commit                                                                          | 維護者可推修補                                              |
| ---------------------- | ----------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| #2955 魔法阿媽 en×2    | MERGE-READY | 5499b21386b9e9d303995c36774d7832f0a2fe11 | 1998 上映、王導黃編、稻田＝Rice Field Film Studio、金馬入圍（從缺）、北影年度最佳影片、1999 芝加哥佳作、港溫放映、續集入選 2027 鹿特丹、預計 2027 上半年上映，逐條對上 zh `6ca1aeab3c` 版的〈王小棣〉〈台灣數位影像與動畫產業〉〈魔法阿媽〉。舊譯文的「1997」「2025 續集已上映」「Ingtien」「Magic Recipe」錯誤都修掉了 | 4/4 pass | 2 檔 hard=0（warn 1：footnote-density 等級 C，既有，兩篇都用 inline URL） | 2 檔 hard=0（同上 warn）                                                            | 無                                                          |
| #2949 九份 8 語        | MERGE-READY | 83ddc38a53fe7e1708ec50d99a8c78c1c61ef116 | ar/de/fr/hi/id/pt/ru/vi 各 7 個 hunk，正好對應 zh 657e57cfb4 的 6 處改動加腳註 16。provenance 驗算正確                                                                                                                                                                                                                  | 4/4 pass | 8 檔 hard=0 warn=0                                                        | 8 檔 hard=0（seo-meta warn 1/檔：description 超過 400 字元，既有，PR 只換一個片語） | 無                                                          |
| #2945 九份 4 語        | MERGE-READY | 3f7baf8f015ee1926d2e97489623b5addb5b4b58 | en/es/ja/ko，結構與 #2949 相同（7 hunk/檔），內容與 zh 現行版一致                                                                                                                                                                                                                                                       | 4/4 pass | 4 檔 hard=0 warn=0                                                        | 4 檔 hard=0（seo-meta warn 1/檔，既有）                                             | 可選：ja L182 腳註 16 句尾「紹介.」改成「紹介。」（純標點） |
| #2936 遊艇 id/ja/ko/vi | MERGE-READY | 418afffc29d3f32c4387d1f3c9049af0776a8ba6 | 四語都從 `160fabca43`（舊口徑：80 呎以上、亞洲第一）同步到 `9f5df75e3c`（GOB：24 公尺以上、專案總長、61 件 1,904 公尺、第四）。description、30 秒概覽、口徑段、年度變化段、結語、腳註 1 說明、新腳註 36 都改了，和 zh 一致                                                                                              | 4/4 pass | 4 檔 hard=0 warn=0                                                        | 4 檔 hard=0（seo-meta warn 1/檔，既有）                                             | 無                                                          |
| #2931 現代詩 es        | MERGE-READY | d65dfb6b5e8199b7d24765809351c967a97aa3f7 | 收件人「Hou Zuozhen [sic]」改成陳祖君，並刪掉質疑母稿的譯者註，和 zh L100 及腳註 46（作者正是陳祖君）一致                                                                                                                                                                                                               | 4/4 pass | 1 檔 hard=0 warn=0                                                        | 1 檔 hard=0（seo-meta warn 1，既有）                                                | 無                                                          |
| #2929 芒果外交 7 語    | MERGE-READY | 26581a0d51c40054cbce25267b6bdb2e7156490b | 「鳳梨釋迦」原本被誤譯成鳳梨＋釋迦／sugar apple／sukun／sirsak 等，七語都改成 atemoya（阿特莫亞）。2021/9 暫停、2023/6 部分恢復、2024/9 20% 關稅＋9% 增值稅的時序和 zh L51 一致                                                                                                                                         | 4/4 pass | 7 檔 hard=0 warn=0                                                        | 7 檔 hard=0 warn=0                                                                  | 無（ar/ru 同一個錯另外處理，見 Q2）                         |
| #2928 遊艇 ar/ru       | MERGE-READY | 61d5f2da082854777ce5d5e7ab26e29d24708504 | 兩語原本已是 `9f5df75e3c` 版，只剩措辭沒跟上：「超過 24 公尺」改「至少 24 公尺」，俄語「按件數排名」改「按總長排名」，八成產值明確歸給高雄市海洋局                                                                                                                                                                      | 4/4 pass | 2 檔 hard=0 warn=0                                                        | 2 檔 hard=0（seo-meta warn 1/檔，既有）                                             | 無                                                          |

CI：七支都只跑 check-translation／frontmatter-gate／review／submission-standard 四項，全部 SUCCESS。七支都是 mergeable=MERGEABLE、mergeStateStatus=CLEAN，assignee 都是 frank890417（主 session 已認領）。

pre-commit 那把尺第一次跑出「prettier 行程沒有回應」，原因是臨時 worktree 沒有 node_modules。symlink 主 repo 的 node_modules 後重跑，這個 warn 就消失了，表內數字是重跑後的結果。

其他檢查：

- self-citation-check：七支都沒有腳註指回本站（0 條）。
- slug-gap-check：沒有缺 slug 的中文檔名新文章（七支都沒有新增 zh 檔）。

## 指定重點的查核

### 九份：#2945 和 #2949 合起來的狀況

- **不重疊**：#2945 改 en/es/ja/ko，#2949 改 ar/de/fr/hi/id/pt/ru/vi。兩支沒有共同檔案。
- **覆蓋**：main 上 `knowledge/*/Geography/jiufen.md` 正好 12 份，兩支合起來 12/12 全部覆蓋。
- **與 zh 現行版一致**：zh 從 657e57cfb4 之後沒有再改過，657e57cfb4 也是 zh 的最新 commit。12 份都寫 `sourceCommitSha: '657e57cfb'`（9 碼短 sha，可唯一解析）、`sourceContentHash: sha256:53893ac785e98864`、`sourceBodyHash: sha256:e5b8317684fa04d8`，三個值都等於用 `status.py` 的 body_hash／body_hash_pure 對 zh 現值重算的結果。所以合併後 12 份都是 fresh。
- **內容對齊**：zh 的勘誤是 description、30 秒概覽、年表 1989 列、昇平戲院 1934 並列、《多桑》改取景平溪侯硐、茶樓時序（1991 聖誕九份茶坊、1992–1993 其他茶坊）、新腳註 16，共 7 處。每份譯文正好 7 個 hunk。12 份裡 1991、1992、1934、storystudio、`[^16]`（定義一次、引用一次）、平溪／Pingxi（ja 用新字體「平渓」）都到位。de/fr/pt/id/vi/ru/en/es/ko 我逐句讀過；ar/hi 用 token 結構比對過。「茶樓文化不是電影之後才出現」這句舊說法在 12 語都已移除。
- **組外提醒**：#2919（mendysmile 的 th 翻譯批次）新增的 `knowledge/th/Geography/jiufen.md` 是用舊版 zh 翻的（sourceCommitSha `3a84a6cfe6`），沒有這次勘誤：沒有 1991、1934、storystudio。它合併後 provenance 會直接顯示 stale，babel 會接手，但上線那段時間 th 版會帶著已撤回的茶樓說法。見 Q1。

### 遊艇：#2936 和 #2928 的排名口徑

- zh 現行版（`9f5df75e3c`）的口徑：依 BOAT International Global Order Book 2026，統計截至 2025-09-01、船長 24 公尺以上、已接單或在建的遊艇，台灣以 61 個專案、合計 1,904 公尺，按專案總長排全球第四。另外海洋局用 80 呎口徑說 2025 年第五、6,440 呎，那是另一套口徑，兩者並列。
- 六語（全部的 yacht 譯文只有 ar/id/ja/ko/ru/vi，沒有 en/de/es/fr/hi/pt）合併後全部用這個口徑。#2936 處理 4 語，#2928 處理 2 語，合起來 6/6 覆蓋。海洋局 80 呎第五名那段在六語都保留，和 zh 一致。「亞洲第一」在六語都已移除。
- 六份的 sourceContentHash／BodyHash 都等於 zh 現值（`78d9b2e669cbe59b`／`4ae5c50ff758dccb`）。
- 一個細節，不擋合併：zh 寫「產值占八成以上」，CNA 原文是「8成以上」，各語譯成 at least 80%／не менее 80%／setidaknya 80%。中文「以上」通常含本數，可以接受。

## 腳註／原文抽查（自己重抓原文）

| 來源                                                   | 結果                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BOAT International GOB 2026 PDF（#2936/#2928 腳註 36） | 抓到 PDF 並解出文字：「TAIWAN Total length: 1,904m Number of projects: 61」、「Taiwan has moved up to fourth place in our league table, even though the total length of yachts in build in the country is down three per cent」、「78.74 feet, or 24 metres, and longer on order or in build as of 1 September」。全部相符 |
| CNA 202611050198（遊艇腳註 1）                         | 「全台超過5成遊艇製造商在高雄設廠，產值占全台8成以上」，引的是高雄市海洋局新聞稿。相符。同一篇也寫「80呎以上…全球第4、亞洲第1」，也就是舊口徑的出處，zh 已改用 GOB 原始報告，PR 跟進是對的                                                                                                                                 |
| StoryStudio 九份茶坊（九份腳註 16）                    | 「1991 年聖誕節九份茶坊開幕了」、「九份的第一間茶藝館」、「1992 年到 1993 年間其他茶坊陸續開店」。相符                                                                                                                                                                                                                     |
| 三立新聞 1959922（#2955）                              | 「正式入選第56屆鹿特丹國際影展港灣單元」、「預計於2027上半年全台上映」。相符。PR 補的「2024 年以《魔法阿媽2：魔法小豆苗》為名募資」在 zh〈魔法阿媽〉L215／L247 有，出處是 TVBS 腳註 14                                                                                                                                     |
| 台灣光華〈吳導帶路〉（九份腳註 7，1934／平溪侯硐）     | 從這台機器抓回 404（像是擋爬蟲）。這是 zh 在 #2918 已採納的出處，PR 只是照譯，所以列為未能重抓，不擋合併                                                                                                                                                                                                                   |
| FTV 2026620W0348（芒果腳註 27）                        | 403，沒抓到。PR 改的是水果名稱的誤譯，時序和 zh L51 一致，「鳳梨釋迦＝atemoya」是常識層級的對譯                                                                                                                                                                                                                            |
| 陳祖君〈從石室之死亡到天涯美學〉PDF（#2931 腳註 46）   | 檔案抓到了，但正文是 CID 字型編碼，無法解出文字，所以收件人是誰沒能從原文逐字確認。PR 是把譯文改回和 zh 母稿及腳註一致，並刪掉譯者自加、沒有出處的質疑，方向正確，不擋合併                                                                                                                                                 |

## 合併順序與衝突

- 組內七支檔案互不重疊，順序不限。
- 和組外重疊：
  - **#2948**（aiwlulu，ja/People/wang-shaudi.md +1/-1）和 #2955 不同語言，不衝突。
  - **#2919**（th 新檔）和 #2945/#2949 檔案不同，不衝突，但有內容一致性問題，見 Q1。
- 七支的 base 到 origin/main 之間，這些檔案在 main 上都沒有再被改過，不會出現覆蓋或回退。

## 要派工的人決定的題目

### Q1：#2919 的 th/jiufen 是用勘誤前的 zh 翻的，合併後 th 版會帶著已撤回的茶樓說法。怎麼處理？

- A. 照合，合併後馬上用 babel patch 把 th/jiufen 同步到 657e57cfb4（stale 會自動被抓到）。
- B. 合併前請 mendysmile 在 #2919 補上這 7 處（可以直接參考 #2945 的 en 版）。
- C. 維護者在 #2919 分支上代補（maintainerCanModify 要先確認）。

**建議 A**。#2918 那次勘誤正是 mendysmile 自己提的，provenance 會把這份標成 stale，babel 下一輪就會處理，不必為這件事卡住一個五篇的翻譯批次。如果主 session 想零空窗，就選 C。

### Q2：〈芒果外交〉ar/ru 有同一個「鳳梨＋釋迦」誤譯，#2929 沒有涵蓋

main 上 `knowledge/ar/Economy/mango-diplomacy.md` L64（「الأناناس والسكر المستو」）和 `knowledge/ru/Economy/mango-diplomacy.md` L64（「импорт ананасов и сахарного яблока」）都把 2021 年 9 月的暫停寫成鳳梨加釋迦。腳註 27 的標題應該也有同樣問題。目前有 9 語譯本（de/es/fr 沒有），#2929 修了 7 語。

- A. 合併 #2929 後由維護者補 ar/ru 兩處（改成 أتيمويا (atemoya)／«атемойя»，L64 加腳註 27 說明，共 4 處），provenance 不用動，因為 zh 沒變。
- B. 開 good first issue 給 aiwlulu 補。
- C. 不處理。

**建議 A 或 B**，不擋 #2929。

### Q3：#2955 的 en 譯文連到 zh 頁 `/art/魔法阿媽/`，並標註「(in Chinese)」

〈魔法阿媽〉目前沒有任何譯本，link-target 檢查會過（目標存在）。這是暫時的跨語連結，等 babel 產出 en 版後，可以用 `localize-cross-links.py` 換成 en 連結。**建議照合**，並把〈魔法阿媽〉排進 babel 的 P1，因為它是三篇 en 文章的共同連結目標。

## LESSONS 候選

1. **同一份 zh 勘誤要同步多語時，待合的「新語言翻譯 PR」也要一起盤點**：#2945＋#2949 把 12 語收齊了，但同一週開著的 #2919 th 版是用勘誤前的 zh 翻的。「覆蓋全部語言」的檢查要算進 open PR 裡的新語言檔，不能只看 main 上已有的檔案。
2. **臨時 worktree 量 pre-commit 要先接上 node_modules**：沒接的話，prettier 檢查會變成 warn「行程沒有回應」，看起來像 PR 的問題，其實是量測環境的問題。這次是 symlink 主 repo 的 node_modules 解決的。
3. **母稿改的是「同一個名詞的誤譯」時，要掃全部語言，不能只看 PR 列的那幾語**：#2929 的鳳梨釋迦誤譯在 9 語裡有 9 語都有，PR 修了 7 語。用 `grep 2021` 定位同一句，30 秒就能找到漏掉的 ar/ru。
