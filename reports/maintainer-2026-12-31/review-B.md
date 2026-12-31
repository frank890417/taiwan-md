# Review-B：aiwlulu 的譯文修正 i18n 第一批（5 支）

> 唯讀審核分身，2026-12-31。量測基準 origin/main `83925c8a2e`（審核當下 fetch）。PR 內容一律用 `git fetch origin pull/N/head:refs/review/prN` 取 blob 放 /tmp/rev-B/ 量測，沒有 checkout，也沒有執行 PR 內任何程式。本機 knowledge/ 樹沒放任何檔，沒有 commit、push、留言或改 label。
> 五支 `pr-safety-check.py` 都 exit 0（只動 knowledge/ 譯文）。PR 內文沒有指令注入文字。
> 五支 PR 的檔案互不重疊，而且 merge-base 之後 origin/main 上這 20 個檔都沒有新 commit（2971/2972 落後 main 106 commit、其餘落後 46，但碰到的檔都沒動過），合併順序不限，沒有衝突風險。
> 本機工作樹裡 babel 未 commit 的譯文都不是這 20 個檔（`git status --short` 逐檔確認乾淨）。

## 總表

| PR                               | 結論            | headRefOid                               | 一句理由                                                                                                                                                                                                                                                                                                         | CI       | ci-deploy                                                                                            | pre-commit                                                | 維護者可推修補                         |
| -------------------------------- | --------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------- |
| #2971 林強 ar 賈永婕             | MERGE-READY     | ec2a78b689f3ddc48bc03de44bce55a99c8f591b | 死鏈 `/ar/people/jia-yuyi/` 改成實際存在的 `/ar/people/chia-yung-chieh/`（translatedFrom=People/賈永婕.md），姓名對齊目標頁標題「جيا يونغ-جي」，導讀與 zh L105「從藝人身分轉換為公共治理動員力」意思相符                                                                                                         | 4/4 pass | 1 檔 hard=0 warn=0（main 上 warn=1 是這條斷鏈，修好了）                                              | 1 檔 hard=0 warn=1（seo-meta desc 587 字元，舊有）        | 無                                     |
| #2972 民主實驗室 vi＋我是OO人 hi | MERGE-THEN-HEAL | 852a3ae0aae199d74c5025f9c09c42d3441b915a | hi 把「內湖」從「इनलैंड झील（內陸湖）」全篇改成「नेइहू (Neihu)」、「基湖路」改成「जिहू रोड (Jihu Road)」，地址「10 巷 46 號 5 樓」與 zh L47/L52 一致，殘留 0 處。vi 導讀方向對，但少了 zh 現行版的「來源與金流不明」                                                                                             | 4/4 pass | 2 檔 hard=0 warn=0                                                                                   | 2 檔 hard=0（vi warn 2、hi warn 1，都是舊有 seo-meta 等） | vi 導讀補一句＋provenance bump（見下） |
| #2978 滅火器／楊丞琳 en 安溥     | MERGE-READY     | 92f68a71be0ec93b6a1cb978532ba1b9e070a650 | 三條 `/music/deserts-chang-anpu` 死鏈改成 `/en/music/deserts-chang-and-anpu/`（translatedFrom=Music/張懸與安溥.md），標籤對齊目標頁標題 From Deserts Chang to Anpu                                                                                                                                               | 4/4 pass | 2 檔 hard=0（fire-ex warn 1 image-health、rainie warn 1，舊有；main 上各多的 link-target warn 消失） | 2 檔 hard=0 warn 2（多 seo-meta，舊有）                   | 無                                     |
| #2979 艋舺 en/de/es/fr           | MERGE-READY     | 717f496028e5f690fcf5d123b9f64b3f115799f0 | 四語逐項對上 12-30 heal `059fbbbd24`：吳沛憶那句改掛新 [^35] CTWANT 2024-11-24，「驅離已證實無效」改寫成調查原文的結論並改掛 [^34]，[^32] 標題與說明也照 heal 改。provenance bump 經驗算正確                                                                                                                     | 4/4 pass | 4 檔 hard=0 warn=0                                                                                   | 4 檔 hard=0（warn 1–2，seo-meta 舊有）                    | 無                                     |
| #2981 王小棣 11 語魔法阿媽       | MERGE-READY     | 700e8f44a12b0ba85fc84076d813e5d18077346d | 11 語《魔法阿媽》段落對上 zh 現行 L72（`6ca1aeab3c`）：1998、王小棣導演＋黃黎明編劇、金馬入圍那屆從缺、台北電影節年度最佳影片、1999 芝加哥佳作、香港溫哥華放映、續集入選 2027 鹿特丹、2027 上半年上映。10 語連同語 `/<lang>/art/grandma-and-her-ghosts/`（皆存在），es 沒有該篇，連 zh 並標「artículo en chino」 | 4/4 pass | 11 檔 hard=0 warn 1（footnote-density 舊有）                                                         | 11 檔 hard=0（warn 1–2，舊有）                            | 無（ru 一處可選小修，見下）            |

CI：五支都是 check-translation／frontmatter-gate／review／submission-standard 四項全 pass，mergeable=MERGEABLE、mergeStateStatus=CLEAN。
兩把尺：40 份（PR 版 20＋main 版 20）各跑 ci-deploy 與 pre-commit，PR 版全 hard=0；每個 warn 數都 ≤ main 版，沒有新增 warn。
self-citation-check：五支都 0 條指回本站。translation-ratio-check：五支全 PASS（1/1、2/2、2/2、4/4、11/11）。沒有新 zh 檔，不需 slug-gap。

## 腳註／出處抽查（實際抓原文，REFLEXES #31）

1. CTWANT `ctwant.com/article/378238/`：標題〈居無定所1／艋舺公園改建現生機？居民憂心危機立現〉，2024-11-24，原文有「她正與中央機關協調，將《社會救助法》增訂『無家者專章』」。#2979 四語 [^35] 的日期與說法都對。
2. `mofaama.com/record`：1998 金馬入圍最佳動畫片（入圍、非得獎）、1998 台北電影節年度最佳影片、1999 Chicago International Children's Film Festival「Certificate of Merit, Animated Feature Films and Videos」、1999 香港、1998 溫哥華放映。#2981 各語「佳作／mention／почётный диплом／sertifikat penghargaan」都對；id 舊版「penghargaan animasi terbaik（最佳動畫）」是誤譯，這支改對了。
3. 三立 `setn.com/news/1959922`（2026-12-22）：續集《魔法阿媽2：在很遠的地方找到你》由王小棣導演暨編劇，入選第 56 屆鹿特丹影展（2027-01-28 至 02-07），預計 2027 上半年全台上映。11 語一致。
   注意：PR 內文列的是「中央社續集報導」，但譯文跟 zh 一樣掛三立，譯文本身沒問題，只是 PR 說明與實際出處不同。

## 各支細節

### #2971

- zh 林強 L105：`[賈永婕](/people/賈永婕) — 同樣完成了身分轉換的台灣公眾人物，從藝人身分轉換為公共治理動員力`。ar 新版「أعادت تعريف دورها، فانتقلت من العمل الفني إلى حشد المجتمع للمشاركة في الشأن العام」忠實。
- provenance：ar 的 sourceCommitSha=`0511ada513`，zh 林強現行是 `a9fe648403`（改的是《少年吔，安啦！》那段與新增 [^19][^20]，跟延伸閱讀無關）。ar 在 main 上本來就是 stale，**不該 bump**（bump 會把那段沒翻的內容蓋成 fresh）。PR 沒 bump，正確。之後 babel 重翻時會帶上這條正確連結（zh 母稿本來就連賈永婕）。

### #2972

- **hi（i-am-from）**：sourceCommitSha=`be13f045`＝zh 我是OO人最新 commit，hash `7528460cb857fc3b` 也等於 zh 現值，完全 fresh，只改地名不動 zh，**不需 bump**，PR 也沒 bump，正確。H2 改了會產生新錨點，`grep -rn 'i-am-from#' knowledge/hi/` 0 筆，沒有連結指向舊錨點。小瑕疵：description 仍用「टावर（塔樓）」、內文改成「इमारत（建築）」，zh 都是「大樓」，兩個都可接受，不必修。
- **vi（doublethink-lab）**：zh 這行在 `ae70739905`（12-30 heal）從「境外粉絲專頁假冒在地身分的手法」改成「自稱在地人的粉專，怎麼把來源與金流不明的內容包裝成鄉親口氣」。cc8c43d5f9→main 之間 zh 只差這一行。其他 10 語在那次 heal 已改譯並 bump 到 `ae70739905`，只剩 vi 與 hi 停在 `cc8c43d5f9`。
  PR 的 vi 新句「Cách các fanpage tự xưng là người địa phương đăng lại tin tức bằng giọng điệu của người trong vùng」（自稱在地人的粉專怎麼用在地口氣轉貼新聞），方向對，但**漏了「來源與金流不明」**這個 zh 與其他 10 語都保留的限定。這個限定是〈我是OO人〉全篇的安全閥（zh L121「並無法瞭解到這系列公司的客戶與金流來自何方」），值得補。
  **合併後修補**（knowledge/vi/Society/doublethink-lab.md，延伸閱讀〈Tôi là người OO〉那行）：
  - 導讀改成：`Cách các fanpage tự xưng là người địa phương đóng gói nội dung không rõ nguồn gốc và dòng tiền bằng giọng điệu của người đồng hương`（依據：zh 台灣民主實驗室.md L203、en/ja 同篇同行）
  - 同時 bump：`sourceCommitSha: 'ae70739905'`、`sourceContentHash: 'sha256:547ad9feeefb694d'`、`sourceBodyHash: 'sha256:7db61cc2c6aad963'`（我用 lang-sync/status.py 的 body_hash 驗算過 zh 現值，與 en 等 10 語的值一致）。修完這行後 vi 與 zh 現行版語意完全對齊，bump 是安全的。
  - 不修也不會壞站，只是 vi 留 stale、babel 之後會重翻整篇。

### #2978

- 兩篇的 zh（滅火器樂團 `5b88d3fbff`、楊丞琳 `0511ada513`）都是 main 最新，譯文 hash 都等於 zh 現值，fresh，**不需 bump**。
- fire-ex 正文「Anpu (Chang Hsien)」改成「Anpu (formerly known as Deserts Chang)」：zh L111 只寫「安溥」，這是給英文讀者的必要補註，Deserts Chang 是張懸正式英文藝名，與目標頁一致，可以接受。
- 標籤從「Chang Hsien and An-so (Zhang Xuan and Anpu)」這種拼音混雜改成目標頁標題，是改善。

### #2979

- 對照 `059fbbbd24`：zh 改了三處（吳沛憶句改掛 [^35]、「驅離已證實無效」整句改寫並改掛 [^34]、[^32] 標題「1-3」→「１」與說明刪掉「及立法委員訪談」，另新增 [^35]）。四語 diff 一對一，沒有多改也沒有漏改，不衝突。四語各有 [^35] 定義 1 條、引用 2 次，腳註總數 35 與 zh 相同。
- provenance：四語從 `eb970ef90` bump 到 `059fbbbd2`，`sourceContentHash 7a619eef5e0cf5a5`／`sourceBodyHash 686127f7749216ca` 我驗算等於 zh 艋舺.md 現值；`eb970ef902..059fbbbd24` 之間 zh 只有這次 heal，而 main 上 zh 艋舺最新 commit 就是 `059fbbbd24`。**bump 正確**。
- 其餘 8 語（ar/hi/id/ja/ko/pt/ru/vi）仍停在 `eb970ef90`、還留著舊說法（吳沛憶句掛 Right Plus），合併後依舊是 stale，babel 會接手；這不是 PR 的責任。

### #2981

- provenance：ar/de/fr/hi/ja/ko/pt/ru/vi 九語從 `20dcddf339` bump 到 `6ca1aeab3c`，`9dd0b55a3eae60c9`／`79233fa4170ce479` 驗算等於 zh 王小棣.md 現值；`20dcddf339..6ca1aeab3c` 之間 zh 只改了 L72 這一段，正好是 PR 改的段落，**bump 正確**。es、id 在 main 上已經是 `6ca1aeab3c`，PR 只修內容沒動 provenance，正確。en 在 main 上已是 `6ca1aeab3c`，不在 PR 內，不受影響。
- vi：「Vương Tiểu Địch」→「Vương Tiểu Đệ」（棣＝đệ）、「Hoàng Lệ Minh」→「Hoàng Lê Minh」（黎＝Lê），與 vi〈魔法阿媽〉專文一致，修的是既有誤譯。H2 變動會產生新錨點，PR 說 repo 內沒有連舊錨點的連結，未見反例。
- es：zh 母稿連的是 `/art/魔法阿媽`，es 沒有該篇，連 zh 並在連結後標「(artículo en chino)」，可接受。es 舊版的「[link]」怪標籤與「Rice Field Film Studio」也一併清掉了。
- 可選小修（不擋合併）：ru「вместе с Ван основавшая рисовую киностудию」把「稻田電影工作室」譯成普通名詞「一間稻米電影公司」，建議改成專名寫法，例如「киностудию „Даотянь“ (Rice Film)」。de/es「war … vorgesehen／estaba previsto」用過去式描述 2027 上映計畫，語氣略怪但不算錯。

## 合併後各譯文 provenance 一覽（規則 G）

這五支都沒改 zh 母稿，**合併後不會讓任何其他譯文變 stale**。

| PR    | 檔                         | 合併後狀態                                 | 要不要 bump                                 |
| ----- | -------------------------- | ------------------------------------------ | ------------------------------------------- |
| #2971 | ar/People/lim-giong        | stale（zh 另一段已改）                     | 不要                                        |
| #2972 | hi/Society/i-am-from       | fresh                                      | 不需要                                      |
| #2972 | vi/Society/doublethink-lab | stale                                      | 補完導讀那句後 bump 到 `ae70739905`（見上） |
| #2978 | en fire-ex、en rainie-yang | fresh                                      | 不需要                                      |
| #2979 | en/de/es/fr bangka         | fresh（PR 已 bump）                        | 已完成                                      |
| #2981 | 11 語 wang-shaudi          | fresh（PR 已 bump 9 語，es/id 原已 fresh） | 已完成                                      |

## 要派工的人決定的題目

### Q1：#2972 vi 導讀少了「來源與金流不明」，要合併後由維護者補，還是請作者改？

- A. 照原樣合併，維護者照上面那句補上並 bump provenance（一行＋三個欄位）。
- B. 請作者在 PR 內補，再合併。
- C. 照原樣合併，不補，留給 babel 重翻整篇。

**建議 A**。作者的改法本身沒錯，hi 那半邊品質很好；補一句是機械操作，而且補完就能順手 bump，省掉 babel 重翻一整篇。

## 順手發現的既有問題（不在這些 PR 範圍）

- knowledge/hi/Society/doublethink-lab.md 也停在 `cc8c43d5f9`，導讀是「इन पेजों ने खुद को स्थानीय लोगों के पेज के तौर पर कैसे पेश किया」（這些頁怎麼自稱在地人），同樣缺「來源與金流不明」。可同法補一句再 bump，或交給 babel。
- 艋舺其餘 8 語仍留著被 12-30 heal 撤掉的「驅離已證實無效」與吳沛憶掛錯出處，屬事實層錯誤（不只是 stale），建議 babel 排 P1 先處理這 8 份。

## LESSONS 候選

1. **heal 改 zh 的同時批次改譯，會漏掉一兩語**：`ae70739905` 把台灣民主實驗室 10 語一起改譯並 bump，卻漏了 vi、hi；這次是外部貢獻者剛好補上 vi，而且補得跟 zh 不完全一樣。heal 改 zh 延伸閱讀時，可在收尾加一個檢查：「同篇所有譯文 sourceCommitSha 是否都已等於新 commit」，漏的列出來。
2. **貢獻者照「目標文章內容」重寫導讀，容易偏離 zh 母稿**：#2972 vi 的寫法是讀了〈我是OO人〉本文後重寫的，事實正確卻少了母稿的限定詞。審譯文導讀時要對的是 zh 那一行，不是目標文章。
