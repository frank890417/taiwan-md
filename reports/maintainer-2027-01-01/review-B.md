# Review-B：aiwlulu 單語譯文修正 PR（10 支）

> 唯讀審核分身，2027-01-01。量測基準 origin/main `78110ade54`（審核當下 fetch；本機 main 比 origin 多 12 個 babel commit，但這 10 個檔都沒被那 12 個 commit 或工作樹動到）。
> 量測方式：在 `/tmp/rev-B/wt` 開一個 origin/main 的 detached worktree，用 `git show refs/review/prN:<path>` 把 PR 版檔案放進去，跑 main 的工具。沒有 checkout PR 分支，也沒有執行 PR 內的任何程式。worktree 已移除，主工作樹沒有動。
> 十支的 `pr-safety-check.py` 都 exit 0（每支只動 1 個內容檔）。PR 內文、diff 都沒有指令注入文字，也沒有留言串。沒有紅旗：沒碰 workflows、featured、author，沒有大量刪除。
> 十支的檔案互不重疊，對 PR base 之後的 main 也都沒有新 commit（`git log base..origin/main -- <file>` 全為 0）。合併順序不限，沒有衝突風險。
> 十支都是 MERGEABLE / CLEAN / maintainerCanModify=true，CI 四項（review、frontmatter-gate、submission-standard、check-translation）都 pass，也都已由 frank890417 認領。
> `self-citation-check.py --pr N`：十支的未審出處都是 0。`translation-ratio-check.sh`：十支都 OK，段落數、腳註數、URL 數都跟母稿一致。

## 總表

| PR | 結論 | headRefOid | 一句理由 | CI | ci-deploy | pre-commit | 維護者可推修補 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #3000 en 三個外國人看乙未 | MERGE-READY | 1df1f70dc46d6ee6a48eb0970e2ecfdffbc53339 | 1 條 404 改成 `/en/history/1895-taiwan-resistance-war/`，目標的 translatedFrom 是 History/乙未之役.md，和母稿延伸閱讀一致 | 4/4 pass | hard=0 warn=0（main 上 warn=1） | hard=0 warn=1（main 上 warn=2） | 無 |
| #3001 fr 台灣統獨光譜 | MERGE-READY（合併後另修，見 Q1） | e36cfcb2298c5452a6bbcefba375a591d2560db2 | 「unité／séparation」換成 unification／indépendance（31 處 unité、5 處 séparat 歸 0），7.4% 的統計限定照母稿 L123 還原，陳方隅的職稱與學校依東吳官網改正。主權用語有改善、沒有退步 | 4/4 pass | hard=0 warn=0 | hard=0 warn=3（與 main 相同） | 合併後另修四派標籤錯譯（Q1） |
| #3003 id 台灣偏鄉教育 | MERGE-READY | 34d8cb43a4c7b09d68c457c9a713f65b213e4197 | 5 條 404 改到 TFT／教育制度／少子化／族語復振／雜學校的 id 版，標籤依母稿 L94-100 改正（「Adang」錯字、「Zha School」改成 ZA SHARE） | 4/4 pass | hard=0 warn=0（main warn=5） | hard=0 warn=2（main warn=7） | 無 |
| #3021 en 孫燕姿 | MERGE-READY | f494b1c4ab5e2b92fb57eb038b5f3096cc6527f5 | 蔡健雅連結改成 `/en/people/tanya-chua-singer/`；co-wrote 改成 composed，LINE MUSIC 曲目頁的作曲確實是蔡健雅（作詞是小寒） | 4/4 pass | hard=0 warn=0 | hard=0 warn=3（main warn=4） | 無 |
| #3022 pt 史溫侯 | MERGE-READY | 0cb68ab704918c2a3fe05dc8d243a16972004b27 | 6 條錯鏈改到 pt 既有文章；âmbar（琥珀）→cânfora（樟腦）、embaixada（大使館）→consulado、Cyperus→Tetrapanax、6,000 onças→piculs，逐條對過 zh 母稿 L39/41/87/101/122 | 4/4 pass | hard=0 warn=1（main warn=7） | hard=0 warn=3（main warn=9） | 可選：另修幾處 PR 範圍外的既有錯譯（見 per-PR） |
| #3026 en 音樂總覽 | MERGE-READY | 6d4c54ebdb006870de0b29d0f954c4d903660693 | 五月天連結 `/people/mayday` 改成 `/en/music/mayday-band/`，目標的 translatedFrom 是 Music/五月天.md | 4/4 pass | **hard=29**（main 上同為 29，全是既有問題；`_` 開頭的 Hub 檔不在 `--all` 與 pre-commit 掃描範圍內） | **hard=29**（同上） | 無（Hub 既有債見 per-PR） |
| #3027 de 杜潘芳格 | MERGE-READY | 3a1fc95b7cfec1cdc5babdc812ce740366d4e1f4 | 6 條延伸閱讀改到 de 目標，全部存在，translatedFrom 都對得上。tag 與正文裡被誤寫成網址的「/de/art/li-poetry-society/」還原成 Li-Poesiegesellschaft；順手修正 erster Gedichtband 的文法 | 4/4 pass | hard=0 warn=0（main warn=6） | hard=0 warn=1（main warn=7） | 無 |
| #3036 vi 流浪動物文化 | MERGE-READY（Q2 記錄處置選擇） | 9a44364c75b4e5e3afd07acb5240315776aa1dce | 5 條 404 改正。其中石虎、穿山甲故意改接 zh 頁並標「(tiếng Trung)」，因為 vi 版把這兩篇的標題寫成「hổ vằn」（虎）和「Tê giác」（犀牛），已查證屬實 | 4/4 pass | hard=0 warn=0（main warn=5） | hard=0 warn=3（main warn=8） | 另修 vi 兩篇的物種標題（Q2） |
| #3037 ko 青草茶 | MERGE-READY | ad7f6fb6732b9bfccb7d09af3da9012acc7f543d | #3032 的 15 項全部處理完（第 2 項 main 上 6818b03220 已修，PR 以它為基底，沒有衝突）。同時吸收 zh 77814eb531 的圖源修正，provenance 的 bump 經驗算正確 | 4/4 pass | hard=0 warn=0 | hard=0 warn=2（與 main 相同） | 可選：圖 3 圖說結尾的 `\_`（zh／ko 都有，見 per-PR） |
| #3038 ko 蛋撻 | MERGE-READY | d3cd3302f6cbf593469c70607214a24488236151 | #3033 的 17 項全部處理完，三組名字不一致也統一了（앤드루、다롄로、타이완）。同時吸收 zh 77814eb531 的史實修正（18 世紀、KFC 年份的不同說法、官也街、[^16]），provenance 的 bump 經驗算正確 | 4/4 pass | hard=0 warn=0 | hard=0 warn=2（與 main 相同） | 無 |

warn 的種類都是既有的 prettier-url-stability／seo-meta／image-health／footnote-density。沒有一支 PR 讓 warn 變多，其中七支讓 warn 變少。

## 驗證方法

- **連結目標**：10 支 PR 新增的站內連結共 36 條，全部依 `/<lang>/<cat>/<slug>/` 或 zh 路徑對到 origin/main 的實際檔案，0 missing。#3038 唯一沒解析到的是圖片路徑 `/article-images/food/dan-ta-01-2019.webp`，`public/article-images/food/` 裡確實有這個檔。每個目標的 translatedFrom 都對照過母稿延伸閱讀的條目。
- **腳註／事實抽查（5 條，自己抓原文）**：
  1. 食藥署 mohw fp-16-75355-1：「查核 371 家業者、抽驗 408 件飲料、冰品及其原料」，2023-07-26。支持 #3037 把查核和抽驗分開寫。
  2. 食尚玩家 supertaste 358164：「從 1997 年就登場」，2026-01-18。支持 #3038 的 [^16]。
  3. 東吳 scups products_detail/59：陳方隅，政治學系副教授。支持 #3001 的 professeur associé、Soochow。
  4. 科博館 Exhibition-000193：展名是「心涼脾土開－台灣青草茶植物特展」。支持 #3037 的 심량비토개(心涼脾土開)。
  5. LINE MUSIC track 1028711016：〈第六感〉作曲蔡健雅、作詞小寒。支持 #3021 的 composed。
- **Provenance（rule G／L）**：
  - 十支都沒有改 zh 母稿，所以合併後不會讓其他譯文變 stale。
  - #3037／#3038 把 sourceCommitSha 從 bae7bf77dc／203258babd bump 到 77814eb531。我用 `status.py::body_hash` 驗算：新 hash `aa4fb73885ce30d1`／`af206eb3fc4fc7de` 分別等於 origin/main 上 zh 青草茶／蛋撻的 hash，舊 hash 也等於舊 sha 那版的 zh。
  - 77814eb531 對這兩篇 zh 的內容改動都逐條對過，ko 版都已反映，所以這兩個 bump 是真的 fresh，不是只改了數字。
  - 其餘八支沒有動 provenance。#3036 的 vi 譯文在 main 上本來就是 stale（b1a5fea00，zh 最新是 589151f818，hash 不同），PR 沒有 bump，這樣是對的，因為 zh 延伸閱讀多了第 6 條〈台灣動物用藥爭議〉，vi 還沒有。
- **main 上是否已有同篇機器譯文（rule L）**：十支都是修 main 上既有的譯文，不是新譯，所以不存在兩版並存的問題。本機工作樹與本機 ahead 的 12 個 babel commit 都沒碰這 10 個檔。
- **與 12-31 晚班 main 修補的重疊（rule M）**：只有 #3037 碰到。6818b03220 是它的祖先，PR 檔沒有倒退那一行（「여러 겹의 대만」PR=1，「중화민국」=0）。#3038 對應的 ko 檔，main 上沒有修過。

## Per-PR 筆記

### #3001 fr 統獨光譜（rule L 主權用語）

- PR 改善的地方：「unité／séparation」這組詞容易讀成北京「統一 vs 分裂」的框架，PR 全部換成 unification／indépendance，方向正確。
- 7.4% 那段照母稿補回「7.4% 混雜華統與被統兩種立場，明確支持 PRC 框架的估計不到 3%」，原本的譯文把 3% 講成了 7.4% 裡的子集。
- 一個 H2 改了以後錨點會變，我查過 knowledge/fr，沒有站內連結指向舊錨點。
- 小瑕疵（不擋合併）：PR 新加的文字用了彎撇號 ’（51 處），全檔其餘 282 處是直撇號 '，同一篇混用兩種。
- **PR 範圍外，但屬主權詞等級的既有錯譯，合併後仍然存在**：
  - 四派標籤錯了。L98 H2「Camp Pro-Chine (Hua Du)」把**華獨**譯成「親中」，跟同段定義（中華民國是主權獨立國家、與 PRC 互不隸屬）正好相反。tags L11 的 'Pro-Chine'、L48、L72、L76 的「Indépendance / Pro-Chine / Pro-ROC / Sous tutelle」，以及 [^7] 的標題，都是同一個錯。**華統**被譯成「Pro-ROC」，看不出「統」。
  - L151 H2「Colombie, Catalanie, Île de Man, Québec」：母稿是「蘇格蘭、加泰、北愛、魁北克」。L159 也把北愛譯成「L'île de Man en 1998」，卻接著寫《貝爾法斯特協議》（Good Friday Agreement）。
  - [^16]「sur le continent chinois」對應母稿的「於中國大陸成立」，程度輕，可改成「en République populaire de Chine」。
  - 見 Q1。

### #3022 pt 史溫侯

PR 範圍內的改動全部對過母稿。範圍外還有以下既有錯譯，可以交給 pt 校對或 babel，不擋合併：
- L110：「Henry Sewald」應為 Henry Seebohm（母稿是亨利·西伯姆）；Davidson 被寫成「embaixador dos EUA」，應為外交官／cônsul。
- L110 的「Museu Mundial de Liverpool (hoje Museu de História Natural)」前後顛倒，應為「World Museum」。
- L116：「escultura de wax」殘留英文，「neto de quinta geração」應為旁系後裔。

### #3026 en Music Hub

這支 PR 只改 1 個 href。Hub 檔本身有 28 個 wikilink-target hard，外加 L81 的 link-url-mangle（圖源 URL 裡的 `_` 被 prettier 變成 `*`），都是既有的債。因為 `_` 開頭的檔不在 deploy 的 `--all` 和 pre-commit 掃描範圍內，所以 CI 是綠的。建議另開一張清理 en Hub wikilink 的票，不擋這支 PR。

### #3036 vi 流浪動物文化

- 把石虎、穿山甲指向 zh 頁、並標「(tiếng Trung)」，是為了避開 vi 目標頁把物種寫錯。已查證屬實：`knowledge/vi/Nature/taiwanese-leopard-cat-conservation.md` 的 title 是「Bảo tồn hổ vằn Đài Loan」，`taiwan-pangolin.md` 的 title 是「Tê giác Đài Loan」。
- 第一條的說明文字仍是「chó giết mèo rừng」，和新標籤「mèo báo」不一致，屬小事。
- vi 版缺母稿第 6 條〈台灣動物用藥爭議〉，要等 babel 重翻時補上。

### #3037 ko 青草茶：對照 #3032 的 15 項

| # | 議題項 | 狀態 |
| --- | --- | --- |
| 1 | 소음（消暑） | PR 修完（5→0） |
| 2 | 小標「중화민국」 | **main 6818b03220 已修**，PR 以它為基底 |
| 3 | 퇴화 | PR 修完（5→0） |
| 4 | 시약→표본 검사 | PR 修完（5→0）；「식품약물관리서는…371곳을 점검하고…408건을 표본 검사」對上食藥署原文 |
| 5 | 노점→老店 | PR 修完；剩 2 處是原文「青草攤」「攤販」，依議題保留 |
| 6 | 화시→꽃시장 | PR 修完 |
| 7 | 타이완 완화 / 서창제 | PR 修完（타이베이 완화의 시창제(西昌街)） |
| 8 | 청춘 상품 세척 | PR 修完（감성 상품으로 포장） |
| 9 | 외용 컵 | PR 修完（테이크아웃） |
| 10 | 할망 | PR 修完（할머니） |
| 11 | 心涼脾土開 | PR 修完（심량비토개(心涼脾土開)，加上語意說明；展名已對科博館原文） |
| 12 | 층위만 안으로는 | PR 修完 |
| 13 | 두꺼운 친숙함의 부재 | PR 修完（커지는 거리감） |
| 14 | 食藥署三種寫法 | PR 修完（統一成 식품약물관리서，×4） |
| 15 | 殘留中文 | PR 修完（每家／专题／植株／生津止渴／磨合／的制作／留住／自制法都不見了）；剩下的漢字都是括號內的原文標注（涼茶、偏寒、葉子、西昌街），可以接受 |

**仍未處理**：沒有議題項遺漏。另外有一處既有格式債：圖 3 圖說結尾是 `…jpg>)\_`，開頭的 `_` 沒有閉合，斜體可能失效、底線可能露出來。這是 zh 母稿 77814eb531 產生的（`knowledge/Food/青草茶.md` L62），ko 照抄。建議 main 上 zh 與 ko 一起把結尾的 `\_` 改成 `_`。因為只動 trailer 區之外的一個字元，zh 改完要 bump 各語言的 provenance。PR 合併後 #3032 會自動關閉（body 有 `Closes #3032`），這樣是對的。

### #3038 ko 蛋撻：對照 #3033 的 17 項

17 項全部由 PR 處理完，main 上沒有任何修補：
- 봄눈→우후죽순
- 통신사→휴대전화 매장
- 메이플→마이야르 ×3
- 수도복에 풀을 먹이기
- 김치 생선→쏸차이위 ×2
- 두유차→이메이(義美)의 진한 밀크티(厚奶茶)
- 미군→미국 원조 ×2
- 길즈→커스터드 ×2
- 「치킨에 밀린」→「치킨집인 줄 알았더니 에그타르트 맛집」：意譯，和議題建議的字面不同，但正確傳達了「被炸雞耽誤」的玩笑
- 홍보용 이벤트
- 성형→쿠키 타르트지。剩下的 2 處「성형」在千層蛋塔段，是「成形」的正確用法
- 油酥包油皮 這句整句譯成韓文
- 파인애플번／칵테일번／간판 에그타르트，左右位置依 zh 新圖說改正
- 차찬텡
- 콜로안(路環) 타사라 거리、타이파(氹仔)
- 나카자와(中澤)
- 핫링크
- 附帶的三組名字不一致也都統一了：앤드루、다롄로、타이완

**仍未處理**：無。唯一是選擇題：議題請作者「統一」대만／타이완，PR 選了 타이완（全篇 33 處）。ko 全庫兩種寫法都普遍（990 檔含 대만、1099 檔含 타이완），同批 #3037 用 대만。不擋合併，但 ko 用語是否要定一個 canonical，可以放進 TERMINOLOGY 討論（LESSONS 候選 2）。

## 要派工的人決定的題目

### Q1：#3001 合併後，fr〈統獨光譜〉還留著「華獨＝Pro-Chine」「北愛＝Île de Man」等主權詞等級的錯譯，誰修、怎麼修？

事實：見 per-PR #3001。華獨被標成「親中」，跟定義正好相反，讀者會得到錯誤的政治地圖。這屬於 rule L 的主權詞問題，不是風格問題。這些錯在 PR 之前就存在，不是 PR 造成的，PR 也沒有宣稱處理這些。

選項：
- A. 照原樣合併 #3001，主 session 緊接著在 main 上修一個 heal commit。標籤建議：台獨→Indépendantistes、華獨→Indépendance ROC（Hua Du）、華統→Unification ROC（Hua Tong）、被統→Unification RPC（Bei Tong）、`Sous tutelle` 可保留為副稱。L151 改成「Écosse, Catalogne, Irlande du Nord, Québec」，L159 改成「L'Irlande du Nord en 1998」。tags、L48／72／76／[^7] 一起改。
- B. 在 PR 留言請 aiwlulu 在同一支 PR 補上（他這支的主題本來就是統獨用詞）。
- C. 開一張 [Translation] issue 交給社群。

**建議 A**。PR 本身是淨改善，不該為了範圍外的問題卡住。主權詞錯譯放著每天都在站上，由我們自己修最快。修完在感謝留言裡順帶提一句「四派標籤我們另外改了」，讓作者知道。

### Q2：#3036 把石虎／穿山甲改連到 zh 頁，接受嗎？vi 兩篇物種標題錯誤要怎麼處理？

選項：
- A. 接受 PR 的做法（zh＋語言標示）合併，另外修 vi 兩篇的 title（hổ vằn→mèo báo／mèo rừng、Tê giác→Tê tê），修完再把 #3036 這兩條改回 vi 連結。
- B. 要求 PR 直接連 vi 頁。不建議：這樣會把讀者送到標題寫錯物種的頁面。

**建議 A**。vi 兩篇的標題錯誤很可能不只出在 title，建議交給 babel 重翻或由 vi 校對整篇看過。

## LESSONS 候選

1. **「只修延伸閱讀」的 PR 會把範圍外的大錯留在原地，審核要多看一眼全篇的標題層**。#3001 修了統獨用詞，卻沒看到 H2「華獨＝Pro-Chine」；#3036 發現了 vi 標題錯卻繞開不修。標題層（title／H2／tags）的錯譯對讀者的傷害遠大於內文。建議翻譯 PR 審核 checklist 加一條：順手掃一遍該篇的 H2 與 tags，有沒有跟母稿意思相反的地方。
2. **ko 的「대만／타이완」沒有 canonical**。同一位投稿者同一天兩支 PR 做了相反的統一（#3037 用 대만、#3038 用 타이완），全庫也是各一半。如果要定，應該進 TERMINOLOGY.md（ko 段），並讓 babel 遵守。這是「選一個正式名稱」的決定，要問哲宇。
3. **zh 母稿修補時留下的格式債會被譯文照抄**：77814eb531 在 zh 青草茶圖 3 圖說留下 `\_`，ko 翻譯忠實照抄。heal commit 之後跑一次 `article-health` 不會抓到這種 caption 斜體沒閉合的問題，值得考慮加一條檢查：以 `_` 開頭卻以 `\_` 結尾的 caption 行。
4. **用 origin/main 的 detached worktree 量 PR 檔，比把檔放進有 babel 常駐寫入的主工作樹乾淨**：不必事後 `git checkout --` 還原，也不可能蓋到 babel 正在寫的檔。代價是一次 checkout（約 4 萬個檔，幾十秒）。可以考慮寫進 dispatch 範本 rule J，當成可選做法。
