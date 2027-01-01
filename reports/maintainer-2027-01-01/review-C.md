# Review-C：aiwlulu 多語修正 PR（4 支）＋ 兩支新譯文 PR（#2993 ko、#3046 hi）

> 唯讀審核分身，2027-01-01。基準是 origin/main `78110ade54`（fetch 於審核當下）。本機 main 比 origin 多 12 個 babel 未推 commit，其中只有 `de/Geography/sun-moon-lake.md` 是本組相關檔，而且不在任何 PR 內，其餘本組檔案本機與 origin 相同。
> `pr-safety-check.py`：#3040 #3041 #3042 #3044 #3046 都 exit 0，只動內容檔；**#2993 ⛔**（動到 `knowledge/_translations.json`），所以只用 `gh pr diff` 讀，ko 譯文是從 diff 的 `+` 行還原到 /tmp/rev-C 再量，沒有 fetch 它的 blob。本組沒有執行任何 PR 內的程式。
> 六支都是 MERGEABLE / CLEAN、maintainerCanModify=true、非 draft，assignee=frank890417。CI 四項（review / frontmatter-gate / submission-standard / check-translation）全 SUCCESS。PR 內文和留言都沒有指令注入文字，六支都沒有留言。
> 量測方式：PR 檔先帶進 main 樹，兩把 article-health 都跑，量完 `git checkout --` 或 rm 還原，事後 `git status` 確認乾淨。`self-citation-check --pr` 六支都是 0 條站內出處。

## 總表

| PR | 結論 | headRefOid | 一句理由 | CI | ci-deploy | pre-commit | 維護者可推修補 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #3040 珍奶全球化 es/id/ja | MERGE-READY | 2b470f93438988d5a64558c85456f83eb4101eba | id 版把日出茶太誤寫成 Sharetea、又把歇腳亭寫成音譯「Xieja Ting」，這支全部改回正確品牌。三語的表頭「海外規模」改成「全球規模」，跟 main 9dd76a7e35 的 zh 修補一致。provenance bump 到 9dd76a7e35，hash 經驗算正確；ja 原本 content/body 兩個 hash 填反，這次也一併修正了 | 4/4 pass | 3 檔 hard=0 warn=0 | 3 檔 hard=0（ja、id 各 1 個 description 長度 warn，是舊有的） | 無 |
| #3041 vi 石虎 | MERGE-READY | 152d1ffd2c5d35f508ad17cb45a06b3abb685947 | 把全篇「hổ vằn」（虎）改成「mèo rừng」，補上學名。zh 0471d07ff→589151f818 的三處實質改動（路殺 146 件、犬殺 55/33/14/42%、腳註 2/5/延伸閱讀換源）都有照譯，bump 到 zh 最新版，hash 正確 | 4/4 pass | hard=0 warn=0 | hard=0 warn=0 | 無 |
| #3042 日月潭 11 語 | MERGE-READY | e6b316f8200b2d48d1711f9d10872a7d28c50f79 | 只改 11 語的 description，把「世界最大」改成「台灣最大抽蓄系統的上池」，跟 main 77814eb531 的 zh 改法（全台最大）一致。正文裡其餘「世界最大」指的是萬人泳渡，是正確的 | 4/4 pass | 11 檔 hard=0 warn=0 | 11 檔 hard=0 warn=0 | 無（provenance 刻意不 bump，見 §3042） |
| #3044 vi 穿山甲 | MERGE-READY | bd9a57f6d3142899f294cdfe76101db4f99c34f2 | 把 73 處「tê giác」（犀牛）改成「tê tê」，IUCN 分級改成 3 CR / 3 EN / 2 VU，孫敬閔職稱改成 trợ lý giáo sư（屏科大頁面確實寫助理教授），桃園地名與 [^5]/[^6] 的歸屬也修正了。provenance 照實留在 be13f045（譯文仍是舊版） | 4/4 pass | hard=0 warn=0 | hard=0 warn=0 | 無 |
| #2993 ko 珍奶全球化（新譯） | MERGE-THEN-HEAL | 2db391c5f425dabe521280a72730ec7803ab200d | main 上沒有 ko 機器譯文，也沒有衝突。品牌都寫對（차타임 / 쉐어티），台灣用 타이완（符合 TRANSLATION-PIPELINE 的 NIKL 用法），ratio 1.46，章節、腳註、URL 數與 zh 一致（7/13/13）。唯一的缺點是照的母稿是 992850ce96，少了 9dd76a7e35 那一格表頭修正 | 4/4 pass | hard=0 warn=0 | hard=0（description 長度 warn 1） | 見下方 heal |
| #3046 hi 外貿協會（新譯） | MERGE-THEN-HEAL | 09fea6f791b3637a50070115ce9b73cd21e64d15 | main 與本機都沒有 hi/Economy/taitra.md。母稿 0f09bfd362 就是 zh 最新，sourceContentHash 也正確。ratio 2.40，章節、腳註、URL 數與 zh 一致（10/13/13），主權詞沒有問題。有兩個小修補 | 4/4 pass | hard=0 warn=0 | hard=0 warn=0 | 見下方 heal |

## 合併順序／衝突

- 六支 PR 之間**沒有重疊的檔案**：#3040 動 es/id/ja 的 bubble-tea-goes-global，#2993 動 ko 的同篇加 `_translations.json`，其餘各動各的檔。
- 建議順序：**#3040 → #2993 → 對 #2993 做 heal**。順序本身不影響合併，但 heal 要在 #2993 合併後做，這樣四語就能同時對齊 9dd76a7e35。
- 要小心 `_translations.json`：#2993 改了它，而 babel 每一批 commit 也都會重生這個檔。現在是 CLEAN，但 babel 推一批之後可能就變成衝突。衝突時的處置：合併後跑 `python3 scripts/tools/sync-translations-json.py` 重生即可（這個檔是 derived cache，SSOT 是 frontmatter 的 translatedFrom）。
- babel 撞車風險低：`babel-dispatch.py` 有 `contributor_guard.open_pr_block`，open PR 的目標檔不會被派工，所以 PR 開著時 babel 不會生出 ko 珍奶全球化或 hi taitra。

## MERGE-THEN-HEAL 具體內容

### #2993 ko/Food/bubble-tea-goes-global.md

1. L40 表頭 `| 브랜드 | 해외 규모 | 운영 주체 |` 改成 `세계 규모`。依據：zh 9dd76a7e35 把「海外規模」改成「全球規模」（issue #2999），#3040 對 ja 用「世界規模」、es 用「Escala mundial」、id 用「Skala global」。
2. frontmatter 改成 `sourceCommitSha: '9dd76a7e35'`、`sourceContentHash: 'sha256:efbafa3e1d0106b0'`、`sourceBodyHash: 'sha256:6cc8d1d7c4af6f3b'`。依據：用 `status.py` 的 body_hash / body_hash_pure 對 zh@9dd76a7e35 驗算過，與 #3040 填的值相同。992850ce96→9dd76a7e35 的 zh diff 只有那一格表頭（1 行），所以 bump 是安全的。
3. 可以順手做、不做也行：`curation: incubating` 已經有了，不用動。

### #3046 hi/Economy/taitra.md

1. L121 `[^10]: [经济日报: 貿協三策略帶台廠鏈結海外]` 改成 `[經濟日報：…]`。依據：zh 母稿 L117 寫的是繁體「經濟日報」，hi 版混進了簡體字形。
2. frontmatter 補一行 `sourceBodyHash: 'sha256:d6888eee7d990965'`（對 zh@0f09bfd362 驗算過，與 en/Economy/taitra.md 的值一致）。
3. 合併後跑 `python3 scripts/tools/sync-translations-json.py`，補上 `"hi/Economy/taitra.md": "Economy/外貿協會.md"`。這支 PR 沒改 `_translations.json`，而 pre-push 會跑 `--check`。

## 各 PR 筆記

### #3040（issue #2999 / main 9dd76a7e35）

- (a) 跟 main 重疊嗎：9dd76a7e35 只改 zh 母稿的表頭，沒有動任何譯文，所以沒有衝突。(b) 改法一致：三語表頭都改成「全球／世界規模」。(c) 沒有被 main 覆蓋：id 的品牌錯植是譯文獨有的錯，main 沒修過。
- 腳註抽查：自由財經 4915123 原文寫「日出茶太（Chatime）已揮軍全球63個國家及地區，開出1400家分店……印尼，已開出420家……馬來西亞45家」，跟 id 改正後的每個數字都對得上。中時 20180706001212-260410 回 200，標題是「捍衛日出茶太品牌」，可以確認馬來西亞糾紛的當事人是日出茶太。
- 翻譯 provenance：zh 最新是 9dd76a7e35，三語合併後都是 fresh。#2993 的 ko 要另外 heal，見上方。

### #3041

- vi 以 mèo rừng 為主名，首次出現時附 mèo báo。依據是 PR 附的越南 NBCA 名錄，兩種叫法都常見，可以接受。
- 腳註抽查：聯合報 9550978 原文寫「55隻石虎……確認死亡高達33隻……犬攻擊與疑似犬攻擊共14隻，占死亡隻數的42%」，相符。中央社 202201040163 原文寫「2019年為31件、2020年共17件、2021年共25件」，加上自由時報 2022 年 31 件、2023 年 42 件，合計 146 件，相符。窩窩 1836-dogkill04 回 200。
- 經驗算，新的 hash（a8090d23c6700890 / caaca4243210dc49）等於 zh 最新 589151f818。

### #3042（issue #3025 / main 77814eb531）

- (a) 沒有衝突：77814eb531 只改 zh，沒動譯文。(b) 改法一致，而且譯文的措辭（upper reservoir / 上池）比 zh 的「電池」更精確。IHA 頁面（200）確認世界最大的是中國豐寧。台電 EP162.pdf 對 curl 回 403，沒能抓到原文，靠 issue #3025 和 main 的修補當旁證。(c) 沒有被 main 覆蓋，main 上 11 語的 description 仍寫「世界最大」。
- **provenance 刻意不 bump 是對的**：11 份譯文都是 `be13f045`，而 zh 在 77814eb531 除了 description，還改了藍鼎元引文和 [^14]/[^17] 換源。這些是正文的實質改動，譯文確實 stale，應該留給 babel 重翻。babel 重翻時會拿新版 zh，description 也會是「台灣最大」，跟這支 PR 的改法不衝突。
- de 不在 PR 內：PR 說德語原本就寫台灣最大。本機還有一個未推的 babel commit 正在重翻 de，跟這支無關。

### #3044

- 腳註抽查：屏科大 msun profile（200）寫「孫敬閔 助理教授」，相符。twreporter pangolins-breed-experience-in-taiwan 回 200。pangolinsg.org 對 curl 回 403（擋爬蟲），3 CR / 3 EN / 2 VU 是 IUCN 2019 的公開分級，跟我的認知一致。
- provenance 留在 be13f045，而 zh 最新是 b77a02cfde（12/24–12/27 大改過），所以這份譯文仍然 stale，babel 之後會整篇重翻、蓋掉這次的修正。這支 PR 仍值得合：在重翻之前，站上不會再把穿山甲寫成犀牛。見 Q2。
- 小地方，不擋：VU 的越文 PR 寫「Sắp nguy cấp」，越南紅皮書慣用「Sẽ nguy cấp」，兩種都看得到。

### #2993

- 這是新檔，main 上沒有 ko 機器譯文，所以不用二選一。
- PR 內文自己提了兩點不一致：(1) ko〈珍珠奶茶〉（bubble-tea.md）把日出茶太寫成 일출차태，這篇寫 차타임；(2) 名間的標題寫法不同。這兩點不擋合併，見 Q3。
- 非母語者用 AI 翻譯，PR 也照實標了「尚未母語校對」。frontmatter 裡有註解行，frontmatter-gate 通過。

### #3046

- hi 用 विदेश व्यापार संघ 對應「外貿協會」，正文保留 TAITRA。全文提到「中國」的三處都是在講 CETRA 改名和價格競爭的脈絡，沒有把台灣矮化成中國一部分的用語。
- 腳註抽查：Taipei Times 2003086583 原文寫「officially changed its title to the Taiwan External Trade Development Council (TAITRA)……nothing to do with politics」，相符。經濟日報 9268490 回 200，中央社 435843 回 200。

## 要派工的人決定的題目

### Q1：#2993 的 ko 表頭與 provenance，由維護者合併後 heal（建議），還是請投稿者補？

- A. 先合併，再由維護者推上方的 heal 兩行（建議）。這是一格表頭加三個 hash 的機械修補，hash 已驗算過。
- B. 請 mendysmile 自己補：要等對方，而且對方是學習者，不一定熟 provenance 欄位。
- **建議 A**。

### Q2：#3044（以及同樣情況的 #3042）合併後，babel 整篇重翻會不會把人工修過的物種名又翻錯？

- 事實：vi 穿山甲是 stale 的，babel 重翻時不會看舊譯文，穿山甲有可能又被譯成 tê giác。
- 選項：A. 不管它，靠 babel 的品質閘門；B. 在 vi 的 per-language 術語表加上「穿山甲＝tê tê、石虎＝mèo rừng（不是 hổ）」；C. 重翻後由 review 班抽查。
- **建議 B＋C**：術語表是一次性的小改動，可以擋住同一類錯誤再發生。

### Q3：ko 的「日出茶太」要統一成 차타임 還是 일출차태？

- 차타임 是品牌在韓國實際使用的名稱，일출차태 只是漢字直讀。**建議統一成 차타임**，另開小修 issue 改 ko/Food/bubble-tea.md，不擋 #2993。

## LESSONS 候選

1. **同一個 zh 小修，會讓「正在 PR 裡的譯文」跟著過期**：#2993 是 12/31 02:34 照 992850ce96 送的，同一天 14:50 main 修了表頭。PR 開著的期間，母稿每改一次，合併時都要 heal 一次。或許可以讓 check-translation 在「PR 的 sourceCommitSha 不等於 zh 最新 commit」時給 warn，並列出 zh 在兩個版本之間的 diff 行數。
2. **只修一個句子的 PR 要說清楚 provenance 為什麼不 bump**：#3042 / #3044 刻意不 bump，因為 zh 正文也變了，bump 會把 stale 的譯文偽裝成 fresh。aiwlulu 在 PR 內文都有寫明，這是值得推廣的寫法。反過來，#3041 真的整篇對齊了 zh 才 bump。這三支可以當正反示範放進 CONTRIBUTING。
3. **AI 翻譯在腳註媒體名稱上容易混進簡體字形**（#3046 的「经济日报」）。cjk-body-simplified-check 目前只掃 ja/ko，非 CJK 語言（hi/vi/id 等）的腳註標題裡的中文沒人檢查。可以考慮讓它也掃非 CJK 語言檔裡的漢字片段。
