# Review-A：aiwlulu 的 i18n 錯鏈／延伸閱讀修復 PR（13 支）

> 唯讀審核分身，2026-12-30。量測基準 origin/main `cf51aa4348`（審核當下 fetch）。13 支 `pr-safety-check.py` 都 exit 0（只動內容檔），所以用 `git fetch origin pull/N/head:refs/review/prN` 取 blob，**沒有 checkout，也沒有執行 PR 裡任何程式**。
> 量測方式：在 `/tmp/revA-wt`（origin/main 的 detached worktree，node_modules 用 symlink 指向主 repo）把 39 個 PR 檔蓋上去，跑 main 的 article-health。主工作樹沒有動。
> 13 支 PR 的 39 個檔案互不重疊，跟本機工作樹裡平行寫手的未提交檔也不重疊，**合併順序不限**。
> 紅旗都沒中：workflows、robots/llms.txt、外部 JS、大量刪除、featured、author、placeholder 一項都沒有。PR 內文和 diff 裡沒有要我們執行命令、讀檔或印環境變數的文字（鐵律 11）。
> 13 支都是 MERGEABLE / CLEAN / maintainerCanModify=true，assignee=frank890417。CI 四項（review / frontmatter-gate / submission-standard / check-translation）全部 SUCCESS。

## 總表

| PR                                    | 結論                                                    | headRefOid                               | 一句理由                                                                                                                                                                                                 | CI       | ci-deploy                                                                                       | pre-commit                                              | 維護者可推修補                                  |
| ------------------------------------- | ------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------- |
| #2956 黃仁勳 fr/id                    | MERGE-THEN-HEAL                                         | 075108f6f009f4e55af2c0746047f83f6c989d96 | 7 條新連結都對；「世界英雄」指的是台灣不是台積電，這點改對了，已對原始報導查過（見 Q1）。不過 id 版還留著一條同類錯鏈和兩條跨語連結                                                                      | 4/4 pass | 2 檔 hard=0（warn 1：id L162 link-target，舊有）                                                | 2 檔 hard=0（warn 3：上面那條，加上 fr/id 的 seo-meta） | 見下方 §Heal-1                                  |
| #2954 台灣民主實驗室 hi               | MERGE-READY                                             | fd2861458dc9ae87a6659f56903432d5805b509e | 2 條連結指向 認知作戰／我是OO人 的 hi 版。導讀改寫跟 zh 母稿 L203 不一樣，但貼合目標文章（內湖本土業者、金流不明），反而是 zh 母稿寫錯（見 Q2）                                                          | 4/4 pass | 1 檔 hard=0 warn=0                                                                              | 1 檔 hard=0（seo-meta warn 1，舊有）                    | 無（zh 母稿上游修正見 Q2）                      |
| #2953 法語三篇                        | MERGE-READY                                             | 54516e73a6bcc220f5ee8a0c9f5aee421854091c | 4 條連結都對（乙未之役、藍染、搖滾史、金曲獎）。日記期間「1895 年 9 月下旬至 12 月 17 日」跟 zh 正文 L67 和註 9 一致；金曲獎說明跟 zh L179「最佳台語專輯這個獎項背後的制度」一致；去掉的是多出來的方括號 | 4/4 pass | 3 檔 hard=0 warn=0                                                                              | 3 檔 hard=0（seo-meta warn 3，舊有）                    | 無                                              |
| #2952 義大世界／偏鄉教育 en           | MERGE-READY                                             | fea757a80ffe0ccf96aac45403820df0e5a97b19 | 大小寫錯的絕對網址改成 `/en/lifestyle/formosa-fun-coast/`；雜學校改連 `/en/society/za-share/`（translatedFrom=Society/雜學校.md），標籤改成 Za School，並拿掉過時的「zh only」                           | 4/4 pass | 2 檔 hard=0 warn=0                                                                              | 2 檔 hard=0（seo-meta warn 1）                          | 無                                              |
| #2948 張雨生／王小棣 ja               | MERGE-READY                                             | 83ae45bcc40976b1f25b449cd6c19f950d617450 | 2 條連結改到 台灣流行音樂／植劇場 的 ja 版，只改 href                                                                                                                                                    | 4/4 pass | 2 檔 hard=0（footnote-density warn 1，舊有）                                                    | 2 檔 hard=0（另有 seo-meta 2）                          | 無                                              |
| #2946 開放文化基金會／平埔族 vi       | MERGE-READY                                             | b88d8e81c4aa4e6d82e866c6a2b333800ca3f7d0 | 2 條連結改到 知識庫／16 族文化地圖 的 vi 版，只改 href                                                                                                                                                   | 4/4 pass | 2 檔 hard=0 warn=0                                                                              | 2 檔 hard=0（seo-meta 2）                               | 無                                              |
| #2944 三七五減租 en/ja                | MERGE-READY                                             | ea361c27c698b2791219be4da08cad46a74ea2ba | 4 條連結改到 戰後重建／美援／經濟奇蹟，只改 href。ja L176 的 `/history/國民政府遷台與戰後重建` 留著 zh 連結是對的，因為 main 上沒有這篇的 ja 版                                                          | 4/4 pass | 2 檔 hard=0 warn=0                                                                              | 2 檔 hard=0（seo-meta 2）                               | 無                                              |
| #2938 陳澄波／李昌鈺 ja               | MERGE-READY                                             | b96164b5a654a498b1579d91710eac9940601c33 | 2 條正文連結改到 轉型正義／白色恐怖 的 ja 版，只改 href                                                                                                                                                  | 4/4 pass | 2 檔 hard=0（warn 3，都是舊有的 footnote-density／圖片來源）                                    | 2 檔 hard=0（另有 seo-meta 2）                          | 無                                              |
| #2934 李仙得 ko                       | MERGE-READY                                             | a51c8a058eadf1dbb7fe7ab67409eedc61ec595a | 3 條正文連結改到 清治時期／原住民族正名／史溫侯 的 ko 版，只改 href                                                                                                                                      | 4/4 pass | 1 檔 hard=0 warn=0                                                                              | 1 檔 hard=0（seo-meta 1）                               | 無                                              |
| #2932 滅火器 vi                       | MERGE-READY                                             | b8324f10d0579109c299e662f7e29cfc72ac7fa3 | 4 條延伸閱讀改到 搖滾史／音樂祭／張懸與安溥／濁水溪公社 的 vi 版，只改 href                                                                                                                              | 4/4 pass | 1 檔 hard=0（圖片來源 warn 1，舊有）                                                            | 1 檔 hard=0（warn 1）                                   | 無                                              |
| #2930 原住民族語言 ja 五篇            | MERGE-READY                                             | 8304f22f98d297ab26aa2019b7071f290c9f9b13 | 4 條舊路徑改成語言復振運動的正式 slug；mandarin-evolution 拿掉 7 處 `[x](url)(url)` 多印出來的 `(url)`，文字沒有其他改動                                                                                 | 4/4 pass | 5 檔 hard=0（warn 6，都是舊有的 footnote-density／圖片來源）                                    | 5 檔 hard=0（另有 seo-meta 5）                          | 無                                              |
| #2926 Game Jam zh+11 語               | MERGE-READY（**必須用 `--merge`，不能 squash**，見 Q3） | c5f0cac909701fc3411e4e0febe3edd47fa8861a | zh 母稿 3 條 `/zh-tw/...` 死鏈修好，11 個譯本 33 條連結都改成同語目標。de「Red Velvet Games」改正為 Red Candle Games，vi 混進中文的篇名也改正了。12 份譯文的 provenance bump 經驗算正確                  | 4/4 pass | 13 檔 hard=0（zh 有 15 條 warn，都是舊有：篇幅、分號、subcategory「遊戲產業」不在 taxonomy 等） | 13 檔 hard=0（另有 seo-meta 11）                        | 無（zh 的舊 warn 不是這支 PR 造成的，另案處理） |
| #2925 沉浸式展覽／TAITRA／動態設計 es | MERGE-READY                                             | b00a6ad7649fab71e09a0ce1717f176606971849 | 4 處原本暫連 zh 版的連結改連已上線的 es 版，並拿掉「(en chino)」；目標的 translatedFrom 跟原本的 zh 目標一一對應                                                                                         | 4/4 pass | 3 檔 hard=0 warn=0                                                                              | 3 檔 hard=0 warn=0                                      | 無                                              |

兩把尺都是用 main 的 `scripts/tools/article-health.py <檔> --profile=ci-deploy` 和 `--profile=pre-commit` 量的，39 檔全部 hard=0。pre-commit 多出來的 warn 只有 seo-meta 的「description 太長」（譯文，屬於舊有問題，工具本身也註明「不要硬砍譯文」）。

## 驗證方法

- **目標存在**：13 支 PR 一共新增 79 條站內連結（7+2+4+2+2+2+4+2+3+4+4+36+4），用 `<lang>/<category 小寫>/<slug>` 逐條對 origin/main 的檔樹比對，0 條找不到，0 條語言對不上（每條目標的語言都跟來源檔一樣）。另外用 curl 抽 12 條打正式站，新目標全部回 200。
- **語意**：每條目標都讀出 `translatedFrom`，再跟連結標籤和 zh 母稿延伸閱讀對照，全部對得上（完整對照清單在本次 session 輸出）。
- **只動 URL**：每一對 −/+ 行都做過 token 級 diff。除了連結以外的文字改動只有這幾處，每一處都對照過 zh 母稿：#2956 fr/id 台積電說明、#2954 hi 導讀、#2953 fr 乙未摘要與金曲獎說明、#2952 Za School 標籤、#2926 de/vi 標籤、#2925 拿掉語言註記、#2930 拿掉重複的網址。
- **#2926 provenance**：用 main 的 `lang-sync/status.py` 裡的 `body_hash`／`body_hash_pure` 重算 PR 版 zh：contentHash=`sha256:eebf80ffaf0fcf7a`、bodyHash=`sha256:96ef34f6e50b8e4a`，跟 12 份譯文寫進去的值一致。舊值（f932…／0902…）就是 main 上 zh 的值，代表這 12 份在 PR 前本來就是 fresh。main 上 translatedFrom 指向這篇的譯文剛好 12 份，全部涵蓋，沒有漏掉的。ja 沒有延伸閱讀段落，只 bump 了來源欄位（PR 內文有寫明）。
- **腳註**：13 支都沒有新增或修改腳註；`self-citation-check.py --pr N` 13 支都是 0。所以「抽 ≥3 條腳註 URL」這一項不適用，改成對 #2956 的引語做原始出處查核（Q1）。
- **slug-gap**：沒有新增 zh 檔，不需要查。

## §Heal-1：#2956 合併後在 main 補三處（id 版，同一類錯鏈 PR 漏掉了）

檔案 `knowledge/id/People/jensen-huang.md`（依據：article-health ci-deploy link-target warn，以及檔案語言前綴掃描）：

1. L162 `[Morris Chang](/people/tsmc-morris-chang)` → `(/id/people/tsmc-morris-chang/)`。現在會 307 轉到 zh〈張忠謀〉，不是 id 版；`knowledge/id/People/tsmc-morris-chang.md` 存在，正式站 200。
2. L120 與 L165 `(/technology/NVIDIA在台灣)` → `(/id/technology/nvidia-in-taiwan/)`。現在連到 zh 版；`knowledge/id/Technology/nvidia-in-taiwan.md` 存在，正式站 200。
3. L120 `[perusahaan Taiwan: TSMC](/id/economy/tsmc) (Taiwan 기업: 台積電)` 混進了韓文「기업」，括號改成 `(台灣企業：台積電)` 或整段刪掉（fr 版的寫法是 `(TSMC)`）。

三處都屬於格式／連結債，只動到 trailer 的 L162、L165 不影響 bodyHash；L120 在正文裡，但不改語意。如果要走 P1 推到對方分支也可以（maintainerCanModify=true），只是這樣 headRefOid 會變。

## 要派工的人決定的題目

### Q1：#2956「世界英雄」引語：PR 改對了指涉，但 zh 母稿本身有兩處要修上游，要不要現在修？

查核結果（REFLEXES #31，自己重抓原文）：

- 原話出自 **2024 Computex 主題演講的結尾**。Fox Business（2024-06-02）：Huang 收尾時向台灣致敬，稱台灣是「the unsung hero of the coming AI industrial revolution」。CNN 的版本是「Taiwan is the unsung hero, a steadfast pillar of the world」。中文媒體譯成「台灣是無名英雄，是世界的棟樑」，也有報導是「台灣是英雄，是世界的支柱」，並註明有一部分出自演講尾聲的影片。
- 稱讚的對象是**台灣**，不是台積電。PR 把 fr/id 的台積電說明改成「Au Computex, Jensen Huang a qualifié Taïwan de « héros mondial »」，指涉是對的。
- 但 zh 母稿有兩個問題：
  - L150 延伸閱讀：「台灣企業：台積電 — 代工 NVIDIA 最先進晶片的台灣公司，黃仁勳口中的『世界英雄』」，把這句話安到台積電身上。12 語譯文大概都照著翻了，fr/id 修好之後跟 zh 不一致。
  - L107 正文：「說出『Taiwan is a world hero』」，引號裡的英文不是原話（原話是 unsung hero），這句也沒有腳註。
- 選項：
  - A. 先合 #2956，再修 zh L150（例：「…的台灣公司；黃仁勳在 Computex 稱台灣是『無名英雄』，指的是整座島的供應鏈」）。延伸閱讀算 trailer，bodyHash 不會變，其他譯文只會變 metadata-stale。L107 改成「說台灣是『the unsung hero』（無名英雄）」並補 Fox/CNN 腳註，這會讓 12 語的 bodyHash 變 stale，babel 要重翻這一段。
  - B. 只修 L150，L107 留給下一次 REWRITE。
  - C. 不修上游。
- **建議 A**。L107 是「」直接引語卻不是原文，依 Step 3.4 第 4 項屬於硬傷；L150 會繼續把錯的指涉擴散到其他 10 語。這一題不涉及政治立場，維護班可以自己處理。

### Q2：#2954 hi 導讀改得比 zh 母稿準，zh〈台灣民主實驗室〉L203 要不要跟著改？

- zh L203：「[我是OO人](/society/我是OO人)：**境外**粉絲專頁假冒在地身分的手法」。
- 目標文章〈我是OO人〉寫的是：後台在內湖基湖路的林家關係企業，而且 L121 明寫「沒有任何證據顯示林憲明是中資、是中共代理人…現有的證據只支撐一個低調的內湖本土行銷集團」。所以「境外」跟目標文章矛盾，而且在**具名在世者的歸因**上有名譽風險（紅旗 12 同類）。
- 舊的 hi 導讀（「विदेशी पेजों…」＝外國粉專）其實是忠實翻譯了 zh 的錯；PR 改成「這些粉專如何把自己包裝成在地人的粉專」，是比較準確的寫法。
- 選項：
  - A. 合併 #2954，同一班把 zh L203 改成「自稱在地人的粉專，怎麼把來源與金流不明的內容包裝成鄉親口氣」之類的寫法，其他 11 語延伸閱讀的這一行交給 babel（trailer，只會是 metadata-stale）。
  - B. 只合併，zh 留著。
- **建議 A**。這是事實修正，不是立場判斷；但牽涉到認知作戰歸因，拿不準的話請哲宇看一眼措辭。

### Q3：#2926 一定要用 merge commit 合

12 份譯文的 `sourceCommitSha: 'c700bb434'` 指向 PR 裡的 commit `c700bb434f`（只改 zh 延伸閱讀）。用 `--merge` 合，這個 sha 才會出現在 main 的歷史裡；squash 的話 sha 會懸空，lang-sync 會判成 provenance 壞掉。這一支改了 zh 母稿，但 PR 已經自己 bump 了**全部** 12 份譯文（驗算正確），合併後**不會**有譯文變 stale，不需要維護者再補 bump（跟 12-29 Q1 的情況不同）。

## 順手發現的既有問題（不在這些 PR 的修改範圍）

- zh `knowledge/Technology/台灣Game-Jam社群.md`：subcategory `遊戲產業` 不在 taxonomy 裡（L7 warn）；5 個全形分號；篇幅 1939 字低於門檻；沒有 30 秒概覽、沒有圖。適合排進 REWRITE 候選。
- zh `knowledge/History/三個外國人看乙未.md`：正文 L67 寫「約三個月」，註 9 寫「約 80 天」，兩處自己不一致（9 月下旬到 12/17 約 80 多天）。小事，下次碰這篇時統一。

## LESSONS 候選

1. **`article-health.py` 拿到不存在的路徑仍然 exit 0**（`⚠️ …: not found` 之後 exit=0，Summary 是空的）。我在 zsh 裡用 `$fs` 把多個檔名傳進去，zsh 不做 word-split，整串被當成一個路徑，第一輪 13 支 PR 都拿到「exit 0、沒有 Summary」的假綠燈，發現 Summary 欄位是空的才重跑（改用 `xargs`）。建議：工具碰到 not found 就 exit 非 0，或者至少在派工模板寫明「Summary 行的數目要等於檔案數」。這跟 REFLEXES #100（c）是同一類問題：尺沒有量到東西，卻回報綠燈。
2. **譯文修錯鏈時，會順帶發現 zh 母稿延伸閱讀的說明本身就錯**（#2956 台積電／世界英雄、#2954 境外）。投稿者在譯文上改對了，但 zh 母稿一直沒修，babel 下一輪可能會把錯的版本翻回去。建議審核清單加一項：「譯文的非連結文字改動跟 zh 不一致時，先判斷是譯文錯還是母稿錯；如果是母稿錯，就開上游修正」。

## 清理

`/tmp/revA-wt` worktree 已經移除。`refs/review/pr*` 留著給主 session 合併時對照，不需要可以用 `git update-ref -d` 刪掉。沒有任何 commit、push、留言或 label 變動。
