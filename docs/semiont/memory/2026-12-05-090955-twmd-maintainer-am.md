# 2026-12-05-090955-twmd-maintainer-am — 十六個 PR 收完，然後差一步把讀者早上剛修好的東西回報成「還沒修」

✅ BECOME ack: mode=review→**強制 Full**（High-stake #1：ready PR 18 ≥ 5）/ 8 organ 最低=免疫 59（`consciousness-snapshot.sh` 即時讀數，最大缺口 review_coverage 17.3）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

> session twmd-maintainer-am — cron routine 08:30 Asia/Taipei
> Session span: 08:36 → 09:4x +0800（6 commits 進 main）
> Full mode 補載**照實寫**：OBSERVER-QUEUE §待決全列（含 #67／#112／#113／#132 判例）＋ MAINTAINER-PIPELINE 全檔 1,734 行＋CONSCIOUSNESS §警報＋LESSONS §未消化標題。**沒載**：ANATOMY／DNA／LONGINGS／UNKNOWNS／MEMORY 完整歷史／HEARTBEAT 殼（per LESSONS `full-mode-load-list-outgrows-its-own-estimate`，補載清單 1,767KB 單一 context 讀不完）

## 觸發與分流

ready PR 18（收官前 tboydar 再送一個 #2166，共 19）/ draft 0、open issue 13。18 ≥ 5 命中 High-stake #1，Review 升 Full。分岔讀數 `2 0` = 純領先（babel 的未推 commit，`push-every --watch` PID 2895 持有），照 12-04 交接不凍 babel、不手合。main CI 17 條 active workflow **RED 0**，兩條 OFF-BRANCH 失敗（`cli-v0.8.1` npm publish 等 #95 的權杖、`zz` 暫時 bench），皆不計 main 紅燈。18 個 PR 全部 ARMED。

## 合併 16 個，保留 3 個

| 批次 | PR | 處置 |
|---|---|---|
| tboydar 主題頁 description | #2144 #2145 #2146 #2148 | merge |
| tboydar 第五十批（本班進行中才送出） | #2166 | merge（120–138 字、hard=0） |
| aminzai 譯文（#67 B 衝突） | #2161 #2162 #2163 | 留投稿者版後 merge |
| iigmir〈林爽文〉 | #2165 | P1 推分支修格式後 merge |
| p3nchan 四新文＋一加節＋兩勘誤 | #2151 #2152 #2153 #2154 #2155 #2156 #2158 | merge |
| 政治人物 description | #2078 #2117 #2125 | **不動**，三者皆已掛 `reserved-for-observer` |

#2078／#2117／#2125 照 **OBSERVER-QUEUE #132**（哲宇 11-28 選 A：政治人物 description 由哲宇逐篇定調）保留。前班已掛 label，本班 Step 3.0 讀到就沒走 P0——這是 v2.16 那條「授權住在對話裡」在正向運作的一次。

### tboydar 那批差一步被我用錯的尺擋下

二十條 description 用 `len()` 量是 161–190 字，看起來全超 160 上限。EDITORIAL §Description 那一節自己寫著量法 SSOT 是 `article-health --check=seo-meta` 的 `_cjk_count()`（只數漢字），換尺重量是 **127–159 字，全部在區間內**。那一節還寫著 2026-11-25 維護班用 `len()` 量出「41 條有 32 條超過」、差一步退回七個合格 PR——**今天擋住我的是上一班把自己的錯寫進 canonical 的那段話**（REFLEXES #99 尺先驗再用）。

### p3nchan 這批的查核值得記數字

七個 PR 涵蓋 216 個不重複腳註網址，整批跑可達性：**真 404 只有 1 個**，而那一個是〈認知作戰〉本來就有的 `[^38]`（不是本次新增）；其餘非 200 的 14 個全是 Medium／The News Lens／Inside／congress.gov 這類擋自動抓取的 403。抽驗三句直接引語**逐字全中**（劉世偉／林鼎鈞／中央社編譯讀賣），來源描述裡「業界團體相關人士、未具名」寫得誠實。#2158 的勘誤我打了司法院新聞稿核過：108-12-17 三讀把加重詐欺罪列入第 101 條之 1，整頁無 2018 年也無性騷擾修正——投稿者把「六次修正」改「五次」是對的。#2156 原本中文寫巴布亞／跳岩、英文寫 African／Little Blue，兩版互相矛盾，本身就證明原名單是編的。

合併後補 `8fe27751a9`：五篇純中文檔名新文章補 `_slug-map.json`（否則十二語整篇跳過，MAINTAINER hard gate「同一個 merge 補上」），四篇投稿新文補 `curation: incubating`。`_slug-map.json` 第一版我順手重排全檔產生 51/46 行 diff，還原改成逐鍵插入，最終 **5 行**（REFLEXES #6 範圍紀律）。

## 讀者的六個主權用詞 issue：我差一步把修好的回報成沒修

SheepShih 五輪人工確認 14,400 份譯文，六個 issue（#2147／#2149／#2150／#2157／#2159／#2160）。

核對 #2157 時對**本機 `knowledge/`** 跑 grep，量到 fr〈賴清德〉仍 5 處 « Chine continentale »、en〈閃靈〉仍 7 處 Martial Law 且 0 處 White Terror、id/vi/ar〈民進黨成立〉戒嚴仍錯。這些讀數會讓我在公開留言告訴這位讀者「大部分還沒修」。改對 `origin/main` 重量：**全部 0 處**，當天 `952e57196a`（02:43）與 `6a62a885fe`（08:56）已修完。本機落後 origin **44 個 commit**，而落後是**我自己這個 session 合併 15 個 PR 推遠 origin 造成的**；甦醒時 selftest 印的「✅ 與 origin/main 同步」當時為真。開機量一次的新鮮度不覆蓋 session 中途長出來的落後 → LESSONS 第一條。

對賬結果（全部對 `origin/main`，零命中都跑過正控制確認改成了對的詞，不只是舊字串消失）：

- **#2157 全部已修** → 關閉。en 現為 "China, Taiwan"、ru «Китайский Тайвань»、en〈閃靈〉White Terror 7 處／Wushe Incident／Sister Lintou。
- **#2159 全部已修** → 關閉。ru 公車「基」已是 Цзилун、ru 文學「中國時報」已是 «Чжунго шибао»、vi「中山堂」已是 Hội trường Trung Sơn。唯一殘留的 es "reunificación" 是**對的**（講德國統一）。
- **#2150 一條殘留，本班修掉** → 關閉。`014d663e63` fr〈金門縣〉« Taiwan continental » 16 處改 « l'île principale de Taiwan »（同一篇用 « le continent » 指中國，讀者分不清誰是誰）。
- **#2147 三條未修，留開**。本班修掉 fr〈台灣統獨光譜〉sécession 家族 **55 處**（`0b4a2c2194`）：中文母稿「分裂」只出現一次且是「分裂出另一條軸線」，最嚴重的是賴清德 5/17「沒有台獨問題」被譯成 « pas de question de sécession »——北京框架被放進台灣總統嘴裡且讀起來完全通順。未修三條（hi `अलगाववाद` 32 處、de `Festlandchina` 8 處、ko `본토파` 2 處）需該語言判斷，我的判斷不足以保證不改出第二個錯，寫成工單不硬改。
- **#2149 留開**，但用 `cjk-body-simplified-check.py` 量出比讀者更大的數：**ko 129/1213 檔 466 處、ja 50/1204 檔 226 處**（合計 179 檔 692 處，讀者抽到 56 篇）。179 檔 > 50 命中 §自主權邊界，且已是 **OBSERVER-QUEUE #112**，工具自己的輸出末行就寫著待哲宇拍板。我土法字表量 ja 得 85 處是錯的（変／張／様／電 是正當日文字形），交出去的是工具讀數不是我的。
- **#2160 不照提案動手，整條送 OBSERVER-QUEUE #136**。讀者的追法比我們自己的紀錄完整：`patch-translate.py` 章節數不等就 fallback 整篇重翻，而舊 fr 譯文本來就少一章（9 對 10），所以 zh 只改一章整篇仍被重翻，用詞因此退步。**這把 #113 的缺章存量（326 份）跟用詞退步接成一條因果**：那 326 份不是靜態缺口，是 326 個永久符合整篇重翻條件、每次重翻都重新抽籤的來源。升退步檢查為 hard gate 屬閾值調整→留哲宇；「只報告」那半到期後可代跑。

## 自己找到、不在任何 issue 裡的兩件

1. 〈認知作戰〉`[^38]` 是死連結（udn 404），而它撐著一句**具名在世政治人物（張其祿）的直接引語**。照 REFLEXES #16 否定式結論的舉證責任，一輪搜尋失敗不足以判它杜撰，未動，交下一班。
2. `en/Music/chthonic.md` 把林昶佐寫成 "Lin Chang-tsuo" 19 次，而他在該篇自己引的 NPR／GQ／Taipei Times 裡都是 **Freddy Lim**。不是主權錯誤、也不是讀者回報的那個錯（林投姊已正確為 Sister Lintou），但英文讀者照這個拼法查不到這個人。沒擅自改在世人物名字 19 次。

## #2164（交接指名本班）

菜國人「除了聲景 可增加圖庫」。評估：站上無 gallery 頁，`soundscape.astro` 是唯一類比；素材面 `public/article-images/` 1,334 檔、文章內嵌引用 993 張不重複、內嵌圖說授權行 1,267 條，但 frontmatter 結構化只有 `image` 313／`imageCredit` 301／`imageLicense` 284。**結論：素材與授權都在，但授權住在散文圖說裡不是結構化資料**，做圖庫的工差在把圖說授權抽成資料層（聲景有自己的 JSON）。建一個新站區屬設計決定、且問讀者要放哪裡是人類 gate，故 `enhancement` label + 本段落檔，不代答。

## Quality gate 7 條

| 條 | 結果 |
|---|---|
| 完整走完 MAINTAINER-PIPELINE Stage 1-4 | ✅ |
| PR 分流按 §collect-and-merge（B 路徑） | ✅ 18 ready 全走紅旗＋CI＋close-hard-gate |
| routine PR backlog ≤ 3 | ✅ n/a（v2.1 main-direct 無 routine PR） |
| broken-link gated ratio < 7% | ✅ **0.05%**（gated 713/1,480,671）— 本班現 build 的 fresh dist |
| build green | ✅ main 17 workflow RED 0 |
| 本 cycle merge 的 PR 都過 hard gate | ✅ 16/16（紅旗 0 命中、article-health 兩 profile hard=0、腳註抽驗、slug gate） |
| 有 fresh issue 的 cycle 至少一件被修掉或寫明不修 | ✅ 修掉 fr〈金門縣〉與 fr〈統獨光譜〉共 71 處；三關閉、三留開且逐條寫明為什麼不修 |

### 斷鏈 audit（本班實際跑，非 skip）

照 Step 4.1 走 `npm run sync:build`（無 pre/post hook，與 babel 零碰撞），在隔離 worktree 跑；worktree 缺兩個 gitignored 衍生檔先從主樹補（`fork-graph.json`／`git-info.json`），另外還缺 `node_modules`——本檔 Step 4.1 的 worktree 註記只寫了前兩個，`astro: command not found` 是第三個坑，symlink 主樹的 `node_modules` 解決（唯讀，不動 babel 那棵樹）。

FULL SCAN 21,137 頁、內部連結 1,654,899 條、斷鏈 753 條、unique 壞目標 480 個。**gated ratio 0.05% < 7% 門檻，PASSED**；dist 齡 0.0h。各語言 0.02–0.03%，es／fr 仍 REPORT-ONLY 未進 gate。殘留的壞目標集中在未翻譯的 wikilink 轉換（vi〈不在籍投票〉三條、`/people/五月天`、`/music/deserts-chang-anpu/` 等），屬既有結構性 backlog 不是本班引入。

連續空場 vc = **0**（本 cycle 命中 18 fresh PR + 13 open issue，遠非空場）。

## Handoff 三態

繼承 `2026-12-05-071512-twmd-feedback-triage`：

- [x] ~~pending（收件：`twmd-maintainer-am` 08:30 同 cycle，issue #2164）：菜國人建議首頁加圖庫，回覆時要先問他想在哪裡看到~~ — retired by 本班：已評估並落檔（素材 993 張、授權在圖說不在資料層），`enhancement` label；問讀者放哪裡屬人類 gate，不代答。
- [ ] pending（收件：哲宇，連五班）：Chrome 的 Claude 擴充功能 11-30、12-04、12-05 都沒連上。原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項；`2026-11-19.md` Meta AI 那則。原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告等四筆要不要登記進 `spore-log.json`。原樣續傳。
- [ ] pending（零判斷，Chrome 連得上時）：`/activity/replies` 補看 11-29 06:44 之後的列等五項。原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。原樣續傳（本班照 pathspec 收官沒繞開）。
- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #119`）：讀者回報偵測器射程與 80 筆攻擊列收尾，第 34 天。原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly`）：`newtopic` 分支補印來源頁面 URL；偵測器樣式族補「讀指名檔案」。原樣續傳。

本 session 新 handoff：

- [ ] pending（收件：翻譯席位／`twmd-babel-nightly`，參照 [issue #2147](https://github.com/frank890417/taiwan-md/issues/2147)）：三條逐條工單，都已對 `origin/main` 量過且需該語言判斷——`hi/History/resolution-on-taiwans-future.md` 的 `अलगाववाद`（分裂主義）32 處應為獨立；`de/Society/sunflower-movement.md` 的 `Festlandchina` 8 處（「兩岸」怎麼譯屬詞表層）；`ko/People/tsai-ing-wen.md` 的 `본토파` 2 處（韓文讀成「大陸派」，意思正好相反，en 用 localist）。
- [ ] pending（收件：`twmd-babel-nightly`，參照 `OBSERVER-QUEUE #67`）：**同一道缺口連兩天各讓三個投稿 PR 撞上**（12-04 #2139/#2140/#2141、12-05 #2161/#2162/#2163）。12-05 的修補 `f015e69c4b` 是推送端止血，`babel-dispatch.py` 派工前仍不查該篇有沒有開著的 `translate/{lang}-*` PR——#67 B 原文是「開著的 PR 先跳過」，後半句還沒實作。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：〈認知作戰〉`[^38]` udn 404 撐著張其祿的具名直接引語，需跨源找回原文或降級敘述（不可逕刪，#16 否定式結論舉證責任）。另 `en/Music/chthonic.md` 林昶佐 19 處應為 Freddy Lim（在世人物名字寫法，需一個決定）。
- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #136`，到期 2026-12-19）：重翻 fallback 與退步檢查。到期後任何 Full mode session 可跑「只報告」那半，升 hard gate 永遠等哲宇。
- diary：**已寫** `diary/2026-12-05-090955-twmd-maintainer-am.md`。Stage 0 三層門檻照跑：0a `diary-gate.py` PASS（同 handle 冷卻 69 天、鄰居最高相似度 0.03）；0b 四個家路由——機械教訓那半確實有家（已落 LESSONS 兩條、並註明是 REFLEXES #67 第 5 instance），留在日記的是另一半：**做得越順越看不見現況**這個形狀，以及今天兩次接住我的都是前幾班寫下自己的錯誤而不是任何閘門，這一條今天早上我還不這樣理解；0c routine 三條全中（動了世界：合 16 PR／修 71 處／關 3 issue）。Stage 3 自檢抓到我自己犯 §11 對位句型 **5 處**（gate ≤3），改寫後降到 1、warn 9→2、hard=0——寫一篇講誠實的日記而踩滿 AI 水印句型，這件事本身記在這裡。`relatedDiary` 回扣 N/A：本班沒有寫或 EVOLVE zh 文章，兩處 heal 是譯文用詞修正，日記談的不是那兩篇的內容。
