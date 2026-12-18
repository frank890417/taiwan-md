# 02 譯文全庫存量普查（用既有檢查器量）

- 量測時間：2026-12-19 00:53 起（+0800）
- 量測對象：開工時工作樹 `HEAD = ca53230ec2`；量到一半分支上又多了 `7154e74d85`（另一個 session 加的報告）。這兩個 commit 都只動 `reports/`，`git diff --quiet de90517d8a HEAD -- knowledge scripts src` 確認零差異，所以所有讀數等同基準 `de90517d8a`。
- 原始輸出：`reports/pipeline-overhaul-2026-12-19/notes/raw/`
- 規則：全程唯讀。沒有 commit、沒有動 `knowledge/`。會寫檔的旗標一律沒用，包括 `--requeue`、`--fix-split`、`--rebuild`、`--commit`。status.py 預設會寫檔，加了 `--no-write`；cross-lang-audit 預設會寫檔，用 `--out` 導到 raw/；sync-translations-json 裸跑會寫檔，只用 `--check`。
- 抽驗亂數種子：`20261219`，一律跨語言分層抽，不挑命中最多的檔。

## 分母

- 譯文語言目錄是 **12 個**，不是 13 個：en ja ko es fr de vi id pt ru ar hi。任務方說的「13 語」應該是把中文算進去。
- 譯文 .md 共 **15,818 份**。其中各語 Hub（`_` 開頭）122 份，一般文章 15,696 份。
- 各語檔數：en 1,322／ja 1,310／ko 1,321／es 1,320／fr 1,315／de 1,323／vi 1,318／id 1,321／pt 1,324／ru 1,308／ar 1,313／hi 1,323。
- `_translations.json` 有 15,706 筆。跟 15,818 差 112 份，剛好是沒登記的 Hub。
- 中文原文：分類資料夾內 1,467 份，其中 Hub 14 份、一般文章 1,453 份；另有 `knowledge/resources/` 2 份。status.py 的分母是 1,455，也就是 1,453 加 resources 的 2 份。
- 「約 15,700」對得上 `_translations.json` 的 15,706；實際檔數是 15,818。

（總表在全部量完後補在最上面）

---

## A. 整章不見（section-parity-check.py）

**指令**：`python3 scripts/tools/lang-sync/section-parity-check.py --lang <l> --tsv`，12 語逐一跑，每語 1–5 秒。
原始輸出在 `raw/A-section-parity.tsv`（欄位：語言、路徑、中文節數、譯文節數、少幾節、機器或人寫）和 `raw/A-section-parity.stderr`。

**工具自己宣稱的判準**：數 `## ` 二級標題，譯文比中文少就列出來。Hub 頁跳過，人寫的譯文標 HUMAN。工具不判斷內容在不在，只數標題。

**讀數**

- 全庫 **242 份**（機器譯文 237、人寫 5）。實掃 15,696 份非 Hub 譯文。
- 少一節 219 份，全部是機器譯文。少兩節以上 23 份。
- 各語言：id 38、ar 35、ja 28、hi 28、vi 20、de 19、es 16、pt 14、en 14、ru 11、fr 11、ko 8。
- 跟 #113（2026-10-23）同口徑比：「機器譯文、不含 Hub」當時 326 份（少一節 321、兩節以上 5），現在 237 份（少一節 219、兩節以上 18）。
- 跟 status.py 交叉：少一節的 219 份裡，**209 份 status.py 判 fresh**、8 份判 metadata-stale、2 份判 stale。產線不會再碰它們。少兩節以上的 23 份**全部已經是 stale**。它們集中在中文已經大改的篇：〈蔣萬安〉少 10–11 節 × 9 語、〈沈伯洋〉少 9–11 節 × 9 語。這些是「中文長大了、譯文還是舊版」，不是翻譯時漏章，本來就在重翻佇列裡。

**抽驗**：從少一節的 219 份分層抽 10 份，每語最多一份。逐份對照中文的 `##`／`###` 標題，再用該章的關鍵句去譯文裡找。

| #   | 檔案                                                                      | 中文少掉的那章               | 判定                                                        |
| --- | ------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------------------- |
| 1   | knowledge/en/Food/taiwanese-street-food.md                                | 「相關主題」                 | 標題掉了，連結清單併進 References 底下（第 188 行）         |
| 2   | knowledge/es/Food/cinavu.md                                               | 「貼著米的那層葉子要吃下去」 | 標題掉了，內容併進導言（第 70–79 行）                       |
| 3   | knowledge/ar/Society/taiwan-sports-olympics.md                            | 「收尾：那頂帽子…」          | 標題掉了，王齊麟那段話還在（第 157 行）                     |
| 4   | knowledge/ja/History/taichung-prefectural-hall.md                         | 「修復不是把時間擦掉」       | 標題掉了，2019 國定古蹟那段還在（第 90 行）                 |
| 5   | knowledge/id/Technology/taiwan-vr-metaverse-rise-and-fall.md              | 「倒是有一件事活了下來」     | 標題掉了，內容在（第 152–156 行）                           |
| 6   | knowledge/de/Lifestyle/taiwan-healthcare-and-national-health-insurance.md | 「5.17% 出現了兩次」         | 標題掉了，內容在（第 95–97 行）                             |
| 7   | knowledge/fr/Culture/taiwanese-glove-puppetry-budaixi.md                  | 「延伸閱讀」                 | 標題降成粗體 `**Pour aller plus loin**`（第 78 行），內容在 |
| 8   | knowledge/ru/People/lee-yang-badminton.md                                 | 「參考資料」                 | 標題掉了，30 條腳註都在（第 311 行起）                      |
| 9   | knowledge/ko/People/bernard-tseng.md                                      | 「算不準的代價，誰來付」     | 標題掉了，2025 年 9 月判決那段在（第 119 行）               |
| 10  | knowledge/vi/People/lee-yang-badminton.md                                 | 「參考資料」                 | 標題掉了，30 條腳註都在（第 311 行起）                      |

結果：**正文整章不見 0／10**，**標題掉了但內容還在 10／10**。後者裡有 3 份掉的是篇尾的導覽標題（相關主題、延伸閱讀、參考資料）。

這跟 #113 當時「抽 8 份、7 份整章不見」差很多，所以另外做了一個系統性旁證（`raw/A-section-parity-lineproxy.txt`）。做法是比正文行數：整章不見的話，譯文會少掉那章的行數；只掉標題的話，行數差不多。

- 基準：同語言、沒被列出的譯文，每語抽 40 份，共 480 份。行數差中位數 0，P5 是 -2。
- 少一節的 219 份：行數不少的 159 份，少 1–3 行的 36 份，少 4–9 行的 18 份，少 10 行以上的 6 份。
- 從少 4 行以上的 24 份再看 3 份：
  - knowledge/es/Nature/orchid-island-ecosystem.md：「邊境的壓力」整章不見，觀光、核廢料那幾段都沒了，少 39 行。**真缺**。
  - knowledge/vi/Economy/taiwan-solar-power.md：「以小博大」只剩標題，底下接的是結論那段；「回饋金與灰色地帶」整章不見。**真缺**。
  - knowledge/ko/People/huai-te-indie-singer.md：〈Cazzo〉那章的標題掉了，但內容在（第 335 行）。只掉標題。

**結論**：工具列出的 242 份裡，真正正文整章不見的估計是**十幾到二十多份**，集中在行數少 4 行以上那 24 份，其中已看的 3 份有 2 份是真缺。其餘大多是「`##` 標題被模型吞掉或降成粗體，內容併進上一章」。這仍然是缺陷：目錄、錨點、章節導覽會壞，但讀者不會少讀到內容。#113 的 326 這個數字不能直接當成「326 份缺內容」。

另外順手看到：knowledge/ja/History/taichung-prefectural-hall.md 有一個 `## 一棟建築如何留住矛盾` 標題整句留在中文沒翻。ja 不在 B 族拉丁字母檢查的掃描範圍內，這類缺陷目前沒有工具會叫。

---

## D. frontmatter 壞掉（站上同一個解析器）

**用哪個解析器**：站上文章頁 `src/pages/{lang}/[category]/[slug].astro` 和 `scripts/core/build-search-index.mjs` 等 29 處都用 `gray-matter` 4.0.3，它內含的是 **js-yaml 3.15.2**，不是頂層的 js-yaml 4.3.2。頂層的 `yaml` 套件只用在術語頁。

腳本是 `scratchpad/fm-census.mjs`，用 `createRequire` 載入工作樹的 `node_modules`。每檔解析前先 `clearCache()`。這一步是必要的：gray-matter 在解析**之前**就把輸入字串放進快取，同一段內容第二次解析不會再丟錯，而是回傳空的 `data`。對照組另用頂層 js-yaml 4.3.2 再解一次，那是 Astro content collection 的路徑。

原始輸出：`raw/D-frontmatter-full.json`。

**正控制**：

- `title: 'L'histoire de Taïwan'` 會丟錯 ✅
- `title: Taiwan: an island` 會丟錯 ✅
- `title: 'ok'` 不丟錯 ✅

**讀數**（掃 17,285 份：12 語譯文 15,818 份加中文 1,467 份）

- 解析失敗：**1 份**。
  - knowledge/hi/Technology/taide.md 第 22 行 `duplicated mapping key`：`curation` 寫了兩次，第 14 行 `curation: 'incubating'`、第 21 行 `curation: incubating`。
  - 來自 `2aee6793bd`（2026-12-17 translate(hi): TAIDE）。js-yaml 4 也判失敗，兩版解析器結論一致。
  - 抽驗：只有這 1 份，人工確認是真壞，1／1。
- 沒有 frontmatter：0。
- 解析成功但 `data` 是空的：0。
- title 空、缺、或不是字串：0。description 同樣是 0。date 缺或轉不成日期：0。
- 分類（單引號內未跳脫撇號／冒號／縮排…）：撇號 0、冒號 0、縮排 0、重複鍵 1。

對照：2026-06-04 記憶裡的「129 檔撇號壞掉（fr 118）」已經不存在。

注意：頁面的 `safeMatter` 會吞掉例外並回傳空的 `data`。所以這 1 份在站上是**靜默無標題、無描述**，build 不會報錯。

---

## E. 缺 slug、排不進佇列

**指令**：

- `python3 scripts/tools/slug-gap-check.py`
- 直接呼叫 `babel-preflight.check_slug_registration()`

slug-gap-check 本身就是呼叫這個函式，兩者讀數必然相同。沒有跑整支 babel-preflight.py，因為它會讀 `~/.config/taiwan-md/credentials` 並探測 OpenRouter、ollama、fleet 等外部算力，E 族用不到那些。原始輸出：`raw/E-slug-gap.txt`。

**工具宣稱的判準**：中文檔名、沒有任何語言的譯文、沒登記在 `_slug-map.json`、也不在 `_slug-hold.json` 的母稿。ASCII 檔名的可以自己推出 slug，不算缺。

**讀數**：**0 篇**（slug-gap-check 印 ✅；函式回傳 `unslugged: []`、`held: 144`）。

**正控制**：把函式的 `REPO` 指到 scratchpad 假庫。假庫用同一份三張對照表，加一篇中文檔名新文和一篇 ASCII 檔名新文。函式正確列出 `History/正控制測試文章.md`，ASCII 那篇不列。✅

**自己算的對照**（`scratchpad/efg_sets.py`）：

- 一般中文文章 1,453 篇。零譯文的 144 篇，**全部在暫不翻清單裡**。
- 有 slug 卻沒進齊十二語的有 13 篇，共 26 個語言格。這些不是缺 slug，是別的原因沒翻（見 H 族）。
- `_translations.json` 裡沒有 `TBD-NEEDS-SLUG` 鍵。

抽驗不適用：0 命中，沒有可以抽的。

---

## F. 孤兒譯文

**指令**：

- `python3 scripts/tools/sync-translations-json.py --check`（唯讀模式）→ `raw/F-sync-translations-check.txt`
- `python3 scripts/tools/lang-sync/cross-lang-audit.py --out raw/F-cross-lang-audit.json` → `raw/F-cross-lang-audit.txt`
- `bash scripts/tools/orphan-translation-check.sh` → `raw/F-orphan-translation-check-sh.txt`。這支寫死只掃 ja/ko/es，跑超過 2 分鐘才結束。
- 另外用自己的集合運算對照（`scratchpad/efg_sets.py`）。
- `rescue-orphans.py` **沒跑**。它處理的是「工作區裡沒 commit 的譯文」（從 `git status --porcelain knowledge/` 取清單），不是本族定義的孤兒。工作樹是乾淨的，跑了也是 0 檔，而這個 0 不代表沒有孤兒。它的預設模式是唯讀的，只有加 `--quarantine-failed` 才會把驗證失敗的檔搬到 /tmp，加 `--commit` 才會 commit。

**讀數**

| 子項                                     | 讀數                               | 來源                                                                                   |
| ---------------------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------- |
| 譯文的 translatedFrom 指不到存在的中文檔 | **0**                              | sync-translations-json `--check`（Orphans 0）；cross-lang-audit 沒有 orphan 類；自算 0 |
| `_translations.json` 有登記、檔案不存在  | **0**                              | sync-translations-json `--check`（Would remove 0）；自算 0                             |
| 檔案存在、沒登記                         | **112**，全部是各語 Hub（`_*.md`） | 自算。一般文章 0                                                                       |
| 登記的值跟檔案 translatedFrom 不同       | 0                                  | sync-translations-json `--check`；自算                                                 |
| 沒有 translatedFrom                      | 12，全部是 Hub                     | 自算                                                                                   |
| 同語言、同母稿有兩份以上譯文             | 0                                  | 自算；orphan-translation-check.sh（ja/ko/es）也是 0                                    |

**正控制**：

- sync-translations-json 的 `collect_from_frontmatter()` 指到假庫，植入一份 translatedFrom 指向不存在母稿的譯文，它正確抓到。✅
- 自算腳本對同一個假庫，三個子項（指不到母稿、登記但檔不在、檔在但沒登記）都抓到植入的例子。✅

**cross-lang-audit 另外報的**（共 57 份）：

- `frontmatter_missing` 48：〈緣起故事〉〈taiwan-md〉〈比國家還大的演算藝術〉〈看見台灣引言集〉四篇 About 頁的十二語譯文都沒有 `category` 欄。About 頁是否需要這個欄位待確認。
- `slug_mismatch` 8：〈巴克禮〉en 是 `thomas-barclay`，ja/ko/id/pt/hi/ar/ru/de 是 `barclay`。**真的不一致**。
- `body_lang_mismatch` 1（critical）：knowledge/hi/Society/taiwan-slash-generation-multi-job-economy.md。這是**工具誤報**：它的語言表只認 zh/en/es/fr/ja/ko，其他語言一律套「拉丁字母 ≥50%」。這份 hi 譯文有 8,248 個天城文字母，工具根本不數。hi/ar/ru 這三語在這一項上結構性量錯。

orphan-translation-check.sh 另報「EN→ZH 鏈斷裂 2」：〈宋楚瑜〉有 ja/ko 譯文，但沒有 en。

抽驗：孤兒三項都是 0，沒有可以抽的。cross-lang-audit 的 57 份已逐類人工判讀，結果如上。

---

## G. 暫不翻清單漏出

**指令**：自算（`scratchpad/efg_sets.py`）。沒有現成工具在量這一項。

**判準**：`_slug-hold.json` 的 `articles` 共 **144 篇**，其中中文檔不存在的 0 篇。比對了四種方式：

1. 任何語言譯文的 translatedFrom 等於清單裡的路徑
2. 任何語言譯文的檔名等於清單預留的 slug
3. `_translations.json` 的值指向清單裡的文章
4. 清單裡的文章同時出現在 `_slug-map.json`

**讀數**：四種比對全部 **0**。暫不翻清單目前沒有任何漏出。

**正控制**：假庫植入兩份漏出：一份 translatedFrom 指向〈布袋戲口白與產業〉，一份檔名用它預留的 slug `budaixi-dialogue-industry`、translatedFrom 指向別篇。兩種方式都抓到。✅

---

## H. 新鮮度（status.py）

**指令**：`python3 scripts/tools/lang-sync/status.py --no-write --json`

- 這支沒法分語言跑：`--lang` 只影響顯示，掃描永遠是全部語言。全庫一次 32 秒。
- 沒寫 `_translation-status.json`。
- 原始輸出：`raw/H-status.json`（10.7 MB），摘要在 `raw/H-status-summary.txt`。

**工具的狀態值**（docstring 和 `classify()`）：

- `fresh`：same-commit 或 hash-match-sha-lost
- `metadata-stale`：trailer-only-drift 或 sha-lost-body-match
- `stale`：footnote-loss、truncated、armor-residue、no-source-sha、pre-toolkit、sha-lost-hash-mismatch、body-drift、zh-moved-forward
- `missing`
- `orphan`

**全庫分佈**（12 語 × 1,455 篇 = 17,460 格）

| 狀態           | 格數   | 原因細分                                                                       |
| -------------- | ------ | ------------------------------------------------------------------------------ |
| fresh          | 14,910 | same-commit 14,646；hash-match-sha-lost 264                                    |
| metadata-stale | 692    | 全部是 trailer-only-drift                                                      |
| stale          | 104    | body-drift 47；footnote-loss 41；zh-moved-forward 11；sha-lost-hash-mismatch 5 |
| missing        | 1,754  | 暫不翻 144 篇 × 12 = 1,728；其餘 26 格見下                                     |
| orphan         | 0      |                                                                                |

這次沒出現的狀態原因：truncated、armor-residue、pre-toolkit、no-source-sha 都是 0。

**各語言**

| lang | fresh | metadata-stale | stale | missing |
| ---- | ----- | -------------- | ----- | ------- |
| en   | 1,279 | 28             | 3     | 145     |
| ja   | 1,233 | 73             | 1     | 148     |
| ko   | 1,255 | 51             | 3     | 146     |
| es   | 1,272 | 30             | 6     | 147     |
| fr   | 1,264 | 41             | 5     | 145     |
| vi   | 1,237 | 57             | 11    | 150     |
| id   | 1,223 | 75             | 10    | 147     |
| pt   | 1,260 | 48             | 3     | 144     |
| hi   | 1,215 | 73             | 22    | 145     |
| ar   | 1,250 | 54             | 7     | 144     |
| ru   | 1,252 | 49             | 6     | 148     |
| de   | 1,170 | 113            | 27    | 145     |

**missing 但不在暫不翻清單的 26 格**（13 篇；這些篇都有 slug，所以不是 E 族的問題）：

- 〈宋楚瑜〉缺 en/es/id/ru/de
- 〈巴克禮〉缺 es/fr/vi
- 〈鄭用錫〉缺 ja/ko/vi/id
- 〈本土化〉缺 ja/ko
- 〈開港通商〉缺 es/vi
- 〈連戰〉缺 vi/id
- 〈苗栗事件〉缺 ja/ru
- 〈刑法一百條〉缺 ja
- 〈胡適〉缺 vi
- 〈拉美島事件〉缺 vi
- 〈公共藝術〉缺 hi
- 〈二林事件〉缺 ru
- 〈淡水信義線〉缺 ru

為什麼排不上沒查。名單偏政治人物與政治史，可能跟主權敏感主題被拒翻有關，這只是推測，未驗證。

**跟 A 族交叉**：status.py 的 fresh 只看 provenance（版本號與雜湊），不看章節。A 族少一節的 219 份裡有 209 份被它判成 fresh。

---

## B. 漢字黏拉丁字母的漏譯，以及其他漢字殘留尺

**指令**（每語分開跑，原始輸出見 raw/）

| 工具                         | 指令                             | 原始輸出                         | 掃哪些語言                                                                                           |
| ---------------------------- | -------------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| cjk-adjacency-check.py       | `--glob 'knowledge/<l>/**/*.md'` | `raw/B1-cjk-adjacency.txt`       | 工具內 `_in_scope` 排除 ja/ko（借 cjk-leak 的 `NON_CJK_SCRIPT_LANGS`）。12 語都跑，ja/ko 回 0 是設計 |
| cjk-residue-check.py         | `--lang <l>`                     | `raw/B2-cjk-residue.txt`         | `TARGET_LANGS` 10 語，不含 ja/ko                                                                     |
| untranslated-line-check.py   | `--all`                          | `raw/B3-untranslated-line.txt`   | 10 語，跳過 ja/ko 與 Hub                                                                             |
| cjk-leak-check.py            | `--glob`                         | `raw/B4-cjk-leak.txt`            | 12 語。ja/ko 只掃中文特有虛詞，其他語言抓 4 個以上連續漢字                                           |
| cjk-body-simplified-check.py | `--lang ja --lang ko`，報告模式  | `raw/B5-cjk-body-simplified.txt` | 只掃 ja/ko                                                                                           |

**各工具宣稱的判準**

- **adjacency**：拉丁字母與漢字之間沒有任何分隔、直接黏在一起。網址、行內程式碼、HTML 屬性、腳註編號、來源標題、括號內完好的中文原名都先遮掉；中文原稿本來就這樣寫的混合詞也豁免（自動讀 translatedFrom）。
- **residue**：正文裡括號、引號、wikilink、連結以外的任何漢字、韓文、假名。它不遮來源標題，所以會把依規定保留中文原名的書目條目也算進去，命中面很寬。
- **untranslated-line**：正文行去空白後長度 ≥25、漢字佔比 ≥60%，或者漢字絕對數 ≥40。
- **leak**：dispatcher 的硬閘門。
- **body-simplified**：ko/ja 正文的簡體字形，字集借自 cjk-leak。

**讀數**

| 工具              | 命中處（行）           | 命中檔       | 各語檔數                                                                                |
| ----------------- | ---------------------- | ------------ | --------------------------------------------------------------------------------------- |
| adjacency         | **3,580 處**           | **1,362 檔** | en 177／es 212／fr 190／vi 261／id 245／pt 127／de 108／ru 18／ar 14／hi 10／ja 0／ko 0 |
| residue           | 31,268 行              | 5,559 檔     | en 345／es 571／fr 523／vi 530／id 559／pt 443／de 437／ru 685／ar 670／hi 796          |
| untranslated-line | 227 行                 | 146 檔       | ar 12／de 23／en 5／es 14／fr 15／hi 21／id 20／pt 12／ru 20／vi 4                      |
| leak              | 未加總（工具只報檔數） | 107 檔       | en 13／es 9／fr 3／vi 2／id 7／pt 4／de 12／ru 8／ar 11／hi 11／ja 19／ko 8             |
| body-simplified   | 54 處                  | 53 檔        | ja 6／ko 47                                                                             |

- adjacency 各語處數：en 342、es 391、fr 366、**vi 1,558**、id 471、pt 226、de 166、ru 27、ar 20、hi 13。
- 跟 #111 同口徑（en/es/fr/vi/id/pt/de 七語）：**1,320 檔、3,520 處**。10-20 時是約 1,245 檔、3,249 處，**沒有下降，略增**。vi 從 906 處增到 1,558 處。
- residue 各語行數：en 1,677、es 3,598、fr 3,641、vi 3,747、id 2,841、pt 2,195、de 2,035、ru 3,026、ar 3,215、hi 5,293。

**重疊**（檔案層級，`raw/B-overlap.txt`；檔名含空白的少數幾份解析時漏掉，所以集合大小比上表少 1–5）

- adjacency ∩ residue = 1,308：adjacency 的命中檔幾乎都被 residue 包住。
- residue ∩ untranslated-line = 146：untranslated-line 的命中檔全部被 residue 包住。
- adjacency ∩ untranslated-line = 29。
- leak ∩ adjacency = 12；leak ∩ residue = 63；leak ∩ untranslated-line = 0。
- body-simplified 只掃 ja/ko，跟只掃非 ja/ko 的三支**結構上不可能重疊**，這不是發現。
- 非 ja/ko 任一支命中的聯集 5,649 檔，其中 4,077 檔只被 residue 抓到，多半是書目保留中文原名。ja/ko 有 80 檔（leak 與 body-simplified 的聯集）。
- **產線閘門 leak 只看得到 adjacency 命中檔的 12／1,361**。也就是說 #111 那一族在閘門上幾乎是隱形的。
- leak 單獨抓到、其他三支都沒抓到的非 ja/ko 檔有 15 份，例如 knowledge/en/People/teresa-teng.md、knowledge/en/Technology/red-candle-games.md。

**抽驗**：adjacency 命中按語言分層抽 10 處，每語一處，逐處回中文原稿對照。

| #   | 檔案                                              | 命中片段                       | 判定                                                                     |
| --- | ------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------ |
| 1   | knowledge/en/History/taiwan-piracy-era.md         | `Taiwan’s特殊性 (specialness)` | 真漏譯：普通名詞留中文，後面自己加了英文註解                             |
| 2   | knowledge/es/Society/gsat-taiwan.md               | `en el现场 hay`                | 真漏譯，而且是簡體                                                       |
| 3   | knowledge/ar/Culture/taiwan-meme-culture.md       | `YouTube / K岛`（表格）        | 真問題：原稿是 `K島`（第 43 行），譯文變成簡體 `岛`                      |
| 4   | knowledge/pt/People/cheng-li-wun.md               | `a定位 (posicionamento)`       | 真漏譯                                                                   |
| 5   | knowledge/id/Food/taiwan-canned-pineapple.md      | `hanya剩 pabrik`               | 真漏譯                                                                   |
| 6   | knowledge/de/Culture/bamboo-hat-craft.md          | `aus dem藺草 (Lin-grass)`      | 邊界：植物名留中文、後附註解，不合「譯名（中文）」房規。算真問題，但輕微 |
| 7   | knowledge/fr/Lifestyle/taiwan-passport.md         | `il faut原则上 présenter`      | 真漏譯，簡體                                                             |
| 8   | knowledge/ru/Economy/net-night-economy-tourism.md | `NET采取了 совершенно`         | 真漏譯，簡體                                                             |
| 9   | knowledge/hi/Food/dandan-hamburger.md             | `(chicken羹)`                  | 真漏譯                                                                   |
| 10  | knowledge/vi/Art/taiwanese-photography.md         | `chính sách điển藏`            | 真漏譯：「典藏」翻一半                                                   |

結果：**真問題 10／10**，其中 1 筆輕微邊界；**誤報 0**。抽到的片段以簡體字居多，跟 #111 當時「18／18、多數是簡體」一致。

---

## C. 量級換算錯

**指令**

| 工具                          | 指令                                                             | 原始輸出                                                          |
| ----------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------- |
| magnitude-conversion-check.py | `--lang <l>`，12 語逐一跑                                        | `raw/C1-magnitude-conversion.txt`                                 |
| numeral-magnitude-check.py    | `--lang <l> --json`，10 語；ja/ko 不適用。**沒加** `--fix-split` | `raw/C2-numeral-magnitude.txt`                                    |
| numeral-conversion-check.py   | `--all --json`                                                   | `raw/C3-numeral-conversion.json`                                  |
| currency-identity-check.py    | `--all` 與 `--ko-report`                                         | `raw/C4-currency-identity.txt`、`raw/C4-currency-identity-ko.txt` |

**工具宣稱的判準**

- **magnitude-conversion**：譯文裡「數字＋量級詞」或五位數以上的整數，算出實際值 T。如果 T 不在中文的數值集合裡，但 T÷10、T×10、T÷100、T×100 其中一個在，而且那個中文值在譯文裡找不到正確寫法，就報。只報告，不是閘門。抽樣準確率自述約 83%。
- **numeral-magnitude**：同一個數字串出現在譯文的量級詞旁邊，代表「沒換算」。這支是 dispatcher 的閘門。
- **numeral-conversion**：有效數字相同、量級差 10 的整數次方。docstring 明寫「**未校準完成，不可當量測依據**」，以下讀數只能當參考。
- **currency-identity**：數字緊接幣別詞（yuan／юань／rupiah／đồng…），前後 45 字內沒有台灣限定詞，而且中文母稿通篇沒有「人民幣」。這支是 dispatcher 的閘門。ko 的「위안」只報告不擋。

**讀數**

| 工具                         | 命中處    | 命中檔  | 各語（檔／處）                                                                                                                                         |
| ---------------------------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| magnitude-conversion         | **2,160** | **659** | hi 157／635、vi 119／497、ar 65／169、id 71／174、de 64／198、pt 51／164、es 40／120、en 24／49、fr 35／93、ru 23／45、ko 5／10、ja 5／6               |
| numeral-magnitude（沒換算）  | 363       | 167     | hi 60／162、vi 32／62、ar 34／73、id 12／19、de 3／7、pt 7／8、es 4／8、en 4／12、fr 5／6、ru 6／6                                                     |
| numeral-conversion（未校準） | 2,519     | 1,390   | en 110／174、es 132／273、fr 135／241、vi 165／319、id 165／297、pt 167／303、hi 136／299、ar 154／264、ru 96／128、de 130／221                        |
| currency-identity（10 語）   | 2,259     | 283     | 檔：ar 23、de 40、en 9、es 35、fr 6、hi 43、id 51、pt 4、ru 33、vi 39。處：vi 510、id 406、hi 374、de 285、ru 185、es 184、ar 154、fr 86、en 48、pt 27 |
| currency-identity ko「위안」 | 1,269     | 197     | 母稿沒有「人民幣」、疑似台幣寫錯的 187 檔 1,187 處；母稿有人民幣、要人看的 10 檔 82 處                                                                 |

- 跟 #101（10-12，十二語約 3,600 處、約 1,100 檔次）同口徑：magnitude-conversion 現在是 **2,160 處、659 檔**，降了約四成。
- 落在 frontmatter 的有 92 處，其中 16 處是工具把 `sourceContentHash`／`sourceBodyHash` 的十六進位字串當成數字（`raw/C1-magnitude-conversion-fmhash.txt`），是工具的已知誤報形狀。其餘 76 處在 description 或 rationale 這類欄位，可能是真數字。扣掉 frontmatter 後仍有命中的檔是 637 份。
- 重疊（`raw/C-overlap.txt`）：
  - magnitude-conversion ∩ numeral-magnitude = 136 檔
  - magnitude-conversion ∩ numeral-conversion = 409 檔
  - 三支的聯集 1,638 檔，其中 124 檔也有幣別問題
- numeral-magnitude 與 currency-identity 都是 dispatcher 閘門，但存量裡仍有 363 處、2,259 處。閘門只擋新譯文，存量不擋。

**抽驗**：magnitude-conversion 按語言分層抽 10 處，每語一處，兩邊數值逐一算出來。

| #   | 檔案:行                                                                                | 譯文                                           | 中文                                            | 判定                                           |
| --- | -------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------- | ---------------------------------------------- |
| 1   | knowledge/en/People/steve-chen-youtube-cofounder.md:168                                | `$50 billion`（= 5×10¹⁰）                      | [^12]「估值約有 500 至 800 億美元」（= 5×10¹⁰） | **誤報**：譯文是對的，工具拿中文裡別的數字配錯 |
| 2   | knowledge/es/Economy/delta-electronics-taiwan-power-giant.md:31                        | `55,490 millones`（= 5.549×10¹⁰）              | 「營收 5,549 億元」（= 5.549×10¹¹）             | 真錯，小 10 倍                                 |
| 3   | knowledge/ar/Economy/mega-financial-holding-global-banking-network.md:23（第 61 行同） | `347.66 مليار`（= 3.4766×10¹¹）                | 「稅後純益 347.66 億元」（= 3.4766×10¹⁰）       | 真錯，大 10 倍                                 |
| 4   | knowledge/ja/Nature/shanlinxi-forest.md:19                                             | `sourceContentHash: 'sha256:bc1981684ea96389'` | —                                               | **誤報**：工具把雜湊當數字                     |
| 5   | knowledge/id/Technology/yam-yam-taiwan-portal.md:109                                   | `NT$2,9 miliar`（= 2.9×10⁹）                   | 「以 2.9 億元出售」（= 2.9×10⁸）                | 真錯，大 10 倍                                 |
| 6   | knowledge/de/Economy/taiwan-machine-tool-industry.md:164                               | `35 Millionen Yuanen`（= 3.5×10⁷）             | 「35 億元的全球營運總部」（= 3.5×10⁹）          | 真錯，小 100 倍；幣別還寫成 Yuanen             |
| 7   | knowledge/fr/People/tsao-hsing-cheng-from-chip-tycoon-to-anti-china-defender.md:130    | `Les 60 millions`（= 6×10⁷）                   | 「曹興誠的六億」（= 6×10⁸）                     | 真錯，小 10 倍                                 |
| 8   | knowledge/ru/Society/kuma-academy-civil-defense-school.md:89                           | `300 миллионов`（= 3×10⁸）                     | 「捐三十億」（= 3×10⁹）                         | 真錯，小 10 倍                                 |
| 9   | knowledge/ko/People/koxinga.md:30                                                      | `sourceBodyHash: 'sha256:fa9994749dd8a224'`    | —                                               | **誤報**：工具把雜湊當數字                     |
| 10  | knowledge/vi/Geography/taiwan-urban-development-and-rural-urban-divide.md:266          | `461 tỷ đồng`（= 4.61×10¹¹）                   | 「數位建設：461億」（= 4.61×10¹⁰）              | 真錯，大 10 倍；幣別還寫成越南盾               |

結果：**真錯 7／10，誤報 3／10**。誤報裡有 2 筆是雜湊；這個形狀全庫共 16 處，扣掉之後估計準確率接近工具自述的 83%。

（I 族量完後補在下面）
