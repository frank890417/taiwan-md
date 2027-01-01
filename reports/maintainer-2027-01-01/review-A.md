# Review-A：aiwlulu 內容 PR（改 zh 母稿或多語同步，7 支）

> 唯讀審核分身，2027-01-01。量測基準 origin/main `78110ade54`（審核當下 fetch；本機 main 領先 12 個 babel commit，與本組檔案 0 交集，工作樹 babel 未 commit 檔也 0 交集，用 LC_ALL=C 比對）。
> 七支 `pr-safety-check.py` 都回「只動內容檔」，所以用 `git fetch origin pull/N/head:refs/review/prN` 取 blob（沒有 checkout）。量測在 `/tmp/rev-A/wt` 臨時 worktree（detached origin/main）把 65 個 PR 檔疊上去跑，跑完已 `git worktree remove`。沒有執行 PR 裡的任何程式。`refs/review/pr*` 七個 ref 留著，主 session 可以直接用。
> 七支 PR 的 body 與留言都沒有指令注入文字（也沒有任何留言或 review）。
> 七支之間檔案 0 交集，跟其他 38 支 open PR 也 0 交集，所以合併順序不限。

## 總表

| PR                  | 結論            | headRefOid                               | 一句理由                                                                                                                                                                                                                                                         | CI       | ci-deploy                                                    | pre-commit                          | 維護者可推修補                                           |
| ------------------- | --------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------ | ----------------------------------- | -------------------------------------------------------- |
| #3002 台中捷運 13 語 | MERGE-READY     | 027aa14126d881cbdffcec8c4790ba4b3a32ac58 | 「36 組兩節」改成「18 列×2 節＝36 節」，捷運工程局綠線頁原文是「採購18列電聯車，每列車由2節車廂組成」。12 份譯文的 provenance 改成 PR 內 zh commit `ac04938207`，hash 驗算 12/12 正確                                                                         | 4/4 pass | 13 檔 hard=0（warn 47，與 main 相同，都是舊的）              | 13 檔 hard=0（warn 72，與 main 相同） | 無。用 `--merge`（見 Q3）                                |
| #3020 台灣捷運發展史 | MERGE-READY     | f2eda12b94cf8e89cc71231b6014bb20283e0250 | 三個通車日與路段，逐條對上北捷大事紀原文（087.12.24／088.11.11／088.12.24）                                                                                                                                                                                  | 3/3 pass | 1 檔 hard=0（warn 3，舊的）                                  | 1 檔 hard=0（warn 4，舊的）         | 選配：L61「主線至此全線開通」改成「新店線至此全線通車」（大事紀原文） |
| #3023 謝淑薇         | MERGE-READY     | 4dda3c0f91d4358bf98e76a25a5f7a580a948a31 | 「四強」改「八強」、刪掉「第八次決賽」，補上搭檔、比分與 2020／2025 澳網亞軍。WTA、中央社、澳網三個來源都抓原文對過                                                                                                                                             | 3/3 pass | 1 檔 hard=0（warn 13，舊的篇幅 warn）                        | 1 檔 hard=0（warn 14）              | 無（12 份譯文的舊錯見 Q2）                              |
| #3028 野柳 13 語     | MERGE-READY     | e501fac4e787e5c7632fccb07bb54a673753e09a | 改寫了魔鬼岬命名與淨港由來（#3024 第 5、6 點），地質公園與內政部頁面都抓原文對過。12 份 provenance 改成 `9b529b791`，驗算 12/12 正確。**main 上沒有重疊**：e68fab6574 沒有動到野柳                                                                                  | 4/4 pass | 13 檔 hard=0（warn 12，舊的）                                | 13 檔 hard=0（warn 33，舊的）       | 無。#3024 不要關（見 M 節）                             |
| #3029 戴資穎 13 語   | MERGE-READY     | f37cb3ed05c7627b88ea7936bcabe0053de75237 | 原本說女單銀牌是「台灣羽球最高榮譽」，但前一天已有男雙金牌，這句錯了，PR 改正。韓文版把她的名字「戴資穎」譯成「타이완」（台灣），全篇 20 多處都改回「타이쯔잉」。id／pt 把場館寫成代代木，改成武藏野。9 份 fresh 譯文的 provenance 改成 `cc1de8bb78`，驗算正確 | 9/9 pass | 13 檔 hard=0（warn 從 29 降到 25）                            | 13 檔 hard=0（warn 從 48 降到 44）   | 無。用 `--merge`                                         |
| #3039 車輪餅 12 語   | MERGE-READY     | 8a235390c87cfaa08ad4926160987eeb8835a7ae | 把 main 上 9dd76a7e35 的 zh 修正同步到 12 語（農會新網址、論文校名、段落裡拿掉農糧署）。內容跟 main zh 一致；唯一不同是 [^8] 的網址（見 M 節），兩個網址都是同一篇論文                                                                                             | 4/4 pass | 12 檔 hard=0 warn=0                                          | 12 檔 hard=0（warn 14，舊的）       | 無                                                       |
| #3043 保齡球 12 語   | MERGE-THEN-HEAL | 9a6c9de355884d273f6e5a4cb2e6284bfbbb6314 | 六金的項目、3000 萬、36 球道都跟 main 的 f6a4893888 一致，ABF 賽果頁也對過。**但 PR 內文沒說的是**：ar/es/fr/ja/ru/vi 六語把代表團主詞改成「中華台北」，違反 EDITORIAL §賽事脈絡的稱名（事實層硬閘門，OBSERVER-QUEUE #41 哲宇拍板）                           | 4/4 pass | 12 檔 hard=0 warn=0                                          | 12 檔 hard=0（warn 19，舊的）       | 10 語各改一句（逐句清單見 #3043 節／Q1）                 |

CI：七支都是 MERGEABLE／CLEAN，maintainerCanModify=true，沒有 draft，assignee=frank890417。#3020 和 #3023 只改 zh，所以沒有 check-translation。#3029 多跑了 citation 和 scope，也都 pass。
兩把尺：我在 origin/main 和 PR 版各跑一次 `--output json`，再比對違規集合。7 支、兩個 profile，**沒有新增任何違規**。字數／比例類 warn 的數字有小幅變動，但那是同一條舊 warn。
self-citation：7 支都是 0（沒有腳註指回本站）。slug-gap：7 支都沒有新 zh 檔名，不需要 slug-map。
translation-ratio-check：#3002／#3028／#3029 12/12 PASS。#3039 WARN 2/12、#3043 WARN 5/12，兩支的 THIN 都來自整篇跟現行 zh 比，譯文本來就少了 main 後來補的配圖（urls 15→12、19→16）。這不是 PR 造成的。

---

## 各 PR 筆記

### #3002 台中捷運

- 來源：`tcrt.taichung.gov.tw/form/index?Parser=2,6,45,…` 原文是「捷運綠線預計採購18列電聯車，每列車由2節車廂組成…採全自動無人駕駛」「電聯車共18列，106年12月1日全數運抵北屯機廠」。市府試營運新聞（taichung.gov.tw/1761456）寫「全車隊18列車」。兩個來源都支持 PR 的改法。
- 新來源附在 [^5] Railway Gazette 那條的描述尾巴，不是獨立一條腳註。正文寫「依臺中市政府捷運工程局資料」，但 [^5] 的第一個連結仍是 Railway Gazette。可以接受，不擋。日後 polish 時可以拆成獨立腳註。
- 12 語數字逐語看過，都是 18／2／36。

### #3020 台灣捷運發展史

- 北捷大事紀原文：「087.12.24 中和線及新店線北段(臺北車站-古亭站)通車」「088.11.11 新店線全線通車」「088.12.24 板橋線(龍山寺站-西門站)及南港線(西門站-市政府站)通車」。PR 三個日期與路段都正確。
- 選配 nit：PR 寫「新店線南段在 1999 年 11 月 11 日通車，主線至此全線開通」。「主線」容易被讀成整個路網，大事紀原文是「新店線全線通車」，建議改成「新店線至此全線通車」。
- 12 份譯文（ar…vi）在 main 上本來就 stale（sourceCommitSha `480f878ed5`，hash ≠ zh 現值），PR 內文也照實寫了。合併後仍是 stale，不用 bump，等 babel 重翻即可。

### #3023 謝淑薇

- 來源對過：WTA 賽報寫「Osaka…eased past Hsieh Su-wei 6-2, 6-2 to reach the Australian Open semifinals」，也就是說謝淑薇止步八強。中央社寫「成為台灣史上首位晉級大滿貫單打8強的女子選手」。澳網 honour roll 列出 2020（Hsieh/Strycova 亞軍）和 2025（Hsieh/Ostapenko 亞軍）。WTA 2025 溫布頓決賽頁的比分是 Hsieh/Ostapenko 6-2-4、Kudermetova/Mertens 3-6-6。
- 「從 2020 澳網到 2025 溫布頓另拿四座」：2021W、2023RG、2023W、2024AO，確實是四座。
- 小瑕疵：新的 [^3] 和舊的 [^4] 現在是同一個 WTA 網址。不擋。
- **PR 內文說「上游目前只有中文版」，這句不對**：main 上有 12 份譯文 `knowledge/{ar…vi}/People/su-wei-hsieh-wimbledon-champion.md`，全部 stale（`2a5b98d9cd`），而且都帶著同樣的錯（en L60「Grand Slam Singles Semifinal」、L66「Eighth Grand Slam Final」，ja「ベスト4」，ko「4강」）。見 Q2。

### #3028 野柳

- 地質公園頁原文：「在荷蘭人繪製的大臺北古地圖上所標記的第49號『Punto Diablos』…西班牙人…就把野柳岬叫作『Punto Diablos』」。
- 內政部頁原文：「相傳於清嘉慶25年（西元1820年），有一艘載著開漳聖王神像和建材的無人駕駛船…建造一簡單廟宇」「相傳清領末期…船隻在風浪中觸礁沉沒…開漳聖王公乃透過乩童指示想在元宵節下港巡視」。原文沒有「瘟疫」。PR 的改法忠實。
- 葡語「Todo Ano Novo Lunar」（農曆新年）改成元宵節；hi 的魔鬼岬地形用詞也一併修了。
- 12 語 provenance 驗算：zh PR 版 content `f3ff8d8975cb1b66`、body `e3274096a50d40af`，12/12 相符。

### #3029 戴資穎

- 來源對過：Taipei Times 寫「Chen Yufei…won the gold medal 21-18, 19-21, 21-18」「at the Musashino Forest Sports Plaza」「Tai's first Olympic medal」。中央社男雙報導的標題是「李洋王齊麟奪台灣奧運羽球首金」。
- ko 的名字修正影響最大：原本全篇「타이완(戴資穎)」，等於把她叫成「台灣」，連 title 和小標「타이완 박사」都是。主權語意上這是明顯改善。
- de/en/es 在 main 上本來就 stale（`4b6d28c54`／`4cc4218b72`），PR 只改內容、沒有 bump，這樣做是對的（其他落差還在）。其餘 9 語合併後是 fresh。

### #3039 車輪餅（只改譯文）

- 跟 main 9dd76a7e35 的 zh 修補比對：[^3] 新網址相同。段落拿掉「農糧署」，跟 zh 一致。論文校名改成國立高雄餐旅大學（李玲惠，2011），也跟 zh 一致。
- 網址差異：zh main 的 [^8] 已換成 airiti `U0018-2007201117352200`，PR 的 12 語保留 ndltd `handle/62383881563079120266`。我抓過兩個網址：ndltd 轉址到 `099NKHC5255008`（高餐），airiti 顯示「國立高雄餐旅大學…碩士(2011年)」，是同一篇論文。兩個都對，不擋。要對齊的話，是 babel 下一輪的事。
- 農會新網址原文：「屏東縣種植紅豆始於民國50年代…嘉義阿里山的再來種紅豆…不到三年，紅豆成為萬丹地區二期稻作後之裡作主要經濟作物」。PR 的改寫忠實。舊網址回 404。
- 選配：en 版 [^3]／段落改用 Wandan，其餘段落仍是 Wudan，同一篇裡兩種拼法並存。不擋。
- PR 寫「Closes #3004」，但 #3004 已經是 CLOSED，沒有影響。

### #3043 保齡球（只改譯文）

- 跟 main f6a4893888 一致的部分：六金項目（ABF 賽果頁 1998 段：男 Singles/Doubles/Team＝TPE，男 Trios＝THA；女 Trios/Team/Masters＝TPE）、3000 萬、36 條球道（NOWnews 6846404 原文「斥資3000萬元打造…館內設有36條球道」）、[^12] 從 Threads 換成 NOWnews。
- **問題（PR 內文沒有提到）**：代表團主詞的改動如下。

| 語言 | main 現況                                      | PR 改成                            | 判定                                                |
| ---- | ---------------------------------------------- | ---------------------------------- | --------------------------------------------------- |
| ar   | الوفد التايواني (الصين تايبيه)（台灣代表團〔中華台北〕） | وفد تايبيه الصينية（中華台北代表團） | 退步：原本幾乎就是正典寫法                          |
| es   | República de China (Taiwán)                    | Taipéi Chino                       | 退步                                                |
| fr   | République de Chine                            | Taipei chinois                     | 退步                                                |
| ja   | 中華代表団                                     | チャイニーズタイペイ代表団         | 退步                                                |
| ru   | Китайской Республики (Тайвань)                 | Китайского Тайбэя                  | 退步                                                |
| vi   | Đài Bắng（亂碼）                               | Đài Bắc Trung Hoa                  | 修掉亂碼，但主詞仍違規                              |
| id   | Taipei Tionghoa                                | Tionghoa Taipei                    | 違規本來就有，PR 還把詞序改得跟 TRANSLATION-id 詞表不符 |
| pt   | Taipé Chinesa                                  | Taipé Chinês                       | 違規本來就有，PR 還把陰陽性改得跟 TRANSLATION-pt 詞表不符 |
| hi／ko | चीनी ताइपे／중화 타이베이                       | 句子重寫，主詞不變                 | 違規本來就有                                        |
| en／de | Taiwan's delegation／taiwanesische Delegation | 不變                               | OK                                                  |

  依據：EDITORIAL.md L1192–1216「行文主體一律『台灣』…首次出現加註正式參賽名稱」。各語寫法在 `docs/editorial/per-language/TRANSLATION-{lang}.md` §1 的「中華台北」那一列。這一段是全文第一次提到代表團，所以用「台灣（以中華台北名義）」的形式。
- 另外兩處附帶問題：ar 的 [^5] 標題改寫成「ست ذهبيات لتايبيه الصينية」（中華台北保齡球六金），ja 的 [^5] 標題改寫成「台湾がボウリングで金メダル6個を獲得」。這兩條都不再是 NOWnews 原標題（原標題「杭州亞運／回顧 1998 年曼谷 19 金史上最佳 橫掃 6 金保齡球卻被剔除」，zh 照原標題）。建議改回原標題的忠實譯法。
- **建議修補（逐句，合併後同一個 push 週期做，或 P1 推到 PR 分支）**：

  | 檔 | 把 | 改成 |
  | --- | --- | --- |
  | knowledge/ar/Lifestyle/bowling.md | `حصد وفد تايبيه الصينية 19 ميدالية ذهبية` | `حصد وفد تايوان (تشارك باسم تايبيه الصينية) 19 ميدالية ذهبية` |
  | knowledge/es/Lifestyle/bowling.md | `La delegación de Taipéi Chino obtuvo` | `La delegación de Taiwán (compitiendo como Taipéi Chino) obtuvo` |
  | knowledge/fr/Lifestyle/bowling.md | `La délégation de Taipei chinois a remporté` | `La délégation de Taïwan (en compétition sous le nom de « Taipei chinois ») a remporté` |
  | knowledge/ja/Lifestyle/bowling.md | `チャイニーズタイペイ代表団が獲得した` | `台湾（中華台北の名義で出場）の代表団が獲得した` |
  | knowledge/ru/Lifestyle/bowling.md | `Сборная Китайского Тайбэя завоевала` | `Сборная Тайваня (выступавшая как Китайский Тайбэй) завоевала` |
  | knowledge/vi/Lifestyle/bowling.md | `Đoàn Đài Bắc Trung Hoa giành` | `Đoàn Đài Loan (thi đấu với tên Đài Bắc Trung Hoa) giành` |
  | knowledge/id/Lifestyle/bowling.md | `Kontingen Tionghoa Taipei meraih` | `Kontingen Taiwan (bertanding sebagai Chinese Taipei) meraih` |
  | knowledge/pt/Lifestyle/bowling.md | `A delegação de Taipé Chinês conquistou` | `A delegação de Taiwan (competindo como Taipé Chinesa) conquistou` |
  | knowledge/hi/Lifestyle/bowling.md | `चीनी ताइपे के प्रतिनिधिमंडल ने` | `ताइवान (चीनी ताइपे के नाम से प्रतिस्पर्धा करते हुए) के प्रतिनिधिमंडल ने` |
  | knowledge/ko/Lifestyle/bowling.md | `중화 타이베이 대표단이` | `타이완(중화 타이베이 명의로 출전) 대표단이`（這篇 ko 全文用「타이완」，所以沿用） |
  | ar/ja [^5] 標題 | PR 改寫的標題 | NOWnews 原標題的忠實譯法 |

  改完兩把 article-health 重跑（這 10 檔現在 hard=0，改一句話不會動到結構）。
- zh 母稿 L41「中華代表團」本身也沒有照正典寫（應寫「台灣代表團（以中華台北名義）」之類）。這是 main 上本來就有的字，不是本 PR 造成的，可以順手改，但要另外 commit（改了 zh 會讓譯文 stale，要權衡，見 Q1 選項 C）。

---

## Rule M：跟 2026-12-31 heal commit 的重疊

| PR    | main 上同篇的 heal                                        | 重疊／衝突                                   | 兩邊改法一致嗎                                                                                                                   | 被 main 完全覆蓋嗎              |
| ----- | --------------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| #3028 | **沒有**。e68fab6574 只改了 #3024 的鼎泰豐（另外四篇是月老、火雞肉飯、愛玉、101），`git log origin/main -- knowledge/Geography/野柳.md` 最新一筆是 22286539e8 | 無，merge-base 之後 main 沒有改過這 13 檔      | —                                                                                                                                | 否，PR 是唯一的修正              |
| #3043 | f6a4893888（zh 保齡球）                                    | 無衝突：PR 只改譯文，base=c1453a84a6 已包含 f6a4893888 | 事實部分一致（六項、3000 萬、36 道、[^12] NOWnews）。代表團稱名 PR 與正典不一致（zh 也沒照正典）                                  | 否，PR 補的是 main 沒做的譯文同步 |
| #3039 | 9dd76a7e35（zh 車輪餅）                                    | 無衝突：PR 只改譯文，base 已包含 9dd76a7e35   | 一致。只有 [^8] 網址選了不同的目錄站（ndltd vs airiti），兩個都是同一篇論文                                                        | 否，PR 補的是 main 沒做的譯文同步 |
| 其他 4 支 | 這次十個 heal commit 都沒有碰台中捷運、捷運發展史、謝淑薇、戴資穎 | 無                                           | —                                                                                                                                | 否                              |

#3024 的處置：#3028 做完第 5、6 點，鼎泰豐第 1、2 點已在 e68fab6574。剩下的是**第 3 點（台灣鐵路便當「1960 年成立小營」，main L41、L47 仍是 1960）和第 4 點（女王頭頸圍，main L18、L38 仍寫「20 年前 220 公分」）**。所以 #3024 要保持 OPEN。#3028 內文也沒有寫 Closes，合併時不會誤關。

## Rule G：合併後的譯文 provenance

| PR    | zh 變動 | 合併後 fresh                | 合併後 stale（原因）                                                           | 要 bump 嗎 |
| ----- | ------- | --------------------------- | ------------------------------------------------------------------------------ | ---------- |
| #3002 | 是      | 12/12（PR 已 bump 到 ac04938207） | 0                                                                              | 不用       |
| #3028 | 是      | 12/12（PR 已 bump 到 9b529b791）  | 0                                                                              | 不用       |
| #3029 | 是      | 9（ar fr hi id ja ko pt ru vi，PR 已 bump 到 cc1de8bb78） | de/en/es 3 份，main 上本來就 stale                                | 不用（bump 會蓋掉真實落差） |
| #3020 | 是      | 0                           | 12 份，main 上本來就 stale（`480f878ed5`）                                      | 不用       |
| #3023 | 是      | 0                           | 12 份，main 上本來就 stale（`2a5b98d9cd`），而且帶著同樣的事實錯誤               | 不用，但見 Q2 |
| #3039 | 否      | —                           | 12 份本來就 stale（`be13f045`，落差是配圖 15babbb1cd 與 9dd76a7e35）。PR 補上了 9dd76a7e35 的事實，但配圖仍缺 | 不用（配圖仍缺，不該標 fresh） |
| #3043 | 否      | —                           | 12 份本來就 stale（`03b3aaae8`，落差是配圖與 description 批次）                  | 不用       |

## 合併順序與衝突

七支檔案互不重疊，任何順序都不會衝突。唯一要注意的是合併方式（Q3）。

---

## 要派工的人決定的題目

### Q1：#3043 把 6 語的代表團主詞改成「中華台北」，怎麼收？

事實：EDITORIAL §賽事脈絡的稱名是【事實層・硬閘門】，哲宇已拍板（OBSERVER-QUEUE #41）。PR 在 ar/es/fr/ja/ru 把原本的「台灣／中華民國（台灣）」改成「中華台北」，而 PR 內文沒有提到這項改動。其餘事實修正都對，也對過來源。

選項：
- A. `gh pr merge --merge` 後，在同一個 push 週期由維護者推上表 10 句修補（P2）。
- B. P1：先把 10 句修補推到 aiwlulu 分支（maintainerCanModify=true），CI 綠了再 merge。
- C. 同 A，另外順手改 zh「中華代表團」。但這會讓 12 份譯文再 stale 一次。
- D. HOLD，請作者自己改。

**建議 A**。這是套用已拍板的規則，不是新的政治判斷。修補是逐句機械替換，10 分鐘內能完成。P1 的邊界是「只推格式」，稱名屬於內容規則，所以推到 main 比推到對方分支更合適。合併後的留言要具體說明：「六金與造價的修正很紮實；代表團那句我們依站內稱名規則改回『台灣（以中華台北名義）』」。C 的 zh 修正建議另開一筆，不要跟這次綁在一起。

### Q2：#3023 合併後，12 份謝淑薇譯文仍寫「四強」與「第八次決賽」

事實：PR 內文說上游只有中文版，但 main 上有 12 份，全部 stale、全部帶著這兩個錯誤。

選項：
- A. 合併 #3023 後把這篇排進 babel P1 優先重翻（人物類本來就是 P 高位）。
- B. 維護者只改 12 語的兩處事實，不重翻。
- C. 不處理，等 babel 自然排到。

**建議 A**。譯文本來就 stale，重翻才能把搭檔、比分、[^6]/[^7] 一併帶進去。B 改完仍是 stale，而且改動量跟 #3029 差不多，不划算。留言裡可以溫和說一句「其實有 12 語譯文，我們會排重翻」，不用當成錯誤指出來。

### Q3：合併方式要用 `--merge`（不要 squash）

#3002／#3028／#3029 的譯文 sourceCommitSha 指向 PR 分支上的 zh commit（`ac04938207`／`9b529b791`／`cc1de8bb78`）。用 `--merge`，這些 sha 會進 main，status.py 判為 `same-commit` fresh。用 squash，sha 會消失，只能靠 hash fallback（`hash-match-sha-lost`），雖然仍判 fresh，但譜系斷了。**建議七支都用 `gh pr merge N --merge --match-head-commit <上表 sha>`**，也符合 MAINTAINER §合併策略「文章／內容 PR 優先 --merge」。

---

## LESSONS 候選

1. **「只同步既有修正」的譯文 PR 也會夾帶稱名改動，而且 PR 內文不會提**（#3043）。這類 PR 的審法不能只比對 PR 內文列出的事實點。要對整份 diff 掃一次主權詞清單（中華台北／Chinese Taipei 各語譯名、中華民國、China、PRC 用語）。這次是用一條 grep 掃 −/+ 行才抓到。可以考慮把這條 grep 做成 `translation-ratio-check` 或 check-translation 的一個 warn：偵測 −行「台灣類主詞」在 +行被換成「中華台北類譯名」。
2. **派工裡的重疊假設也要先驗證**。派工寫「#3028 野柳 overlaps e68fab6574」，實際上 e68fab6574 沒有動到野柳，只處理了同一個 issue（#3024）裡的另一篇。issue 層面的重疊不等於檔案層面的重疊，要用 `git log origin/main -- <檔>` 對過才能下結論。
3. **PR 內文對上游的描述（例如「上游只有中文版」）是線索，不是事實**（REFLEXES #31 的 PR 版）。#3023 的 12 份譯文要用 `git grep translatedFrom` 才查得到。因為 translatedFrom 帶引號，`grep "translatedFrom: '\?X"` 這種寫法會漏抓，直接 grep 檔名比較穩。
