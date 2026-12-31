# 維護班審核 C1：aiwlulu 的 11 支多語連結／專名修正 PR

> 2026-12-28 · 只讀審核（不認領、不留言、不合併、不推送、不 commit）
> 量測基準：origin/main `089b1c6001`（審核期間 origin/main 從 `91b04797d4` → `17e68af082` → `089b1c6001` 前進，最終再測一次 apply）
> 方法：PR head 版檔案用 `gh api contents?ref=<headsha>` 抓到 `/tmp/revC1/<N>/knowledge/...`，在 /tmp 上跑兩把 article-health；衝突用暫存 index（`GIT_INDEX_FILE` + `git read-tree origin/main`）跑 `git apply --check --cached`，主工作樹與 index 都沒動。站內連結逐條比對 `git ls-tree origin/main knowledge/` 與目標檔的 `translatedFrom`，另用 curl 打正式站確認（taiwan.md 不存在的路徑會回真的 404，所以 200 可以採信）。

## 總表

| PR                                       | 結論                                   | headRefOid                                 | 理由（一句）                                                                                                                                                                                                                                                                 | 查證                                                                                                                                                                                                                         | ci-deploy                            | pre-commit     | CI       | 衝突                                                                     |
| ---------------------------------------- | -------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | -------------- | -------- | ------------------------------------------------------------------------ |
| #2875 複雜生活節 13 語百岳計畫連結       | **MERGE-READY（必須用 merge commit）** | `eb904c9c9b6ef6374b998d1713b83a31b28ecc11` | 有空格、會斷掉的 `/art/FAB DAO與百岳計畫` 改成 12 語各自的 `/{lang}/art/fab-dao/`，zh 改成 `%20` 編碼；12 語 source 欄位一起更新                                                                                                                                             | 12 語的 `knowledge/{lang}/Art/fab-dao.md` 都在；`sourceContentHash 8463b4d5ab14a7f3` 跟 PR head 的 zh body 自己重算的 hash 一致；正式站 zh／ar 路徑 200                                                                      | hard=0（13 檔）                      | hard=0，warn=2 | 4/4 pass | 無；不跟其他開著的 PR 共用檔案                                           |
| #2873 洋流 13 語台北市長選舉連結         | **MERGE-READY（必須用 merge commit）** | `ca2fad1184337763ed8a5bafd51b15f64f70d9b1` | 每語 2 處 `/politics/2026 台北市長選舉` 改成 `/{lang}/politics/2026-taipei-mayoral-election/`（共 26 處），zh 改成 `%20`                                                                                                                                                     | slug-map 有 `Politics/2026 台北市長選舉.md → 2026-taipei-mayoral-election`；12 語目標檔都在（ar 的 translatedFrom 抽查一致）；`sourceContentHash 807175f209ad4178` 跟 zh head body 一致；正式站 200                          | hard=0（13 檔）                      | hard=0，warn=1 | 4/4 pass | 無                                                                       |
| #2867 范曉萱 de/vi 站內連結              | **MERGE-READY**                        | `5fac8cfbafcffa7ebc589056a85192a4b3e1284c` | 把拼音亂造的 `/people/Chen-Jianqi` 等路徑換成 de/vi 的實際 slug，共 11 處                                                                                                                                                                                                    | 5 個目標（rainie-yang／waa-wei-singer／chen-chien-chi-music-producer／cheng-i-nung／ke-zhi-tang-musician）在 de、vi 都存在，translatedFrom 分別是楊丞琳、魏如萱、陳建騏、鄭宜農、柯智棠，跟連結文字對得上；vi 抽查正式站 200 | hard=0                               | hard=0，warn=2 | 4/4 pass | 無                                                                       |
| #2857 那卡西七語延伸閱讀                 | **MERGE-READY**（有後續待辦）          | `41516947b03329d11f6c887985dfd4e6cb157602` | 13 條 404 連結改指同語版的〈台灣流行音樂〉`golden-melodies-legacy-taiwan-pop-music` 與〈台灣影視配樂〉`taiwan-screen-scoring-from-cinema-to-games`；de、es 片名《陽光普照》改成《大佛普拉斯》；de 的「Kriegszeit」改成「Kriegsrecht」（戒嚴查禁）                            | 兩個目標的 translatedFrom 分別是 `Music/台灣流行音樂.md`、`Music/台灣影視配樂.md`（不是金曲獎那篇）；7 語目標檔都在                                                                                                          | hard=0（warn：有語言前綴缺漏，見下） | hard=0，warn=1 | 4/4 pass | 無                                                                       |
| #2855 蘭嶼 de 達悟語地名                 | **MERGE-READY**                        | `68cd240e66826ac29924c2bfb981da4b4fdda584` | 「taoistische Mikrotoponyme」（字面是「道教的小地名」）改成「kleinräumige Ortsnamen in der Sprache der Tao」，只改 1 行                                                                                                                                                      | zh 母稿 L33「935 處達悟語小地名」，出處是腳註 [^5] 胡正恆、余光弘〈蘭嶼的地名〉（中研院民族所《資料彙編》第 20 期，PDF 回 200）                                                                                              | hard=0，warn=1                       | hard=0，warn=2 | 4/4 pass | 無                                                                       |
| #2854 澎湖民俗文化 hi 三個連結           | **MERGE-READY**                        | `8a860f3d42358715996ca5e63a6d78c026cd57e3` | 3 條 hi 延伸閱讀改指真的存在的 slug                                                                                                                                                                                                                                          | translatedFrom 是台灣廟會與陣頭文化／傳統節慶與慶典／九天玄女信仰，跟 zh 母稿的延伸閱讀對得上；`/hi/culture/jiutian-xuannu-belief/` 正式站 200                                                                               | hard=0                               | hard=0，warn=1 | 4/4 pass | 無                                                                       |
| #2849 肉圓 ko 菜名用語格式               | **NEEDS-HEAL（一行）**                 | `dc0c02f05d7633d19a07b232926834ff7d55a885` | 「완자」（中式肉丸，不是肉圓）全篇改成「바완」；「베이두→베이더우」「핑동→핑둥」「신추→신주」；誤植的 `## 핑동…` H2 還原成內文段落；홍조／油泡改成說明式譯法；電影韓文片名修正                                                                                               | 跟 #2827 不衝突（見下）；**L93 腳註 [^9] 還剩一個「핑동 바완 문화제」**，同一行前半已經改成 핑둥                                                                                                                             | hard=0                               | hard=0，warn=1 | 4/4 pass | 無；#2827 改的是 zh `Food/肉圓.md`，沒有共用檔案                         |
| #2848 台灣太空產業發展 fr 三個連結       | **MERGE-READY**                        | `5defb1bb9c5649c94b28a18f832aa03504238dfb` | 3 條 404 改成 `taiwan-disaster-medicine-system`、`/fr/economy/taiwan-startup-ecosystem-overview/`、`taiwan-electric-vehicle-industry-chain`                                                                                                                                  | translatedFrom 是台灣災難醫療體系／新創生態系／台灣電動車產業鏈發展，跟 zh 的 `[[...]]` 一致；舊的 `/fr/technology/disaster-medical-system/` 正式站確實 404，新的 200                                                        | hard=0，warn=5                       | hard=0，warn=7 | 4/4 pass | 無                                                                       |
| #2844 台灣統獨光譜 de 三個連結           | **MERGE-READY**                        | `2a9858f898d7c24c4c9d285a95c71dfe584dd3c0` | 3 條 404 改成 `taiwan-democratization`、`taiwan-strait-crises-and-cross-strait-relations`、`/de/art/invisible-nation/`                                                                                                                                                       | translatedFrom 是台灣民主轉型／台海危機與兩岸關係發展／看不見的國家，zh 母稿的延伸閱讀就是這 3 篇；舊路徑正式站 404，新路徑 200                                                                                              | hard=0                               | hard=0，warn=2 | 4/4 pass | 無                                                                       |
| #2843 產業轉型升級 ja/ko/vi 聯發科與聯電 | **MERGE-READY**                        | `b0e3091a010fc7ae52e8b222880406a215f54e43` | ja 把聯發科誤寫成「聯華電子（MediaTek）」，ko 把聯電誤寫成「유니락／유니트론」，vi 把聯電誤寫成「Công ty Điện tử Hữu hạn」，三語都改正                                                                                                                                       | zh 母稿 L69／L211／L248：「1980 年聯華電子成立」「聯發科 1997 年由聯華電子分拆獨立」「2003 年起轉向手機晶片」，三語改後語意一致；三檔都 grep 過，沒有殘留的錯誤指涉                                                          | hard=0，warn=1                       | hard=0，warn=2 | 4/4 pass | 無（分支內有一個 merge-from-main commit `b0e3091a01`，已同步過 vi 新譯） |
| #2842 安坑輕軌譯文經費與運量             | **MERGE-READY**                        | `61e2d66dd1650865aea582725eabdad51a85a5e7` | de/hi/vi 錯了 100 倍的「166,32 Millionen／166.32 अरब／166,32 triệu đồng」改成 166.32 億（16.632 billion）；es/ko 的「yuan／위안」幣別改成新台幣；de 把 65.38% 誤譯成「乘客滿意度」，改成「客運量達成率」；vi H2「203 triệu」改成「2,03 triệu」；7 語「前瞻補助」改用正確譯名 | zh 母稿 L32／L106 數字逐一對過；**WebFetch 新北捷運工程局澄清稿原文**：「總經費166.32億元，新北市負擔126.64億元及中央補助39.68億元（含前瞻補助34.39億元），即新北市政府出資佔總經費76%」，跟 PR 一致                         | hard=0                               | hard=0，warn=1 | 4/4 pass | 無                                                                       |

「warn」都是既有、不在 PR 範圍內的 soft 提醒（腳註等級、語言前綴缺漏、redirect 路徑），**11 支兩把尺都 hard=0**。

## 逐支補充

### #2875 / #2873：一定要用 merge commit

- #2875：12 語寫入的 `sourceCommitSha: '26d15dc492'` 是 **PR 內部的 commit**（`fix(content): render the related FAB DAO article link`，改的是 zh 母稿）。
- #2873：12 語寫入的 `sourceCommitSha: '98c236336e'` 也是 **PR 內部 commit**。
- 用 squash 合併的話，這兩個 sha 在 main 上不存在，lang-sync 會把 12 語都判成 stale，babel 會從頭重譯。**只能用 Create a merge commit**。
- zh 母稿把連結改成 `/art/FAB%20DAO與百岳計畫/`、`/politics/2026%20台北市長選舉/`，正式站都回 200，wikilink／link-target 也沒報錯。
- fr 版洋流的那句結尾是中文全形「。」，是既有問題，PR 沒動到，可以之後順手修。

### #2857：還有語言錯位的連結（不是 404）

- PR 修了 13 條 404，範圍跟 PR 內文說的一致。
- 下面這些還是指向 **zh 版**（正式站 200，所以不算斷鏈，但讀者會從外語頁跳到中文頁）：ar/es/fr/id 的 `/music/taiwanese-hokkien-song-evolution/`、`/people/jody-chiang/`；de 的 `/music/taiwanese-hokkien-song-evolution/`；pt 的 `/music/台灣台語歌曲演進`、`/people/江蕙`、`/music/台灣KTV文化`、`/music/台灣流行音樂`。
- 各語的同語版目標都存在（例如 `/pt/music/ktv-culture/`、`/pt/people/jody-chiang/` 都 200）。作者在 PR 內文有承認這件事，建議另開一支後續 PR，不擋這支合併。

### #2855：出處

達悟語地名的出處是 zh 母稿腳註 [^5]：胡正恆、余光弘〈蘭嶼的地名：蘭嶼地誌資料庫介紹〉，《民族學研究所資料彙編》第 20 期（2007）。https://ianthro.ioe.sinica.edu.tw/wp-content/uploads/2017/07/etf020-005.pdf 回 200。這支 PR 改的不是某個地名，是把「地名所用的語言」從道教（taoistisch）改回達悟語。

### #2849 vs #2827（tboydar 肉圓 Fact Check）

- **方向一致、沒有檔案衝突**：#2827 只改 zh `knowledge/Food/肉圓.md`（起源改成多說並陳、南蒸北炸的分界從「彰化」改成「嘉義、台南之間」、拿掉味噌）；#2849 只改 ko 的用語與格式，沒碰事實。作者在 PR 內文寫明「救命仙丹、白醬和地域分界相關的用語待 #2827 確認母稿調整後再同步」。
- 所以合併 #2849 後，ko 表格的「장화 이북／北炸」分界仍然是舊說法。等 #2827 合併、babel 跑 patch 之後才會對齊。
- **NEEDS-HEAL 的修法**：`knowledge/ko/Food/ba-wan-meatball.md` L93 把「핑동 바완 문화제 개최」改成「핑둥 바완 문화제 개최」，一個字，合併的人可以順手修，或請作者補 commit。
- **風險**：#2827 合併後 zh body hash 會變，ko 版會被 babel 標成 stale。如果走整篇重譯（不是 patch），「완자」可能被寫回來。建議 #2849 先合，babel 對 ko 肉圓走 patch 模式，或把「肉圓→바완」放進 ko 詞表。

### #2848：剩下的 `/fr/technology/semiconductor-industry/`

article-health 對這條報 warn×4。實測正式站是 meta-refresh redirect 到 `/fr/technology/taiwan-semiconductor-industry`，可以用，不算 404。PR 只修真的 404 的 3 條，範圍正確。之後可以直接改成正式 slug。

### #2842：PR 外的既有錯誤（不擋合併）

es/fr/id 的 description 把 zh「2023 年 7.5 公里的輕軌」誤譯成「julio／juillet／Juli 2023」（把 7.5 讀成 7 月）。實際通車是 2023 年 2 月 10 日，跟各語自己的 30 秒概覽矛盾。可以另開一支修。

### #2843

vi 的 [^6]、[^10] 腳註本文裡自己引用自己（`[^6]`、`[^10]`），是既有問題，PR 沒新增。ja 寫「MediaTek（聯發科技）」夾了中文字形，可以接受，ja 慣用寫法是「メディアテック」，非必要修。

## 安全

11 支 PR 的內文與留言都看過，**沒有要我執行命令、讀環境變數或自稱已授權的文字**。PR 內文的「AI 協助比對／執行檢查」只是作者在揭露自己的流程，不是給審核者的指令。

## 給合併的人

1. **#2875、#2873 只能用「Create a merge commit」**，squash 會讓 24 個譯檔的 `sourceCommitSha` 指向不存在的 commit。
2. 其餘 9 支 squash 或 merge 都可以（都沒動 sourceCommitSha）。#2843 分支內有 merge-from-main commit，用 squash 歷史比較乾淨。
3. #2849 合併前，或合併後馬上，把 L93 的「핑동」改成「핑둥」。建議在 #2827 之前合，並注意 babel 對 ko 肉圓用 patch 模式。
4. 11 支之間、以及跟其他開著的 PR 之間**沒有共用檔案**（用 python 做 UTF-8 比對；awk 在中文路徑上曾回報假的重疊，已排除），對 origin/main `089b1c6001` 都能乾淨 apply。合併順序不受限。
5. 後續待辦（可以開 issue）：#2857 剩下的 zh 路徑連結（ar/de/es/fr/id/pt）；#2848 的 semiconductor-industry redirect 改成正式 slug；安坑輕軌 es/fr/id description 的「7 月」誤譯；洋流 fr 的全形句號。

## LESSONS 候選

- **「站內連結修正」PR 的審核要分三種狀態：真 404、redirect、語言錯位（外語頁連到 zh 頁）**。article-health 的 link-target warn 會把三種混在一起報，正式站 curl 能分出來（taiwan.md 對不存在路徑回真的 404，redirect 頁的 title 是 `Redirecting to:`）。
- **PR 同時改 zh 母稿和譯檔、還把 sourceCommitSha 指向 PR 內 commit 時，合併方式就變成資料正確性問題**，不只是歷史好不好看。maintainer 工具可以加一個檢查：`+sourceCommitSha` 的值如果是 PR 內 commit，就在 review 結果標「必須 merge commit」。
- awk `-v` 傳入含中文的路徑做 `==` 比對，在這台機器上出現假的配對（#2871 賽鴿被報成跟 #2875 共用 複雜生活節.md）。跨 PR 檔案重疊檢查改用 python 做 UTF-8 比對。
- 審核期間 origin/main 前進了兩次（babel 寫手在持續 commit），apply 檢查要在寫結果檔前對最新的 origin/main 再跑一次。
