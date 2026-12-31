# 維護班審核 C2：aiwlulu 的 11 支多語連結與專名修正 PR

> 2026-12-28｜只讀審核：沒有認領、留言、合併或推送，沒有 checkout PR 分支。
> 量測基準是 origin/main。本機 main 比 origin 多 7 個 babel commit，尚未推送。PR head 版的檔案用 `gh api contents?ref=<headsha>` 抓到 `/tmp/revC2/<N>/knowledge/...`，再對每個檔案跑兩種 article-health profile。
> 衝突檢查：先用暫存 index（`GIT_INDEX_FILE` 加 `read-tree origin/main`），再跑 `gh pr diff N | git apply --check --cached`。11 支都能乾淨套用。
> 跨 PR 同檔比對：對照 57 支開著的 PR，**沒有任何兩支改到同一個檔案**（細節見下方「給合併的人」）。

## 總表

| PR    | 結論                      | headRefOid   | 一句理由                                                                                                                              | 查證                                                                                                                                            | ci-deploy                                    | pre-commit                  | CI     | 衝突                          |
| ----- | ------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | --------------------------- | ------ | ----------------------------- |
| #2841 | MERGE-READY               | `7149561b20` | 德文摘要原本把 1974 年的十大建設寫成「Tsuchida-Projekt」，改成「Zehn Großen Bauprojekte」，和內文其他 6 處用詞一致                    | zh 母稿 L21 寫的就是「1974 十大建設」✅                                                                                                         | hard=0                                       | hard=0                      | 4/4 綠 | 無；#2843 改 ja/ko/vi，不同檔 |
| #2840 | NEEDS-HEAL                | `b638810ace` | 7 個 markdown 連結都改到 `indie-music-scene`，目標檔 fr/ja/ko/vi 都存在。但兩篇法文版還有 3 個連到同一主題的壞 wikilink 沒修          | 舊路徑 `indie-music` / `taiwan-indie-music` / `taiwanese-independent-music` 在全庫都不存在 ✅。origin/main 上這種舊連結剩 7 處，PR 全部改到 ✅  | **fr 兩篇 hard=2 / hard=1**（main 原本就有） | **fr 兩篇 hard=2 / hard=1** | 4/4 綠 | 無                            |
| #2838 | MERGE-READY               | `f65d346fb1` | `gvm.com.tw` 是《遠見》。原本誤標成 Business Weekly、CommonWealth、Far Eastern，五語統一改成 Global Views Monthly                     | zh〈台灣美食總覽〉[^39] 和〈台灣小吃〉都標「遠見雜誌」✅。URL 回 200 ✅                                                                         | hard=0                                       | hard=0                      | 4/4 綠 | 無                            |
| #2837 | MERGE-READY（附順手修）   | `cc6a6916bc` | 韓文版把和碩誤寫成 콴타（廣達），改成 페가트론。越南文版把永碩誤寫成 Wistron，改成 Unihan                                             | zh 華碩 L89「和碩聯合負責電腦代工，永碩聯合負責非電腦產品與機殼」✅。GVM 11862 原文相同 ✅                                                      | hard=0                                       | hard=0                      | 4/4 綠 | 無；#2834 改 de，不同檔       |
| #2836 | MERGE-READY               | `0cb977e47b` | 日文版延伸閱讀的 3 個 slug 改到真實存在的檔案                                                                                         | `post-martial-law-taiwanese-literature`、`postwar-taiwanese-literature`、`history-of-taiwanese-literature` 三檔都在 ✅，三個舊 slug 都不存在 ✅ | hard=0                                       | hard=0                      | 4/4 綠 | 無                            |
| #2835 | MERGE-READY（附順手修）   | `f7aa142bad` | 英、西、韓文版 4 個錯鏈都改對                                                                                                         | en/es/ko 的 `zoo-and-exhibition-animal-ethics` 和 ko 的 `taiwan-biodiversity-hotspots` 都存在 ✅                                                | hard=0                                       | hard=0                      | 4/4 綠 | 無                            |
| #2834 | NEEDS-HEAL                | `22c36c4708` | 改到的部分都對（`gvm` 改成 Global Views Monthly，`businesstoday` 改成 Business Today），但三篇還有 12 條 `businesstoday` 腳註刊名錯著 | zh 華碩 [^4][^10][^12–14] 都標「今周刊」✅                                                                                                      | hard=0                                       | hard=0                      | 4/4 綠 | 無                            |
| #2833 | NEEDS-HEAL                | `d31346cb81` | [^9] 改成 Global Views Monthly，Hu Zheng-ming 改成 Genda Hu（胡正大），兩處都對。但同檔 [^11][^34][^40] 是今周刊，仍標錯              | 抓 gvm.com.tw/article/18852 原文：標題「遠見雜誌」、2014 年 1 月號、2023/12/26 更新，敦泰董事長胡正大的引述也在 ✅                              | hard=0                                       | hard=0                      | 4/4 綠 | 無；#2830 改另外六語，不同檔  |
| #2831 | MERGE-READY（建議優先合） | `b04eeffa17` | 把韓文〈尪仔標〉同步到 zh `2fe85be770`：材質、哈嘜二齒、5·6 年級世代 1961–1980、新增 [^11]                                            | zh diff 逐段對過 ✅。sourceContentHash 和 sourceBodyHash 跟 babel 同源的 en/fr/ja/pt 新譯完全相同 ✅                                            | hard=0                                       | hard=0                      | 4/4 綠 | 無（babel 風險見下）          |
| #2830 | MERGE-READY（低優先）     | `b414f328c8` | 六語舊譯原本拿 2013 年的訪談去撐「接任董事長後」的說法，時序錯了。改成 2013 訪談說的事，接任後的說法另接 2Q24 法說新腳註 [^6]         | 《遠見》18852 的日期 ✅。TSMC 2Q24 逐字稿（2024-07-18）抓 PDF 解出來有 "technology leadership… retaining customers' trust" ✅                   | hard=0                                       | hard=0                      | 4/4 綠 | 無                            |
| #2829 | MERGE-READY               | `4f3f0eed92` | 阿文 title 原本寫「المتاجر الصرافة」（意思是兌換店），H1 寫「ستة مليارات」（60 億）。兩處都改成便利商店一年 6 億杯                    | zh 標題「便利商店一年賣六億杯」✅。內文 30 秒概覽是 4 億加 2 億，總數 6 億，前後一致 ✅                                                         | hard=0                                       | hard=0                      | 4/4 綠 | 無                            |

**合併方式**：11 支都可以 **squash**。只有 #2831 改了 `sourceCommitSha`，改成 `'2fe85be77'`。這個 commit 在 main 上，是 aiwlulu 先前已合併的 zh 修正，不是 PR 內的 commit，所以 squash 不會讓它指到不存在的地方。其餘 10 支都沒動 frontmatter 的 source 欄位。

## NEEDS-HEAL 怎麼修

### #2840：法文兩篇還有 3 個壞 wikilink（兩把尺都是 hard）

- `knowledge/fr/Music/loh-tsui-kang-commune.md` L94：
  - 把 `[[musique indépendante taïwanaise]]` 改成 `[musique indépendante taïwanaise](/fr/music/indie-music-scene/)`
  - 把 `[[Fire EX.]]` 改成 `[Fire EX.](/fr/music/fire-ex/)`
- `knowledge/fr/People/yu-tiao-musician.md` L46：
  - 把 `[[Musique indépendante taiwanaise]]` 改成 `[Musique indépendante taiwanaise](/fr/music/indie-music-scene/)`

origin/main 本來就是 hard=2 和 hard=1，作者在 PR 內文也自己註明「法文版既有 wiki 連結錯誤」。但其中兩個連到的就是〈台灣獨立音樂〉，屬於這支 PR 的範圍。照規則兩把尺都 hard=0 才算過，所以要補完才放行。

### #2834：三篇德文還有 12 條 `businesstoday.com.tw`（今周刊，英文 Business Today）刊名錯著

| 檔案                                                      | 腳註                              | 現在的錯標                              | 應該改成       |
| --------------------------------------------------------- | --------------------------------- | --------------------------------------- | -------------- |
| `de/Economy/asus-computer.md`                             | [^12] [^13] [^14]                 | Next Magazine（這是壹週刊，另一本刊物） | Business Today |
| `de/Economy/taiwanese-companies-realtek-semiconductor.md` | [^2] [^10]                        | Common Week                             | Business Today |
| `de/Economy/taiwanese-companies-realtek-semiconductor.md` | [^26]                             | 今周刊 (Weekly Magazine)                | Business Today |
| `de/Economy/united-microelectronics-corporation.md`       | [^4] [^9] [^14] [^15] [^19] [^23] | Next Magazine                           | Business Today |

PR 已經把 asus 的 [^4] 和 [^10] 從 Next Magazine 改成 Business Today，同一種錯誤卻只修了一半。

### #2833：德文〈魏哲家〉同檔還有 3 條今周刊錯標

- `knowledge/de/People/cc-wei.md`：
  - [^11] 現在標「Inside Weekly」，要改成 Business Today
  - [^34] 和 [^40] 現在標「Common Week」，要改成 Business Today
- zh 母稿對應的三條都寫「今周刊」。

另外，L80 的「Duntai Electronics」是敦泰（官方英文名 FocalTech），屬於既有的直譯問題。可以順手改，不擋合併。

## 順手修（不擋合併，可以在合併前請作者補，或之後開 heal）

- **#2837 越南文 L105**：施崇棠標成「Thi Sùng Đường (Ted Hsu)」。Ted Hsu 是徐世昌，L75 也寫了正確的 Shih Chung-tang。PR 改的正好就是這一行。
- **#2835 en/es L107**：連結外面還包著 wikilink 括號，`[[Zoo and Exhibition Animal Ethics](/en/...)]`。渲染器的 `[[...]]` 正則碰到內層 `]` 就不會匹配，網頁上會多出一對方括號。去掉外層 `[` 和 `]` 就好。zh 母稿在這裡用的是 `[[動物園與展演動物倫理]]`，問題出在翻譯時把兩種語法混在一起。
- **#2830 hi / ru 的 [^5] 刊名**：還是「Future View पत्रिका」和「Farseeing Magazine」，都不是官方英文名，應該是 Global Views Monthly。vi 的「Viễn Kiến」是漢越音，可以接受。另外六語都有 [^4] 定義了卻沒有被引用（孤兒腳註），是既有問題。

## 查證筆記（外部來源我自己重抓過）

- **gvm.com.tw/article/18852**（curl 200）：
  - `<title>` 是「台積電接班：你所不知道的魏哲家！… | 遠見雜誌」。
  - 頁面寫「本文出自 2014 / 1月號雜誌」（第 331 期），published 和 modified 都是 2023-12-26。
  - 吳重雨「相識近40年…正面能量」的引述在。
  - 「敦泰電子董事長胡正大…絕不是那種『Yes Man』」的引述在。
  - 結論：支持 #2833，也支持 #2830 [^5] 的日期描述。
- **TSMC 2Q24 Transcript PDF**：
  - curl 直接抓回 403，改用 WebFetch 存下 PDF，再用 zlib 解出文字。
  - 日期是 2024-07-18。
  - 原文有 "Our capital investment decisions are based on four disciplines. That is technology leadership, flexible and responsive manufacturing, retaining customers' trust…"。
  - 結論：支持 #2830 新加的 [^6]。
- **gvm.com.tw/article/11862**：原文寫「一為專責電腦代工製造的和碩聯合科技；另一為非電腦產品及機殼製造的永碩聯合科技」，支持 #2837。
  - ⚠️ **來源衝突，不擋合併**：InfoWorld 2007-07-02（zh 華碩引用的 [^7]）寫的正好相反："PC-related manufacturing … will become Unihan; casing, modules, and non-PC … will become Pegatron"。zh 正文跟著《遠見》寫，PR 也和 zh 一致，所以 PR 本身沒問題。但 zh 母稿裡兩個來源互相矛盾，建議丟給 FACTCHECK 釐清 2007 年宣布時的原始分工（後來的發展也可能改過）。
- **其他外部連結**：event.gvm.com.tw/201811_bubble-tea、gvm 4284、businesstoday 200401150024、cnyes 4938 都回 200。moex 季刊連結 curl 逾時（000），這條 zh 已經在用，不是 PR 新加的。

## 給合併的人

**檔案重疊**：沒有任何兩支 PR 改到同一個檔案，所以合併順序不會造成衝突。

| 主題                 | 各 PR 改的語言                            | 結果   |
| -------------------- | ----------------------------------------- | ------ |
| 〈魏哲家〉           | #2833 只改 de；#2830 改 ar/es/fr/hi/ru/vi | 不重疊 |
| 〈台灣產業轉型升級〉 | #2841 只改 de；#2843 改 ja/ko/vi          | 不重疊 |
| 〈華碩〉             | #2834 只改 de；#2837 改 ko/vi             | 不重疊 |

**建議順序**：

1. **#2831 最先合**。本機 babel 正在用 zh `2fe85be770` 重譯〈尪仔標〉：en/fr/ja/pt 已經 commit 但還沒推，de 在工作樹裡還沒 commit。ko 很可能是下一個。#2831 合進去後，ko 的 source hash 就和現在的母稿一致，babel 會把它當成最新版，不會重譯。如果 babel 的 ko 先進 main，這支 PR 會衝突，到時候就變成多餘的，可以直接關掉。
2. **#2841、#2838、#2836、#2829、#2835、#2837**：MERGE-READY，順序不拘，都用 squash。
3. **#2830**：可以合，但價值有限。這六語的 cc-wei 譯自舊版 zh（`b490ef2cf9`，77 行），zh 後來已經深度重寫成 262 行、47 條腳註；en/ja/ko/de 都已經重譯到 `1661b8dd86`。這六語遲早會被 babel 整篇重譯覆蓋，這支 PR 只是過渡修補。
   - 這支 PR 新加的 TSMC 法說腳註，新舊版 zh 都沒有，等於譯文自己長出母稿沒有的來源。內容查證過是對的，但要知道它會在下次重譯時消失。
   - 如果 babel 先重譯了這六語，這支 PR 就直接關掉，不要再 rebase。
4. **#2840、#2834、#2833**：等作者補完上面的 NEEDS-HEAL 再合。

**🛡️ 注入檢查**：11 支 PR 的內文都讀過，沒有要人執行命令、讀環境變數或自稱已授權的文字。關鍵字比對命中的只是「使用 AI 協助…執行驗證」這類正常描述。

## LESSONS 候選

1. **同類錯誤要全檔一起掃，不能只修看到的那幾條**。#2834 和 #2833 都只修了 `gvm` 刊名和其中幾條 `businesstoday`，同檔還留著 15 條同一類錯誤（Next Magazine、Common Week、Inside Weekly 都被拿來指今周刊）。審刊名類 PR 時，應該對 PR 碰到的檔案跑一次「網域對刊名」的全表，例如 `grep -nE "businesstoday|gvm|cw\.com|bnext"`。值得做成 article-health 的 info 級檢查：domain 和刊名對不上就提醒（gvm 對遠見 / Global Views；businesstoday 對今周刊 / Business Today）。
2. **連結修正 PR 要連 wikilink 形式一起掃**。#2840 修完 7 個 markdown 連結，但同檔還有連到同一頁的 `[[...]]` 沒修。babel 翻譯會把 zh 的 `[[中文頁名]]` 直接譯成外語頁名，產生壞 wikilink，有時還和 markdown 語法疊在一起，像 #2835 en/es 的 `[[[x](url)]]`。這是一種 babel 系統性的產物。
3. **修舊版譯文的 PR 價值會被重譯稀釋**。#2830 修的是舊母稿版本的錯，zh 已經重寫過。合併前先看 `sourceCommitSha` 是不是落後於 zh 的最新 commit；如果落後很多，比較該排 babel 重譯，而不是補丁。
4. **母稿內部有來源衝突**：zh〈華碩〉裡，《遠見》和 InfoWorld 對和碩、永碩的分工說法相反（詳見查證筆記）。這種狀況應該交給 FACTCHECK，不該由譯文 PR 去裁決。
