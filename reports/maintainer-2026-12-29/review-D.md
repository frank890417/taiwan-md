# Review-D：aiwlulu 西語譯文＋zh 母稿校對（4 支）＋ aminzai 德語〈台灣的聖誕節〉（1 支）

> 唯讀審核分身，2026-12-29。量測基準 origin/main（審核當下 `git fetch`）。PR 檔案用 `gh api contents?ref=<headRefOid>` 取 blob 放 `/tmp/revD/<PR>/knowledge/...`，沒有 checkout，也沒有執行 PR 內的任何程式。
> 五支 `pr-safety-check.py` 都 exit 0（只動內容檔）。五支都沒有紅旗：沒動 workflows、robots/llms.txt，沒有外部 JS、大量刪除、自設 featured（都是 `featured: false`，與 zh 相同）、偽造 author（都沿用 zh 的 author）或 placeholder。PR 內文沒有指令注入文字。
> 五支都是 mergeable=MERGEABLE、mergeStateStatus=CLEAN、maintainerCanModify=true。CI 四項（check-translation／frontmatter-gate／review／submission-standard）全部 pass。
> 五支的檔案互不重疊，合併順序不限。repo 用 merge commit，PR 內 zh 修正 commit 的 SHA（8a35c652fd／12cbfcf79b／0f09bfd362／b99c69ddfa）合併後在 main 上找得到，譯文 sourceCommitSha 指向這些 commit 是有效的。

## 總表

| PR                        | 結論                | headRefOid                               | 一句理由                                                                                                                                                                                                                                                          | CI       | ci-deploy                                                                                        | pre-commit                                                              | ratio／結構／URL 對賬（對 PR 版 zh）                                                  | 撞檔                                                                                                                   | 維護者可推修補                                                                                                       |
| ------------------------- | ------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| #2893 科技展覽版圖 es     | **NEEDS-FIX**（小） | 11d4a9ea3962a30ed207fb3d219c2e2bda050658 | 譯文完整。zh 校對有一處和來源不符：PR 把「成果網頁註明量化成果主要集中在台北南港展區」改成「未說明這個數字涵蓋哪些展場」，但 history.php 原文就寫著「本次成果簡報的量化成果…主要集中於台北南港展區；…不另推估簡報未明列的高雄場數據」。其他改動都對得上來源       | 4/4 pass | es hard=0 warn=0；zh hard=0 warn=4（和 main 一樣，都是舊有 warn）                                | es hard=0 warn=0；zh hard=0 warn=4                                      | 2.55（es band 2.0–4.0）；H2 8=8；腳註 13=13；URL 多重集合 16=16 相等                  | es 在 origin/main 不存在；工作樹沒有同源未追蹤檔；其他語言 0 篇                                                        | 見 §NEEDS-FIX #2893 修補稿（zh L69＋fn1、es L74＋fn1，再補 sourceBodyHash）                                          |
| #2898 動態設計產業 es＋hi | MERGE-READY         | 500bfa2f7e8e6796ed80790da253e248caae61b2 | 片名《Motion in Taipei》改成《Taipei in Motion》，臺北市觀傳局英文公告確實寫 “Taipei in Motion”，新增的 [^14] 來源也是真的。hi 譯文的「Asia Pulse」改成 Al Jazeera，和 zh「半島電視台」一致，改掉了原本的機器誤譯。hi 的 provenance bump 指向 PR 版 zh 是對的     | 4/4 pass | es 0/0；hi 0/0；zh hard=0 warn=4（和 main 一樣）                                                 | es 0/0；hi hard=0 warn=1（description 641 字元 > 400，舊有）；zh hard=0 | es 2.81、hi 2.87（band 都是 2.0–4.0）；H2 5=5；腳註 14=14；URL 14=14 相等（兩語都是） | es 不存在；hi 是 main 上既有檔，本 PR 修改它（不是新增）；工作樹沒有同源未追蹤檔                                       | 無                                                                                                                   |
| #2901 外貿協會 es         | MERGE-READY         | b1f2435055e80c2bb5af9bbf0141180300fa1c34 | zh 有四處改動，逐條對照原文都正確：決算書 p.9「促成接洽買主逾 6.3 萬家次，包含促成 4,186 家買主對臺採購」；中央社稿「152個國家/地區」；JETRO 頁的事務所數是 2025-04-01 現在、職員 1,980 名是 2026-04-01 現在；大事紀寫「目前以13種語言版本」                      | 4/4 pass | es 0/0；zh hard=0 warn=5（main 是 4，多出 L76「這種機構在東亞並不少見。」歐化短句開場，屬 warn） | es 0/0；zh hard=0                                                       | 2.94；H2 10=10；腳註 13=13；URL 13=13 相等                                            | es 不存在；其他語言 0 篇                                                                                               | 無（L76 warn 可以不處理）                                                                                            |
| #2911 沉浸式展覽 es       | MERGE-READY         | f66257cb30b70495ae738673b0dfe44b7fc5bc3d | 決標公告：決標金額與得標廠商原始投標金額都是 19,500,000 元，招標公告寫履約期限 115年11月11日；數位時代標題就寫「93%票房達成率」；馬尼拉場官方活動頁寫 2026-01-15～03-20，台北場是 2025-11-08～2026-02-01，兩場重疊屬實；Daily Tribune 2026-01-29 的開幕報導也存在 | 4/4 pass | es 0/0；zh hard=0 warn=5（和 main 一樣）                                                         | es 0/0；zh hard=0                                                       | 2.83；H2 6=6；腳註 21=21；URL 25=25 相等                                              | es 不存在；ru/Art/immersive-exhibitions-and-projection.md 在 main 上，zh 改了之後它會變 stale（交給 babel）            | 無                                                                                                                   |
| #2915 台灣的聖誕節 de     | MERGE-READY         | 43e4a435d392ee3442aa6b73bd862b88a454d712 | 譯文完整，passthrough（image／imageCredit／imageLicense／imageSource／date／difficulty／curation／curationReason）都和 zh 一致，3 張內文圖片在 main 上都有。來源版本 329452aaaf 是 zh 目前最新的 commit。沒有 PRC 框架詞                                          | 4/4 pass | hard=0 warn=1（缺「## 圖片來源」段，zh 本身也缺）                                                | hard=0 warn=1（同上）                                                   | 3.19（de band 2.48–3.78）；H2 10=10；腳註 35=35；URL 36=36 相等                       | de 在 main 不存在（main 上已有 ar/en/es/fr/hi/id/ko/pt/ru/vi 10 語）；工作樹沒有 de 同源未追蹤檔；open PR 中沒有第二份 | 選做：補 `sourceBodyHash: 'sha256:a302f8bbe91220cd'`（= main zh body hash，用 backfill-source-body-hash 的算法驗過） |

provenance 驗算：四支 aiwlulu 譯文的 `sourceBodyHash` 我都用 `backfill-source-body-hash.body_hash_pure` 重算過，等於各自 PR 版 zh 的 body hash（18e4274140a43a11／8dd332121d3d61e5／d6888eee7d990965／9cbb289e9f050be7）。#2911 的 sourceCommitSha 只寫了 9 碼 `b99c69ddf`（其他是 10 碼），仍然能唯一解析，不影響。

## NEEDS-FIX #2893：智慧城市展 14 萬人次的範圍說明改錯了

原文照抄（history.php，2026 成果段，我在審核當下 curl 抓的）：

> 觀展與商務成果：累計超過140,000人次到場…　資料呈現原則：本次成果簡報的量化成果與主題館案例主要集中於台北南港展區；高雄場則以展期與雙城平台定位為主要資訊，因此本文件不另推估簡報未明列的高雄場數據。

main 版 zh 寫「並註明量化成果主要集中在台北南港展區」，這句和原文一致。PR 改成「未說明這個數字涵蓋哪些展場」，把一個有來源的說明拿掉，換成和來源相反的說法。es L74 和 es／zh 的 fn1 也照這個錯的說法寫了。PR 新加的「兩個數字的差額不能當成高雄場的人次」是對的，可以保留。

建議修補稿（維護者可以直接推，或請 aiwlulu 改）：

- zh L69：「…近 16 萬人次[^2]。歷屆成果網頁寫累計超過 14 萬人次，並註明頁面的量化成果主要集中在台北南港展區，不另推估高雄場數據[^1]。兩個數字的差額不能當成高雄場的人次。」
- zh fn1：「…累計超過 14 萬人次與 513 位市政貴賓，並註明量化成果主要集中於台北南港展區。2027 年台北場展期見[主辦單位公告](…id=1020)。」
- es L74 和 es fn1 照同樣意思改（例如 “…registra más de 140 000 visitas y advierte que sus datos cuantitativos se concentran principalmente en la sede de Nangang, en Taipéi, sin estimar las cifras de Kaohsiung.”）。
- 改完 zh body 後，es 的 sourceBodyHash／sourceContentHash 要重算，sourceCommitSha 改成修補 commit。

其他改動我都對照原文確認過，全部正確：1011 閉幕稿「台北與高雄雙展場同步舉行，共吸引近16萬人次」，tca.org.tw 有同一份稿；1020 公告「2027年3月16日至19日在南港展覽館2館」；ai-expo.tw/en「nearly 30,000 professionals and industry decision-makers」；DIGITIMES seminar 頁「近 5 萬名專業人士與產業決策者到場」。

## 合併後的跟進（不擋合併）

1. **四支 es 互相連到對方的 zh 版**：#2893 es 連 `/economy/外貿協會/`，#2901 es 連 `/economy/台灣科技展覽版圖`，#2911 es 連 `/economy/台灣動態設計產業`，#2898 es 連 `/art/沉浸式展覽與大型投影`。現在都標了 (en chino)，這是正確的，因為 es 版還沒上線。四支都合併之後，可以一次改成 `/es/economy/taitra/`、`/es/economy/taiwan-tech-trade-shows/`、`/es/economy/taiwan-motion-design-industry/`、`/es/art/immersive-exhibitions-and-projection/`，標籤拿掉 (en chino)，共 4 行。
2. **#2915 de 的延伸閱讀** `/culture/冬至` 有 de 版（`/de/culture/dongzhi-winter-solstice/`），可以改連 de 版；`台灣的尾牙` 和 `國定假日` 沒有 de 版，維持連 zh。
3. **#2911 合併後** ru/Art/immersive-exhibitions-and-projection.md 會落後 zh（招標金額、履約期限、票房達成率、馬尼拉場這幾段），交給 babel stale 佇列處理。
4. **#2893／#2901 的 zh** 目前沒有其他語言的譯文，不會產生 stale。

## 待決題

**Q1（#2915）德文「auf Taiwan」還是「in Taiwan」？** 這篇 de 用了 12 次「auf Taiwan」，標題也是（Weihnachten auf Taiwan）。德文傳統上對島嶼用 auf，但近年德語媒體的討論認為 auf 把台灣當成一座島，in 才是把它當成國家。TRANSLATION-de.md 對這點沒有規定。main 上 knowledge/de 的用法是 “in Taiwan” 6228 次，“auf Taiwan” 394 次。

- (a) 照收，不是主權紅線
- (b) 合併前請 contributor 或維護者把全文改成 in Taiwan，和語料慣例一致
- (c) 照收，另外在 TRANSLATION-de.md §1 補一條「預設 in Taiwan，auf Taiwan 只在明確講地理島嶼時用」
- **建議：c**（這篇照收；如果維護者有空，順手把標題改成 “Weihnachten in Taiwan”）。

**Q2（#2915，次要）** 同一篇裡「光復」有兩種譯法：一處是 “Tag der Wiedererlangung der Souveränität (Kuangfu-Tag)”，另一處是 “Gedenktag der Rückgabe Taiwans”。選項：(a) 照收 (b) 統一成一種。**建議：a**，留給之後 de 詞表處理。

**Q3（#2911，資訊）** es L64 把「中國大陸專案」譯成 “China continental”。zh 原句是拿它和「在台灣都不能用」對照，屬於 TRANSLATION-es §1 允許的「明確對照」語境，不需要改。

## 安全與資料紀錄

- PR 內文都沒有命令、讀環境變數或自稱授權的文字。#2915 內文寫「Claude Haiku 5.5 輔助、非母語審」，我照實記錄。#2911 內文說來源 #3、#12 回 403，#13 逾時，我這邊 curl smiletaiwan（#3）也只拿到 5KB 的阻擋頁；「逾 153 萬」在 zh L18 本來就有，PR 只在 L64 加了「逾」字，和 L18 一致。
- zh 母稿 Culture/台灣的聖誕節.md 的 [^7] 把 taiwan.md 自己的文章當腳註來源，這是 main 上的舊問題，和 #2915 無關，de 照譯。

## LESSONS 候選

1. **「校對母稿」PR 也可能越校越錯**：#2893 為了寫得更謹慎，把一個來源有寫的說明改成「來源未說明」。審 zh 母稿改動時，不能只核對新句子的數字，也要確認被刪掉的說法在原文是不是本來就有。被刪的那句這次反而是對的。
2. **同一位 contributor 一次送出多語系列 PR，彼此的連結只能先連 zh**：合併後需要一次 relink。可以考慮在 MAINTAINER-PIPELINE 加一條「系列翻譯 PR 全部合併後掃一次同批互連」。
3. **de 的 auf／in Taiwan 在詞表裡沒有規定**：主權詞表只管 PRC 編碼詞，介系詞這種軟框架沒有涵蓋。這是 TRANSLATION-de 的缺口。
