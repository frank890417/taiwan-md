# review-B：aiwlulu 多語譯文校正五支 PR 唯讀審核（2026-12-29）

審核分身唯讀執行：沒有 checkout PR 分支、沒有執行 PR 內程式、沒有留言或合併。量測站在 origin/main（fetch 於本日），PR 版檔案經 `gh api contents?ref=<headRefOid>` 抓到 /tmp/revB/，用 main 上的 `article-health.py` 量。工作樹沒動。

五支都過 `pr-safety-check.py`（exit 0，只動內容檔），CI 四項（check-translation／frontmatter-gate／review／submission-standard）全綠，mergeable=MERGEABLE、mergeStateStatus=CLEAN、maintainerCanModify=true。PR 內文沒有夾帶指令或授權宣稱。

## 總表

| PR                      | 結論                       | headRefOid                               | 一句理由                                                                                                                                                               | CI       | ci-deploy                                       | pre-commit                                 | 維護者可推的格式修補 |
| ----------------------- | -------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------- | ------------------------------------------ | -------------------- |
| #2890 議員制度 11 語    | MERGE-READY                | 3940c879e0540bc365259ebb8e915cb2672df18e | 11 語都改成 zh b2af2e4871 的時序（2005-12-03／2008-01-12／2009-12-05），雲林嘉義錯開與 12/13 的錯誤說法全部移除；frontmatter 的 source hash 我自己重算過，跟 zh 對得上 | 4/4 pass | 11 檔都是 hard=0（warn 跟 main 相同）           | 11 檔都是 hard=0（warn 1–2，跟 main 相同） | 無                   |
| #2892 台灣小吃 5 語     | MERGE-READY                | 518e4ded9105b53af405470b1100dffd308d47ff | 五處刊名誤譯（Trend-Magazin／View Magazine／Farandasi／Yanxue／Дальнее видение）統一改成出版社官方英文刊名 Global Views Monthly，URL 沒動                              | 4/4 pass | 5 檔都是 hard=0                                 | 5 檔都是 hard=0                            | 無                   |
| #2895 雲林縣 5 語       | MERGE-READY                | 4b29df807d8cc848cc8e69694bacc8dab3b92e44 | ar／hi／ja 把「公頃」寫成「平方公里」（差 100 倍），改回 2,255／2,603 公頃後跟 zh 和台塑官網一致；es 千分位、vi 單位只是統一寫法                                       | 4/4 pass | 5 檔都是 hard=0                                 | 5 檔都是 hard=0                            | 無                   |
| #2900 台灣建築 4 語     | MERGE-READY（附待決題 Q1） | ebe0f72a2e311e185f07f0ae446fcc671b13bd53 | 「1934 年完工」改成 1914 第一期、1920 改制州廳、1934 擴建到現規模，跟臺中市文資處原文相符；但現行 zh 母稿已經整段刪掉                                                  | 4/4 pass | 4 檔都是 hard=0（ar/fr/hi 的 warn 從 1 降到 0） | 4 檔都是 hard=0                            | 無                   |
| #2908 余光中／現代詩 es | MERGE-READY                | 472c23d2a2964cfccba43df72aaccf5706e81b24 | 陳映真的陰性 `Escritora` 改成 `Escritor`，拼法統一為目的頁的 Chen Yingzhen；瘂弦的 Yuxian／Yen Hsien 改成目的頁和英文維基都用的 Ya Hsien                               | 4/4 pass | 2 檔都是 hard=0                                 | 2 檔都是 hard=0                            | 無                   |

## 逐支查證紀錄

### #2890：fix(i18n) 同步〈議員制度〉十一語的縣市議員選舉時序

- 母稿對齊：zh `knowledge/Politics/議員制度.md` 在 b2af2e4871 之後沒再變動。be13f04522 到 b2af2e4871 只改了概覽、一個 H2、兩段正文和 [^1]/[^3] 兩條腳註，PR 改的範圍跟這份 zh diff 完全對應。
- 11 語都有 2009（3 處）、CEC 18789 連結和第七屆公告 PDF 連結。舊稿的「12 月 13 日」和「雲林、嘉義因補選錯開」都已移除，各語計數為 0。
- 法語把「兩票制」錯譯成「deux tours（兩輪）」的地方全面改成 `deux bulletins`。L88 的「majoritaire à un tour」原本就正確，保留。
- frontmatter：11 檔的 sourceCommitSha 都改成 'b2af2e4871'，sourceContentHash／sourceBodyHash 也一起改了。我用 main 上 `lang-sync/status.py` 的 `body_hash`／`body_hash_pure` 對 zh@b2af2e4871 重算，得到 `sha256:68e7b8c675a7fa25` 和 `sha256:946d96a92cca72d7`，跟 PR 寫的一致。zh 在這兩個版本之間只差 PR 已同步的這些段落，所以 hash bump 合法，不是偽造新鮮度。
- 原始來源：
  - 2009-12-05 第 17 屆縣市議員選舉：zh.wikipedia〈2009年中華民國地方公職人員選舉〉寫「於2009年12月5日舉行」「第17屆縣市議員選舉」，一致。
  - CEC 18789 頁面是 JS 渲染，WebFetch 抓不到內文。第七屆公告 PDF 是掃描影像，抓不到文字。2005-12-03（三合一選舉）屬於公共常識層級，沒有逐字取得原文，記為「未直接對原文」。
- 次要（不擋）：ja/ru/fr/ko 的 [^1] 標題仍是「概況／Overview」，zh 已經改成「選舉公告」。連結本身正確，下次 babel 重譯會自然對齊。

### #2892：fix(i18n) 校正〈台灣小吃〉五語的《遠見》專題署名

- 每語只改延伸閱讀一行的刊名，URL `event.gvm.com.tw/201811_bubble-tea/` 不變。
- 原始來源：`event.gvm.com.tw/sustainableliving/2025/market.html` 原文寫「遠見雜誌｜Global Views Monthly」，確認刊名。
- 俄語留了「журнал Global Views Monthly」，也就是「журнал」加英文刊名，可以接受。

### #2895：fix(i18n) 校正〈雲林縣〉五語版的六輕面積單位

- 母稿對齊：zh〈雲林縣〉全篇用「2,255 公頃（填海）／2,603 公頃（含港口）」。PR 後 ar（هكتار）、hi（हेक्टेयर）、ja（ヘクタール）、es（hectáreas，千分位改成 2.255）、vi（ha，取代原本不規範的「công hectare」）都對齊。
- 殘留檢查：五語剩下的「平方公里」都只出現在縣域面積 1,290.83 km²，是正確的。
- 「3,400」在現行 zh 已經不存在，ar/hi 舊稿還標著「未獲佐證」。PR 只改了單位、保留這個標註，算合理的最小修。
- ja 有一個 H2 含面積，改字後錨點會變。`grep yunlin-county#` 在 knowledge/、src/ 都是 0 筆，沒有斷錨。
- 原始來源：台塑麥寮園區 aboutus 原文「填海造地的面積約2,255公頃，總開發面積(含港口)2,603公頃」，一致。

### #2900：fix(i18n) 校正〈台灣建築〉四語的臺中州廳建築沿革

- 原始來源：臺中市文資處 building?pid=18&uid=33 寫森山松之助設計、1913 動工、1914 第一期完成、1920 設臺中州後成為州廳、歷經四階段擴建、1934（昭和 9 年）確立現今規模，「主入口位於轉角，左右兩翼向後延伸」，歐洲巴洛克風格。四語新寫的每個 atom 都有來源支持。
- 腳註結構：ar/fr/hi 新增 [^1]（全檔唯一一組腳註），en 新增 [^9]（接在 1–8 後面）。沒有重複的 ID，定義都放在檔尾。
- 母稿落差（見 Q1）：四語 sourceCommitSha 是 e0e53c906b，那一版 zh 寫的是「台中州廳完工於 1934 年…和洋並置」，本身就是錯的。zh 後來在 8044975735 重寫，這段整段刪掉（whats_excluded 寫「州廳各期工程…沒有寫」）。所以 PR 的新文字跟任何一版 zh 都不逐句對應。它修的是站上正在顯示的事實錯誤，PR 沒動 sourceCommitSha，所以四語仍會被 babel 判成 stale，之後整篇重譯時這段會跟著消失。

### #2908：fix(i18n) 校正〈余光中〉與〈台灣現代詩〉西語版的人名

- 母稿對齊：zh〈余光中〉L115/L172/L264 是陳映真，L174 是瘂弦；zh〈台灣現代詩〉L100/L183 是瘂弦。PR 改的正好是這些位置的西語對應句。
- 名稱依據：es 目的頁 `chen-yingzhen.md` 標題用 Chen Yingzhen，`ya-hsien-poet.md` 用 Ya Hsien。zh.wikipedia〈瘂弦〉英文語言連結是「Ya Hsien」。NMTL 的 PDF 主機（tln.nmtl.gov.tw）DNS 解析失敗，沒能直接核對。
- 陳映真是男性，`Escritora` 改成 `Escritor` 正確。
- 範圍外的觀察（不擋）：es 站內還有至少 9 檔寫 `Chen Ying-zhen`（li-poetry-society、postwar-taiwanese-literature、taiwanization、nativist-literature-debate、renjian-magazine 等）。es〈台灣現代詩〉把 zh 的「陳祖君」寫成「Hou Zuozhen [sic]」，看起來是舊譯錯誤，PR 沒碰。

## 主權用詞與紅旗

- 54 個 PR 版檔案 grep `Taiwan province／中国台湾／台湾省／provincia de Taiwán／tỉnh Đài Loan` 等，0 筆真陽性（vi「tỉnh/thành」和 ja「州市議会」指的是 1935 年日治州市選舉，不是 PRC 框架）。
- 沒動 workflows／robots／llms.txt、沒有外部 JS、沒有大量刪除，featured／author／curation 欄位都沒動，也沒有 placeholder 殘留。

## 待決題

**Q1（#2900）**：四語譯文 stale 於已刪掉州廳段落的 zh 舊版。現在要合併這個事實修正，還是等 babel 依新 zh 整篇重譯？

- A：合併。站上現在顯示的「1934 完工／和洋並置（一側西式辦公、一側日式會議）」是沒有出處的錯誤敘述，先止血。之後 babel 重譯覆蓋也沒有損失。
- B：不合併，改把〈台灣建築〉ar/en/fr/hi 排進 babel P1 重譯。
- 建議：**A**。改動小、每個 atom 都有官方出處、CI 和兩把尺都過。合併後在 babel 佇列確認這四語仍是 stale，讓它們回到現行 zh。

**Q2（#2908 延伸）**：es 全站還有 `Chen Ying-zhen` 九處、〈台灣現代詩〉的「Hou Zuozhen [sic]」對應 zh「陳祖君」。要開一張工單嗎？

- 建議：開一張 es 人名一致性小工單（可以給 node／contributor 接），不併入本 PR。

## LESSONS 候選

1. **hash bump 要驗算，不是看到就擋**：#2890 由投稿者手動把 sourceCommitSha 和兩組 hash 推到新的 zh 版本。用 `status.py` 的 body_hash／body_hash_pure 重算 zh 就能在 10 秒內分辨這是合法同步還是偽造新鮮度。可以考慮把這步寫進 MAINTAINER-PIPELINE 的翻譯 PR 審核清單。
2. **「修 stale 譯文」跟「對齊 zh」可能互斥**：#2900 是 zh 重寫後刪掉段落、譯文還留著錯誤版本的情形。審核標準需要一句話界定：譯文的事實修正有官方出處，而且沒有偽造 sourceCommitSha 時，可以先合併；最終對齊交給 babel。
3. **公頃↔平方公里是 babel 的系統性錯誤類型**：#2895 三語同時把公頃譯成平方公里。可以檢查 `magnitude-conversion-check.py` 有沒有涵蓋面積單位（ha vs km²）。
