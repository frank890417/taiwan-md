# 中文重寫後的舊譯文：清單與重譯計畫（2026-12-25）

中文整篇重寫，譯文還停在重寫前。清單在同資料夾的 `stale-after-rewrite-2026-12-25.tsv`，由這支工具產生（量 `origin/main` 5cd48882fd）：

```bash
python3 scripts/tools/lang-sync/rewrite-drift-check.py --out reports/babel/stale-after-rewrite-2026-12-25.tsv
```

| 分類 | 頁 | 篇 | 處置 |
|---|---|---|---|
| retrans，第一批 28 篇 | 336 | 28 | 整篇重譯 |
| retrans，其他 | 932 | 86 | 第一批做完接著做 |
| patch | 66 | 8 | 只補缺的段落與腳註，不可整篇覆蓋 |

`by` 欄是 human 的有 35 頁，是投稿者的譯文，不可直接覆蓋；第一批 28 篇裡沒有。主線一直在動，每次派工前重跑一次工具，以新結果為準。

第一版清單只數 `[文字](網址)`，漏了裸網址，把〈台灣綜藝〉〈紙風車劇團〉〈人間雜誌〉等沒過期的譯文列了進去。這版已改正，三篇都不在清單上。

## 順序

先試〈當兵〉〈台灣音樂產業與串流時代〉各 12 語，換人覆核過才放量。放量 26 篇、312 頁，一輪八篇，短的先做：

| 輪 | 中文 | 譯文檔名 | 中文 KB | 腳註網址 | 小標 |
|---|---|---|---|---|---|
| 1 | Nature/生態多樣性.md | biodiversity.md | 29 | 41 | 10 |
| 1 | Food/台灣新住民美食融合.md | taiwanese-new-immigrant-culinary-fusion.md | 29 | 35 | 11 |
| 1 | Nature/台灣步道文化與公民守護.md | trail-culture-and-civic-stewardship.md | 29 | 37 | 11 |
| 1 | Nature/台灣山岳與登山文化.md | taiwan-mountains-and-hiking-culture.md | 30 | 39 | 11 |
| 1 | Geography/台灣國家風景區系統.md | national-scenic-area-system.md | 30 | 47 | 11 |
| 1 | Lifestyle/台灣便利商店文化.md | convenience-store-culture.md | 31 | 43 | 11 |
| 1 | Society/社會運動與公民參與.md | social-movements-and-civic-participation.md | 31 | 47 | 11 |
| 1 | People/吳百福.md | momofuku-ando-instant-noodle-inventor.md | 31 | 36 | 12 |
| 2 | Art/台灣當代雕塑發展.md | development-of-contemporary-taiwanese-sculpture.md | 31 | 30 | 11 |
| 2 | Music/台灣電子音樂與派對文化.md | taiwan-electronic-music-and-party-culture.md | 32 | 44 | 13 |
| 2 | Art/台灣新媒體藝術.md | taiwan-new-media-art.md | 32 | 44 | 10 |
| 2 | Food/客家飲食文化.md | hakka-food-culture.md | 32 | 39 | 12 |
| 2 | Nature/台灣皇蛾.md | taiwan-atlas-moth.md | 33 | 44 | 10 |
| 2 | Food/台灣冰品文化.md | taiwanese-ice-cream-culture.md | 33 | 40 | 12 |
| 2 | Food/台灣眷村菜.md | military-dependents-village-cuisine.md | 33 | 44 | 10 |
| 2 | Technology/台灣資安產業發展.md | taiwan-cybersecurity-industry-development.md | 33 | 55 | 11 |
| 3 | Economy/台灣企業：台達電子.md | delta-electronics-taiwan-power-giant.md | 34 | 39 | 10 |
| 3 | Lifestyle/台灣高鐵.md | taiwan-high-speed-rail.md | 34 | 64 | 12 |
| 3 | Food/台灣手搖飲文化.md | hand-shaken-drink-culture.md | 35 | 55 | 14 |
| 3 | Lifestyle/台灣捷運發展史.md | history-of-taiwan-mrt-development.md | 35 | 56 | 10 |
| 3 | Music/台灣台語歌曲演進.md | taiwanese-hokkien-song-evolution.md | 36 | 33 | 9 |
| 3 | Society/台灣媒體總史.md | history-of-taiwan-media.md | 37 | 57 | 11 |
| 3 | History/台灣眷村歷史.md | taiwan-military-dependents-villages-history.md | 39 | 29 | 10 |
| 3 | Nature/台灣穿山甲.md | taiwan-pangolin.md | 40 | 32 | 10 |
| 4 | History/日治時期.md | japanese-colonial-era.md | 41 | 47 | 12 |
| 4 | Food/台灣麵包與烘焙.md | taiwan-bread-and-baking.md | 45 | 30 | 11 |

試做六語一件若能一次做完並有餘裕，就一篇十二語一件；做不完就拆成兩件（英日韓西法德／葡越印尼俄阿印地），一輪改四篇。

## 每件的做法與驗收

1. 動筆前與交件前各 `git fetch origin` 一次，看 `git log HEAD..origin/main -- 譯文檔`。主線已有新版就跳過那頁並寫明。
2. 每語 `prepare-batch.py --lang 語言 --input 清單檔 --groups 1 --outdir .lang-sync-tasks/語言`，再跑 `enrich-batch-targets.py .lang-sync-tasks/語言`。來源四欄與時間照任務檔填；任務檔的 status 欄會誤寫 fresh，不要信。
3. 先讀 `docs/editorial/per-language/TRANSLATION-語言.md` 與 SQUEEZE-MODELS-MAX-PIPELINE〈委派層 SOP〉。照中文最新版整篇重譯，不摘要，不沿用舊譯文的句子；腳註網址一字不改，站內連結轉成該語言路徑，subcategory 保留中文。
4. 機器檢查全過：`enrich-batch-targets.py --check`、`restore-footnote-urls.py --apply` 後 `verify-translation.py --json` 的 fails 為 0、`numeral-magnitude-check.py`、`verify-delegation-batch.sh`，以及 `rewrite-drift-check.py --ref 分支 --zh 中文路徑` 每頁都是 ok。
5. 機器過了再逐段對中文的人名、年份、數字、腳註位置，每語寫明對了幾處、改了幾處。
6. 中文原文有錯只記下，不順手改。做不完就交已完成的語言，半篇的檔還原。
