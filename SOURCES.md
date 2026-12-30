# Taiwan.md 優先來源清單（SOURCES.md）

這份清單決定寫文章時**先查哪裡**。研究流程在兩個地方讀它：[REWRITE-PIPELINE-SINGLE](docs/pipelines/REWRITE-PIPELINE-SINGLE.md) Step 0.6.4（第一輪探索）和 Step 1.1（深度取材）。順序是：先按文章分類讀 §二 那一區，把「指定來源」逐家查過一輪，再用一般搜尋補清單沒蓋到的缺口。方法論在 [RESEARCH.md](docs/editorial/RESEARCH.md) §三，研究稿格式在 [RESEARCH-TEMPLATE.md](docs/editorial/RESEARCH-TEMPLATE.md)。

典藏與官方紀錄常常改變追問的方向，要在第一次搜尋時就進場，事後補引的效果差很多。讀者循著腳註能回到原件，文章的可信度也才站得住。

---

## 一、怎麼用（三條規則）

1. **先查指定，再補一般搜尋。** 依文章分類（§二）把該區「指定」來源逐家查一輪（網址與查法在 §三），查不到的也記下「查過、無相關」。指定來源查完還有缺口，才用一般搜尋補。
2. **研究稿每段資料標來源與身分。** 每一條【來源】行寫完整網址，句尾標 `｜指定` 或 `｜補充`：
   - `指定`：網址屬於本清單 §二、§三列出的機構或網站（各區「指定」與「相關」都算）。
   - `補充`：一般搜尋找到、不在清單上的來源。
   - 例：`【來源】https://tcmb.culture.tw/zh-tw/normal01/1652 — 國家文化記憶庫公告頁｜指定`
3. **參考文獻算占比，只算真的用上的。** 研究稿 §7 參考文獻只列正文或 fact-pack 實際採用的資料，同一網址只算一次（同一機構的不同頁面各算一筆）。在 §7 開頭寫一行：`指定來源占比：指定 N／採用 M（去重後）＝ X%`。查過沒採用的指定來源留在 §2 搜尋日誌，不灌進 §7。

**占比照寫稿當時的清單版本算。** 研究稿 frontmatter 寫 `sources_list: SOURCES.md vX.Y @ commit`。清單之後新增的機構不回頭改舊稿的「指定／補充」。要重算舊稿，用 [docs/editorial/sources-versions/](docs/editorial/sources-versions/README.md) 保存的那一版。

占比是用來看清單有沒有真的被查、被用，**沒有門檻值**。占比低不算錯，但要在 §2 寫一句原因（例：「本題是 2020 年代流行文化，典藏機構尚無收錄」）。占比高也不代表內容對，原件是否支持那段說法仍要逐筆對照（Step 3.4 story atom audit）。

---

## 二、依文章分類的查詢順序

每區分「指定」（必查一輪）與「相關」（依題目挑查）。分類跟 `knowledge/` 資料夾的對應寫在每區標題下。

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

## 四、來源分級

分級回答「這個來源有多可靠」，§二、§三回答「先查哪裡」。兩件事分開看：指定來源大多是 T1，但報導者、公視、事實查核中心是 T2。

- **T1 一手**：政府機關、國家級資料庫、博物館、典藏與研究機構、法規、官方統計、學術論文。
- **T2 專業媒體與研究出版**：有編輯審核的調查報導與公共媒體（報導者、公視、READr、中央社、天下、遠見）、學術期刊（《臺灣史研究》、《歷史臺灣》、《Taiwan Journal of Anthropology》）、事實查核機構。
- **T3 補充**：地方文史網站（如 [澎湖知識服務平台](https://penghu.info)）、縣市文化局文史資料、普及寫作平台。用於找線索與在地細節，關鍵事實要回到 T1／T2 交叉。

研究稿可在來源後加 `[T1]`／`[T2]`／`[T3]`，跟 `｜指定`／`｜補充` 並用。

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

_v2.1 | 2026-12-30 — 併入研究主管交付的各分類來源清單：按機構與入口去重後新增 22 列、25 個機構（人權記憶庫、開放博物館、故宮、ARTouch、Cofacts、監察院、審計部、內政部與衛福部統計、天下遠見、TaiCOL、林保署、族語詞典、地名資訊服務網、關務署、經濟部統計處、中研院經濟所、數發部、國科會、移民署、勞動部、健保署、全民安全指引、環境部），新增 §2.5 依資料夾的第一輪提示；§三 補國家文化記憶庫開放資料集網址與授權版本提醒、典藏台灣授權、國史館引用格式。占比照寫稿當時的版本算，v2.0 原文存於 docs/editorial/sources-versions/。_
_v2.0 | 2026-12-30 — 依文章分類重編，加入十一家核心指定來源的站內搜尋與公開 API 核對，接進 REWRITE-PIPELINE-SINGLE Step 0.6.4 與 Step 1.1。研究稿來源標「指定／補充」，參考文獻按實際採用、去重後計算占比。_
_v1.0 | 2026-03-31 — 建立分級清單（配合臺史博開放資料整合計畫）。_
