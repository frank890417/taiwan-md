# Review-D：新譯文 6 支（th 五篇＋九份更新、ko 冬至、en g0v 同步、de 民防、ru 楊牧、id 世客博）

> 唯讀審核分身，2026-12-31。量測基準 origin/main `83925c8a2e`（審核開始時 fetch；本機 main 比 origin 多 6 個未推的 commit，都是 babel 批次和報告，沒有一個碰到本組的檔案）。
> `pr-safety-check.py`：#2967、#2969 exit 1（都只因為動到 `knowledge/_translations.json`），兩支只讀 `gh pr diff`，md 檔從 diff 的 `+` 行還原，九份用 patch 套在 main 版上；#2970、#2987、#2991、#2992 exit 0，用 `git fetch pull/N/head:refs/review/prN` 取 blob，沒有 checkout。
> 量測在 `/tmp/rev-D/wt`（origin/main 的 detached worktree）跑，量完已經 `git worktree remove`。主工作樹沒有動，babel 未 commit 的檔一個都沒碰。沒有執行 PR 裡的任何程式。
> 6 支的 PR 內文和留言都沒有指令注入文字，PR 底下也沒有任何留言。

## 總表

| PR                                 | 結論                                                     | headRefOid                               | 一句理由                                                                                                                                                                                                                                                                       | CI                                                                                   | ci-deploy                                                                       | pre-commit                                                   | 維護者可推修補                                            |
| ---------------------------------- | -------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------- |
| #2967 th 五篇＋九份（mendysmile）  | MERGE-READY（但要先解 `_translations.json` 衝突，見 Q1） | b7e866ccdae2b47835371f5b1968653ddbfd1f7f | 6 篇的 provenance 都等於 zh 現值（茶葉蛋、垃圾車照 12-30 的 7b3a1fbbb0 翻）。九份已經跟上 657e57cfb4 的 6 處勘誤加 [^16]，12-30 review-E Q2 的 stale 問題由投稿者自己解掉了。ratio 2.28–2.65，6 篇的腳註和 URL 數量都和 zh 一樣                                                | 4/4 pass；**mergeable=CONFLICTING／DIRTY**                                           | 6 檔 hard=0（warn：太陽餅、垃圾車各 1 條「缺圖片來源段」，zh 本來就沒有這一段） | 6 檔 hard=0（另外九份、肉圓 seo-meta desc 太長各 1 條 warn） | 無（只要解衝突）                                          |
| #2969 ko 冬至（mendysmile）        | MERGE-READY                                              | 63d7f08399b72940c8d4e74d309f5b271d349935 | 照 3230a36c5e 翻，那就是 main 現在的 zh（12-30 1b8aee2ab6 的冬至修正，在合併時採用了這一版，blob 相同）。金門「也能上桌」、《金門日報》2021、楊登嵙的偶數說法分開寫，這四處都對。全篇用 타이완，沒有 대륙／대만 지구                                                           | 4/4 pass；CLEAN                                                                      | hard=0 warn=0                                                                   | hard=0（seo-meta warn 1）                                    | 選做：兩個待補圖註解裡的站內路徑要留著（見 §#2969）       |
| #2970 en g0v 同步（yuu-chien）     | MERGE-THEN-HEAL                                          | 9ce90f362973fd276c720389fddde7630a2c1a7b | 局部校訂，照 1b8aee2ab6 的 zh 改：口罩地圖時間軸、高嘉良改成 CL Kao、無任所政委、補大松小松 callout、[^4] 換源，另加 [^9]–[^11]。小松鼠貼紙的幻覺沒有被帶回來。provenance 三個 hash 都對。唯一的問題是 lastVerified 沒有跟著改                                                 | **0 支跑過**：4 個 workflow 都是 `action_required`（第一次投稿，要維護者核准才會跑） | hard=0 warn=0                                                                   | hard=0（seo-meta warn 1）                                    | `lastVerified: 2026-03-23` 改成 `2026-12-30`（見 §#2970） |
| #2987 de 民防與社區協作（aminzai） | MERGE-THEN-HEAL                                          | be869f0ed789a051c97a57e2791f601c54263868 | 照 ca48073370（12-30 修稿）翻，66.2% 的新讀法、罰則分兩類、12-25 縣市長就職、[^27] 都有。ratio 3.00，27 條腳註、33 個 URL、5 張圖都和 zh 一致。相關主題 5 條連結沒有加 `/de/` 前綴，而這 5 篇 de 版 main 上都已經有                                                            | 4/4 pass                                                                             | hard=0 warn=0                                                                   | hard=0（seo-meta warn 2：title 129>120、desc 769>400）       | 5 條相關主題連結改成 de 路徑（見 §#2987）                 |
| #2991 ru 楊牧（aminzai）           | MERGE-THEN-HEAL                                          | 846475eb1251181672e49cd60723990c2c7e86fe | provenance 是新的，87 條腳註、91 個 URL 都齊。但是有 6 組人名或譯名寫錯（葉步榮出現 16 行、利文祺、楊澤、羅智成、葛蘭言、「金牛」），另外 10 條站內連結被改成純文字，PR 內文說「ru 頁面不存在」，實際上 main 上 10 篇都有 ru 版。**這支 PR 也夾帶了和 #2987 一模一樣的 de 檔** | 4/4 pass                                                                             | ru hard=0 warn=1（缺圖片來源段，zh 本來就沒有）；de 同 #2987                    | ru hard=0 warn=2（另 seo-meta 1）；de 同 #2987               | 人名 6 組＋10 條連結（見 §#2991）                         |
| #2992 id 世客博 2023（aminzai）    | MERGE-READY                                              | b623d5c62938a988361f7ef7ce73378a0f56a701 | 照 7d76dc2011（zh 最新）翻，ratio 3.18，42 條腳註、46 個 URL、7 張圖都齊。zh 沒有站內文章連結，所以沒有轉換問題。主權用語：Republik Tiongkok (Taiwan) 只用在總統府的署名，沒有問題                                                                                             | 4/4 pass                                                                             | hard=0 warn=0                                                                   | hard=0（seo-meta warn 1）                                    | 選做：補 sourceBodyHash                                   |

`maintainerCanModify` 六支都是 true。mergeable 查詢時 #2969 是 CLEAN，#2967 是 CONFLICTING，其餘是 UNKNOWN（GitHub 還在算），合併前再查一次。

兩把尺都用 main 的 `scripts/tools/article-health.py <檔> --profile=ci-deploy` 和 `--profile=pre-commit` 量，11 個檔（含 #2991 夾帶的 de）逐檔量（用檔案清單逐行跑，避開 12-30 review-A LESSONS 1 提到的 zsh 不分詞陷阱），**每一檔都有 Summary 行**，11 檔兩把尺都是 hard=0。pre-commit 多出來的 warn 只有 seo-meta 的 title 或 description 太長，譯文照規定保留，不硬砍。

## 共同檢查（6 支都做了）

**zh 母稿版本**（用 `status.body_hash` 和 `body_hash_pure` 重算 origin/main 上的 zh，再和 PR frontmatter 比）：

| 譯文                                               | sourceCommitSha | zh 最後一個 commit                                       | sourceContentHash ＝ zh 現值？ | sourceBodyHash      |
| -------------------------------------------------- | --------------- | -------------------------------------------------------- | ------------------------------ | ------------------- |
| th/Food/ba-wan-meatball                            | 23ab2d3260      | 23ab2d3260（12-28）                                      | ✅ c33e7b84bd2d4723            | ✅                  |
| th/Food/sun-cake                                   | 8fc77748cb      | 8fc77748cb（12-26）                                      | ✅ 1705624c32a08ac3            | ✅                  |
| th/Food/taiwan-tea-eggs                            | 7b3a1fbbb0      | 7b3a1fbbb0（**12-30**）                                  | ✅ cbdc01d488a4d3c8            | ✅                  |
| th/Geography/jiufen                                | 657e57cfb4      | 657e57cfb4（12-29）                                      | ✅ 53893ac785e98864            | ✅                  |
| th/Lifestyle/taiwan-garbage-truck-music            | 7b3a1fbbb0      | 7b3a1fbbb0（**12-30**，「近六十年」已譯成 เกือบหกสิบปี） | ✅ d84afed14a853a26            | ✅                  |
| th/Lifestyle/wang-a-piau-pog-cards                 | 2fe85be770      | 2fe85be770（12-26）                                      | ✅ 0be8cf3565143126            | ✅                  |
| ko/Culture/dongzhi-winter-solstice                 | 3230a36c5e      | 3230a36c5e（main 現值的 blob 88286bb6 就是這一版）       | ✅ 8851a170c0a75c7e            | ✅                  |
| en/Technology/open-source-and-g0v                  | 1b8aee2ab6      | 1b8aee2ab6（**12-30**）                                  | ✅ f8a81f63a14fbffb            | ✅ 0247040afa5d5a23 |
| de/Society/civil-defense-and-community-cooperation | ca48073370      | ca48073370（**12-30 修稿**）                             | ✅ 52d1286a1b578d22            | 沒有這個欄位        |
| ru/People/yang-mu                                  | abdeac5d8e      | abdeac5d8e（12-25）                                      | ✅ f569d10c8abdd985            | 沒有這個欄位        |
| id/Culture/world-hakka-expo-2023                   | 7d76dc2011      | 7d76dc2011（12-29）                                      | ✅ 004ef52b6c87114b            | 沒有這個欄位        |

11 份全部是 fresh，沒有一份是照舊版翻的。派工提醒的四篇（茶葉蛋、垃圾車、冬至、民防）都對到了 12-30 的修正：

- 冬至：1b8aee2ab6（12-30 08:57）和 aiwlulu 的 3230a36c5e 是同一組修正，0c0dc758c6 合併時採用了 3230a36c5e 的版本。所以 ko 寫 3230a36c5e 是對的，hash 也相符。
- 民防：de 有 66.2% 的新讀法（L99「…66,2 Prozent in mindestens zwei Kategorien…」）、2026-12-25 就職（L104），以及新的 [^27]。

aminzai 的三份沒有 `sourceBodyHash`。這個欄位不是必填（ru 1,353 檔裡另有 7 檔也沒有），可以合併後用 `lang-sync/backfill-source-body-hash.py` 補，不擋合併。

**main 或本機有沒有同語言同篇的譯文**：用 translatedFrom 在 origin/main 的 knowledge/{th,ko,de,ru,id}/ 搜，**一份都沒有**。en g0v 本來就存在，這支 PR 改的就是它。本機工作樹的 babel 未追蹤檔（`id/Society/matsu-submarine-cable-outages-and-repair.md` ← 馬祖海纜、`en/Economy/taitra.md` ← 外貿協會）和已修改檔（`*/Society/taiwan-defense-modernization.md`、`de/Society/whole-of-society-defense-resilience.md`、四語 `Lifestyle/taiwan-garbage-truck-music.md` 等）都是別篇，或是不同語言，**沒有撞到本組任何一支**。babel 進度檔（progress-2026-12.jsonl、babel-push-state.json）裡也沒有這幾篇。`contributor_guard.py` 的 open-PR 過濾會讓 babel 在這些 PR 開著的時候跳過這些目標檔，所以不需要處理兩個版本的衝突。

**主權用語**：`sovereignty-lexicon-check.py` 掃 11 檔，結果 0 critical、1 medium。那 1 筆是 th 尪仔標 L60 的 `จีนแผ่นดินใหญ่`，忠實對應 zh L52 的「中國內地」，用在和香港、澳門、新加坡對比地理的地方，符合 TRANSLATION-th L25 的例外。問題出在 zh 本身，見 Q3。
**這把尺量不了 ko**：工具回報「TRANSLATION-ko.md §6 有 19 列，第一欄的詞沒有用反引號或粗體標起來，所以每一列都被跳過」。ko 我改用人工 grep：중화민국 出現 2 次，都是《中華民國 115 年日曆資料表》的書名；타이완 21 次、대만 0 次；대륙、대만 지구、양안都沒有出現。結果沒有問題（見 LESSONS 2）。
ru、de、id 也人工抽查過：Тайвань 沒有被寫成 провинция（L108「провинциального собрания」是林義雄當時的省議員身分，屬於歷史事實）；de 沒有 Festland／Provinz Taiwan；id 的 Republik Tiongkok (Taiwan) 只出現在圖片署名。

**ratio**（`translation-ratio-check.sh --pr N`）：#2967 6/6 OK（2.28–2.65）；#2969 1.67 LONG warn（ko 合理範圍是 1.2–1.65，投稿者在內文說明多出來的是名詞解釋，我抽讀過，都是首次出現的漢字詞加註，屬於合理的長度）；#2970 2.82 OK；#2987／#2991 de 3.00 OK；ru 2.31 OK；#2992 3.18 OK。投稿者自己報的 ratio（de 3.27、ru 2.98、id 3.35）用的算法和 main 工具不同，以工具為準。
**`verify-translation.py`**：th 九份、垃圾車、茶葉蛋、尪仔標，de、ru、id 都是 19/19。th 肉圓、太陽餅和 ko 冬至各 1 條 warn（section 數差 1，原因是 th 依指南把參考資料寫成 `##`；ko 那條是 ratio）。en g0v 有 1 hard：passthrough `lastVerified` 漂移（見 §#2970）。
**self-citation**：6 支都是 0 條指回本站。
**slug-map**：6 支都沒有新增 zh 檔，不需要補 slug。
**圖片**：比對 zh 和譯文的 `/article-images/` 清單，除了 ko（見 §#2969），每篇都沒有漏圖，image-health 也沒有「檔不存在」。12-30 #2962 地瓜球的漏圖這次沒有再發生。

**腳註抽查（抓原文對照，4 條）**

| 腳註                          | 原文                                                                                                                             | 譯文寫法                                                                                                                 | 結果                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| ko [^11] 金門縣府網站         | 欄目是「金門新聞(轉載金門日報)」；「以前只有已婚男子才能參加，現在開放到未娶男子、未嫁女子、過門媳婦都能上桌」                   | 《진먼일보》 2021년 12월 21일 글로, 진먼현 정부 웹사이트에 전재；L113「글이 쓰인 2021년에는 이미 … 열려 있었고」         | ✅                     |
| ru [^2]／[^53] 楊牧書房 id=16 | 【註1】**利文祺**：此詩作於一九八四年…一九八三年的立法委員選舉…提名了大批被視為財團『金牛』的候選人…一九八一年，發生了陳文成命案 | [^2] 寫 Ли Вэньци ✅；[^53] 和 L120 寫成 **Лэй Вэньци** ❌；「金牛」譯成 **группа «Цзиньню»**（一個叫 Цзиньню 的團體）❌ | 要修（H-ru-2、H-ru-6） |
| en [^4] 經理人 62063          | 「2 月 3 日，唐鳳注意到這個地圖，找上吳展瑋，並且在零時政府 g0v 的平台表示…」「2 月 6 日早上 10 點上線」「版本甚至超過 140 種」  | Feb 3 / Feb 6 at 10 a.m. / more than 140 versions                                                                        | ✅                     |
| th [^16] StoryStudio 九份茶坊 | 「1991 年聖誕節九份茶坊開幕了」「1991年九份的第一間茶藝館」「1992 年到 1993 年間其他茶坊陸續開店」                               | วันคริสต์มาส ค.ศ. 1991 … ร้านศิลปะการชงชาแห่งแรก … 1992 ถึง 1993                                                         | ✅                     |

---

## #2967 th 五篇＋九份：MERGE-READY（衝突要先解）

- **th 的狀態**：`src/config/languages.ts` L149 有 `code: 'th'`、`enabled: true`（2026-12-28 開放 beta）。knowledge/th/ 在 main 上已經有 10 篇（#2919、#2962 等合進來的）。這次照 12-30 review-E 的慣例審：subcategory 照 zh 原文保留中文（這次 6 篇都照做了），`_translations.json` 手動加的行如果和 frontmatter 一致就接受（這次加了 5 行，對過，都一致）。
- **九份**：和 657e57cfb4 的 diff 逐處對照，description、L38「山城街屋→บ้านเรือนบนเขา」、L58 酒家場景、L90 光華 1934、L106《多桑》改成「只好往平溪、侯硐取景」、L120 茶坊 1991 段，以及新增的 [^16]，全部都有。12-30 review-E 的 Q2 原本建議由投稿者跟進（B），這支 PR 就是他的跟進，可以結案。
- **衝突原因**：PR 的底是 39e64349c3。之後 main 的 `_translations.json` 在 L14868 多了 `th/Food/sweet-potato-balls.md`（#2962 那一批），PR 剛好在同一段的上下文插入 sun-cake 和 taiwan-tea-eggs。knowledge/th/ 的 md 檔本身沒有衝突：base 之後 main 上 th 只有 ae70739905 改過 sweet-potato-balls，和這支不同檔。repo 的 `.gitattributes` 對這個檔設了 `merge=union`，但 GitHub 的合併按鈕不吃這個設定，所以 `gh pr merge --match-head-commit` 會失敗。處置見 Q1。
- 肉圓譯成 บ๊ะหวัน，還有九份幾個地名和人名的拼法，投稿者已經在內文請泰語母語者確認。這是 th 共同的缺口，不擋合併。
- 太陽餅的「ต้นสาธารณรัฐจีน」（民初），以及垃圾車 L51 的「中美發展基金」，譯者都另外說明了這裡的「จีน」是指中華民國，符合 TRANSLATION-th 對照表。

## #2969 ko 冬至：MERGE-READY

- 3230a36c5e 的四處修正（《金門日報》2021、「也能」上桌、偶數和楊登嵙分開寫、馬祖內餡加頓號、公婆嬤加註），在 ko 的 L92、L111、L113、L115、L144、L151、[^11]、[^14] 都有。
- 投稿者自己提出的詞（餉耗 샹하오、雞母狗 지무거우、粄圓 반위안、信魚）都照 TRANSLATION-ko §6 的原則：先用華語音，首次出現附漢字，再加解釋。台語詞要不要改成台語音，留給 ko 校對者決定，不擋合併。
- **選做**：zh L44 和 L94 的待補圖註解寫了站內路徑（`/article-images/culture/dongzhi-tangyuan-2022.webp`、`dongzhi-rice-ball-2021.webp`），ko L50、L100 換成了「(경로 추후 추가)」。圖檔目前 repo 還沒有，所以讀者看不到差別，但以後補圖的人要靠這個路徑。建議 ko 改回和 zh 相同的路徑。de 版也是同樣的寫法，可以一起改。
- ko 沒有 `_translations.json` 衝突（新增的那一行在 L10823 附近，不在 th 那一段）。

## #2970 en g0v 同步：MERGE-THEN-HEAL

- **CI 沒有跑**：4 個 workflow（PR Content Review、Frontmatter Gate、Submission Standard、Translation PR Check）在 head 9ce90f3629 上都是 `completed / action_required`。這是第一次投稿的 PR，要先核准 workflow 才會跑，所以 mergeStateStatus=BLOCKED。這支 PR 只動內容檔（safety exit 0），核准是安全的（見 Q2）。
- 內容：description、30 秒概覽、口罩地圖三個日期都和 zh L3、L57–61 一致；2016「minister without portfolio responsible for digital affairs」對應 zh L140「數位政委」；[^4] 換成經理人（我抓原文對過，見上表）；[^9]–[^11] 的 URL 和 zh 相同；大松小松 callout 對應 1b8aee2ab6 的新框，**沒有**把被撤掉的小松鼠貼紙說法帶回來。
- **修補 H-en-1**：`knowledge/en/Technology/open-source-and-g0v.md` L10 `lastVerified: 2026-03-23` 改成 `lastVerified: 2026-12-30`。依據：verify-translation 的 passthrough hard（zh 在 1b8aee2ab6 已經改成 2026-12-30），以及 TRANSLATION-PIPELINE Stage 4 的 mirror 規則。改一行 frontmatter，屬於 §1b P1／P2 都可以做的機械修補。PR 本身只更新了 sourceCommitSha 等三個欄位，漏了這一個。
- main 上的 en 檔從 PR 的 merge-base 之後就沒有再改過（`git diff` 為空），沒有衝突。

## #2987 de 民防與社區協作：MERGE-THEN-HEAL

- **修補 H-de-1**：`knowledge/de/Society/civil-defense-and-community-cooperation.md` L176–180 的相關主題，5 條連結都還是 zh 路徑。這 5 篇的 de 版 origin/main 上都已經有（`git cat-file -e` 確認過），所以要改成：
  - L176 `/society/全社會防衛韌性` → `/de/society/whole-of-society-defense-resilience`
  - L177 `/society/黑熊學院` → `/de/society/kuma-academy-civil-defense-school`
  - L178 `/society/義消` → `/de/society/volunteer-firefighters-taiwan`
  - L179 `/society/防空避難` → `/de/society/air-raid-shelters-taiwan`
  - L180 `/society/台灣災難志工文化` → `/de/society/taiwan-disaster-volunteer-culture`
    依據：TRANSLATION-PIPELINE Stage 5，以及 Top 5 第 5 條。現在不會 404（link-target 認得 zh 目標），但德文讀者點下去會跳到中文頁。只換 URL，屬於 §1b 機械修補。
- 投稿者問到的用語：防災士 Katastrophenschutz-Fachkraft、民防 Zivilverteidigung 和黑熊學院 de 版用的「Bürgerwehr」不一致。這需要 de 校對者決定要不要統一，放進共同建議，不擋合併。
- **注意 §H 合併順序**（見下方）：H-de-1 要等 #2987 和 #2991 **都合併之後**才能推。

## #2991 ru 楊牧：MERGE-THEN-HEAL

楊牧本人的譯名沒有問題：Ян Му（155 次）、本名 Ван Цзинсянь、筆名 Е Шань、瘂弦 Я Сянь（和 main 上的 `ru/People/ya-hsien-poet.md` 一致）、鄭愁予、楊弦 Ян Сянь、吳鳳 У Фэн、花蓮 Хуалянь、洪範 «Хунфань» 都對。台大寫成 Университет Тайваня，站上 ru 用這個寫法的有 158 處，維持一致。

**修補 H-ru-1～6（人名和譯名，Palladius 系統）**：

| #   | zh                      | 現在的 ru                                | 改成                                                                                                              | 行                                                                                                 |
| --- | ----------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | 葉步榮                  | Е Бураон／-а／-у／-ом                    | Е Бужун／Е Бужуна／Е Бужуну／Е Бужуном（榮 = жун）                                                                | L60、64、98、100、155、170、181、215、217、219、263、265、269、271、273、357（共 16 行，約 20 處） |
| 2   | 利文祺                  | Лэй Вэньци                               | Ли Вэньци（同篇 [^2] 已經寫對）                                                                                   | L120、L295                                                                                         |
| 3   | 楊澤                    | Ян Цзе                                   | Ян Цзэ                                                                                                            | L199、247、259、277、281、285（同一個腳註標題重複 6 次）                                           |
| 4   | 羅智成                  | Ло Чжихуна                               | Ло Чжичэна（屬格）                                                                                                | 同上 6 行                                                                                          |
| 5   | 葛蘭言（Marcel Granet） | Гэ Лань-ю                                | Марсель Гране（葛蘭言）                                                                                           | L76                                                                                                |
| 6   | 財團「金牛」候選人      | группа «Цзиньню» была обвинена в подкупе | 例如：«кандидатов от финансовых групп — так называемых «золотых тельцов» (金牛) — обвиняли в подкупе избирателей» | L120                                                                                               |

依據：zh 原文，以及楊牧書房 id=16 原文（抓過：「【註1】利文祺」「被視為財團『金牛』的候選人」）。1–5 是逐字替換，6 改一個子句，都屬於 §1b 的「改正錯譯」，不是改寫投稿者的散文。

**修補 H-ru-7（10 條站內連結）**：PR 內文寫「所有站內連結都改成純文字，因為 ru 頁面不存在」，但 zh 的 17 條連結裡，有 10 個目標在 origin/main 上**已經有 ru 版**（逐一 `git cat-file -e` 確認）：

`/history/林宅血案`→`/ru/history/lin-family-massacre`、`/history/陳文成事件`→`/ru/history/chen-wen-chen-incident`、`/history/美麗島事件`→`/ru/history/kaohsiung-incident-formosa-incident`、`/history/吳鳳傳說`→`/ru/history/wu-feng-legend`、`/people/瘂弦`→`/ru/people/ya-hsien-poet`、`/people/鄭愁予`→`/ru/people/cheng-chou-yu-poet`、`/people/吳明益`→`/ru/people/wu-ming-yi`、`/music/台灣民歌運動`→`/ru/music/taiwan-campus-folk-song-movement`、`/art/台灣現代詩`→`/ru/art/taiwanese-modern-poetry`、`/geography/花蓮縣`→`/ru/geography/hualien-county`。

在 ru 正文找到對應的純文字，把連結加回去即可（zh 的位置可以 `grep -n '](/' knowledge/People/楊牧.md` 查，延伸閱讀段也有）。這不會造成 hard，但 ru 讀者會少掉 10 個站內出口。

- 夾帶的 de 檔見 §H。

## #2992 id 世客博 2023：MERGE-READY

- 7 張圖、42 條腳註、46 個 URL 都和 zh 一致，cjk-leak-check 0 筆。subcategory「民俗信仰」和 author「林思翰」照 zh 原樣保留（fm 比對 0 差異）。
- 投稿者說 ratio 腳本在 Windows 上跑不動，main 工具量出來是 3.18 OK。
- 選做：補 sourceBodyHash（同共同檢查）。

---

## §H 同組 PR 改到同一檔：#2987 ↔ #2991

- #2991 除了 ru 楊牧，還新增了 `knowledge/de/Society/civil-defense-and-community-cooperation.md`。我 `cmp` 過，和 #2987 的版本**逐位元組相同**，看起來是投稿者從 #2987 的分支切出 #2991 時一起帶過來的。
- 兩支都在 main 上新增同一個 blob，先合哪一支，後合的那支都會乾淨合併（兩邊內容相同，三方合併不會衝突）。
- **風險**：如果先合一支，接著在 main 上推 H-de-1（改 de 的 5 條連結），再合另一支，就會變成 add/add，兩邊內容不同，**會衝突**。
- **建議順序**：#2987 → #2991 → 再一次推 H-de-1 和 H-ru-1～7。也可以請 aminzai 把 de 檔從 #2991 拿掉，但沒有這個必要。
- 其他 PR 之間沒有共用的檔案。#2967 和 #2969 都動到 `_translations.json`，但位置不同（th 段 L14866 附近，ko 段 L10823 附近），#2969 先合不會讓 #2967 的衝突變大。

## 建議合併順序

1. #2969、#2992（CLEAN，不用修）
2. #2987 → #2991（照 §H）
3. #2970：先核准 workflow，等 CI 綠了再合（Q2）
4. #2967：先解 `_translations.json`（Q1）
5. 同一個 push 推 H-en-1、H-de-1、H-ru-1～7（皆為合併後修，P2）

---

## 要派工的人決定的題目

### Q1：#2967 卡在 `_translations.json` 衝突，怎麼合？

事實：衝突只在 `_translations.json` 一個檔，原因是 main 多了 sweet-potato-balls 那一行。md 檔都沒有衝突。safety-check 因為這個檔判 exit 1，所以分身沒有取 blob。

- A. 維護者用 GitHub contents API，直接在投稿者的分支上更新 `_translations.json`：內容是 origin/main 版本加上這 5 行（ba-wan-meatball、sun-cake、taiwan-tea-eggs、taiwan-garbage-truck-music、wang-a-piau-pog-cards）。`maintainerCanModify=true`，不需要本機 checkout。CI 重跑轉綠後，再用 `--match-head-commit <新 sha>` 合併。
- B. 請 mendysmile 把 main 合進分支、兩邊的行都保留。他前兩批都回得很快。
- C. 照 TRANSLATION-PIPELINE 步驟 3a，在本機用 union driver `merge --no-ff` 後推到 main（PR 會自動顯示 merged）。
- **建議 A**：這是機械操作，結果可以驗證（JSON 合法、行數 = main + 5）。B 要多等一輪。C 會把 exit 1 的 PR 拉進本機合併，和 safety-check 的精神衝突。另外，sync-translations-json.py 可以從 frontmatter 重建這個檔，所以就算這 5 行放錯位置，也不會有實質影響。

### Q2：#2970 的 workflow 是 action_required，要不要核准？

- A. 核准 4 個 run（`gh run list --commit 9ce90f3629` 找 run id，再 `gh api -X POST repos/frank890417/taiwan-md/actions/runs/<id>/approve`），等 CI 綠了再合，合併後補 H-en-1。
- B. 不跑 CI，直接合（分身這邊兩把尺都 hard=0）。
- **建議 A**：只動 1 個內容檔，safety exit 0，跑 PR workflow 沒有風險。B 會讓 frontmatter-gate 和 check-translation 在合併前沒有留下紀錄。

### Q3：zh〈尪仔標〉L48 的 H3「大中華連結」和 L52 的「中國內地」，要不要改？（不擋 #2967）

事實：zh L48 的 H3 是「尪仔標的文化意義與大中華連結」，L52 寫「在大中華地區（包括中國內地、香港、澳門、新加坡等地）都有流傳」，後面還有「中國內地小學生間衍生出…煙卡」。「中國內地」是 PRC 和港澳的用語，「大中華地區」把新加坡也框進去了。th 照原文譯，lexicon 工具因此回報 1 筆 medium。

- A. zh 改成「在中國、香港、澳門、新加坡等華人社會都有流傳」，H3 改成「…與其他華人社會的連結」，後面的「中國內地」改成「中國」。改完之後，所有譯文會變成 stale，babel 會接手處理。
- B. 維持原樣。
- C. 交給下一輪 review-stock 或 EDITORIAL 審，一起看全篇。
- **建議 A**，但這屬於用詞立場的判斷（dispatch 規則 8），所以交給派工的人決定。TRANSLATION-th、ko、de 等指南都把「大陸」「內地」列為要迴避的用語，問題的源頭在 zh。

## 順手發現的既有問題（不在這些 PR 的修改範圍）

- `docs/editorial/per-language/TRANSLATION-ko.md` §6 的 19 列，第一欄的詞都沒有用反引號或粗體標記，所以 `sovereignty-lexicon-check.py` 對 ko 解析不到任何詞，ko 的主權用語檢查等於是關掉的。修法是照 TRANSLATION-de、vi 的寫法，把第一欄的詞包成 `` `詞` ``。
- de 冬至（`knowledge/de/Culture/dongzhi-winter-solstice.md`）的待補圖註解，也把 zh 的站內路徑換成了佔位文字，和 ko 是同一個問題。
- 太陽餅、垃圾車、楊牧三篇的 zh 都有 imageCredit，卻沒有「圖片來源」段，所以 image-health 會對每一份譯文報 warn。在 zh 補一次就能消掉所有譯文的 warn。

## 共同建議（給所有投稿者，不必逐 PR 重複）

- 把站內連結改成純文字之前，先用 translatedFrom 查目標語言有沒有對應檔（例如 `grep -rl "translatedFrom: 'People/瘂弦.md'" knowledge/ru/`）。有的話，就照 `/{lang}/{category}/{slug}` 換成連結。
- 譯文更新 provenance 時，`lastVerified` 也要照 zh 一起改（它是 passthrough 欄位）。

## LESSONS 候選

1. **「目標語言頁不存在」是投稿者端最容易出現的假陰性**。#2991 有 10 條、#2987 有 5 條，兩支 PR 都把「沒查到」當成「不存在」：前者改成純文字，後者保留 zh 路徑。兩種做法的 link-target 都是綠燈，因為 zh 路徑本身有效。建議在 verify-translation 加一項：「zh 的連結目標，在目標語言已有譯本，但譯文沒有連過去」，列成 warn。這次我是用 translatedFrom 索引寫了 20 行腳本才抓到的。
2. **尺壞了會自己說出來，但沒有人去聽**。sovereignty-lexicon-check 對 ko 印出「§6 解析不到任何詞（尺壞了，不是沒問題）」，可是 ko 是投稿量最大的語言之一。這類「尺自報失效」的訊息，應該升級成派工模板的檢查項（「lexicon 工具有沒有對任何語言報 0 詞」），或讓工具在這種情況回 exit 非 0。
3. **同一位投稿者的 PR 夾帶前一支的檔案**（#2991 帶了 #2987 的 de 檔）。現在內容相同，所以無害，但會讓「合併後修」的時序變成 add/add 衝突。審核時要多做一步：比對同組 PR 的檔案交集，有交集就 `cmp`。
