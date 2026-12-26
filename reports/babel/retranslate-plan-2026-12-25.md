# 中文重寫後的舊譯文：清單與重譯計畫（2026-12-25）

中文整篇重寫，譯文還停在重寫前。清單在同資料夾的 `stale-after-rewrite-2026-12-25.tsv`，由這支工具產生（量 `origin/main` a727c8d686，2026-12-26 重跑）：

```bash
python3 scripts/tools/lang-sync/rewrite-drift-check.py --out reports/babel/stale-after-rewrite-2026-12-25.tsv
```

| 分類 | 頁 | 篇 | 處置 |
|---|---|---|---|
| 第一批，已重譯上線 | 36 | 3 | 〈當兵〉〈台灣音樂產業與串流時代〉〈吳百福〉，正式站小標逐條對過，全數一致 |
| 第一批，待重譯 | 291 | 25 | 照下面的輪次做 |
| 清單外，待重譯 | 1,027 | 102 | 只估量，還沒排 |
| patch | 66 | 8 | 只補缺的段落與腳註，不可整篇覆蓋 |

第一批原本 28 篇 336 頁，另外 9 頁在這段時間被每日的翻譯產線換成新版（生態多樣性 6、電子音樂 1、資安產業 1、高鐵 1），不再重做。

`by` 欄是 human 的頁，最後是投稿者翻的，不可直接覆蓋。第一批待重譯的 291 頁都是 machine。主線一直在動，每開一輪前重跑一次工具，以新結果為準。

## 放量前的兩道抽查（2026-12-26）

**真的過期嗎**：從 25 篇裡抽 20 篇、各一頁，十二語都有。逐頁打開，對中文現在的小標與開場，20 頁都還是重寫前的內容，沒有誤標。例如〈台灣高鐵〉英文、〈台灣皇蛾〉西文、〈台灣國家風景區系統〉越文，小標和開場的人事都跟中文現行版完全不同。

**譯得對嗎**：用試做兩篇，隨機抽同樣 20 段中文（每篇 10 段，種子 1062），十二語逐段對人名、年份、數字、語意。單語錯超過 3% 就停那一語。

| 語言 | 抽 | 錯 | 處置 |
|---|---|---|---|
| en ja ko es fr de pt vi id ru hi | 各 20 | 各 0 | 放量 |
| ar | 20 | 1（5%） | 停，等另外抽驗過才補做 |

阿拉伯文的錯是金曲獎「報名」寫成「入圍」（正文與腳註 27）。同時把腳註 30 與正文的「無損音質」、〈當兵〉二兵「實領」誤寫成「領現金」一起改掉，共 5 處。20 段的樣本小，0 錯只表示沒抽到，不表示整語沒有錯。

## 估量

字數是中文字元乘以頁數；用量由試做 24 頁的實測換算（含覆核），是 cheyu 訂閱的週用量。

| 範圍 | 頁 | 中文字元 | 輸出 token | 快取寫入 | 快取讀取 | 週用量 |
|---|---|---|---|---|---|---|
| 第一輪 | 88 | 約 136 萬 | 約 200 萬 | 約 1,220 萬 | 約 6,900 萬 | 約 3% |
| 第一批全部 | 291 | 502 萬 | 約 660 萬 | 約 4,040 萬 | 約 2.3 億 | 約 11% |
| 清單外整篇重譯 | 1,027 | 1,882 萬 | 約 2,340 萬 | 約 1.4 億 | 約 8.1 億 | 約 37% |
| 清單外補譯 | 66 | 68 萬 | 不到 150 萬 | 不到 920 萬 | 不到 5,200 萬 | 不到 3% |

2026-12-26 08:31 量到週用量 24%。用到 80% 就停，不用付費點數與本機模型。

## 順序

一篇一件，十一語一次做完（先不做阿拉伯文），約 40 分鐘。照這個順序做：en ja ko es fr de pt vi id ru hi，做到 50 分鐘就收，只交整篇過檢查的語言。

- **第一輪**（88 頁）：台灣新媒體藝術、台達電子、新住民美食融合、山岳與登山、步道文化、便利商店、國家風景區、社會運動。前兩篇的舊譯文有已確認寫錯的內容，排最前面。
- **第二輪**：當代雕塑、生態多樣性（en ja vi id ru）、電子音樂（vi 已新）、客家飲食、冰品、皇蛾、眷村菜、資安產業（de 已新）。
- **第三輪**：高鐵（de 已新）、手搖飲、捷運發展史、台語歌曲、媒體總史、眷村歷史、穿山甲、日治時期。
- **第四輪**：麵包與烘焙，加上 25 篇的阿拉伯文（要先抽驗過）。

下面兩張表留著查檔名與結構數字。數字是中文版 e44933c7f6 的，動筆時以任務檔的 `expected_structure` 為準。

### 甲線

| 序 | 中文 | 譯文檔名 | 腳註 | 小標 | 圖 | curation 兩欄 |
|---|---|---|---|---|---|---|
| 1 | People/吳百福.md | momofuku-ando-instant-noodle-inventor.md | 36 | 12 | 3 | 有 |
| 2 | Economy/台灣企業：台達電子.md | delta-electronics-taiwan-power-giant.md | 62 | 10 | 3 | 有 |
| 3 | Food/台灣新住民美食融合.md | taiwanese-new-immigrant-culinary-fusion.md | 40 | 11 | 3 | 有 |
| 4 | Nature/台灣山岳與登山文化.md | taiwan-mountains-and-hiking-culture.md | 54 | 11 | 2 | 沒有 |
| 5 | Lifestyle/台灣便利商店文化.md | convenience-store-culture.md | 43 | 11 | 3 | 有 |
| 6 | Art/台灣當代雕塑發展.md | development-of-contemporary-taiwanese-sculpture.md | 49 | 11 | 3 | 有 |
| 7 | Food/客家飲食文化.md | hakka-food-culture.md | 39 | 12 | 4 | 有 |
| 8 | Food/台灣冰品文化.md | taiwanese-ice-cream-culture.md | 40 | 12 | 3 | 有 |
| 9 | Technology/台灣資安產業發展.md | taiwan-cybersecurity-industry-development.md | 55 | 11 | 2 | 有 |
| 10 | Food/台灣手搖飲文化.md | hand-shaken-drink-culture.md | 55 | 14 | 3 | 有 |
| 11 | Music/台灣台語歌曲演進.md | taiwanese-hokkien-song-evolution.md | 77 | 9 | 2 | 有 |
| 12 | History/台灣眷村歷史.md | taiwan-military-dependents-villages-history.md | 60 | 10 | 3 | 有 |
| 13 | History/日治時期.md | japanese-colonial-era.md | 64 | 12 | 3 | 有 |

### 乙線

| 序 | 中文 | 譯文檔名 | 腳註 | 小標 | 圖 | curation 兩欄 |
|---|---|---|---|---|---|---|
| 1 | Art/台灣新媒體藝術.md | taiwan-new-media-art.md | 44 | 10 | 3 | 沒有 |
| 2 | Nature/生態多樣性.md | biodiversity.md | 44 | 10 | 3 | 有 |
| 3 | Nature/台灣步道文化與公民守護.md | trail-culture-and-civic-stewardship.md | 36 | 11 | 4 | 有 |
| 4 | Geography/台灣國家風景區系統.md | national-scenic-area-system.md | 47 | 11 | 4 | 有 |
| 5 | Society/社會運動與公民參與.md | social-movements-and-civic-participation.md | 47 | 11 | 2 | 有 |
| 6 | Music/台灣電子音樂與派對文化.md | taiwan-electronic-music-and-party-culture.md | 44 | 13 | 2 | 有 |
| 7 | Nature/台灣皇蛾.md | taiwan-atlas-moth.md | 44 | 10 | 3 | 有 |
| 8 | Food/台灣眷村菜.md | military-dependents-village-cuisine.md | 44 | 10 | 3 | 有 |
| 9 | Lifestyle/台灣高鐵.md | taiwan-high-speed-rail.md | 64 | 12 | 3 | 有 |
| 10 | Lifestyle/台灣捷運發展史.md | history-of-taiwan-mrt-development.md | 56 | 10 | 2 | 有 |
| 11 | Society/台灣媒體總史.md | history-of-taiwan-media.md | 57 | 11 | 4 | 有 |
| 12 | Nature/台灣穿山甲.md | taiwan-pangolin.md | 71 | 10 | 3 | 有 |
| 13 | Food/台灣麵包與烘焙.md | taiwan-bread-and-baking.md | 92 | 11 | 4 | 有 |

## 每件的做法與驗收

1. 動筆前與交件前各 `git fetch origin` 一次，看 `git log HEAD..origin/main -- 中文檔 譯文檔`。主線已有新譯文就跳過那頁並寫明；中文版變了就照新的中文做。
2. 每語 `prepare-batch.py --lang 語言 --input 清單檔 --groups 1 --outdir .lang-sync-tasks/語言`，再跑 `enrich-batch-targets.py .lang-sync-tasks/語言`。輸出說有開著的 PR 碰到這篇，就跳過那頁並寫明。來源四欄與時間照任務檔填；任務檔的 status 欄會誤寫 fresh，不要信。
3. 先讀 `docs/editorial/per-language/TRANSLATION-語言.md` 與 SQUEEZE-MODELS-MAX-PIPELINE〈委派層 SOP〉。照中文最新版整篇重譯，不摘要，不沿用舊譯文的句子；腳註網址一字不改，站內連結轉成該語言路徑，subcategory 保留中文。其他前置欄位以中文檔現況為準：中文有 curation、curationReason 就保留，沒有就拿掉。
4. 六語平行跑檢查（把三個中文佔位換掉；結構沒過會停在那裡，不會去動網址）：

```bash
zh=中文路徑; s=譯文路徑; for l in 六語; do ( f=knowledge/$l/$s; t=.lang-sync-tasks/$l/_group-A.json; L=scripts/tools/lang-sync; { echo "=== $l"; python3 $L/enrich-batch-targets.py --check $t $f && { python3 $L/restore-footnote-urls.py knowledge/$zh $f --apply; python3 $L/verify-translation.py knowledge/$zh $f --json | grep -E '"(passed|warns|fails)"|FAIL|WARN'; python3 $L/numeral-magnitude-check.py knowledge/$zh $f; }; } > .lang-sync-tasks/$l/check.log 2>&1 ) & done; wait; for l in 六語; do cat .lang-sync-tasks/$l/check.log; done
```

   每語都要 ✅ 結構對上、`fails` 為 0、數字量級無可疑，再跑 `verify-delegation-batch.sh` 沒有 ❌，標 👀 的逐條看過。原始輸出整段貼進交件，不要只交表格。
5. 機器過了再逐段對中文的人名、年份、數字、腳註位置，每語寫明對了幾處、改了幾處。
6. 中文原文有錯只記下，不順手改。做不完就交已完成的語言，半篇的檔還原。

## 試做時出過的錯

四件試做的覆核都判可以上線，下面是機器量不到、由做的人或覆核的人讀出來的：

| 錯在哪 | 例子 | 怎麼做 |
|---|---|---|
| 漏掉小字 | 「風浪」只譯成風；「14 台電腦」整個掉了 | 每句的名詞與數量逐個對 |
| 意思變窄或變寬 | 「幹部」譯成軍官，「一年以上」譯成超過一年，「降價」譯成取消 | 不替中文下判斷，照原本的範圍寫 |
| 過去寫成現在 | 2014 年的報導寫成現行制度 | 有年份的事用過去式，或寫出年份 |
| 報名寫成入圍 | 金曲獎報名張數，阿文讀成入圍 | 報名、入圍、得獎分開寫 |
| 方向寫不清 | 「西進」直譯成往西 | 寫明是往中國 |
| 「中華」「中華民國」 | 民間單位看起來像中國的；法條引文沒加註 | 民間單位名不寫成 China，後面附中文原名；中華民國照該語指南加註台灣，法條引文也一樣 |
| 多帶了性別 | 俄、阿、印地文的動詞或職稱 | 中文沒寫性別就用不分性別的句型 |
| 名字認不出來 | 樂團只有音譯；公司英文名查無出處 | 第一次出現附漢字或通行寫法；查不到官方名就用拼音加漢字 |
| 同語言各篇寫法不同 | 俄文金馬獎兩種寫法 | 獎項、作品、機構先在 `knowledge/語言/` 搜站上既有寫法 |
| 描述欄縮水 | 少了中文有的人名與事件 | 描述完整翻，不為字數提醒硬砍 |
| 中文版沒有的句子 | 日、韓文自己補了單位說明 | 不加料；非加不可就在交件寫明 |

## 還沒解決的

重譯完的頁，`contributor_guard.py` 會判成「人寫的」（〈當兵〉英文、〈音樂產業〉阿文實測都是）。翻譯產線以後不會自動更新它們，中文再改時只會記進 `human-translation-stale.tsv` 等人處理。要不要改成照機器譯文自動更新，還沒決定。
