# Review-D：Jessica-yt-Lin 的三支 PR（#2941／#2942／#2966）

> 唯讀審核分身，2026-12-30。量測基準 origin/main（審核當下 fetch）。沒有 merge、push、留言、改 label，也沒有 commit。
> `pr-safety-check.py`：#2941 exit 1（動到 `src/styles/article-modules.css`、`src/utils/article-render.ts`），#2942 exit 1（動到 `src/data/data-hub/indicators.json`），#2966 exit 0。
> #2941 和 #2942 沒有取 blob，只讀 `gh pr diff`。#2941 的 md 是把 diff 的 md 段用 `patch` 套到 main 版的 /tmp 副本上重建出來量的（沒有執行 PR 的任何程式）。#2966 用 `git fetch pull/2966/head:refs/review/pr2966` 加 `git show` 取檔。
> 三支 PR 的內文都沒有指令注入文字。三支改到的檔案互不重疊，合併順序不限，沒有衝突風險。

## 總表

| PR                                       | 結論            | headRefOid                               | 一句理由                                                                                                                                                                                              | CI       | ci-deploy                                                                                                                            | pre-commit                                           | 維護者可推修補 |
| ---------------------------------------- | --------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | -------------- |
| #2941 郭雪湖 改寫＋三個模組樣式          | MERGE-THEN-HEAL | af20c0ab84015dd4048552b94e48df08b76039ca | 史料考證扎實，抽查 7 條腳註全部對得上原文。新增的渲染程式在現有內容裡沒有任何區塊會被觸發，不影響其他文章。要修的是 4 幅北美館畫作的授權標示寫錯了依據，另有 1 條時間軸說法沒有來源支撐，再加幾處小修 | 7/7 pass | hard=6，6 條全是 image-health「圖片檔不存在」，因為 PR 的 7 張 webp 還沒進 main 樹，扣掉後等於 hard=0；warn=8（main 現行版 warn=24） | 同 ci-deploy：hard=6（同樣 6 條圖片），warn=8        | 見下方 H1–H8   |
| #2942 資料台灣：配偶人數、薪資中位數     | MERGE-READY     | 8320eba3b7b75c899d9cea4c8dbca9f790b09b68 | 四個數字都自己下載官方試算表核過，完全一致                                                                                                                                                            | 6/6 pass | 不適用（不是文章）                                                                                                                   | 不適用                                               | 無             |
| #2966 translate(en) 戰後現代主義建築群像 | MERGE-THEN-HEAL | d4dc2f4824bebc10be93f38ffbcb8804cf18337c | provenance 正確，與 hi/ru/vi 同 sha、同 hash。verify-translation 18 pass 1 warn。4 條站內連結的 translatedFrom 都對得上。只有缺譯連結的寫法沒照 pipeline                                              | 4/4 pass | hard=0 warn=1（缺 `## Image Sources`，zh 母稿本身也缺）                                                                              | hard=0 warn=2（另多 description 577 字元，上限 400） | 見下方 T1–T2   |

---

## #2941 郭雪湖

### 第五路徑判斷：不適用

現行 `knowledge/People/郭雪湖.md` 是 `lastHumanReview: false`，沒有 `researchReport`，也沒有 `sporeLinks`，三個欄位都不符合，所以不算「已查證成品被整篇覆寫」。這篇本身就是 12/14 進站的 incubating 投稿，#2759 修過一輪，12/26 又由 heal commit `86ed7ea336` 修過。PR 的 base `9cd45667ca` 已經包含那次 heal，「188 公分是高度」的修正也有保留，沒有把舊錯誤帶回來。照一般四級判斷走即可。

### 腳註抽查（7 條，逐條重抓原文）

| 腳註                              | 文中主張                                                                                                               | 原文                                                                                                     | 結果               |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------ |
| [^48] taifuten 石黑英彥審查報告   | 第一屆臺展收件 648、入選 100                                                                                           | 「共計三百十三人六百四十八件，審查後共計九十人一百件獲得入選」                                           | ✅                 |
| [^58] 北美館《現代美術》MA0215_09 | 生於番仔溝，今大同區，近淡水河與基隆河                                                                                 | 「出生於臺北番仔溝庄（1922年改稱為河合町，1946年劃分於大同區）…番仔溝河道連通著基隆河與淡水河」          | ✅                 |
| [^69] 文化部 2023-06-05 新聞      | 2008 年文化獎獎金加積蓄共 100 萬捐史博館設獎，2023 年家人再捐 100 萬                                                   | 原文逐項相符                                                                                             | ✅                 |
| [^44] 行政院照片頁                | 2008-01-24 獲頒第 27 屆行政院文化獎                                                                                    | 頁面標題「2008年01月24日…出席第27屆行政院文化獎頒獎典禮」。內文沒有點名郭雪湖，得主身分由 [^69] 交叉支撐 | ✅（弱證，可接受） |
| [^41] 文化獎年表 lifestory/1658   | 1946 年初從澳門租小船返台；1955 年泰國六到八月、〈大城遺跡〉；第十屆省展後放棄諮議；1974 年同訪中國；1978 年定居李奇曼 | 逐項相符。1974 年同行的是「長子松棻和媳婦李渝」，正文寫「父子倆」漏了李渝，但不算錯                      | ✅                 |
| [^57] 中研院臺史所檔案館          | 1950 年代起常往返菲律賓、泰國辦展；素描簿 37 冊                                                                        | 原文相符                                                                                                 | ✅                 |
| [^1] 中央社特稿                   | 1964 年 56 歲赴日、闊別 23 年；1987–1997 年三次聯展；臨終把青山看成觀音山                                              | 相符。**但時間軸 L213 的「三人 60 年來首次聯展」原文沒有這句**，見 H3                                    | ⚠️                 |

另外補查了館方典藏頁的尺寸：〈圓山附近〉94.5 × 188 cm、〈新霽〉133 × 191.5 cm，都和正文一致。self-citation-check：0 條指回本站。slug-gap-check：通過（這篇不是新檔）。

### 圖片授權

- **3 張 Wikimedia 照片**：用 Commons API 核過 LicenseShortName 與作者，三張都正確：daisuke1230 CC BY-SA 2.0／Supanut Arunoprayote CC BY 4.0／Outlookxp CC BY-SA 4.0。
- **4 幅北美館畫作（南街殷賑／圓山附近／新霽／百合圖）有問題**。PR 依據的是北美館〈政府網站資料開放宣告〉，我抓了宣告原文：授權範圍只限「其得受著作權保護之範圍」，也就是館方自己擁有的權利；第(三)款另外排除「依約僅具公開發表之地位」的圖像。郭雪湖 2012 年過世，著作財產權存續到 2062 年。典藏頁寫的入藏方式是「蒐購」，買下畫作不等於取得著作權。投稿者自己在 #2960 也寫了館方展覽檔案的「著作權屬家屬／基金會」。所以說「北美館已用開放宣告授權」很可能是過度主張。站內已有的做法是 fair use editorial commentary（REWRITE-PIPELINE-SINGLE 圖片來源優先序第 8 點；先例：`knowledge/People/黃大煒.md` L16），圖檔存在本機、文末完整註明出處，正符合那條路徑的要求。修法見 H1，要不要另外申請授權見 Q1。
- 圖檔大小與解析度：因為 exit 1 不能取 blob，沒有量。合併後 image-health 會在 main 上量到。

### 程式碼審查（`article-render.ts` +116／`article-modules.css` +542）

- 紅旗：沒有外部 JS，沒碰 workflows、robots、llms。tw-works 是純 CSS 的 radio 切換，不含任何 `<script>`。
- **影響範圍**：掃過全站 knowledge/。舊的 tw-timeline 沒有任何一列以 `---` 或 `*` 開頭，所以不會意外進入分層模式；tw-stat 沒有任何卡片寫成 `[x](#y)` 的連結形式；tw-works 目前 0 個。結論是現有文章的渲染結果完全不變。
- tw-stat 的錨點用 `slugifyHeadingId()` 算，跟標題 id 的算法共用同一支函式。四個錨點都對得上 PR 版的 H2。
- 小毛病（都不擋合併）：
  - `_esc()` 不跳脫 `"`，tw-works 的 `href`／`src`／`alt` 屬性理論上可以被引號截斷。不過文章本來就允許原始 HTML（例如李安.md 的 iframe），這不算新的攻擊面。
  - CSS 的 `nth-of-type` 寫死到 30 格，第 31 格以後會整格消失，renderer 也沒有設上限。
  - `role="tablist"` 底下沒有 `role="tab"`，radio 被聚焦時也沒有可見的焦點樣式。
- **配套沒跟上**（見 H6）：viz-health 不認得 `tw-works`（warn：「不是合法模組名」）；renderer 裡寫死了中文 UI 字串「圖檔待授權後補入」「先至館方典藏頁看原圖 ↗」「年」，沒有進 `VIZ_STRINGS`，翻成其他語言後會出現中文；babel 的 translate.py 規則沒有 tw-works，也沒有 tw-stat 錨點卡的處理，譯文的標題一改，錨點就會斷；graph.md 和視覺化模組型錄都還沒寫進這三種新語法。

### 寫作禁令抽查

- 正文破折號 `——` 共 0 處。塑膠句詞表掃過只命中 1 處。
- L201 結尾：「看見的不只是商店，還有老招牌底下，一代一代人生活的過往」，屬於對位句型（§11 Tier 1），article-health 也抓到了，見 H4。
- L226–228 結尾：「你正在讀的 Taiwan.md，也是其中一種方式」接 `/contribute` 連結，是 PR 新加的自我推銷段，main 版沒有，見 H5。
- 4 處英式短句開場（warn），屬於風格問題，不修。
- H2「郭雪湖帶給社會和台灣人的影響」偏向功能型標題（PROJECTION 規定全局功能是內部語，不直接當 H2），可以考慮改，不擋合併。

### 修補清單（合併後在 main 上 heal）

- **H1 授權標示**：L27 `imageLicense` 改成 `'Fair use editorial commentary on 郭雪湖's work（臺北市立美術館典藏）'`；§圖片來源 L241–244 四行的「依該館政府網站資料開放宣告註明出處使用」改成「Fair use editorial commentary，圖像取自館方典藏頁」。依據：上面的宣告原文分析，以及 REWRITE-PIPELINE-SINGLE §fair use。
- **H2 讀者看得到的「待補」字樣**：17 個年份的佔位卡會顯示「圖檔待授權後補入」，跟紅旗 #10 的精神相近。renderer 文案建議改成「館方典藏頁可看原圖」，並移進 VIZ_STRINGS。L73／157／191／193／195 五段 `<!-- 待補圖 -->` HTML 註解也刪掉，資訊 #2960 都已經有了，留著 babel 會一路複製到各語言。
- **H3 時間軸 L213**：`*1987 | 同年返台聯展 | 與陳進、林玉山重聚，三人 60 年來首次聯展` 改成 `*1987 | 闊別 23 年後返台辦展 | 1987 至 1997 年間與陳進、林玉山三度聯展`。依據：[^1] 中央社的寫法是 1987 年辦的是「郭雪湖近20年作品展」，三人聯展落在 1987–1997 年間，原文沒有「60 年來首次」。正文 L197 本來就寫對了。
- **H4 L201 對位句**：「看見的不只是商店，還有老招牌底下，一代一代人生活的過往」改成「抬頭看見的，是老招牌底下一代一代人過的日子」。
- **H5 L226–228**：刪掉「你正在讀的 Taiwan.md，也是其中一種方式」這句和下一行的 `/contribute` 連結，結尾停在「讓更多人看見台灣真正的樣子」。
- **H6 模組配套**：`scripts/tools/lib/article_health/checks/viz_health.py` 的合法模組清單補上 `tw-works`；renderer 的三個 UI 字串移進 VIZ_STRINGS；translate.py 的 fence 規則補 tw-works（年份、圖片路徑、網址三欄要逐字保留）和 tw-stat `[標題](#錨點)` 的處理；docs/editorial/graph.md 加上三種新語法。可以開成一個 follow-up issue，不一定要在這輪做完。
- **H7 curation**：維持 `incubating`，合併後不需要再設定。
- **H8 provenance**：這篇目前沒有任何譯文（全 knowledge/ 沒有 translatedFrom 指向 `People/郭雪湖.md`），不會有譯文變 stale。

---

## #2942 資料台灣

我自己下載了兩份官方試算表核對：

- 移民署《外籍配偶人數與大陸(含港澳)配偶人數按證件分 11511.ods》（`/media/123302/`），表頭「76年1月至115年11月底」，總計列：**624,911**，外裔／外籍配偶 **230,847**，大陸港澳配偶 **394,064**。PR 寫的 624911、23.1 萬／230,800、39.4 萬／394,100 全部正確。
- 主計總處 114 年《表6 全體受僱員工按特性別分.ods》（`ws.dgbas.gov.tw/.../236912/`），總計 56.6、**男 60.1、女 52.9**（萬元）。PR 正確。
- 小地方：zh `why` 仍寫「62 萬名配偶」，en 改成 625,000。zh 取兩位、en 取三位有效數字，跟舊版的寫法一致，不用改。
- source URL 沒動，仍是移民署統計頁和主計總處的發布頁，兩個連結都還指得到新附件。
- PR 內文說 nhi-coverage 和 meat-per-capita 兩項查了但沒動（官方還沒出新版），這個判斷合理。

---

## #2966 translate(en)

- **provenance**：`sourceCommitSha: b2d29c5717` 是 zh 母稿最新的 commit；`sourceContentHash 8b6467f84187fc1e`／`sourceBodyHash 4fb0418e27f2b0b0` 和同 sha 的 hi/ru/vi 三份譯文完全相同。`translatedFrom: Art/台灣戰後現代主義建築群像.md`，slug-map 第 99 行有登記 `taiwan-postwar-modernist-architecture`，檔名一致。
- **verify-translation**（zh, en）：18 pass、1 warn、0 hard。9 個 H2 相同、46 條 URL 的集合完全保留、42 則腳註一致。
- **連結**：4 條站內連結的目標都存在，translatedFrom 分別是 圓山大飯店／台灣建築／王大閎／台中市，跟 zh 延伸閱讀一一對應。
- **品質**：抽了 5 段對照 zh（L67、L109、L137、L154、L160）。數字逐一對過，沒有出入；引語也忠實。有輕微潤飾過度的地方，L160 自己加了 "modernist Holy Family Catholic Church"，宮殿譯成 "Imperial palaces"，還有 "the very same prize in the very same year"，都不影響事實。author `'Taiwan.md'` 跟 zh 母稿一致，不是紅旗 #7。
- **T1 缺譯連結寫法**：L154「(English translation forthcoming)」和 L182「(English article forthcoming)」不符合 TRANSLATION-PIPELINE L225 的規定（目標語沒有對應翻譯時，轉成純文字加中文括號）。全站 en 也沒有其他地方用 forthcoming。修法：L154 改成「Her life is chronicled in a dedicated profile on Wang Chiu-hwa (王秋華).」；L182 改成「- Wang Chiu-hwa (王秋華): The architect who…library」，括號裡的 forthcoming 刪掉。
- **T2（可選）**：description 577 字元超過 en 上限 400。工具建議不要硬砍，要嘛保留，要嘛另寫一段 en 版。另外，缺 `## Image Sources` 是 zh 母稿的缺口，應該在 zh 補，再由各語言跟上，不是這支 PR 的責任。

---

## 要派工的人決定的題目

### Q1：郭雪湖的 4 幅北美館畫作，授權標示用什麼依據？要不要由專案出面申請授權（#2960）？

- A. 合併後照 H1 改成 fair use editorial commentary，其餘 17 幅維持典藏外連卡，不申請授權。
- B. 照 A 做，另外由哲宇決定要不要以 Taiwan.md 名義向國美館、北美館、郭雪湖基金會申請授權（這屬於對外溝通，在 §自主權邊界內）。
- C. 合併前先把 4 幅畫拿掉，等授權下來再補。

**建議 B**。fair use 是站內既有的做法，而且這篇是評論型用途，可以先上。要不要對外申請涉及對外溝通，交給哲宇決定。

### Q2：tw-works 等三個新模組，這輪就合併，還是請投稿者拆成另一支 PR？

- A. 整支合併，H6 開成 follow-up issue。
- B. 請作者拆 PR（作者在 PR 內文主動提過可以拆）。

**建議 A**。影響範圍已經驗證是零，CI 的 types／contracts 也都過了；拆開只會讓文章和樣式不同步。

### Q3：tw-stat 改成「可點擊的章節字卡」，算不算違反 graph.md「tw-stat 放關鍵數字」的定位？其他文章要不要跟進（作者 PR 內文第 3 題）？

建議這篇先照收，跟進與否另開 issue 討論，同時把 graph.md §二的型錄補上「章節導覽卡」這個變體，或者明訂它只能用在人物長文。

### Q4：#2961 高窄直幅畫作的圖說排版，屬於全站版型決策，不在這支 PR 裡，留給哲宇。

---

## LESSONS 候選

1. **「文章＋程式」混合 PR 被 pr-safety 判 exit 1 時，article-health 會出現假 hard**：PR 附帶的圖片取不到，image-health 對每張新圖都回報「檔不存在」（這次 6 條）。這次的做法是從 `gh pr diff` 把 md 段用 patch 重建到 /tmp，再扣掉圖片類的 hard。可以考慮讓 `contributor-pr-heal.py --from-pr` 支援「只取內容檔子集」，或讓 image-health 加一個 `--assume-present <清單>` 參數。
2. **新增 renderer 模組有四件配套，這次一件都沒跟上**：viz-health 合法清單、VIZ_STRINGS、translate.py 的 fence 規則、graph.md／模組型錄。可以寫成 MAINTAINER-PIPELINE 審「新模組 PR」時的檢查清單。
3. **館方網站的「政府網站資料開放宣告」不等於典藏品著作權授權**：宣告只授權館方自己擁有的權利。作者過世未滿 50 年的作品，就算是館方蒐購的，著作權通常還在家屬手上。可以補進 REWRITE-PIPELINE-SINGLE 的圖片來源段，當成判例。
