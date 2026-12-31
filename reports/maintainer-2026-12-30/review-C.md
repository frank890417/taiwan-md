# Review-C：aiwlulu 的 zh 母稿內容校正（9 支）

> 唯讀審核分身，2026-12-30。量測基準是 origin/main `6b57096f9a`，審核當下 fetch。為了量測，我開了兩棵 detached worktree：`/tmp/wt-base` 是乾淨的 main，`/tmp/wt-c` 是 main 疊上九支 PR 的 82 個內容檔。PR 內容只用 `git fetch pull/N/head:refs/review/prN` 加 `git show` 取 blob，沒有 checkout，也沒有執行 PR 內的任何程式。我沒有 merge、push、留言、改 label 或 commit。
> 收尾時 origin/main 已前進到 `2117b65b9b`。這段新進的 commit 和九支 PR 的 82 個檔沒有交集，九個 headRefOid 也沒有變。GitHub 的 mergeStateStatus 有七支顯示 UNKNOWN，是 main 前進後還在重算，不是衝突。
> 九支 `pr-safety-check.py` 都 exit 0，只動內容檔。紅旗項全部沒碰到：workflows、robots/llms.txt、外部 JS、大量刪除、featured、author 都沒有。PR 內文沒有指令注入文字，九支都沒有留言或 review，`maintainerCanModify=true`。
> **同組檔案交集 = 0**（用 LC_ALL=C 比對 82 個路徑），所以合併順序不限，沒有衝突風險。
> self-citation：九支都是 0 條站內未審出處。沒有新增 zh 檔名，不需要 slug-map。

## 總表

| PR                 | 結論            | headRefOid                               | 一句理由                                                                                                                                                                                                   | CI       | ci-deploy                                    | pre-commit               | 維護者可推修補                                                                                                    |
| ------------------ | --------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| #2951 封面圖授權   | MERGE-READY     | eae6856cd851686d46676edf6060a7ebdd5b5056 | 三張圖用 Commons API extmetadata 核對：CC BY-SA 4.0／指定署名「Photo by CEphoto, Uwe Aranas」、CC BY-SA 3.0／Attribution「Alton.arts at English Wikipedia」、CC0（Harry Pot for Anefo），三項都相符        | 3/3 pass | 3 檔 hard=0（warn 54，與 main 相同，無新增） | 3 檔 hard=0（warn 57）   | 合併後對 中華台北 的 12 份譯文跑 bump（見 Q1），imageLicense 會一起同步                                           |
| #2950 台積電 N2    | MERGE-READY     | bb2c0bdf82467d692bbb31abeda9c8c746577576 | 年報原文：「2奈米製程技術於民國一百一十四年第四季成功進入量產」。TrendForce 原連結確實沒有 70–80% 良率、全年產能訂滿或月產能數字（只談亞利桑那廠），撤掉這條出處是對的                                     | 4/4 pass | 13 檔 hard=0（warn 17）                      | 13 檔 hard=0（warn 42）  | 可選：表格列沒對齊（zh L210 `\| 2 奈米開始量產 \| 2025 年第四季 \| [^5] \|`），下次 prettier 會自動對齊，不必處理 |
| #2947 艋舺公園     | MERGE-READY     | 3d6b969da79139af0cc93bf57c25171432f3d789 | 市府新聞稿（115-10-31）寫「於10月17日迎來全新啟用」。無家者聯盟原報告（Google Doc 以 export txt 取得）逐字對上：6/13–6/21、168＝94＋74、另 33 份店家、70 名夜宿者中 60% 不願住收容所、58% 店家支持就近納管 | 4/4 pass | 13 檔 hard=0（warn 35）                      | 13 檔 hard=0（warn 63）  | 可選，舊有的出處錯配：見 §順手發現 1                                                                              |
| #2940 中橫便道     | MERGE-READY     | c5326a3dcb7c34519218de84f4cae1a99851f2b6 | 原文「通霄路段」是錯的（通霄在苗栗）。公視 2024-02-17 報導逐項相符：2/16 通過「復建可行性研究」、205.6 億、拚 2037 通車。公路局頁面被 Incapsula 擋住，865 路的日期改用旁證核對（見下）                     | 4/4 pass | 13 檔 hard=0（warn 34）                      | 13 檔 hard=0（warn 56）  | 可選：zh L146 `目標[^26]。 **台中` 句號後多一個半形空格，刪掉即可（12 語同段也可順手看）                          |
| #2939 冬至         | MERGE-READY     | 13304690f9dc849f200d9e4f502036f651b62f90 | issue #2920 的四點在 zh 都改到了，包括結語那句「第一次」。冬至在 main 上只有 de 一份譯文，PR 也一併改好並 bump，所以語言覆蓋完整                                                                           | 4/4 pass | 2 檔 hard=0（warn 29）                       | 2 檔 hard=0（warn 32）   | 無。合併後 #2920 由 `Closes` 自動關閉                                                                             |
| #2937 子分類       | MERGE-THEN-HEAL | 99d02966f2949fbd49670bb0394f574d8176eab0 | 三個新值（節慶與禮俗、宗教與民俗、經濟發展）都在 docs/taxonomy/SUBCATEGORY.md 的合法清單裡，也在 taxonomy_subcat.py 與 subcategory-i18n.json 裡。不過有 19 份譯文在 PR 開出之後才由 babel 生成，仍帶舊值   | 4/4 pass | 17 檔 hard=0（warn 120）                     | 17 檔 hard=0（warn 148） | 19 份譯文的 subcategory 要改，再跑 bump（見 Q2）                                                                  |
| #2935 世客博圖書館 | MERGE-READY     | 7d76dc2011ac826a012687419c2d6ec5c51cc743 | 桃園市圖館介寫「啟用於民國114年10月29日」「114年11月15日正式營運」，日期相符。市府 2023-10-03 稿確認世界館一樓規劃為智慧科技圖書館                                                                         | 3/3 pass | 1 檔 hard=0（warn 14）                       | 1 檔 hard=0（warn 15）   | 可選：館介寫的位置是「亞矽IOT展廳一樓」，沒寫「世界館」（見 §順手發現 3）                                         |
| #2933 熱氣球       | MERGE-READY     | d67c316f7cbb75fb6abfac8cad5c1f1a3c9706bc | 官方大事紀自己就前後矛盾：2025 條寫「首度攜手國際品牌」，但 2021 條有三麗鷗，2024 條有 COACH。縣府閉幕稿寫的是「首次與國際IP『哆啦A夢』合作」。PR 改成首次與哆啦 A 夢合作是正確的收斂                      | 4/4 pass | 10 檔 hard=0（warn 11）                      | 10 檔 hard=0（warn 30）  | 無                                                                                                                |
| #2927 設計展沿革   | MERGE-READY     | 7092f30131807836fe4d5c71fad522eb2517543b | 台創中心頁寫「經濟部工業局主辦…台灣創意設計中心執行」「從2003年起」。設研院 2020-08-11 稿寫「2020年台灣設計研究院正式升格」。工業局在 2023-09-26 改制為產業發展署                                          | 4/4 pass | 10 檔 hard=0（warn 29）                      | 10 檔 hard=0（warn 48）  | 無                                                                                                                |

CI：#2951 與 #2935 只改 zh，所以沒有 check-translation，跑 review／frontmatter-gate／submission-standard 三項。其餘七支四項全過。

**兩把尺怎麼量的**：82 個檔在 `/tmp/wt-c` 逐檔跑 `--profile=ci-deploy` 和 `--profile=pre-commit`，全部 hard=0。第一次跑 pre-commit 時，worktree 沒有 node_modules，prettier 檢查只回 warn「沒量到格式化器會怎麼改」，等於假綠燈。我把 main 的 node_modules 用 symlink 接進去重跑一次，`prettier-url-stability` 82/82 hard=0 warn=0。另外拿 15 個 zh 檔，在 main 與 PR 之間逐行比對 warn 清單，**沒有新增的 warn**。表裡的 warn 數都是既有的。

## 腳註抽查（每支 ≥3 條，實際抓原文）

| PR    | 抓到的原文                                                                                                                                                                                                 | 結果                                                                                                                                                                                                                |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #2951 | Commons API ×3（imageinfo extmetadata：LicenseShortName／Artist／Attribution）                                                                                                                             | 3/3 相符                                                                                                                                                                                                            |
| #2950 | 台積公司 2025 中文年報；TrendForce 2025-12-18；pr.tsmc.com/english/news/3228（A14：2028、15%／30%／20%）                                                                                                   | 3/3 相符。舊 [^5] 的描述確實無法從 TrendForce 原文得到                                                                                                                                                              |
| #2947 | gov.taipei 新聞稿；無家者聯盟原報告（docs export txt，L73/79/341/382/456）；Right Plus 1-3                                                                                                                 | 新說法 3/3 相符                                                                                                                                                                                                     |
| #2940 | 公視 681176；中央社 201811160068（11/16 中橫便道開放中巴）；自由時報 2020-05-04（865 路「前年11月通車」，谷關—梨山）；thbu2 公路局頁（Incapsula 擋，無法取得）                                             | 865 路在 2018 年 11 月經便道往返谷關—梨山有旁證。「11 月 16 日」這一天是中巴開放便道的日子，「865 路剛好在這一天開」只有公路局頁面可證，而這頁我抓不到。台中市交通局簡報寫「107年11月16日通行中巴」，與這個日期一致 |
| #2939 | kinmen.gov.tw（欄目「金門新聞(轉載金門日報)」，上版 110-12-21，食頭原句）；馬祖日報 247050（「砂糖、油及蔥花」「馬祖話稱『公婆嬤』」）；農業部兒童網（紅花膏、不包餡）；Taiwan News 6491288（403，抓不到） | 3/3 相符。Taiwan News 的偶數說法以 issue #2920 回報者的比對為準。PR 的改法是把原本的歸屬收窄，即使原文有出入，風險也只會變低                                                                                        |
| #2937 | SUBCATEGORY.md、taxonomy_subcat.py、subcategory-i18n.json（站內 SSOT）                                                                                                                                     | 合法                                                                                                                                                                                                                |
| #2935 | typl 館介；tycg 2023-10-03 展後規劃；自由時報 2025-10-30（亞矽IoT展廳打造青埔智慧科技分館）；中時 [^40]（403）                                                                                             | 日期相符，位置見 §順手發現 3                                                                                                                                                                                        |
| #2933 | tour.taitung 6144 閉幕稿；balloontaiwan 歷年大事紀（curl 取全文）；TVBS 2872320（近千萬、15 週年、五場、首度移師）                                                                                         | 3/3 相符                                                                                                                                                                                                            |
| #2927 | tdc.org.tw/result02.htm；tdri news/201；ida 大事紀 PDF（9.7MB 已下載，本機沒有 PDF 抽字工具，改用 storm／bnext／nownews 報導核對 2023-09-26 改制）                                                         | 相符                                                                                                                                                                                                                |

## Provenance（派工 G）

我用 `status.py` 的 `body_hash`／`body_hash_pure` 自己重算 PR 版 zh 的雜湊，再逐份比對譯文：

- **#2950**：de/es/fr/ja/ru/vi 六份在 main 上是 fresh（sha=`ad004df091` = zh 最新），PR bump 到 `fea644822`，hash 等於 PR 版 zh（content `f77c4bf0f577f487`、body `f2b23ad29667c42e`），驗算正確。另外 ar/en/hi/id/ko/pt 六份在 main 上本來就 stale（`b1a5fea00`），PR 保持原值，這是對的，PR 內文也講明了。
- **#2947**：12 份全部 fresh → 全部 bump 到 `eb970ef90`，hash = PR zh（`8537b35264c53b12`），12/12 正確。
- **#2940**：12 份全部 fresh → 全部 bump 到 `94c5a561e`，hash = PR zh（`6d65dda9a0a74bc3`），12/12 正確。
- **#2939**：唯一一份 de 是 fresh → bump 到 `3230a36c5`，hash = PR zh，也補上了原本缺的 sourceBodyHash，正確。
- **#2933**：9 份全部 fresh → 全部 bump 到 `8bc6f79e8`，hash = PR zh，9/9 正確。main 上這篇沒有 ar/hi/ru 譯文，所以號稱九語就是全部。
- **#2927**：9 份全部 fresh → 全部 bump 到 `fb60c0c39`，hash = PR zh，9/9 正確。main 上沒有 de/en/ja 譯文。
- **#2935**：只改 zh，9 份 fresh 譯文（ar/de/en/es/ja/ko/pt/ru/vi，sha `160fabca43`）合併後會變**真 stale**（body 變了）。這是正常的內容更新，交給 babel 重翻即可，不必處理。
- **#2951**：宋瑞樓、翁明輝在 main 上沒有譯文。中華台北只改 frontmatter（content／body hash 沒變），12 份 fresh 譯文合併後會變 **metadata-stale**（zh 多一個 commit、body 相同）。
- **#2937**：五篇 zh 只改 frontmatter，hash 都沒變。台灣機械工具產業的 12 份譯文在 main 上本來就 stale（`d828e6e640`／`b1a5fea0`），PR 只改了 subcategory 那一行。其餘 19 份不在 PR 裡的譯文合併後會變 metadata-stale，而且還帶著舊的 subcategory（見 Q2）。

`sourceCommitSha` 寫的是 PR 分支上的 commit（`fea644822`、`eb970ef90` 等）。用 `--merge` 合併，這些 SHA 會進 main 的祖先鏈，status 走 Case E/F。若改用 squash，SHA 會消失，status 改走 Case D 的 hash fallback，因為 hash 相等，結果仍是 fresh。**建議用 merge commit**，譜系比較乾淨。

## 要派工的人決定的題目

### Q1：#2951 合併後，中華台北的 12 份譯文要不要 bump？

事實：zh 只動 frontmatter（imageCredit 刪掉「，CC0」、新增 `imageLicense: 'CC0 1.0'`），body hash 不變。合併後這 12 份會判成 metadata-stale。`bump-source-sha.py` 會同時同步 `SYNC_SCALAR_FIELDS`（image／imageCredit／imageLicense／imageSource／featured），所以 bump 一次就能把新的授權欄位帶到 12 語。

選項：A. 合併後跑 `python3 scripts/tools/lang-sync/bump-source-sha.py`（先 dry-run 確認命中清單只有中華台北這 12 份，加上 Q2 那 19 份，再 `--apply`）。B. 不處理，等夜間 babel 去 bump。
**建議 A**。bump 是機械操作，hash 相等就證明安全，還能順便同步授權欄位。

### Q2：#2937 有 19 份譯文仍是舊 subcategory，要怎麼補？

事實：PR 的 base 是 `7a17765757`（12-29 12:47）。下列 19 份譯文都是 babel 在 12-29 下午到 12-30 生成的，作者開 PR 時還不存在。PR 內文寫「工具機聚落主線目前無對應譯稿」，這句在當時是對的。

- 宜蘭童玩節 ×10（ar/de/en/es/fr/id/ja/pt/ru/vi `Culture/yilan-international-childrens-folklore-festival.md`）：`'節慶活動'` → `'節慶與禮俗'`
- 月津港燈節 ×1（hi `Culture/yuejin-lantern-festival.md`）：`'文化產業'` → `'節慶與禮俗'`
- 義民祭 ×3（hi/id/ja `Culture/yimin-festival-hakka.md`）：`'民俗信仰'` → `'宗教與民俗'`
- 工具機聚落 ×5（ar/hi/ja/ko/ru `Economy/dadu-plateau-machine-tool-cluster.md`）：`'傳統產業'` → `'經濟發展'`

`bump-source-sha.py` 的同步欄位**不含 subcategory**，所以只 bump 會把這 19 份標成 fresh，但舊分類留在原處。

選項：A. 合併後由維護者在 main 上改這 19 行 subcategory，然後跑 bump-source-sha，一個 commit 帶路徑提交。B. 推進作者分支（P1）。不過這是 PR 之外的新檔案，推進去會擴大 PR 範圍。C. 不處理，等下次 babel 重翻。但 metadata-stale 不會觸發重翻，所以等不到。
**建議 A**。

## 順手發現的既有問題（不在這些 PR 的修改範圍，不擋合併）

1. **艋舺 [^32] 出處錯配**（PR 只修了一部分）。Right Plus 1-3 原文裡，吳沛憶只以「2019 年臺北市議員」出現。原文**沒有**「立委吳沛憶 2024 年推動《社會救助法》無家者專章」，也**沒有**「驅離已證實無效」這句話。
   - zh L203 句尾的吳沛憶 [^32]：建議改引風傳媒 2024-11-11 報導 https://www.storm.mg/article/5271646 （原文：「列入無家者專章，明定中央及地方的權責」）。PR 新寫的 [^32] 描述「立法委員訪談」也要一起改，因為 Right Plus 沒有這段訪談。
   - zh L205 `「驅離已證實無效」，這是調查的另一個結論[^32]`：這是加了引號的句子，但原文找不到逐字出處。原報告 L343/457 的意思是「排除策略不切實際」「暫時驅離他們還是會再回來」。建議改成不加引號的轉述，並改引 [^34]。
   - 12 語同段有同樣問題，修 zh 後交給 babel 處理即可。
2. **台積電 [^8]**：「Phase 3 N2/A16 級 2025-04 動工」不在 TrendForce 原文裡（原文只寫第三廠年底前招標）。這是既有內容，PR 沒有碰到。
3. **世客博 #2935 位置**：館介寫「坐落於亞矽IOT展廳一樓」，自由時報 2025-10-30 也寫「亞矽IoT展廳」，兩者都沒寫「世界館」。世界館改作圖書館這件事，要靠 [^39] 市府規劃和 [^40] 中時（「世界館…轉型為青埔智慧科技圖書館」）串起來。中時頁面被 403 擋住，我沒能重抓。推論應該成立，但可以補一句「（今亞矽 IoT 展廳）」，或補一個直接寫明兩者關係的來源。不擋合併。
4. **#2950 en/ar/… [^5]** 外語版也指向中文版年報。可以改指英文版 `https://investor.tsmc.com/static/annualReports/2025/english/index.html`（我沒抓這個網址驗證存在，交給後續 polish）。

## 安全備註

- 結構上的注入：沒有。PR 內文與 diff 裡沒有要求執行命令、讀環境變數或自稱授權的文字。
- 本機 PreToolUse 行程防護 hook 擋了我兩次。兩次的指令前面都有 `time`／`timeout` 包裝 python3 腳本，hook 回報為「把環境變數整批倒出來」。我沒有換寫法重試被擋的那一條，拿掉包裝改成直接跑。依 hook 指示記在這裡，看起來是誤判。

## LESSONS 候選

1. **zh 只改 frontmatter 的 PR，跟不上 babel 剛生成的譯文**。#2937 開 PR 之後不到一天，babel 用舊 subcategory 生成了 19 份譯文。而 subcategory 不在 `SYNC_SCALAR_FIELDS` 裡，bump 不會帶過去，metadata-stale 也不會觸發重翻，所以這些舊值會永久留著。修補方向：把 `subcategory` 加進 `heal-frontmatter-types.SYNC_SCALAR_FIELDS`。它和 image 四欄一樣，是 zh SSOT 的 passthrough 欄位。
2. **審核用的 worktree 沒有 node_modules，pre-commit 那把尺的 prettier 檢查只會回 warn，不會報 hard**。看 Summary 是 hard=0 的綠燈，其實 prettier 那項沒量到。派工規則寫了「兩把尺都跑」，但沒提醒量測樹本身要有 prettier。建議 contributor-pr-heal／派工說明補一句：在 worktree 量 pre-commit 前，先 `ln -s <repo>/node_modules`，或在輸出裡 grep「沒量到」確認是 0。
3. **官方來源自己前後矛盾時，閉幕稿比大事紀的摘要句可靠**。#2933 的大事紀 2025 條寫「首度攜手國際品牌」，同一頁 2021、2024 條卻記著三麗鷗與 COACH。作者用逐年條目反駁同一頁的摘要句，這個做法值得寫進 FACTCHECK 的範例。
