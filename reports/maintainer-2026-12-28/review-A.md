# 維護班 A 組：9 支動到程式碼／報告路徑的投稿 PR（只讀審核）

- 日期：2026-12-28；量測基準：origin/main `91b04797d4`（本機 main 領先 7 個未推的 babel commit，量測一律用 `git show origin/main:...`）
- 方法：只用 `gh pr diff` / `gh pr view` / `gh pr checks` 讀 diff，對照 origin/main 原檔推理。**沒有 checkout PR 分支，沒有執行任何 PR 版程式或測試**，沒有留言、assign、合併、推送。
- knowledge 檔：用 `gh api contents?ref=<head>` 抓到 `/tmp/revA/knowledge/People/何欣純.md`，以 main 上的 article-health 量兩把尺。
- 9 支 PR 的內文與 diff 都沒有要求執行命令、讀環境變數或自稱已授權的文字。

## 總表

| PR    | 作者    | headRefOid                                 | 結論            | 一句理由                                                                                                                                                                                                                                                                                                                                     | CI                                                                         | 兩把尺                                              |
| ----- | ------- | ------------------------------------------ | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------- |
| #2876 | tboydar | `4a8b34d5f1bcb50b7cf68e9bf32a93df40391c54` | **MERGE-READY** | 只改時態和拿掉選舉年說明，新加的 [^23] 聯合新聞網就職報導我自己重抓過（HTTP 200，標題、內文「宣誓就職…接過市長印信」都對得上）；查核檔更正與 `b6a5732629` 的實際 diff 相符；沒有新增評價或立場文字                                                                                                                                           | frontmatter-gate / review / submission-standard 全 pass                    | ci-deploy hard=0 warn=23；pre-commit hard=0 warn=23 |
| #2872 | aiwlulu | `4dce3f8712b5eebcfa76c8f6f26f10dc747c062c` | **MERGE-READY** | 分類矩陣改成按分類切 zhScope 再呼叫 `buildTranslationSummary`，跟全站 summary 同一把尺，修掉 metadata-stale 沒算進已譯、各分類 deficit 跟 missing 對不上的問題；fallback 分支改從 zhScope 計數，不再算到 orphan 檔；前端把 metadataStale 併進黃色段；刪掉的 `stalePct`/`missPct` 原本就沒用到                                                | contracts/feedback-db/review/submission-standard/subprojects/types 全 pass | —                                                   |
| #2866 | aiwlulu | `ee0da67714944f08fca13118459d0a6314bd8f46` | **MERGE-READY** | `.section-title` 從 flex space-between 改成 grid，有 `.twmd-icon` 時用三欄，timestamp 固定在最後一欄、手機版換行。我看過所有 `.section-title`，內容都是「文字＋可選的 timestamp span」，改成 grid 不會把其他行內元素拆到不同格；base.css 只有 dashboard.template 會載入，companies／about 自己有 `.section-title`，不受影響                  | 全 pass                                                                    | —                                                   |
| #2865 | aiwlulu | `7433243e769723ccde3e1bc0cf01501f28062b4a` | **MERGE-READY** | IntersectionObserver 換成 rAF 節流的 scroll／resize／hashchange 加上 ResizeObserver，用 `scroll-padding-top` 當偏移（global.css 確實有設在 html），捲到底時標最後一節，並設 `aria-current="location"`；`.dashboard-sections` 在 dashboard.template 裡存在；這是 Astro 的 module script，頂層 const 沒有汙染全域的問題                        | 全 pass（含 sticky-viewport-gate、ui-language-gate）                       | —                                                   |
| #2864 | aiwlulu | `d4b8a92352ffb1749287055d26e6d0b54d7f752a` | **MERGE-READY** | 推薦語言改看 `summary[lang].missingActionable`（扣掉 \_slug-hold 暫緩稿），沒有可翻稿就不顯示翻譯卡；文章連結拿掉 `langPrefix`，因為 `slug` 是中文檔名，`/en/<cat>/<中文slug>` 本來就會 404。測試有負面斷言：es 只有暫緩稿時不推 es、沒有 translations 時沒有翻譯卡                                                                          | 全 pass                                                                    | —                                                   |
| #2853 | aiwlulu | `03902b923f6a93277a5bd8bb72c0692b2961a5df` | **MERGE-READY** | 新的 `body_footnote_refs` 照標題層級跳過參考資料、延伸閱讀等區段（包含粗體「延伸閱讀」），遇到同級或更高級的正文標題再恢復計數；腳註已定義／有引用的檢查和來源網站數都照舊用全文。測試有參數化的正反兩面（29→失敗，30→通過，回到正文後恢復計數）                                                                                             | 含 pytest 全 pass                                                          | —                                                   |
| #2852 | aiwlulu | `ce7c7c643c52b76223d36d4976eb5bbe7e57d47e` | **MERGE-READY** | 數量不同時一定會有多重集合的差，所以 FAIL/PASS 的判定沒變，只是 detail 多列出缺少和多出的網址（最多 3 個，附次數和截斷）。下游我查過：babel-dispatch 的 reason 只取檢查名，detail 截 300 字印出來；patch-translate 不解析 detail；`zh=X vs en=Y` 這段字串仍在最前面                                                                          | 含 pytest 全 pass                                                          | —                                                   |
| #2851 | aiwlulu | `f7b7ea8e3a0b01e53de0a29fa58972831167dbdb` | **MERGE-READY** | 讀 `config/redirects-generated.json`（astro.config.mjs:613 確實合併這份），轉址目標必須是現有文章才放行；大寫分類檢查排在前面，仍會報錯；`//` 結尾、目標不存在、沒登記的路徑也仍會報錯（測試都有涵蓋）。`json`、`urllib.parse` 在 main 原本就有 import。這個做法偏保守：多跳轉址和 astro.config 裡手寫的轉址不會放行，符合「寧可漏報」的原則 | 含 pytest 全 pass                                                          | —                                                   |
| #2850 | aiwlulu | `6af69022f8f8f2c3802c5c7766e01242c2c41194` | **MERGE-READY** | 只把三種寫法相同意思的授權標示對應成 canonical 再比較，輸出保留原文；帶 PD-Japan-oldphoto 這類地區附註的仍送人工複核（有負面測試）；CC0 和 Public domain 沒有合併，維持保守                                                                                                                                                                  | 含 pytest 全 pass                                                          | —                                                   |

紅旗掃描（9 支都看過）：沒有動 `.github/workflows`，沒有加外部 JS、沒有動 robots.txt 或 llms.txt、沒有網路呼叫、沒有讀金鑰或環境變數、沒有寫到奇怪的位置、沒有大量刪除。#2851 新讀的是 repo 內的 config 檔；#2852 的測試只寫 tmp_path，並 monkeypatch REPO/KN。所有 PR 都是 MERGEABLE。

## #2876 細節（政治人物頁）

- 時態改動有出處：[^23] https://udn.com/news/story/125082/9961761，我重抓時 `<title>`＝「何欣純宣誓就職台中市長 盼「行動、溫度、創新」打破官僚主義」，內文有「宣誓就職，在前市長盧秀燕、交通部長陳世凱見證下，接過市長印信」。
- 「行動、溫度、創新」只出現在腳註的說明，正文沒有新增引語，也沒有評價。延伸閱讀「即將接手的城市」改成「就任市長的城市」，是中性的事實描述。
- 查核檔 §四 的更正我對過 `b6a5732629` 的 diff：確實刪了兩則策展人筆記（「全國最高票…基本盤」「普發現金要過三關」），保留的那則把「拒絕入黨」改成「沒有入黨」。PR 的描述正確。
- frontmatter 的 `description` 仍寫「12 月 25 日就任」，已經是過去式陳述，可以留著。PR 自己列出 seo-meta 有 2 個既有 warn，沒有動它。
- 兩把尺（head 版放在 `/tmp/revA/knowledge/People/` 量；放在不像 knowledge 的路徑時，frontmatter-format 會因為「category 與路徑分類」對不上而誤報 hard=1，這是量測位置造成的假陽性，不是文章的問題）：ci-deploy hard=0 warn=23 info=15；pre-commit hard=0 warn=23 info=15。

## 要派工的人決定的題目

1. **#2876 合併後，`featured` 要不要恢復？**（#104 的選舉年限制已經因就職而結束）
   - (A) 維持 `featured: false`、`curation: incubating`，等有人做 lastHumanReview 再說
   - (B) 現在恢復 featured
   - **建議 A**：這頁 `lastHumanReview: false`，政治人物頁先過人審再上精選。
2. **丈夫涉伸港鄉納骨塔案要不要寫？**（ARTICLE-INBOX 的條目原本就把這題留給 EVOLVE 判斷，本 PR 沒有處理）
   - (A) 這支 PR 不處理，留在 INBOX 另開一條
   - (B) 要求本 PR 補上
   - (C) 不寫
   - **建議 A**：這支 PR 範圍是改時態，敏感素材的取捨要哲宇或策展人另外決定，不要塞進同一支 PR。
3. #2876 合併後，ARTICLE-INBOX「何欣純 EVOLVE」這條的 Status 要翻成 done，但第 2 題的那個子項目要拆出來留著。

## 共同建議

- 9 支都可以合併，彼此不衝突：#2872 改 `tests/dashboard-coverage.test.mjs`，#2864 改 `tests/dashboard-translation-buckets.test.mjs`，兩支都改 dashboard，但檔案沒有重疊。建議先合 #2872 再合 #2864（#2864 讀的 `missingActionable` 兩邊都有，順序不影響正確性）。
- 後續工單（不是這幾支的阻擋條件）：`src/scripts/dashboard/activity.js:20` 有跟 #2864 一樣的 `langPrefix + '/' + a.category + '/' + a.slug` 寫法，英文版儀表板會組出 404 的網址，可以派給同一位投稿者。
- #2872 在 UI 上把 metadataStale 和 stale 都顯示成「stale」，雖然顏色一樣，但標籤沒有分開。之後如果要讓讀者分得出「只差中繼資料」和「正文落後」，要另外加 tooltip。這屬於可選的改進。

## LESSONS 候選

- **同一個統計有兩條算法就會漂**：dashboard 的分類矩陣原本自己從 statusByArticle 重算一套，全站 summary 是另一套（`buildTranslationSummary`），兩邊的母體和狀態分法不同，於是出現「未譯 21／缺額 22」。#2872 的解法是共用同一個函式。這和 2026-12-19 修 zhTotal 口徑（1455 vs 1453）是同一類病。
- **量 head 版 knowledge 檔時，要放進名為 `knowledge/<Category>/` 的暫存路徑**，否則 frontmatter-format 的「category 與路徑」檢查會誤報 hard=1。派工說明可以把 `/tmp/revA/...` 改寫成 `/tmp/revA/knowledge/<Cat>/<file>.md`。
- **`langPrefix + slug` 這種寫法要特別注意**：dashboard 的 slug 是中文母稿的檔名，接上語言前綴之後並不對應任何譯文路由。

## 狀態

9 支全部審完。沒有 checkout，沒有執行 PR 程式，沒有 commit、推送或留言。
