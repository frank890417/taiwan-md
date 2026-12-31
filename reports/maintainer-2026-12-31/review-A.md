# Review-A：aiwlulu 的 zh 內容修正 PR（4 支：台積電亞利桑那、彭明敏封面授權、呂泉生封面署名、林佳辰封面來源）

> 唯讀審核分身，2026-12-31。量測基準 origin/main `83925c8a2e`（審核當下 fetch；本機 main 比 origin/main 多 6 個 commit，都沒碰到這 28 個檔）。
> 四支 `pr-safety-check.py` 都 exit 0（只動內容檔）。PR 內容只用 `git fetch pull/N/head:refs/review/prN` 取 blob 量測，沒有 checkout，也沒有執行 PR 內的任何程式。
> 四支 PR 內文都沒有指令注入文字，沒有碰到紅旗項：workflows、robots/llms.txt、外部 JS、大量刪除、featured、author 都沒有。
> 四支共 28 檔，彼此 0 交集（用 LC_ALL=C 比對），合併順序不限。四支的 base（f3bcc365ac／bc9ef93fda）之後，main 上都沒有人再改過這 28 檔，所以沒有衝突風險。
> 量測方式：28 檔在本機工作樹都是乾淨的（先跑 `git status --short` 確認），把 PR blob 放進去量完後，用 `git checkout --` 逐檔還原。還原後 28 檔 dirty=0。babel 寫入中的其他檔沒有動到。

## 總表

| PR                      | 結論            | headRefOid                               | 一句理由                                                                                                                                                                                                                                                                     | CI       | ci-deploy                                                       | pre-commit                                                | 維護者可推修補                                 |
| ----------------------- | --------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------- |
| #2974 台積電亞利桑那    | MERGE-READY     | 9dc94072e608d2a30e88c4d87be6de7f9b348971 | 三個一手來源都重抓過，和新文字逐字對得上：二廠 2028（2024-04-08 公告）、N3 2027 下半年、三廠 2025-04 動工採 N2/A16、Apple 2026-02-24。舊稿把 Apple 公告寫成 2025 年 2 月是錯的，id 版把「提前」譯成「mundur（延後）」也是錯的，這支都改正了。                                | 4/4 pass | 13 檔 hard=0（warn 都是舊有的字數／媒體密度，PR 沒有新增 warn） | 13 檔 hard=0（另多 seo-meta 舊有 warn，PR 沒有新增 warn） | 無（provenance 見 Q1，PR 已做對）              |
| #2973 彭明敏封面授權    | MERGE-READY     | 943e6674b18a00df9ff960256ab3b2f8c9355f28 | Commons 檔案頁的授權模板是 GWOIA（政府網站資料開放宣告），著作權人是臺中市政府，作者是新聞局，尺寸 1500×2000。臺中市府的宣告（taichung.gov.tw/13599）是「無償、非專屬、不可撤回，使用時應註明出處」。把籠統的「Attribution」改成具體宣告是正確的。                           | 4/4 pass | 13 檔 hard=0                                                    | 13 檔 hard=0                                              | 無                                             |
| #2980 呂泉生封面署名    | MERGE-READY     | 66307d2a13838ea5cd6f29987f271a4a0e5dc1c1 | Commons 檔案頁寫明作者是 Luke Ma（Flickr 來源），授權 CC BY 2.0，Dman41689 是上傳者，現行版本是他「cropped」的裁切版。檔案頁另有建築著作條款：依著作權法第 64 條必須標示建築作者。PR 補上楊卓成（和睦建築師事務所，兩廳院設計者），做法正確。                                | 3/3 pass | 1 檔 hard=0                                                     | 1 檔 hard=0                                               | 可選的小修（見下方 NEEDS-FIX 之外的建議）      |
| #2983 林佳辰 Ozone 封面 | MERGE-THEN-HEAL | f25d717b256d9b721a8bada6950fe5706263404d | 確實是錯植：封面是 Ozone 2024 桃園的照片，imageSource 和 [^10] 卻指向 2005 年國家音樂廳的 Apo Hsu 照片。新的 Commons 頁（GWOIA，作者是桃園市政府新聞聯繫科，著作權人是桃園市政府，攝於 2024-03-10）和桃園市府新聞稿（113-03-10 青年嘉年華「男團 OZONE 接力開唱」）都核對過。 | 3/3 pass | 1 檔 hard=0                                                     | 1 檔 hard=0                                               | 10 份譯文帶著同一個錯誤的 imageSource（見 Q2） |

CI：#2974、#2973 跑 review／frontmatter-gate／submission-standard／check-translation 四項；#2980、#2983 只動 zh，沒有觸發 check-translation，跑三項。全部 pass。四支都是 mergeable=MERGEABLE、mergeStateStatus=CLEAN、maintainerCanModify=true。assignee 都已經是 frank890417。

兩把尺合計：PR 版 28 檔在 ci-deploy 是 hard=0 warn=32，在 pre-commit 也是 hard=0 warn=32。main 基準一樣是 hard=0 warn=32。逐行 diff 過，PR 造成的差異只有字數微調，以及林佳辰少了一條 superlative info（舊圖片來源段的「第一張」被刪掉）。沒有任何新增的 warn。

其他檢查：

- `self-citation-check.py --pr N`：四支都是 0 條站內自引。
- `slug-gap-check.py`：沒有缺 slug 的新 zh 檔。四支都沒有新增 zh 檔。

## 腳註／授權原文抽查（自己重抓，不採 PR 內文）

| PR    | 來源                                                 | 結果                                                                                                                                                                                                                                     |
| ----- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #2974 | pr.tsmc.com/english/news/3122                        | 2024-04-08 公告，原文是「second fab … with production beginning in 2028」。注意當時公告的二廠是 2nm，後來改成 N3。新 zh 只寫「二廠將於 2028 年投產」，沒有寫製程，所以沒有錯。                                                           |
| #2974 | tsmc.com/static/abouttsmcaz                          | 原文「Volume production on N3 … targeted for the second-half of 2027」、「In April 2025, TSMC broke ground on the site of the third fab, slated for N2 and A16」，相符。                                                                 |
| #2974 | apple.com/newsroom/2026/02/…mac-mini-production      | 日期 2026-02-24，原文「In 2026, Apple is on track to purchase well over 100 million advanced chips produced by TSMC at its Arizona facility」，相符。                                                                                    |
| #2973 | Commons File:彭明敏出席著作簽書分享會.jpg            | 授權模板 GWOIA，著作權人 臺中市政府，作者 臺中市政府新聞局，2017-05-21，來源 news.taichung.gov.tw/277724，尺寸 1500×2000。和 PR 說的一致。                                                                                               |
| #2973 | taichung.gov.tw/13599/post                           | 宣告涵蓋網站上受著作權保護的資料與素材，需註明出處。例外是機關特別聲明須經同意的影音、圖片，這張沒有這種聲明。                                                                                                                           |
| #2980 | Commons File:National_Concert_Hall_at_night_2013.jpg | 作者 Luke Ma，CC BY 2.0，2014-08-04 經 Flickr review。檔案歷史有兩版，都是 Dman41689 上傳，現行版註明「cropped」。頁面另載建築著作依著作權法第 58、64 條，須標示建築作者。                                                               |
| #2980 | 檔案管理局 PDF p.11（楊卓成）                        | 本機沒有 PDF 文字抽取工具，WebFetch 也只讀到圖片串流，**這條沒能直接讀到原文**。改用旁證：zh.wikipedia〈國家兩廳院〉寫「整體建築設計由和睦建築師事務所負責」，〈楊卓成〉寫他 1953 年創立和睦，作品列有國家音樂廳與國家戲劇院。事實成立。 |
| #2983 | Commons File:Ozone@2024桃園青年月.jpg                | 攝於 2024-03-10 17:21，作者 桃園市政府新聞聯繫科，著作權人 Taoyuan City Government，授權模板 GWOIA，尺寸 3000×2000。相符。                                                                                                               |
| #2983 | news.tycg.gov.tw/News_Content.aspx?n=5016&s=1258044  | 113-03-10〈桃園青年月系列活動登場〉，「青年嘉年華」，原文「男團OZONE接力開唱」，相符。                                                                                                                                                   |

## 譯文 provenance 與 stale 盤點（規則 G）

hash 用 main 樹的 `scripts/tools/lang-sync/status.py` 的 `body_hash`／`body_hash_pure` 對 git blob 計算（沒有用 PR 內程式）。

- **#2974 台積電**：zh 在 main 上是 `fea6448221`，contentHash 是 `f77c4bf0f577f487`，等於 main 上 de/es/fr/ja/ru/vi 六份的 source hash，也就是這六份目前是 fresh。PR 把這六份 bump 成 `db1c512e6`／`ea4f51e59288c51a`／body `e716691d15fd1868`，經驗算等於 PR 版 zh 的 hash，正確。`db1c512e64` 是 PR 自己的 commit，repo 用 merge commit 合併（例如 #2968、#2975），所以合併後在 main 上找得到。**合併時不要 squash**，否則 sha 會懸空。
  - 另外六份 ar/en/hi/id/ko/pt 在 main 上本來就是 `b1a5fea00`（hash `0052f66a…`），比 zh 舊一版，原本就是 stale。PR 只改了這段，沒有 bump provenance，做法正確，合併後仍然是 stale。這六份還缺 `fea6448221` 那一版 zh 的勘誤：張忠謀 52／55 歲、77 歲回鍋、N2 2025Q4 量產、[^36][^37]，要等 babel 重翻。
  - 合併後新變 stale 的檔：0。
- **#2973 彭明敏**：12 份譯文在 main 上都是 `682ac0eca2`（等於 zh 最新 commit），hash `f998e826…` 等於 zh 現值，完全 fresh。PR 把 12 份全部 bump 成 `58692dd62e`／`27b10e17837a31bd`／body `7395a9cbba3df14e`，經驗算等於 PR 版 zh 的 hash，正確。合併後新變 stale 的檔：0。同樣不要 squash。
- **#2980 呂泉生**：main 上沒有任何 `translatedFrom: People/呂泉生.md` 的譯文，`_slug-map.json` 也沒有這篇。不會產生 stale 譯文，不需要 bump。
- **#2983 林佳辰**：10 份譯文（ar/de/en/es/fr/hi/id/ja/ko/pt `lin-chia-chen-singer.md`）在 main 上都是 `19ed30a279`／`11fc2d2ddbeac051`，等於 zh 現值，完全 fresh。PR 沒有動譯文，合併後 zh hash 會變成 `4a574a082cebf5f4`（body `4ffdf0aadf293922`），這 10 份會全部轉成 stale。**這次不該用 bump 處理**：10 份譯文的 frontmatter 都還是錯誤的 `imageSource: …Taiwan.nch.ntnu.apo-hsu.2005-10a.altonthompson.jpg`，[^10] 也一樣錯。bump 等於把錯誤標成 fresh。見 Q2。

## NEEDS-FIX

無擋合併的問題。

### #2983 的合併後修補（MERGE-THEN-HEAL 的具體內容）

- **檔案**：knowledge/{ar,de,en,es,fr,hi,id,ja,ko,pt}/People/lin-chia-chen-singer.md
- **修法**：三處跟 zh 對齊。
  1. frontmatter `imageSource:` 改成 `'https://commons.wikimedia.org/wiki/File:Ozone%402024%E6%A1%83%E5%9C%92%E9%9D%92%E5%B9%B4%E6%9C%88.jpg'`
  2. `imageCredit:` 改成和 zh 相同的「桃園市政府（著作權人）／桃園市政府新聞聯繫科（作者）」，或該語言的對應譯法
  3. [^10] 定義改指 Ozone 檔案頁
- **依據**：上方 Commons 與桃園市府新聞稿的原文。
- **路徑選擇**：見 Q2。

## 不擋合併的建議（可選）

- **#2980 圖片來源段**（PR 版 zh L170）：檔案管理局 PDF 連結是一個獨立的 `[…](…)。` 句子，前面沒有引導語，讀起來像漏了幾個字。可以改成「建築設計者見[檔案管理局〈國家文化藝術殿堂：兩廳院的落成〉，PDF 第 11 頁](…)。」這純屬文字潤飾，不需要回頭麻煩作者。
- **#2983 授權欄一致性**：`imageLicense` 仍是 `'Attribution'`，但 Commons 模板是 GWOIA，和 #2973 是同一類授權。#2973 已經把同類照片改成 `'政府網站資料開放宣告（需標示來源）'`，林佳辰維持原值會讓兩篇標法不一致。PR 內文也說圖庫仍排除這張圖。要不要比照，見 Q3。

## 要派工的人決定的題目

### Q1：#2974、#2973 自帶 provenance bump，合併方式要不要固定用 merge commit？

事實：兩支 PR 寫進譯文的 sourceCommitSha（`db1c512e6`、`58692dd62e`）都是 PR 分支上的 commit。用 merge commit 合併，這兩個 sha 會進 main。用 squash 合併，這兩個 sha 會在 main 上找不到，lang-sync 也會解析不到。

選項：

- A. 用 merge commit（`gh pr merge N --merge --match-head-commit <sha>`）
- B. squash 之後再補 bump

**建議 A**。repo 近期都是這樣合併的，例如 #2968、#2975。

### Q2：#2983 合併後，10 份林佳辰譯文帶著同一個錯誤圖源，要怎麼處理？

事實：

- 10 份譯文目前是 fresh，但 imageSource 和 [^10] 都指向錯的照片（2005 國家音樂廳 Apo Hsu）。這是 zh 舊錯誤翻譯過去的結果。
- 合併後 10 份會變 stale，babel 會排進重翻。
- 但 `reports/babel/fail-memo.json` 顯示林佳辰各語過去已經失敗多次：en 7、ja 4、es 2、hi 2、ar 1、pt 1。重翻可能拖很久，錯的圖源在這段期間會繼續掛在線上。

選項：

- A. 合併後由維護者手動修 10 份的三個欄位（imageSource／imageCredit／[^10]）。修完確認譯文和新 zh 的差異只剩這三處，再用 `bump-source-sha.py` bump 到合併後的 zh commit。
- B. 不手動修，等 babel 重翻。
- C. 請作者在 PR 內補 10 份譯文後再合併。

**建議 A**。這是授權標示錯誤，屬於應該盡快修的類型。這三處是機械替換，不涉及正文。B 有 babel 長期失敗的實證風險。C 會讓一支本身正確的 zh 修正卡住。

注意：zh 版還改了圖說和「圖片來源」段（刪掉 Apo Hsu 那張，改成三條清單），所以譯文的圖片來源段也有同樣的舊敘述。A 方案若要讓 bump 誠實，圖片來源段也要一起改。如果不想手動改這麼多，折衷做法是只修 frontmatter 的 imageSource／imageCredit 和 [^10]，不 bump，讓 babel 之後重翻其餘部分。

### Q3：#2983 的 `imageLicense: 'Attribution'` 要不要比照 #2973 改成「政府網站資料開放宣告（需標示來源）」？

事實：兩張照片的 Commons 模板都是 GWOIA，main 上還有 39 檔 `imageLicense: 'Attribution'`，其中多半可能也是 GWOIA。

選項：

- A. 這次順手只改林佳辰
- B. 另開一張單，盤點 39 檔，逐一核對 Commons 模板後再統一處理
- C. 維持現狀

**建議 B**，林佳辰併入 B 一起處理。逐張核對授權模板是需要查證的工作，不適合合併後順手改。

## 順手發現的既有問題（不在這些 PR 的修改範圍）

- knowledge/es/People/peng-ming-min.md L56 與 knowledge/id/People/peng-ming-min.md L56、L71：圖說開頭是 `_ mayo…`／`_ Mei…`／`_ 1954…`，底線後面多一個空格，Markdown 斜體不會生效。這是 main 上本來就有的問題，PR 沿用沒有改。修法是刪掉那個空格。
- 台積電 ar/en/hi/id/ko/pt 六份譯文已經落後 zh 一版，還帶著張忠謀年齡（54／56 歲）與 N2 時程的舊錯誤。fail-memo 顯示台積電重翻多次失敗：ko 14、es 7、en 2、de 2、ja 1、ru 1。建議列入 babel 弱點清單，或改走人工翻譯。

## LESSONS 候選

1. **zh 改圖片授權的 PR，stale 譯文不一定該 bump**。#2891 那類「只修連結」可以用 hash 等式證明 bump 安全。但當 zh 修的是 frontmatter 的事實錯誤（例如 imageSource 指錯照片），譯文的 frontmatter 裡是同一個錯誤。這時 bump 等於把錯誤標成 fresh。判準：bump 之前，先確認 zh 這次的修改在譯文那一側是不是「已經一致」。
2. **帶 provenance bump 的投稿 PR 一律用 merge commit 合併**。sourceCommitSha 指向 PR 分支上的 commit，squash 之後會懸空。可以考慮在 MAINTAINER-PIPELINE §合併段明寫這條，或讓 check-translation 在 sourceCommitSha 不是 base 祖先時提示。
