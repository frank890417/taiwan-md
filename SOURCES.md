# Taiwan.md 優先來源清單（SOURCES.md）

這份清單回答兩件事：寫文章時**哪些來源一定要查**（§二、§三），以及**每個來源有多可信**（§四）。研究流程在兩個地方讀它：[REWRITE-PIPELINE-SINGLE](docs/pipelines/REWRITE-PIPELINE-SINGLE.md) Step 0.6.4（第一輪探索）和 Step 1.1（深度取材）。指定來源跟一般搜尋**同時查**，沒有先後：按文章分類讀 §二 那一區，同一輪裡一邊逐家查指定來源，一邊開一般搜尋，兩邊的結果一起進研究稿。方法論在 [RESEARCH.md](docs/editorial/RESEARCH.md) §三，研究稿格式在 [RESEARCH-TEMPLATE.md](docs/editorial/RESEARCH-TEMPLATE.md)。

典藏與官方紀錄常常改變追問的方向，要在第一次搜尋時就進場，事後補引的效果差很多。讀者循著腳註能回到原件，文章的可信度也才站得住。

---

## 一、怎麼用（三條規則）

1. **指定來源與一般搜尋同時查。** 依文章分類（§二）列出該區「指定」來源，跟一般搜尋排在同一輪、同時進行（網址與查法在 §三），一般搜尋不用等指定來源查完，指定來源也不能因為一般搜尋已經找到就略過。指定來源每家都要查到，查不到的也記下「查過、無相關」。兩邊說法不一時，以 §四 等級高的為準，並在研究稿寫出分歧。
2. **研究稿每段資料標來源與身分。** 每一條【來源】行寫完整網址，句尾標 `｜指定` 或 `｜補充`：
   - `指定`：網址屬於本清單 §二、§三列出的機構或網站（各區「指定」與「相關」都算）。
   - `補充`：一般搜尋找到、不在清單上的來源。
   - 例：`【來源】https://tcmb.culture.tw/zh-tw/normal01/1652 — 國家文化記憶庫公告頁｜指定`
3. **參考文獻算占比，只算真的用上的。** 研究稿 §7 參考文獻只列正文或 fact-pack 實際採用的資料，同一網址只算一次（同一機構的不同頁面各算一筆）。在 §7 開頭寫一行：`指定來源占比：指定 N／採用 M（去重後）＝ X%`。查過沒採用的指定來源留在 §2 搜尋日誌，不灌進 §7。

**占比照寫稿當時的清單版本算。** 研究稿 frontmatter 寫 `sources_list: SOURCES.md vX.Y @ commit`。清單之後新增的機構不回頭改舊稿的「指定／補充」。要重算舊稿，用 [docs/editorial/sources-versions/](docs/editorial/sources-versions/README.md) 保存的那一版。

占比是用來看清單有沒有真的被查、被用，**沒有門檻值**。占比低不算錯，但要在 §2 寫一句原因（例：「本題是 2020 年代流行文化，典藏機構尚無收錄」）。占比高也不代表內容對，原件是否支持那段說法仍要逐筆對照（Step 3.4 story atom audit）。

---

## 二、依文章分類的指定來源

每區分「指定」（每家都要查到）與「相關」（依題目挑查）。分類跟 `knowledge/` 資料夾的對應寫在每區標題下。

### 2.1 歷史（History、Politics 的歷史題）

**指定**：國史館、中研院台史所、國家文化記憶庫、典藏台灣、國圖臺灣記憶、台灣大百科全書（舊詞條）

**相關**：

| 來源                              | 網址                                                                           | 站內搜尋／用法                     | 適用                     |
| --------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------- | ------------------------ |
| 國史館臺灣文獻館 典藏管理系統     | [onlinearchives.th.gov.tw](https://onlinearchives.th.gov.tw/)                  | 進站後檢索。首次進入會先導向說明頁 | 臺灣總督府檔案、省級檔案 |
| 國家發展委員會檔案管理局          | [aa.archives.gov.tw](https://aa.archives.gov.tw/)                              | 國家檔案資訊網，站內檢索           | 戰後政府機關檔案         |
| 國史館 二二八事件檔案資料庫       | [228.drnh.gov.tw](https://228.drnh.gov.tw/)                                    | 站內檢索                           | 二二八                   |
| 國家人權博物館 臺灣轉型正義資料庫 | [twtjdb.nhrm.gov.tw](https://twtjdb.nhrm.gov.tw/)                              | 站內檢索                           | 白色恐怖、政治受難者     |
| 國家人權博物館 國家人權記憶庫     | [memory.nhrm.gov.tw](https://memory.nhrm.gov.tw/)                              | 站內檢索                           | 受難者口述、人權文物     |
| 國立臺灣歷史博物館 典藏網         | [collections.nmth.gov.tw](https://collections.nmth.gov.tw/)                    | 站內檢索                           | 文物、民間生活史         |
| 中研院台史所檔案館                | [archives.ith.sinica.edu.tw](https://archives.ith.sinica.edu.tw/)              | 臺灣歷史檔案資源網                 | 私文書、日記、地方文書   |
| 中研院 臺灣百年歷史地圖           | [gissrv4.sinica.edu.tw/gis/twhgis/](https://gissrv4.sinica.edu.tw/gis/twhgis/) | 圖台瀏覽                           | 地名、聚落、空間變遷     |
| 中研院數位文化中心                | [ascdc.sinica.edu.tw](https://www.ascdc.sinica.edu.tw/)                        | 各子資料庫入口                     | 跨學科數位典藏           |
| 中研院近代史研究所                | [mh.sinica.edu.tw](https://www.mh.sinica.edu.tw/)                              | 檔案館與館藏查詢                   | 外交、經濟檔案           |
| 原住民族委員會                    | [cip.gov.tw](https://www.cip.gov.tw/)                                          | 站內搜尋                           | 原住民族史、部落         |

### 2.2 人物、藝術、影視（People、Art、Music、Culture 的藝文題）

**指定**：國家文化記憶庫、影視聽中心、文化部、國圖臺灣記憶、公視、報導者、台灣大百科全書（舊詞條）

**相關**：

| 來源                             | 網址                                                                                                  | 站內搜尋／用法                                                                                             | 適用                           |
| -------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------ |
| 國立臺灣文學館                   | [nmtl.gov.tw](https://www.nmtl.gov.tw/)                                                               | 站內搜尋、作家作品目錄                                                                                     | 作家、文學作品                 |
| 國立臺灣美術館                   | [ntmofa.gov.tw](https://www.ntmofa.gov.tw/)                                                           | 站內搜尋、典藏查詢                                                                                         | 美術史、藝術家                 |
| 國家文化藝術基金會               | [ncafroc.org.tw](https://www.ncafroc.org.tw/)                                                         | 站內搜尋、補助成果                                                                                         | 當代藝術、表演藝術計畫         |
| 金馬獎                           | [goldenhorse.org.tw](https://www.goldenhorse.org.tw/)                                                 | 歷屆得獎與入圍查詢                                                                                         | 電影獎項屆次（獎項幻覺高風險） |
| 文化部影音及流行音樂產業局       | [bamid.gov.tw](https://www.bamid.gov.tw/)                                                             | 金曲獎、金鐘獎公告                                                                                         | 音樂、電視獎項                 |
| 文化資產局 國家文化資產網        | [nchdb.boch.gov.tw](https://nchdb.boch.gov.tw/)                                                       | 依名稱、類別查文資                                                                                         | 古蹟、傳統藝術、民俗           |
| 國家圖書館                       | [ncl.edu.tw](https://www.ncl.edu.tw/)                                                                 | 館藏目錄                                                                                                   | 書目、出版年                   |
| 臺灣博碩士論文知識加值系統       | [ndltd.ncl.edu.tw](https://ndltd.ncl.edu.tw/)                                                         | 論文檢索                                                                                                   | 人物研究、作品分析             |
| 故事 StoryStudio                 | [storystudio.tw](https://storystudio.tw/)                                                             | 站內搜尋                                                                                                   | 歷史與人物普及寫作             |
| 開放博物館（中研院數位文化中心） | [openmuseum.tw](https://openmuseum.tw/)                                                               | 站內搜尋。未見公開 API（`/api` 回 404）                                                                    | 書畫、文物、常民生活影像       |
| 國立故宮博物院                   | [npm.gov.tw](https://www.npm.gov.tw/)、[OPEN DATA 專區](https://theme.npm.edu.tw/opendata/index.aspx) | 典藏查詢、開放圖像下載。兩站對程式回 403，要用瀏覽器開。公開報導說 Open API 要申請金鑰，API 文件本次未讀到 | 書畫、器物                     |
| 典藏 ARTouch                     | [artouch.com](https://artouch.com/)                                                                   | 站內搜尋                                                                                                   | 當代藝評、展覽評論（T2）       |

### 2.3 社會議題（Society、Politics、Economy 的社會面）

**指定**：報導者、公視、台灣事實查核中心、文化部（文化政策題）、國史館（涉及歷史脈絡時）

**相關**：

| 來源                  | 網址                                                                             | 站內搜尋／用法                                                                        | 公開 API                                                                                                                                                                                                                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 全國法規資料庫        | [law.moj.gov.tw](https://law.moj.gov.tw/)                                        | 法規名稱、條文檢索                                                                    | 有：OpenAPI 規格 [law.moj.gov.tw/api/swagger/docs/v1](https://law.moj.gov.tw/api/swagger/docs/v1)（中英文法規、命令，XML／JSON 下載）                                                                                                                                                                      |
| 立法院 議事暨公報     | [ppg.ly.gov.tw/ppg/](https://ppg.ly.gov.tw/ppg/)                                 | 議案、公報、委員會紀錄                                                                | 有：[立法院開放資料服務平台 data.ly.gov.tw](https://data.ly.gov.tw/)                                                                                                                                                                                                                                       |
| 立法院 議事及發言系統 | [lis.ly.gov.tw/lylgmeetc/lgmeetkm](https://lis.ly.gov.tw/lylgmeetc/lgmeetkm)     | 質詢、發言逐字                                                                        | —                                                                                                                                                                                                                                                                                                          |
| 司法院 裁判書查詢     | [judgment.judicial.gov.tw](https://judgment.judicial.gov.tw/FJUD/default.aspx)   | 案號、關鍵字                                                                          | 有：[司法院資料開放平台](https://opendata.judicial.gov.tw/)                                                                                                                                                                                                                                                |
| 中選會 選舉資料庫     | [db.cec.gov.tw](https://db.cec.gov.tw/)                                          | 依選舉、地區查得票                                                                    | —                                                                                                                                                                                                                                                                                                          |
| 主計總處              | [stat.gov.tw](https://www.stat.gov.tw/)                                          | 統計表、[總體統計資料庫](https://nstatdb.dgbas.gov.tw/dgbasAll/webMain.aspx?k=dgmain) | —                                                                                                                                                                                                                                                                                                          |
| 政府資料開放平臺      | [data.gov.tw](https://data.gov.tw/)                                              | 資料集搜尋（可依機關篩）                                                              | 有：`GET https://data.gov.tw/api/v2/rest/dataset/{id}` 取單筆詮釋資料（[平臺說明文件](https://data.gov.tw/about/doc?chapter=13&doc=4)）                                                                                                                                                                    |
| 公開資訊觀測站        | [mops.twse.com.tw](https://mops.twse.com.tw/)                                    | 公司代號查財報、重大訊息                                                              | —                                                                                                                                                                                                                                                                                                          |
| READr                 | [readr.tw](https://www.readr.tw/)                                                | 站內瀏覽                                                                              | —                                                                                                                                                                                                                                                                                                          |
| 中央社 / Focus Taiwan | [cna.com.tw](https://www.cna.com.tw/)、[focustaiwan.tw](https://focustaiwan.tw/) | 站內搜尋                                                                              | —（英文國際視角用 Focus Taiwan、[Taipei Times](https://www.taipeitimes.com/)）                                                                                                                                                                                                                             |
| MyGoPen               | [mygopen.com](https://www.mygopen.com/)                                          | 站內搜尋                                                                              | —（查核類補充，跟事實查核中心交叉）                                                                                                                                                                                                                                                                        |
| Cofacts 真的假的      | [cofacts.tw](https://cofacts.tw/)                                                | 站內搜尋。網站與 API 說明頁對程式回 403（Cloudflare），要用瀏覽器開                   | 開放資料集有：[github.com/cofacts/opendata](https://github.com/cofacts/opendata) 說明改由 Hugging Face `Cofacts/line-msg-fact-check-tw` 發布。GraphQL API（[api.cofacts.tw](https://api.cofacts.tw/)）依公開搜尋摘要要先申請 app-id，說明頁本次未直接讀到。只採用已有查核回應的條目，回應是社群寫的，算 T3 |
| 監察院                | [cy.gov.tw](https://www.cy.gov.tw/)                                              | 糾正案、調查報告檢索                                                                  | —（站台對程式回 403，糾正案文要用瀏覽器下載）                                                                                                                                                                                                                                                              |
| 審計部                | [audit.gov.tw](https://www.audit.gov.tw/)                                        | 中央與地方決算審核報告                                                                | —                                                                                                                                                                                                                                                                                                          |
| 內政部 統計查詢網     | [statis.moi.gov.tw](https://statis.moi.gov.tw/micst/webMain.aspx)                | 依主題查人口、戶政、地政統計                                                          | —                                                                                                                                                                                                                                                                                                          |
| 衛福部 統計處         | [dep.mohw.gov.tw/DOS](https://dep.mohw.gov.tw/DOS/mp-113.html)                   | 衛生福利統計、年報                                                                    | —                                                                                                                                                                                                                                                                                                          |
| 天下雜誌、遠見雜誌    | [cw.com.tw](https://www.cw.com.tw/)、[gvm.com.tw](https://www.gvm.com.tw/)       | 站內搜尋                                                                              | —（經濟、產業題的 T2 媒體，數字回查原始統計）                                                                                                                                                                                                                                                              |

### 2.4 其他（Nature、Geography、Food、Lifestyle、科技產業）

**指定**：國家文化記憶庫、典藏台灣、文化部（生活文化、飲食文資題）、公視、報導者

**相關**：

| 來源                             | 網址                                                                                         | 站內搜尋／用法                                                        | 公開 API                                                                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 農業部                           | [moa.gov.tw](https://www.moa.gov.tw/)                                                        | 站內搜尋                                                              | 有：[農業資料開放平臺 data.moa.gov.tw](https://data.moa.gov.tw/)                                                                   |
| TaiBIF 台灣生物多樣性資訊機構    | [portal.taibif.tw](https://portal.taibif.tw/)                                                | 物種、出現紀錄                                                        | 有：[TaiBIF API 說明](https://portal.taibif.tw/zh-hant/taibif-api)                                                                 |
| 台灣生物多樣性網絡 TBN           | [tbn.org.tw](https://www.tbn.org.tw/)                                                        | 物種與出現紀錄查詢                                                    | 站上有資料集與查詢頁，API 文件本次未確認                                                                                           |
| 中央氣象署 氣象資料開放平台      | [opendata.cwa.gov.tw](https://opendata.cwa.gov.tw/index)                                     | 資料集瀏覽                                                            | 有，需註冊會員取得授權碼                                                                                                           |
| 國立自然科學博物館               | [nmns.edu.tw](https://www.nmns.edu.tw/)                                                      | 站內搜尋、典藏                                                        | —                                                                                                                                  |
| 教育部 國語辭典修訂本            | [dict.revised.moe.edu.tw](https://dict.revised.moe.edu.tw/)                                  | 詞條查詢                                                              | —（詞義、用字）                                                                                                                    |
| 教育部 臺灣台語常用詞辭典        | [sutian.moe.edu.tw](https://sutian.moe.edu.tw/)                                              | 詞條查詢                                                              | —（台語用字、漢字寫法）                                                                                                            |
| 教育部 臺灣客語辭典              | [hakkadict.moe.edu.tw](https://hakkadict.moe.edu.tw/)                                        | 詞條查詢                                                              | —                                                                                                                                  |
| 公開資訊觀測站                   | [mops.twse.com.tw](https://mops.twse.com.tw/)                                                | 公司財報、年報                                                        | —（科技產業題的一手數字）                                                                                                          |
| 觀光署                           | [taiwan.net.tw](https://www.taiwan.net.tw/)                                                  | 景點、統計                                                            | —                                                                                                                                  |
| 臺灣物種名錄 TaiCOL              | [taicol.tw](https://taicol.tw/)                                                              | 學名、中文名查詢                                                      | 有：[API 說明頁](https://taicol.tw/zh-hant/api)。實測 `https://api.taicol.tw/v2/name?scientific_name={學名}` 回 JSON（2026-12-30） |
| 農業部林業及自然保育署           | [forest.gov.tw](https://www.forest.gov.tw/)                                                  | 站內搜尋                                                              | —（保育類、林業、步道）                                                                                                            |
| 原住民族語言線上詞典             | [e-dictionary.ilrdf.org.tw](https://e-dictionary.ilrdf.org.tw/)                              | 依族語、詞條查詢                                                      | —（族語用字，原住民族語言研究發展基金會）                                                                                          |
| 內政部 地名資訊服務網            | [gn.moi.gov.tw](https://gn.moi.gov.tw/GeoNames/index.aspx)                                   | 地名檢索                                                              | —（地名沿革、標準寫法）                                                                                                            |
| 財政部關務署 進出口貿易統計      | [portal.sw.nat.gov.tw/APGA/GA30](https://portal.sw.nat.gov.tw/APGA/GA30)                     | 依貨品、國別查進出口                                                  | —（經濟題）                                                                                                                        |
| 經濟部 統計處                    | [moea.gov.tw/Mns/dos](https://www.moea.gov.tw/Mns/dos/home/Home.aspx)                        | 工業、外銷訂單、批發零售統計                                          | —（經濟題）                                                                                                                        |
| 中研院經濟研究所                 | [econ.sinica.edu.tw](https://www.econ.sinica.edu.tw/)                                        | 研究出版                                                              | —（經濟題的學術來源）                                                                                                              |
| 數位發展部、國家科學及技術委員會 | [moda.gov.tw](https://moda.gov.tw/)、[nstc.gov.tw](https://www.nstc.gov.tw/)                 | 站內搜尋、新聞稿                                                      | —（科技題。政府是政策當事方時要配非政府來源）                                                                                      |
| 移民署、勞動部                   | [immigration.gov.tw](https://www.immigration.gov.tw/)、[mol.gov.tw](https://www.mol.gov.tw/) | 1990 外來人士在臺生活諮詢、1955 勞工諮詢申訴專線的服務說明            | —（生活題：新住民、移工、外籍人士）                                                                                                |
| 衛福部中央健康保險署             | [nhi.gov.tw](https://www.nhi.gov.tw/)                                                        | 站內搜尋                                                              | —（健保規定。站台對程式回 403，要用瀏覽器開）                                                                                      |
| 臺灣全民安全指引（教育部專區）   | [edu.tw/PrepareEDU](https://www.edu.tw/PrepareEDU/Default.aspx)                              | 指引下載、各章網頁版                                                  | —（防災、民防生活題）                                                                                                              |
| 環境部                           | [moenv.gov.tw](https://www.moenv.gov.tw/)                                                    | 垃圾車清運路線等資料集在 [data.gov.tw](https://data.gov.tw/) 依機關查 | 走政府資料開放平臺 API（見 §2.3）                                                                                                  |

### 2.5 依 `knowledge/` 資料夾的第一輪提示

四區把來源按文章分類排好，這張表再細到資料夾，只排**第一輪先開哪幾家**。表上具名的機構都已列在 §2.1–2.4 或 §三，依 §一 第 2 條本來就算指定，這張表不另外增加指定範圍。「專業科技媒體」這類沒具名的，照一般搜尋處理、標補充。

| 資料夾     | 所屬區 | 第一輪先開                                                             | 再補                                                                     |
| ---------- | ------ | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| History    | 2.1    | 國史館、國家檔案資訊網、中研院台史所檔案館、國家文化記憶庫             | 典藏台灣、國圖臺灣記憶、國立臺灣歷史博物館、百年歷史地圖、國家人權記憶庫 |
| Politics   | 2.3    | 全國法規資料庫、立法院、中選會、國史館（總統檔案）                     | 監察院、審計部、報導者、公視、事實查核中心                               |
| People     | 2.2    | 國家文化記憶庫、國史館（政治人物）、臺灣文學館（作家）、臺灣博碩士論文 | 報導者、公視。當事人自述只用於本人經歷                                   |
| Art        | 2.2    | 國家文化記憶庫、典藏台灣、國立臺灣美術館、開放博物館                   | 故宮、文化部、典藏 ARTouch                                               |
| Music      | 2.2    | 國家文化記憶庫、金曲獎（影音局）、金馬獎、影視聽中心                   | 公視                                                                     |
| Culture    | 2.2    | 國家文化記憶庫、國家文化資產網、原住民族委員會、臺灣台語常用詞辭典     | 原住民族語言線上詞典、台灣大百科（只當索引）                             |
| Society    | 2.3    | 主計總處、內政部統計查詢網、衛福部統計處、報導者                       | 公視、READr、事實查核中心、Cofacts（只看已有查核回應的）                 |
| Lifestyle  | 2.4    | 移民署、勞動部、中央健康保險署、環境部資料集                           | 臺灣全民安全指引                                                         |
| Economy    | 2.4    | 主計總處、關務署進出口統計、公開資訊觀測站、經濟部統計處               | 天下、遠見、中研院經濟所                                                 |
| Technology | 2.4    | 數位發展部、國科會、政府資料開放平臺、公司年報（公開資訊觀測站）       | 專業科技媒體、學術論文                                                   |
| Nature     | 2.4    | TaiCOL、TaiBIF、中央氣象署、農業部                                     | 國立自然科學博物館、林業及自然保育署                                     |
| Geography  | 2.4    | 內政部地名資訊服務網、國家文化記憶庫（地點條目帶座標）、百年歷史地圖   | 觀光署                                                                   |
| Food       | 2.4    | 國家文化記憶庫（飲食、地點）、農業部、文化部                           | 公視、報導者                                                             |

同一份原件從不同入口找到（例：臺史博子站與國家文化記憶庫收同一筆），只算一筆，算指定。

---

## 三、十一家核心指定來源

核對日期 2026-12-30（curl 讀首頁與搜尋網址、讀官方 API 說明頁）。「站內搜尋」欄給的網址格式，把 `{詞}` 換成 URL 編碼後的查詢詞即可直接開。

| 來源                             | 網址                                                | 站內搜尋                                                                                                                                             | 公開 API                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 適用分類         |
| -------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| **國史館**                       | [drnh.gov.tw](https://www.drnh.gov.tw/)             | 檔案用 [檔案史料文物查詢系統](https://ahonline.drnh.gov.tw/index.php?act=Archive)。總統檔案用 [歷任總統資料庫](https://presidentialdbs.drnh.gov.tw/) | 未見館藏 API。兩套系統需要瀏覽器 cookie，curl 不帶 cookie 會在導向頁之間打轉。官方引用格式是「國史館藏，數位典藏號」，影像頁網址帶連線參數不能當固定連結，腳註寫典藏號                                                                                                                                                                                                                                                                                                                                                                        | 歷史、社會       |
| **國家文化記憶庫**               | [tcmb.culture.tw](https://tcmb.culture.tw/zh-tw)    | `https://tcmb.culture.tw/zh-tw/datasearch?keyword={詞}`                                                                                              | 有。[OpenAPI 專區](https://tcmb.culture.tw/zh-tw/OpenApi)。[Swagger 文件](https://tcmbdata.culture.tw/swagger-ui/)。開放資料集免申請：`https://tcmbdata.culture.tw/opendata/dataSet/culture?subject=OTHER` 回 JSON（2026-12-30 實測），圖片與內容授權分欄列，但只寫 `CC BY` 這類不帶版本的字串，版本要回單筆頁看。OpenAPI 根網址 `https://tcmbdata.culture.tw/opendata/openapi`（規格 `tcmbdata.culture.tw/v3/api-docs`），需申請 API Key（要固定 IP），repo 內沒有本專案的申請紀錄。網站單筆的授權可能跟資料集不同（有 BY-NC），轉載前逐筆看 | 全部             |
| **典藏台灣**                     | [digitalarchives.tw](https://digitalarchives.tw/)   | [聯合目錄進階搜尋](https://catalog.digitalarchives.tw/Search/Advanced_search.jsp)（依題名、創作者、日期等欄位）                                      | 未見公開 API。[資源公開說明](https://digitalarchives.tw/opendata.jsp) 只說明各典藏機構的開放與限閱規定。授權逐筆看，有「姓名標示-非商業性-禁止改作」的（例：[臺灣臺北城之圖](https://catalog.digitalarchives.tw/item/00/20/e7/95.html)），這類只連結、不轉載、不翻譯。頁面用 Big5 編碼                                                                                                                                                                                                                                                        | 歷史、其他       |
| **中研院台史所**                 | [ith.sinica.edu.tw](https://www.ith.sinica.edu.tw/) | 站內：`https://www.ith.sinica.edu.tw/search.php?l=c&q={詞}`。檔案用 [臺灣史檔案資源系統](https://tais.ith.sinica.edu.tw/)                            | 未見公開 API。臺灣日記知識庫 taco.ith.sinica.edu.tw 對自動抓取回 403，要用瀏覽器開                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 歷史             |
| **國圖臺灣記憶**                 | [tm.ncl.edu.tw](https://tm.ncl.edu.tw/index)        | `https://tm.ncl.edu.tw/search_result?lang=chn&query_words={詞}`                                                                                      | 未見公開 API（[政府網站資料開放宣告](https://tm.ncl.edu.tw/policy_govopen?lang=chn) 為授權說明）                                                                                                                                                                                                                                                                                                                                                                                                                                              | 歷史、人物       |
| **文化部**                       | [moc.gov.tw](https://www.moc.gov.tw/)               | 站內搜尋走 Google 限站搜尋。新聞稿列表 [文化新聞](https://www.moc.gov.tw/News.aspx?n=105&sms=9033)                                                   | 舊的文化資料開放服務網 opendata.culture.tw 已關站（導向錯誤頁）。文化部資料集改到 [data.gov.tw](https://data.gov.tw/) 依機關查                                                                                                                                                                                                                                                                                                                                                                                                                | 人物藝術、其他   |
| **影視聽中心**（國家影視聽中心） | [tfai.org.tw](https://www.tfai.org.tw/)             | [藏品資料查詢](https://www.tfai.org.tw/zh/collection/index)、[臺灣電影工具箱](https://www.tfai.org.tw/zh/cinema)                                     | 未見公開 API。網站有 Cloudflare 防護，curl 與 WebFetch 都回 403，要用瀏覽器開。網址取自公開搜尋結果                                                                                                                                                                                                                                                                                                                                                                                                                                           | 人物藝術影視     |
| **台灣大百科全書**               | 詞條在 [國家文化資料庫](https://nrch.culture.tw/)   | 獨立網站 2014-07-15 關閉，詞條併入國家文化資料庫。舊網址 `nrch.culture.tw/twpedia.aspx?id=…` 目前回 200 但內容是空殼頁                               | 無。只能引用仍開得到的詞條頁或封存版。開不到就改引原始出處，不引空殼網址                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 歷史、人物       |
| **報導者**                       | [twreporter.org](https://www.twreporter.org/)       | `https://www.twreporter.org/search?q={詞}`                                                                                                           | 未見公開 API 文件                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 社會、人物、其他 |
| **公視**（公視新聞網）           | [news.pts.org.tw](https://news.pts.org.tw/)         | `https://news.pts.org.tw/search?q={詞}`                                                                                                              | 未見公開 API 文件                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 社會、人物、其他 |
| **台灣事實查核中心**             | [tfc-taiwan.org.tw](https://tfc-taiwan.org.tw/)     | `https://tfc-taiwan.org.tw/?s={詞}`                                                                                                                  | 沒有官方 API 文件。網站是 WordPress，預設的 `https://tfc-taiwan.org.tw/wp-json/wp/v2/posts?search={詞}` 實測可回 JSON，但不是官方承諾的介面，只能當查詢輔助                                                                                                                                                                                                                                                                                                                                                                                   | 社會             |

**國家文化記憶庫網址提醒**：舊站 memory.culture.tw 已於 2025-12-31 終止服務（[整合公告](https://tcmb.culture.tw/zh-tw/normal01/1652)），引用一律用 tcmb.culture.tw。研究稿裡若出現 memory.culture.tw 的舊連結，要改找新站對應頁。

---

## 四、信任等級與權重

§二、§三回答「哪些一定要查」，這一節回答「這個來源有多可信」。兩件事分開看：指定來源多數是高，但報導者、公視、事實查核中心是中；清單外的來源也照本節規則歸類。[`scripts/tools/citation-score.py`](scripts/tools/citation-score.py) 直接讀本節的兩張表算「專業引用分」（定義見 [reports/design-professional-citation-score-2026-12-30.md](reports/design-professional-citation-score-2026-12-30.md)；2026-12-30 起分數顯示在文章頁腳註區，也是文章升等級的門檻之一，見報告 §九），改表就是改尺，站上分數跟著變，改之前先看報告。立場鮮明的媒體（例如政治或宗教團體經營的報紙）怎麼分級，屬於 MANIFESTO §自主權邊界的政治判斷，等哲宇決定前不列表、照「未列」計。

### 4.1 三個等級

| 等級 | 權重 | 判準                                                                                   | 例                                                                                                      |
| ---- | ---- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 高   | 1.0  | 原件或原件的保存者：政府原始資料、國家級典藏與資料庫、博物館、研究機構、學術期刊與論文 | 國史館、國家文化記憶庫、法規與判決、官方統計、獎項主辦單位的歷屆紀錄、《臺灣史研究》、博碩士論文        |
| 中   | 0.6  | 有編輯審核、會更正的轉述者：公共媒體、通訊社、主流媒體、調查報導、事實查核、當事人自述 | 公視、報導者、中央社、各大報與電視台新聞網、天下、遠見、台灣事實查核中心、當事人或機構自己的官方網站    |
| 低   | 0.2  | 看不出誰負責、不會更正、或只是轉貼：個人部落格、內容農場、匿名轉貼、聚合站、維基       | 個人網誌與社群貼文、新聞聚合轉貼站、無作者的懶人包、維基百科（§五 第 2 條：只當找原件的索引，不當出處） |

歸類時問三個問題，依序回答：

1. **這是原件，或原件的保存者嗎？** 是 → 高。政府公告、統計表、法規、判決、檔案、館藏、論文都算；獎項主辦單位自己的歷屆紀錄也算（金馬獎資料庫對「那屆誰得獎」是原件）。
2. **有沒有一個具名的編輯台替內容負責、會公開更正？** 有 → 中。當事人或機構自己的網站也放這級：它是自己的事的一手說法，但它有立場，關鍵事實仍要第二個來源。
3. **都不是** → 低。

**機構放在影音或社群平台的內容，照發布者歸類，不照網址**：國家影視聽中心、金馬影展、公視在 YouTube 上的自製節目，等級跟機構本身一樣；一般使用者上傳、看不出發布者的，算低。下面網域表等級欄寫「平台」的就是這類網站，工具會讀腳註標題開頭的機構名稱（表上「名稱」欄，別名用／分隔）來判斷。

**縣市政府**：公告、統計、議會紀錄算高；文化局委外撰寫的文史介紹頁算中（多半沒有作者與出處）。

**舊標記對照**：v2.0 用的 `[T1]`／`[T2]`／`[T3]` 依序對應高、中、低。唯一的改動是學術期刊從 T2 移到高。研究稿可在來源後加 `[高]`／`[中]`／`[低]`，跟 `｜指定`／`｜補充` 並用。

### 4.2 網域分級表

工具從網址的網域查這張表，最長的比對勝出（`booksfromtaiwan.moc.gov.tw` 先比 `moc.gov.tw`，再比 `.gov.tw`）。網域欄以 `.` 開頭的是網域結尾規則。`web.archive.org` 的存檔網址照原網址分級。表上沒有的網域，工具印「未列」，**權重照低算**，並提醒要補進表裡；網站上這類腳註標「未分級」，不標「低」，因為它還沒被分過級，跟「分過、判定為低」是兩件事（2026-12-31 起，網站資料的等級代碼多一個 `u`）。補表時照 4.1 三個問題歸類，不為了讓某篇分數變高而改等級。

| 網域                      | 名稱（別名用／分隔）                               | 等級 | 類型                       |
| ------------------------- | -------------------------------------------------- | ---- | -------------------------- |
| .gov.tw                   | 中華民國政府機關                                   | 高   | 政府原始資料               |
| .gov                      | 各國政府機關                                       | 高   | 政府原始資料               |
| .mil.tw                   | 國軍單位                                           | 高   | 政府原始資料               |
| .edu.tw                   | 大專院校與學術單位                                 | 高   | 研究機構                   |
| .edu                      | 外國大學                                           | 高   | 研究機構                   |
| .gov.taipei               | 臺北市政府各機關                                   | 高   | 政府原始資料               |
| gov.taipei                | 臺北市政府                                         | 高   | 政府原始資料               |
| .go.jp                    | 日本政府機關                                       | 高   | 政府原始資料               |
| .gov.uk                   | 英國政府機關                                       | 高   | 政府原始資料               |
| .edu.hk                   | 香港大專院校                                       | 高   | 研究機構                   |
| .ac.jp                    | 日本大專院校                                       | 高   | 研究機構                   |
| .ac.uk                    | 英國大專院校                                       | 高   | 研究機構                   |
| .museum                   | 博物館                                             | 高   | 國家級典藏                 |
| sinica.edu.tw             | 中央研究院／中研院                                 | 高   | 研究機構                   |
| drnh.gov.tw               | 國史館                                             | 高   | 國家級典藏                 |
| tcmb.culture.tw           | 國家文化記憶庫                                     | 高   | 國家級典藏                 |
| nrch.culture.tw           | 國家文化資料庫／台灣大百科全書                     | 高   | 國家級典藏                 |
| moc.gov.tw                | 文化部                                             | 高   | 政府原始資料               |
| culture.tw                | 文化部資料網站                                     | 高   | 政府原始資料               |
| digitalarchives.tw        | 典藏台灣                                           | 高   | 國家級典藏                 |
| tm.ncl.edu.tw             | 國圖臺灣記憶                                       | 高   | 國家級典藏                 |
| tfai.org.tw               | 國家電影及視聽文化中心／國家影視聽中心／影視聽中心 | 高   | 國家級典藏                 |
| goldenhorse.org.tw        | 金馬獎／金馬影展／台北金馬影展／TGHFF              | 高   | 獎項主辦單位紀錄           |
| ncafroc.org.tw            | 國家文化藝術基金會／國藝會                         | 高   | 政府捐助機構紀錄           |
| nhrm.gov.tw               | 國家人權博物館                                     | 高   | 國家級典藏                 |
| twse.com.tw               | 臺灣證券交易所／公開資訊觀測站                     | 高   | 官方揭露                   |
| portal.taibif.tw          | TaiBIF 台灣生物多樣性資訊機構                      | 高   | 研究資料庫                 |
| tbn.org.tw                | 台灣生物多樣性網絡                                 | 高   | 研究資料庫                 |
| openmuseum.tw             | 開放博物館                                              | 高    | 國家級典藏                      |
| taicol.tw                 | 臺灣物種名錄／TaiCOL                                      | 高    | 研究資料庫                      |
| e-dictionary.ilrdf.org.tw | 原住民族語言線上詞典                                         | 高    | 官方辭典                       |
| taiwan.net.tw             | 觀光署                                             | 高   | 政府原始資料               |
| openjournals.uwaterloo.ca | Kinema                                             | 高   | 學術期刊                   |
| doi.org                   | DOI 論文                                           | 高   | 學術期刊                   |
| jstor.org                 | JSTOR                                              | 高   | 學術期刊                   |
| airitilibrary.com         | 華藝線上圖書館                                     | 高   | 學術期刊                   |
| tfam.museum               | 臺北市立美術館／北美館                             | 高   | 國家級典藏                 |
| npac-ntch.org             | 國家表演藝術中心／國表藝                           | 高   | 政府捐助機構紀錄           |
| 228.org.tw                | 二二八事件紀念基金會                               | 高   | 政府捐助機構紀錄           |
| sciencedirect.com         | ScienceDirect                                      | 高   | 學術期刊                   |
| rand.org                  | 蘭德公司／RAND                                     | 高   | 研究機構                   |
| everycrsreport.com        | EveryCRSReport                                     | 高   | 政府原件轉存               |
| twreporter.org            | 報導者                                             | 中   | 調查報導                   |
| pts.org.tw                | 公視／公視新聞網／公視台語台                       | 中   | 公共媒體                   |
| readr.tw                  | READr                                              | 中   | 調查報導                   |
| cna.com.tw                | 中央社／中央通訊社                                 | 中   | 通訊社                     |
| focustaiwan.tw            | Focus Taiwan                                       | 中   | 通訊社                     |
| taipeitimes.com           | Taipei Times／台北時報                             | 中   | 主流媒體                   |
| tfc-taiwan.org.tw         | 台灣事實查核中心                                   | 中   | 事實查核                   |
| mygopen.com               | MyGoPen                                            | 中   | 事實查核                   |
| cofacts.tw                | Cofacts 真的假的／Cofacts                               | 低    | 社群查核（回應由社群撰寫）              |
| cw.com.tw                 | 天下雜誌                                           | 中   | 主流媒體                   |
| gvm.com.tw                | 遠見雜誌                                           | 中   | 主流媒體                   |
| businessweekly.com.tw     | 商業周刊                                           | 中   | 主流媒體                   |
| udn.com                   | 聯合新聞網／聯合報                                 | 中   | 主流媒體                   |
| chinatimes.com            | 中時新聞網／中國時報                               | 中   | 主流媒體                   |
| ltn.com.tw                | 自由時報                                           | 中   | 主流媒體                   |
| setn.com                  | 三立新聞網                                         | 中   | 主流媒體                   |
| tvbs.com.tw               | TVBS 新聞網／TVBS                                  | 中   | 主流媒體                   |
| ettoday.net               | ETtoday 新聞雲／ETtoday 星光雲／ETtoday            | 中   | 主流媒體                   |
| nownews.com               | NOWnews 今日新聞／NOWnews                          | 中   | 主流媒體                   |
| storm.mg                  | 風傳媒                                             | 中   | 主流媒體                   |
| thenewslens.com           | 關鍵評論網                                         | 中   | 主流媒體                   |
| mirrormedia.mg            | 鏡週刊                                             | 中   | 主流媒體                   |
| ftvnews.com.tw            | 民視新聞網                                         | 中   | 主流媒體                   |
| newtalk.tw                | 新頭殼                                             | 中   | 主流媒體                   |
| theinitium.com            | 端傳媒                                             | 中   | 主流媒體                   |
| storystudio.tw            | 故事 StoryStudio                                   | 中   | 普及寫作（有編輯台）       |
| penghu.info               | 澎湖知識服務平台                                   | 中   | 縣市文史介紹               |
| bbc.com                   | BBC                                                | 中   | 主流媒體                   |
| nytimes.com               | New York Times                                     | 中   | 主流媒體                   |
| reuters.com               | Reuters                                            | 中   | 通訊社                     |
| apnews.com                | AP                                                 | 中   | 通訊社                     |
| theguardian.com           | The Guardian                                       | 中   | 主流媒體                   |
| nhk.or.jp                 | NHK                                                | 中   | 公共媒體                   |
| ketagalanmedia.com        | Ketagalan Media                                    | 中   | 主流媒體                   |
| tatlerasia.com            | Tatler Asia                                        | 中   | 主流媒體                   |
| acas.world                | ACAS／Association for Chinese Animation Studies    | 中   | 學會網站文章（非同儕審查） |
| mofaama.com               | 魔法阿媽官方網站／魔法阿媽官方                     | 中   | 當事人官方網站             |
| par.npac-ntch.org         | PAR 表演藝術雜誌／表演藝術雜誌                     | 中   | 主流媒體                   |
| rti.org.tw                | 中央廣播電臺／央廣／Rti                            | 中   | 公共媒體                   |
| cts.com.tw                | 華視／華視新聞                                     | 中   | 公共媒體                   |
| ipcf.org.tw               | 原住民族電視台／原視                               | 中   | 公共媒體                   |
| taiwan-panorama.com       | 台灣光華雜誌／光華雜誌                             | 中   | 主流媒體                   |
| ocacnews.net              | 宏觀僑務新聞                                       | 中   | 主流媒體                   |
| bnext.com.tw              | 數位時代                                           | 中   | 主流媒體                   |
| businesstoday.com.tw      | 今周刊                                             | 中   | 主流媒體                   |
| ctee.com.tw               | 工商時報                                           | 中   | 主流媒體                   |
| cnyes.com                 | 鉅亨網                                             | 中   | 主流媒體                   |
| managertoday.com.tw       | 經理人                                             | 中   | 主流媒體                   |
| technews.tw               | 科技新報                                           | 中   | 主流媒體                   |
| ithome.com.tw             | iThome                                             | 中   | 主流媒體                   |
| inside.com.tw             | INSIDE                                             | 中   | 主流媒體                   |
| ebc.net.tw                | 東森新聞                                           | 中   | 主流媒體                   |
| nextapple.com             | 壹蘋新聞網                                         | 中   | 主流媒體                   |
| ctwant.com                | CTWANT                                             | 中   | 主流媒體                   |
| upmedia.mg                | 上報                                               | 中   | 主流媒體                   |
| peoplenews.tw             | 民報                                               | 中   | 主流媒體                   |
| worldjournal.com          | 世界日報                                           | 中   | 主流媒體                   |
| hk01.com                  | 香港01                                             | 中   | 主流媒體                   |
| taiwannews.com.tw         | Taiwan News／台灣英文新聞                          | 中   | 主流媒體                   |
| nippon.com                | nippon.com                                         | 中   | 主流媒體                   |
| e-info.org.tw             | 環境資訊中心                                       | 中   | 調查報導                   |
| newsmarket.com.tw         | 上下游                                             | 中   | 調查報導                   |
| coolloud.org.tw           | 苦勞網                                             | 中   | 調查報導                   |
| agriharvest.tw            | 農傳媒                                             | 中   | 主流媒體                   |
| foodnext.net              | 食力                                               | 中   | 主流媒體                   |
| pansci.asia               | 泛科學／PanSci                                     | 中   | 普及寫作（有編輯台）       |
| verse.com.tw              | VERSE                                              | 中   | 主流媒體                   |
| blow.streetvoice.com      | 吹音樂／BLOW                                       | 中   | 主流媒體                   |
| artouch.com               | 典藏 ARTouch／典藏雜誌                             | 中   | 主流媒體                   |
| openbook.org.tw           | Openbook 閱讀誌                                    | 中   | 主流媒體                   |
| biosmonthly.com           | BIOS monthly                                       | 中   | 主流媒體                   |
| marieclaire.com.tw        | 美麗佳人／Marie Claire                             | 中   | 主流媒體                   |
| thinkingtaiwan.net        | 想想論壇                                           | 中   | 主流媒體                   |
| taiwaninsight.org         | Taiwan Insight                                     | 中   | 學會網站文章（非同儕審查） |
| hakkanews.tw              | 客家新聞                                           | 中   | 主流媒體                   |
| guide.michelin.com        | 米其林指南                                         | 中   | 主流媒體                   |
| pbs.org                   | PBS NewsHour／PBS                                  | 中   | 公共媒體                   |
| npr.org                   | NPR                                                | 中   | 公共媒體                   |
| cbsnews.com               | CBS News                                           | 中   | 主流媒體                   |
| cnbc.com                  | CNBC                                               | 中   | 主流媒體                   |
| defensenews.com           | Defense News                                       | 中   | 專業媒體（國防）           |
| breakingdefense.com       | Breaking Defense                                   | 中   | 專業媒體（國防）           |
| foreignaffairs.com        | Foreign Affairs／外交事務                          | 中   | 評論期刊（非同儕審查）     |
| foreignpolicy.com         | Foreign Policy／外交政策                           | 中   | 評論期刊（非同儕審查）     |
| warontherocks.com         | War on the Rocks                                   | 中   | 評論網站（有編輯台）       |
| asianmoviepulse.com       | Asian Movie Pulse                                  | 低   | 小型評論網站               |
| n.yam.com                 | 蕃新聞                                             | 低   | 新聞聚合轉貼               |
| wikipedia.org             | 維基百科                                           | 低   | 維基                       |
| tw.news.yahoo.com         | Yahoo 奇摩新聞                                     | 低   | 新聞聚合轉貼               |
| today.line.me             | LINE TODAY                                         | 低   | 新聞聚合轉貼               |
| news.pchome.com.tw        | PChome 新聞                                        | 低   | 新聞聚合轉貼               |
| commons.wikimedia.org     | 維基共享資源                                       | 低   | 維基                       |
| wikisource.org            | 維基文庫                                           | 低   | 維基                       |
| books.com.tw              | 博客來                                             | 低   | 書店商品頁                 |
| kingstone.com.tw          | 金石堂                                             | 低   | 書店商品頁                 |
| youtube.com               | —                                                  | 平台 | 影音平台                   |
| youtu.be                  | —                                                  | 平台 | 影音平台                   |
| facebook.com              | —                                                  | 平台 | 社群平台                   |
| instagram.com             | —                                                  | 平台 | 社群平台                   |
| threads.net               | —                                                  | 平台 | 社群平台                   |
| x.com                     | —                                                  | 平台 | 社群平台                   |
| twitter.com               | —                                                  | 平台 | 社群平台                   |
| medium.com                | —                                                  | 平台 | 部落格平台                 |
| vocus.cc                  | —                                                  | 平台 | 部落格平台                 |
| blogspot.com              | —                                                  | 平台 | 部落格平台                 |
| ptt.cc                    | —                                                  | 平台 | 論壇                       |
| threads.com               | —                                                  | 平台 | 社群平台                   |
| streetvoice.com           | —                                                  | 平台 | 影音平台                   |
| kkbox.com                 | —                                                  | 平台 | 影音平台                   |
| spotify.com               | —                                                  | 平台 | 影音平台                   |
| podcasts.apple.com        | —                                                  | 平台 | 影音平台                   |
| github.com                | —                                                  | 平台 | 程式碼平台                 |
| peopo.org                 | —                                                  | 平台 | 公民新聞平台               |

**2026-12-31 補表理由**（〈豪豬法案與美台軍售〉的 16 個未列網域；證據與逐筆說明見 [reports/source-grade-unlisted-pbs-2026-12-31.md](reports/source-grade-unlisted-pbs-2026-12-31.md)）：

- `pbs.org` 中：美國公共電視網，NewsHour 是它的新聞節目，具名記者與編輯台，跟公視、NHK 同列公共媒體。
- `npr.org` 中：美國全國公共廣播電台的新聞網，具名記者與編輯台，公共媒體。
- `cbsnews.com` 中：美國三大電視網的新聞部，具名記者與編輯台，主流媒體。
- `cnbc.com` 中：NBC 環球旗下財經新聞台，具名記者與編輯台，主流媒體。
- `defensenews.com` 中：國防產業的專業新聞媒體，具名記者、有編輯台；它轉述政府與廠商，不是原件。
- `breakingdefense.com` 中：同上，國防專業新聞媒體，具名記者與編輯。
- `foreignaffairs.com` 中：外交關係協會出版的評論期刊，有編輯部審稿，但文章是作者觀點、不走同儕審查，所以不放高。
- `foreignpolicy.com` 中：外交評論雜誌，新聞與評論都有具名編輯台，主流媒體。
- `warontherocks.com` 中：國防與外交評論網站，有編輯部審稿，文章是作者觀點，不是原件。
- `rand.org` 高：研究機構，研究報告是一手研究；網域上也有評論文章，引用評論時關鍵事實仍要第二個來源。
- `everycrsreport.com` 高：非營利組織 American Governance Institute 經營，轉存美國國會研究處（CRS）報告全文，內容就是政府原件，跟 `web.archive.org` 照原網址分級同一個道理；官方版在 `crsreports.congress.gov`（`.gov`，本來就是高），能找到官方版時優先引官方版。
- `csmonitor.com` 不列：《基督教科學箴言報》自述由 The First Church of Christ, Scientist 擁有，屬於本節開頭「宗教團體經營的報紙」，等哲宇決定。
- `scmp.com`、`chinanews.com.cn`、`news.cn`、`mfa.gov.cn` 不列：分級牽涉立場判斷，等哲宇決定。

**本站網址**（taiwan.md）不分級、不計分：自己引自己不能替自己加分。查核方法見 `scripts/tools/self-citation-check.py`。

---

## 五、引用規則

1. **交叉驗證**：重要數據、日期與事實至少兩個獨立來源（例：國立博物館＋專業媒體）。
2. **禁止引用**：內容農場、來源不明的部落格或社群傳聞、只引維基百科（維基只當找原始來源的索引）。
3. **網址要指到具體頁面**：不引首頁、不引搜尋結果頁。搜尋結果頁只是找到資料的路徑，寫進 §2 搜尋日誌即可。
4. **開不到的網址不引**：機構改版造成的空殼頁、導向錯誤頁，改找新網址或封存版，並在 §2 記一句。

---

## 六、維護

- 新增來源前，逐筆核對三件事：公開網址開得起來、站內搜尋怎麼下、有沒有可確認的公開 API 文件。寫不出 API 文件網址的，一律寫「未見公開 API」，不憑印象寫「有 API」。
- 核對結果寫在 §三表格，更新本檔頁尾日期。
- 2026-12-30 核對時開不到或要瀏覽器才行的：國史館兩套查詢系統（要 cookie）、台史所日記知識庫（403）、影視聽中心（Cloudflare 403）、台灣大百科全書舊詞條頁（空殼頁）。v2.1 新增的機構裡，監察院、故宮（含 OPEN DATA 專區）、Cofacts、健保署對程式回 403，要用瀏覽器開。下次核對先看這幾家。
- 清單升版時，先確認有沒有研究稿用舊版算過占比，有的話把舊版存進 [docs/editorial/sources-versions/](docs/editorial/sources-versions/README.md)。

---

_v2.3 | 2026-12-31 — §4.2 補 11 個網域（PBS、NPR、CBS News、CNBC、Defense News、Breaking Defense、Foreign Affairs、Foreign Policy、War on the Rocks、RAND、EveryCRSReport），每個附一行理由；表上沒有的網域在網站上標「未分級」，不再標成「低」，權重仍照低算。csmonitor.com 與四個立場網域不列，等哲宇決定。_
_v2.2 | 2026-12-30 — 指定來源與一般搜尋改成同時查（不再分先後）；§四 改為高／中／低三級與權重，加網域分級表，`scripts/tools/citation-score.py` 直接讀這張表算專業引用分；學術期刊從 T2 移到高。v2.1 新增的開放博物館、TaiCOL、族語詞典、Cofacts 一併分級。_
_v2.1 | 2026-12-30 — 併入研究主管交付的各分類來源清單：按機構與入口去重後新增 22 列、25 個機構（人權記憶庫、開放博物館、故宮、ARTouch、Cofacts、監察院、審計部、內政部與衛福部統計、天下遠見、TaiCOL、林保署、族語詞典、地名資訊服務網、關務署、經濟部統計處、中研院經濟所、數發部、國科會、移民署、勞動部、健保署、全民安全指引、環境部），新增 §2.5 依資料夾的第一輪提示；§三 補國家文化記憶庫開放資料集網址與授權版本提醒、典藏台灣授權、國史館引用格式。占比照寫稿當時的版本算，v2.0 原文存於 docs/editorial/sources-versions/。_
_v2.0 | 2026-12-30 — 依文章分類重編，加入十一家核心指定來源的站內搜尋與公開 API 核對，接進 REWRITE-PIPELINE-SINGLE Step 0.6.4 與 Step 1.1。研究稿來源標「指定／補充」，參考文獻按實際採用、去重後計算占比。_
_v1.0 | 2026-03-31 — 建立分級清單（配合臺史博開放資料整合計畫）。_
