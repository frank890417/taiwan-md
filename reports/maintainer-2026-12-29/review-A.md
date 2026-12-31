# Review-A：aiwlulu 的 i18n 延伸閱讀／錯鏈修復 PR（7 支）

> 唯讀審核分身，2026-12-29。量測基準 origin/main（fetch 於審核當下）。PR 內容只用 `git fetch pull/N/head` 取 blob 量測，沒有 checkout 也沒有執行 PR 內的任何程式。
> 七支 `pr-safety-check.py` 都 exit 0（只動內容檔）。七支都沒有碰到紅旗項：workflows、robots/llms.txt、外部 JS、大量刪除、featured、author、placeholder 一項都沒有。PR 內文沒有指令注入文字。
> 七支 PR 的檔案互不重疊（用 LC_ALL=C 比對，0 交集），合併順序不限。

## 總表

| PR                       | 結論        | headRefOid                               | 一句理由                                                                                                                                                                                                 | CI       | ci-deploy                                                 | pre-commit                                          | 維護者可推修補                    |
| ------------------------ | ----------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------- | --------------------------------------------------- | --------------------------------- |
| #2891 博客來／迷音／族群 | MERGE-READY | 3aa6cc56ba442edbc7657d6c93cf043678130134 | 22 條連結全指向同語、主題相符的既有文章。10 份譯文的 provenance bump 經驗算正確：新 hash = 新版 zh body hash `0fe0aaeefa7c26b6`，舊 hash = main 上 zh 的 hash。                                          | 4/4 pass | 15 檔 hard=0（warn 6，都是舊有的 image/prose/word-count） | 15 檔 hard=0（另多 seo-meta warn 21）               | 無                                |
| #2896 國樂→民謠          | MERGE-READY | 3831b168acdbada60e1f123afd819362f98c0f7b | en/es/fr/ja/ko 五處未編碼空格網址改成 `/<lang>/music/taiwan-folk-music-and-songs/`，目標的 translatedFrom 是 Music/台灣民謠與歌謠.md                                                                     | 4/4 pass | 5 檔 hard=0 warn=0                                        | 5 檔 hard=0（seo-meta warn 5）                      | 無                                |
| #2897 九合一 68 篇       | MERGE-READY | cf3151472f923a3291e2e31cdb7b67fe91c0630c | 純連結替換，不是架構重構。實數 68 檔，pure-delete 0，46 檔 +1/−1、22 檔 +3/−3（連結＋sourceCommitSha＋sourceContentHash）。69 個舊連結（ru 有一個巢狀重複）收成 68 個同語錨點，68 檔逐一比對語言都正確。 | 4/4 pass | 68 檔 hard=0（warn 104，都是舊有的）                      | 68 檔 hard=0（warn 178）                            | 合併後補 provenance bump（見 Q1） |
| #2899 莫那能 vi          | MERGE-READY | 9e0c7a866d9b4ea4ba6ef0bad8de7a6f2445dfe0 | 5 條連結指向 陳映真／原住民族正名／史前／二二八／民主轉型 的 vi 版，與標籤一致                                                                                                                           | 4/4 pass | 1 檔 hard=0 warn=0                                        | 1 檔 hard=0（seo-meta warn 1，desc 689 字元，舊有） | 無                                |
| #2905 福爾摩沙鳥類學     | MERGE-READY | 6872e1970d4aee193da4916c95e4c09b4a533ab2 | zh＋9 語共 50 條死鏈（`/zh-tw/...` 404）改成正確路由。de 清法戰爭（原為「Krieg des Opium-Krieg」）與 ru 李仙得（原為「Леоид де Бекке」）的錯標籤一併改正，兩處原本都是誤譯                               | 4/4 pass | 10 檔 hard=0（warn 6，舊有）                              | 10 檔 hard=0（另多 seo-meta 9）                     | 合併後補 provenance bump（見 Q1） |
| #2906 公視 vi            | MERGE-READY | 4588e84de9b05aa2f8d6b92e58bf0d6561455072 | 7 條 404 改成正確 vi slug，目標 translatedFrom 與 zh 母稿延伸閱讀一一對應                                                                                                                                | 4/4 pass | 1 檔 hard=0 warn=0                                        | 1 檔 hard=0（seo-meta warn 1，舊有）                | 無                                |
| #2907 新住民美食 hi      | MERGE-READY | c8ab9c1f4c0731f7886649fb5aa9bc19525cea76 | 3 條 404 改正。標籤與說明依譯文 sourceCommitSha `b1a5fea0` 版的 zh 母稿 L325-329 重譯，對照過內容忠實                                                                                                    | 4/4 pass | 1 檔 hard=0 warn=0                                        | 1 檔 hard=0 warn=0                                  | 無                                |

CI：七支都只跑 check-translation／frontmatter-gate／review／submission-standard 四項，全部 pass。七支都是 mergeable=MERGEABLE、mergeStateStatus=CLEAN、maintainerCanModify=true。

## 驗證方法

- **目標存在**：七支 PR 新增的 160 條站內連結（22+5+68+5+50+7+3），逐條在 origin/main 檔樹做 `<lang>/<category 小寫>/<slug>` 比對，0 missing。另外抽 curl 打正式站：`/politics/2026%20九合一選舉/`、`/culture/Shopping%20Design/`、`/vi/economy/taiwan-creator-economy/` 都回 200。
- **語意**：每條新目標都讀出它的 `translatedFrom`，再對照連結標籤（完整清單見本次 session 輸出），全部與原意圖相符。有一個 slug 名稱容易誤會，但對應是對的：#2906 的 `/vi/economy/taiwan-creator-economy/` 的 translatedFrom 是 `Economy/台灣動畫代工.md`，正是 zh 母稿要連的文章，所以是對的。這個 slug 命名是 main 上本來就有的問題，跟這支 PR 無關。
- **只動 URL**：逐行比對每對 −/+ 行，把 `](...)` 換成佔位符後，除了下列已在 PR 內文說明的變動，其餘全部相同：#2897 ru 巢狀連結收斂（ru/Politics/2026-taipei-mayoral-election.md L112）、#2905 de/ru 兩個標籤、#2907 三條說明文字。
- **#2897 抽檢**：不只抽 8 檔，68 檔都用腳本比對過：每檔語言前綴正確；22 份 provenance bump 全部驗算 OK（old hash = main 上 zh 的 body hash，new hash = PR 版 zh 的 body hash；兩份母稿是 政治獻金透明度、投票權門檻歷史）。
- 合併方式：repo 用 merge commit（例如 #2875 = d8478e2d1e，有兩個 parent），所以 PR 裡寫進 frontmatter 的 sourceCommitSha（5adc203bb1、129f9fe0f7）合併後在 main 上找得到。

## NEEDS-FIX

無。

## 要派工的人決定的題目

### Q1：#2897／#2905 改了 zh 母稿，卻沒有同步 bump 大批已經 fresh 的譯文 provenance，要不要在合併後由維護者補？

事實：

- **#2905**：zh `福爾摩沙鳥類學.md` 改了延伸閱讀。12 份譯文（ar/de/en/es/fr/hi/id/ja/ko/pt/ru/vi）在 main 上都是 sourceCommitSha=`fffa96c4b1`（zh 最新 commit），hash 也等於 zh 現值，也就是完全 fresh。PR 內文寫明「既有來源版本資訊保留」。合併後這 12 份會因為 zh 多了一個 commit、hash 也變了，被判成 stale。
- **#2897**：只 bump 了 22 份。另有 36 份譯文在 main 上的 hash 等於對應 zh 的舊 hash，合併後會轉成 stale：2026-taipei-mayoral-election ×12、taiwan-referendum-system ×12、taiwan-nuclear-debate ×7、chiang-wan-an ×3，再加 ja/voting-rights-threshold-history、vi/political-donation-transparency 各 1。其中 34 份同一支 PR 已經修好同樣的連結，語意上和新版 zh 一致。例如 taipei-mayoral 的 12 份本來就是 `585ff6641f` = zh 最新 commit。
- `semantic-noop-check.py` 不會把這種改動判成 no-op：URL 從 `2026 九` 變成 `2026%20九`，正規化後多出數字「20」。所以 babel 會花算力把約 48 篇重翻一次，也可能把譯者手工修過的內容覆蓋掉。
- 同一位作者在 #2891 有 bump，在 #2897 只 bump 一部分，在 #2905 不 bump，做法前後不一致。

選項：

- A. 照原樣合併，之後維護者用 `scripts/tools/lang-sync/bump-source-sha.py` 只 bump「main 上 hash == zh 舊 hash」的那些譯文（清單如上，共 12 + 36）。
- B. 請作者在 PR 內補 bump，之後再合併。
- C. 不處理，讓 babel 重翻。

**建議 A**。PR 本身沒錯，不必為這件事卡住貢獻者；bump 是機械操作，用 hash 等式就能證明安全。ja/voting-rights 與 vi/political-donation 不在 PR 內，bump 前先確認它們沒有同一條壞鏈（它們不在修改清單裡，推測本來就沒有這條連結）。

### Q2：#2905 號稱「十語」，但 en 與 vi 的延伸閱讀其實沒有被處理到

en/Nature/the-ornithology-of-formosa.md L159-163 的延伸閱讀是純文字，沒有任何連結（例如 `- **→ Robert Swinhoe (史溫侯)** — ...`）。vi 版沒有這一段。ja 版在 main 上本來就是正確連結。這不是 PR 的缺陷，是另一個缺口。建議另開 issue（good first issue）或留給 babel，不要擋 #2905。

## 順手發現的既有問題（不在這些 PR 的修改範圍）

- #2897 的檔案在 main 上本來就有兩條壞鏈（link-target warn，不是這次改出來的）：
  - knowledge/ja/Politics/political-donation-transparency.md L287 `/politics/中選会制度`，應為 `/politics/中選會制度`（用了日文新字體「会」）
  - knowledge/id/Politics/voting-rights-threshold-history.md L201 `/history/太陽花學運`，目標不存在，要先確認 zh 太陽花文章的正確 slug
- knowledge/hi/Politics/voting-rights-threshold-history.md 全篇（L35、158、162、193、201、202）把「九合一選舉」譯成 `साउथ-ओशन चुनाव`（意思是「南洋選舉」），是既有誤譯，可以交給 babel 或 hi 校對。

## LESSONS 候選

1. **改 zh 母稿的「只修連結」PR，provenance 處理是隱形成本**。只要 zh 動了一個字元，所有 fresh 譯文都會變 stale。URL 編碼差異又過不了 semantic-noop 正規化（`%20` 裡的數字會留下來），結果 babel 白白重翻。可以考慮兩個方向：(a) 讓 semantic-noop-check 把「只有 `](...)` 內 URL 變動」的 diff 也判成 no-op；(b) 在 CONTRIBUTING 寫明修 zh 連結時要 bump fresh 譯文，判準是 hash == zh 舊 hash。
2. **macOS 預設 locale 下 `sort | uniq -d` 會把不同的 CJK 檔名當成相同**：這次跨 PR 檔案交集比對誤報了一筆，加 `LC_ALL=C` 後才正確。比對 knowledge 路徑時要固定 C locale。
