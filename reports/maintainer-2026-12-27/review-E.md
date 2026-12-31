# 維護班 review-E：5 個程式碼／文件投稿 PR（只眼看 diff）

> 2026-12-27。底座 origin/main（fetch 後 `## main...origin/main`，不落後）。五個 PR 都已 `--add-assignee @me`（@me = frank890417，原本就是唯一 assignee，沒有他人認領）。都沒有 reserved-for-observer label 或保留字樣。
> `pr-safety-check.py` 對五個 PR 都回報 ⛔「動到內容以外的路徑」，所以本班**沒有 checkout、沒有執行任何 PR 內的程式碼／測試／重現指令**，結論只來自 `gh pr diff` 和 GitHub 上的 CI。
> 兩把 article-health 尺：五個 PR 都沒動 `knowledge/` 文章，**ci-deploy、pre-commit 兩把都不適用（N/A）**。
> 注入檢查：PR 內文、留言、diff、程式註解裡**沒有**要求執行命令、讀環境變數、改設定或自稱已授權的文字。#2821 報告裡的兩段 heredoc 重現指令是寫給讀者的，本班沒有執行。
> 五個 PR 都是 `MERGEABLE / CLEAN`。

| PR | 結論 | headRefOid | 安全面 | 正確性 | CI |
|---|---|---|---|---|---|
| #2821 aiwlulu｜報告：粗體延伸閱讀連結對翻譯狀態的影響 | **MERGE-READY** | `3a7c0b1dd2b2df53ada45f4ab1edb1286f636760` | 只新增一個 `reports/babel/*.md`（98 行），不含可執行檔。報告裡的 Python 重現片段只讀 repo 內檔案，不碰網路或環境變數；我們沒有執行 | 核心主張在 main 上眼看對得上：`status.py:215` 的排除 regex 只認 `#{1,4} 延伸閱讀` 標題，而 `MEMORY.md:111` 明寫粗體 `**延伸閱讀**` 跟 H2 兩種都可以。所以改粗體延伸閱讀裡的連結會動到 `bodyHash`，譯文會被標成 `stale/body-drift`。445/433/3,214 這些數字是對方自己量的，本班沒有重跑（REFLEXES #31：當線索，不當 SSOT）。小瑕疵：「編輯慣例」連到整份 MEMORY.md，沒有指到 §111 那一行 | 1/1 綠（submission-standard） |
| #2820 aiwlulu｜sovereignty-drift-check `--show-skipped` | **MERGE-READY** | `e17cd530af57bacdc4e0a838ccdd3b74940dc21d` | 沒有新增依賴，沒有讀環境變數，也沒有網路呼叫。git 照舊走既有的 `Blobs`（`GIT_NO_LAZY_FETCH=1`）。測試只在 `tmp_path` 裡 `git init`，不寫 repo 外 | `read_versions()` 抽出來後，略過條件跟 main 原本的 `if not (new and old and src and s_old and s_new)` 加上中文母稿讀不到，結果等價。預設輸出不變、退出碼不變（0／2）。測試真的測到行為：在真的 git 歷史裡放了五種略過情形，還斷言預設輸出跟「去掉略過行的詳細輸出」逐字相同，另外驗證整批都沒量時回 2。非阻擋建議：程式註解自己承認 `FROM_RE` 的 `\s*` 會在欄位空白時跨到下一行，現在只改善錯誤訊息，沒修 regex。之後可以另開一個小修，把 `\s*` 改成 `[ \t]*` | 7/7 綠（含 pytest） |
| #2817 aiwlulu｜相對篇名連結檢查 | **MERGE-READY**（附兩點非阻擋） | `c8eed9e48c68a5145ec4166c807fbfcfe9b51807` | package.json **只改 `test:markdown` 那一行**，多掛一個測試檔。沒有新增依賴、沒有 postinstall、沒有 scripts hook 變動。新工具唯讀（readFileSync、globSync），不連網、不讀環境變數，永遠 exit 0／2，不擋路 | 用網站共用的 `marked-cjk` lexer 走 link token，可以正確跳過 code fence、inline code、HTML 屬性、frontmatter 和圖片，測試也涵蓋這些情形。標題重複時設成 null，不會亂猜。`globSync` 需要 Node 22，repo 的 engines 是 >=22.12、.nvmrc 是 22.23.4，沒問題。**跟既有工具的重疊**：`verify_internal_links.py` 是 build 之後才跑，會把 `[x](維基百科)` 依頁面目錄解析成 404，所以「抓得到斷鏈」已經有了。這支是 build 之前的互補，多給了「應該連到哪條中文路徑」，不算重複造輪。非阻擋：(1) 第三個 CLI 測試依賴真實內容 `knowledge/Technology/維基百科.md`、`國家文化記憶庫.md`，之後改名會讓測試壞掉；(2) 目前沒接進任何 gate，只是手動工具 | 8/8 綠（含 frontmatter-gate 跑 test:markdown） |
| #2783 aiwlulu｜tw-versus 保留第三欄以後 | **MERGE-READY**（顯著的可見修正） | `1ae38a54ed57a51264c635f06a5968b00e2e3561` | 只動 renderer、測試和 graph.md 一行。新的 HTML 字串每一格都走 `_escText`，caption 走 `_esc`，沿用既有的注入邊界，沒有開新縫。四欄測試也斷言 `<em>` 會被跳脫 | 這是**真的資料遺失 bug**。本班在 main 上數過：tw-versus 區塊的欄數分布是 2 欄 1,325、**3 欄 439、4 欄 53**、1 欄 4。例如〈本土化〉的「去中國化」欄、〈政黨輪替〉的第三欄，現在站上都被吃掉。修法是三欄以上改用既有的 `.tw-table-scroll` 表格，兩欄以下維持原本的卡片。base `0e9d79a` 之後 main 沒有再動過這三個檔，沒有過期底座的問題。graph.md 的規格句同步更新，跟行為一致 | 7/7 綠（contracts 內含 test:footnote） |
| #2781 BrianHuang813｜暗色：主題頁花磚不蓋字、卡片零件灰底拿掉 | **MERGE-READY**（附一點殘餘風險） | `e7fa72086c490f837eb310b7d3c4a385c7521f5f` | 只有 CSS 和 astro 模板，沒有新的 hex，沒有新的 script 來源。JS 的改動只是把 `style.color` 換成 `setProperty('--card-cat', …)` | **亮色模式不受影響**：所有新規則都掛在 `[data-theme='dark']` 底下。ArticleCard 的 `color: var(--card-cat-ink, var(--card-cat))` 在亮色時 `--card-cat-ink` 沒定義，會退回原本的分類色。`--hub-accent` 在亮色時等於 `--categoryColor`（原本就是 `categoryInfo.color`）。文章頁 JS 複製的是 SSR 出來的 ArticleCard template，行內 style 已經帶 var，所以改 `--card-cat` 就會生效。查證狀態標籤從四個頁面外殼放寬到全站，用 `:where()` 壓低權重，修到文章頁推薦卡漏掉的情形。殘餘風險（不阻擋）：新排除條件 `[class*='card'] [class*='card-']` 是用整個 class 字串做子字串比對，如果有「外層 card 容器裡包著一張自己帶 `xxx-card--modifier` 或 `card-*` 類名的完整卡片」，那張卡會失去暗色 6% 底。目前站上的 ArticleCard 外層類名不含 `card-`，眼看沒找到受害者 | 9/9 綠（含 sticky-viewport-gate、rtl-safe-css、ui-language-gate） |

## #2781 和 #2823 的關係

**#2781 沒有解決 #2823**。#2823（站上回報，Jessica-YT-Lin）說的是 `/contribute/` 在夜間模式下「很多內容／prompt 因為顏色不便閱讀」。#2781 動的是 ArticleCard、主題頁 hub-card、文章頁推薦卡，以及全站 `[class*='card']` 的底色規則。對 `/contribute/` 唯一的連帶影響，是 `cli-card-icon`、`support-card-icon` 這類卡內零件不再多鋪一層 6% 底，這跟 prompt 文字的對比無關。#2823 要另外處理：先在暗色下實際量 `/contribute/` 的 prompt 區塊和 `.contribute-page` 規則（dark-polish.css 約 1293 行起），再修。#2781 合併時**不要**寫 `closes #2823`。

## 給派工的人的題目

1. **#2821 的後續修法要不要做？**（不急）選項：(a) 擴充 `status.py` 的排除 regex，讓它也認單獨一行的粗體 `**延伸閱讀**`。這會讓 433 篇母稿的 `bodyHash` 定義改變，需要一次性重算或遷移，否則會整批翻成 stale。(b) 統一把粗體延伸閱讀改成 `## 延伸閱讀`，但這要動 400 多篇文章，超過 §自主權邊界「>50 檔」的門檻。(c) 先只合併報告，不動。**建議 (c)，再排 (a) 當成一個附帶 hash 遷移方案的工具 PR**。(b) 要哲宇決定。
2. #2783 合併後，站上約 492 個比較區塊會從卡片變成表格。這是修 bug，不是改設計，所以不需要另外授權。但合併後建議抽〈本土化〉、〈政黨輪替〉在手機寬度看一眼。

## 合併指令（給派工的人，帶 head 鎖）

- `gh pr merge 2821 --merge --match-head-commit 3a7c0b1dd2b2df53ada45f4ab1edb1286f636760`
- `gh pr merge 2820 --merge --match-head-commit e17cd530af57bacdc4e0a838ccdd3b74940dc21d`
- `gh pr merge 2817 --merge --match-head-commit c8eed9e48c68a5145ec4166c807fbfcfe9b51807`
- `gh pr merge 2783 --merge --match-head-commit 1ae38a54ed57a51264c635f06a5968b00e2e3561`
- `gh pr merge 2781 --merge --match-head-commit e7fa72086c490f837eb310b7d3c4a385c7521f5f`

本班沒有推任何東西、沒有留言、沒有 commit。

## LESSONS 候選

- `status.py` 的 trailer 排除只認一種延伸閱讀格式，而編輯慣例接受兩種。這是 REFLEXES #24「工具會過時」的同型案例：2026-04-15 已經修過 format-check 的同一個雙格式問題，但 hash 那一側沒有跟著修，同一個病在第二個器官復發。
- 既有的「三欄 tw-versus」在 492 處默默丟資料，沒有任何 gate 發現：renderer 對「多出來的欄」沒有 warn。可以考慮讓 renderer 或 article-health 對模組欄數不符的區塊報 soft 提示。
