# PBS NewsHour 為什麼被標成「低」，以及「未分級」狀態（2026-12-31）

> 網站工程。改到的檔：`SOURCES.md` §四 4.2、`scripts/tools/lib/citation_score.py`、`scripts/tools/citation-score.py`、`src/utils/citation-score.ts`、`src/i18n/latest.ts`、文章模板與深色樣式各一條等級小標樣式、兩支新測試。

## 一、發生了什麼

〈豪豬法案與美台軍售〉第 23 條腳註引 PBS NewsHour（`pbs.org/newshour/world/taiwans-president-defends-u-s-arms-purchases-after-trumps-visit-to-china`），文章頁腳註前的等級小標顯示「低」。可是 SOURCES.md §4.1 寫「有具名編輯台、會更正的轉述者＝中」，PBS 是美國公共電視網，跟公視、NHK 同一類。

## 二、原因：兩件事疊在一起

1. **表沒收**：SOURCES.md §4.2 網域分級表沒有 `pbs.org`。同一篇另外還有 15 個網域也沒收，合計 16 個：

   ```
   $ python3 scripts/tools/citation-score.py knowledge/Society/豪豬法案與美台軍售.md   # 改之前
   未列網域（照低算，請補表）：breakingdefense.com、cbsnews.com、chinanews.com.cn、cnbc.com、csmonitor.com、
   defensenews.com、everycrsreport.com、foreignaffairs.com、foreignpolicy.com、mfa.gov.cn、news.cn、npr.org、
   pbs.org、rand.org、scmp.com、warontherocks.com
   專業引用分 55.2
   ```

2. **網站分不出「沒收」跟「低」**：工具對表上沒有的網域記 `grade="低"`、權重 0.2（§4.2 開頭的規則，權重這部分是對的）。但網站資料 `src/data/citation-scores.json` 每條腳註只有 `h／m／l／s` 四種代碼，「還沒分級」跟「分過、判定為低」都寫成 `l`，畫面就都顯示「低」。讀者看到的是一個判斷，實際上那裡還沒有人判斷過。

全站量起來，這不是 PBS 一家的問題：改之前網站資料裡標 `l`（低）的腳註有 11,174 條。改之後同一批變成 `l` 3,867 條、`u`（未分級）7,274 條，另外 33 條因為這次補表變成中或高。也就是說，網站上原本標「低」的腳註，約三分之二其實是還沒分級。

## 三、怎麼改

### 1. 補表（SOURCES.md §4.2）

照 §4.1 三個問題逐一歸類，每個網域一行理由寫在 §4.2 表下方。

| 網域               | 等級   | 理由（摘要）                                                                       |
| ------------------ | ------ | ---------------------------------------------------------------------------------- |
| pbs.org            | 中     | 美國公共電視網，NewsHour 是它的新聞節目，公共媒體                                  |
| npr.org            | 中     | 美國全國公共廣播電台，公共媒體                                                     |
| cbsnews.com        | 中     | 電視網新聞部，主流媒體                                                             |
| cnbc.com           | 中     | NBC 環球旗下財經新聞台，主流媒體                                                   |
| defensenews.com    | 中     | 國防專業新聞媒體。轉述政府與廠商，不是原件                                         |
| breakingdefense.com | 中    | 國防專業新聞媒體                                                                   |
| foreignaffairs.com | 中     | 外交關係協會（CFR）出版的評論期刊，有編輯審稿但不走同儕審查                       |
| foreignpolicy.com  | 中     | 外交評論雜誌，主流媒體                                                             |
| warontherocks.com  | 中     | 國防外交評論網站，有編輯審稿，文章是作者觀點                                       |
| rand.org           | 高     | 研究機構                                                                           |
| everycrsreport.com | 高     | 非營利組織轉存國會研究處（CRS）報告全文，內容是政府原件                           |
| csmonitor.com      | 不列   | 自述由 The First Church of Christ, Scientist 擁有，屬 §四開頭「宗教團體經營的報紙」 |
| scmp.com 等四個    | 不列   | 卡片指定：牽涉立場，等哲宇決定                                                     |

查過的公開頁：
- csmonitor.com/About：「The Monitor is owned by The First Church of Christ, Scientist」。
- foreignaffairs.com/about-foreign-affairs：「Foreign Affairs is published by the Council on Foreign Relations (CFR)」。
- everycrsreport.com/about.html：「EveryCRSReport.com is managed by the American Governance Institute, a 501(c)(3) nonprofit」。
- PBS 的更正頁我猜的網址 `pbs.org/newshour/about/corrections` 回 404，所以理由裡沒寫「有更正頁」，只寫查得到的部分。

**兩個要哲宇看一眼的判斷**：

- `everycrsreport.com` 放高：依據是內容就是 CRS 原件，跟 `web.archive.org` 照原網址分級同一個道理。反方論點是它畢竟是第三方轉存。維基文庫也轉存原件卻是低，差別在維基文庫任何人都能編，EveryCRSReport 是程式照官方報告轉存。官方版在 `crsreports.congress.gov`（`.gov`，本來就是高）。
- `rand.org` 放高：研究機構。但這個網域也有評論文章（本篇第 34 條引的就是 commentary），網域分級分不出報告跟評論。要更保守可以改中。
- `csmonitor.com` 我沒列，原因是 SOURCES.md 自己的規則（宗教團體經營的報紙等哲宇決定），卡片沒提到它。

### 2. 第五種狀態「未列」（u）

- `scripts/tools/lib/citation_score.py`：表上沒有的網域，`grade` 改記 `"未列"`（常數 `UNLISTED`），權重照 `weights["低"]` 取，所以分數一分不變。`grades` 多一格 `未列`。
- `scripts/tools/citation-score.py`：`GRADE_CODE` 加 `未列 → u`。網站資料 `g` 從三格變四格 `[高, 中, 低, 未列]`。命令列明細多印「未列 N」。
- `src/utils/citation-score.ts`：`fn` 的型別加 `u`，腳註小標顯示 `citation.unrated`（「未分級」）。總覽那一行有未列時多一段「未分級 N」。舊的三格資料照樣能讀（第四格當 0）。
- `src/i18n/latest.ts`：14 個語言加 `citation.unrated`，分級說明末尾加一句「未分級：分級表還沒收的網站，暫時照低的權重算」。zh-TW 為準，其他 13 語跟這個檔原本的 `citation.*` 一樣待母語者校。
- 樣式：`cite-grade-u` 先給一條虛線框，讓它跟「低」的實線框分得開。正式的色碼與符號規範在下一張卡（來源等級視覺規範＋/brand/），到時候整組換掉。

**沒改的**：權重、分母加 3、同單位上限 5 筆、去重規則、平台網址「發布者不在表上算低」（那是分過級的判斷，不是未列）。

## 四、驗證

**算法沒變**：用改之前的 SOURCES.md 跑新舊兩版程式，全站 1,577 篇分數逐篇相同，每篇「舊的低＝新的低＋未列」：

```
articles 1577, score diffs 0; old-low == new-low + unlisted for every article
```

**PBS 那篇**（改之後）：

```
| 23 | 中 | 0.6 | PBS NewsHour | 補充／補充 | 是 | https://www.pbs.org/newshour/world/... |
| 19 | 未列 | 0.2 | csmonitor.com（未列，權重照低算，請補進 SOURCES.md §四 4.2） | ...
腳註 51 條，去重後 51 筆，計分 51 筆（高 19／中 26／低 0／未列 6），同單位上限擋下 0 筆，計入 51 筆
未列網域（照低算，請補表）：chinanews.com.cn、csmonitor.com、mfa.gov.cn、news.cn、scmp.com
專業引用分 66.3
```

網站資料：`Society/豪豬法案與美台軍售` 的 `fn["23"]` 是 `m`（中），`fn["19"]` 是 `u`（未分級），`g` 是 `[19, 26, 0, 6]`。

**補表的分數影響**（這是改表本身帶來的，§四開頭寫明「改表就是改尺」）：18 篇分數上升，最大是本篇 55.2 → 66.3，其次〈清法戰爭〉37.6 → 42.4、〈臺灣前途決議文〉38.3 → 41.7。〈鄭麗文〉43.0 → 45.0，剛好跨過普查 B 級的專業引用分門檻 45（design 報告 §九），下次普查會多出這一篇，B 級還要看其他條件。

**測試**：

```
$ python -m pytest tests/test_citation_score.py tests/article_health/test_census.py tests/test_curation_tag.py -q
41 passed
$ node --experimental-strip-types --test tests/citation-score.test.mjs
pass 2  fail 0
```

## 五、沒做到或不確定

- 沒跑整站建置、沒截文章頁畫面：這個工作樹沒有 node_modules。腳註小標的 HTML 由 `injectCitation` 產生，測試直接呼叫真的函式驗過。模板本身沒改邏輯。
- 全站還有 3,187 個未列網域、6,400 條未列腳註。這次只補了 PBS 那篇的 16 個，現在它們在網站上會顯示「未分級」。
- 「未分級」在 13 個外語的用字沒有母語者看過。

## 六、怎麼還原

`git revert` 這個 commit 即可。網站資料 `src/data/citation-scores.json` 是建置時產生的（gitignored），下次 `npm run prebuild:citation` 就回到三格。
