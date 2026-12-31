# Heal：#2937 譯文 subcategory 補齊 + #2951／#2937 metadata-stale bump

> 修補分身，2026-12-30。依 review-C.md §Q1、§Q2 建議 A。底座：main `f519bf2004`（已含 #2937 `cb476b5ee8`、#2951 `5296f75625`），開工時 `git fetch` 後與 origin/main 同步。不 push。

## 1. subcategory 改值（19 份，與 Q2 清單數量一致）

先 grep 確認實際路徑與現值，19 份全部吻合 Q2：

| 文章                                                         | 語言                                | 舊值 → 新值               |
| ------------------------------------------------------------ | ----------------------------------- | ------------------------- |
| `Culture/yilan-international-childrens-folklore-festival.md` | ar/de/en/es/fr/id/ja/pt/ru/vi（10） | '節慶活動' → '節慶與禮俗' |
| `Culture/yuejin-lantern-festival.md`                         | hi（1）                             | '文化產業' → '節慶與禮俗' |
| `Culture/yimin-festival-hakka.md`                            | hi/id/ja（3）                       | '民俗信仰' → '宗教與民俗' |
| `Economy/dadu-plateau-machine-tool-cluster.md`               | ar/hi/ja/ko/ru（5）                 | '傳統產業' → '經濟發展'   |

這四篇的其他語言譯文本來就是新值（grep 過，沒有殘留舊值）。

## 2. bump-source-sha

`--zh-list` 限定六篇 zh：宜蘭童玩節、月津港燈節、義民祭、台灣機械工具產業、工具機聚落、中華台北。

- dry-run：範圍內 31 份，would-bump 31（metadata-stale=31，punct-only=0，curation-only=0），skipped 0。
  - 中華台北 12 份 → `eae6856c`（#2951）
  - 上述 19 份 → `99d02966`（#2937）
  - 台灣機械工具產業的 12 份譯文本來就是真 stale（body 有變），**不在命中清單裡**，所以沒動到。#2937 其他三篇沒有不在這 19 份裡的 metadata-stale 譯文。
- 清單裡沒有 body hash 不同的真 stale 檔。31 份在工作樹上只有我改的 19 份是 dirty，沒有其他寫手的改動。
- `--apply`：bumped 31。diff 抽查：只動 `sourceCommitSha`，`sourceContentHash`／`sourceBodyHash` 不變。中華台北 12 份另外同步了 `imageCredit`（刪掉「，CC0」）並新增 `imageLicense: 'CC0 1.0'`，和 Q1 預期一致。
- 合計 31 檔，+74／−62。

## 3. 兩把尺（31 檔）

- `--profile=ci-deploy`：hard=0，warn=0
- `--profile=pre-commit`：hard=0，warn 都是既有的譯文 description 過長（ja/ko/hi/ar，規則寫明不要硬砍譯文）。`prettier-url-stability` 有實際量到，hard=0 warn=0，沒有「沒量到」。
  - 有一條 `subcategory-translation-parity` warn L15 回報 dadu 某份譯文還是 '傳統產業'。逐檔單跑這項檢查，5 份 dadu 都是 warn=0，檔案裡也都是 '經濟發展'。研判是 pre-commit profile 讀的是 git index（尚未 staged 的舊版），commit 時 hook 會用 staged 內容重量。

## 未處理／留給派工的人

- 沒碰其他寫手的檔（babel 譯文、jensen-huang、mango-diplomacy、郭雪湖等）。
- 未 push。
- LESSONS 候選沿用 review-C #1：把 `subcategory` 加進 `SYNC_SCALAR_FIELDS`，這次的 19 行手改就不必再做。
