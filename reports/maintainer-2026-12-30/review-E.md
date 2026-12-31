# Review-E：泰文翻譯三支＋idlccp1984〈矽光子〉〈PaGamO〉（4 支）

> 唯讀審核分身，2026-12-30。量測基準 origin/main（審核當下 fetch；本機 main 比 origin 多 1 個 commit，那個 commit 沒有碰到這些檔案）。沒有 merge、push、留言、改 label 或 commit。
> pr-safety-check：#2962、#2924 exit 0，用 `git fetch pull/N/head:refs/review/prN` 取 blob 量測，沒有 checkout。#2959 exit 1（`src/data/halls/prose/th.ts`）、#2919 exit 1（`knowledge/_translations.json`），兩支都只讀 `gh pr diff`。#2919 的 5 篇 md 是新檔，內容從 diff 的 `+` 行還原後再量。
> 量完之後，暫放進 main 樹的 8 個檔已全部刪除，`git status` 在 knowledge/th、Society、Technology 底下是乾淨的。
> PR 內文與留言沒有出現要人執行指令、讀檔或自稱授權的文字。
> 四支 PR 改的檔案互不重疊。#2962 和 #2919 都新增 `knowledge/th/` 底下的檔，但檔名不同；只有 #2919 動到 `_translations.json`（這個檔是 merge=union 的快取）。合併順序不限。

## 總表

| PR                                   | 結論            | headRefOid                               | 一句理由                                                                                                                                                                                                                                                                           | CI                                                                                  | ci-deploy                                                                       | pre-commit                                                        | 維護者可推修補                               |
| ------------------------------------ | --------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------- |
| #2962 地瓜球 th（aminzai）           | MERGE-THEN-HEAL | 7485f97daf47a7986a37d5c6a152f41156185478 | 譯文完整，provenance 是新的（be13f04522／sha256:605ba99da79b7435，和 en/ja/vi 三份 fresh 譯文一致，也等於 zh 目前的 body hash）。30 個 URL 的多重集合和 zh 完全相同。**但漏了一張內文圖**：zh 有 6 張，th 只有 5 張                                                                | 4/4 pass                                                                            | hard=0 warn=0                                                                   | hard=0 warn=1（description 426 字元 > 400，忠實譯文，照規定保留） | 補回漏掉的那張圖和圖說（見下方 §#2962）      |
| #2959 首頁四展廳 th.ts（mendysmile） | MERGE-READY     | 220fe8ac03d01b9f887746ed2ccdedf6226ff9d5 | 只新增 `src/data/halls/prose/th.ts` 一個檔。`index.ts` 用 glob 自動載入，不需要改其他檔。4 廳、12 段，category 順序和 zh-TW.ts 一致，12 顆藥丸都對得上。來源版本 a307af3c71 到 origin/main 之間 zh-TW.ts 沒有變動。中華民國譯成 สาธารณรัฐจีน (ไต้หวัน)，符合 TRANSLATION-th 對照表 | 6/6 pass（contracts／types／subprojects／feedback-db／review／submission-standard） | 不適用（不是 md）                                                               | 不適用                                                            | 無                                           |
| #2919 五篇 th（mendysmile）          | MERGE-THEN-HEAL | 630f0f22df79b067f74fe48223335e1db640c5de | 珍奶、牛肉麵、便利商店、高鐵 4 篇的 provenance 等於 zh 現值（我重算過 body hash），珍奶與牛肉麵確實照 8f74315e9f 修過的版本翻。**九份 th 的來源是修正前的 3a84a6cfe6**，zh 已經在 657e57cfb4 改了三處，所以合併後會判成 stale（provenance 記錄是誠實的，不是假裝 fresh）           | 4/4 pass                                                                            | 5 檔都 hard=0（warn 都是 zh 本來就有的：缺「圖片來源」段 2 篇、珍奶腳註等級 C） | 5 檔都 hard=0（另外 5 篇都有 description > 400 的 warn）          | 九份 th 對齊 657e57cfb4 的 6 處修補（見 Q2） |
| #2924 矽光子＋PaGamO（idlccp1984）   | HOLD            | 730ee2ff8e0d12e84fa8a1908d474d0092896806 | 8 個 webp 圖檔 PR 和 main 都沒有（真的缺檔）。兩篇都有 prose-health HARD：英文式短句開場 PaGamO 16 處、矽光子 23 處，門檻是 10。前一項維護者能補一部分，後一項要改寫散文，照 §1b 邊界應由投稿者處理                                                                                | frontmatter-gate fail、submission-standard fail、review pass                        | 兩篇都 hard=4（image-health）                                                   | 兩篇都 hard=5（image-health 4＋prose-health 1）                   | 見 §#2924                                    |

`mergeable`：#2924 MERGEABLE／BLOCKED；其他三支查詢當下是 UNKNOWN（GitHub 還在算，合併前再查一次）。四支 `maintainerCanModify` 都是 true。

---

## #2962 地瓜球 th：MERGE-THEN-HEAL（P1 推進分支或 P2 合併後補都可以）

- `verify-translation.py knowledge/Food/地瓜球.md <th>`：19/19 ALL PASS。比例 2.29，腳註 24=24，H2 9=9，URL 30 個多重集合完全相同。
- **漏圖**：zh L62–63 那張公館夜市漏勺攤的圖（`/article-images/food/digua-qiu-gongguan-press-2019.webp`，Maypollyanna，CC BY-SA 4.0）在 th 不見了。位置在 th L58（劉在泓「…ไม่ใช่ฝีมือผม…」那段）和 L60（「จนกระทั่งวันหนึ่ง…」）之間。verify-translation 顯示 PASS，因為它只檢查「th 的圖有沒有出現在 zh 裡」，不檢查 zh 的圖有沒有被漏掉（見 LESSONS 1）。
  建議插入（譯文供參考，維護者可以再潤）：
  ```
  ![แผงตี้กวาชิวที่ตลาดกลางคืนกงกวน คนขายยืนอยู่หน้ากระทะน้ำมัน บนกระทะมีกระชอนสแตนเลสขนาดใหญ่ ลูกค้าต่อแถวยาวริมถนน](/article-images/food/digua-qiu-gongguan-press-2019.webp)
  _แผงตี้กวาชิวแผงหนึ่งที่ตลาดกลางคืนกงกวน คนขายยืนอยู่หน้ากระทะน้ำมัน บนกระทะมีกระชอนสแตนเลสขนาดใหญ่ ลูกค้าต่อแถวยาวริมถนน ตุลาคม 2019 Photo: Maypollyanna, CC BY-SA 4.0._
  ```
  這是補回漏掉的內容，不是改寫，所以合併前或合併後補都可以。圖檔 main 上已經有。
- 沒有新增 `_translations.json` 項目。這個檔是 sync-translations-json.py 從 frontmatter 產生的快取，不用補。
- 主權用語檢查（sovereignty-lexicon-check）：0 筆。
- PR 內文寫明譯者不是泰語母語者、用了 Claude Haiku。地瓜球、QQ 蛋、中正橋、食尚玩家的譯法請泰語母語者確認，這是 th 共同的缺口，不擋合併。

## #2959 首頁四展廳 th.ts：MERGE-READY

- **th 是不是已經上線**：是。`src/config/languages.ts` 已經有 th（`thai-pages.ts` 以 `enabled === true` 作為開關）。issue #2593 在 2026-12-28 由 frank890417 宣布「Thai is now live (Beta)」。12-29 mendysmile 在 #2593 留言說要認領這塊，PR 就是照那則留言做的。
- **改了哪裡**：UI 資料檔（`src/data/halls/prose/`），不是 knowledge。`src/data/halls/index.ts` 用 `import.meta.glob('./prose/*.ts')` 載入，只要陣列長度等於 4 就會生效，沒有 th.ts 的語言退回英文。不需要改其他檔，types CI 也過了。
- **內容對照**：數字（36,000、3,952、8 cm、60,000、1,200、84.1 m、14,000／1,700、1624、10.88 百萬、17 族、526 對、24.4、898 首、5.80 兆、150 美元／30,000 美元等）逐段和 zh-TW.ts 對過，沒有不一致。黑澤隆朝用 Takatomo，和 de/es/fr/id/pt/vi 一致。
- **順手發現**：`src/data/halls/prose/en.ts` 是唯一寫成 Takanori 的一份，投稿者說得對（日文讀音是たかとも）。可以另外修一行，不屬於這支 PR。
- 投稿者在 #2593 問「`src/data/timeline-eras.json` 的泰文標題要不要由他補」，目前還沒有人回覆（見 Q3）。

## #2919 五篇 th：MERGE-THEN-HEAL

provenance 驗算（用 `status.body_hash` 重算 origin/main 上的 zh）：

| th 檔                               | sourceCommitSha | 譯文 hash        | zh 現值 hash                   | 狀態                 |
| ----------------------------------- | --------------- | ---------------- | ------------------------------ | -------------------- |
| Food/beef-noodle-soup               | 8f74315e9f      | 5f0a3748226ad09b | 5f0a3748226ad09b               | fresh                |
| Food/bubble-tea                     | 8f74315e9f      | 8f674ce57c45c550 | 8f674ce57c45c550               | fresh                |
| Lifestyle/convenience-store-culture | 4c83f00247      | 85ea47c1026a44aa | 85ea47c1026a44aa               | fresh                |
| Lifestyle/taiwan-high-speed-rail    | 2c1ee273ee      | 87bfafafa372a342 | 87bfafafa372a342               | fresh                |
| Geography/jiufen                    | 3a84a6cfe6      | 011b3f056f20f689 | 53893ac785e98864（657e57cfb4） | **合併後會是 stale** |

- 珍奶／牛肉麵確實照 8f74315e9f 修過的版本翻：牛肉麵的 th 有逯耀東與 storm.mg 的 [^2]；珍奶的 th 有 2021 年 2 月緬甸政變那句。verify-translation 也確認腳註和 URL 數量相同（牛肉麵 8 條新腳註都在）。
- 九份：th 的 translatedAt 是 12-29 08:27（+0800），657e57cfb4 是同一天 14:41 才進 main，投稿者在 PR 內文也寫了「先照目前的中文翻」。verify-translation 顯示 FAIL 2 項：腳註 16≠15、少了 storystudio 那條 URL，原因都是這次 zh 修正，不是譯文漏翻。
- 其他 4 篇：verify-translation 都是 19/19。
- `_translations.json` 是手動加的 5 行。TRANSLATION-PIPELINE 寫「不要手動編輯」，但這 5 行和 frontmatter 一致，而且這個檔是 merge=union，不會出事，不必退回。
- 主權用語：bubble/jiufen/便利商店/高鐵 都是 0 筆。牛肉麵有 1 筆 medium「จีนแผ่นดินใหญ่」，用在 1949 年移民的語境，TRANSLATION-th L25／L136 都把這種情況列為例外，可以接受。

**投稿者在內文提到的三個 zh 疑點，我抓原文對過，三個都成立**（這些是 zh 的 heal 候選，和這支 PR 能不能合併無關）：

1. `knowledge/Food/珍珠奶茶.md` L81「同一年，Unicode 13.0…」：前一段最後講的是 2021 年緬甸政變，讀起來像 2021 年。Unicode 13.0 是 2020 年 3 月發布的，建議把「同一年」改成「2020 年」。th 已經直接寫 2020。
2. `knowledge/Lifestyle/台灣便利商店文化.md` L26：Taipei Times（[^1]）原文是 "The opening of the store was delayed earlier this year after it came under fire from civic groups and some locals"。zh 把延期只歸因給颱風（[^2] 公視，引加盟者的說法），再寫「延期之前…已經批評過」。建議兩種說法並列，例如：「加盟者說是颱風拖慢工程[^2]；Taipei Times 則寫延期發生在民間團體和部分居民批評之後[^1]。」
3. 同篇 L137「改為無人營運」：中央社（[^39]）導言寫的是「近期**計畫**在部分直營店導入」，洪雅齡說的是「近期**測試**」，全家的回覆是「目前**評估**」。建議改成「全家計畫在部分直營店測試…凌晨 12 點到清晨 5 點 59 分無人營運，店內已貼出告示」。

## #2924 〈矽光子〉〈PaGamO〉：HOLD

**PR 狀態**：2 個 commit（12-29 04:00、04:56 UTC），PR 內文是空模板。submission-standard 的留言 12-29 05:00 發出，之後投稿者沒有回應或推新 commit。

**擋合併的兩件事**

1. **8 個 webp 缺檔**（ci-deploy 和 pre-commit 都 hard=4）。
   - 兩張封面在 frontmatter 有確切的 Commons 檔名，我用 API 查過都存在，授權也對得上：`File:Silicon_Photonics_300mm_wafer.JPG`（Ehsanshahoseini，CC BY-SA 4.0，2015-03-26）、`File:Tabletunterricht_07.jpg`（Aigner Ronja, Kohlmeier Michelle，CC0）。維護者可以用 `image-ingest.mjs` 收進來（P1）。
   - 6 張內文圖的圖說只寫攝影者和授權，**沒有 Commons 檔名**。用搜尋能找到候選，例如 `File:TSMC Fab 18 May 2025.jpg`、`File:Wikimedia Foundation Servers 2015-88.jpg`，但不確定是不是投稿者選的那張，維護者照猜去收不妥。可以請投稿者補上檔案頁網址或圖檔，或者照 §1b 邊界把來源不明的圖拿掉（拿掉後兩篇會落到媒體偏少的 warn）。
   - 這和同一位投稿者的 #2859（黃瑽寧，12-28 review-E 判 HOLD）是同一種情況：文章裡有引用 webp，PR 卻沒有附檔（見 LESSONS 2）。
2. **prose-health HARD：英文式短句開場**。PaGamO 16 處、矽光子 23 處，門檻是 10。CI 的 frontmatter-gate 也是因為這條紅。要改就得改寫散文，§1b 把「大幅改寫投稿者的散文去滿足計數器」列為禁區，所以 P1 推不了，要投稿者自己改。#2859 的先例也是請投稿者改。

**不擋合併、合併時要一起處理**

- **slug**：`slug-gap-check.py` 回報 `knowledge/Technology/矽光子.md` 缺 slug。建議 `"Technology/矽光子.md": "silicon-photonics"`，我用 git ls-files 和 \_slug-map 確認過沒有撞名，要和合併放在同一個 merge。`PaGamO.md` 是 ASCII 檔名，沒有被報。
- **知名度門檻**：PaGamO 是產品／公司，zh 維基有條目（API 查到 pageid 5649167），而且有華頓 Reimagine Education 獎、遠見、中央社、聯合報等主流報導，**通過**。矽光子是技術主題，不適用人物門檻。重複檢查：站上沒有這兩篇，`People/葉丙成.md` 和 `Technology/AI硬體供應鏈.md` 等有提到，建議合併後補「延伸閱讀」互連（目前兩篇都有缺延伸閱讀的 warn）。
- **self-citation**：0 條指回本站。
- **腳註抽查**（每篇 3 條，都抓原文對過）
  - PaGamO [^2] 華頓：427 個參賽單位、43 國，和 PhET 並列 Overall Winner，平分 5 萬美元獎金；機制是答題換虛擬土地、再買防禦抵擋怪獸與對手。✅
  - PaGamO [^19] 聯合新聞網 2025-06-03：辭協會理事、卸下 CEO 後不參與經營、持股交律師事務所信託、未曾圖利、境外公司依會計師建議設立，五點都對。✅ 小地方：L159 寫「葉丙成**透過教育部**回應」，聯合報原文是「葉丙成表示」，標題是「本人回應了」。建議改成「葉丙成回應」。
  - PaGamO [^20] 中央社 2025-08-22：向鄭英耀請辭、性平會獨立調查認定未違反性平法、「這3個月造成社會紛擾，一直覺得非常歉疚」。✅
  - 矽光子 [^1] 中央社 2026-12-28：3.2 Tbps、20 家台廠、國內首座符合國際標準的驗測實驗室、3 週縮短到 1 週、2029 年 12.8 Tbps、2031 年市占從約三成到五成、今年約 8,600 億元到 2031 年 1.7 兆元、AMD／NTT／NcodiN 表達合作意願。✅
  - 矽光子 [^9] 經濟日報：224G SerDes、每毫米 12 根光纖、線性定位精度 16 奈米、自製率 90%、四吋晶圓、200 毫瓦、耦光效率 70%，數字都對。✅
  - 矽光子 [^4] NVIDIA：原文是 "over 5,000 active copper cables"，裝在 NVLink cartridges 裡，72 顆 GPU 是一個 NVLink domain。H2「一櫃 72 顆 GPU，背後綁著五千條銅線」大致成立。✅
  - 來源等級：矽光子 [^5] 是 vocus 個人專欄，用來撐 L50「銅線能走的距離越短，這是物理」這類技術說法，建議換成廠商或標準組織的資料。[^17] 口袋證券和 [^18] Semisino 是二手整理，只用在進度和市占的地方，可以接受。
- **敏感素材**：PaGamO L155–165 寫在世人物的利益迴避指控和請辭（見 Q4）。
- **順手發現（站上既有問題）**：`knowledge/People/葉丙成.md` L18 寫「在全球 1,500 個方案中脫穎而出」，華頓原文是 427 個參賽單位、43 國，而且是和 PhET **並列**總冠軍。兩篇放在一起會互相矛盾，建議修 People 那篇。

---

## 要派工的人決定的題目

### Q1：#2962 漏的那張圖，要合併前推進分支（P1），還是合併後在 main 補（P2）？

- A. P1：推一個 commit 到 aminzai 分支，CI 轉綠後合併。
- B. P2：照原樣合併，同一個 push 週期在 main 補。
- **建議 B**。這次只補一張圖，main 上已經有圖檔，不會讓 deploy 閘門變紅；而且 PR 本身兩把尺都已經是 hard=0。

### Q2：#2919 的九份 th 合併後會 stale，要怎麼跟上 657e57cfb4？

事實：zh 的修正共 6 處：description、30 秒概覽「茶樓→山城街屋」、年表 1989 那列「茶樓→酒家場景」、昇平戲院段補「《台灣光華雜誌》則記 1934 年[^7]」、《多桑》改成吳念真說的「只好往平溪、侯硐取景」、茶樓段改成「晚於《悲情城市》…1991 年聖誕節九份茶坊」並新增 [^16] storystudio。對應 th 的位置是 L3、L38、L58、L90、L106、L120，[^16] 接在 L183 後面。

- A. 照原樣合併，由維護者手動 patch 這 6 處，再用 bump-source-sha 把 provenance 改成 657e57cfb4。
- B. 照原樣合併，請 mendysmile 跟進修這 6 處（他在 PR 內文說過「中文改了再跟著更新」）。
- C. 照原樣合併，讓 babel 自動重翻。
- **建議 B，A 當備案**。投稿者自己提過要跟，issue #2918 也是他開的。C 不建議：babel 會整篇重翻，把 AI 複查過的人工修正蓋掉，而 th 的雲端模型拒答率又高。不論選哪個，provenance 都留在 3a84a6cfe6，不要先 bump，以免假裝是 fresh。

### Q3：#2593 投稿者問 `src/data/timeline-eras.json` 的泰文標題要不要由他補，目前沒人回

- A. 請他補（和展廳 th.ts 一樣，屬於 UI 資料檔）。
- B. 由維護者在 LANGUAGE-BIRTH Stage 4 統一處理。
- **建議 A**。他的展廳譯文品質穩定，數字逐條都對得上。合併 #2959 的致謝留言可以順便回答這題。

### Q4：PaGamO 的平台治理段（利益迴避指控、請辭、性平會調查結論）要不要照現在的寫法收？

事實：L155–165 是指控（鏡週刊）、回應（聯合報）、結果（中央社）三層並列，明寫「報導刊出時沒有官方認定」。性平案只寫了一句請辭和「性平會認定未違反性平法」。三個來源我都抓原文對過。涉及的是前政務次長，案子是 2025 年的事，教育部說會配合檢調調查是否洩漏個資，看起來沒有以他為被告、仍在進行的司法案。

- A. 照現在的寫法收，只把「透過教育部回應」改成「回應」。
- B. 收，但把性平那句也拿掉，只留請辭日期（rationale 寫「性平案細節與平台無關」，那就連結論也不提）。
- C. 這段整段移到 `People/葉丙成.md`，PaGamO 只留一句加連結。
- **建議 A**。分層寫法符合 §人物文章判例（自述、指控、認定分層），而且「未違反」是對當事人有利、有中央社出處的事實，刪掉反而會讓讀者自己去猜。不過這是策展判斷，請派工的人或哲宇定。

### Q5：#2924 的 HOLD 要怎麼通知投稿者？

- A. 一則留言講清楚三件事：8 張圖要附圖檔或 Commons 檔案頁網址；英文式短句開場兩篇都要壓到 10 處以下（附 article-health 列出的行號）；矽光子的 slug 我們會補。兩張封面維護者先用 P1 收進他的分支。
- B. 維護者先收兩張封面、移除 6 張來源不明的內文圖，散文仍等他改。
- **建議 A**。散文本來就得等他改，圖檔也是他手上才有正確版本；不必先刪他的圖，以免他之後又得加回來。

## 合併順序與衝突

四支 PR 的檔案互不重疊。#2919 的 `_translations.json` 是 union merge，不會和 #2962 衝突（#2962 沒有動這個檔）。順序不限。

## LESSONS 候選

1. **verify-translation 的 inline image 檢查是單向的**：只檢查「譯文的圖 ⊆ zh 的圖」，不檢查漏圖。#2962 少了 1 張，結果仍顯示「5 inline refs exist + match zh」和 19/19 PASS。修補候選：把 zh 的 inline 圖片數也納入比較（verify-translation.py 約 L485–496），漏圖至少給 warn。
2. **idlccp1984 連續兩支 PR（#2859、#2924）都是文章引用了 `/article-images/*.webp`，圖檔卻沒有進 PR**，而且兩支的內文都是空模板，閘門留言發出後也沒有回應。看起來是投稿者那邊的流程在轉 webp 之後沒有 `git add`，每次都這樣，不是偶發。可以在致謝或 HOLD 留言裡直接點出「webp 有產生，但沒有加進 commit」，或在 submission-standard 留言加一行「圖檔路徑在你的本機存在嗎？記得 git add public/article-images/」。
3. **譯者回報的 zh 疑點是免費的 factcheck**：mendysmile 在 #2918、#2595 和這次 #2919 內文共回報了 7 處以上，抽查的 3 處都對。值得在 TRANSLATION 流程寫明：譯者回報 zh 疑點時，維護者要建 heal 待辦，不要只停留在 PR 內文。
