# Review-C：aiwlulu 的 i18n 譯文修正第二批（7 支）

> 唯讀審核分身，2026-12-31。量測基準 origin/main `83925c8a2e`（審核當下 fetch；本機 main ahead 6，但 24 個受審檔在 HEAD 與 origin/main 完全相同）。PR 內容只用 `git fetch pull/N/head:refs/review/prN` 取 blob，沒有 checkout，也沒有執行 PR 內任何程式。
> 七支 `pr-safety-check.py` 都 exit 0（只動內容檔）。PR 內文沒有指令注入，也沒有「已授權」之類的話術。
> 七支 PR 動到的 24 個檔互不重疊，合併順序不限，沒有衝突風險。
> 七支都沒有改 zh 母稿，所以不會讓任何譯文變成 stale（規則 G 不適用）。sourceCommitSha 只有 #2984 有 bump，其餘六支的受審譯文在 main 上本來就對到 zh 最新 commit，不需要 bump。
> 量測方式：把 PR 版檔案寫進 main 樹量兩把尺，量完逐檔 `git checkout --` 還原。還原後 `git status` 只剩 babel dispatcher 自己的檔，受審檔全部乾淨。

## 總表

| PR                           | 結論                 | headRefOid                               | 一句理由                                                                                                                                                                                                                                                                                                                                                                                                                                               | CI       | ci-deploy                | pre-commit               | 維護者可推修補         |
| ---------------------------- | -------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | ------------------------ | ------------------------ | ---------------------- |
| #2982 統獨光譜 en/fr         | MERGE-READY          | c73f43a3747c6c2b7b8cdd5f6e2fdeb98ec87c55 | 只改 6 個 href，標籤一字未動。6 個目標都存在，translatedFrom 分別是 台灣民主轉型／台海危機與兩岸關係發展／台灣選舉與政黨政治／看不見的國家，和 zh 母稿延伸閱讀 L216-224 一一對應。主權用詞沒有變動，也就沒有退步。                                                                                                                                                                                                                                     | 4/4 pass | 2 檔 hard=0 warn=0       | 2 檔 hard=0（各 warn 2） | 無                     |
| #2984 垃圾車音樂 en/es/fr/ja | MERGE-THEN-HEAL      | bee5a6b90bda53fd4996207176d8d2ae7598eab2 | 年代改對了，provenance bump 也驗算正確。但這段不是照 zh 7b3a1fbbb0 翻的，而是改寫：拿掉了「行為心理學／人類史上最大規模制約實驗／2300 萬人」這層框架和 [^16]，範圍也從「台灣」縮成「台北」。bump 之後譯文會被判成 fresh，babel 就不會再把它拉回母稿（見 Q1）。                                                                                                                                                                                         | 4/4 pass | 4 檔 hard=0（各 warn 1） | 4 檔 hard=0（warn 1-2）  | 見 Q1                  |
| #2985 魔法阿媽 en ×5         | MERGE-READY          | 20d02ff586cb0d1643b8fb6ee0cc91551539f8bf | 王小棣、黃黎明都是女性，官網英文簡介分別寫 "She made a name"、"She left…"，所以 he→she 改對了。國影中心改成 Taiwan Film and Audiovisual Institute，[^4]/[^9] 改成 Global Views Monthly，這兩項和 zh 最新版 25d734f1d8 的 L81/L220/L283/L293/L315/L317 一致；刪掉的那段 "[Note: Source text says…]" 是誤植的殘留。4 處站內連結 /en/art/grandma-and-her-ghosts/ 都存在。「一年期限」對應 zh 台灣動畫代工 L73。                                           | 4/4 pass | 5 檔 hard=0（warn 0-1）  | 5 檔 hard=0（warn 1-2）  | 無                     |
| #2986 吳大猷 en              | MERGE-READY          | 61c35db79e6a1ca02c73f9c059440323416de6ff | 兩處 `/en/taiwan-semiconductor-industry/` 補上 technology 分類。目標存在，translatedFrom 是 Technology/半導體產業.md，對應 zh L44/L61。                                                                                                                                                                                                                                                                                                                | 4/4 pass | 1 檔 hard=0 warn=0       | 1 檔 hard=0（warn 2）    | 無                     |
| #2988 那卡西 ×6 語           | MERGE-READY          | 4e38639138264be021fcd539fda5a8e545425136 | 15 條新連結都對到同語言的真實檔，translatedFrom 和 zh 延伸閱讀五條一致。ko 版漏出來的裸網址全部還原成人名或篇名，PR 版已經沒有任何 `/ko/` 殘留，6 語也都不再有跳回 zh 路徑的連結。es/id 的江蕙導讀和母稿有小落差（見下方小注）。                                                                                                                                                                                                                       | 4/4 pass | 6 檔 hard=0 warn=0       | 6 檔 hard=0（warn 0-1）  | 無（小注可留給 babel） |
| #2989 八二三 es ×2           | MERGE-READY          | 30d310028e461f3823198173a44865d3285cc3ec | 「los 823」「los ocho y veintitrés」統一改成「la batalla de artillería del 23 de agosto」，館名改成「Museo de la Batalla de Artillería del 23 de Agosto」，和官方英文館名 August 23 Artillery Battle Museum 一致。「La abreviatura «823» alude a la fecha de inicio…」忠實對應 zh 823砲戰 L33。跨篇連結 /es/history/823-artillery-bombardment 存在，站內圖片 public/article-images/history/august-23-artillery-battle-museum-2016.webp 也存在。        | 4/4 pass | 2 檔 hard=0（warn 1／0） | 2 檔 hard=0（warn 3／2） | 無                     |
| #2990 連戰 de/es/id/ru       | MERGE-READY（附 Q2） | 3e3b01ac9f357c5c86823eab205f11b24b6ff0e7 | 時序改對了：舊譯寫成「就任副總統後才接任閣揆」，新譯改成「續任」，和 zh L78 一致。de 補上 Vincent Siew，行政院史料 director=26 頁的寫法是 "Vincent C. SIEW"。id 把解釋機關改成 Yuan Yudisial，ru 修了錯字 авгуте→августе。主權用詞沒有退步，反而有進步：舊譯的 "Verfassungsgericht／Tribunal Constitucional／Конституционный суд" 改成各語的「司法院」直譯，沒有加入任何 PRC 用語。釋字說明比 zh 母稿更貼近解釋文原文，但也因此和母稿不一致（見 Q2）。 | 4/4 pass | 4 檔 hard=0 warn=0       | 4 檔 hard=0（warn 1-2）  | 見 Q2                  |

CI：七支都只跑 check-translation／frontmatter-gate／review／submission-standard 四項，全部 SUCCESS。七支都是 mergeable=MERGEABLE、mergeStateStatus=CLEAN，assignee 都是 frank890417。
其他尺：`self-citation-check.py --pr N` 七支都是 0 條未審自引。`translation-ratio-check.sh --pr N` 七支全部 PASS（2/2、4/4、5/5、1/1、6/6、2/2、4/4）。slug-gap 不適用，因為七支都沒有新增 zh 檔。pre-commit 的 warn 都是 seo-meta 這類既有提示，沒有任何一把出現 hard。

## 驗證方法

- **目標存在＋語意**：腳本 `/tmp/rev-C/links.py` 把每支 PR 新增的站內連結（6+0+4+1+15+1+0）拿去和 origin/main 檔樹做 `<lang>/<cat>/<slug>` 比對，0 missing（#2989 的圖片路徑另外在 public/ 確認存在）。每個目標都讀出 translatedFrom，再對照 zh 母稿延伸閱讀。
- **provenance**：`/tmp/rev-C/prov.py` 列出每檔在 main 上的 sourceCommitSha，和 zh 母稿最新 commit 比對。#2984 的新 hash 另外用 `status.py` 的 `body_hash`／`body_hash_pure` 對 origin/main 上的 zh 重算：`sha256:d84afed14a853a26`／`sha256:27bb64133802ca71`，和 PR 寫入的值完全相同；舊值 `2cf0e839…`／`ed8c9078…` 也等於 9b1c78ba36 版的 zh。9b1c78ba36→7b3a1fbbb0 之間 zh 只動了這一段（3 行）。
- **腳註／一手來源抽查（5 條，實際抓原文）**：
  1. 司法院釋字第 419 號解釋文：「副總統與行政院院長二者職務性質亦非顯不相容，惟此項兼任如遇總統缺位或不能視事時，將影響憲法所規定繼任或代行職權之設計，與憲法設置副總統及行政院院長職位分由不同之人擔任之本旨未盡相符。」#2990 四語新譯和這段相符。
  2. Taiwan Insight／Nancy Guy："Twenty-one garbage trucks … were put into service in early 1968." #2984 的 1968 年初、21 輛相符。
  3. 遠見 gvm 76347：「首部國家電影及視聽文化中心經手的 4K 掃描數位修復動畫電影」。#2985 的 TFAI 與 Global Views 署名相符。
  4. mofaama.com/team：王小棣 "She made a name…"，黃黎明 "She left the secure in-house director job…"。#2985 的代名詞相符。
  5. 行政院史料 director=26："Vincent C. SIEW 1997.09.01 - 2000.05.20"。#2990 de 的人名與接任時點相符。
- **babel 是否已有同篇機器譯文**：24 個受審檔在 main 上都已存在，PR 是修既有譯文，不是新增。本機工作樹的 babel 未 commit 檔（defense-modernization 等）和這 24 檔沒有交集，所以沒有兩版並存的問題。

## 要派工的人決定的題目

### Q1：#2984 把母稿那句「最大規模制約實驗」改寫掉了，還同時 bump 成 fresh，要接受這個譯文偏離母稿嗎？

事實：

- zh 7b3a1fbbb0 heal 只改了一處，L53「近半個世紀」→「近六十年」，並補上 [^17]。整句仍然是「從行為心理學的角度來看，台灣的垃圾車音樂無疑創造了人類史上最大規模的行為制約實驗。2300 萬人，每週數次，歷時近六十年…[^16][^17]」。
- PR 在四語的 L65 把整句換成「台北首批音樂垃圾車 1968 年初投入服務[^17]。如今聽到《給愛麗絲》《少女的祈禱》就是倒垃圾的提示。」事實沒有錯，Nancy Guy 原文支持。但它刪掉了母稿的論點句和 [^16]，主語也從台灣改成台北，跟母稿已經不是同一句話。
- PR 同時把 sourceCommitSha／Hash bump 到 7b3a1fbbb0，status 會把這四份判成 fresh，babel 之後不會再對齊母稿。其餘 8 語（ar/de/hi/id/ko/pt/ru/vi）仍停在 9b1c78ba36，會照母稿重譯，翻出來是「近六十年＋最大規模實驗」版本。結果是 12 語之間這一段不一致。
- 這段在 H2「巴甫洛夫的台灣實驗」底下。改寫後，第一段只交代年份，「實驗」的論點要到下一段的《衛報》引語才出現。

選項：

- A. 先合併（年代錯誤先修掉），之後維護者把四語 L65 改成忠實譯出 zh L53：nearly sixty years、保留 behavioural-conditioning 論點與 2300 萬、[^16][^17]。provenance 維持 PR 的 bump，因為本來就該對齊 7b3a1fbbb0。
- B. 接受 PR 的寫法比母稿節制，反過來修 zh 母稿：把 L53 的「無疑…人類史上最大規模」這種誇飾收掉，改成接近 PR 的句子。zh 一改，12 語全部要 bump 或重譯，這屬於編輯判斷，要走 rewrite 小修。
- C. HOLD，請作者改回忠實翻譯母稿。

**建議 A**。年代錯誤已經在線上，先修掉比較重要；譯文要跟母稿一致是基本原則。至於「人類史上最大規模」算不算誇飾，可以另外丟進 ARTICLE-INBOX，讓 zh 母稿自己決定要不要收，不該由譯文單方面偷改。A 的具體修補是 knowledge/{en,es,fr,ja}/Lifestyle/taiwan-garbage-truck-music.md L65 各一句。en 參考寫法："From a behavioural-psychology perspective, Taiwan's garbage truck music has arguably created one of the largest conditioning experiments in human history: 23 million people, several times a week, for nearly sixty years, have learned to want to take out the trash when they hear "Für Elise" or "A Maiden's Prayer"[^16][^17]."

### Q2：#2990 的釋字 419 譯文比 zh 母稿精確，要不要反過來修 zh？

事實：zh 連戰 L78 寫「釋字第 419 號認為兩職性質雖非顯不相容，但仍不宜兼任」。解釋文原文沒有「不宜兼任」四個字，原文是「如遇總統缺位或不能視事時，將影響…繼任或代行職權之設計，與…本旨未盡相符」。四語新譯照的是原文，比母稿準確，但和母稿措辭不一致。zh 下次有任何改動，四語都會重譯，屆時可能被翻回「不宜兼任」。

選項：A. 合併 PR，另外小修 zh L78 對齊解釋文，四語再 bump。B. 合併，zh 不動，接受這處小落差。C. 請作者改回照母稿翻。

**建議 A**。這是事實精度的修正，不是立場問題，一手來源就在司法院網站，修 zh 一句是很小的成本。zh 參考寫法：「…釋字第 419 號認為兩職性質並非顯不相容，但兼任若遇總統缺位或不能視事，會影響憲法設計的繼任或代行職權，與兩職分由不同人擔任的本旨未盡相符。」zh 一改，12 語連戰會變 stale；其中 de/es/id/ru 四語語意已經一致，可以用 hash 等式直接 bump，其餘交給 babel。

### 小注（不擋合併）：#2988 es/id 的江蕙導讀

zh 是「如何走到百萬天后的位置」。es 改成「una figura destacada de la canción en taiwanés」，id 改成「penyanyi terkemuka dalam musik Hokkien Taiwan」，都把「百萬（銷量）天后」淡化成「重要歌手」。舊譯 "Reina del Pop" 和 "diva jutaan dolar" 也不準，新譯方向（指向台語歌壇）算是改善，但仍然漏了「百萬」。de 版保留了 „Millionen-Diva“。建議交給 babel／校對，下次補成「la diva del millón de copias de la canción en taiwanés」這類寫法，不擋 #2988。

## 順手發現的既有問題（不在這些 PR 的修改範圍）

- **ko 站全面把江蕙譯成「장혜」**：ko/People/jody-chiang.md 標題，以及 a-mei、jay-chou、lim-giong 等至少 9 檔。江的漢字音是「강」，「장」是張、蔣、章的音，所以應該是「강혜」。#2988 只是跟隨站內既有寫法，沒有做錯。建議另開 issue，用 name-authority.json 統一修正。
- en/Art/grandma-and-her-ghosts.md 的王小棣羅馬拼音混用 Wang Hsiao-ti／Wang Hsiao-di／Wang Shaudi，正文還有好幾處未翻的 《魔法阿媽》 中文書名。官網用的是 Shaudi Wang。
- ko/Music/nakashi.md 同一篇裡「타이완어」和「대만」混用。

## LESSONS 候選

1. **「修正譯文」PR 常順手改寫，而且附帶 provenance bump**：#2984 的作者確實照母稿 heal 修了年代，但同時重寫了整句。bump 之後，status 和 babel 就看不出它和母稿不一致。審譯文修正時，除了看「改對沒有」，還要逐句對照 zh 母稿那一段，確認是翻譯還是改寫。可以考慮做一支工具：把 PR 改到的段落和 zh 對應段落並排列出來，供人工判斷。
2. **zsh 不會對未加引號的變數做 word splitting**：`F=$(…); cmd $F` 在 zsh 裡會把多個路徑當成一個參數傳進去，article-health 只會回 "not found"。量多檔時要逐檔跑迴圈，或改寫成 `${=F}`。
