# atom-provenance 全庫量測

> 產生：2026-12-19 01:24 +0800（HEAD `de90517d8a`）。腳本：`reports/research/2026-12/writing-loop/tools/atom_provenance_sweep.py`。
> 外掛：`scripts/tools/lib/article_health/checks/atom_provenance.py`；判準：`scripts/tools/lib/article_health/atom_provenance_lib.py`。
> 參數：前後窗口 90 字、AP2 共同二字組門檻 4、引語至少 8 個中文字且帶腳註。
> 量法：直接呼叫 `analyze()`（外掛 check() 包的同一支），不經 check()，所以每篇的數字沒有被「最多回報 15 條」截斷。

## 範圍

- zh-TW 文章（同 `article-health --all`：`knowledge/<分類>/*.md`，不含翻譯目錄與 `_` 開頭）：1455 篇
- frontmatter 有 `researchReport`：227 篇
- 報告檔存在、實際量到：**209 篇**（報告檔不存在 18 篇，外掛對這些安靜跳過）

對帳：量測前用 shell 迴圈粗數是 228 個檔有 `researchReport:` 這一行、208 篇報告存在。差異都查清了：`knowledge/People/林爽文.md` 那一行是空值（loader 讀成空，不算有欄位，228 → 227）；`knowledge/Culture/Shopping Design.md` 檔名含空白，被 shell 迴圈切成兩段而漏數（208 → 209）。本表的 209 篇用 article-health 的 loader 解析 frontmatter，以這裡為準。

報告檔不存在的：

- knowledge/Culture/光華雜誌.md → `reports/research/2026-08/台灣光華雜誌.md`
- knowledge/Culture/台灣手語.md → `reports/research/2026-08/台灣手語.md`
- knowledge/Culture/台灣漆器.md → `reports/research/2026-08/台灣漆器.md`
- knowledge/Culture/國家圖書館.md → `reports/research/2026-08/國家圖書館與出版記憶.md`
- knowledge/Culture/誠品書店.md → `reports/research/2026-08/eslite-bookstore-cultural-landmark.md`
- knowledge/Culture/貓眼石.md → `reports/research/2026-08/taiwan-cat-eye-research.md`
- knowledge/Culture/高雄港.md → `reports/research/2026-08/高雄港：一座港口如何把打狗、哈瑪星與工業城市連在一起.md`
- knowledge/Economy/造紙.md → `reports/research/2026-08/台灣造紙.md`
- knowledge/Food/豆花.md → `reports/research/2026-08/豆花：從三輪車叫賣到一碗黃豆的地方選擇.md`
- knowledge/History/九二一集集地震.md → `reports/research/2026-08/921集集大地震.md`
- knowledge/History/台灣盜版史.md → `reports/research/2026-08/pirate-kingdom-tsmc-trust.md`
- knowledge/History/台灣糖業鐵路.md → `reports/research/2026-08/taiwan-sugar-railways.md`
- knowledge/People/張峻.md → `reports/research/2026-11/張峻.md`
- knowledge/People/彎彎.md → `彎彎`
- knowledge/People/施振榮.md → `施振榮`
- knowledge/People/楊德昌.md → `楊德昌`
- knowledge/People/蔡培火.md → `reports/research/2026-08/蔡培火：把臺語寫成公共問題的人.md`
- knowledge/Society/水道頭.md → `reports/research/2026-08/水道頭.md`

## 總量

- 原子總數：34580（年份 11992、數字 19537、引語 3051）
- AP1 孤兒候選：2255 條，佔原子 6.5%（年份 615、數字 999、引語 641）
- AP2 錯綁候選：7043 條，佔原子 20.4%（年份 2360、數字 4683；引語不判 AP2）
- 一條都沒命中的文章：0 / 209 篇；原子數為 0 的文章：0 篇（不列入下方命中率分布）

## 每篇命中率分布（命中數 ÷ 該篇原子總數，原子數 > 0 的 209 篇）

|     | 中位數 | P90   | 最大  |
| --- | ------ | ----- | ----- |
| AP1 | 4.1%   | 17.2% | 68.7% |
| AP2 | 19.4%  | 36.5% | 58.3% |

P90 用最近秩法（排序後取第 ⌈0.9n⌉ 個）。

### AP1 命中率最高的十篇

| #   | 文章                                           | 原子 | AP1 | 命中率 |
| --- | ---------------------------------------------- | ---- | --- | ------ |
| 1   | knowledge/People/黃仁勳.md                     | 99   | 68  | 68.7%  |
| 2   | knowledge/Food/台灣美食總覽.md                 | 210  | 106 | 50.5%  |
| 3   | knowledge/History/台灣島史觀.md                | 22   | 10  | 45.5%  |
| 4   | knowledge/Economy/經濟奇蹟.md                  | 112  | 49  | 43.8%  |
| 5   | knowledge/Geography/艋舺.md                    | 233  | 92  | 39.5%  |
| 6   | knowledge/Music/大港開唱.md                    | 19   | 7   | 36.8%  |
| 7   | knowledge/History/台灣鐵道史.md                | 134  | 48  | 35.8%  |
| 8   | knowledge/Technology/台灣的電力與半導體.md     | 14   | 5   | 35.7%  |
| 9   | knowledge/Geography/四四南村.md                | 148  | 52  | 35.1%  |
| 10  | knowledge/Technology/半導體用水與台灣水資源.md | 6    | 2   | 33.3%  |

### AP2 命中率最高的十篇

| #   | 文章                                     | 原子 | AP2 | 命中率 |
| --- | ---------------------------------------- | ---- | --- | ------ |
| 1   | knowledge/About/taiwan-md.md             | 84   | 49  | 58.3%  |
| 2   | knowledge/Art/紀柏豪.md                  | 148  | 83  | 56.1%  |
| 3   | knowledge/People/吳哲宇.md               | 127  | 69  | 54.3%  |
| 4   | knowledge/Economy/台灣股市與資本市場.md  | 208  | 105 | 50.5%  |
| 5   | knowledge/Art/謝德慶.md                  | 120  | 54  | 45.0%  |
| 6   | knowledge/Economy/經濟奇蹟.md            | 112  | 50  | 44.6%  |
| 7   | knowledge/People/鄭愁予.md               | 133  | 58  | 43.6%  |
| 8   | knowledge/People/魏如萱.md               | 156  | 67  | 43.0%  |
| 9   | knowledge/Nature/梅雨.md                 | 94   | 40  | 42.5%  |
| 10  | knowledge/Technology/AI供應鏈海外設廠.md | 12   | 5   | 41.7%  |

這些數字是「候選」的量，不是錯誤率：60 條抽樣（`atom-provenance-sample.md`）判讀完之前，不知道其中多少是真問題。

## 已知答案檢驗：〈吳濁流〉查核前舊版

版本：`git show 66609dd54a^:knowledge/People/吳濁流.md`。已知錯誤三處：「紅色的夢魘」（副標，來源沒有）、「二十一年」（教職年資，來源沒有）、「1968 年完稿」（來源是 1967 年底完稿、1968 連載）。

**無法檢驗。** 這個版本的 frontmatter 沒有 `researchReport` 欄位，外掛對它會安靜跳過，沒有報告可比。依指示不另找替代報告。

（三處錯誤在這個版本裡的位置：「紅色的夢魘」→ 原文「紅色的夢魘」L85、「二十一年」→ 原文「二十一年」L3,36,61,65、「1968 年完稿」→ 原文「1968 年起筆完稿」L81。）

## 限制與沒量的

- **準確度沒有量。** AP1／AP2 是候選；真問題佔多少要等 60 條抽樣判讀。漏抓率（文章有錯、儀器沒標）也沒有量。
- **報告越像文章，量到越少。** 有些研究報告裡放了投影藍圖、段落草稿或原子查核表，文章的數字會對到報告裡自己的草稿，AP1／AP2 都不會出現。
- **比對是寬鬆的（沿用原型）。** 報告裡的網址、日期、腳註編號裡的數字都算「找得到」；萬／億倍率雙向互通，「兩萬」也對得到任何一個裸的 2。量到的效果見下方「數字原子細分」。
- **tw-\* 資料圖表不量。** 依規格排除 code fence，tw-stat／tw-timeline 這類區塊裡的數字一個都沒抽。
- **引語跟 quote-fidelity 重疊。** 帶腳註的引語 quote-fidelity（QF1，WARN）已經在比；這裡的引語 AP1 是同一件事的 INFO 版，規則略寬（≥ 8 字、腳註在同一句內即可）。引語比對只去標點與空白，不做異體字摺疊（台／臺、裏／裡算不同字）。
- **中文數字的字詞誤抽。** 單字中文數字＋量詞（五月天的「五月」、八家將的「八家」）仍會被抽成數字原子；這類原子落在哪一桶，見下方「數字原子細分」的第三列（那一列也含真的「三人」「五月」）。
- **閘門狀態。** pre-commit／ci-deploy／dashboard 三個 profile 已在 config 關掉；release-pr（`--check=atom-provenance` 的預設 profile）會跑，不帶 `--check` 的 release-pr 全跑也會多出這些 INFO 行。
- **EDITORIAL_REF 指向未進版控的資料夾。** 外掛的 `EDITORIAL_REF` 是 `reports/research/2026-12/writing-loop/PROTOCOL.md`，這個資料夾目前在 git 是 untracked；外掛上線前它得一起 commit，或改指其他文件。
- **跟原型的差異**（完整清單在判準檔檔頭）：原地遮罩保留行號；附錄區段遮到下一個非附錄 h2 為止（原型截到檔尾）；`.has()` 接受的每條路徑都記位置（原型的中文數字串、民國換算、萬億倍率在 `.near()` 沒有位置，必判錯綁）；引語原子要有同句腳註；「萬一」「千萬別」這類成語與單字「零」＋量詞不算數字；「N 成」對得到 N×10；比對窗口以整段數字為中心。這些改動會改變原子數與命中數，本表的數字不能直接跟原型 `draft_atom_check.py` 的輸出比。
- **超出規格的排除（可撤）。** 規格只列「圖片行」；這裡另外遮掉緊跟在圖片行後的圖說行（`_…_`、`*…*`、「圖片來源…」）與全站模板標籤「30 秒概覽」。理由是圖說多半寫拍攝年份、重製版年份、授權版本，不是研究報告的事實。要撤掉就刪判準檔的 `_CAPTION_LINE_RX`／`_OVERVIEW_LABEL_RX` 兩段。

## 數字原子細分（只看 num，不含年份與引語）

| 類別                                    | 原子  | ok    | AP1   | AP2   |
| --------------------------------------- | ----- | ----- | ----- | ----- |
| 數值 < 100                              | 15374 | 71.8% | 3.1%  | 25.2% |
| 數值 ≥ 100                              | 4163  | 67.7% | 12.7% | 19.6% |
| 單字中文數字＋量詞（三人、五月、八家⋯） | 3217  | 69.4% | 0.1%  | 30.4% |

第三列是第一列的子集，用正則認單字中文數字，不分辨「五月」是月份還是團名。
