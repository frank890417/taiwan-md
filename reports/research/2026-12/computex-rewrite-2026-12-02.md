---
article: knowledge/Technology/Computex.md
stage: 1-research
date: 2026-12-02
session: '2026-12-02-computex-rewrite'
mode: 'evolve-callout-triggered（factcheck 觸發，走 Step 0.2-bis 拆除防火牆）'
agents:
  [
    'Stage0 Opus general-purpose',
    'laneA Sonnet',
    'laneB Sonnet',
    'laneC Sonnet',
    'laneD Sonnet',
  ]
search_count: { stage0: 30, stage1: 32, total: 62 } # WebSearch 次數；另 curl 取頁約 100 次（各 lane 日誌）
source_count: { distinct: 0, zh: 0, en: 0, primary: 0, opposition: 0 }
spine_type: '立體群像'
core_contradiction: '組織主軸：每個攤位都是一家台灣廠向世界報到'
viewpoint_formed: true
errata_sidecar: reports/research/2026-12/computex-rewrite-2026-12-02-errata.md
verification:
  high_confidence: []
  single_source: []
  unverified: []
---

# Research Report: COMPUTEX 台北國際電腦展（2026-12 重寫）

> 本報告是這次重寫的 SSOT。寫手讀整份（§6 是導覽，§8 raw 必讀）。
> 事實底座：§3.0 收的是 2026-12-02 Full Mode 查核時已逐字對過原文的原子（✅，或已換成原文措辭的）。其餘一律在本輪重新取原文。
> 取原文規則：curl 或瀏覽器 `document.body.textContent` 取頁面再 grep；中文「」只收中文原頁逐字；英文引語只收英文原頁逐字；WebFetch 摘要不算原文；「查無」要用原文證明，做不到就寫「沒找到」。

## 1. 觀點成型（Stage 0）

> 由 Stage 0 觀點 agent（Opus，blind to errata：未讀舊文、六月研究檔、errata 旁檔）產出，原檔已原樣併入本節後移除（Step 1.7.4 單檔合成）。

### COMPUTEX 台北國際電腦展：Stage 0 觀點成型

> 本檔是重寫的 Stage 0 產物，待主 session 併入主報告 §1（觀點成型）與 §2（搜尋日誌）。
> 事實紀律：論點與切入點只建立在 §3.0 已驗原子上；探索搜尋摘要只當線索，標「待驗」的一律交 Stage 1 取原文。

---

### 觀點成型（編輯前思考）

### spine 判定（Step 0.1.5）

**spine_type：立體群像**（不寫 unlock_reason）

判定理由：

- COMPUTEX 是受敬重的機構與年度盛事。想像一位在貿協辦了十幾屆的同仁，或在世貿顧過攤、後來搬到南港繼續顧的中小廠老闆讀這篇：任何把它寫成「被誰拆穿」的脊椎，都會讓他們覺得被攻擊，或被扁平成名人演講的背景板。
- 探索搜尋找到的爭議有四條，逐一檢查都不是「以 COMPUTEX 為中心、進行中的公共爭議」：
  1. 展場女郎物化女性的批評（2018 年 The Next Web 一篇呼籲、貿協回應「持續與廠商溝通」）：歷時多年但聲量有限，沒有形成公共議題。當厚度，一個 facet 的一段。
  2. 2015 年前後的低谷（英特爾、超微把新品發表移走，廠商說「考慮不來了」）：已經過去，而且是理解它後來為何翻身的必要材料。當厚度，甚至是論點的舉證。
  3. 黃仁勳追星熱的反思（宋國誠專欄等）：爭議主體是媒體與輿論，不是 COMPUTEX。當一個 facet 的陰影面。
  4. 2026 年中國參展商入境許可卡關（SCMP 報導 219 家名單）：屬兩岸題，命中 §自主權邊界。**只列為「待哲宇拍板的 facet 候選」，不進主軸、不進開場、不進結尾。**
- 結論：沒有一條能讓我誠實地說「這篇需要一個辯論 thesis」。拿不準時也該回到立體群像，何況這裡拿得準。

### 對台灣人的記憶 anchor

- **六月的南港站**：每年六月初，捷運文湖線、板南線南港展覽館站擠滿掛識別證的人，西裝與背包混在一起。2026 年工商時報形容台灣參展商一出站就碰上人潮（待 Stage 1 取原文措辭）。
- **黃仁勳的皮衣與夜市**：2023 年起，對大多數不進展場的台灣人來說，COMPUTEX 等於「黃仁勳回來了」。豆花店請排隊民眾吃豆花（§3.0 已驗，2026-05-25）、背板列出府城肉粽與豬腳店（§3.0 已驗）。
- **世貿一館與信義路**：四、五年級生記得的電腦展在世貿，跟同一個場館十二月的資訊月疊在一起；很多人分不清兩個展，只記得「世貿有電腦展」。
- **世代差異**：
  - 1980 到 90 年代：做相容機、主機板的小廠老闆，記得的是攤位上遞名片給外國買主。早年上午時段只開放國外買主與持證業者（iThome 舊報導，待驗年份）。
  - 1990 到 2000 年代的玩家：光華商場加資訊月，「抱一台電腦回家」的那一代。他們對 COMPUTEX 的印象常常是資訊月的影子，加上科技媒體一年一度的展場女郎相簿。
  - 2010 年代：PC 放緩、手機崛起，COMPUTEX 在媒體上「失去光彩」（中央社語，待驗）。
  - 2023 年後的 AI 世代：COMPUTEX 是「仁來瘋」、股市題材、外國執行長名單；很多年輕人從新聞直播而不是展場認識它。

### 多元面貌

- **主流敘事**：亞洲最大科技展、AI 時代的世界舞台、黃仁勳與各家執行長齊聚台北。主辦方語言是「史上規模最大」「全球 AI 解決方案中心」（§3.0 已驗，黃志芳）。
- **支線與被忽略的角度**：
  - **辦展的人**：台北市電腦公會（1974 年 15 家企業發起，待驗）與外貿協會兩個主辦單位的分工；公會副總幹事楊櫻姿說展位缺口五、六百個、候補要排到新展館啟用（udn，待驗）。觀眾幾乎看不到這些人。
  - **攤位後面的中小廠**：散熱、機殼、電源、連接器、精密傳動。一個標準攤位三公尺見方（評論文提及，待驗）。他們是展場的多數，在新聞裡卻幾乎沒有名字。
  - **跨界新來者**：上銀 2026 年首度參展、把滾珠螺桿與減速機搬進世貿一館（§3.0 已驗，「首度」為單一來源）；InnoVEX 的新創；好食好事這種食農科技加速器也來了（udn，待驗）。
  - **外國記者與買主**：Tom's Hardware 的編輯每年寫日記，2026 年最後一天的標題是跟台北道別（§3.0 已驗）；Tim Culpan 自 2000 年起每年到場（譯文轉述，待驗）；德國 igor'sLAB 寫過「四次以訪客身分看 Computex」並附工廠參訪（待驗）。
  - **消費者那一側**：資訊月（1980 年資訊週起，2025 仍舉辦，§3.0 已驗）承接了內銷與撿便宜，COMPUTEX 留給專業買主。兩個展住同一個世貿，服務兩種台灣。
- **感受的 fault lines**：
  - 驕傲（世界大廠來台北報到）對照「只看得到黃仁勳」的疲勞與反思。
  - 主辦方的「史上最大」對照外國媒體的「沒人發表新顯卡」「展場越來越像專業買主展」（§3.0 已驗，Tom's Hardware 兩篇）。
  - 老玩家的懷念（電腦展＝看新硬體）對照當代現實（伺服器機櫃、機器人手臂）。

### 大家對它的想法跟感受（第 3 題）

- **廠商**：參展是一年一次的報到。2015 年有廠商公開說「考慮不來了」（風傳媒 52235，待驗原文），2026 年則是候補排不進去。同一群人十年間從想走變成擠不進來，這個落差本身就是故事。
- **主辦方**：自豪且帶使命感，語言偏宏大（「AI 新文明」）。外界未必買單這個詞彙，但承認規模。
- **外國記者**：喜歡台北（夜市、捷運、熱天），對展覽內容則越來越冷靜：消費產品變少、專業買主變多。
- **一般台灣人**：透過黃仁勳認識 COMPUTEX，情感濃度高。也有評論者批評媒體只報皮衣與夜市，不談耗能與投資報酬（宋國誠專欄，待驗）。
- **被過度浪漫化的盲點**：「世界離不開台灣」式的壓軸。這種說法容易滑向矽盾敘事，也會把一場商展說成國運；本文要避開。

### 歷史脈絡（pre-search hypothesis，第 4 題）

- **形成期（1981–1985）**：1981 年台北市電腦商業同業公會在松山機場旁的外貿協會展覽館辦首屆，「為中小企業而設、向國際買主展示產品」（§3.0 已驗）。政大論文引述公會人員：前兩屆是會員之間展示照片，還沒有內外銷之分（待驗原文）。1984 年施振榮任理事長，正名 COMPUTEX TAIPEI；1985 年外貿協會首度參與承辦（§3.0，單一譜系）。
- **世貿時代（1986–2007）**：1986 年起固定世貿一館；1987 年美國公共電視 Computer Chronicles 來台拍「亞洲的相容機」，提到台灣廠與美國公司的代工關係（待驗原片）；1989 年第九屆亞洲第一、世界第三（§3.0）。2003 年四館同步、SARS 延到九月。主機板小廠的黃金年代（旭青、技嘉、精英、華碩前身，數位時代 59423，待驗）。
- **南港與兩大展落幕（2008–2018）**：2008 年南港一館啟用；COMDEX 2003 年最後一屆、2004 年取消；CeBIT 2018 年宣布停辦（§3.0 已驗）。同一段時間 COMPUTEX 也經歷低谷：2015 年前後 PC 放緩、大廠把發表搬走（待驗）。2016 年 InnoVEX 開辦，AMD 在台北首次公開展示 Zen（§3.0 已驗）。
- **停擺與回歸（2020–2023）**：2020 取消實體、2021 線上、2022 年 5 月南港恢復實體（英文科技媒體，待驗）。2023 年黃仁勳疫情後首場實體演講「We're back」（§3.0 已驗）。
- **AI 與機器人（2024–2026）**：伺服器代工廠成為展場主角；2026 年雙展區、重返世貿一館、首設 AI 機器人區、上銀跨界（§3.0 已驗）。
- **當代意義**：COMPUTEX 的四十五年，對應台灣製造業手上那樣「貨」的更替：相容機、主機板、筆電、伺服器，現在是機器人零件。

### 對社會／歷史／我們人生的關聯（第 5 題）

- 它是台灣中小企業出口模式的一個實體縮影：沒有自己的品牌，也能在三公尺見方的攤位上被世界找到。這對理解台灣「隱形冠軍」很多的產業結構有幫助。
- 它解釋了為什麼每年六月台北會冒出一堆外國執行長：他們的產品要靠台灣廠做出來。讀者每年看到「仁來瘋」，讀完會知道熱鬧背後是哪些人在工作。
- 它也映照台灣城市空間的變化：松山機場旁 → 信義計畫區世貿 → 南港，展場一路東移，跟著台北的發展走。
- 對讀者生活的連結：你手上的筆電、家裡的路由器、公司機房的伺服器，很可能有一個零件的供應商曾在 COMPUTEX 的攤位上拿到第一張訂單（待 Stage 1 找具體案例，不能空口說）。

### Technology 類型專屬：台灣的不可取代性與全球依存（第 6 題）

- **不可取代性具體在哪**：台灣的優勢在「從零件到整機、從單一工廠到整串供應商都在一小時車程內」的密度。COMPUTEX 把這個平常散在新北、桃園、新竹、台中的永久聚落，每年濃縮成四天、走得完的臨時聚落。經濟地理學稱貿易展為「暫時性聚落」（Maskell、Bathelt、Malmberg 2006；Li 2014 研究亞洲七個電子旗艦展，待 Stage 1 取原文看是否涵蓋台北）。這可以是本文的學術支點。
- **依存是雙向且具體的**：
  - 外國晶片公司依賴台灣組裝廠：主報告 §3.0 已驗，資策會 MIC 估 AI 伺服器組裝代工佔全球九成（2024 估計，2026 未查）；Culpan 寫晶片能不能賣、台灣組裝廠說了算（待驗原文）。
  - 台灣廠依賴外國買主與海外產能：緯穎 70% 產能在墨西哥、鴻海擴華雷斯城（§3.0 已驗）。COMPUTEX 是台灣總部與全球產線碰面的地方。
  - 台灣廠的毛利很薄：緯創、廣達 Q4 毛利 5 到 6%（§3.0 已驗）。攤位上的熱鬧，跟財報上的辛苦是同一群人。
- **寫法紀律**：依存寫成「誰來找誰、為了什麼貨」，不寫成國防或主權。矽盾、能源只能當脈絡一句，不當壓軸。

---

### 切入點清單（待搜尋驗證／反駁）

1. **兩大展關門、台北這場留下來**：COMDEX 2004 停、CeBIT 2018 停，COMPUTEX 2026 史上最大。立體在於：它不是靠運氣，也撐過了自己的低谷。這是最強的「為什麼」入口。
2. **攤位後面的人**：散熱、機殼、電源、精密傳動中小廠。他們是展場多數，卻在新聞裡沒名字。立體在於把鏡頭從講台轉向攤位。
3. **辦展的人**：公會與貿協兩個主辦單位四十五年的分工，從會員之間展照片到展位候補五、六百個。
4. **世貿一館的回歸**：1986 年起的老場館，2026 年重新開放、擺進機器人。同一個空間裝過相容機、主機板、資訊月的特價筆電，現在是減速機。
5. **COMPUTEX 與資訊月：兩種台灣**：外銷與內銷、買主與玩家，在同一棟樓的六月與十二月輪替。
6. **外國記者的台北日記**：Tom's Hardware、igor'sLAB、Culpan，外國人眼中的六月台北（夜市、捷運、熱天、道別）。
7. **新來者**：InnoVEX 新創、上銀跨界、食農加速器。展場的邊界一直被新產業推開。
8. **黃仁勳的回家與台灣的追星**：情感濃度最高的一個 facet，要寫出溫度，也寫出「只看得到他」的反思。注意 2026 的 GTC Taipei 不是 COMPUTEX 官方主題演講（§5 護欄）。
9. **陰影面（厚度用）**：展場女郎的舊爭議與貿協的回應、2015 低谷、媒體造神的批評。中國參展商入境卡關列為待人拍板候選，預設不寫。

### 論點（一句對台灣的主張，讀者可以反駁）

> **COMPUTEX 的冷熱一直跟著台灣工廠手上那樣貨走：品牌把新品發表搬去別處的那幾年它冷過，等台灣廠做的伺服器與機器人零件成為世界搶的貨，各家執行長又回到台北的攤位前；它能撐過 COMDEX 與 CeBIT 的停辦，靠的是攤位後面那群做東西的台灣廠還在。**

- **讀者可以反駁什麼**：有人會說它翻身靠的是 AI 熱潮與黃仁勳個人魅力，跟中小廠無關；也有人會說靠的是政府與貿協的資源。文章得證明「攤位上站的是誰」比「講台上站的是誰」更能解釋它的存活。
- **對 §3.0 反證的處理**：Tom's Hardware 2026 說過去「幾乎都是消費產品」，這跟論點不衝突。主張的是攤位後面是製造廠，而消費產品本來就是這些廠做的；冷熱跟「貨」走，正好包含消費產品時代與伺服器時代的交替。2015 年前後的低谷是論點的舉證，不是反例。
- **主詞檢查**：主詞是 COMPUTEX 這個事件／機構與台灣工廠，不是「這場討論」。
- **不是摘要**：「史上最大」「全球中心」沒有人會反駁；這句會被反駁。
- **讀者會不會自己撞到**：會。每年六月看「仁來瘋」新聞的人，都會問「這些執行長為什麼要來台北」。論點回答的是讀者的問題，不是我查證時的困難。
- **Culpan「kingmakers」**：只當外部線索與佐證，論點的主張範圍更寬（含中小廠、含低谷），不借他的框。

### 預期組織主軸候選（待 Stage 1.4 收斂）

- spine_type：**立體群像**
- **A：「每個攤位都是一家台灣廠向世界報到」**（≤30 字）
  串的 facet：松山機場的首屆中小企業 → 世貿主機板小廠 → 南港代工廠與伺服器 → 世貿一館的上銀與機器人 → 新創攤位。以「攤位」為單位穿過四十五年，講台上的名人當背景。
- **B：「六月的台北，世界來找做東西的人」**（≤30 字）
  串的 facet：外國買主（1987 年 Computer Chronicles、早年上午只開放買主）→ 外國記者的台北日記 → 外國執行長的主題演講與黃仁勳回家 → 新創與跨界者 → 辦展的人接住這一切。以「來訪者」為鏡頭，最後轉回台灣主人。
- **C：「別的大展關門了，台北這場留下來」**（≤30 字）
  串的 facet：COMDEX 與 CeBIT 的落幕 → 公會與貿協的辦展方式 → 2015 低谷與廠商想走 → 疫情停擺與 2023 回歸 → 2026 雙展區與候補名單。以「存活」為問題，facet 一個個給答案。（因果鏈較強，屬 PROJECTION「累積式」論點形態，shuffle test 硬依賴可誠實寫出。）

主 session 傾向：**A 或 A＋C 混合**（A 給溫度與人，C 給推進的骨架）。B 最容易滑回名人中心，留作備案。

### 研究方向（給 Stage 1）

**事實 lane（取原文、解決口徑衝突，不在 Stage 0 調和）**

- 數字口徑衝突，一律取原文再定：
  - InnoVEX 2026 國家數：22 國（udn 9487754）對 23 國（§3.0 經濟日報）。
  - InnoVEX 2016 首屆：170 家（數位時代 39443，展前邀請數）對 217 隊（§3.0 科技新報，閉幕數）。
  - 買主：「估 4 萬國際買主」（§3.0）對閉幕「11 萬 1,312 位國內外買主、152 國」（工商 20260605701696）。兩者口徑不同，要分清國際與國內外。
  - 開展日：工商「今（1）日登場」對官方 6 月 2 日（6/1 是預約或媒體日？）。
  - 「第 19 屆 912 家、1,922 攤、歷來最大」：iThome 舊報導年份不明，換算約 1999 年，待確認。
  - 中國參展商：219 家名單「全部」對「絕大多數」未獲入境許可；2019 年 297 家、2023 年 83 家。**本條兩岸題，預設不寫，僅留給哲宇決定。**
- 1987 年 Computer Chronicles「PC Clones from Asia」：播出日期（5/12）與展期（6/8–14）矛盾、「首批在世貿」與 1986 年矛盾。需看 archive.org 原片（CC434_asian_clones）確認畫面內容。
- 政大論文（ah.lib.nccu.edu.tw/bitstream/140.119/34346/8/901808.pdf）：讀原文取公會人員口述、首屆與前兩屆的樣貌。
- 2015 年低谷：風傳媒 52235「台北電腦展廠商：考慮不來了」、中央社 202406080025 取原文。
- 展場女郎：風傳媒 459461 貿協回應原文；The World 2017「Beauty and the geeks」裡的台灣業界人士原話。
- 貿易展暫時聚落學術：Maskell、Bathelt、Malmberg 2006（European Planning Studies）、Li 2014（Journal of Economic Geography）取摘要原文，確認是否涵蓋台北。
- Taipei Times 2009-06-01：貿協在展期辦採購洽談會讓中小企業與買主一對一，金額 2 億美元（取原文）。
- 世貿一館未來：搜不到拆除或改建計畫，只確認仍營運。新展館 2027 啟用（楊櫻姿）取原文。

**不准進觀點、只記待查的雷**

- 天下雜誌 5143729、NOWnews 6890597 提到黃仁勳「醜聞」與「辭去執行長」：搜尋摘要自承單一來源、無法交叉確認。**Stage 1 若要碰必須先取原文；未證實前全文不提。**
- 「government-funded partner」（英文指南）不採用；只用官網自述「由經濟部結合民間工商團體成立之公益性財團法人」（§5）。

**找人 lane（約 15 次，要找站在不同位置的真實的人）**

已有名字線索：

- **辦展的人**：楊櫻姿（台北市電腦公會副總幹事，udn 9420451）、陳俊聖（公會理事長、宏碁董事長，udn 9540163）、黃志芳（貿協董事長，§3.0 已驗逐字）。
- **外國記者**：Paul Alcorn、Jeffrey Kampman（Tom's Hardware，§3.0 已驗）、Tim Culpan（自 2000 年每年到，待驗）、igor'sLAB 的 Igor Wallossek（待驗）、1987 年 Computer Chronicles 主持人 Stewart Cheifet。
- **跨界者與新創**：上銀（時報資訊莊丙農報導，§3.0）、好食好事加速器（udn 9537849）。
- **老廠**：旭青 DTK（從電玩主板轉 Apple II 相容主機板，數位時代 59423）。

三次搜尋落空、需要換找法的位置（照實記錄）：

- **在展場顧攤二、三十年的中小廠商**：直接搜「參展三十年」「老廠商 心聲」都沒有結果。建議找法：公會週年專刊或口述歷史、貿協出版的歷屆紀念刊、工商時報與經濟日報的「電腦展直擊」系列（找連續多年出現的同一家小廠）、Dcard／PTT PC_Shopping 逛展文裡被點名的小攤位、攤位裝潢與搭建業者。
- **貿協承辦同仁**：搜「承辦同仁 幕後」無結果。建議找法：貿協官網新聞稿署名、貿協內部刊物或招募頁的員工故事、LinkedIn 公開貼文（只取公開、職務相關內容）、展覽業產業刊物專訪。
- **第一次來的國際買主**：搜「buyer sourcing trip story」無結果。建議找法：貿協採購洽談會新聞稿裡的買主引語、Global Sources 與 AmCham Taiwan 的報導、外國記者日記裡遇到的買主、LinkedIn 公開的參展心得。
- **資訊月與光華商場世代的玩家**：只有 PTT 一則個人留言。建議找法：數位時代、Inside、T 客邦的資訊月回顧專題；光華商場搬遷（2006–2008）報導中的老店家與老顧客。
- **新創第一次參展**：只有官方新聞。建議找法：InnoVEX 得獎團隊專訪、新創媒體（Meet 創業小聚等）專訪。

### 預想讀者帶走的那一件事

- 每年六月台北的熱鬧，是世界來找做東西的台灣人；講台上的明星會換，攤位後面那群人一直都在。

### 開場候選（一個具體的人在一個具體時刻做一件事）

1. **首選（哲宇經 coordinator 指示）：2026 年 6 月 1 日上午，黃仁勳站上台北 GTC Taipei 的舞台，一開場就說「回到家感覺真好」**。父母坐在台下；他身後的背板除了科技夥伴，還印著王記府城肉粽、富霸王豬腳的店名。〔§3.0 已驗：日期與時段（Tom's Hardware Day 0）、字幕措辭（NVIDIA 官方 YouTube wSp6AiNIrsY 繁中字幕，非自動產生）、父母在台下與背板店名（聯合新聞網 9537914）。〕
   - **場合要說準**：GTC Taipei 是輝達在 COMPUTEX 那個禮拜於台北自辦的活動，不是 COMPUTEX 官方主題演講（§5 護欄）。正文寫「COMPUTEX 開幕前一天」或「COMPUTEX 那個禮拜」，不寫成大會開幕演講。
   - **引號紀律**：引號內只放 §3.0 字幕措辭「回到家感覺真好」，並交代是官方中文字幕；英文原句不放（§5）。父母、背板等畫面在引號外轉述，不必逐字。
   - **為什麼它是最好的鉤子**：一個晶片公司執行長把台南肉粽和豬腳店印在供應鏈夥伴旁邊，同一面牆上並列「科技夥伴」與「家鄉的店」，畫面本身就把「回家」與「回來找做東西的人」疊在一起，可以直接接論點。
   - **接法提醒**：這個開場溫度最高，也最容易把全文拉向名人中心。第二段要順著背板上那一整排名字，把鏡頭轉到隔天南港、世貿攤位後面的台灣廠（主軸 A），讓黃仁勳成為入口而不是主角。
2. **上銀的工程師在世貿一館擺出滾珠螺桿**（2026 年 6 月，首度參展）：一家做精密傳動的台中工具機零件廠，把人形機器人的關節模組搬進 1986 年起就辦電腦展的老場館。〔§3.0 已驗：上銀首度跨界參與、展品內容；「首度」單一來源。待 Stage 1 找到現場具體的人與動作。〕主角不是名人，最能扣主軸 A；也適合當首選開場之後第二段的落點。
3. **1987 年 6 月，Stewart Cheifet 走過一排排小攤位**：美國公共電視節目主持人來台北拍「亞洲的相容機」，鏡頭裡是幾十個掛著陌生品牌名的小攤位。〔待驗：需 archive.org 原片確認畫面、日期與場館。〕外國人看台灣的第一眼，適合主軸 B 或 C。
4. **2026 年 5 月 25 日，黃仁勳在寧夏夜市旁的豆花店替排隊的人買單**：「我請客喔，拍謝拍謝，我帶我爸爸媽媽來⋯⋯」〔§3.0 已驗，東森新聞。〕與首選同一人同一週，兩者擇一；若首選採用，這則可降為正文裡一句細節。

### 結尾畫面候選

1. **6 月 5 日下午，攤位開始拆**：識別證收進口袋、樣品裝箱、三公尺見方的攤位變回空地；Tom's Hardware 的編輯寫下跟台北道別（§3.0 已驗標題）。明年六月同一批人還會回來。〔拆攤細節待 Stage 1 找現場描寫。〕
2. **同一棟世貿一館的十二月**：COMPUTEX 的機器人撤走半年後，資訊月在這裡開賣筆電，家長帶小孩排隊。外銷的台灣與內銷的台灣在同一個場館輪班。〔資訊月 2025 仍辦已驗；2026 年 12 月是否在世貿一館待驗。〕
3. **展位候補名單**：公會說還有五、六百個攤位在排隊，等新展館啟用。四十五年前四十家廠商，今天有幾百家排不進來。〔待驗原文。〕收在「還有人在排隊」，留給讀者一個仍在長的畫面。

---

### Stage 0 探索性搜尋紀錄（30 次）

標籤：[中]＝中文來源；[英]＝英文／國際；[一手]＝官方、主辦方或當事人；[學術]；[反方]＝批評、陰影面；[人]＝可找到的具體人物線索。所有「發現」只是搜尋摘要給的線索，不是已驗事實。

1. `台北國際電腦展 參展三十年 中小企業 攤位 回憶` → 沒有找到顧攤三十年的人物故事；iThome 舊報導記第 19 屆 912 家、1,922 攤、上午僅開放國外買主（年份待確認）；今周刊 2004 記鴻海首次公開設攤、與華碩比鄰。 [中] — https://www.ithome.com.tw/node/4674 ・ https://www.businesstoday.com.tw/article/category/80392/post/200406030031/
2. `Computex Taipei history trade show buyers 1980s Taiwan OEM ODM` → 1987 年展會報導提到台灣廠與美國公司的 OEM 關係在展場清楚可見；1980 年代買主數字查無。 [英] — https://smoliva.blog/post/computer-chronicles-revisited-090-computex-taipei-1987-hsinchu-science-park
3. `外貿協會 電腦展 承辦 同仁 籌備 幕後` → 沒有承辦同仁幕後報導；找到政大論文（公會催生首屆）與預登買主破 3 萬的新聞。 [中][學術] — https://ah.lib.nccu.edu.tw/bitstream/140.119/34346/8/901808.pdf ・ https://udn.com/news/story/7240/9538615
4. `Computex showgirls 爭議 Show Girl 電腦展 宅男` → 2018 年 The Next Web 呼籲禁止展場女郎；T 客邦 2011 年一次刊出 110 張展場女郎照片。 [英][中][反方] — https://thenextweb.com/tech/2018/06/26/dear-computex-please-ban-booth-babes/ ・ https://www.techbang.com/posts/6039--computex-2011-t-is-the-pretty-girl-butterflies
5. `Computer Chronicles Computex Taipei 1987 Hsinchu` → 節目「PC Clones from Asia」第 4 季第 34 集，Stewart Cheifet；播出日與展期、首次世貿與 1986 年兩處矛盾；archive.org 有存檔。 [英][人] — https://smoliva.blog/post/computer-chronicles-revisited-090-computex-taipei-1987-hsinchu-science-park ・ https://watch.plex.tv/es/show/computer-chronicles/season/4/episode/34
6. `資訊月 光華商場 世代 玩家 排隊 買電腦 回憶` → 光華商場從舊書攤到電子零件集散地；評論說資訊月變成「光華商場搬到世貿」；PTT 一則個人回憶「一人抱一台電腦回家」。 [中][人] — https://www.inside.com.tw/article/5444-information-technology-month-taiwan ・ https://www.gvm.com.tw/article/10366 ・ https://www.ptt.cc/bbs/PC_Shopping/M.1780310303.A.0AA.html
7. `InnoVEX 新創 參展 心得 COMPUTEX 第一次參展` → 無第一人稱心得；2016 首屆「邀 170 家」與 §3.0「217 隊」口徑不同；好食好事加速器 2026 首度參展。 [中] — https://www.bnext.com.tw/article/39443/BN-2016-05-04-153849-117 ・ https://udn.com/news/story/7241/9537849
8. `Computex first time visitor buyer experience Nangang Taipei journalist diary` → Tom's Hardware 2026 第二天日記記南港首日；igor'sLAB 2026 搭文湖線到南港；Hoffman 指南提醒前 48 小時最密集。 [英][人] — https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-2-interviews-roundtables-and-the-first-day-at-the-nanggang-exhibition-center ・ https://www.igorslab.de/computex-2026-mit-der-brown-line-nach-nangang-taipei-aus-der-vogelperspektive-und-eine-messe-im-halbfertig-zustand/ ・ https://www.hoffman.com/blog/computex-playbook/
9. `igorslab Computex Reisebericht Fabrikbesichtigung Besucher` → 德國編輯寫「四次以訪客身分看 Computex」系列含工廠參訪，內文未取得。 [英／德][人] — https://www.igorslab.de/computex-reisebericht-hintergrundinformationen-kontakte-fabrikbesichtigung/
10. `"Computex 2007" "last of its kind" Tom's Hardware` → 標題看似告別，內文主張 COMPUTEX 不會消失；2008 年起分館是「我們熟悉的電腦展」的終點。 [英] — https://www.tomshardware.com/reviews/computex-2007,1615.html
11. `台北國際電腦展 轉型 B2B 消費者 不再賣東西 世貿 展售 分家 資訊月` → 沒有「分家」決策報導；有評論把資訊月與 COMPUTEX 並列批評；2020 延期與取消報導。 [中][反方] — https://www.bnext.com.tw/article/6709/BN-ARTICLE-6709 ・ https://www.bnext.com.tw/article/57047/computex-2020-postpone-to-september
12. `trade fair Taiwan industrial cluster sourcing role academic study Computex` → Taipei Times 2009：貿協在展期辦採購洽談會讓中小企業與買主一對一，前一年成交約 2 億美元。 [英][一手] — https://www.taipeitimes.com/News/biz/archives/2009/06/01/2003445093 ・ https://www.globalsources.com/trade-fair/resources/global-tech-sourcing-starts-here-your-essential-guide-to-the-computex-taipei-trade-show
13. `temporary clusters trade fairs knowledge Bathelt Taiwan electronics buyer-supplier` → 貿易展＝暫時性聚落（Maskell、Bathelt、Malmberg 2006）；Li 2014 研究亞洲七個電子旗艦展。 [學術] — https://ideas.repec.org/a/taf/eurpls/v14y2005i8p997-1013.html ・ https://ideas.repec.org/a/oup/jecgeo/v14y2014i5p995-1021..html ・ https://academic.oup.com/book/4882
14. `台北電腦公會 電腦展 1981 創辦 理事長 回憶 松山機場` → 政大論文引公會人員：前兩屆是會員展示照片、無內外銷之分；公會 1974-11-05 由 15 家發起；首屆在松山機場二航廈現址。 [中][學術][一手] — https://ah.lib.nccu.edu.tw/bitstream/140.119/34346/8/901808.pdf ・ https://technews.tw/?p=1217448
15. `Computex 2026 Taipei hotel prices crowd MRT Nangang locals complain` → 沒有居民抱怨或房價資料；工商時報寫南港站人潮與飯店餐廳商機。 [中][英] — https://www.ctee.com.tw/news/20260606700314-430503 ・ https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-1-night-markets-taking-the-mrt-train-and-a-slew-of-demos
16. `Computex 2020 取消 疫情 廠商 損失 2021 線上展 2022 恢復實體` → 2020 取消實體、2021 線上、2022 年 5 月 24–27 日南港恢復實體並行數位展；廠商損失數字查無。 [英] — https://www.tomshardware.com/news/computex-2020-is-officially-canceled-will-resume-in-2021 ・ https://www.tomshardware.com/news/computex-2022-returns-to-in-person-event
17. `工商時報 COMPUTEX 南港 捷運 人潮 跨年 台灣參展商 2026` → 首日 6 萬人預約、交通打結；閉幕 11 萬 1,312 位買主、152 國；證交所也設媒體休息區。 [中] — https://www.ctee.com.tw/news/20260602701447-430503 ・ https://www.ctee.com.tw/news/20260605701696-430503
18. `COMPUTEX 散熱 機殼 電源 中小廠 板橋 中和 參展 外銷 小廠 心聲` → 沒找到中小廠心聲；只有健策、勤誠等上市廠的展場訪談，與 Dcard、PTT 逛展文。 [中][人] — https://ec.ltn.com.tw/article/paper/1757475 ・ https://www.dcard.tw/f/3c/p/261650287
19. `"booth babes" Computex 2018 ban criticism women tech Taiwan TAITRA response` → 貿協回應「從未鼓勵、但不違法無法強制禁止，會持續溝通」；The World 2017 有台灣業界人士說「我們理解那套哲學，但這裡心態不同」。 [中][英][反方][人] — https://www.storm.mg/article/459461 ・ https://www.inside.com.tw/article/13453-computex-please-ban-booth-babes ・ https://theworld.org/stories/2017/03/10/beauty-and-geeks
20. `黃仁勳 COMPUTEX 2024 夜市 簽名 黃仁勳旋風 台灣人 追星 現象 評論` → 2024 黃仁勳展場簽名、夜市；蘇姿丰、季辛格同日逛展；報導多為正面。 [中] — https://www.nownews.com/news/6443198 ・ https://www.thenewslens.com/article/203572
21. `mainland Chinese exhibitors locked out of Computex 2026` → SCMP 報導 219 家中國參展商名單的人員入境許可懸而未決；2019 年 297 家、2023 年 83 家。**兩岸題，只記不寫，待哲宇拍板。** [英][反方] — https://www.tomshardware.com/tech-industry/mainland-chinese-exhibitors-locked-out-of-computex-2026 ・ https://www.scmp.com/tech/policy/article/3355694/mainland-chinese-delegates-locked-out-taiwans-computex-show-amid-cross-strait-tensions
22. `黃仁勳 追星 批評 造神 台灣 媒體 反思 輝達 狂熱` → 宋國誠專欄批評媒體只報皮衣夜市、不談耗能與投資報酬；經濟日報用「仁來瘋」。天下與 NOWnews 提到的醜聞與辭職說法屬單一來源、未證實，**不進觀點**。 [中][反方] — https://www.mirrormedia.mg/external/dailycolumn_98042 ・ https://www.cw.com.tw/article/5143729（待查，未證實）
23. `COMPUTEX 公司 參展 數十年 不缺席 老牌廠商 首次參展 1980年代 攤位 故事` → 楊櫻姿：輝達早年只在合作廠商攤位設一個小角落；研華相隔 12 年重返。 [中][人] — https://udn.com/news/story/7240/9420451
24. `Computex Taiwan identity national pride Jensen Huang homecoming analysis foreign press` → 日本 EE Times 標題「台灣的強大」；韓國 Herald 記展場粉絲喊黃仁勳名字；TNW 記黃仁勳稱台灣是 AI 革命的「震央」。 [英][日] — https://eetimes.itmedia.co.jp/ee/articles/2606/15/news057.html ・ https://thenextweb.com/news/nvidia-huang-taiwan-epicentre-150bn-spend
25. `COMPUTEX 變身 AI 武林大會 50 年老牌電腦公會 推手 楊櫻姿` → 楊櫻姿：展位缺口五、六百個、候補要等 2027 年新展館；廠商要求展區名冠上 AI；陳俊聖談規模。 [中][一手][人] — https://udn.com/news/story/7240/9420451 ・ https://udn.com/news/story/7240/9540163
26. `台北世貿一館 拆除 改建 未來 展覽館 去留 2026` → 查無拆除或改建計畫；只確認 2026 仍營運、貿協 TAI-ONE SPACE 2025 年在二樓啟用。 [中]（缺口）— https://www.setn.com/klist/115150
27. `Computex buyer from India Europe sourcing trip Taipei small booth suppliers meeting story` → 沒找到買主個人故事；Global Sources 說買主在台北看零件與趨勢、再去香港下大量成品單；標準攤位 3×3 公尺（評論）。 [英] — https://www.globalsources.com/knowledge/where-to-find-electronics-suppliers/ ・ https://topics.amcham.com.tw/2015/08/computex-2015-a-window-into-the-tech-landscape/
28. `台北國際電腦展 1990年代 主機板 小廠 外國買主 下單 名片 黃金年代 回顧` → 旭青 DTK 從電玩主板轉 Apple II 相容主機板、1990 年有 12 家分公司；技嘉 1986、精英 1987、華碩前身 1989。 [中] — https://www.bnext.com.tw/article/59423/arcade-game-to-pc ・ https://www.asus.com/tw/microsite/PCDIY/our-legacy.html
29. `Tim Culpan Culpium "Ultimate Guide to Computex" kingmakers` → Culpan 主張晶片能不能賣由台灣模組、散熱、組裝工程師決定；生態系由下而上；他自 2000 年每年到（中文譯文轉述）。 [英][人] — https://www.culpium.com/p/the-ultimate-guide-to-computex-and ・ https://grenade.tw/blog/computex-2026-nvidia-amd-qualcomm/
30. `台北國際電腦展 沒落 唱衰 大廠缺席 2010年代 疲態 評論` → 2015 前後 PC 放緩、英特爾超微移走發表、外商只派副總；風傳媒「廠商：考慮不來了」；2024 年起 AI 帶動回升。 [中][反方] — https://www.storm.mg/article/52235 ・ https://www.cna.com.tw/news/afe/202406080025.aspx ・ https://www.storm.mg/article/5153288

### Pre-search source map（給 Stage 1 排程）

| 類別       | 已知來源                                                                              | 缺口                                                                               |
| ---------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 中文一手   | 貿協官方新聞、公會（楊櫻姿、陳俊聖）、黃志芳逐字、政大論文                            | 公會週年專刊、貿協歷屆紀念刊                                                       |
| 英文國際   | Tom's Hardware 日記系列、PC Gamer、Culpium、SCMP、igor'sLAB、Computer Chronicles 1987 | 早年（1980–90 年代）外電報導                                                       |
| 學術       | Maskell／Bathelt／Malmberg 2006、Li 2014、OUP 貿易展專書、政大論文                    | 以 COMPUTEX 為對象的專門研究                                                       |
| 反方／陰影 | 2015 低谷（風傳媒、中央社）、展場女郎（TNW、風傳媒）、追星反思（宋國誠）              | 中小廠對參展成本的抱怨                                                             |
| 人         | 楊櫻姿、陳俊聖、黃志芳、Culpan、Alcorn、Kampman、Cheifet、旭青、上銀、好食好事        | 顧攤數十年的中小廠、貿協承辦同仁、第一次來的買主、資訊月與光華世代玩家、新創創辦人 |

### 紀律自檢

- 門面句與論點用「台灣」，沒有用「這座島」代稱。
- 兩岸、主權、矽盾、能源都沒有進脊椎、開場或結尾；中國參展商入境條列為待人拍板。
- 論點與主軸沒有用對位句型；沒有連用破折號。
- 「B2B」「keynote」改寫為「專業買主展」「主題演講」；英文只留專有名詞與待驗原文標題。

## 2. 搜尋日誌 / 方法論（Search Log）

**方法**：Stage 0 觀點 agent（Opus，blind to errata）＋ Stage 1 四條 lane（Sonnet），全部要求 curl 或瀏覽器 textContent 取原頁再 grep，中文頁 WebFetch 一律中文逐字 prompt，「查無」須列取了哪幾頁、grep 了哪些寫法。主 session 對最高風險的時事原子（NVIDIA 2026-11-12 新聞稿）親自 curl 驗證。

| lane    | 主題                                                               | WebSearch                                 | curl／WebFetch 取頁                | 原始紀錄 |
| ------- | ------------------------------------------------------------------ | ----------------------------------------- | ---------------------------------- | -------- |
| Stage 0 | 觀點、多元面貌、source map                                         | 30                                        | —                                  | §1、§8.1 |
| A       | 外貿協會沿革一手、自述、上銀首度、南港造價、NVIDIA 11 月、英文原句 | 16                                        | 約 35 curl＋1 WebFetch             | §8.2     |
| B       | 找人                                                               | 3（WebSearch 額度耗盡，改 curl 已知 URL） | 約 20 curl                         | §8.3     |
| C       | 口徑衝突、2015 低谷、歷年數列、國際／學術、反方                    | 13                                        | 約 45 curl（含政大論文 pdftotext） | §8.4     |
| D       | 媒體（圖與官方影片）                                               | 見 §8.5                                   | 見 §8.5                            | §8.5     |

逐條 query → 一句話發現 → URL 的完整日誌在各 lane 原始紀錄（§8 verbatim）：Stage 0 見 §1「Stage 0 探索性搜尋紀錄（30 次）」；lane A §A 日誌；lane B §A Query 日誌；lane C §B 搜尋與取頁日誌。

**Negative findings（搜了沒找到，彙整）**：

- 外貿協會年報、COMPUTEX 官網歷史頁：沒找到（官網 about 頁 curl 404）。
- 南港一館總經費一手：沒找到（二手有「130 億元」「預算 165 億」，皆非決算）→ 不寫金額。
- 上銀往年參展紀錄：沒找到 → 不寫「從未參展」。
- 黃仁勳 GTC Taipei 2026 官方英文逐字稿：沒找到。
- 顧攤二三十年的中小廠口述、外貿協會承辦同仁、第一次來的國際買主、InnoVEX 創辦人直引：沒找到（lane B §D）。
- 學術「暫時性聚落」文獻是否以台北為案例：兩篇摘要 grep Taipei／Taiwan／Computex 零命中 → 不寫「學術以 COMPUTEX 為案例」。
- Tim Culpan 內文（付費牆）、Nikkei／Bloomberg／DigiTimes 英文內文：未取得。
- 2027 南港新展館：官方 2027 招商稿場地無新展館，楊櫻姿「2027 年新展館」僅單一來源 → 不寫。

## 3. Findings by sub-topic

### §3.0 已驗原子底座（2026-12-02 查核，逐字對過原文）

每條：原子 — 原文逐字或要點 — 來源。信度：高信度〔原頁逐字命中〕，除非另標。

**沿革與規模**

- 1981 年首屆「台北市電腦展」，在松山機場旁外貿協會展覽館，主辦為台北市電腦商業同業公會 — [維基百科：台北國際電腦展覽會](https://zh.wikipedia.org/zh-tw/%E5%8F%B0%E5%8C%97%E5%9C%8B%E9%9A%9B%E9%9B%BB%E8%85%A6%E5%B1%95%E8%A6%BD%E6%9C%83)；界面新聞同敘事 [jiemian 3180048](https://www.jiemian.com/article/3180048.html)（兩者同一敘事譜系，非獨立兩源）
- 為中小企業而設、向國際買主展示產品 — 界面新聞（簡中原文「為…中小企業而設…向国际买主展示其产品」）
- 1982 第二屆參展廠商達 40 家 — 維基
- 1984 第四屆，理事長施振榮主導正名 COMPUTEX TAIPEI — 維基、界面（施振榮 1976 年已創立宏碁）
- 1985 第五屆（1985-07-12～18）外貿協會首度參與承辦、中文名改「台北國際電腦展」 — 維基〔單一譜系：維基與界面同源，官方沿革未找到〕
- 1986 起固定於世貿一館 — 維基
- 1989 第九屆亞洲第一、世界第三，僅次 CeBIT 與 COMDEX — 維基
- 2003 起四館同步展出；2003 年因 SARS 延到 9 月 — 維基
- 2008 南港展覽館一館啟用（2005-03 動土）；「總投資約 1.1 億美元」英文維基標 citation needed〔未驗證，不寫數字〕 — [Wikipedia: Taipei Nangang Exhibition Center](https://en.wikipedia.org/wiki/Taipei_Nangang_Exhibition_Center)
- 截至 2026 年已舉辦 45 屆 — 維基
- 2026：展期 6 月 2–5 日、四個展館、33 國 1,500 家廠商 6,000 攤位；三大主軸 AI 與運算／機器人與移動／次世代科技；InnoVEX 23 國近 500 家新創、11 年新高 — [經濟日報 money.udn 9525595](https://money.udn.com/money/story/5612/9525595)
- 2026 首度採雙展區，南港一、二館外重返世貿一館，「成為史上規模最大的一屆展會」；主題「AI Together」 — [聯合報 udn 9536845](https://udn.com/news/story/7240/9536845)（黃志芳逐字）
- 世貿一館首度設立 AI 機器人展區；世貿展區整體（三個專區）超過 180 家參展商；「從感測器、馬達、減速機到系統整合的完整產業鏈」；黃志芳「從全球科技製造重鎮進一步躍升為『全球AI解決方案中心』」 — [COMPUTEX 官方新聞 2026-05-31](https://www.computextaipei.com.tw/zh-tw/news/B02F1CE581650BDA/list-info.html)
- 外貿協會官網自述：「由經濟部結合民間工商團體成立之公益性財團法人」 — 見同一官方新聞頁頁尾（本輪需重新逐字確認）
- 估吸引 4 萬國際買主；四場 CEO 主題演講（高通 Cristiano Amon、英特爾陳立武、Marvell Matt Murphy、恩智浦）— [工商時報 20260531700013](https://www.ctee.com.tw/news/20260531700013-430105)、[今周刊 2026-05-26](https://www.businesstoday.com.tw/article/category/183009/post/202605260033/)
- 「企業市值 10 兆美元」是外貿協會的算法：四場 CEO keynote ＋ 論壇近 30 位講者，不含 NVIDIA 自辦的 GTC Taipei — 今周刊（標題與內文）
- InnoVEX 2016 首屆「217 個來自全球 22 國的新創團隊」 — [科技新報 2016-06-04](https://technews.tw/2016/06/04/computex-2016-close/)

**2026 年 6 月那個禮拜**

- 黃仁勳 2026-06-01 上午 GTC Taipei 主題演講（輝達同期自辦活動，不是 COMPUTEX 官方 keynote） — Tom's Hardware Day 0（keynote at 11）
- NVIDIA 頻道上傳的繁中字幕（非自動產生；黃仁勳以英語演講，「」內是字幕的中文措辭，無人聽音檔確認英文原句）：「歡迎參加 GTC 台灣大會」「回到家感覺真好」「這是一切的起點」「Vera Rubin 已全面量產」「全世界有史以來打造最驚人的晶片」（N1X，與 MediaTek 合作）「代理 AI 已經到來，實用的 AI 已經到來」「最豐富的生態系，全球最佳供應鏈生態系」 — [NVIDIA 官方 YouTube wSp6AiNIrsY](https://www.youtube.com/watch?v=wSp6AiNIrsY)
- 父母在台下；背板「除了高科技廠商外」還列王記府城肉粽、富霸王豬腳等餐飲店；開場影片打出「台北就是這一切的起點」 — [聯合新聞網 udn 9537914](https://udn.com/news/story/7240/9537914)
- 黃仁勳 2026-05-25 帶父母到寧夏夜市旁豆花店請排隊民眾吃豆花：「我請客喔，拍謝拍謝，我帶我爸爸媽媽來，不會吃太久，大家給我請喔」 — [東森新聞 553385](https://news.ebc.net.tw/news/business/553385)
- 黃仁勳 1963 年生於台北、童年在台南、1973 年九歲赴美；1993 年共同創辦輝達 — [維基：黃仁勳](https://zh.wikipedia.org/zh-tw/%E9%BB%83%E4%BB%81%E5%8B%B3)
- 高通 Amon 開幕主題演講在 6 月 1 日下午、南港展覽館 2 館 7 樓（「主題演講將於6月1日下午在南港展覽館2館7樓登場」）；「the year of agents」、資料中心品牌 Dragonfly — [自由時報 3/17](https://ec.ltn.com.tw/article/breakingnews/5373035)、[工商時報 6/1](https://www.ctee.com.tw/news/20260601701471-430503)、[MarketBeat via TradingView](https://www.tradingview.com/news/marketbeat:3e38e4ea4094b:0-qualcomm-says-2026-is-the-year-of-agents-unveils-dragonfly-ai-data-center-brand/)（機器產生快訊）
- 陳立武 COMPUTEX 2026 主題演講：運算必須「beyond the socket to rackscale」重新發明（新聞稿轉述，非逐字講稿）；2025-03-18 就任英特爾執行長 — [Intel Newsroom](https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/computex-2026-an-intelligent-world-built-on-silicon.html)
- 蘇姿丰 2026 年沒有 COMPUTEX keynote；5 月 20 日來台、5 月 21 日宣布在台灣產業體系投資超過 100 億美元 — [自由時報 5444818](https://ec.ltn.com.tw/article/breakingnews/5444818)
- 鴻海、廣達、緯創、緯穎、和碩、英業達、仁寶、神達等代工廠展示 Vera Rubin NVL72 等伺服器平台，也大秀機器人 — [工商時報 20260525700049](https://www.ctee.com.tw/news/20260525700049-439901)
- 「上銀(2049)首度跨界參與COMPUTEX 2026」，世貿一館展雙臂物流機器人、人形機器人核心模組（自製滾珠螺桿、諧波減速機、馬達、驅動器與控制）；合作對象工研院（夾爪）與 Qualcomm〔「首度」為時報資訊單一來源〕 — [時報資訊 莊丙農 2026-06-03](https://www.chinatimes.com/realtimenews/20260603001106-260410)
- 上銀「成立於1989年，全球第三大精密滾珠螺桿及線性傳動元件廠」 — [數位時代 2013](https://www.bnext.com.tw/article/27351/BN-ARTICLE-27351)
- Tom's Hardware 收尾文標題「Tom's Hardware Unfiltered: Computex 2026, Day 4 — the B2B shift, and we say farewell to Taipei」；Paul Alcorn：「I also noticed that this Computex has far more business-to-business (B2B) focused companies in attendance. In the past, we typically saw strictly consumer products and the myriad of companies that feed into that ecosystem.」 — [Tom's Hardware Day 4](https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-4-the-b2b-shift-and-we-say-farewell-to-taipei)
- Jeffrey Kampman 6/1（開展前一天）：「In a world where nobody is launching truly new graphics cards, my COMPUTEX week will almost certainly…」 — [Tom's Hardware Day 0](https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-0-peek-behind-the-curtain-to-see-how-were-covering-the-biggest-trade-show-of-the-year)（句子後半本輪需補全逐字）
- PC Gamer 標題：「Computex 2026 has really highlighted the fact that PC gaming tech isn't all about gaming anymore」 — [PC Gamer](https://www.pcgamer.com/hardware/computex-2026-has-really-highlighted-the-fact-that-pc-gaming-tech-isnt-all-about-gaming-anymore/)
- AMD RDNA 5 遊戲顯卡據代工廠說延到 2027 下半年 — [Tom's Hardware RDNA 5](https://www.tomshardware.com/pc-components/gpus/amds-rdna-5-gaming-gpus-are-coming-late-next-year-according-to-aibs-at-computex-manufacturers-expect-new-team-red-cards-in-the-second-half-of-2027-alongside-nvidia)
- IDC：記憶體短缺下 2026 年 PC 均價最多上漲 8% — [Tom's Hardware IDC 2025-12-21](https://www.tomshardware.com/tech-industry/idc-expects-average-pc-prices-to-jump-by-up-to-8-percent-in-2026-due-to-crushing-memory-shortages-some-vendors-already-selling-pre-builts-without-ram)

**另外兩大展**

- COMDEX 1979 拉斯維加斯起家；1996 巔峰 22.5 萬參觀；巔峰期「2,337 exhibitors, 225,000 attendees」（未標年）；2000 年 IBM、Apple、Compaq 退出；九一一後大廠改在飯店開邀請制套房；2003 最後一屆 500 家、4 萬人；2004 年 6 月主辦 MediaLive 取消、稱之為「postponement」 — [Wikipedia COMDEX](https://en.wikipedia.org/wiki/COMDEX)、[Exhibit City News](https://exhibitcitynews.com/the-rise-and-fall-of-comdex-1979-2006/)、[Tampa Bay Times 2004-06-28](https://www.tampabay.com/archive/2004/06/28/comdex-tech-show-called-off-this-year/)
- CeBIT 1986 自 Hannover Messe 獨立；巔峰 85 萬參觀；2018-11-28 Deutsche Messe 宣布停辦，32 年；原文「This year's event was the last」「declining exhibitor and visitor numbers」 — [Wikipedia CeBIT](https://en.wikipedia.org/wiki/CeBIT)、[BroadbandTVNews](https://www.broadbandtvnews.com/2018/11/28/german-trade-fair-cebit-cancelled/)、[中央社 2018](https://www.cna.com.tw/news/firstnews/201811295002.aspx)（「每年6月的台北國際電腦展對亞洲接單廠商有地利之便，規模一再擴大」本輪需重新逐字確認）

**2016 年的 Zen 與 2023 年的回歸**

- IDC：2012 全年 PC 出貨年減 3.2% 至 3.524 億台（不是史上首次年減） — [The World / PRI](https://theworld.org/stories/2016/07/31/global-pc-shipments-down-64-q4-idc-report)
- Intel 2016-03 10-K 放棄 tick–tock，改 process–architecture–optimization — [Wikipedia Tick–tock model](https://en.wikipedia.org/wiki/Tick%E2%80%93tock_model)
- AMD 新聞稿（美東 5/31 晚＝台北 6/1）：COMPUTEX 2016 首次公開展示 Zen — [AMD IR](https://ir.amd.com/news-events/press-releases/detail/691/amd-showcases-new-high-performance-solutions-at-computex-taipei-2016)
- PC Perspective 標題「Computex 2016: Here It Is! Your Moment of Zen!」；Zen「starts from scratch」、AMD 宣稱 IPC 比上一代高 40%、桌上型八核心；「They didn't really show a whole lot at the keynote」 — [PCPer](https://pcper.com/2016/06/computex-2016-here-it-is-your-moment-of-zen/)
- 蘇姿丰 1969 生於台南、3 歲赴美、皇后區長大、父親為市政府統計學家；2014 年接任時 AMD 市值不到 30 億美元；2017 年 Ryzen；2022 年市值一度超越 Intel（只寫市值） — [Wikipedia Lisa Su](https://en.wikipedia.org/wiki/Lisa_Su)
- 黃仁勳與蘇姿丰為 first cousins once removed；黃仁勳的祖父即蘇姿丰的曾祖父（未指明父系或母系） — [Tom's Hardware 2023-07-01](https://www.tomshardware.com/news/jensen-huang-and-lisa-su-family-tree-shows-how-closely-they-are-related)
- 2023-05-29 黃仁勳 COMPUTEX 疫情後首場實體 keynote，「We're back」；DGX GH200 串接最多 256 顆 GH200 Grace Hopper 超級晶片、1 exaflop — [NVIDIA Blog](https://blogs.nvidia.com/blog/computex-keynote-generative-ai/)
- 2024-06-02 台大演講：「台灣是無名的英雄，卻是世界的支柱」 — [經濟日報 8009818](https://money.udn.com/money/story/5612/8009818)

**資訊月**

- 1980 資訊週、1985 定名資訊月、每年 12 月台北世貿；2002 年起由資策會與經濟部移交由台北市電腦公會結合八大公會籌組的籌備委員會；2025 年仍以「看見AI進行式」舉辦 — [維基：資訊月](https://zh.wikipedia.org/wiki/%E8%B3%87%E8%A8%8A%E6%9C%88)

**供應鏈、毛利、海外產能**

- 資策會 MIC（2024-01）：「AI伺服器的生產組裝代工更已佔全球九成」（2024 年估計，2026 是否仍成立未查） — [EE Times Taiwan](https://www.eettaiwan.com/20240118nt21-ai-server/)
- 緯創 2025 Q4 毛利率 5.62%（前季 7.39%、前年同期 8.09%）；廣達 Q4 6.33%，季減 0.52 個百分點 — [工商時報 2026-03-16](https://www.ctee.com.tw/news/20260316700466-430502)
- 緯穎產能 70% 在墨西哥；仁寶股東會列台灣、中國、越南、泰國、印度、波蘭、巴西等據點 — [科技新報 2025-06-09](https://technews.tw/2025/06/09/ai-server-manufacturing-location-relocation/)
- SIA×BCG 2021：10 奈米以下先進製程產能「Taiwan (92%) and South Korea (8%)」 — [SIA-BCG 2-pager](https://www.semiconductors.org/wp-content/uploads/2021/03/SIA-BCG_Global-Value-Chain_2-pager.pdf)
- Foxconn 2024-08 投資 2.41 億美元擴充墨西哥契瓦瓦州華雷斯城廠 AI 伺服器產能 — [Mexico News Daily](https://mexiconewsdaily.com/business/foxconn-invest-ai-servers-manufacturing-chihuahua/)
- 鴻海 Benjamin Ting（只用英文名）：「We're building the largest GB200 production facility on the planet」 — [SCMP 2024-10-08](https://www.scmp.com/tech/big-tech/article/3281550/foxconn-builds-worlds-largest-nvidia-superchip-production-facility-mexico-amid-ai-boom)
- 達拉斯聯準銀行：英業達／和碩／緯穎華雷斯城設廠、廣達蒙特雷、瓜達拉哈拉 GB200、墨西哥自動資料處理機出口 >850 億美元、台廠德州 FDI 53 億 — [Dallas Fed 2025](https://www.dallasfed.org/research/pubs/25trade/a4)

**能源**

- 報導者：「若與 2025 年全國用電量 2,828 億度相比，占比仍僅約 0.5%」（資料中心）；半導體製造業 423.8 億度、近 15%；2024 年 8 月起台電暫緩桃園以北 5MW 以上資料中心 — [報導者](https://www.twreporter.org/a/data-center-electricity-demand)
- 台積電用電約占全國 8%，2030 可能近 24% — [DCD 引 S&P Global](https://www.datacenterdynamics.com/en/news/tsmc-could-account-for-24-of-taiwans-electricity-consumption-by-2030/)
- 能源署：「AI 科技用電需求，預估也將從 2023 年的 24 萬瓩，增加到 2028 年的 224 萬瓩，足足增加 200 萬瓩、成長幅度達 8 倍」 — [公視 705029](https://news.pts.org.tw/article/705029)
- 2023 年北部用電 930 億度、發電 750 億度 — [數位時代 80273](https://www.bnext.com.tw/article/80273/taipower-denied-power-provide-to-data-centre-north-of-taoyuan)
- 台電董事長曾文生：「只針對資料中心機房」 — [公視 710156](https://news.pts.org.tw/article/710156)

**矽盾**

- Lawfare 2025-08-21，作者 CSIS 的 Aidan Powers-Riggs 與 CSET 的 Sam Bresnick：「The more both sides treat…could become a target.」「Beijing may view going on the offensive…」（本輪需補全逐字） — [Lawfare](https://www.lawfaremedia.org/article/taiwan-s-silicon-shield-is-turning-into-a-target)
- Newsweek Kerry Brown 書摘：吳介民「In the current scenario, TSMC's position makes China covet Taiwan even more.」；Brown「For all the talk…would be foolhardy.」（本輪需補全逐字） — [Newsweek 2025-01-22](https://www.newsweek.com/2025/01/31/taiwans-silicon-shield-security-guarantee-target-2016959.html)

### §3.A Stage 1 lane A 新增（2026-12-02，原始紀錄見 computex-rewrite-raw-laneA.md）

- 外貿協會官網大事記：「1985年貿協加入合辦行列」〔一手〕；中央社新聞稿尾段「1985 年邀請外貿協會共同主辦」。大事記同條標題寫「舉辦首屆」與內文 1981 第 1 屆矛盾，只引內文。
- 外貿協會官網自述逐字：「係由經濟部結合民間工商團體成立之公益性財團法人」— taitra.org.tw/cp.aspx?n=37〔一手〕。
- 2026 年仍由外貿協會與台北市電腦公會共同主辦（COMPUTEX 官方新聞稿）。TCA 大事紀把首屆記在 1982、施振榮 1983 接理事長、1984 定名；只寫「施振榮任內定名」。
- 上銀「首度」：工商時報、鉅亨網、經濟日報、時報資訊四家＋上銀自述（ctee 20260602701142）。往年參展紀錄查無，不寫「從未」。
- 南港一館總經費：一手沒找到 → 不寫金額。
- 買主口徑：2019 年 171 國 4.2 萬買主（貿協大事記）；2025 年 86,521 買主 152 國；2026 閉幕 111,312 位國內外買主、152 國（cna 435843）。「4 萬國際買主」是展前估計，不能跟閉幕數直接比。
- 黃仁勳英文原句：官方英文逐字稿沒找到；NVIDIA blog 有官方直引 "where it all begins"、"the world's best supply chain ecosystem"（blogs.nvidia.com/blog/nvidia-gtc-taipei-computex-2026-news/）。
- **時事（主 session curl 親驗）**：NVIDIA 官方新聞稿 2026-11-12〈NVIDIA Announces CEO Transition〉：「Jensen Huang has resigned as President, Chief Executive Officer, and a member of the Board, effective immediately」，Colette Kress 代理執行長、Harvey C. Jones 首任董事會主席。**更正（Full Mode 查證員 1 提出，主 session 以英文與中文維基 curl 親驗，兩頁皆引華爾街日報、BBC 2026-11-23）**：輝達董事會 2026 年 11 月 23 日一致決議即日恢復黃仁勳總裁、執行長與董事職務；lane A 只查到 11-19 董事會主席「無意讓他復職」，漏了四天後的復任。最終處置：正文寫「輝達執行長」或「輝達創辦人」（6 月當時與現在都成立），不寫「時任」以免讀者誤以為他已離職；卸任與復任都屬私領域爭議引發的人事事件，不寫。原處置：正文所有黃仁勳職稱帶時間（「2026 年 6 月時任輝達執行長」或只寫「輝達創辦人」）；卸任原因屬私領域爭議，依 EDITORIAL v6.13 不寫、不進門面句；是否加一句卸任事實由主 session 在投影時決定。

### §3.B 規模與口徑（lane C，原始見 §8.4 §A）

- 1984 第四屆 143 家、298 攤；1985 172 家、425 攤、海外買主 554；1986 移台北世貿 220 家、556 攤、國外買主 1,900；1990 850 家、2,139 攤、海外買主 6,520；2000 1,030 家；2006 1,312 家、2,907 攤、30,275 — 〔高信度：政大論文表 4-2，轉引 TCA 會訊〕
- 2009 1,712 家、4,498 攤、國際買主 32,178（ACN 貿協稿）；2013 1,724 家、5,042 攤、國際訪客 38,300（Computerworld）；2015 1,702 家、5,072 攤、國際買主 38,550（iThome 引貿協葉明水）；2016 1,602 家、5,009 攤、40,969；2018 1,602 家、5,015 攤、42,284；2019 1,685 家、國際買主 42,495 — 〔高信度，各一手稿〕
- 2023 起買主口徑改為「買主及專業人士」（含國內）：2023 47,594；2024 85,179；2025 86,521（152 國）；2026 111,312 國內外買主（152 國） — 〔高信度；口徑斷層，畫圖必須斷開並標註〕
- 2026 展前 1,500 家、6,000 攤；展期 6/2–5（6/1 是 GTC Taipei）；InnoVEX 2026 23 國（22 是展前稿；2025 為 24 國，國家數不是新高）；InnoVEX 2016 首屆 217 隊（170 為展前邀請數）。
- 「第 19 屆 912 家、1,922 攤」＝1999 年（iThome 1999-06-01）；政大論文 TCA 數列為 907／1,927，兩源差 5 家。
- 廠商數 2009–2026 幾乎持平（約 1,400–1,800 家）；成長的是買主與攤位面積 → 不寫「廠商越來越多」。

### §3.C 制度與早年（lane C 政大論文）

- 張笠（台北市電腦商業同業公會副總幹事，COMPUTEX 負責人）口述逐字三段，見 §4。
- 1991 年「COMPUTEX TAIPEI 改為純外銷展，原內銷館移至 8 月電腦應用展，改採用外銷實績分配攤位」〔高信度，論文表 4-2〕。
- 分工：「TCA 主要是負責國內廠商、買家的部分，貿協主要是負責場地管理和國外的徵展、促展、宣傳，以及國外買家的邀請。」〔論文行文〕
- 業界說法：「十一月到 COMDEX Fall 看趨勢、三月到 CeBIT 找應用、六月到 COMPUTEX 買產品的共同認知」〔論文行文，單一來源；寫成「業界的說法」〕
- 1981 首屆 6/8–6/12 貿協松山展館，觀眾近 4 萬人；1984 施振榮主持理監事聯席會命名 COMPUTEX TAIPEI（中文「台北市電腦展」），1985 中文改「台北國際電腦展」、貿協加入。
- Computer Chronicles 1987（archive.org CC434，描述原文「a visit to Taiwan's major computer trade show, Computex」）；旁白只有 ASR 自動字幕，引用須標明。

### §3.D 低谷與回溫（lane C 題 2，對論點的修正）

- 2015：外商「多半只派出副總裁階級應戰」「停留時間不到去年的一半」，因為 CES Asia 首度在上海、提前一週開幕；同文「主辦單位仍能年年端出持續成長的參展廠商家數，靠的是中國業者」— [風傳媒轉商周 2015-06-09](https://www.storm.mg/article/52235)〔高〕
- 2013：Computerworld「the decline of the desktop PC has hit the show」；世貿二館這年拆除，展區少一館〔高〕
- 2024 追述：「2015年是COMPUTEX的轉捩點…頓時COMPUTEX失去了昔日光彩」— [中央社 202406080025](https://www.cna.com.tw/news/afe/202406080025.aspx)〔單一，九年後追述；同篇「COMDEX 2005 熄燈」有誤，不引那句〕
- 2016 ifanr：華碩、NVIDIA、戴爾、微軟仍在 COMPUTEX 期間開發表會〔單一〕；2016 AMD 在 COMPUTEX 首次公開 Zen〔§3.0 高〕
- 2017 財訊（科技新報轉載）：黃仁勳與蘇姿丰「都親自來台參與，就是為了一次和所有重要合作夥伴直接溝通」；貿協祕書長葉明水「COMPUTEX 原是資通訊供應鏈展…是從供應方角度切入」，並警告最大威脅是 PC 產業轉型、矽谷新創改飛深圳小量下單〔單一來源，**原頁 URL 未取得 → 寫手不得引用此條任何內容**〕
- 2024：童子賢「AI三巨頭黃仁勳、蘇姿丰、季辛格以前沒那麼重視台灣，今年來參加COMPUTEX，對台灣讚譽有加，跟以前不太一樣，這完全是台灣憑自己的實力打拚出來。」（中央社 202406080025）〔高；主 session curl 親驗：原頁為記者轉述、無引號，正文只能轉述，「很爭氣」可加引號〕

**對論點的修正（Stage 1.4 收斂用）**：「冷」＝注意力與高階出席下降，不是規模縮水；不寫「品牌把發表搬走」；回溫早於 AI（2016–2017），但 2024 年買主從 4.76 萬跳到 8.5 萬確實發生在 AI 熱潮與三位執行長同年到場——論點把 AI 伺服器本身視為「台灣廠手上的那樣貨」，兩者不衝突。

### §3.E 反方與厚度

- 展場女郎：The Next Web 2018-06-26 批評；外貿協會回應「主辦單位一直都不鼓勵業者，以有爭議的方式進行宣傳，但因這種方式並不違法，因此無法強制禁止」「近5年無論從家數或尺度上，都可看到逐漸改善的趨勢」— [風傳媒 459461](https://www.storm.mg/article/459461)〔高〕
- 消費玩家：Tom's Hardware Alcorn、Kampman（見 §4）、PC Gamer 標題〔高〕
- 2026 中國參展商入境：Tom's Hardware 轉 SCMP，219 家列名、受訪者所屬公司無人拿到許可、Emdoor 例外〔兩岸題，命中 §自主權邊界，不寫〕
- 黃仁勳 2026-11 卸任：輝達官方新聞稿（§3.A）。原因屬私領域，不寫。

## 4. 引語庫（verbatim quotes）

站在不同位置的真實的人（交付條件 ≥3：辦展的人／攤位後面的台灣廠／國際的眼睛 ✓）。

| 說話者（以原文職稱與時點為準）                           | 逐字                                                                                                                                                                                                                              | 場合／URL                                                                                                                                                   | Ctrl-F                                          |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 張笠，台北市電腦商業同業公會副總幹事（COMPUTEX 負責人）  | 「我們是商會，很自然的大家都想做生意⋯⋯做了兩屆，剛開始的時候就只是會員之間把照片拿出來展，根本沒有分所謂的外銷、內銷⋯⋯」（全文見 §8.4 題 4）                                                                                      | 政大論文訪談，[901808.pdf](https://ah.lib.nccu.edu.tw/bitstream/140.119/34346/8/901808.pdf)                                                                 | ✓（pdftotext）                                  |
| 同上                                                     | 「1986 年那一年開始，新的展館到從原來的松山館搬到台北世貿來，所以形勢上我們也必須要跟擁有展覽館的貿協做一個更緊密的結合，所以從這時候開始我們跟貿協就算是綁在一塊了。」                                                           | 同上                                                                                                                                                        | ✓                                               |
| 同上                                                     | 「貿協的展覽處，是專門辦展的⋯⋯我們就是一年就以這個展為主。」                                                                                                                                                                      | 同上                                                                                                                                                        | ✓                                               |
| 彭双浪，台北市電腦公會理事長暨友達董事長（2024-04 時任） | 「你唸得出名字的全球AI大咖，幾乎都會來」；「沒來Computex，就好像不是大咖？」；「因為疫情，整個潛力被逼出來，反而為TCA帶來結構性改變。」                                                                                           | [中央社 2024-04-21 專訪](https://www.cna.com.tw/news/afe/202404210028.aspx)                                                                                 | ✓                                               |
| 同上                                                     | 「當時TCA有大約7成收入來自會展事業，疫情一來，幾乎所以展覽都沒法舉辦」（原頁「所以」為「所有」誤植，引用到「沒法舉辦」或改轉述）                                                                                                  | 同上                                                                                                                                                        | ✓                                               |
| 黃志芳，外貿協會董事長                                   | 「從全球科技製造重鎮進一步躍升為『全球AI解決方案中心』」；「首度採用雙展區模式⋯⋯成為史上規模最大的一屆展會」                                                                                                                      | §3.0                                                                                                                                                        | ✓                                               |
| 葉明水，外貿協會祕書長（2017）                           | 「COMPUTEX 原是資通訊供應鏈展⋯⋯是從供應方角度切入」                                                                                                                                                                               | 財訊（科技新報轉載）2017-06-24，**原頁 URL 未取得（主 session 搜尋未命中）→ 寫手不得使用**                                                                  | ✗                                               |
| 童子賢，和碩董事長、台北市電腦公會榮譽理事長（2024）     | 原頁無引號，為記者轉述：「AI三巨頭黃仁勳、蘇姿丰、季辛格以前沒那麼重視台灣，今年來參加COMPUTEX，對台灣讚譽有加，跟以前不太一樣，這完全是台灣憑自己的實力打拚出來。」；唯一帶引號的是「很爭氣」                                    | [中央社 202406080025](https://www.cna.com.tw/news/afe/202406080025.aspx)（主 session curl 親驗）                                                            | ✓ 文字在；**只能轉述，不加整句引號**            |
| Eric Chang，Acrosser 行銷（2015）                        | "This year is very good," … "A lot of people have stopped by our booth and expressed strong interest in our products."                                                                                                            | [AmCham Taiwan Business TOPICS 2015-08-12](https://topics.amcham.com.tw/2015/08/computex-2015-a-window-into-the-tech-landscape/)                            | ✓（英文，正文用中文轉述不加引號，或附英文原句） |
| Sebastian Hsieh，All Best Electronics（2015）            | "The cloud is good for us," … "People need higher speed, and we provide the cables."                                                                                                                                              | 同上                                                                                                                                                        | ✓                                               |
| Paul Alcorn，Tom's Hardware 總編輯（2026）               | "In the past, we typically saw strictly consumer products and the myriad of companies that feed into that ecosystem."；"…it seems that Computex has now become that destination at an incredibly fast rate."                      | [Tom's Hardware Day 4](https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-4-the-b2b-shift-and-we-say-farewell-to-taipei) | ✓                                               |
| Jeffrey Kampman，Tom's Hardware（2026）                  | "It's getting harder and harder to find examples of earnest whimsy among booth after sprawling booth of Vera Rubin NVL72 racks and their supporting infrastructure."；"Farewell, Computex, and I hope to be back in Taiwan soon." | 同上                                                                                                                                                        | ✓                                               |
| 一位已退休的電腦業總經理（匿名）                         | 「在網路購物出現前，大家年底全擠到展場買電腦，業界傳聞，當時光華商場的電腦通路業者，光是資訊月短短5天檔期賣出的電腦就可以賺一棟樓。」                                                                                             | 中央社 2024-04-21                                                                                                                                           | ✓（匿名，不具名、不當主角）                     |
| 黃仁勳（NVIDIA 頻道上傳之繁中字幕措辭；英語演講）        | 「回到家感覺真好」「這是一切的起點」「全球最佳供應鏈生態系」                                                                                                                                                                      | §3.0                                                                                                                                                        | ✓（標明字幕）                                   |
| NVIDIA 官方部落格引黃仁勳                                | "where it all begins"；"the world's best supply chain ecosystem"                                                                                                                                                                  | [NVIDIA blog](https://blogs.nvidia.com/blog/nvidia-gtc-taipei-computex-2026-news/)                                                                          | ✓（lane A）                                     |

**轉述專用（不加引號）**：楊櫻姿對中央社說展位缺口五、六百個、研華隔 12 年回歸、三星顯示首度獨立參展（udn 9420451）；輝達早年在合作廠商攤位設小角落，類似「Intel Inside」；陳俊聖、梁次震、卓文恒（上銀機器人營收占比 2024 約 7%→2025 約 10%→2026Q1 12%）皆為記者轉述。

## 5. 反例 / 護欄（不能說的話）

**出處頁查無、或與原文不符的說法，不寫**（除非本輪找到能逐字對上的原頁）：

- 「毛三到四」「茅山道士」形容代工毛利
- 台積電毛利五成、NVIDIA 毛利七成（無出處）
- 2026 Q1 消費級 DRAM +110%、SSD +147%；32GB DDR5 從 100 美元出頭到 350 美元以上
- 鴻海墨西哥廠月產 2 萬台、年產 24 萬台；廠址只寫已驗的華雷斯城與達拉斯聯準提到的瓜達拉哈拉
- 台積電用電「占工業部門 16%」
- 「台中車程半小時內 700 多家工具機與精密傳動廠」
- 1981 年攤位賣東西給「香港買主」
- 上銀「和美國新創合作」；上銀「做精密傳動四十幾年」（1989 年成立）
- 「2004 年四館同開」（實為 2003 起）
- 資訊月「沒活下來／退場／凋零」（2025 年仍舉辦）；「2001 年移交」（實為 2002 年起）
- DGX GH200「256 顆 H100」（是 GH200）
- 黃仁勳英文原句（「It is great to be back home」「AI agents will be the largest users of computing」「Taiwan possesses the world's best supply chain ecosystem」）：沒有人聽過音檔確認，英文句一律不放；中文只用 §3.0 的字幕措辭並寫明是字幕
- 黃仁勳 2026 的 GTC Taipei 不是 COMPUTEX 官方 keynote；不寫「三位 CEO 三場 keynote」，正確是「四場 CEO 主題演講」
- 高通 Amon 在黃仁勳「之前／同一天上午」（實為 6/1 下午）
- 陳立武「剛接 CEO 三個月」「第一次以英特爾執行長站上 COMPUTEX」
- 「Zen is delivering 40 percent more IPC…」「Zen is a from scratch architectural design…」英文逐字引語；「三家媒體同一天同標題」
- 2012 年是 PC 出貨「首次」年減
- 葉明水（外貿協會）「completely surpassed our expectations」（原頁讀不到）
- Z2Data 內文「What began as the cautious 'China Plus One' strategy…」（只有標題可用）
- 「全世界 92% 的最先進晶片在台灣生產」（只能寫 SIA×BCG 2021：10 奈米以下產能 92%）
- 把「TSMC's position makes China covet Taiwan even more」歸給 Kerry Brown（是吳介民）
- 曾文生職稱寫「經濟部次長」（2024-08 報導時點為台電董事長）
- 蘇姿丰「母親是會計」；黃仁勳「母親是蘇姿丰祖父的妹妹」
- AMD 2022 年「營收」超越 Intel（只有市值）
- 鴻海主管中文名「丁朗哲」（未見原頁，只用 Benjamin Ting）
- 「半官方的外貿協會」（無出處；用官網自述「由經濟部結合民間工商團體成立之公益性財團法人」）
- 南港一館「1.1 億美元」（英文維基 citation needed，找到一手才寫）

**Stage 1 新增護欄**：

- 2015 不寫「參展變少／冷清的規模」，只寫高階出席與注意力；不寫「品牌把新品發表搬走」。
- 不寫「廠商越來越多」；廠商數 2009–2026 持平。
- 買主數列：2023 起口徑改變，不把 38,550 與 111,312 畫成同一條線直接比成長。
- 「考慮不來了」是商周標題，說話的是中國 IC 設計業者，不是台灣廠。
- 不寫「學術研究以 COMPUTEX 為暫時性聚落案例」。
- 不寫 2027 新展館。
- 不寫黃仁勳卸任原因；黃仁勳職稱一律帶時間（「2026 年 6 月，時任輝達執行長」）或寫「輝達創辦人」。
- 上銀與「美國新創 Dexterity」合作：工商時報、鉅亨網原文有，若寫要點名公司並附 URL；不寫泛稱「美國新創」。
- 中央社 2024「COMDEX 於2005年率先熄燈」有誤，不引。
- 張笠與政大論文止於 2006 年，屬公會視角。

**誘人但不能說的話**：

- 把非政治題的脊椎或結尾押在兩岸、主權、矽盾上（命中 §自主權邊界，需人拍板）
- 用「這座島」代替「台灣」當門面句的主詞（MANIFESTO §自稱）

## 6. Clean Fact-Pack + Stage 2 操作規範

### 6.0 查證分寸（哲宇 2026-12-02 指示）

- 實質錯誤一定要修：數字、年份、歸屬（誰說的）、捏造或對不上原文的引語、基準（例：十兆美元的算法）、時序。
- 敘事濃縮、場景轉述，只要不扭曲事實就保留。例：「他一開場就說回到家真好」、背板上的小吃店名是全場記得的畫面。
- 引號內的字逐字對原文；引號外的轉述不必逐字。
- 開場保留畫面感：回到家真好、肉粽和豬腳的背板，是這篇最好的鉤子，不要為了逐字把它寫平。場合要說準（GTC Taipei 是輝達同週自辦活動）。
- Full Mode 計錯誤率時，純措辭濃縮標 💬 或 ⚠️，不計 ❌；報告分開列「實質錯誤」與「措辭濃縮」兩個數字。

### 6.1 Stage 1.4 收斂：spine 與論點

- **spine_type**：立體群像（Stage 0 判定；四條爭議只當厚度）。
- **組織主軸**：每個攤位都是一家台灣廠向世界報到（Stage 0 候選 A）。
- **論點（Stage 1 修正版，一句對台灣的主張）**：COMPUTEX 從第一屆就是「六月來台北買產品」的展，它的熱度一直跟著台灣廠手上那樣貨走：PC 零組件退燒那幾年，外商高層只派副總、待不到一週；等台灣廠組裝的 AI 伺服器和機器人零件成了世界搶的貨，執行長們又回到台北的攤位前。COMDEX 與 CeBIT 收攤了，它留下來，靠的是攤位後面那群做東西的台灣廠還在。
- **讀者可能的反駁**：「翻身靠的是 AI 熱潮和黃仁勳個人」。回應材料：回溫早於 AI（2016 Zen）；AI 伺服器本身就是台灣廠的貨；輝達早年只在合作廠商攤位設小角落（楊櫻姿轉述「Intel Inside」模式）。
- **修正要點**：「冷」只寫注意力與高階出席（2013 PC 退燒、2015 只派副總），不寫規模縮水；不寫「品牌把發表搬走」。

### 6.2 可用的硬證據（按論點用途）

- 制度：1991 年改純外銷展、按外銷實績分配攤位（政大論文表 4-2）；張笠口述「我們是商會，很自然的大家都想做生意」；業界說法「六月到 COMPUTEX 買產品」。
- 小廠是本體：Computer Chronicles 1987 旁白（ASR，標明）；1984 年 143 家、298 攤 → 2026 年 1,500 家、6,000 攤。
- 冷：Computerworld 2013「the decline of the desktop PC has hit the show」；風傳媒 2015 外商只派副總、停留不到去年一半。
- 攤位後面的人沒走：AmCham 2015 Eric Chang "This year is very good"、Sebastian Hsieh "The cloud is good for us … we provide the cables."
- 熱：2024 買主及專業人士 85,179、2026 國內外買主 111,312（口徑註明）；Alcorn「Computex has now become that destination at an incredibly fast rate」；楊櫻姿轉述展位缺口五、六百個、研華隔 12 年回歸。
- 新貨：上銀首度參展（四家報導＋公司自述）；卓文恒轉述機器人營收占比 7%→10%→12%（2026 Q1）；COMPUTEX 官方「從感測器、馬達、減速機到系統整合的完整產業鏈」。
- 收攤的兩個：COMDEX、CeBIT（§3.0）。
- 開場鉤子（哲宇指定）：2026-06-01 GTC Taipei，父母在台下、「回到家感覺真好」（字幕）、背板印著王記府城肉粽、富霸王豬腳（§3.0）。第二段把鏡頭轉到攤位後面的台灣廠。
- 收尾候選：2026-06-05 Kampman「Farewell, Computex, and I hope to be back in Taiwan soon.」＋ 2027 年 6 月 1–4 日南港 1、2 館與世貿一館已定（官方 2027 招商稿 cna 444817）；或回到背板與攤位。

### 6.3 視覺化候選（featured：tw-\* ≤ 8，全篇媒體 ≤ 20；建議 2–4 個）

- `tw-line` 參展廠商數 1984–2019（政大論文＋各年貿協稿），2024–2026 展前另標；回答「攤位後面的廠有沒有變多」（答：2009 起持平）。
- `tw-line` 或 `tw-bars` 買主數：2009–2019「國際買主」與 2023–2026「買主及專業人士」分兩色、2020–2022 斷開、`tw-note` 說明口徑改變。
- `tw-timeline` 四個轉折：1981 松山首屆／1986 搬世貿、與貿協「綁在一塊」／1991 改純外銷、按實績配攤位／2026 重返世貿一館、首設 AI 機器人區。
- `tw-versus`：COMDEX／CeBIT 辦在需求端 vs COMPUTEX 辦在供給端（每格要有已驗數字）。

### 6.4 媒體 manifest（全部已 cache；caption 只放純文字授權，可點連結放 §圖片來源——Commons 中文檔名 percent-encoded 會被 prettier 改壞）

- hero：computex-nangang-floor-2011.webp（Masaru Kamikura，CC BY 2.0）
- 早年：computex-twtc-atrium-2004（CheNing101，CC BY 2.5）、computex-twtc-buyers-2007（Rico Shen，CC BY-SA 3.0，拖行李的買主）、computex-eee-pc-booth-2008（Rico Shen，CC BY-SA 4.0）、computex-twtc-hall1-floor-2010（Masaru Kamikura，CC BY 2.0）
- 人物與脈絡：stan-shih-taipei-it-month-2014（Tony Tseng，CC BY 2.0）、computex-jensen-huang-2016（NVIDIA Taiwan，CC BY 2.0）、cebit-hannover-2005（Florian K，CC BY-SA 3.0）、computex-nangang-exterior-2016、computex-nangang-floor-2015（NVIDIA Taiwan，CC BY 2.0）
- AI 與機器人：computex-ai-rack-gb300-2025（總統府，CC BY 2.0）、computex-robot-dog-2025（總統府，CC BY 2.0）、computex-vera-rubin-rack-2026（Taiwan Presidential Office，CC BY 4.0）、computex-asus-booth-2026（同上，CC BY 4.0）
- 影片（官方）：NVIDIA wSp6AiNIrsY（GTC Taipei 2026）、COMPUTEX TAIPEI 頻道 iL2EJLJu5iw（Robots Take Over）、25n2MtIdsE4（InnoVEX 2026 HIGHLIGHTS）、Qualcomm 814lxJUPkAw、Intel 1h_zY377urU；備用 NVIDIA pKXDVsWZmUU（COMPUTEX 2024）。完整授權逐字見 §8.5。
- 總統府圖的 caption 只描述畫面（機櫃、機器狗、展區），不寫政治人物。
- tsmc-fab-hsinchu-2009（PD）可用於能源／供應鏈段。

### 6.5 幻覺候選 Ctrl-F 清單（寫完 self-check）

每一個「」、每一個數字、每一個「首度／第一次／最大」都要能在 §3.0、§3.A–E、§4 找到出處；找不到就刪或轉述。特別注意：黃仁勳職稱帶時間；GTC Taipei 不是 COMPUTEX keynote；2026 是四場 CEO 主題演講；Amon 6/1 下午；買主口徑；童子賢只能轉述；Culpan 只能用副標；張笠話語以論文為準。

## 7. 參考文獻 + Verification Table

全部 distinct 來源列於 §3.0（已驗原子底座，約 50 個頁面）與 §8 各 lane 原始紀錄。新增一手／英文／學術代表：

- [一手] [外貿協會官網大事記](https://www.taitra.org.tw/taitraapi.aspx?type=1&sys=timeline)、[外貿協會關於我們](https://www.taitra.org.tw/cp.aspx?n=37)、[COMPUTEX 官方新聞 2026-05-31](https://www.computextaipei.com.tw/zh-tw/news/B02F1CE581650BDA/list-info.html)、[NVIDIA 新聞稿 2026-11-12](https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition)、[NVIDIA blog GTC Taipei 2026](https://blogs.nvidia.com/blog/nvidia-gtc-taipei-computex-2026-news/)、[2027 招商稿](https://www.cna.com.tw/postwrite/chi/444817)、[中央社訊息 兩會新聞稿](https://www.cna.com.tw/postwrite/chi/412067)
- [學術] [政大論文 901808.pdf](https://ah.lib.nccu.edu.tw/bitstream/140.119/34346/8/901808.pdf)、[Maskell, Bathelt & Malmberg 2006](https://ideas.repec.org/a/taf/eurpls/v14y2005i8p997-1013.html)、[Li 2014 JEG](https://ideas.repec.org/a/oup/jecgeo/v14y2014i5p995-1021..html)
- [英] [AmCham Taiwan Business TOPICS 2015](https://topics.amcham.com.tw/2015/08/computex-2015-a-window-into-the-tech-landscape/)、[Computerworld 2013](https://www.computerworld.com/article/1404253/computex-2013-attendance-flat-over-2012.html)、[Tom's Hardware Day 4](https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-4-the-b2b-shift-and-we-say-farewell-to-taipei)、[archive.org CC434](https://archive.org/details/CC434_asian_clones)、[The Next Web 2018](https://thenextweb.com/tech/2018/06/26/dear-computex-please-ban-booth-babes/)
- [中] [中央社 2024-04-21 彭双浪專訪](https://www.cna.com.tw/news/afe/202404210028.aspx)、[中央社 202406080025](https://www.cna.com.tw/news/afe/202406080025.aspx)、[風傳媒 52235](https://www.storm.mg/article/52235)、[風傳媒 459461](https://www.storm.mg/article/459461)、[iThome 96558](https://www.ithome.com.tw/news/96558)、[udn 9420451](https://udn.com/news/story/7240/9420451)、[工商時報 20260602701142](https://www.ctee.com.tw/news/20260602701142-430503)、[工商時報 20260605701696](https://www.ctee.com.tw/news/20260605701696-430503)

| claim                               | sources                          | Ctrl-F               | 信度                 | verdict                  |
| ----------------------------------- | -------------------------------- | -------------------- | -------------------- | ------------------------ |
| 1985 外貿協會加入合辦               | 貿協官網大事記＋兩會新聞稿＋維基 | ✓                    | 高                   | 可寫定論                 |
| 外貿協會自述                        | 貿協官網 cp.aspx?n=37            | ✓                    | 高                   | 照原句                   |
| 1991 改純外銷展、按外銷實績分配攤位 | 政大論文表 4-2（轉引 TCA 會訊）  | ✓                    | 單一學術（轉引一手） | 可寫，標出處             |
| 上銀首度參展                        | 四家報導＋公司自述               | ✓                    | 高                   | 寫「首度」，不寫「從未」 |
| 黃仁勳 2026-11-12 卸任              | NVIDIA 官方新聞稿                | ✓（主 session curl） | 高                   | 職稱帶時間，原因不寫     |
| 2015 外商只派副總                   | 風傳媒轉商周                     | ✓                    | 高（單篇）           | 可寫                     |
| 2024 買主 85,179；2026 111,312      | 中央社訊息、工商時報             | ✓                    | 高                   | 口徑註明                 |
| 廠商數 2009–2026 持平               | 各年貿協稿                       | ✓                    | 高                   | 不寫「越來越多」         |
| 「六月到 COMPUTEX 買產品」          | 政大論文                         | ✓                    | 單一                 | 寫成業界說法             |
| 童子賢「憑自己的實力打拚出來」      | 中央社                           | ✓（無引號）          | 高                   | 只能轉述                 |
| 葉明水 2017 原句                    | 財訊轉載，URL 未取得             | ✗                    | 未驗證               | 不用                     |
| 南港一館總經費                      | —                                | ✗                    | 未驗證               | 不寫                     |
| 2027 新展館                         | 楊櫻姿轉述 vs 官方 2027 招商稿   | 衝突                 | 未驗證               | 不寫                     |

## 媒體授權矩陣

完整三表（inline 外連／圖片／transcript）見 §8.5 lane D 原始紀錄。摘要見 §6.4。Transcript：NVIDIA wSp6AiNIrsY 繁中字幕（2026-12-02 查核時取得，措辭見 §3.0）；Computer Chronicles CC434 ASR 字幕（archive.org）。

## 8. Agent 原始輸出（raw，不摘要，append 全部）

### 8.1 Stage 0 觀點 agent（見 §1，已全文併入）

### 8.2 lane A：遺留查證＋一手沿革

# COMPUTEX 重寫 Stage 1 lane A 原始研究紀錄（遺留查證＋一手沿革）

> 日期：2026-12-02。方法：curl 取頁面原文（UA 偽裝瀏覽器）→ python 去標籤 → grep。標「WebFetch 逐字」者為 WebFetch 中文 prompt 要求逐字輸出。
> WebSearch 的摘要一律只當線索，不當原文。搜尋次數：WebSearch 16 次、WebFetch 1 次、curl 取頁約 35 次。
> 取頁時的暫存快取已丟棄；本節引用的逐字片段已全部 inline 在下方，需要時以各 URL 重新取頁驗證。

---

#### Q1 外貿協會（TAITRA）哪一年開始參與承辦 COMPUTEX

##### 1a 外貿協會官網「關於我們」大事記（一手，curl）

- 頁面：https://www.taitra.org.tw/cp.aspx?n=37 （標題「關於貿協／關於我們」）。大事記是 JS 動態載入，資料來源 API：`https://www.taitra.org.tw/taitraapi.aspx?type=1&sys=timeline`（curl 直接取得 JSON，19,344 bytes，34 筆年度）。
- 讀法：curl（JSON 原文）。
- **1985 條逐字**：
  - 標題：「舉辦首屆台北國際電腦展(COMPUTEX)」
  - 內文：「台北國際電腦展前身為1981年辦理第1屆之「台北市電腦展」，1985年貿協加入合辦行列，現今已是全球第二大、亞洲第一大的ICT展，2019年該展40周年，吸引來自171國、超過4.2萬買主共襄盛舉。」
  - 注意：條目標題寫「首屆台北國際電腦展」，內文寫 1981 年才是第 1 屆、1985 貿協加入合辦。兩句在同一條內並存。寫作只能用內文的句子，不要用標題當「1985 是第一屆」。
- 同一份大事記其他可用原子（逐字，皆 curl 自 taitra.org.tw timeline JSON）：
  - 1970「外貿協會創立」：「貿協成立，董事長由經濟部長孫院孫運璿兼任、秘書長為武冠雄。同年即籌組塑膠、紡織、鞋類、食品、鋼鐵等產業業者赴海外拓銷。」（注意原文即寫「孫院孫運璿」，疑為「孫運璿」打字錯誤，引用時寫孫運璿）
  - 1974「首度舉辦國際性展覽「外銷成衣與運動用品展」」；「舉辦首屆台北國際電子展覽會(TAITRONICS)」
  - 1979「設立松山機場航廈外銷展示場」：「於松山機場航站大廈設立外銷產品展示中心、外銷市場及短期展覽場。」
  - 1980「設立台北世界貿易中心」：「設立台北世界貿易中心股份有限公司，作為外貿協會姊妹機構，使海外拓銷更有彈性。1986年台北世界貿易中心完工，舉辦各類台灣外銷產品展覽交易會，一度是世界上使用率第一的展覽館。」
  - 1990「啟用台北世界貿易中心」：「台北世界貿易中心四合一建築群聯合開幕，包括國際貿易大樓、世貿一館、君悅酒店以及台北國際會議中心……」（與 1986 完工並存，兩個年份）
  - 2004「由CETRA改為 TAITRA」
  - 2008「啟用台北南港國際展覽館1館」：「為全臺首座大型專業化展覽館，可容納2,467個標準攤位，雲端展場更是東南亞最大無梁柱展館，同時也是臺灣第一座取得綠建築標章的展覽館。」（沒有經費數字）
  - 2019「啟用台北南港國際展覽館2館」：「提供2,362個標準展攤，展覽總面積達30,000平方公尺，容納32,000名參觀人次，與南港1館結合可提供5,000個展攤。」
  - 2020「外貿協會成立50週年」
- 1985 之外，沒有其他一手頁面直接寫「外貿協會首度參與 COMPUTEX」的別種年份。

##### 1b 兩會共同署名的新聞稿尾段（一手，中央社訊息平台，curl）

- URL：https://cna.com.tw/postwrite/chi/412067 （標題「COMPUTEX 2026將擴大規模至南港、信義兩地展館聯合展出」，發稿時間 2025/09/11 17:49:55；稿內「主辦單位之一 TCA（台北市電腦公會）表示」，是 TCA 發稿視角）
- 逐字（「關於COMPUTEX TAIPEI及InnoVEX」段）：「COMPUTEX TAIPEI 是台北市電腦公會施振榮理事長任內開辦及命名，1985 年邀請外貿協會共同主辦。InnoVEX 是兩會 2016 年開辦的新創展會，」
- 同一句也見於：https://cna.com.tw/postwrite/chi/404258（COMPUTEX 2025 永續設計獎稿）、https://cna.com.tw/postwrite/chi/395144（COMPUTEX 與 InnoVEX 2025 預登稿）。三稿同句（curl 取回、grep「1985」「邀請外貿」命中）。
- 用法提醒：這句的主詞是「TCA 開辦及命名」「1985 年邀請外貿協會」，視角是電腦公會；寫作可說「主辦方自己的說法是 1985 年電腦公會邀請外貿協會共同主辦」。

##### 1c 其他找過沒找到（negative）

- COMPUTEX 官網 about 頁：`/zh-tw/about/about_computex.html`、`/en/about/about_computex.html`、`/zh-tw/about/about_us.html`、`/zh-tw/about/about-us.html`、`/zh-tw/about/index.html`、`/en/about/about-computex.html` curl 全部 404/403（回 2,315 bytes 的 404 頁）。官網首頁 index.html 取得（195,218 bytes），導覽只見「關於COMPUTEX」文字，未找到可 curl 的歷史頁。
- 外貿協會年報、政府出版品、COMPUTEX 40 週年（2021）特刊：未直接取到頁面。WebSearch 只命中新聞，未命中一手年報。寫「沒找到」。

---

#### Q2 外貿協會官方自我描述（逐字）

- 頁面 A：https://www.taitra.org.tw/cp.aspx?n=37 「關於我們」→「協會概述」（curl）
  - 逐字：「中華民國對外貿易發展協會(簡稱外貿協會或貿協)為臺灣最重要的貿易推廣機構，係由經濟部結合民間工商團體成立之公益性財團法人，以協助業者拓展對外貿易為設立宗旨，並營運「台灣貿易中心」、「台北世界貿易中心」及「遠東貿易服務中心」。擁有1,300多位海內外專業經貿人員，除臺北總部，設有桃園、新竹、臺中、臺南及高雄等5個國內辦事處外，並在全球40餘國設立超過60個海外據點，及與超過500個國際貿易推廣姐妹機構簽有合作協議(MoU)」
  - 候選句「由經濟部結合民間工商團體成立之公益性財團法人」確認逐字存在（前面還有「係」字：「係由經濟部結合民間工商團體成立之公益性財團法人」）。
- 頁面 B：COMPUTEX 官方新聞 2026-05-31 頁尾「關於外貿協會」（https://www.computextaipei.com.tw/zh-tw/news/B02F1CE581650BDA/list-info.html，curl）
  - 逐字：「中華民國對外貿易發展協會（簡稱外貿協會或貿協）為臺灣最重要的貿易推廣機構，係由經濟部結合民間工商團體成立之公益性財團法人，以協助業者拓展對外貿易為設立宗旨。目前，本會擁有1,300多位海內外專業經貿人員，除臺北總部外，設有桃園、新竹、臺中、臺南及高雄等5個國內辦事處、遍佈全球各地超過60個海外據點及超過300個簽有合作協議之國際貿易推廣姐妹機構」
  - 兩頁數字不同：「500個」（官網關於我們）vs「300個」（新聞稿頁尾）姐妹機構，寫作若引用只取一邊並標來源，或避開此數。
- 成立年份：官網大事記 1970「外貿協會創立」（見 Q1a）。「關於我們」概述頁本身未寫成立年份。

---

#### Q3 台北市電腦公會（TCA）在 COMPUTEX 的角色與歷史

##### 3a COMPUTEX 官方新聞稿頁（curl）

- URL：https://www.computextaipei.com.tw/zh-tw/news/B02F1CE581650BDA/list-info.html（2026-05-31）
- 逐字：「COMPUTEX創辦於1981年，逾40年來一路與全球ICT產業一同成長、茁壯，見證產業發展與轉變的歷史性時刻，每年吸引超過4萬名的國際買主來臺參觀及採購，亦是國際指標廠商選擇公布劃時代產品的首選平台。」
- 逐字：「臺灣具備完整全球資通訊產業鏈，立足臺灣的COMPUTEX，為中華民國對外貿易發展協會與台北市電腦商業同業公會共同主辦，COMPUTEX為全球指標AI和新創展覽」
- 結論：2026 年仍是外貿協會與電腦公會「共同主辦」（主辦方自己的話）。

##### 3b TCA 官網（一手，curl；需 Chrome UA + cookie jar 才取得，一般 UA 回空頁）

- 本會簡介 https://www.tca.org.tw/about_tca_txt.php
  - 逐字：「台北市電腦公會（Taipei Computer Association, 簡稱TCA），於1974年由15家會員立會，現有3100餘家企業會員，遍布全台18縣市，業務範圍涵蓋軟體、硬體系統、半導體及電子零組件的設計製造、國內外銷售、智慧系統整合、網路通訊服務及電子商務等，會員資本額合計達台幣1兆8800億元，在台雇用員工逾74萬人，產值佔台灣ICT產業85%以上。」
  - 逐字：「公會成立於資訊科技的萌芽期，與廣大會員共同歷經大中型主機到微電腦PC時代、個人電腦區域網路到網際網路時代、智慧手持裝置到行動商務時代、物聯網人工智慧到深度學習及生成式AI時代的多項挑戰。」
  - 逐字：「在歷任理事長及理事會的帶領下，公會在台舉辦多個有影響力的科技展覽、新創競賽」
  - 簡介本頁沒有出現 COMPUTEX、1981、外貿協會字樣（grep：COMPUTEX、電腦展、1981、1985、貿協、外貿，皆無命中；只命中 1974）。
- 大事紀 https://www.tca.org.tw/tca_timeline.php，資料在 https://www.tca.org.tw/js/time_list.js（curl，17,831 bytes，Vue 內嵌）
  - 1974：「十五家會員立會，十一月陶鴻傑擔任第一屆理事長」
  - 1980~1983 林榮生任理事長：year 1980「林榮生擔任第三屆理事長」；**year 1982「在松山機場展覽廳舉辦首屆電腦展」**
  - 1983~1989 施振榮：1983「推動抵制仿冒資訊產品運動」「施振榮擔任第四屆理事長」；1984「台北市電腦展英文名稱定為COMPUTEX TAIPEI」；1987「開辦首屆台北電腦軟體展」「遷至現址八德路三段二號」
  - 2000 年代條目有「開辦COMPUTEX ONLINE」（time_list.js 第 109 行；該行所屬年份未細查）
  - grep「貿協／外貿／1985／1981／世貿／南港」在 time_list.js 無命中：TCA 自己的大事紀沒提 1985 外貿協會加入。
- **年份衝突（必須告知主 session）**：TCA 官網大事紀把「首屆電腦展」放在 **1982**；COMPUTEX 官網、外貿協會官網、維基皆寫 **1981**。兩個一手各說各話，未找到調停來源。寫作建議：寫「1981 年起（主辦方官方說法）」並在腳註註明電腦公會自己的大事紀記為 1982，或避開精確年份只寫「1980 年代初」。
- 理事長「施振榮」：TCA 大事紀 1983 起第四屆理事長，與新聞稿「施振榮理事長任內開辦及命名」、1984 定英文名，三處互相吻合（「開辦」那一句與 TCA 大事紀 1982 首屆、施振榮 1983 才上任並不吻合，見下：新聞稿說「施振榮理事長任內開辦」，TCA 大事紀顯示 1982 年首屆時理事長是林榮生，施振榮 1983 才接任，只有「命名（1984）」是施振榮任內。「任內開辦」這個說法與 TCA 自己的大事紀矛盾，建議不要寫「施振榮開辦」，只寫「施振榮任內定名 COMPUTEX TAIPEI」）。
- 補：搜尋摘要（WebSearch，非原文）指 TCA 1974 立會、第 18 屆理事長宏碁陳俊聖接彭双浪，來源 udn 9210100／wantrich 20251218900026；未 curl 驗證，不採用。

---

#### Q4 上銀（HIWIN）2026「首度」參展 COMPUTEX

四個獨立媒體（工商時報兩篇為同一記者沈美幸，視為同源；其餘獨立）。皆 curl 取頁，grep 命中：

1. 工商時報 沈美幸 2026-06-02 13:35 https://www.ctee.com.tw/news/20260602701142-430503
   - 標題：「上銀首度參加台北國際電腦展 具有AI功能的雙臂八軸機器人在台首次正式亮相」
   - 逐字：「上銀科技首度參加2日登場的2026年台北國際電腦展（COMPUTEX 2026），展出攜手大銀微系統、美國新創公司Dexterity，合作開發具有AI功能的雙臂八軸物流機器人，正式在台灣亮相，專為機器人新開發的行星式滾柱螺桿，並秀出與工研院合作智慧夾爪系統，以提升人形機器人末端執行能力。」
   - 逐字（公司說法）：「上銀表示，上銀首度跨界參加2026年台北國際電腦展（COMPUTEX 2026）在世貿一館展出 AI機器人、智慧製造等關鍵技術成果，展現從精密傳動、致動模組到系統整合的完整技術布局，回應實體 AI（Physical AI）快速落地應用的全球趨勢需求。」
   - 逐字（營收）：「年營收占比從前年7％提高至10％，今年第一季機器人營收占比提升至12％，全年機器人營收占比將優於第一季。」
2. 工商時報 沈美幸 2026-06-01 10:46 https://www.ctee.com.tw/news/20260601700704-430502：「上銀首度參加6月2日登場台北國際電腦展COMPUTEX 2026。」「以「AI要落地，要看HIWIN」為訴求」
3. 鉅亨網 2026-06-02 https://news.cnyes.com/news/id/6480868：「上銀科技 ( 2049-TW ) 今年首度跨界參展，更發表雙手搬運 60 公斤的八軸雙臂物流機器人，同時宣布與晶片巨頭高通 (Qualcomm) 強強聯手」；內文「臂長可達 2.5 米」
4. 經濟日報 宋健生 2026-06-05 https://money.udn.com/money/story/5612/9548895：「傳動與控制科技大廠上銀科技（2049）今年首度跨界參加「台北國際電腦展（COMPUTEX 2026）」，並高調宣布與晶片巨頭高通（Qualcomm）在大型面板級封裝（FOPLP）設備上強強聯手」（內文後半付費牆；標題「上銀首度參加台北國際電腦展又跟高通合作 在打什麼算盤？」）
5. 時報資訊 莊丙農 2026-06-03 https://www.chinatimes.com/realtimenews/20260603001106-260410：「上銀(2049)首度跨界參與COMPUTEX 2026，於世貿一館展出AI機器人、智慧製造等關鍵技術成果」
6. 取不到：wantrich.chinatimes.com/news/20260602900504-420101（403）。數位時代／Digitimes 20260331 頁取得但 grep「首度／首次」對上銀無命中。

- 結論：「首度」已有工商時報、鉅亨、經濟日報、時報資訊四家媒體 + 公司自稱（「上銀表示，上銀首度跨界參加…」）。措辭是「首度跨界參展」，語意偏「跨界」；
- **過去是否參加（2010–2025）：查無。** 做了：WebSearch「上銀 歷年 參加 COMPUTEX 2019/2023/2024/2025」、「HIWIN 上銀 COMPUTEX 2024/2025/2023 展位」，結果全是 2026 報導，無任何往年報導。沒找到 COMPUTEX 官方歷屆參展商名錄可 grep。寫「報導與公司都稱首度；往年參展紀錄沒找到」，不寫「從未參加」。
- 旁證：2026 年 Q1 機器人營收占比 12%，前年 7%、去年 10%（工商時報 1 逐字）。

---

#### Q5 南港展覽館一館興建總經費

- **一手：沒找到。** 官網大事記 2008 條沒有金額（見 Q1a）。審計部／立法院／外貿協會年報：WebSearch「審計部 OR 立法院 南港展覽館 興建 決算 總工程經費」只回南港高工、捷運、台中會展，無一手。
- 二手 A：《大發糧財》2008 年 6 月號（作者林妙玲，2008-06-01）〈斥資130億興建 世貿南港館 會展經濟新火車頭〉https://www.gvm.com.tw/article/12519 。curl 回 202 空頁；WebFetch 中文 prompt 逐字取回：
  - 「由外貿協會接管營運十年、共斥資130億元興建的南港展館，除了大以外，也有許多新設計與新概念。」（WebFetch 逐字）
  - 另一句：「今年是政府陸續投入200多億、推動會展產業的第四年」
- 二手 B：聯合報 1995-10-11〈經部將在南港建大型展覽館 配合亞太營運中心 編列一六五億預算 預期容納四千個攤位〉（載於 udn https://udn.com/news/story/120910/9567111，curl，內嵌舊報剪影）：「經濟部將於八十六年度編列約一百六十五億台幣的預算，在南港興建世貿中心展覽館」（這是 1995 年的預算規劃，不是實際決算）
- 兩個數字（130 億／165 億）來源性質不同，皆非決算。寫作若要寫數字：只能寫「2008 年雜誌報導稱斥資 130 億元」，並註明非官方決算；或不寫。英文維基的 1.1 億美元仍無法驗證。

---

#### Q6 2026 年 11 月黃仁勳／輝達重大新聞

**確有其事，且是重大事件。** 以下只列事實與來源。

1. NVIDIA 官方新聞稿（curl，nvidianews.nvidia.com）：https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition ，日期「November 12, 2026」
   - 逐字：「NVIDIA Announces CEO Transition」「Jensen Huang Resigns」「Colette Kress, Executive Vice President and Chief Financial Officer, Appointed Interim CEO」「Harvey C. Jones Appointed First-Ever Chair of the Board」
   - 逐字：「NVIDIA (NASDAQ: NVDA) Board of Directors announced today that Jensen Huang has resigned as President, Chief Executive Officer, and a member of the Board, effective immediately.」
   - 逐字：「The Board is initiating a search for a permanent Chief Executive Officer and will consider internal and external candidates.」
   - 新聞稿本文未寫辭職原因（只讀到前段，有搜尋永久 CEO）。
2. 中央社 2026/11/13 19:54（舊金山 12 日綜合外電）https://cna.com.tw/news/aopl/202611130293.aspx（curl）
   - 逐字：「人工智慧（AI）晶片大廠輝達（Nvidia）共同創辦人黃仁勳陷入多起婚外情風波正式請辭執行長後，部分輝達員工呼籲董事會「把老大請回來」。」
   - 逐字：「這則貼文吸引了超過1600則留言」（內部意見箱；轉述連線 Wired 檢視的內部通訊）
3. 科技新報 2026-11-19 9:15 https://finance.technews.tw/2026/11/19/battle-for-power-of-attorney/ （標題〈股權委託書爭奪戰，可能是黃仁勳重返輝達唯一途徑〉，curl）
   - 逐字：「輝達董事會主席哈維·瓊斯（Harvey Jones）表示，董事會「一致同意」接受前執行長黃仁勳辭呈，並明確強調董事會無意恢復黃仁勳的執行長職務。」（在 2027 會計年度第三季財報電話會議）
   - 逐字：「自黃仁勳辭職以來，已有近20萬人參與線上連署……黃仁勳本人也已發表公開聲明，表明若董事會提出要求，他願意重返執行長職位。」
   - 逐字：「黃仁勳即將出席美國國會作證，且美國政府正針對處於風暴中心的 MegaSpeed 公司展開調查，該公司被懷疑可能涉嫌將輝達晶片非法轉運至中國。」
4. 「辭職後復職」側欄語的真相：搜尋到的資料顯示「表態願意回任」，**沒有找到復職**。WebSearch（非原文）稱截至查到的最新報導（11 月下旬），董事會無意讓他復職；12 月 1–2 日是否有新變動：沒找到（NVIDIA 官方 blog 2026-12-01 仍有新文章，但我沒查人事）。
5. 未驗證（只在搜尋摘要）：川普點名提姆·庫克接任（單一來源片段）；世界日報稱董事會內部有人力挺回任。未 curl，不採用。

- 寫作警示：事件核心是私人醜聞。依 CLAUDE.md / EDITORIAL v6.13（De-center Private Scandal）不宜當 COMPUTEX 文脊柱；若寫，一句交代「2026 年 11 月 12 日辭任總裁、執行長與董事，財務長 Kress 代理」即可，並注意文中「2026 年 6 月黃仁勳回家」的敘事在 11 月之後讀來意義改變——文章發布時點的 CEO 身分需用「前執行長」或避開現任頭銜。

---

#### Q7 1985 年後分工；規模里程碑官方數字

##### 7a 分工

- 一手只找到：1985 年電腦公會「邀請外貿協會共同主辦」（Q1b）；現在「共同主辦」（Q3a）。**沒找到**一手文件寫「外貿協會負責什麼、電腦公會負責什麼」。
- 旁證（非分工）：外貿協會 1979 設松山機場外銷展示場、1980 設台北世貿中心、1986 世貿完工（Q1a）——外貿協會本身是展館營運者。
- 新聞稿口吻：2026-05-31 官方新聞稿主角「外貿協會董事長黃志芳」發言；2025-09-11 招展稿主角「TCA」發言（兩會分別對外）。這是新聞稿觀察，不是分工規範。

##### 7b 官方數字（皆 curl 取原頁）

- 2019：外貿協會大事記：「2019年該展40周年，吸引來自171國、超過4.2萬買主共襄盛舉。」（taitra.org.tw 大事記 1985 條）
- 2025：Focus Taiwan 2025-05-23 https://focustaiwan.tw/sci-tech/202505230024 逐字：「The four-day Computex that wrapped up in Taipei on Friday welcomed 86,521 buyers from 152 countries this year, according to the Taiwan External Trade Development Council (TAITRA), one of the organizers of the trade show.」
- 2026：COMPUTEX 圓滿落幕新聞稿（中央社財經訊息平台，兩會稿）https://cna.com.tw/business/chinese/435843 逐字：「展期間吸引來自全球152個國家/地區共計111,312位國內外買主來臺交流，主要包括日本、美國、韓國、中國、香港、新加坡、越南、印度、泰國及馬來西亞」；聯合報 2026-06-05 17:32 https://udn.com/news/story/7240/9548529 同數字（圖說「台北電腦公會提供」）。
- **口徑警示**：2026-05-31 新聞稿寫「每年吸引超過4萬名的國際買主」（官方簡介句，多年未改，可能是舊口徑）、展前預估 4 萬國際買主；閉幕新聞稿 111,312 是「國內外買主」；2019 的 4.2 萬是「買主」。2025 的 86,521、2026 的 111,312 含國內買主。不可把 4 萬與 11 萬直接比成「成長」。
- 閉幕後「四場主題演講共吸引 6,000 位觀眾」「較去年增 28.67%」「預告明年沿用三館」：來自 WebSearch 摘要整理的多家報導，**未 curl 驗證**，不採用。
- 1982 第二屆 40 家廠商等早期規模：僅維基，本輪沒找到一手。

---

#### Q8 黃仁勳 GTC Taipei 2026 英文原句／逐字稿

- NVIDIA 官方 blog（curl）：https://blogs.nvidia.com/blog/nvidia-gtc-taipei-computex-2026-news/ （「NVIDIA GTC Taipei at COMPUTEX: Live Updates on What's Next in AI」，260,991 bytes）。keynote 頁 https://www.nvidia.com/en-tw/gtc/keynote/ （curl 184,687 bytes，頁面為影片頁，無逐字稿）。
- grep「good to be」「great to be」「back home」「transcript」：官方 blog 與 keynote 頁**皆無命中**。「home」只命中「sit at home and run continuously」。
- **沒找到官方英文逐字稿，也沒找到官方頁逐字引用「good to be home」那句。**
- 官方 blog 有的黃仁勳英文直引（blog 以「Huang said」記錄，是 NVIDIA 官方整理的引句，不是完整逐字稿）：
  - 「AI is now a profit generator. AI is now a GDP generator,」（開場段，keynote 日 2026-06-01）
  - 「Useful AI has arrived,」
  - 「Ultimately, our customers don't want to buy computers, they want to build AI factories,」
  - 「The more you buy, the more you make,」
  - 「The supply chain we created for Vera Rubin is twice as large as Grace Blackwell,」
  - 「NVIDIA's ecosystem spans all the way upstream to our supply chain here in Taiwan, where it all begins, and downstream all the way to data centers and eventually to end users,」；並稱台灣「the richest ecosystem, the world's best supply chain ecosystem.」
  - 「We created CPUs for humans in the past … There will be billions of agents, and these agents are going to be using the CPUs with very little patience,」
  - 「everything we've learned over 33 years distilled into one chip」（RTX Spark）
  - 「This is the first across‑the‑lineup PC reinvention in forty years,」
  - 「there's actually an AI supercomputer in your house … these in time become a lot more like R2‑D2 to you, more like C‑3PO to you, than it feels like a PC to you.」
  - 另有官方 blog 條目：6 月 1 日「Taiwanese Fried Chicken」「TFC」晚餐（blog 逐字：「What NVIDIA founder and CEO Jensen Huang referred to as “TFC” — Taiwanese Fried Chicken」）
- 對 §3.0 的意義：「where it all begins」（官方 blog 直引）可對應字幕「這是一切的起點」的英文來源方向；但「回到家感覺真好」的英文原句仍無官方文字紀錄，維持「只用字幕中文、寫明是字幕」。
- 補查：thenextweb https://thenextweb.com/news/jensen-huang-computex-2026-keynote 取頁 188,971 bytes，grep home／welcome／good to be 無命中；ftvnews 英文頁 403。

---

#### Query 日誌（WebSearch 全部，一句話發現）

1. 台北市電腦商業同業公會 簡介 沿革 1981 → 只命中 iThome／chinatimes（1974 立會），無 TCA 官網頁；之後自己 curl 取得 TCA 官網。
2. tca.org.tw 本會簡介 → 同上。
3. 上銀 HIWIN COMPUTEX 2026 → 工商時報、鉅亨、經濟日報等 2026 報導。
4. 上銀 首度 參加 COMPUTEX → 同上。
5. 上銀歷年參加 → 全是 2026，無往年。
6. 南港展覽館 興建經費 → 《大發糧財》130 億（gvm）。
7. 南港展覽館2館 總經費 → 同上，2 館單獨金額沒找到。
8. 黃仁勳 2026年11月 辭職 復職 → 發現 11/12 辭職事件（technews、CNA、newtalk）。
9. Jensen Huang resign reinstated → NVIDIA 官方新聞稿；無復職報導。
10. 輝達 12月 董事會 委託書 → 11/17 財報會議 Harvey Jones 說法；12 月新聞沒找到。
11. NVIDIA GTC Taipei transcript back home → 找到 NVIDIA blog live updates；無逐字稿。
12. COMPUTEX 1985 外貿協會 電腦公會 分工 → CNA 訊息平台「1985年邀請外貿協會共同主辦」。
13. COMPUTEX 2025 official results → Focus Taiwan 86,521 買主／152 國。
14. COMPUTEX 2026 閉幕 買主 → 111,312 位、152 國（已 curl 驗）。
15. 審計部 OR 立法院 南港展覽館 決算 → 無一手。
16. HIWIN COMPUTEX 2023–2025 → 無往年報導。
17. WebFetch：gvm 12519，中文 prompt 要求逐字（取得 130 億句）。

#### 總覽（寫作可直接採用／不可採用）

- 可採（一手逐字）：外貿協會官網「1985年貿協加入合辦行列」；「係由經濟部結合民間工商團體成立之公益性財團法人」；官網 1970 創立；2008／2019 南港一、二館啟用；2026 兩會共同主辦；111,312 買主／152 國／2026-06-05。
- 要標衝突：首屆年份 1981（COMPUTEX／外貿協會／維基）vs 1982（TCA 自家大事紀）；「施振榮任內開辦」vs TCA 大事紀顯示首屆時理事長為林榮生。
- 查不到：外貿協會與電腦公會的正式分工文件；南港一館官方決算；上銀往年參展；黃仁勳「good to be home」官方英文原句；12 月初最新人事狀態。

### 8.3 lane B：找人

#### COMPUTEX Stage 1 lane B：找人（原始紀錄）

> 取頁時的暫存快取已丟棄；本節引用的逐字片段已全部 inline 在下方，需要時以各 URL 重新取頁驗證。

#### A. Query 日誌（WebSearch 共 3 次有效 + 3 次失敗；其餘為 curl 取已知 URL）

標籤：[中][英][一手][人]

1. `電腦公會 前理事長 回憶 電腦展 早年 世貿 外國買主 採訪` → 沒有前理事長回憶早年世貿接待外國買主的專訪；找到 2024 年中央社對時任理事長彭双浪的專訪（本檔 §人物 1）。 [中][人] — https://technews.tw/?p=1217448 ・ https://udn.com/news/story/7240/9204324（彭双浪專文，未取）
2. `COMPUTEX 參展 老廠商 三十年 攤位 老闆 說 第一次參展 接單` → 又沒找到顧攤三十年的人；只回楊櫻姿與貿協預登買主新聞。 [中] — https://udn.com/news/story/7240/9420451 ・ https://udn.com/news/story/7240/9538615
3. `上銀 卓永財 OR 蔡惠卿 COMPUTEX 首度參展 機器人 受訪` → 上銀現任董事長是卓文恒（不是卓永財）；2026-06-02 的報導都是記者敘述，沒有直引。另有「與美國新創 Dexterity 合作開發雙臂八軸物流機器人」（注意 §5 護欄寫「上銀和美國新創合作」不准寫，但本輪找到原頁 ctee 與 cnyes 明寫 Dexterity，護欄可鬆綁為「Dexterity」＋逐字來源）。 [中] — https://www.ctee.com.tw/news/20260602701142-430503 ・ https://news.cnyes.com/news/id/6480868
   4–6. （貿協採購洽談會買主引語／電腦公會總幹事專訪／InnoVEX 創辦人專訪）→ **全部失敗，額度耗盡，未執行**。見 §D。

curl 取頁（非搜尋）：

- 楊櫻姿 udn 9420451（中央社轉）、陳俊聖 udn 9540163、好食好事 udn 7241/9537849（首度參展新聞稿，無創辦人直引）
- 上銀 ctee 20260602701142、鉅亨 6480868（wantrich 頁取不到內文）
- Tom's Hardware Day 0 / Day 1 / Day 4（取得）
- Culpium「The Ultimate Guide to Computex」→ 付費牆，只取得標題與副標（見 §人物 7）
- igor'sLAB 2026 文 → 取得德文原文 14k 字，未逐句審，且德文不收（本任務英文／中文各自逐字，德文不在規則內，不用）
- Computer Chronicles「Asian Clones」archive.org metadata + SRT 自動字幕（見 §人物 6）
- AmCham Taiwan Business TOPICS 2015（見 §人物 4、5）
- 風傳媒 52235（商周轉載，2015-06-09）
- 中央社 202404210028（彭双浪專訪原文）、202406080025（COMPUTEX 43 年）
- 數位時代 59423（旭青）、39443（InnoVEX 2016，只有標題列表，無內文）

---

#### B. 人物卡

##### 人物 1：彭双浪（辦展的人，台北市電腦公會理事長，2019-12 接任；2024-04 時任）

- **身分（以原文為準）**：「台北市電腦公會理事長暨友達董事長彭双浪」（中央社 2024-04-21，記者曾仁凱，獨家專訪）。注意時點：2024 年 4 月他是現任理事長。2026 年理事長是陳俊聖（宏碁董事長，udn 9540163），不可把彭双浪寫成 2026 理事長。
- **場合**：2024-04-21 中央社專訪，地點竹科友達會議室，主題 COMPUTEX 2024 與公會 50 年。
- **URL**：[中][一手] https://www.cna.com.tw/news/afe/202404210028.aspx ；轉載 https://technews.tw/?p=1217448
- **逐字引語（皆在 CNA 原頁 grep 命中）**：
  1. 「你唸得出名字的全球AI大咖，幾乎都會來」 ✓（注意 CNA 原頁是「唸」，technews 轉載是「念」，用 CNA 的字）。性質：記者以引號引他的預告，開頭「不到2個月…彭双浪…他信心滿滿地預告」，視為直引。
  2. 「沒來Computex，就好像不是大咖？」彭双浪笑著說。 ✓（CNA 原頁大小寫為 Computex；technews 為 COMPUTEX。）
  3. 「當時TCA有大約7成收入來自會展事業，疫情一來，幾乎所以展覽都沒法舉辦，這麼大的組織，可能連薪水都發不出來。」 ✓（CNA 原頁；原文「所以」為「所有」之誤植，引用時照原頁或不引後半。technews 轉載為「約七成」，兩頁字不同，用 CNA。）驗證到「當時TCA有大約7成收入來自會展事業，疫情一來，幾乎所以展覽都沒法舉辦」。
  4. 「因為疫情，整個潛力被逼出來，反而為TCA帶來結構性改變。」 ✓
  5. 自稱「最輕鬆的理事長」（2020 疫情第一年）✓。
  6. 「很多人問，為什麼你做面板跑來當TCA理事長？」（technews 版命中；CNA 版未逐字確認，若用要再對。）
- **記者敘述（非直引）**：公會 1974-11-05 由 15 家企業發起；歷任理事長多為系統廠出身（施振榮、童子賢、王振堂）；疫情時 COMPUTEX 改線上；2024 預估 1,500 家、4,500 個展位、近五萬名國際買主。
- **讀法**：辦展的人也怕。疫情那年公會七成收入來自會展，COMPUTEX 一停整個組織連薪水都有問題；這是「辦展的人」最誠實的一句，比「史上最大」好用。第 2 句是「大咖都得來台北」的口氣，可放在 2024 回歸段，帶笑，不要寫成吹噓。
- **建議位置**：第 3 句放「疫情停擺 2020–2022」；第 1、2 句放 2024 AI 熱潮段。

##### 人物 2：楊櫻姿（辦展的人，台北市電腦公會副總幹事）

- **身分**：「COMPUTEX主辦單位之一的台北市電腦公會副總幹事楊櫻姿接受中央社採訪」（udn 9420451，中央社稿，2026 年展前，記者姓名未取）。
- **URL**：[中][一手] https://udn.com/news/story/7240/9420451
- **全文只有「」引號的詞，沒有整句直引**。可逐字命中的片段：
  - 「Intel Inside」（記者轉述楊櫻姿對輝達早年參展模式的比喻：以往輝達在 COMPUTEX 的模式「類似『Intel Inside』」，主要是在合作廠商的攤位設一個小角落）✓ — 此為記者敘述，非直引整句。
  - 「秒殺」、「外溢效應」（記者轉述）✓。
- **記者敘述（非直引）**：輝達早年在合作廠商攤位設小角落、從未包下整棟場館，連 PC 興盛時期的英特爾、微軟也極少包場；現在展位缺口 500 至 600 個、候補名單相當長、預計 2027 年新展館啟用後才緩解；研華相隔 12 年於去年重返；三星顯示首度獨立參展；廠商要求展區名稱冠上 AI。原句：「目前展位缺口高達500至600個，候補名單相當長」（此句是記者陳述，不是楊櫻姿口語直引，不可放進引號當她說的話；可寫「楊櫻姿對中央社透露，展位缺口五、六百個」）。
- **建議位置**：結尾候補名單畫面。必須寫「對中央社說」，不得用「」包整句。

##### 人物 3：陳俊聖（辦展的人，台北市電腦公會理事長、宏碁董事長，2026）

- **身分**：「宏碁董事長暨台北市電腦公會理事長陳俊聖」（udn 9540163 圖說與內文）。
- **URL**：[中][一手] https://udn.com/news/story/7240/9540163
- **全文為轉述，沒有「」直引**。記者敘述：「COMPUTEX 2026以『AI Together』為主題，反映AI正從單點技術突破邁向系統整合與生態系協作」；「台灣將從晶片、系統到應用場景，持續扮演全球AI發展的重要角色」（陳俊聖指出…）。
- **判斷**：可作「公會理事長說…」的轉述，不可放引號。調性是新聞稿語，用處低。

##### 人物 4：Acrosser 的 Eric Chang 與 Avexir 的 Nala Tsai（攤位後面的台灣廠，2015 年低谷）

- **身分（以原文為準）**：「Eric Chang, marketing specialist with Taiwanese vehicle electronics maker Acrosser Technology Co.」；「Nala Tsai, product and marketing specialist for Avexir, a Taiwan company specializing in gaming components and accessories」。
- **場合**：COMPUTEX 2015 展場訪談，Taiwan Business TOPICS（台灣美國商會 AmCham Taiwan 出版）2015-08-12，作者 Timothy Ferry。
- **URL**：[英][一手] https://topics.amcham.com.tw/2015/08/computex-2015-a-window-into-the-tech-landscape/
- **逐字引語（英文頁 grep ✓）**：
  1. “This year is very good,” said Eric Chang … “A lot of people have stopped by our booth and expressed strong interest in our products. Around the show there are a lot of new technologies that are going to change people’s lives.” ✓ （驗證片段：「This year is very good」「Eric Chang」命中；第二句整句在本文 sed 輸出中完整可見。）
  2. Nala Tsai「concurred that business “is better than last year.”」 ✓（直引只有 is better than last year 這個片段）。
- **記者敘述**：2015 年 1,702 家展商，其中約 1,000 家台灣中小企業；13 萬多名參觀者、國際買主 39,130 人、162 國；「Many of them are unsung heroes manufacturing the array of mundane but vital products that keep the tech revolution going, including cables…, power supplies for PCs, and sensors」（此句為記者敘述，非直引，但可以轉述為「AmCham 的刊物稱台灣廠是 unsung heroes」）。
- **讀法**：同一年中央社說 COMPUTEX「頓時失去了昔日光彩」，攤位上的台灣廠卻說「今年很好」。這個落差正好支撐論點：展覽的冷熱看台灣廠手上的貨。AmCham 也寫到：台灣廠「generally guardedly optimistic」，中國廠「decidedly downbeat」（記者歸納，非直引）。
- **建議位置**：2015 低谷段，做反證與厚度。

##### 人物 5：All Best Electronics 的 Sebastian Hsieh（攤位後面的台灣廠，連接器）

- **身分**：「company representative Sebastian Hsieh」，All Best Electronics（高速連接器製造商，賣給台灣與中國的代工廠，終端是 Amazon、Google 等品牌）。
- **場合**：同上，COMPUTEX 2015 展場。
- **URL**：[英][一手] https://topics.amcham.com.tw/2015/08/computex-2015-a-window-into-the-tech-landscape/
- **逐字引語 ✓**：“competition is really serious”；“The cloud is good for us,” said Hsieh. “People need higher speed, and we provide the cables.”
- **讀法**：2015 年的攤位後面已經有人靠雲端與伺服器吃飯，十年後這件事成為展場主角。這句是「冷熱跟著貨走」的最直接證據：貨從 PC 零件換成雲端線材。
- **建議位置**：論點段，或從 2015 銜接 2024 伺服器時代。可與人物 4 並列。

##### 人物 6：Computer Chronicles 1987「Asian Clones」（國際的眼睛，早年；旁白與無名受訪者）

- **場合**：美國公共電視 Computer Chronicles（主持人 Stewart Cheifet）；archive.org 項目 CC434_asian_clones，metadata：title「Asian Clones」、date「1987」、描述「…a visit to Taiwan's major computer trade show, Computex. Originally broadcast in 1987. Copyright 1987 Stewart Cheifet Productions.」
- **URL**：[英][一手] https://archive.org/details/CC434_asian_clones ；自動字幕 https://archive.org/download/CC434_asian_clones/CC434_asian_clones.asr.srt
- **逐字（取自自動字幕 ASR，非人工校對；SRT 時間約 00:04:12 起，「The OEM connection …」）**：
  - 「Computex was one of the first computer trade shows to be held in Taipei's World Trade Center and it featured dozens of small booths with intriguing products and names.」 ✓（旁白，說話者為節目外景記者／旁白，字幕未標名，不可歸給 Cheifet）
  - 「But many booths featured less famous manufacturers like King Tech, Hollycon, and OEM tech, making it clear from the start that buyers are free to choose any name they like.」 ✓
  - 「The small independent manufacturer is a hallmark of Taiwanese industry and is readily visible everywhere in Taipei, from the fruit vendors, to the food stalls, to the little booths at computer shows.」 ✓
  - 受訪者（身分未標，ASR 無名）：「So our strategy is if there's a reputable company and they're interested in our product and we support them, we call OEM, they carry our product. In that way, our profit is lower, but our product can serve more people.」 ✓ 字幕前一段提到 Microtek 品牌，**無法確認是誰說的，不准署名**。
  - 另一受訪買主（無名）：「In Taiwan, many of the companies are American financed and owned, and many of them are just small shops. … It's a perfect market here.」 ✓ 無名，不署名。
- **讀法**：1987 的美國公共電視就把「小攤位、無名品牌、買主挑名字貼牌」當成 COMPUTEX 的樣子。這一條最貼論點：攤位後面的小廠，從第一代就是展覽本體。
- **限制**：ASR 字幕有誤聽風險（如 Cyan City=Hsinchu）；若要放進正文，需看影片確認字句或標示「依 archive.org 自動字幕」。這是旁白，不是人物；寫作時可寫「美國公共電視 1987 年的節目旁白說…」，並以英文轉述或中文意譯，不用「」放中文。
- **舊疑點收斂**：Stage 0 說「1987 年播出日 5/12 與展期 6/8–14 矛盾」，本輪 archive.org 只給「1987」，沒給日期；仍不能確認。旁白說 Computex 是 World Trade Center「one of the first」，與 1986 年起固定世貿一致（旁白用 one of the first，沒說「首批」）。

##### 人物 7：Paul Alcorn、Jeffrey Kampman（國際的眼睛，Tom's Hardware，2026）

- **身分（以原文為準）**：「Paul Alcorn: Editor-in-Chief」；「Jeffrey Kampman: Senior Analyst, Graphics」；另有 Joe Shields「Staff Writer, Components」、Jake Roach「Senior Analyst, CPUs」。
- **場合**：Tom's Hardware Unfiltered: Computex 2026, Day 4 — the B2B shift, and we say farewell to Taipei（2026 年 6 月 5 日前後，頁面未取到日期欄，標題含 Day 4）。
- **URL**：[英][一手] https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-4-the-b2b-shift-and-we-say-farewell-to-taipei
- **逐字引語（英文頁 grep ✓，四句皆命中）**：
  1. Alcorn：「In the past, we typically saw strictly consumer products and the myriad of companies that feed into that ecosystem.」 ✓
  2. Alcorn：「Others have noted that there really isn’t an Asia-based trade show for data center tech, and it seems that Computex has now become that destination at an incredibly fast rate.」 ✓（注意 ’ 是彎引號）
  3. Kampman：「mused with Gigabyte staff about how the show and the industry have changed since I was last at Computex almost ten years ago」 ✓（「mused」是他的敘述）
  4. Kampman：「It’s getting harder and harder to find examples of earnest whimsy among booth after sprawling booth of Vera Rubin NVL72 racks and their supporting infrastructure.」 ✓（驗證前半 maintains much of the freewheeling enthusiast spirit 命中；這句整句在 sed 輸出可見）
  5. Kampman：「Farewell, Computex, and I hope to be back in Taiwan soon.」 ✓
  6. Kampman（Day 0，6/1，已驗過，本輪補全逐字）：「In a world where nobody is launching truly new graphics cards, my Computex week will almost certainly be defined by data center products, integrated graphics processors, and AI accelerators of various shapes and sizes.」 ✓
- **讀法**：兩位英文科技編輯以「十年前的 COMPUTEX」為尺，說今年展場是伺服器機櫃與資料中心，攤位上連 DIY 玩家的「異想天開」都找不到，G.Skill 的超頻攤位是剩下的一角。這支持「冷熱跟貨走」，也給消費端老玩家的失落一句。注意別把 B2B 寫成「新現象」：Alcorn 說「in the past」都是消費品，是單一記者觀察。
- **建議位置**：2024–2026 伺服器時代段與結尾（拆攤、道別）。

##### 人物 8：Tim Culpan（國際的眼睛，Culpium，專欄）

- **URL**：[英] https://www.culpium.com/p/the-ultimate-guide-to-computex-and （付費牆）
- **可驗標題與副標（頁面可見）**：標題「The Ultimate Guide to Computex and the Kingmakers of Tech」；副標「[Opinion] Tech execs aren't joining the parade for the glam. They're in Taipei to impress partners and curry favor with those who determine their fate.」；作者 Tim Culpan，日期 Jun 01, 2026，Paid。
- **內文未讀到**。「自 2000 年起每年到場」只在中文譯文轉述，未驗；**不得放正文**。副標是作者自己的文字，可用英文逐字引，但不是「說話」。
- **建議**：不當主角；如要用，只取副標，並標「Culpium 付費專欄，內文不可讀」。

##### 人物 9：旭青 DTK（攤位後面的老廠，只有公司史，沒有人物）

- **URL**：[中] https://www.bnext.com.tw/article/59423/arcade-game-to-pc
- **發現**：公司沿革敘述（1982 年成立、資本額 100 萬、員工 24 人；轉做 Apple II、IBM PC 相容主機板；1988 年員工超過 700 人，1990 年營業額破 50 億、主機板出貨超過百萬片，12 家分公司；後來沒落）。**全文為作者敘述，無「」直引的人物話語**（grep「」 只有 1 兩處與本題無關）。
- **用途**：只能當事實脈絡，不能當人物話語；沒有創辦人或業務的口述。

---

#### C. 其他可用的人（本輪取得的次要人物）

##### 童子賢（辦展的人 / 台灣廠）

- **身分（以原文為準）**：「和碩董事長童子賢以台北市電腦公會榮譽理事長身分」（中央社 2024-06-08 稿）。
- **URL**：[中][一手] https://www.cna.com.tw/news/afe/202406080025.aspx
- **全文為轉述，只有「很爭氣」一詞有引號**：「代表台灣『很爭氣』」✓（記者引他的詞，不是整句）。
- **記者敘述**：AI 三巨頭黃仁勳、蘇姿丰、季辛格以前沒那麼重視台灣。
- **判斷**：轉述，不可放「」整句。

##### 梁次震（廣達副董事長，2024）

- 同一篇中央社：「COMPUTEX今年盛況堪比美國消費性電子展（CES），只不過展場不夠多、不夠大」——**轉述，非直引**。

##### 蘇姿丰（2024 離台前）

- 同一篇：「台灣就是運算的中心」✓ 中文引號，記者轉述她在離台前最後一場公開活動的話；英文原句未取。**中文引語若用，要標「中央社轉述，原話英文」**；因此僅作線索，不建議放正文。

##### 一位已退休的電腦業總經理（資訊月世代的行業內人）

- **場合**：中央社 2024-04-21（同彭双浪專訪）。
- **逐字 ✓（CNA 原頁）**：「在網路購物出現前，大家年底全擠到展場買電腦，業界傳聞，當時光華商場的電腦通路業者，光是資訊月短短5天檔期賣出的電腦就可以賺一棟樓。」
- **身分**：匿名（「電腦業總經理」，已退休）。可當「業界一位退休總經理」，不可具名，不可當主角。內銷端資訊月的描寫夠用。
- **另一句**：「各縣市其實都有電腦公會，台北市電腦公會原本只是其中之一」✓（同一位）。

##### 2015 年中國 IC 設計業者高層（匿名）

- 風傳媒轉載商業周刊 2015-06-09〈台北電腦展廠商：考慮不來了〉（https://www.storm.mg/article/52235）。
- **逐字 ✓**：「我們在觀望，如果上海反應不錯，以後就沒有必要來台北參展了。」說話者：「一位來台北電腦展的中國IC設計業者高層」（匿名，中國廠）。**兩岸題，只在 2015 低谷段「CES 亞洲展開在上海、選邊效應」的脈絡有用；標題的「考慮不來了」是商周下的標題，不是任何人的直引**。AmCham 另有 Holitech 的中國代表：“I’m wondering whether we will join the expo next year. I think not.”（彎引號版命中；直引號版不命中）。注意兩者皆為中國廠，寫作時要標清楚。原先 Stage 0 把「廠商說考慮不來了」當台灣廠的話是**錯的**：說要走的是中國廠，台灣廠在 AmCham 版說今年不錯。
- 商周原文同頁還有：「一直以來，該展以促成商機為傲，但今年官方宣布的250億美元商機，已是連續三年停滯不前」（記者陳述）。

##### 上銀董事長卓文恒（跨界者）

- **身分**：「上銀科技董事長卓文恒」（時報／鉅亨 2026-06-02）。
- **URL**：[中] https://www.ctee.com.tw/news/20260602701142-430503 ・ https://news.cnyes.com/news/id/6480868
- **兩篇全為記者轉述，無整句直引**。可逐字命中的帶引號片語：「圓形晶圓」「封閉式場域」「AI 專用型機器人」（皆為記者標的詞，非說話者直引）。
- **記者敘述**：機器人營收占比前年 7%、去年 10%、今年 Q1 12%；全年會優於 Q1；AI 人形機器人要成熟商業化還需要一段時間，會先在工廠這類「封閉式場域」落地；未來 2 到 3 年「AI 專用型機器人」會普遍商用。
- **判斷**：給事實，不給話。可寫「卓文恒對媒體說，機器人占營收一成二」（轉述，標日期 2026-06-02）。
- **護欄更新**：stage 0 §5 禁寫「上銀和美國新創合作」。本輪發現 ctee 與 cnyes 都寫「美國新創公司 Dexterity」。若要寫需附 ctee/cnyes URL 並寫公司名 Dexterity，不寫成泛稱。

##### 好食好事（新創／加速器）

- **URL**：[中] https://udn.com/news/story/7241/9537849
- **全文為新聞稿敘述**（「好食好事加速器首度參展 InnoVEX 2026，於南港展覽館 2 館打造『HAOSHi Foodture Hub｜好食好事未來食農創新館』」；基金會 2017 年成立加速器計畫）。**沒有創辦人直引**。

---

#### D. Negative findings（找不到的位置，照實記錄）

1. **在攤位顧了二、三十年的老廠商**：本輪三次搜尋加 curl 都沒有。找到的最接近是 AmCham 2015 的兩位台灣廠業務（人物 4、5），只有一年的樣貌，沒有歷年對照。需換找法：貿協、公會週年專刊；聯合新聞網「COMPUTEX 直擊」系列；經濟日報歷年同一小廠。
2. **貿協承辦同仁**：沒有。貿協方面只有董事長黃志芳（已驗，在主報告）與葉明水（原頁讀不到，護欄已禁）。
3. **第一次來的國際買主**：沒有。AmCham 2015 只有統計（39,130 位國際買主、162 國；4,000 場採購洽談），無買主引語。
4. **InnoVEX 新創創辦人**：沒有。好食好事稿只有基金會敘述；數位時代 2016 InnoVEX 稿只取到標題列表。
5. **資訊月／光華世代**：只有匿名的退休總經理一句（行業內人，不是消費者）。
6. **Tim Culpan 內文**：付費牆，無。
7. **igor'sLAB Igor Wallossek**：頁取到了，但是德文，未逐句審；英文／中文規則下不引。若哲宇同意德文逐字可用，再回頭對。
8. **Paul Alcorn、Kampman 2016 或更早的 COMPUTEX 報導**：未查。
9. **楊櫻姿、陳俊聖、童子賢、梁次震**：只有轉述，沒有直引整句。
10. **Cheifet 本人的話**：ASR 無說話者標記，未能歸屬任何一句到 Cheifet 名下。
11. **WebSearch 額度耗盡**：原計畫約 25 次，只做了 3 次有效搜尋；§D 第 4、5 類找人工作需待額度恢復後補（建議：「貿協 採購洽談會 買主 受訪」「InnoVEX 創辦人 專訪 參展」「Global Sources Computex buyer said」「Computex 1990s exhibitor recalls」「資訊月 回憶 光華商場 專訪」）。

---

#### E. 使用建議（給主 session）

可用且最穩的「站在不同位置的人」組合（皆為整句逐字 ✓）：

1. 辦展的人：彭双浪（公會理事長，2024，中央社專訪）— 疫情那句與「大咖」那句。
2. 攤位後面的台灣廠：Sebastian Hsieh（All Best Electronics）與 Eric Chang（Acrosser）— 2015 AmCham，英文逐字；寫中文時用意譯並標原文英文，不放「」中文。
3. 國際的眼睛：Alcorn、Kampman（Tom's Hardware 2026）；以及 1987 年 Computer Chronicles 旁白（標 ASR）。
4. 新創、一般人：本輪不足，需補。

寫作紀律提醒：英文引語只在英文頁逐字，中文文章中放英文原句＋中文意譯，或只用意譯並標來源；不把英文回譯成中文塞進「」。

### 8.4 lane C：口徑、低谷、國際、反方

#### COMPUTEX Lane C 深研：口徑衝突、低谷與轉折、國際與學術、反方

標籤：[中]＝中文　[英]＝英文　[一手]＝主辦方／當事人原文　[學術]　[反方]
信度：高＝多源逐字或一手原頁逐字；單一＝只有一頁；未驗證＝只見搜尋摘要、沒取到原頁。

---

#### 0. 結論先行（給主 session）

1. **論點的核心可以站，但「冷」的定義要改。** 取到的原文證據顯示：2015 前後冷掉的是「注意力與高階出席」，不是規模。2015 年外貿協會自己的數字是 1,702 家、5,072 攤，是當時的高點；風傳媒 2015 原文自己寫「主辦單位仍能年年端出持續成長的參展廠商家數，靠的是中國業者」。所以不能寫「它冷過、參展少了」，只能寫「外商高階只派副總、停留不到去年一半」。
2. **「品牌把新品發表搬去別處」只有中央社 2024 年追述一句（Intel 當年新 CPU 不是在 COMPUTEX 舞台、AMD 新 GPU 選在 E3），2015 年當期原文講的是 CES Asia 上海提前一週開幕分流。** 兩者不同。2016 年 ifanr 的說法反過來：華碩、NVIDIA、戴爾、微軟願意在 COMPUTEX 期間開發表會，國際大牌不會去上海 CES Asia 前一天開發表。2016 年 AMD 首次公開 Zen（已驗）。
3. **回溫早於 AI 熱潮。** 財訊（科技新報轉載，2017-06-24）寫 2017 年「NVIDIA 創辦人暨執行長黃仁勳和 AMD 執行長蘇姿豐都親自來台參與，就是為了一次和所有重要合作夥伴直接溝通」。這支持論點（執行長是來找夥伴），也削弱「翻身全靠 AI 與黃仁勳個人」。
4. **參展廠商數 2009 到 2026 幾乎是平的（約 1,400 到 1,800 家）。** 2024 年展前報 1,500 家、比 2019 年的 1,685 家還少；成長的是買主與攤位面積（2026 展前 6,000 攤）。所以「攤位後面那群廠」的人數沒變多，變的是他們做的貨有人搶。這其實貼合論點，但文章不能寫「廠商越來越多」。
5. **買主數列有口徑斷層**：2015 到 2019 是「國際買主」（約 3.9 到 4.2 萬）；2023 起官方改稱「資通訊產業買主及專業人士」（含國內）。2019 的 42,495 與 2023 的 47,594 不能直接比成「成長 12%」以外的結論，更不能把 2024 的 85,179、2026 的 111,312 跟 2015 的 38,550 畫成同一條線而不加註。
6. **歷年規模數列湊得出**：1984 到 2006 逐年（政大論文，取自 TCA 會訊）＋ 2009、2012、2013、2015、2016、2018、2019、2024（展前）、2025（展前）、2026（展前）。可畫趨勢圖，建議廠商數與買主數分兩條線，並在 2023 處標口徑變更。完整表在 §A。

---

#### 題 1　六組口徑衝突

##### 1-1 InnoVEX 2026 國家數：22 還是 23

- 取到的原文：
  - 22：聯合報／中央社轉述貿協新聞稿（udn 9487754）：「將會有來自22國、近500家新創團隊參展，規模較去年成長11%，再創歷年新高。」（展前）
  - 23：經濟日報 money.udn 9525595 轉 TCA 新聞稿：「InnoVEX 2026…集結來自 23 國、近 500 家新創與科技企業，聚焦…」（展前、稍晚）
  - 23：工商時報 20260605701696（閉幕）：「InnoVEX2026規模亦再創新高，參展新創團隊突破500家，較去年成長超過11%，以台灣、日本與韓國為前三大參展地區，共吸引來自23國的新創企業參與。」
- 讀法：展前新聞稿 22 國，後續 TCA 稿與閉幕稿改成 23 國；「近 500」變「突破 500」。兩個都是主辦方口徑，隨時間更新。
- **定案**：寫「23 國、500 家上下（閉幕稿：突破 500 家）」，若要顯示「國家數」只用閉幕稿 23。信度：中高（閉幕稿＋TCA 稿兩頁逐字一致；22 是較早稿）。
- 順帶：2025 年 InnoVEX「24國450家」（工商時報 20250526700408 與 yam 20250526748023 逐字：「吸引來自24國450家新創企業參展，成長12.5%」）。**2026 的 23 國比 2025 的 24 國少一國**，「規模創 11 年新高」指的是家數，不是國家數。文章若寫「國家數創新高」會錯。

##### 1-2 InnoVEX 2016 首屆：170 還是 217

- 數位時代 39443（2016-05-04，展前）：「共170家新創團隊參與」，「邀請來自20個國家的新創團隊」；標題「邀170家新創團隊參展」。
- 科技新報 2016-06-04（貿協閉幕稿）：「全球 217 個新創團隊、25 個世界級金獎團隊…短短 3 天展期就吸引 10,975 人次參觀」；「本次 217 個來自全球 22 國的新創團隊也刷新今年 COMPUTEX 參與國家的多樣性」。
- **定案**：170（展前、20 國）是邀請數；217（閉幕、22 國）是實到。首屆寫 217 隊、22 國。信度：高（兩頁逐字、時間點不同）。
- 同頁另得 2016 全展：1,602 家廠商使用近 5,009 攤位、177 國 40,969 名資通訊產業專業人士、首度參展廠商比率 23%、188 家國外重量級買主與國內參展商辦 822 場洽談。

##### 1-3 2026 買主人數：「估 4 萬國際買主」vs「11 萬 1,312 位」

- 「4 萬」出處之一（貿協 2026-05-26 PREM·I/O HUB 記者會新聞稿，官網 computextaipei.com.tw news B02F1CE581650BDA）：「COMPUTEX創辦於1981年，逾40年來一路與全球ICT產業一同成長、茁壯，…每年吸引超過4萬名的國際買主來臺參觀及採購」。**這是官網的「每年」背景句，不是 2026 的預估。**
- 「4 萬」出處之二（工商時報 20260531700013）：「預登觀展人次近3萬人，預期國際買主可望達4萬人創新高。」這才是 2026 預估。
- 11 萬（工商時報 20260605701696，貿協提供）：「原預計可吸引國內外買主10萬人交流亦以逾11萬人超標完勝，較去年大幅增長28.67%」；「展期間吸引來自全球152個國家/地區共計11萬1,312位國內外買主在台交流」。
- 同一數字在貿協／TCA 的 2027 招商稿（中央社訊息平台 2026-09-21，cna.com.tw/postwrite/chi/444817）寫成「111,312名海內外專業人士到場參觀」——**同一個數字，「買主」與「專業人士」兩種稱呼。**
- 驗算：86,521（2025）× 1.2867 ≈ 111,328，與 111,312 吻合 28.67%（取整差）。
- **定案**：兩組數字不同口徑：4 萬＝預期的「國際買主」；11.1 萬＝閉幕的「國內外買主（TCA 後稱專業人士）」。**閉幕稿沒有拆出其中的國際人數，我沒找到。** 文章若要比，只能寫「預期國際買主 4 萬；最後統計國內外 11 萬 1,312 人，來自 152 國」，不可寫「國際買主 11 萬」。信度：高。
- 對照：預登數 6 萬人（首日預約，工商時報 20260602701447：「首日6萬人預約參觀，創下新高」）。

##### 1-4 2026 開展日：6/1 或 6/2

- 官方（computextaipei 與工商時報 20260531700013）：「2026 COMPUTEX台北國際電腦展將於6月2日至5日登場」；閉幕稿「COMPUTEX 2026於5日落幕」。2027 場為 6 月 1–4 日。
- 工商時報 20260602701447（時間戳 2026.06.02 13:43）內文寫「COMPUTEX 2026）今（1日）在台北南港展覽館及世貿一館雙區登場」，但同頁圖說寫「2026年台北國際電腦展(COMPUTEX)2日舉行開幕典禮，賴清德總統出席啟動儀式並致詞」。**同一頁自相矛盾，「今（1日）」是內文筆誤。**
- 6/1 是什麼：輝達 GTC Taipei 的第一天（money.udn 9525595：「NVIDIA GTC Taipei 也將於6月1日至4日…舉行」）；黃仁勳 6/1 上午演講（Stage 0 已驗）；高通 Amon 6/1 下午（已驗）。
- **定案**：COMPUTEX 展期 6/2–5，6/2 開幕典禮（賴清德出席）；6/1 是 GTC Taipei 與預備日。引用工商時報「今（1日）登場」要避開。信度：高。

##### 1-5 「第 19 屆 912 家、1,922 攤」是哪一年

- iThome 原文（https://www.ithome.com.tw/node/4674，發表日 1999-06-01，石依華）：「第19屆台北國際電腦展（Computex Taipei）今天6月1日起至6月5日，在台北世界貿易中心及台北國際會議中心展出。今年共有912家國內外廠商參展，共計使用1922個攤位，是歷來規模最大的一次。每天下午1點開始，民眾可購票入場觀展，門票定價200元。」
- **定案：1999 年（頁面標題「Computex Taipei 99」）。** 原文是「每天下午1點開始，民眾可購票入場」，**沒有 Stage 0 轉述的「上午僅開放國外買主」**，但同一句語意暗示上午不售票。Stage 0 的「上午只開放國外買主與持證業者」在這頁**沒有逐字**；政大論文另說 2002 年起才「開放國內上下游專業人士…展前申請入場（以往僅開放海外買主入場及國內民眾最後一天購票入場）」，兩者口徑不同，年份也不同。上午限制不得引為 1999 逐字，須另找原頁。
- 數字分歧：政大論文（引 TCA 會訊）1999 年為「907 家廠商、1,927 個攤位、海外買主 18,002 人」，1998 為「907 家、1,999 攤、16,225 人」。iThome 1999 當日報導為 912／1,922。**差 5 家、5 攤，疑為預估或統計時點不同（iThome 是開展日稿，TCA 會訊是事後）。**處理：寫「約 900 家、1,900 多個攤位」，並以 iThome 當日稿為引用來源，不寫成「907」。信度：高（年份）、單一（912／1,922 為開展日稿）。
- 「歷來規模最大」：政大論文數列顯示 1999 的 907 家確實低於 2000 的 1,030，但高於 1998 的 907 同值；「歷來最大」是 iThome 轉述主辦方當時說法，非我驗證。

##### 1-6 歷年規模數列：見 §A（獨立一節）

---

#### 題 2　2015 年前後的低谷（論點的關鍵證據）

##### 2-1 風傳媒「台北電腦展廠商：考慮不來了」原文

- URL：https://www.storm.mg/article/52235 [中]（商業周刊 2015-06-09 23:00 轉載，頁面時間 2015-06-09）
- 逐字：
  - 「全球第二大、亞洲第一大專業電腦展：台北國際電腦展（Computex）本週粉墨登場，不過，外商業者多半只派出副總裁階級應戰。這些過往至少在台停留一週，應酬飯吃不完的外商高階主管，雖然照樣登台造勢，但其實停留時間不到去年的一半。為什麼？原來，該談的生意，上禮拜在上海就談好了。」
  - 「就在台北電腦展開幕的前一週，全球最大消費性電子展（CES），首度移師中國上海舉辦亞洲分展…相較於在上海炒得沸沸揚揚的車聯網議題，緊接著登場的台北電腦展，卻顯得冷清。」
  - 「事實上，隨著行動裝置成為顯學，台北電腦展魅力早已逐年遞減。主辦單位仍能年年端出持續成長的參展廠商家數，靠的是中國業者。」
  - 「如今，不論上游原料供應或組裝量產，甚至下游銷售市場，中國已具備完整的生態系統。甚至已可跳過台灣，直接在中國接觸國際買家。」
  - 一位來台北電腦展的中國 IC 設計業者高層：「我們在觀望，如果上海反應不錯，以後就沒有必要來台北參展了。」
- 讀法：標題「廠商：考慮不來了」**對應的是中國 IC 設計業者的「觀望」那句，不是台灣廠。** 內文「考慮不來」四字**頁面內文沒有逐字**，只在標題。病因寫的是 CES Asia 上海分流＋行動裝置＋中國供應鏈自給，**沒有寫「品牌把新品發表搬走」**。
- 信度：高（逐字）；對論點：**支持「冷」是注意力與高階出席；削弱「品牌搬發表」「台灣廠手上的貨失寵」的因果。**

##### 2-2 中央社 2024-06-08 追述（202406080025）

- URL：https://www.cna.com.tw/news/afe/202406080025.aspx [中]（吳家豪）
- 逐字：「2015年是COMPUTEX的轉捩點，隨著行動裝置發展飛快，PC成長速度漸漸落後，加上中國瓜分市場，晶片大廠英特爾當年推出新款中央處理器（CPU）並不是在COMPUTEX的舞台上；超微新一代繪圖處理器（GPU），也選在當年電子娛樂展E3發表，頓時COMPUTEX失去了昔日光彩。」
- 同篇：「COMPUTEX曾一度走向沒落，甚至被中國媒體譏諷為『近乎自娛自樂的遊戲』」；「由於參觀人數和展位預訂量持續減少，美國COMDEX於2005年率先熄燈，德國CEBIT在2018年停辦。」（**「COMDEX 2005」與 §3.0 已驗的「2004 年 6 月取消、2003 最後一屆」不一致，中央社此句有誤，不引。**）
- 同篇：「2024年可說是COMPUTEX在電腦產業發展數十年中，最鼎盛燦爛的一年」；「人潮暴增7成」；「AI三巨頭」黃仁勳、蘇姿丰、季辛格逛雲達、技嘉、鴻佰攤位；和碩董事長童子賢（TCA 榮譽理事長）：「AI三巨頭黃仁勳、蘇姿丰、季辛格以前沒那麼重視台灣，今年來參加COMPUTEX，對台灣讚譽有加，跟以前不太一樣，這完全是台灣憑自己的實力打拚出來。」；廣達副董事長梁次震：「COMPUTEX今年盛況堪比美國消費性電子展（CES），只不過展場不夠多、不夠大」。
- 信度：單一（追述句，AMD E3、Intel 發表舞台沒有取到當年原頁）。**「品牌把新品發表搬去別處」的唯一證據就是這一句追述，且是九年後的敘事。**

##### 2-3 當年實際規模（與「冷」對照）

| 項目     | 2013               | 2015                    | 2016                         |
| -------- | ------------------ | ----------------------- | ---------------------------- |
| 廠商     | 1,724              | 1,702                   | 1,602                        |
| 攤位     | 5,042              | 5,072                   | 5,009                        |
| 國際買主 | 38,300（國際訪客） | 38,550（165 國，+1.6%） | 40,969（177 國，買主 +4.7%） |

- 2015 原文：iThome（https://www.ithome.com.tw/news/96558）「外貿協會副祕書長葉明水表示，本次Computex展覽，共有超過38,550名國際買家來訪，比2014年成長1.6%，這些買家來自165個國家，最主要是亞洲地區，占76%」；「根據外貿協會統計，這次Computex總共有1,702家公司，他們設置了5,072個攤位」。展前科技新報（?p=91462）：TCA 稱「今年共有 1,702 家廠商參展，使用 5,072 個展位，預估將吸引超過 3 萬 8 千名海外買主」。
- iThome tag 頁標題另寫「Computex國際買家成長1.06％」，與內文 1.6% 不同（標題頁取到，未取單篇）；以內文 1.6% 為準，1.06 疑為筆誤。信度：中。
- 2013 Computerworld（https://www.computerworld.com/article/1404253/computex-2013-attendance-flat-over-2012.html）[英]：「A total of 1,724 exhibitors occupied 5,042 booths at the event compared to 1,800 exhibitors and about 5,400 booths at the 2012 event. As a result, organizers cut an entire exhibition hall — Hall 2 — from this year's show.」；「the decline of the desktop PC has hit the show. Companies that make PC components and desktop computers are typically among some of the largest and most prominent exhibitors」；「The number of international visitors was 38,300, a rise of 1,800 on Computex 2012.」（總參觀 130,013 → 約 13 萬，主辦方原希望 14 萬。）
- **結論：2012 到 2016 規模只小幅縮（1,800→1,602 家，約 −11%；5,400→5,009 攤，約 −7%），2013 少一館是因為世貿二館被南山人壽拆除（維基），不是需求。國際買主逐年 +1% 到 +5%，從未下降。**
- 「低谷」的最強單一證據是 2013 Computerworld 的「decline of the desktop PC has hit the show」（PC 零組件廠是大宗）與 2015 風傳媒的高階缺席。這剛好支持論點的另一半：**展覽跟「貨」走——PC 零組件廠的貨退燒，展就黯淡。**

##### 2-4 反向證據：2016、2017 已在回溫（AI 之前）

- ifanr 2016-06-06（https://www.ifanr.com/666409）[中·簡]：「但就从对产业的号召力来讲，爱范儿认为 COMPUTEX 仍然要胜于 CES Asia。很简单，你不会看到有国际大牌会提前一天在上海借 CES Asia 东风举办新品发布会，但华硕、NVIDIA、戴尔和微软等厂商却愿意在 COMPUTEX 期间掏钱包下台北几乎是最贵的场地开发布会。」
- AMD 2016-05-31（美東）COMPUTEX 首度公開展示 Zen：Stage 0 已驗。
- 科技新報（財訊轉載）2017-06-24「COMPUTEX 想再紅 30 年，就要讓黃仁勳和電競冠軍都埋單」：「2017 年台北國際電腦展，5 天內吸引來自 167 國、4.1 萬人飛來台北參觀」；「PC 時代，全世界的買家在年初看完美國 CES 展出的新概念後，再飛到台北國際電腦展下單。一位常年參展的業界人士觀察，『台北國際電腦展的價值就在背後豐富的產業生態系統』。今年 NVIDIA 創辦人暨執行長黃仁勳和 AMD 執行長蘇姿豐都親自來台參與，就是為了一次和所有重要合作夥伴直接溝通」；貿協祕書長葉明水：「COMPUTEX 原是資通訊供應鏈展，在物聯網（IOT）時代聚焦生態圈合作夥伴網路的建構，是從供應方角度切入」；並警告「COMPUTEX 定位的最大威脅，不是 CES Asia 的出現，是 PC 產業的轉型；例如，美國矽谷新創企業不再仰賴台灣的大量製造能力，他們需要更是小量生產的彈性製造能力，一有新的想法，直接飛到廣東深圳下單。」[中][反方-部分]
- 信度：單一來源（財訊）內含貿協秘書長逐字；2017 的「黃仁勳與蘇姿丰親自來台」**早於 2023 年**。

##### 2-5 2023 年以後回溫的數字

| 年   | 數字                                                                                                             | 來源與口徑                                                                |
| ---- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 2019 | 1,685 家；國際買主 42,495（171 國，+0.5%）                                                                       | 科技新報 ?p=468828：「2019 年的參展廠商高達 1,685 家、比去年成長 5.1%」   |
| 2023 | 47,594「資通訊產業買主及專業人士」（150 國，較 2019 年成長 12%）；展前預估 1,000 家／3,000 攤、國內外買主逾 2 萬 | 中央社訊息服務 2023-06-05（yam 20230605704131）；展前數字來自搜尋摘要未驗 |
| 2024 | 85,179 買主及專業人士；展前 1,500 家／4,500 攤、預期買主 5 萬                                                    | yam 20240608695593；CNA 366517（2024-03-26 TCA 稿）逐字                   |
| 2025 | 86,521 買主（152 國）；展前 1,400 家／4,800 攤（搜尋摘要，原頁未取到）                                           | 中央社訊息 2025-05-23；yam 20250526748023                                 |
| 2026 | 111,312 國內外買主（152 國）；展前 1,500 家／6,000 攤                                                            | 工商時報 20260605701696；20260531700013                                   |

- 中央社 2024（202406080025）：「人潮暴增7成」（相對 2023 的 4.76 萬到 8.5 萬約 +79%，與「暴增 7 成」不精確吻合；若引用寫「近八成」並註明為本檔計算）。
- **關鍵口徑斷層**：2015–2019 的「國際買主」與 2023 起的「買主及專業人士」不是同一個分母；2023 起未再公布純國際買主數。

---

#### 題 3　1987 年 Computer Chronicles「PC Clones from Asia」

- archive.org metadata（https://archive.org/metadata/CC434_asian_clones）[英][一手]：title「Asian Clones」；date「1987」；description 逐字：「In the late 1980's, Taiwan was the world's leading producer of scanners, monitors, and many other computer products. This program goes to Taiwan to look at the center of the Asian computer industry. Included are visits to leading domestic computer companies such as Mitac, Microtek, Tatung, and Multitech (now Acer). Also coverage of American technology companies manufacturing in Taiwan such as Atari, Texas Instruments, and IBM. Featured also is a visit to Taiwan's Silicon Valley, called Science Park, and to Taiwan's major computer trade show, Computex. Originally broadcast in 1987. Copyright 1987 Stewart Cheifet Productions.」；addeddate 2004-07-12。
- **結論**：節目描述確認「拜訪台灣主要電腦展 Computex」，年份 1987。**逐日期（5/12 播出 vs 6/8–14 展期）我沒有逐格看影片、也沒找到逐集播出日的一手頁，Stage 0 的矛盾未解。**不要寫「1987 年 6 月 Cheifet 走過一排排小攤位」這種場景；只能寫「1987 年美國公共電視節目《Computer Chronicles》到台灣，拍了科學園區、宏碁（當時叫 Multitech）、大同與台北的電腦展」，且要標「節目描述」。
- 對照政大論文：1987 年 COMPUTEX 為 471 家、1,201 攤（6/8–6/14），展期與節目拍攝可能對得上，但沒有證據確認拍的是 1987 當屆還是 1986 當屆。信度：高（描述原文）、未驗證（拍攝年月場館）。
- 備註：archive.org 的 CC434 同頁沒有字幕逐字稿可抓；沒找到 Cheifet 對 Computex 的任何逐字旁白。

---

#### 題 4　政大論文（ah.lib.nccu.edu.tw/bitstream/140.119/34346/8/901808.pdf）

- 可讀（pdftotext 成功，約 16.5 萬字元）。第四章「研究個案」第一節「成立背景」與表 4-2「COMPUTEX Taipei 的發展歷程」（資料來源：TCA 會訊、會員大會議事手冊、理監事會議事手冊）。年代涵蓋到 2006。[學術][一手轉引]
- **公會人員逐字口述**（台北市電腦商業同業公會 COMPUTEX 負責人 張笠副總幹事）：

  > 「我們是商會，很自然的大家都想做生意，在 1981 年那個時代，那時候 Apple2、IBM PC 剛出來，台灣廠商因為藉著 PC、主機板，有機會切入到一個很時髦的領域，所以大家當然很希望找到一個做生意的場合。由於我們大家都是公會的理監事，所以當時就成立這個展覽。做了兩屆，剛開始的時候就只是會員之間把照片拿出來展，根本沒有分所謂的外銷、內銷，或者是 business to business 還是 business to consumer，都完全沒有這樣的規劃。」

  > 「除了海外的徵展、促展外，另外一個我們為什麼要跟貿協合作主要的原因是，1986 年那一年開始，新的展館到從原來的松山館搬到台北世貿來，所以形勢上我們也必須要跟擁有展覽館的貿協做一個更緊密的結合，所以從這時候開始我們跟貿協就算是綁在一塊了。」

  > 「貿協的展覽處，是專門辦展的，負責一年一、二十檔的台北專業展。所以他們跟我們不一樣，他們這個展辦完了，可能下個月又有別的展，但是我們就是一年就以這個展為主。」

- 行文逐字：「1981 年台北國際電腦展覽會在台北市電腦商業同業公會的催生下誕生，在第一屆創辦時，是為當年台灣正在發展中的電腦、資訊產業的中小企業而設，讓投入電腦產業的中小企業有機會向國際買主展露他們的資訊產品。」
- 組織：專案團隊由 TCA「海外拓銷服務群」約 30 名同仁與貿協「展覽業務處」約十幾位同仁組成；「TCA 主要是負責國內廠商、買家的部分，貿協主要是負責場地管理和國外的徵展、促展、宣傳，以及國外買家的邀請。」
- 腳註：「台北市電腦商業同業公會從 1974 年 15 家會員立會開始」；「中華民國對外貿易發展協會係由經濟部支持設立的公益性財團法人，自 1970 年成立年以來…」（論文用語，不是貿協自述）。
- 產業諺語（論文第四章述）：「十一月到 COMDEX Fall 看趨勢、三月到 CeBIT 找應用、六月到 COMPUTEX 買產品的共同認知」。**這句對論點很有用：COMPUTEX 的定位是「買產品」。**
- 結構轉折（表 4-2）：
  - 1981：理事長林榮生；6/8–6/12 於貿協松山展館，「觀眾近 4 萬人，當時嚴前總統曾親臨參觀」。
  - 1984：施振榮 4/2 主持理監事聯席會，「正式將本展英文命名為『COMPUTEX TAIPEI』，中文名稱為『台北市電腦展』」；當屆 143 家、298 攤、5/28–6/3 七天、「近十萬人參觀」、「前三日憑參觀證入場，海外人士約 1500 人」。
  - 1985：「中文展名更改為：台北國際電腦展…貿協加入主辦單位行列」；7/12–7/18，172 家、425 攤、海外買主 554 名；「會後注意到內外銷展品應區分」。
  - 1986：移到台北世貿中心，「另開始開放一般民眾購票參觀」，220 家、556 攤、國外買主 1,900 人。（**與維基「1986 起固定於世貿一館」一致；Stage 0 提到 1987 Computer Chronicles「首批在世貿」的矛盾因此消解——世貿是 1986 起。**）
  - 1987：軟體區移出辦 SOFTEX；471 家、1,201 攤。
  - 1989：「攤位供應出現不足」；另辦 CG SHOW 專門內銷。
  - 1990：分「國際館（台北世貿）」與「內銷館（松山展館）」，850 家、2,139 攤、海外買主 6,520 人、13 萬人參觀。
  - **1991：「COMPUTEX TAIPEI 改為純外銷展，原內銷館移至 8 月電腦應用展，改採用外銷實績分配攤位」**——攤位按出口實績配給，這是「攤位後面是做東西的廠」最硬的制度證據。
  - 2002：首次「開放國內上下游專業人士及 IPO…展前申請入場」；2005：第一天規劃成「買主日」。
- 信度：高（一份論文逐字，內容轉引 TCA 會訊）；注意論文只涵蓋到 2006，且屬 TCA 視角；貿協視角需另找。
- 與 Stage 0 差異：Stage 0 寫「1984 年施振榮任理事長正名」。論文寫 3/27 交接、4/2 理監事會議命名，同一年；「中文名稱『台北市電腦展』」，1985 才改「台北國際電腦展」。

---

#### 題 5　Taipei Times 2009-06-01 外貿協會採購洽談會

- URL：https://www.taipeitimes.com/News/biz/archives/2009/06/01/2003445093 [英]（"TAITRA schedules three days of talks at show"，page 12，STAFF WRITER）
- 逐字：
  - 「The Taiwan External Trade Development Council (TAITRA, 外貿協會) said it had scheduled a three-day procurement fair at Computex this year, allowing local small and medium-sized enterprises to conduct trade talks with potential buyers on a one-on-one basis.」
  - 「TAITRA, which helped organize the five-day Computex to be held from tomorrow to Saturday, said it expected to see more than 4,000 procurement talks launched between local exhibitors and foreign buyers this year, creating US$20 billion in business.」
  - 「At last year's Computex, TAITRA arranged a two-day procurement fair to assist local firms in capturing business opportunities that generated US$200 million in business.」
  - 「…international firms with annual revenues exceeding US$1 billion, such as Japan's office equipment maker Ricoh Co, Poland's information technology products distributor ABC Data and Germany's Siemens AG」
- **口徑陷阱**：Stage 0 記「前一年成交約 2 億美元」是對的（去年的兩天採購洽談會），但**今年預期寫的是 US$20 billion（200 億美元）**，與去年 US$200 million 差 100 倍，疑為報紙筆誤（應為 US$20 million 或 200 million）。對照 Taipei Times 2010-06-06 社論：「an impressive 15 percent increase from last year in total procurement to US$23 billion」（另一個「全展採購總額」口徑）。三個數字（2 億、200 億、230 億）口徑各異。**文章只能寫「2008 年兩天的採購洽談會，貿協稱帶出約 2 億美元商機」並標「Taipei Times 轉述貿協」；不要寫 200 億。**
- 一對一洽談、中小企業：逐字確認。信度：高（原頁逐字）；數字單一且互相矛盾。

---

#### 題 6　國際／學術視角

##### 6-1 暫時性產業聚落（temporary clusters）

- Maskell, Bathelt & Malmberg（2006）"Building global knowledge pipelines: The role of temporary clusters"，European Planning Studies 14(8):997–1013（IDEAS/RePEc 頁 https://ideas.repec.org/a/taf/eurpls/v14y2005i8p997-1013.html，頁面年份欄為 2005 online，期刊 14 卷 2006）[學術]。摘要逐字：「Such events exhibit many of the characteristics ascribed to permanent spatial clusters, albeit in a temporary and intensified form. These short-lived hotspots of intense knowledge exchange, network building and idea generation can thus be seen as temporary clusters.」；「Participation in events like these helps firms to identify the current market frontier, take stock of relative competitive positions and form future plans.」
- Li（2014）"Global temporary networks of clusters: structures and dynamics of trade fairs in Asian economies"，Journal of Economic Geography 14(5):995–1021（https://ideas.repec.org/a/oup/jecgeo/v14y2014i5p995-1021..html）。摘要逐字：「Acting as temporary clusters, trade fairs can turn into trans-local learning spaces in global industrial communities.」；「…an international comparative study of trade fairs in Asian economies」；「Further, seven flagship electronics fairs suggest an architecture of global temporary networks of clusters for high-end learning processes in the global knowledge economy.」
- **負面發現**：兩篇摘要**都沒有出現 Taipei、Taiwan、COMPUTEX**（grep Taipei/Taiwan/Computex 在 Li 2014 頁零命中；Maskell 頁零命中）。Li 2014 的「七個旗艦電子展」是否含台北，只能由全文確認，我讀不到全文。**不得寫「學術研究把 COMPUTEX 當暫時性聚落案例」。** 只能寫「經濟地理學稱貿易展為暫時性聚落」並把 COMPUTEX 的對應是本文自己的類比。
- Bathelt & Schuldt：本輪沒取到摘要（Stage 0 的 OUP book academic.oup.com/book/4882 僅見搜尋摘要，未取頁）。標未驗證。

##### 6-2 英文來源清單（取到原頁／有逐字者）

1. Tom's Hardware 2026 Day 4（Paul Alcorn）[英]：「I also noticed that this Computex has far more business-to-business (B2B) focused companies in attendance. In the past, we typically saw strictly consumer products and the myriad of companies that feed into that ecosystem.」另寫 G.Skill 攤位「maintains much of the freewheeling enthusiast spirit that I recall from my last visit to Computex so many years ago」。https://www.tomshardware.com/tech-industry/toms-hardware-unfiltered-computex-2026-day-4-the-b2b-shift-and-we-say-farewell-to-taipei
2. Tom's Hardware 2026-06-02（Luke James）[英·反方]：轉述 SCMP，219 家列名的中國參展商入境許可停滯（兩岸題，只記事實；見題 7）。
3. Computerworld 2013 [英]：見 2-3。
4. Taipei Times 2009-06-01 [英]：見題 5。
5. Taipei Times 2010-06-06 社論 [英]：「Dubbed the world's second-largest computer trade show, Computex Taipei wound up yesterday with a significant increase in visitor numbers. Altogether, there were 120,000 visitors, including 35,017 foreign buyers.」＋「15 percent increase from last year in total procurement to US$23 billion」。
6. ACN Newswire 2009-06-06（貿協 Exhibition Dept. 稿）[英·一手]：「While other IT shows around the world had cut back, the visitors in Taipei were astonished to discover COMPUTEX TAIPEI 2009 running at max capacity. …hosting 1,712 exhibitors who used 4,498 booths. During its first 4 days, the show welcomed 32,178 intl buyers (+ 1%) from 214 countries and more than 100,000 international and local visitors」。
7. Focus Taiwan 2012-06-09 [英]：「Computex Taipei 2012, Asia's largest information technology fair, closed Saturday after attracting a record number of international buyers and visitors, organizers said Saturday.」（全文要訂閱）
8. The World / PRI "Beauty and the geeks" [英·反方]：見題 7。
9. The Next Web 2018-06-26 [英·反方]：見題 7。
10. Culpium（Tim Culpan）2026-06-01「The Ultimate Guide to Computex and the Kingmakers of Tech」[英]：**付費牆，只取到副標**：「[Opinion] Tech execs aren't joining the parade for the glam. They're in Taipei to impress partners and curry favor with those who determine their fate.」內文論點（組裝廠說了算、2000 年起每年到）只在搜尋摘要與中文轉述（grenade.tw），**未驗證**。
11. Archive.org CC434（見題 3）。
12. 取不到：Nikkei Asia（搜尋 Nikkei Asia Computex 2026 無結果頁）、Bloomberg（搜尋列出 "Computex 2025: Five Takeaways From Asia's Biggest AI Tech Show" 與 Bloomberg Law "AI Bottlenecks, Nvidia Rivalry to Headline Asia's Top Tech Show"，只有標題，未取）、DigiTimes 英文（只見網址）。標未驗證。

- 其他英文線索（只見標題）：PCWorld "As PC interest wanes, Computex loses its luster"（pcworld.com/article/427895，取頁只得 878 位元組，JS 殼，未讀到內文與年份）；InfoWorld "Computex focus shifts from PCs to wearables, IoT"（約 2014–2015）。

---

#### 題 7　反方與厚度

##### 7-1 展場女郎（兩篇原文）

- 風傳媒 459461（李泰誼，2018-07-07 16:15）[中·反方]「台北國際電腦展遭批物化女性　主辦單位：持續與廠商溝通」。逐字：
  - 「COMPUTEX日前遭荷蘭媒體《The Next Web》撰文批評，展場內許多穿著暴露的女模，有物化女性之嫌。」
  - 「外貿協會則回應，這次提出意見的荷蘭媒體，是首次訪問COMPUTEX。外貿協會已經主動回函，感謝他們提出建議，並說明現況。外貿協會表示，主辦單位一直都不鼓勵業者，以有爭議的方式進行宣傳，但因這種方式並不違法，因此無法強制禁止。」
  - 「主辦單位每年都在廠商協調會時，就此事進行宣導；展後也持續與廠商溝通，評估這類宣傳方式是否有達到宣傳效果，若沒有，是否可以減少這種方式。近5年無論從家數或尺度上，都可看到逐漸改善的趨勢。」
  - 「COMPUTEX仍是以產品及技術做為主要核心訴求，不鼓勵廠商用暴露或是任何物化性別的方式進行宣傳。」
  - 另一句開頭：「展覽儼然成為性感女模的伸展台」（國外媒體語，轉述）。
- The Next Web 2018-06-26（https://thenextweb.com/tech/2018/06/26/dear-computex-please-ban-booth-babes/）標題「Dear Computex, please ban companies from using 'booth babes'」；開頭「Computex, we need to talk. You're Asia's largest IT trade show and have existed for over 30 years.」
- The World（PRI）"Beauty and the geeks"：**頁面標示「March 10, 2017　Updated: May 30, 2010」，實為 2010 年稿**（Stage 0 與搜尋標成 2017 年不準）。逐字：「Taiwan has no monopoly on trade show girls. But in the U.S. and Europe, where they're more commonly called "booth babes," the practice has come under fire.」；「In Taiwan, though, recession is a bigger threat to the industry than political correctness.」；「Two or three years ago, you could make NT$10,000 (U.S.$300) for a day's work," said "Angel," 27, presiding at a booth touting cooling systems for desktop PCs. "Now, it's only about NT$5,000."」；「a typical starting salary in Taiwan is NT$30,000 ($900) a month, but an in-demand showgirl can easily pull in NT$50,000 ($1,500)」。**Stage 0 預期的「台灣業界人士說『我們理解那套哲學，但這裡心態不同』」本輪在 The World 頁面 grep 未命中（grep 'taiwan|Computex|booth' 後讀了全頁段落，沒有該句）；列為沒找到。**
- 信度：高（逐字）；風傳媒日期與 TNW 日期對得上（2018-06-26 → 2018-07-07）。

##### 7-2 消費玩家被冷落

- Tom's Hardware 2026 Day 4（Alcorn）：「this Computex has far more business-to-business (B2B) focused companies…In the past, we typically saw strictly consumer products」。
- Kampman 6/1（Stage 0 已驗句首）：「In a world where nobody is launching truly new graphics cards…」；PC Gamer 標題（已驗）。
- 我沒找到玩家（Dcard/PTT）逐字抱怨的原頁；Stage 0 的 PTT 個人回憶不足以代表。標：沒找到。
- 反向：2016 貿協首次與 HWBOT 辦超頻賽（科技新報 2016 閉幕稿）、2017 財訊「電競冠軍」：展方確有嘗試把玩家拉回（原頁逐字見 2-4）。

##### 7-3 2026 中國參展商入境爭議（兩岸題，只記事實與來源，預設不寫）

- Tom's Hardware 2026-06-02（Luke James）：「Mainland Chinese companies among the 219 listed mainland exhibitors at Computex 2026 in Taipei have been kept off the show floor by stalled entry permits, the South China Morning Post reported today, as the four-day trade show officially opened.」；「Emdoor, a mainland VR and electronics maker that has exhibited at Computex for more than a decade, was an exception and said it obtained permits without difficulty.」；「Taiwan's National Immigration Agency…told SCMP it "reviews such applications in accordance with established procedures and consults with the relevant authorities."」；「Since 2023, mainlanders have been able to apply directly to the National Immigration Agency for short-term exhibition permits」。
- Stage 0 的「219 家名單『全部』vs『絕大多數』」：Tom's 轉述 SCMP 寫「kept off the show floor」「nobody on their teams obtained an entry permit」（受訪者說法），並承認 Emdoor 例外。**所以「全部」錯，「受訪者所屬公司無人拿到許可、至少一家例外」較準。**
- 原 SCMP 全文未取（paywall），只經 Tom's 轉述。命中 §自主權邊界，預設不寫。
- 閉幕新聞稿列出買主來源國包括「日本、美國、韓國、中國、香港…」（工商時報 20260605701696），2024 閉幕稿「日本、美國、中國、韓國…」——**中國買主在兩年都在前十**；這與「參展商」是兩個群體，勿混。

##### 7-4 追星疲勞與其他反方

- 宋國誠專欄（mirrormedia）與其他批評：本輪沒取。標：沿用 Stage 0（未驗證）。
- 2017 財訊（見 2-4）的結構性反方：小量生產直接飛深圳、物聯網時代「無數如螞蟻雄兵般的小客戶，『台灣廠商根本無法滿足他們的需求』」。這是對「台灣廠永遠不可取代」最好的內部反方，出自貿協友好的媒體。

---

#### 題 8　世貿一館現況與新展館

- 2026 年世貿一館重返 COMPUTEX：經濟日報／工商時報稱「睽違7年再度使用世貿一館規劃為AI、機器人專館」（工商時報 20260531700013）。1999 在世貿與國際會議中心（iThome）；2008 起南港；維基：世貿二館 2013 前後被拆、世貿三館 2019 停業（原址興建南山 A21），所以 2019 之後世貿只剩一館。
- 楊櫻姿（TCA 副總幹事，聯合新聞網 9420451，中央社轉）逐字：「由於廠商報名極度踴躍，目前展位缺口高達500至600個，候補名單相當長，預計要到2027年新展館啟用後，場地緊繃的情況才有望緩解。許多大廠也紛紛回流，例如研華相隔12年後，於去年重返COMPUTEX，三星顯示則首度以獨立形式參展。」；「以往輝達在COMPUTEX的參展模式，類似『Intel Inside』，規模較小，主要是在合作廠商的攤位中設立一個小角落，從未有過包下整棟場館的先例，就連PC興盛時期的英特爾、微軟等大廠也極少包場。」（輝達 2026 包下可容納 6,000 人的台北國際會議中心當展區。）
- **反證**：TCA／貿協 2026-09-21 的 2027 招商稿（中央社訊息平台 cna.com.tw/postwrite/chi/444817）逐字：「將在2027年6月1日到4日於台北南港展覽館1、2館、世貿一館、台北國際會議中心（TICC）登場」；新增「資料中心與能源基礎設施區」；「2026年10月下旬公告COMPUTEX 2027參展資格」。**2027 場地沒有任何新展館，仍是南港 1、2 館加世貿一館加 TICC。** 楊櫻姿口中的「2027 年新展館」（疑為南港三館）我沒有找到任何官方原文，搜尋「南港展覽館三館 2027 啟用」也沒有回傳相關頁。標：沒找到。**文章不要寫「2027 年新展館啟用」，只能寫「公會副總幹事說展位缺口 500 到 600、預計要等新展館啟用」並標單一來源。**
- 世貿一館拆除或改建計畫：沒找到（與 Stage 0 一致）。
- 結尾畫面候選「2027 年 6 月 1–4 日」：官方已定，可寫。
- 博物館式補充：udn 9567111「南港展覽館 2008 年落成」提到「展場面積是世貿一館的兩倍大」「可容納四千個攤位」（造價不在本 lane，另一位研究員負責）。

---

#### 對論點的總判斷

**站得住，但需修正成：**

> 「COMPUTEX 的熱度跟著台灣廠手上的貨走：PC 零組件那一批貨退燒時（2012 到 2016），展場規模只是微縮，但外商高階與新品發表的注意力最先離開；等到物聯網、電競、再來是 AI 伺服器與機器人零件成為世界要下單的貨，各家執行長又回到台北。它撐過 COMDEX 與 CeBIT 的停辦，靠的是 1991 年起攤位按外銷實績分配、攤位後面是做東西的廠。」

要拿掉或改寫的部分：

1. 「品牌把新品發表搬走的那幾年」→ 改成「外商高階只派副總、停留不到去年一半」（風傳媒 2015 逐字），因 Intel／AMD 搬發表只有中央社 2024 追述單一來源，而 2016 ifanr 證明大牌仍在 COMPUTEX 開發表。
2. 「冷過」的證據不是規模下降（2015 反而是當時高點的 1,702 家），而是注意力。文章要用「光彩」「冷清」，不要用「參展減少」。
3. 「2023 後回到台北」→ 要補「2016 Zen、2017 黃仁勳與蘇姿丰親自來」，回溫早於 AI。這同時是對「翻身全靠 AI 與黃仁勳」的反駁，也是一個必須承認的限制：2024 買主 4.76 萬→8.5 萬的跳升確實發生在 AI 熱潮與三位執行長同年到場，無法用中小廠獨立解釋；此處反駁只能說「家數沒增、貨變了」。
4. 「攤位後面那群廠」：家數數列平坦，不能寫「越來越多」；可寫的實證是 1991 年「外銷實績分配攤位」、2026 年展位缺口 500 到 600 個與候補名單（單一來源）。
5. 反面張力要留：2017 財訊的「直接飛到深圳下單、小客戶台灣廠無法滿足」；2026 Tom's「B2B 轉向、沒人發表新顯卡」。

信度總評：1991 制度、1999 年份、2015 原文、2016/2018/2019 閉幕數字為高；2010、2012、2025 展前廠商數、2019 攤位為搜尋摘要（見 §A 標註）。

---

#### §A　COMPUTEX 歷年規模數列（可做趨勢圖）

廠商＝參展廠商家數；攤＝使用攤位數；買主口徑隨年代改變，見欄末。

| 年                 | 廠商                             | 攤位                   | 買主／參觀                                           | 來源與信度                                                                                                    |
| ------------------ | -------------------------------- | ---------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1981               | —                                | —                      | 觀眾近 4 萬                                          | 政大論文表 4-2（TCA 會訊）高                                                                                  |
| 1984               | 143                              | 298                    | 海外人士約 1,500；近 10 萬人                         | 同上                                                                                                          |
| 1985               | 172                              | 425                    | 海外買主 554                                         | 同上                                                                                                          |
| 1986               | 220                              | 556                    | 國外買主 1,900；國內 4 萬餘                          | 同上                                                                                                          |
| 1987               | 471                              | 1,201                  | —                                                    | 同上                                                                                                          |
| 1988               | 519                              | 1,410                  | 國外買主 4,260；12 萬人                              | 同上                                                                                                          |
| 1989               | 565                              | 1,674                  | —（攤位不足）                                        | 同上                                                                                                          |
| 1990               | 850                              | 2,139                  | 海外買主 6,520；13 萬人                              | 同上                                                                                                          |
| 1997               | 865                              | —                      | 海外買主 15,701                                      | 同上                                                                                                          |
| 1998               | 907                              | 1,999                  | 16,225                                               | 同上                                                                                                          |
| 1999               | 907（iThome 開展日稿 912）       | 1,927（iThome 1,922）  | 18,002                                               | 同上；iThome 1999-06-01                                                                                       |
| 2000               | 1,030                            | 2,151                  | 22,862                                               | 同上                                                                                                          |
| 2001               | 1,071                            | 2,183                  | 23,306                                               | 同上                                                                                                          |
| 2002               | 1,108                            | 2,306                  | 23,111                                               | 同上                                                                                                          |
| 2003（9 月，SARS） | 1,228                            | 2,419                  | 22,250                                               | 同上                                                                                                          |
| 2004               | 1,347                            | 2,828                  | 26,222                                               | 同上                                                                                                          |
| 2005               | 1,288                            | 2,853                  | 28,254                                               | 同上                                                                                                          |
| 2006               | 1,312                            | 2,907                  | 30,275                                               | 同上                                                                                                          |
| 2009               | 1,712                            | 4,498                  | 國際買主 32,178（214 國）；10 萬餘人                 | ACN Newswire 2009-06-06（貿協稿）高                                                                           |
| 2010               | 約 1,715（AFP）                  | 約 4,861               | 國外買主 35,017；12 萬人                             | 買主與參觀：Taipei Times 2010-06-06 社論高；廠商與攤位：搜尋摘要引 AFP/phys.org，原頁 grep 未命中，**未驗證** |
| 2012               | 約 1,800                         | 約 5,400               | 國際訪客約 36,500（由 2013 的 38,300「+1,800」反推） | Computerworld 2013 追述，單一                                                                                 |
| 2013               | 1,724                            | 5,042                  | 國際訪客 38,300；總參觀約 13 萬                      | Computerworld 高                                                                                              |
| 2015               | 1,702                            | 5,072                  | 國際買主 38,550（165 國，+1.6%）                     | iThome 96558（貿協葉明水）高                                                                                  |
| 2016               | 1,602                            | 5,009                  | 40,969（177 國）專業人士                             | 科技新報 2016-06-04（貿協稿）高                                                                               |
| 2017               | —                                | —                      | 約 4.1 萬（167 國）                                  | 財訊轉載單一                                                                                                  |
| 2018               | 1,602                            | 5,015                  | 國際買主 42,284（168 國）                            | 美國商業資訊／科技新報 ?p=364522 高                                                                           |
| 2019               | 1,685                            | 5,508（未驗證）        | 國際買主 42,495（171 國）                            | 廠商與買主：科技新報 ?p=468828 高；5,508 攤僅搜尋摘要                                                         |
| 2023               | （展前 1,000／3,000 攤，未驗證） | —                      | 買主及專業人士 47,594（150 國）【口徑改】            | 中央社訊息 2023-06-05 高                                                                                      |
| 2024               | 展前 1,500                       | 展前 4,500             | 85,179 買主及專業人士                                | 展前：CNA 366517（2024-03-26）；閉幕：yam 20240608695593 高                                                   |
| 2025               | 展前 1,400（搜尋摘要）           | 展前 4,800（搜尋摘要） | 86,521 買主（152 國）                                | 閉幕：中央社訊息／工商時報 高；展前廠商數未取原頁                                                             |
| 2026               | 展前 1,500                       | 展前 6,000             | 111,312 國內外買主（152 國）                         | 工商時報 20260605701696、20260531700013 高                                                                    |

- 1986 年前後世貿一館啟用，攤位從 425 跳到 556；2006→2009 攤位 2,907→4,498 對應 2008 南港一館；2013 世貿二館停用；2019 世貿三館停業；2026 重用世貿一館。
- **趨勢圖建議**：兩條線——(a) 廠商數（1984–2019 實績，2024–2026 以「展前」虛線，2023 起標註）；(b) 國際買主數（2009–2019）與買主及專業人士（2023–2026）用不同顏色並在 2020–2022（疫情：2020 取消實體、2021 線上、2022 年 5 月恢復實體，英文媒體，本輪未取原頁）斷開。
- 缺：2007、2008、2011、2014、2017（廠商）、2020–2022、2023（廠商）。

---

#### §B　搜尋與取頁日誌（摘要；全為一句話發現）

WebSearch 共 13 次成功（另 2 次被額度擋住）：

1. COMPUTEX 2015 閉幕 數字 → iThome 96558 與科技新報 91462（1,702／5,072／38,550）。
2. COMPUTEX 2019 落幕 → 科技新報 468828（1,685 家、42,495）。
3. COMPUTEX 2023 落幕 → 中央社訊息（47,594、150 國、+12%）。
4. Culpan Culpium Computex kingmakers → 副標與中文轉述，付費牆。
5. COMPUTEX 2024 落幕 → 85,179（非 85,011）。
6. COMPUTEX 2025 落幕 → 86,521、152 國、展前 1,400／4,800。
7. COMPUTEX 2012 → Computerworld 2013 追述 1,800／5,400。
8. Computex 2008 2010 → 2009 ACN、2010 Taipei Times 社論、AFP。
9. CES Asia 2015 Shanghai → PCWorld「loses its luster」、財訊 2017、ifanr 2016。
10. 南港展覽館三館 2027 → 沒有三館，只有 2027 場地名單。
11. Nikkei Asia Computex 2026 → 沒有 Nikkei。
12. COMPUTEX 2024 展前記者會 → 1,500／4,500／預期 5 萬。
13. COMPUTEX 2018 → 1,602／5,015／42,284。

取頁（curl 後 grep）主要：iThome node/4674、storm 52235／459461、cna 202406080025、Taipei Times 2009／2010、科技新報 2016／2018／2019／?p=91462、數位時代 39443、archive.org CC434 metadata、政大論文 PDF（pdftotext）、工商時報 20260531／20260602／20260605、money.udn 9525595、udn 9487754／9420451／9567111、貿協官網 B02F1CE581650BDA、computextaipei 首頁、cna postwrite 444817／366517、yam 2018／2023／2024／2025、Computerworld、Focus Taiwan、ACN、TNW 2018、The World、Tom's Hardware Day 4／中國參展商、IDEAS/RePEc 兩篇摘要、Culpium、ifanr。

Negative findings：

- Bing／DuckDuckGo 直連搜尋不可用（回傳垃圾），technews.tw 站內搜尋與猜網址無效。
- 風傳媒 52235 內文無「考慮不來」逐字；Taipei Times 2009 無「2 億美元」今年數字（只有去年）；The World 無 Stage 0 預期的「我們理解那套哲學」；1999 iThome 無「上午僅開放國外買主」；Li 2014／Maskell 摘要無台北；2010 AFP 數字原頁 grep 未命中；2019 5,508 攤、2025 展前 1,400 家原頁未取；2027「新展館」官方原文沒找到；PCWorld 原頁未讀到內文。
- 閉幕稿未拆出 2026 國際買主人數。

### 8.5 lane D：媒體

# COMPUTEX rewrite — Stage 1 lane D：圖與影片媒體研究（raw）

> 2026-12-02。範圍：Wikimedia Commons（Category:COMPUTEX Taipei 及 2001–2026 各年子分類）、YouTube 官方頻道。
> 方法：Commons MediaWiki API（imageinfo / extmetadata）＋檔案頁 HTML 逐字確認；YouTube 用 yt-dlp 讀頁面 metadata（channel／title／upload_date），官方性以 computextaipei.com.tw 首頁連結的頻道為準。
> 全部圖皆 cache 本地，無熱連結。Tier 依 EDITORIAL §圖片的證據層級。

#### 0. 結論速覽

- 新增本地圖 8 張（皆 webp、1600px、EXIF 已清，check-aspect 全過）；既有 7 張沿用不動。
- 既有圖 computex-nangang-floor-2015 確認：原檔 `Computex Taipei at Taipei Nangang Exhibition Center 20150602.jpg`，作者 NVIDIA Taiwan，CC BY 2.0（Flickr 原貼，FlickreviewR 2017-05-21 驗證）。
- 官方影片：COMPUTEX TAIPEI 官方頻道 2026 系列、Intel／Qualcomm 官方頻道 2026 keynote 已確認；AMD 官方頻道 COMPUTEX 2016 keynote **找不到**（只有非官方 goldfries 上傳）。
- Commons 對 2020s 的 AI 伺服器機櫃／機器人，唯一乾淨來源是總統府官方釋出的開幕巡展照（2025 CC BY 2.0、2026 CC BY 4.0）；InnoVEX 新創攤位、國際買主洽談、1980s 展覽館、光華商場在 Commons 無可用檔（見 §5）。

#### 1. 查過的 query／頁面

Commons API（action=query）：

- list=search srnamespace=14：`Computex`、`InnoVEX`、`Taipei IT Month`、`Taipei Nangang Exhibition Center`、`Taipei Songshan Airport`、`Taipei International Convention Center`
- list=search 失敗（Wikimedia 暫時限流回非 JSON，未重試成功）：`Taipei World Trade Center`、`Guanghua Market`、`Kuang Hua`
- generator=categorymembers（逐檔取 license／author／date／size）：Category:COMPUTEX Taipei（頂層）；COMPUTEX Taipei 2001／2006／2007／2008／2009／2010／2011／2012／2013／2014／2015；Computex Taipei 2016／2017／2018／2019／2020／2021／2022／2023／2024／2025／2026（President Lai … 2026-06-02 子分類 82 檔）；President Tsai … 2022 子分類（取檔名時被限流，未逐檔看）；Category:Innovex（只有汽車零件公司 Innovex Condor 圖，與 InnoVEX 無關）
- list=search srnamespace=6（檔案搜尋）：`Computex 2024 Nvidia`、`Computex Jensen Huang 2025`、`Computex 2025 AI server`、`Computex 2024 robot`、`Computex 2023 Nvidia`、`Computex Foxconn`、`Computex InnoVEX startup`
- 檔案頁 HTML：`File:Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg`、`File:Computex_Taipei_in_Taipei_World_Trade_Center_2004-06.jpg`
- 視覺複查：對候選做 360px 縮圖聯絡表人工看過（2007／2008／2010 TWTC 場景、2022／2023 攤位、2025 與 2026 開幕巡展每 4 張取 1）。

YouTube（yt-dlp ytsearch／channel search／單頁 metadata）：`COMPUTEX TAIPEI 2026 opening`、`COMPUTEX 45th anniversary`、`COMPUTEX 2026 keynote Qualcomm`、`… Intel`、`AMD Lisa Su COMPUTEX 2016 keynote`、`TAITRA COMPUTEX 2026 highlights`、`COMPUTEX 2026 opening ceremony highlights`、`COMPUTEX TAIPEI InnoVEX 2026 startups`、AMD 頻道內搜 `Computex 2016`／`Computex`；computextaipei.com.tw 首頁（en／zh_TW）抓出的 YouTube 連結。

#### 2. 新增圖（8 張，已落地 public/article-images/technology/）

授權欄為 Commons extmetadata／檔案頁逐字（LicenseShortName）。原圖日期為拍攝日。

| 檔名                                | 用途建議                                                     | Commons 檔案頁                                                                                                     | 授權                                                                           | 作者                                                               | 日期                                                    | 原圖尺寸→本地（比例）          | alt                                                                         | Tier                                 |
| ----------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------- | ------------------------------------ |
| computex-ai-rack-gb300-2025.webp    | AI 伺服器時代：2025 展場 NVIDIA GB300 NVL72 機櫃（官員巡展） | https://commons.wikimedia.org/wiki/File:05.20_總統出席「2025年台北國際電腦展(COMPUTEX)開幕典禮」_-_54531155982.jpg | CC BY 2.0                                                                      | 總統府 (Official Photo by Wang Yu Ching / Office of the President) | 2025-05-20                                              | 8154×4827 → 1600×947（1.69）   | 2025 年 COMPUTEX 開幕巡展，官員與貴賓圍觀 NVIDIA GB300 NVL72 AI 伺服器機櫃  | A                                    |
| computex-robot-dog-2025.webp        | 機器人／實體 AI 轉向（四足機器狗）                           | …File:05.20*總統出席「2025年台北國際電腦展(COMPUTEX)開幕典禮」*-\_54531159752.jpg                                  | CC BY 2.0                                                                      | 總統府 (Official Photo by Wang Yu Ching)                           | 2025-05-20                                              | 5429×3241 → 1600×955（1.675）  | 2025 年 COMPUTEX 展場內展示的藍色四足機器狗，置於木地板展台上               | A（機器人題材）／B                   |
| computex-vera-rubin-rack-2026.webp  | 45 週年／2026：和碩展區 NVIDIA Vera Rubin NVL72 機櫃         | …File:06.02*總統出席「2026年台北國際電腦展（COMPUTEX）開幕典禮」*-\_55309295664.jpg                                | CC BY 4.0                                                                      | Taiwan Presidential Office（Liu Shu fu）                           | 2026-06-02（Commons 記 2026-06-01 23:03 UTC）           | 2000×1333 → 1600×1066（1.501） | 2026 年 COMPUTEX 和碩展區，貴賓在 NVIDIA Vera Rubin NVL72 機櫃前聽取介紹    | A                                    |
| computex-asus-booth-2026.webp       | 2026 南港展場規模：華碩大型展區與媒體人群                    | …File:06.02*總統出席「2026年台北國際電腦展（COMPUTEX）開幕典禮」*-\_55308159892.jpg                                | CC BY 4.0                                                                      | Taiwan Presidential Office                                         | 2026-06-02                                              | 2000×1333 → 1600×1066（1.501） | 2026 年 COMPUTEX 南港展覽館華碩大型展區，頂棚懸掛 ASUS 標誌、媒體與人群簇擁 | B                                    |
| computex-twtc-hall1-floor-2010.webp | 世貿一館時代：挑高中庭俯瞰展場                               | https://commons.wikimedia.org/wiki/File:Computex_Taipei_at_TWTC_Hall_1_20100602.jpg                                | CC BY 2.0                                                                      | Masaru Kamikura                                                    | 2010-06-02                                              | 5616×3744 → 1600×1067（1.5）   | 2010 年 COMPUTEX 台北世貿一館展場，俯瞰挑高中庭與層層展位、人潮與氣球       | B                                    |
| computex-twtc-atrium-2004.webp      | 世貿中心早年（2004）中庭展場                                 | https://commons.wikimedia.org/wiki/File:Computex_Taipei_in_Taipei_World_Trade_Center_2004-06.jpg                   | CC BY 2.5（檔案頁同時列 GFDL 1.2+／CC BY-SA 3.0／CC BY 2.5；標示用 CC BY 2.5） | CheNing101（頁面 Author 欄「Own work」，Source 欄 CheNing101）     | 2004-06                                                 | 2400×1596 → 1600×1064（1.504） | 2004 年 COMPUTEX 台北世貿中心中庭，多層迴廊環繞挑高展場與滿佈的展位         | B                                    |
| computex-twtc-buyers-2007.webp      | 2007 買主與參觀者走道（拖行李的人群）                        | https://commons.wikimedia.org/wiki/File:2007Computex_Day2_AreaH-3.jpg                                              | CC BY-SA 3.0                                                                   | Rico Shen                                                          | 2007-06-06（拍攝，Commons 描述「Created on 2007.6.6」） | 3296×2472 → 1600×1200（1.333） | 2007 年 COMPUTEX 世貿一館二樓走道，拖著行李的參觀者與買主穿梭在小型展位之間 | A（買主場景）／B                     |
| computex-eee-pc-booth-2008.webp     | 台灣品牌時刻：華碩 Eee PC 展位                               | https://commons.wikimedia.org/wiki/File:2008Computex_ASUS_Eee_PC_Booth_at_TICC.jpg                                 | CC BY-SA 4.0                                                                   | Rico Shen                                                          | 2008-06-03                                              | 3648×2736 → 1600×1200（1.333） | 2008 年 COMPUTEX 台北國際會議中心華碩 Eee PC 展位，人群圍觀小筆電展示       | A（Eee PC 為台灣廠商在展上的代表作） |

備註：

- 2025／2026 四張的 URL 由 Commons 檔名取得，原檔名含中文與全形括號，Commons 檔案頁 URL 需 percent-encode；`image-ingest` 已把正確 source-url 產進輸出（§圖片來源 區才放連結，caption 只留純文字授權，見 EDITORIAL prettier 規則）。
- 2025 機櫃照（8154×4827）前景有官員側臉，主角是機櫃招牌 GB300 NVL72；正文用時 caption 注意別暗示官員背書任何廠商。
- 四張總統府照片檔案頁寫的是官方釋出，Commons 授權標示 CC BY 2.0（2025）／CC BY 4.0（2026）；署名依 Commons 填的作者欄。
- 本地比對：已用縮圖目視確認四張總統府照內容與 alt 一致（GB300 NVL72 招牌、藍色機器狗、和碩 Vera Rubin NVL72、ASUS 標誌展區）。
- `check-aspect.sh public/article-images/technology/computex-*.webp`：全部通過，無一張被切／補邊。

#### 3. 既有圖（沿用，不需重抓）

| 檔名                                | 授權／作者                   | 備註                 |
| ----------------------------------- | ---------------------------- | -------------------- |
| computex-nangang-floor-2011.webp    | Masaru Kamikura，CC BY 2.0   | hero（由協調者提供） |
| computex-nangang-exterior-2016.webp | NVIDIA Taiwan，CC BY 2.0     |                      |
| computex-nangang-floor-2015.webp    | NVIDIA Taiwan，**CC BY 2.0** | **已驗證**，見下     |
| computex-jensen-huang-2016.webp     | NVIDIA Taiwan，CC BY 2.0     |                      |
| stan-shih-taipei-it-month-2014.webp | Tony Tseng，CC BY 2.0        |                      |
| cebit-hannover-2005.webp            | Florian K，CC BY-SA 3.0      |                      |
| tsmc-fab-hsinchu-2009.webp          | PD                           |                      |

##### computex-nangang-floor-2015 驗證（檔案頁 HTML 與 API）

- 原始檔名：`Computex Taipei at Taipei Nangang Exhibition Center 20150602.jpg`
- 檔案頁：https://commons.wikimedia.org/wiki/File:Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg
- 作者：NVIDIA Taiwan（Flickr 帳號 nvidia-taiwan，來源 https://www.flickr.com/photos/nvidia-taiwan/19113730754）
- 授權逐字：「This image was originally posted to Flickr by NVIDIA Taiwan … It was reviewed on 21 May 2017 by FlickreviewR and was confirmed to be licensed under the terms of the cc-by-2.0.」；「This file is licensed under the Creative Commons Attribution 2.0 Generic license.」
- 拍攝日：2015-06-02 11:06:54；Commons 上傳（Solomon203）1000×667（原 EXIF 5760×3840，相機 Kurt.X.Tang，Flickr 帳號掛名 NVIDIA Taiwan）。本地 1000×667，比例 1.499。注意：寬僅 1000px，欄寬 726px 可撐滿但不宜放大。

#### 4. 影片

「確認方式」＝yt-dlp 讀該影片頁 metadata（channel／title／upload_date／duration）；官方性＝上傳頻道是否為該公司自己的官方頻道，或 computextaipei.com.tw 首頁連結的頻道（首頁連 `youtube.com/user/COMPUTEXtv`，解析為 channel UC2Xpmyo4BRGeHrKzL01Y57Q＝「COMPUTEX TAIPEI」）。

##### 可用（官方頻道，已確認）

| 影片 ID     | 頻道（channel URL）                            | 標題原文                                                                                                   | 上傳日     | 長度    | 用途建議／確認                                                                                                                                               |
| ----------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| wSp6AiNIrsY | NVIDIA（@NVIDIA）                              | NVIDIA GTC Taipei 2026 Keynote \| Full Replay                                                              | 協調者既有 | —       | oEmbed author=NVIDIA 確認                                                                                                                                    |
| pKXDVsWZmUU | NVIDIA（@NVIDIA）                              | NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2024                                                           | 協調者既有 | —       | oEmbed author=NVIDIA 確認                                                                                                                                    |
| iL2EJLJu5iw | COMPUTEX TAIPEI（UC2Xpmyo4BRGeHrKzL01Y57Q）    | Robots Take Over \| COMPUTEX 2026                                                                          | 2026-07-16 | 2:26    | 官方展會回顧，機器人主題；可配 robot-dog 圖                                                                                                                  |
| -K_1Duq8jAM | COMPUTEX TAIPEI（同上）                        | Robots Take Over \| COMPUTEX 2026 Highlights                                                               | 2026-10-01 | 0:31    | 短版（31 秒），較不適合內嵌                                                                                                                                  |
| 25n2MtIdsE4 | COMPUTEX TAIPEI（同上）                        | InnoVEX 2026 HIGHLIGHTS                                                                                    | 2026-08-13 | 2:22    | 補 InnoVEX 新創場景（Commons 無圖，影片補位）                                                                                                                |
| SJ-VzWpgQ5s | COMPUTEX TAIPEI（同上）                        | COMPUTEX 2026 CEO Keynote: Intel                                                                           | 2026-06-02 | 1:21:00 | 官方展會頻道上傳的 Intel keynote                                                                                                                             |
| BH6pg0LY8Fw | COMPUTEX TAIPEI（同上）                        | COMPUTEX 2026 CEO Keynote: Qualcomm                                                                        | 2026-06-01 | 1:23:29 | 官方展會頻道上傳的 Qualcomm keynote                                                                                                                          |
| 1h_zY377urU | Intel（UCk7SjrXVXAj8m8BLgzh6dGA，verified）    | Intel Computex Keynote 2026                                                                                | 2026-06-02 | 1:06:21 | Intel 官方頻道；另有近乎重複的 7HvrdXjdlU8（1:06:14，同頻道同標題）擇一                                                                                      |
| 814lxJUPkAw | Qualcomm（UCH6eZr6vbZ6Bx53TyuSzxrg，verified） | COMPUTEX 2026: Qualcomm CEO Cristiano Amon Keynote                                                         | 2026-06-03 | 47:00   | Qualcomm 官方頻道                                                                                                                                            |
| EIBeQecX0wc | TAITRA Global（UCya-fmUI_Gjr3I7oiDwkvRQ）      | COMPUTEX 2026 Opening Remarks \| AI Together \| The World's #1 AI & Tech Show \| 全球最大AI科技展 開幕致詞 | 2026-06-02 | 7:36    | 主辦單位 TAITRA（外貿協會）英文頻道；頻道名為 TAITRA Global，官方性依名稱＋主辦單位內容判斷，未在 computextaipei.com.tw 首頁見連結，屬「高度可信、第二優先」 |

##### 可能官方但未能獨立確認

| 影片 ID     | 頻道                                                                                                                                     | 標題                                                                         | 備註                                                                                                                                                                |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| e7z4HlcjGAE | COMPUTEX（UCjbplY3Y86PiA6aBmWA9wEg，與官方首頁連結的「COMPUTEX TAIPEI」是不同頻道，內容多為參展廠商 Featured Product／Best Choice 影片） | 【COMPUTEX 2026】Taiwan, the Center of Global Technology（2026-05-22，1:26） | 內容像主辦方宣傳片，但頻道不是首頁連結的那個；寫作前建議再確認是否同屬 TAITRA。JZ5p05VTiks（同頻道，Intel keynote 轉貼）、DMUQP9g9LKE（RISC-V Taipei Day 回顧）同理 |

##### 不採用／排除

- AMD COMPUTEX 2016 keynote：搜到的 qwhA5vo7WSM、qti1Ds_AVNU（"AMD Press Conference at Computex 2016 Part 1／2"）上傳者是 goldfries（個人頻道），**非官方**，不採。AMD 官方頻道（@AMD）的 channel 內搜尋「Computex 2016」「Computex」只出現 2021／2022／2024 回顧（如 MCi8jgALPYA「AMD at Computex 2024: AMD AI and High-Performance Computing with Dr. Lisa Su」、U5mCsC4NYLE 2022、gqAYMx34euU 2021），沒有 2016 keynote。若文章要 AMD，建議用 MCi8jgALPYA（AMD 官方頻道，2024，未逐項再讀頁面 metadata，使用前再驗）。
- 第三方轉播／評論（CNET、Reuters、ANI、CNA、PCMag、各 tech YouTuber、DIGITIMES、ROG Global 等）：不是展會或廠商官方頻道，不採。

#### 5. 找不到的東西（negative findings）

1. **InnoVEX 新創攤位**：Commons 無 InnoVEX 照片（Category:Innovex 是無關的汽車零件公司）；`Computex InnoVEX startup` 檔案搜尋 0 筆。補位：官方 YouTube 25n2MtIdsE4（InnoVEX 2026 HIGHLIGHTS）。
2. **國際買主洽談場景**：無洽談類照片。最接近：computex-twtc-buyers-2007（買主走道）、2007／2008 的 Buyer Registration 區照片（Rico Shen，CC BY-SA 3.0／4.0）、2025／2026 開幕式觀眾席（總統府照，國際貴賓鼓掌，未下載）。
3. **1980 年代松山機場旁外貿協會展覽館／世貿一館早期照片**：Commons 無 COMPUTEX 相關 1980s 檔；Category:Taipei Songshan Airport 有 1963 年子分類但非展覽館。世貿一館最早的 COMPUTEX 圖為 2001（VIA Gallery 攤位照）與 2004（本檔採用的中庭）。未查政府開放資料或國家檔案（超出本輪）。
4. **光華商場**：兩次 Commons 搜尋都被限流失敗，未得結果，標「未查完」。
5. **資訊月**：Commons 有完整 Category:Taipei IT Month 及 2007–2020 各年子分類，**未逐檔檢查**（既有 stan-shih-taipei-it-month-2014.webp 已涵蓋脈絡）。
6. **2020s 機器人／AI 機櫃**：除上列總統府照外，Commons 只有 2023–2025 Charbax／Geekerwan 等 YouTube 抽幀（CC BY 3.0，webm／png 截圖）與 4300streetcar 2025 零件特寫（CC BY 4.0，例如 Nvidia Jetson Orin NX on a motherboard Computex 2025.jpg，8256×5504，PCB 特寫；未採，Tier B 以下）。2024 分類只有影片抽幀，無乾淨現場照。2020、2021 年分類為空（疫情取消實體展）。
7. **2022 蔡總統開幕式子分類**：取檔名時被限流，未逐檔看；2022 展場有總統府釋出的 CC BY 2.0 攤位照（Gigabyte／Infineon／Innodisk，2048×1365），2023 有 Delta 攤位（總統府，CC BY 2.0），皆未下載（Tier B，非必要）。
8. **2007 世貿一館外觀**：`2007Computex Hall1 KeelungRoadSquare.jpg`（Peellden，CC BY-SA 3.0，1280×851）拍到信義區世貿一館基隆路入口與 101；若要世貿一館外觀可補，本輪未下載（已達 8 張上限）。
9. **COMPUTEX 45 週年專屬影片**：搜 `COMPUTEX 45th anniversary`／`45 years anniversary video TAITRA` 無官方頻道的 45 週年專片；最近的是 6ylGWs7OFZY「COMPUTEX 2026 : AI Together」（COMPUTEX TAIPEI 頻道，未讀頁面 metadata，使用前再驗）。
10. 2008 年 Commons 還有 Rico Shen 的 TWTC Hall 1 入口（`2008Computex Day2 TWTC Hall 1 Area B Entrance.jpg`，CC BY-SA 4.0，3648×2736）與 Bart Geesink 的 `Computex Taipei at TWTC Hall 1 20080604.jpg`（CC BY-SA 2.0，960×1280），以及 2007 Day5 結束後塞車（H.T. Yu，CC BY-SA 2.0）；皆未下載，列為備選。

#### 6. 授權標示提醒（給 Stage 4 §圖片來源）

- 作者署名一律照本檔「作者」欄；CC BY-SA 圖（2007、2008）文末標 license 並連到 Commons 檔案頁。
- 2004 圖：頁面標「Own work」，上傳者 CheNing101；署名用 CheNing101。
- 影片 inline 外連：優先 COMPUTEX TAIPEI 官方頻道與各公司官方頻道；不接受轉播與 UGC。

## 2026-12-02 完整事實查核（Full Mode，重寫後新版）

> 對象：重寫後的 `knowledge/Technology/Computex.md`（初稿 commit `e24c806c1e`）。FACTCHECK-PIPELINE Phase 1–6，A 級全列不抽樣。
> 執行：三名沒參與寫作的 Sonnet 查證員按段落分工（L1–126／L127–204／L205–文末＋圖片授權），每個原子以 curl 或內建瀏覽器 textContent 取原頁 grep；主 session 親驗高風險原子（NVIDIA 卸任與復任、童子賢無引號、2017 財訊未取得 URL）。
> 查證分寸照哲宇 2026-12-02 指示（§6.0）：實質錯誤判 ❌；不扭曲事實的敘事濃縮判 ✅／⚠️ 並另計。

### Audit Summary

| 段落                             | 原子    | ✅      | ⚠️     | ❌    | 🔴    | 👻    | 💬     |
| -------------------------------- | ------- | ------- | ------ | ----- | ----- | ----- | ------ |
| 查證員 1（frontmatter、L51–126） | 132     | 113     | 11     | 1     | 0     | 0     | 7      |
| 查證員 2（L127–204）             | 134     | 119     | 8      | 1     | 0     | 0     | 6      |
| 查證員 3（L205–文末、圖片）      | 88      | 78      | 2      | 1     | 0     | 0     | 7      |
| **合計**                         | **354** | **310** | **21** | **3** | **0** | **0** | **20** |

- **退回門檻（第一輪，修補前）**：（❌＋👻）／（原子 − 💬）＝ 3／334 ＝ **0.9%**，低於 10%。
- **實質錯誤**：❌ 3 個（宏碁 1976 掛錯頁、毛利率與十兆美元說成「同一個禮拜」、Tweakers 的採訪歸給 Tom's Hardware）；另有實質級 ⚠️（COMDEX 停辦缺「拉斯維加斯」限定、海外買主「一路增加」、「主辦方說歷來最大」歸屬、unsung heroes 範圍、2016「回溫」與家數下降不合、代工廠「擺出」實為展前預告等）。
- **措辭濃縮**：查證員 2 計 22 個、查證員 3 計 10 個（多數判 ✅，少數 ⚠️）；查證員 1 的 11 個 ⚠️ 混有措辭與實質，已全部逐條處置。措辭濃縮不計入錯誤率。
- 引語：全文「」內中文與英文逐字全數命中原頁。

### Phase 6 處置（全部就地修完）

- ❌ 宏碁 1976 → 改掛 [維基百科：宏碁](https://zh.wikipedia.org/zh-tw/%E5%AE%8F%E7%A2%81)（新增 [^59]），[^9] 描述刪掉頁面沒有的「1976 年創立宏碁」。
- ❌ 策展人筆記「同一個禮拜」→「同一年、同一座城」。
- ❌ AMD 下一代顯示卡 → 改寫為荷蘭媒體 Tweakers 在展場問板卡廠、Tom's Hardware 轉述，時程改「大約 2027 年下半年」；[^55] 描述改為 6 月 7 日轉述稿。
- ⚠️ 處置：30 秒概覽 COMDEX 2004、CeBIT 2018 寫明年份；COMDEX「拉斯維加斯的 COMDEX 從此沒有再辦」；「2000 年參展商還有 2,350 家」；CeBIT 32 年改掛 [^30]；海外買主「大致逐年增加」；1999「iThome 當時寫這是歷來規模最大」；unsung heroes 改指台灣許多科技廠；2016 改寫成「高層的注意力也比 AI 熱潮更早回來」；代工廠一律寫「預告要展示」；開場影片句改「聯合報記下」；蘇姿丰改「不在主題演講名單裡」並加掛 [^38]；tw-stat「四處場地」；IDC 8% 標明最嚴重情境；tw-bars 副標「一千五到一千八百家之間」。
- 腳註描述：[^1]、[^32]、[^33]、[^39]、[^42]、[^52]、[^55] 改成頁面實際內容。
- **黃仁勳職稱**：查證員 1 提出輝達 2026-11-23 復任，主 session 親驗後全文由「時任輝達執行長」改為「輝達執行長」（見 §3.A 更正）。
- 修補後閘門：rewrite-stage-4、rewrite-stage-3-5、全套 article-health 皆 hard=0 warn=0；opening-readability 通過；correction-meta 0。

### 推之前主 session 補驗（查證員查的是 e24c806c1e，之後的改動另外核對）

- curl 親驗外貿協會第一眼會看的原子，全部逐字命中：官網自述「係由經濟部結合民間工商團體成立之公益性財團法人」；大事記「1985年貿協加入合辦行列」「於松山機場航站大廈設立外銷產品展示中心」（1979）、「一度是世界上使用率第一的展覽館」、「可容納2,467個標準攤位」「臺灣第一座取得綠建築標章的展覽館」；黃志芳「成為史上規模最大的一屆展會」「全球AI解決方案中心」；官方新聞「從感測器、馬達、減速機到系統整合的完整產業鏈」「超過180家參展商」；背板「王記府城肉粽」「富霸王豬腳極品餐廳」。
- 新發現並修正 1 處歸屬：udn 9537914 是**經濟日報**編譯簡國帆的稿，正文「聯合報記下那天的開場影片」改為「經濟日報記下」。（主 session 自己在 Phase 6 加的字，查證員沒看過，屬本輪新增錯誤，已修。）
- 查證後新加的原子另驗：COMDEX「2000 年參展商還有 2,350 家」— 英文維基原句 2001 年主辦方預期「decline from 2,350 to 2,000」（前一年即 2000 年）✓；Tweakers「a Dutch publication present at Computex 2026, asked a few m[anufacturers]」✓；維基宏碁「成立1976年8月1日」✓。
- 2026 年兩張總統府照片親眼看過：招牌分別是 PEGATRON 加「NVIDIA VERA RUBIN NVL72」、ASUS，圖說成立。
- 查證員 1 四個較輕的 ⚠️ 也已處理：L87 圖說「中庭」改「展場」；L93「美國公共電視」改「美國電視節目」；L95「一年出貨」改「主機板出貨超過百萬片」；L106「南港與信義兩地」加掛 [^9]。
- `ARTICLE_HEALTH_NETWORK=1 --check=footnote-url`：hard 0，warn 3（BroadbandTVNews 307、EE Times Taiwan 逾時、Intel Newsroom 403）。三頁查證員都以瀏覽器讀到原文，屬網站擋自動化，不是死連結。
- **嚴格口徑錯誤率**：把查證員標為實質級的 ⚠️ 也算進去（查證員 1 的 L53 over-citing、L61 時序、L91、L99 歸屬、L120 範圍、L126，共 6 個；查證員 2 的 COMDEX 停辦限定 1 個）＝（3＋7）／334＝**3.0%**，仍低於 10%。另說明：查證員 3 的 88 個原子含延伸閱讀連結 6、圖片與影片 8 項。

### 仍存疑但沒改的項目

1. 「回到家感覺真好」是 NVIDIA 頻道上傳繁中字幕的措辭，英文原句沒人聽音檔確認；正文已改為引號外轉述，腳註交代字幕。
2. 外貿協會 1985 年加入：官網大事記一手確認；大事記同條標題寫「舉辦首屆」與內文矛盾，正文只依內文。
3. 上銀「首度」參展：四家報導加公司自述；往年紀錄查無，正文不寫「從未」。
4. [^10] 台北市電腦公會官網 https 對 curl 回 000，http 與 Wayback 可讀且命中。
5. 1999 年規模 iThome 912／1,922 與政大論文 907／1,927 差 5 家；文章與自己的腳註一致。
6. 嚴家淦：論文寫「嚴前總統」，全名為史實推定（1981 年在世的嚴姓前總統只有一位）。

### curation 判定

- 第一輪錯誤率 0.9%，低於 10% 退回門檻；❌ 3 個與全部 ⚠️（含推前補驗）已處置，沒有未處置的 ❌／🔴。
- 依任務指示轉 `curation: verified`、刪 `curationReason`、`lastVerified: 2026-12-02`；`lastHumanReview` 維持 false。
- verified 由 AI Full Mode 查證，人工審閱待哲宇（COMPUTEX 簡報線 2026-12-02 確認維持 `lastHumanReview: false`，article-health 的 WARN 照留；日後哲宇親自看過再改 true）。

### 查證員原始紀錄（verbatim）

#### 查證員 1

# COMPUTEX 事實查核 v1（查證員 1/3，Full Mode）

範圍：frontmatter title／description、第 51–126 行（開場、30 秒概覽、tw-timeline、松山與世貿、外銷實績、2013–2016 段與圖說）及所用腳註 [^1]–[^26]（另含 L61／description／timeline 用到的 [^27][^29][^44][^45]）。
查核日：2026-12-02。判定一律以腳註頁原文為準（curl／pdftotext／youtube_transcript_api／Commons API；中文頁以 NFKC 正規化後比對，PDF 空白已清）。未讀研究報告以外的 errata。

##### 一、腳註四維表

| 腳註  | URL_resolves                                         | source_real | desc_accurate                                   | claim_matches                                                                     | 讀法                                               | 原文怎麼說（逐字片段）                                                                                                                                          | 建議處置                                |
| ----- | ---------------------------------------------------- | ----------- | ----------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| [^1]  | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得全文                                      | 頁面「Published 1 June 2026…keynote at 11」，無「GTC」字樣；腳註描述的 Kampman 預告（沒有新顯示卡、重心在資料中心）亦在頁面                                     | 保留                                    |
| [^2]  | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「33個國家與地區、1,500家廠商…6,000」「6月2日至5日」「NVIDIA GTC Taipei 也將於6月1日至4日在…TICC舉行」；腳註描述「四個展館」＝南港 1、2 館、世貿 1 館、TICC，對 | 保留                                    |
| [^3]  | Y                                                    | Y           | Y                                               | Y                                                                                 | youtube_transcript_api 取 zh-Hant 人工字幕；oEmbed | 218.5s「回到家感覺真好」、220.2s「我帶著爸媽回家」；人工字幕（非自動）對                                                                                        | 保留                                    |
| [^4]  | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得（維基）                                  | 「1963年2月17日，黃仁勳於…臺北市出生，童年時隨家人遷至臺南」「1973年，黃仁勳九歲…送到美國」；「1993 年共同創辦輝達」亦在頁面                                    | 保留                                    |
| [^5]  | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「他的父母也在台下」「王記府城肉粽」「富霸王豬腳精品餐廳」                                                                                                      | 保留                                    |
| [^6]  | Y                                                    | Y           | Y                                               | 部分                                                                              | curl 取得                                          | 八家名單與「展示新一代AI伺服器平台」對；NVL72 名單不含仁寶；「整櫃」不在頁面；展前稿為預告                                                                      | 見 L53 ⚠️                               |
| [^7]  | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得（JSON 內嵌）                             | 「1979…松山機場航站大廈…外銷產品展示中心」「1985年貿協加入合辦行列」「一度是世界上使用率第一」「2008…2,467個標準攤位…第一座取得綠建築標章」                     | 保留                                    |
| [^8]  | Y                                                    | Y           | Y                                               | Y（本段全部命中，唯嚴家淦與宏碁不在頁）                                           | curl＋pdftotext，NFKC                              | 見原子表；嚴前總統只寫姓                                                                                                                                        | 保留；補嚴家淦、宏碁來源                |
| [^9]  | Y                                                    | Y           | N（描述稱含「施振榮 1976 年創立宏碁」，頁面無） | 部分（1982 40 家、1985 國際、第九屆亞洲第一世界第三 命中；嚴家淦、宏碁創立 查無） | curl 取得維基                                      | grep「1976」「創立」「創辦」「嚴家淦」皆無；宏碁只在廠商名單                                                                                                    | 刪描述裡的 1976 宏碁；L80「八年」補來源 |
| [^10] | Y（http 與 Wayback 通；https 我端 TLS 連線失敗 000） | Y           | Y                                               | Y                                                                                 | curl http 版                                       | 「1974年由15家會員立會，現有3100餘家企業會員」「在台雇用員工逾74萬人」「產值佔台灣ICT產業85%以上」                                                              | 保留；網址可改 http 以外的可連版本      |
| [^11] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「COMPUTEX TAIPEI 是…施振榮理事長任內開辦及命名，1985 年邀請外貿協會共同主辦」；發稿時間 2025/09/11                                                             | 保留                                    |
| [^12] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「係由經濟部結合民間工商團體成立之公益性財團法人」                                                                                                              | 保留                                    |
| [^13] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl＋archive.org 自動字幕 txt                     | 頁面描述僅 Mitac、Microtek、Tatung、Multitech；旁白細節在 autogenerated 字幕檔（自動語音，未人工校對，描述已誠實標示）                                          | 保留                                    |
| [^14] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 24 人、100 萬、1988 年 700 人、1990 年 50 億／百萬片／12 家分公司                                                                                               | 保留                                    |
| [^15] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「912家…1922個攤位，是歷來規模最大的一次…下午1點…200元」；無主辦方歸屬                                                                                          | L99 歸屬改寫                            |
| [^16] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「two-day…US$200 million」「three-day…one-on-one」                                                                                                              | 保留                                    |
| [^17] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「down 3.2 percent to 352.4 million」；頁面為 2016 年文，引 WSJ/IDC                                                                                             | 保留                                    |
| [^18] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 1,724／5,042／38,300／+1,800／1,800／5,400；「the decline of the desktop PC has hit the show」                                                                  | 保留                                    |
| [^19] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得（風傳媒轉載商周）                        | 全部引語命中                                                                                                                                                    | 保留                                    |
| [^20] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「頓時COMPUTEX失去了昔日光彩」；描述「人潮暴增七成」頁面為「暴增7成」                                                                                           | 保留                                    |
| [^21] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 1,702／5,072／超過38,550／1.6%／165 國                                                                                                                          | 保留                                    |
| [^22] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | Eric Chang、Nala Tsai、Sebastian Hsieh 引語全命中；unsung heroes 對象為 2,000 多家                                                                              | L120 微調                               |
| [^23] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「sprawling booth after booth of Vera Rubin NVL72 racks」；描述中 Alcorn B2B 轉向的說法只在標題，內文（付費牆外）未見展開                                       | 保留                                    |
| [^24] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 「debuted the world's first live public demonstration…"Zen"」，2016-05-31                                                                                       | 保留                                    |
| [^25] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得                                          | 1,602／5,009／23%／188／822／217 個新創／22 國                                                                                                                  | 保留                                    |
| [^26] | Y                                                    | Y           | Y                                               | Y                                                                                 | curl 取得（簡體原文）                              | 「提前一天在上海借CES Asia东风举办新品发布会…掏钱包下台北几乎是最贵的场地开发布会」                                                                             | 保留                                    |
| [^27] | Y                                                    | Y           | Y                                               | Y（description／L61 用）                                                          | curl 取得                                          | 「1979–2005」「In June 2004, COMDEX cancelled the 2004 exhibition」                                                                                             | 保留                                    |
| [^29] | Y                                                    | Y           | Y                                               | Y（description／L61 用）                                                          | curl 取得                                          | 「CeBIT would be canceled…This makes CeBIT 2018 the final event」                                                                                               | 保留                                    |
| [^44] | Y                                                    | Y           | Y                                               | Y（L61/L68 用）                                                                   | curl 取得                                          | 「首度採用雙展區模式…成為史上規模最大的一屆展會」                                                                                                               | 保留                                    |
| [^45] | Y                                                    | Y           | Y                                               | Y（L68 用）                                                                       | curl 取得                                          | 「今年重返世貿一館，首度設立AI機器人展區」「世貿展區集結超過180家參展商」                                                                                       | 保留                                    |

##### 二、原子表

| #   | 行號 | 類             | 原子                                                                                                                             | 腳註           | 判定 | 實質或措辭濃縮 | 原文逐字片段                                                                                                                                                                                                                                                                                                                            | 建議處置                                                                     |
| --- | ---- | -------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------- | ---- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---- |
| 1   | L2   | 機構/語意      | 標題：三大國際電腦展收了兩個（COMDEX、CeBIT），剩下的在台北                                                                      | [^27][^29][^8] | ✅   | —              | COMDEX「years_active 1979–2005」；CeBIT「CeBIT 2018 the final event」；論文「世界三大電腦展」（COMDEX／CeBIT／COMPUTEX）                                                                                                                                                                                                                | 保留                                                                         |
| 2   | L3   | 人名/時間      | 2026 年 6 月，時任輝達執行長黃仁勳在台北說回到家真好                                                                             | [^3]           | ✅   | —              | 字幕 218.5s「回到家感覺真好」；維基「任期 1993年4月5日—2026年11月12日」、2026-11-23 復任，「時任」指 6/1 當時，成立                                                                                                                                                                                                                     | 保留                                                                         |
| 3   | L3   | 物件           | 背板上印著肉粽店和豬腳店                                                                                                         | [^5]           | ✅   | —              | 「更出現了黃仁勳的美食愛店…「王記府城肉粽」、「富霸王豬腳精品餐廳」」                                                                                                                                                                                                                                                                   | 保留                                                                         |
| 4   | L3   | 時間/地點      | 1981 年松山機場旁的會員展                                                                                                        | [^8][^9]       | ✅   | —              | 論文「於同年 6/8~6/12 於貿協松山展館展出」；維基「在台北松山機場旁的外貿協會展覽館」                                                                                                                                                                                                                                                    | 保留                                                                         |
| 5   | L3   | 時間           | 1991 年起攤位按外銷實績分配                                                                                                      | [^8]           | ✅   | —              | 「1991年COMPUTEX TAIPEI改為純外銷展…改採用外銷實績分配攤位」                                                                                                                                                                                                                                                                            | 保留                                                                         |
| 6   | L3   | 動作           | 桌機退燒那幾年外商只派副總                                                                                                       | [^19]          | ✅   | —              | 「外商業者多半只派出副總裁階級應戰」                                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 7   | L3   | 機構/時間      | 美國 COMDEX、德國 CeBIT 先後收攤                                                                                                 | [^27][^29]     | ✅   | —              | COMDEX「In June 2004, COMDEX cancelled the 2004 exhibition」；CeBIT「This makes CeBIT 2018 the final event」                                                                                                                                                                                                                            | 保留                                                                         |
| 8   | L3   | 修辭           | 等 AI 伺服器和機器人零件成了世界搶的貨                                                                                           | —              | 💬   | —              | 評價語，無出處無反證                                                                                                                                                                                                                                                                                                                    | 留作觀點                                                                     |
| 9   | L3   | 時間/地點      | 2026 年展場擴成南港加世貿兩地                                                                                                    | [^44]          | ✅   | —              | 「今年COMPUTEX首度採用雙展區模式，除南港展覽館一、二館外，更重返世貿一館」                                                                                                                                                                                                                                                              | 保留                                                                         |
| 10  | L3   | 修辭           | 台北這場留下來，因為攤位後面那群做東西的台灣廠還在（結論句）                                                                     | —              | 💬   | —              | 論點句，無單一出處                                                                                                                                                                                                                                                                                                                      | 留作觀點                                                                     |
| 11  | L51  | 時間           | 2026 年 6 月 1 日上午，黃仁勳走上 GTC Taipei 舞台                                                                                | [^1][^3]       | ✅   | —              | Tom's「Published 1 June 2026…Monday morning prior to Jensen Huang’s keynote at 11」；字幕有「歡迎參加 GTC 台灣大會」                                                                                                                                                                                                                    | 保留（[^1] 頁面無「GTC」字樣，名稱由 [^3] 支持）                             |
| 12  | L51  | 機構           | 「時任輝達執行長」職稱                                                                                                           | [^3][^4]       | ✅   | —              | 維基：任期 2026-11-12 止、2026-11-23 復任；「時任」= 6/1 當時，成立。現在式讀者可能誤讀為已離任，可考慮加註                                                                                                                                                                                                                             | 保留（可選）                                                                 |
| 13  | L51  | 事件           | 輝達趁 COMPUTEX 那一週在台北自辦大會（GTC Taipei）                                                                               | [^2]           | ✅   | —              | 「NVIDIA GTC Taipei 也將於6月1日至4日在台北國際會議中心（TICC）舉行」                                                                                                                                                                                                                                                                   | 保留                                                                         |
| 14  | L51  | 動作           | 他的父母坐在台下                                                                                                                 | [^5][^3]       | ✅   | —              | 聯合「表示他的父母也在台下」；字幕 220.2s「我帶著爸媽回家 我爸媽在哪裡？」                                                                                                                                                                                                                                                              | 保留                                                                         |
| 15  | L51  | 引語(轉述)     | 開場沒多久說，回到家感覺真好                                                                                                     | [^3]           | ✅   | —              | 字幕（zh-Hant 人工）218.5s「回到家感覺真好」，開場第 218 秒、為第 7 條字幕                                                                                                                                                                                                                                                              | 保留                                                                         |
| 16  | L51  | 地點           | 他生在台北                                                                                                                       | [^4]           | ✅   | —              | 維基「1963年2月17日，黃仁勳於…臺北市出生」                                                                                                                                                                                                                                                                                              | 保留                                                                         |
| 17  | L51  | 地點           | 童年住過台南                                                                                                                     | [^4]           | ✅   | —              | 「童年時隨家人遷至臺南」（維基另載舉家遷曼谷約四年，文章略去，不算錯）                                                                                                                                                                                                                                                                  | 保留                                                                         |
| 18  | L51  | 時間           | 九歲那年去了美國                                                                                                                 | [^4]           | ✅   | —              | 「1973年，黃仁勳九歲…送到美國」                                                                                                                                                                                                                                                                                                         | 保留                                                                         |
| 19  | L51  | 物件           | 背板印著王記府城肉粽、富霸王豬腳這些店的名字                                                                                     | [^5]           | ✅   | 措辭濃縮       | 原文店名「富霸王豬腳精品餐廳」（同篇另處寫「極品餐廳」）；文章簡寫為「富霸王豬腳」，未加引號                                                                                                                                                                                                                                            | 保留                                                                         |
| 20  | L53  | 時間           | 隔天（6/2）COMPUTEX 開幕                                                                                                         | [^2]           | ✅   | —              | 「即將於6月2日至5日登場」                                                                                                                                                                                                                                                                                                               | 保留                                                                         |
| 21  | L53  | 地點           | 在南港展覽館和世貿一館開幕                                                                                                       | [^2]           | ✅   | 措辭濃縮       | 原文四個地點：「南港展覽館1、2館、世貿1館及台北國際會議中心」；文章只列兩處，省略不算錯                                                                                                                                                                                                                                                 | 保留                                                                         |
| 22  | L53  | 數字           | 展前公布規模：一千五百家廠商、六千個攤位                                                                                         | [^2]           | ✅   | —              | 「33個國家與地區、1,500家廠商…使用6,000」                                                                                                                                                                                                                                                                                               | 保留                                                                         |
| 23  | L53  | 機構/物件      | 鴻海、廣達、緯創、緯穎、和碩、英業達、仁寶、神達的展區立著整櫃 Vera Rubin NVL72 伺服器平台                                       | [^6]           | ⚠️   | 措辭濃縮       | [^6]（5/25 展前稿）八家名單出現於「展示新一代AI伺服器平台」；但「Vera Rubin NVL72」名單是「鴻海、廣達、和碩、緯穎、緯創、英業達、華碩、技嘉、神達等」，不含仁寶（仁寶只寫 AI 伺服器、液冷）；鴻海是展示「NVL72關鍵模組Compute Tray」，頁面無「整櫃」；展前稿是預告。「整櫃」對得上 [^23]（booth after booth of Vera Rubin NVL72 racks） | 改引 [^23] 補整櫃；仁寶移出 NVL72 名單或改「AI 伺服器平台」                  |
| 24  | L53  | 修辭           | 各國執行長每年六月飛來台北，要見的多半是這樣的廠                                                                                 | —              | 💬   | —              | 概括語無出處                                                                                                                                                                                                                                                                                                                            | 留作觀點                                                                     |
| 25  | L56  | 物件           | 嵌入影片：NVIDIA GTC Taipei 2026 Keynote                                                                                         | Full Replay    | [^3] | ✅             | —                                                                                                                                                                                                                                                                                                                                       | YouTube oEmbed：title「NVIDIA GTC Taipei 2026 Keynote                        | Full Replay」、author「NVIDIA」；上傳 2026-05-31 22:07 PT（= 6/1 台北） | 保留 |
| 26  | L59  | 事件           | 輝達自辦，在 COMPUTEX 開幕前一天登場（圖說）                                                                                     | [^2][^1]       | ✅   | —              | GTC 6/1 起、COMPUTEX 6/2 起                                                                                                                                                                                                                                                                                                             | 保留                                                                         |
| 27  | L61  | 時間/機構      | 1981 年台北市電腦公會在松山機場旁辦第一屆                                                                                        | [^8]           | ✅   | —              | 同前（6/8 松山展館）                                                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 28  | L61  | 時間/機構      | 1985 年外貿協會加入主辦                                                                                                          | [^7][^11]      | ✅   | —              | 貿協大事記「1985年貿協加入合辦行列」；公會稿「1985 年邀請外貿協會共同主辦」                                                                                                                                                                                                                                                             | 保留                                                                         |
| 29  | L61  | 時間           | 1991 年起攤位按外銷實績分配                                                                                                      | [^8]           | ✅   | —              | 同前                                                                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 30  | L61  | 事實           | 桌上型電腦退燒那幾年，外商只派副總來台北，停留時間不到前一年的一半                                                               | [^19]          | ✅   | —              | 「停留時間不到去年的一半」（2015 年）                                                                                                                                                                                                                                                                                                   | 保留                                                                         |
| 31  | L61  | 時間           | 2026 年擴成南港加世貿雙展區                                                                                                      | [^44]          | ✅   | —              | 同上                                                                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 32  | L61  | 歸屬           | 主辦方說，這是史上規模最大的一屆                                                                                                 | [^44]          | ✅   | —              | 外貿協會董事長黃志芳：「成為史上規模最大的一屆展會」                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 33  | L61  | 時序           | 同一段時間，美國的 COMDEX、德國的 CeBIT 先後收攤                                                                                 | [^27][^29]     | ⚠️   | 措辭濃縮       | COMDEX 2003/2004 取消（2005 Fall 落幕）、CeBIT 2018 停辦；本段前一句說的是 2012–2015 桌機退燒與 2026，COMDEX 早於、CeBIT 晚於那段，「同一段時間」只有放大成 1981–2026 整段才成立                                                                                                                                                        | 改「這四十多年間」或「先後」前加年份                                         |
| 34  | L61  | 修辭           | 台北這場留下來，因為攤位後面那群做東西的台灣廠還在                                                                               | —              | 💬   | —              | 論點句                                                                                                                                                                                                                                                                                                                                  | 留作觀點                                                                     |
| 35  | L65  | 語意           | 1981｜公會替起步中的中小企業辦展，讓他們向國際買主展示產品                                                                       | [^8][^9]       | ✅   | —              | 「為當年台灣正在發展中的電腦、資訊產業的中小企業而設，讓投入電腦產業的中小企業有機會向國際買主展露他們的資訊產品」                                                                                                                                                                                                                      | 保留                                                                         |
| 36  | L66  | 時間           | 1986｜搬進台北世貿                                                                                                               | [^8]           | ✅   | —              | 「COMPUTEX TAIPEI（6/8~6/14）舉行七天，場地移至台北世貿中心」（1986 欄）                                                                                                                                                                                                                                                                | 保留                                                                         |
| 37  | L66  | 引語           | 公會與貿協從此「綁在一塊」                                                                                                       | [^8]           | ✅   | —              | 張笠：「從這時候開始我們跟貿協就算是綁在一塊了」                                                                                                                                                                                                                                                                                        | 保留                                                                         |
| 38  | L67  | 時間           | 1991｜改成純外銷展，內銷移到另一個展                                                                                             | [^8]           | ✅   | —              | 「改為純外銷展，原內銷館移至8月電腦應用展」                                                                                                                                                                                                                                                                                             | 保留                                                                         |
| 39  | L68  | 時間/物件      | 2026｜重返世貿一館，南港加世貿雙展區，世貿一館首度設立 AI 機器人展區                                                             | [^45][^44]     | ✅   | —              | 「今年重返世貿一館，首度設立AI機器人展區」                                                                                                                                                                                                                                                                                              | 保留                                                                         |
| 40  | L69  | 出處           | 來源列：政大論文表 4-2（引台北市電腦公會會訊）                                                                                   | [^8]           | ✅   | —              | 論文「表4-2COMPUTEX Taipei的發展歷程…資料來源：TCA會訊；會員大會議事手冊…」                                                                                                                                                                                                                                                             | 保留                                                                         |
| 41  | L74  | 時間           | 1981 年 6 月 8 日第一屆開幕                                                                                                      | [^8]           | ✅   | —              | 「同年6/8~6/12於貿協松山展館展出」                                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 42  | L74  | 地點/機構      | 外貿協會 1979 年起在松山機場航站大廈經營外銷產品展示中心和短期展覽場                                                             | [^7]           | ✅   | 措辭濃縮       | 「1979 設立松山機場航廈外銷展示場：於松山機場航站大廈設立外銷產品展示中心、外銷市場及短期展覽場」（原文「設立」，文章「經營」）                                                                                                                                                                                                         | 保留                                                                         |
| 43  | L74  | 數字           | 五天展期、將近四萬名觀眾                                                                                                         | [^8][^9]       | ✅   | —              | 「展期5日，觀眾近4萬人」                                                                                                                                                                                                                                                                                                                | 保留                                                                         |
| 44  | L74  | 人名           | 卸任的前總統嚴家淦也到場參觀                                                                                                     | [^8][^9]       | ⚠️   | 措辭濃縮       | 論文只寫「當時嚴前總統曾親臨參觀」；[^8] 與 [^9] 全頁 grep「嚴家淦」0 筆。1981 年的「嚴前總統」確為嚴家淦（外部常識），名字不在腳註頁                                                                                                                                                                                                   | 改寫「前總統嚴家淦」並補一個載有全名的來源，或寫「嚴姓前總統」不宜；建議補源 |
| 45  | L76  | 數字           | 公會 1974 年由十五家會員立會                                                                                                     | [^8][^10]      | ✅   | —              | 公會官網「於1974年由15家會員立會」                                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 46  | L76  | 數字           | 今天 3,100 多家企業會員                                                                                                          | [^10]          | ✅   | —              | 「現有3100餘家企業會員」（https 版本我端連線失敗，改取 http 與 Wayback 兩版皆命中）                                                                                                                                                                                                                                                     | 保留                                                                         |
| 47  | L76  | 數字           | 在台雇用員工超過 74 萬人                                                                                                         | [^10]          | ✅   | —              | 「在台雇用員工逾74萬人」                                                                                                                                                                                                                                                                                                                | 保留                                                                         |
| 48  | L76  | 引語           | 「大中型主機到微電腦PC時代、個人電腦區域網路到網際網路時代、智慧手持裝置到行動商務時代、物聯網人工智慧到深度學習及生成式AI時代」 | [^10]          | ✅   | —              | 「歷經大中型主機到微電腦PC時代、個人電腦區域網路到網際網路時代、智慧手持裝置到行動商務時代、物聯網人工智慧到深度學習及生成式AI時代的多項挑戰」                                                                                                                                                                                          | 保留                                                                         |
| 49  | L76  | 語意           | 第一屆定位：替起步中的中小企業辦展，向國際買主展露產品                                                                           | [^8]           | ✅   | —              | 同 L65                                                                                                                                                                                                                                                                                                                                  | 保留                                                                         |
| 50  | L78  | 人名           | 張笠，公會負責 COMPUTEX 的副總幹事，在政大論文訪談                                                                               | [^8]           | ✅   | —              | 「台北市電腦商業同業公會負責COMPUTEX的張笠副總幹事說」                                                                                                                                                                                                                                                                                  | 保留                                                                         |
| 51  | L78  | 引語           | 「我們是商會，很自然的大家都想做生意」                                                                                           | [^8]           | ✅   | —              | 「我們是商會，很自然的大家都想做生意，在1981年那個時代…」                                                                                                                                                                                                                                                                               | 保留                                                                         |
| 52  | L78  | 語意           | Apple II、IBM PC 剛出來，廠商靠做 PC 和主機板切進時髦領域，大家想找做生意的場合                                                  | [^8]           | ✅   | 措辭濃縮       | 「Apple2、IBM PC剛出來，台灣廠商因為藉著PC、主機板，有機會切入到一個很時髦的領域，所以大家當然很希望找到一個做生意的場合」                                                                                                                                                                                                              | 保留                                                                         |
| 53  | L78  | 引語           | 「剛開始的時候就只是會員之間把照片拿出來展，根本沒有分所謂的外銷、內銷」                                                         | [^8]           | ✅   | —              | 「剛開始的時候就只是會員之間把照片拿出來展，根本沒有分所謂的外銷、內銷」（PDF 字元「來」為相容字 U+F92D，NFKC 後逐字相符）                                                                                                                                                                                                              | 保留                                                                         |
| 54  | L78  | 數字           | 1982 年第二屆參展廠商 40 家                                                                                                      | [^9]           | ✅   | —              | 維基「第二屆(1982年6月8日─6月12日)…參展廠商達40家」                                                                                                                                                                                                                                                                                     | 保留                                                                         |
| 55  | L80  | 時間/動作      | 1984 年理事長施振榮主持理監事聯席會，英文名定為 COMPUTEX TAIPEI，中文仍叫台北市電腦展                                            | [^8]           | ✅   | —              | 「4月2日施振榮主持TCA第四屆第二次理監事聯席會…當年由施理事長正式將本展英文命名為「COMPUTEX TAIPEI」，中文名稱為「台北市電腦展」」                                                                                                                                                                                                       | 保留                                                                         |
| 56  | L80  | 時間/人名      | 那時他創立宏碁已經八年（1976→1984）                                                                                              | [^9]           | ❌   | 實質           | [^9] 維基「台北國際電腦展」頁 grep「1976」「創立」「創辦」：宏碁只出現在廠商名單；[^8] 論文亦無。腳註描述宣稱該頁載「施振榮 1976 年創立宏碁」，頁面查無（over-citing）。事實本身為真：維基「宏碁」「成立 1976年8月1日、創辦人施振榮」，1984−1976＝8                                                                                     | 補來源（宏碁維基頁或宏碁官網）並把 [^9] 描述中的「1976 年創立宏碁」刪掉      |
| 57  | L80  | 時間/機構      | 1985 年中文名改成「台北國際電腦展」，外貿協會加入主辦                                                                            | [^7][^11][^9]  | ✅   | —              | 貿協「舉辦首屆台北國際電腦展(COMPUTEX)…1985年貿協加入合辦行列」；維基「1985年…正式冠上「國際」之名」                                                                                                                                                                                                                                    | 保留                                                                         |
| 58  | L80  | 引語           | 「由經濟部結合民間工商團體成立之公益性財團法人」                                                                                 | [^12]          | ✅   | —              | 「係由經濟部結合民間工商團體成立之公益性財團法人」                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 59  | L80  | 事實           | 貿協手上有展館，也有專門辦展的部門                                                                                               | [^12][^8]      | ✅   | —              | 「營運…台北世界貿易中心」；論文「展覽業務處」                                                                                                                                                                                                                                                                                           | 保留                                                                         |
| 60  | L82  | 數字           | 1984 年 143 家廠商、298 個攤位                                                                                                   | [^8]           | ✅   | —              | 「當屆規模為143家廠商參展，使用298個攤位」                                                                                                                                                                                                                                                                                              | 保留                                                                         |
| 61  | L82  | 數字           | 七天展期近十萬人，前三天憑參觀證入場，約 1,500 位海外人士                                                                        | [^8]           | ✅   | —              | 「展期為5/28~6/3計七天，近十萬人參觀，前三日憑參觀證入場，海外人士約1500人」                                                                                                                                                                                                                                                            | 保留                                                                         |
| 62  | L82  | 數字           | 1985 年第五屆 172 家、425 個攤位，海外買主 554 名                                                                                | [^8]           | ✅   | —              | 「172家廠商參展，使用425個攤位，海外買主554名」                                                                                                                                                                                                                                                                                         | 保留                                                                         |
| 63  | L82  | 語意           | 會後檢討寫著：內銷和外銷的展品應該分開                                                                                           | [^8]           | ✅   | 措辭濃縮       | 原文「會後注意到內外銷展品應區分」，未加引號                                                                                                                                                                                                                                                                                            | 保留                                                                         |
| 64  | L84  | 時間           | 1986 年從松山搬進剛完工的台北世貿                                                                                                | [^8][^7]       | ✅   | —              | 論文「場地移至台北世貿中心」；貿協「1986年台北世界貿易中心完工」                                                                                                                                                                                                                                                                        | 保留                                                                         |
| 65  | L84  | 語意           | 貿協大事記形容這座展館一度是世界上使用率第一                                                                                     | [^7]           | ✅   | —              | 「一度是世界上使用率第一的展覽館」                                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 66  | L84  | 引語           | 「必須要跟擁有展覽館的貿協做一個更緊密的結合，所以從這時候開始我們跟貿協就算是綁在一塊了」                                       | [^8]           | ✅   | —              | 「必須要跟擁有展覽館的貿協做一個更緊密的結合，所以從這時候開始我們跟貿協就算是綁在一塊了」                                                                                                                                                                                                                                              | 保留                                                                         |
| 67  | L84  | 數字           | 公會海外拓銷服務群約 30 名、貿協展覽業務處十幾位同仁組成專案團隊                                                                 | [^8]           | ✅   | —              | 「海外拓銷服務群」約30名同仁…「展覽業務處」約十幾位同仁                                                                                                                                                                                                                                                                                 | 保留                                                                         |
| 68  | L84  | 引語           | 「我們就是一年就以這個展為主。」                                                                                                 | [^8]           | ✅   | —              | 「但是我們就是一年就以這個展為主。」（文章取後半句）                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 69  | L84  | 數字           | 貿協展覽處一年辦一、二十檔專業展                                                                                                 | [^8]           | ✅   | —              | 「負責一年一、二十檔的台北專業展」                                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 70  | L87  | 時間/地點      | 圖說：2004 年 6 月的台北世貿中心中庭；1986 年起這棟樓是主場                                                                      | [^9]           | ⚠️   | 措辭濃縮       | Commons 描述「2004 Computex Taipei in Taipei World Trade Center」，拍攝 2004-06；「中庭、多層迴廊」是看圖敘述，描述頁無此詞。「1986 年起固定在此展出」維基有                                                                                                                                                                            | 保留，圖說可寫「世貿中心展場」                                               |
| 71  | L87  | 來源           | 圖說：CheNing101／CC BY 2.5                                                                                                      | —              | ✅   | —              | Commons 檔案頁 Credit「CheNing101」、License「CC BY 2.5」                                                                                                                                                                                                                                                                               | 保留                                                                         |
| 72  | L91  | 數字           | 1986 年第一次開放民眾買票；廠商 220、攤位 556、國外買主 1,900                                                                    | [^8]           | ✅   | —              | 「另開始開放一般民眾購票參觀，有220家廠商參展，使用556個攤位…國外買主1900人」                                                                                                                                                                                                                                                           | 保留                                                                         |
| 73  | L91  | 數字           | 隔年廠商 471 家、1,201 個攤位，軟體區移出另辦軟體展                                                                              | [^8]           | ✅   | —              | 「有471家廠商參展，使用1201個攤位」；「將原COMPUTEX軟體展區移出獨立辦展」                                                                                                                                                                                                                                                               | 保留                                                                         |
| 74  | L91  | 數字           | 海外買主此後一路增加，到 2006 年 30,275 人                                                                                       | [^8]           | ⚠️   | 措辭濃縮       | 2006「海外買主30,275人」命中。但序列有下降：2001 23,306→2002 23,111→2003 22,250（SARS）→2004 26,222；「一路增加」不精確                                                                                                                                                                                                                 | 改「大致增加」或加「SARS 那年例外」                                          |
| 75  | L93  | 時間/機構      | 1987 年播出的一集美國公共電視節目《Computer Chronicles》                                                                         | [^13]          | ⚠️   | 措辭濃縮       | archive.org 頁：「Originally broadcast in 1987. Copyright 1987 Stewart Cheifet Productions」；頁面無「公共電視/PBS」字樣（外部常識為 PBS 節目）                                                                                                                                                                                         | 可保留；要嚴格就補 PBS 來源                                                  |
| 76  | L93  | 機構           | 拜訪宏碁（當時 Multitech）、神達、全友、大同，並看 Computex                                                                      | [^13]          | ✅   | —              | 「Mitac, Microtek, Tatung, and Multitech (now Acer)…Computex」（神達=Mitac、全友=Microtek 為中文名對譯）                                                                                                                                                                                                                                | 保留                                                                         |
| 77  | L93  | 語意           | 旁白：幾十個小攤位、陌生牌子，買主想貼什麼品牌自己挑                                                                             | [^13]          | ✅   | 措辭濃縮       | autogenerated 字幕：「featured dozens of small booths with intriguing products and names」「most American buyers wouldn't recognize the local brand names」「buyers are free to choose any name they like」（「陌生」為轉述）                                                                                                           | 保留                                                                         |
| 78  | L95  | 數字           | 旭青 1982 年資本額 100 萬元、24 名員工起家                                                                                       | [^14]          | ✅   | —              | 「1982年2月正式成立的旭青企業，資本額100萬元，員工24人」                                                                                                                                                                                                                                                                                | 保留                                                                         |
| 79  | L95  | 語意           | 轉做 Apple II 與 IBM PC 相容主機板                                                                                               | [^14]          | ✅   | 措辭濃縮       | 頁面：Apple II 主機板與電玩主機板七八成雷同、可解庫存；後「轉進IBM PC相容主機板事業」                                                                                                                                                                                                                                                   | 保留                                                                         |
| 80  | L95  | 數字           | 1988 年員工超過 700 人                                                                                                           | [^14]          | ✅   | —              | 「到1988年超過700人」                                                                                                                                                                                                                                                                                                                   | 保留                                                                         |
| 81  | L95  | 數字           | 1990 年營業額破 50 億元、主機板出貨超過百萬片                                                                                    | [^14]          | ✅   | —              | 「1990年營業額衝破50億元，主機板出貨量超過百萬片」                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 82  | L95  | 數字           | 12 家分公司                                                                                                                      | [^14]          | ✅   | —              | 「1990年，旭青全球有12家分公司」                                                                                                                                                                                                                                                                                                        | 保留                                                                         |
| 83  | L95  | 數字           | 24 人的小廠，八年後「一年」出貨超過百萬片                                                                                        | [^14]          | ⚠️   | 措辭濃縮       | 原文「出貨量超過百萬片」，未說是當年或累計；1982→1990=八年成立                                                                                                                                                                                                                                                                          | 「一年」改「出貨量」                                                         |
| 84  | L97  | 數字           | 1988 年國外買主 4,260 人                                                                                                         | [^8]           | ✅   | —              | 「國外買主4260人」                                                                                                                                                                                                                                                                                                                      | 保留                                                                         |
| 85  | L97  | 事實           | 1989 年攤位開始不夠分                                                                                                            | [^8]           | ✅   | —              | 「攤位供應出現不足」（1989 欄）                                                                                                                                                                                                                                                                                                         | 保留                                                                         |
| 86  | L97  | 數字           | 1990 年拆兩館：世貿國際館、松山內銷館；850 家、2,139 攤位、海外買主 6,520、13 萬人次                                             | [^8]           | ✅   | —              | 「分國際館(台北世貿)及內銷館(松山展館)展出，共有850家廠商參展，使用2139個攤位…13萬人參觀，海外買主6520人」                                                                                                                                                                                                                              | 保留                                                                         |
| 87  | L97  | 時間           | 1991 年起純外銷展，內銷館移到 8 月另辦電腦應用展，攤位改按外銷實績分配                                                           | [^8]           | ✅   | —              | 「改為純外銷展，原內銷館移至8月電腦應用展(CGSHOW改名)，改採用外銷實績分配攤位」                                                                                                                                                                                                                                                         | 保留                                                                         |
| 88  | L99  | 修辭           | 這條規則把每個攤位變成一張成績單；站在攤位後面的是要接海外訂單的工廠                                                             | —              | 💬   | —              | 詮釋句（規則本身見上列 ✅）                                                                                                                                                                                                                                                                                                             | 留作觀點                                                                     |
| 89  | L99  | 數字           | 1999 年第 19 屆，912 家廠商、1,922 個攤位                                                                                        | [^15]          | ✅   | 措辭濃縮       | iThome「第19屆…912家國內外廠商…1922個攤位」。注意：政大論文 1999 欄寫 907 家、1,927 攤位，兩源不同，文章與腳註一致                                                                                                                                                                                                                      | 保留；可加「iThome 當年報導」                                                |
| 90  | L99  | 歸屬           | 主辦方說是歷來規模最大                                                                                                           | [^15]          | ⚠️   | 措辭濃縮       | iThome 寫「是歷來規模最大的一次」，未註明出自主辦方；全文也無「主辦」說的字樣                                                                                                                                                                                                                                                           | 刪「主辦方說」或改「報導說」                                                 |
| 91  | L99  | 數字           | 一般民眾每天下午 1 點起買票入場，門票 200 元                                                                                     | [^15]          | ✅   | —              | 「每天下午1點開始，民眾可購票入場觀展，門票定價200元」                                                                                                                                                                                                                                                                                  | 保留                                                                         |
| 92  | L101 | 時間           | 2002 年起國內上下游專業人士可展前申請入場                                                                                        | [^8]           | ✅   | —              | 「開放國內上下游專業人士及IPO…展前申請入場」（2002 欄）                                                                                                                                                                                                                                                                                 | 保留                                                                         |
| 93  | L101 | 時間/數字      | 2003 年 SARS，展期延到 9 月，仍有 1,228 家廠商                                                                                   | [^8][^9]       | ✅   | —              | 「因SARS延後到9月舉辦…有1,228家廠商參展」                                                                                                                                                                                                                                                                                               | 保留                                                                         |
| 94  | L101 | 引語           | 2005 年第一天被規劃成「買主日」                                                                                                  | [^8]           | ✅   | —              | 「首次將第一天規劃成「買主日」」                                                                                                                                                                                                                                                                                                        | 保留                                                                         |
| 95  | L104 | 時間/地點      | 圖說：2007 年 COMPUTEX 第二天，世貿一館走道，拖行李箱的參觀者                                                                    | —              | ✅   | 措辭濃縮       | Commons 描述「2007 COMPUTEX Taipei: Hall 1 2F H Area」，檔名 Day2，Created 2007.6.6；「拖行李箱」為看圖敘述                                                                                                                                                                                                                             | 保留                                                                         |
| 96  | L106 | 數字/機構      | 2008 年貿協辦兩天採購洽談會，帶出約 2 億美元                                                                                     | [^16]          | ✅   | —              | 「a two-day procurement fair…business opportunities that generated US$200 million」                                                                                                                                                                                                                                                     | 保留                                                                         |
| 97  | L106 | 數字           | 2009 年擴成三天，一對一洽談                                                                                                      | [^16]          | ✅   | —              | 「three-day procurement fair…on a one-on-one basis」                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 98  | L106 | 數字           | 南港展覽館一館 2008 年啟用，可容 2,467 個標準攤位                                                                                | [^7]           | ✅   | —              | 「啟用台北南港國際展覽館1館…可容納2,467個標準攤位」                                                                                                                                                                                                                                                                                     | 保留                                                                         |
| 99  | L106 | 語意           | 展場從此分散在南港與信義兩地                                                                                                     | [^7]           | ⚠️   | 措辭濃縮       | [^7] 只說南港一館啟用；COMPUTEX 2008 增用南港一館見維基「2008年增加了台北南港展覽館1館擴大展出」，但該句未綁 [^9]                                                                                                                                                                                                                       | 補 [^9]                                                                      |
| 100 | L106 | 語意           | 貿協：全台第一座大型專業化展覽館、第一座綠建築標章展覽館                                                                         | [^7]           | ✅   | —              | 「為全臺首座大型專業化展覽館…也是臺灣第一座取得綠建築標章的展覽館」                                                                                                                                                                                                                                                                     | 保留                                                                         |
| 101 | L109 | 語意           | 1987 年那集節目拍到的攤位多半掛著外國觀眾沒聽過的牌子                                                                            | [^13]          | ✅   | 措辭濃縮       | 「most American buyers wouldn't recognize the local brand names」「many booths featured less famous manufacturers」                                                                                                                                                                                                                     | 保留                                                                         |
| 102 | L109 | 數字           | 三十九年後（1987→2026）                                                                                                          | —              | ✅   | —              | 算術 2026−1987=39                                                                                                                                                                                                                                                                                                                       | 保留                                                                         |
| 103 | L109 | 修辭           | 這是 COMPUTEX 從第一天就有的本性…用另一種方式把同一件事印在牆上                                                                  | —              | 💬   | —              | 策展詮釋                                                                                                                                                                                                                                                                                                                                | 留作觀點                                                                     |
| 104 | L112 | 時間/地點/物件 | 圖說：2008 年 COMPUTEX 台北國際會議中心華碩 Eee PC 展位                                                                          | —              | ✅   | —              | Commons「2008 COMPUTEX Taipei: Eee PC Display at Taipei International Convention Center」2008-06-03                                                                                                                                                                                                                                     | 保留                                                                         |
| 105 | L116 | 數字           | 2012 年全球 PC 出貨年減 3.2%，剩 3.524 億台                                                                                      | [^17]          | ✅   | —              | 「Global shipments of PCs for all of 2012 were down 3.2 percent to 352.4 million, IDC said」                                                                                                                                                                                                                                            | 保留                                                                         |
| 106 | L116 | 數字           | 2013 年廠商由約 1,800 降到 1,724；攤位由約 5,400 降到 5,042                                                                      | [^18]          | ✅   | —              | 「1,724 exhibitors occupied 5,042 booths…compared to 1,800 exhibitors and about 5,400 booths at the 2012 event」                                                                                                                                                                                                                        | 保留                                                                         |
| 107 | L116 | 數字           | 國際訪客 38,300 人，比前一年多 1,800                                                                                             | [^18]          | ✅   | —              | 「The number of international visitors was 38,300, a rise of 1,800 on Computex 2012」                                                                                                                                                                                                                                                   | 保留                                                                         |
| 108 | L116 | 引語           | 《Computerworld》：「the decline of the desktop PC has hit the show」                                                            | [^18]          | ✅   | —              | 「…but the decline of the desktop PC has hit the show」                                                                                                                                                                                                                                                                                 | 保留                                                                         |
| 109 | L116 | 語意           | 做 PC 零組件與桌機的公司通常是展場最大最顯眼的參展商之一                                                                         | [^18]          | ✅   | —              | 「typically among some of the largest and most prominent exhibitors」                                                                                                                                                                                                                                                                   | 保留                                                                         |
| 110 | L118 | 時間/事件      | 2015 年 CES 首度到上海辦亞洲展，排在 COMPUTEX 開幕前一週                                                                         | [^19]          | ✅   | —              | 「就在台北電腦展開幕的前一週，全球最大消費性電子展(CES)，首度移師中國上海舉辦亞洲分展」                                                                                                                                                                                                                                                 | 保留                                                                         |
| 111 | L118 | 機構           | 《商業週刊》那年寫（風傳媒轉載，2015-06-09）                                                                                     | [^19]          | ✅   | —              | 頁面「2015-06-09 23:00 商業周刊」                                                                                                                                                                                                                                                                                                       | 保留                                                                         |
| 112 | L118 | 引語           | 「外商業者多半只派出副總裁階級應戰」                                                                                             | [^19]          | ✅   | —              | 「外商業者多半只派出副總裁階級應戰」                                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 113 | L118 | 引語           | 「停留時間不到去年的一半」                                                                                                       | [^19]          | ✅   | —              | 「其實停留時間不到去年的一半」                                                                                                                                                                                                                                                                                                          | 保留                                                                         |
| 114 | L118 | 引語           | 「該談的生意，上禮拜在上海就談好了」                                                                                             | [^19]          | ✅   | —              | 「該談的生意，上禮拜在上海就談好了」                                                                                                                                                                                                                                                                                                    | 保留                                                                         |
| 115 | L118 | 引語           | 台北電腦展「卻顯得冷清」；跟上海熱鬧的車聯網話題比                                                                               | [^19]          | ✅   | —              | 「相較於在上海炒得沸沸揚揚的車聯網議題，緊接著登場的台北電腦展，卻顯得冷清」                                                                                                                                                                                                                                                            | 保留                                                                         |
| 116 | L118 | 引語/時間      | 九年後中央社回頭寫這一年，用的詞是「頓時COMPUTEX失去了昔日光彩」                                                                 | [^20]          | ✅   | 措辭濃縮       | CNA 2024-06-08「2015年是COMPUTEX的轉捩點…頓時COMPUTEX失去了昔日光彩」；CNA 歸因是英特爾 CPU 不在 COMPUTEX 發表、AMD GPU 選在 E3，並非 CES 上海，文章只引詞，不謊稱同因                                                                                                                                                                  | 保留                                                                         |
| 117 | L120 | 數字           | 2015 年 1,702 家廠商、5,072 個攤位                                                                                               | [^21]          | ✅   | —              | 「這次Computex總共有1,702家公司，他們設置了5,072個攤位」                                                                                                                                                                                                                                                                                | 保留                                                                         |
| 118 | L120 | 數字           | 國際買主 38,550 人，比前一年多 1.6%                                                                                              | [^21]          | ✅   | 措辭濃縮       | 「共有超過38,550名國際買家來訪，比2014年成長1.6%」（原文「超過」，文章省略）                                                                                                                                                                                                                                                            | 保留                                                                         |
| 119 | L120 | 算術           | 攤位數跟兩年前差不多（5,072 vs 2013 的 5,042）                                                                                   | [^21][^18]     | ✅   | —              | 5,072−5,042=30                                                                                                                                                                                                                                                                                                                          | 保留                                                                         |
| 120 | L120 | 數字           | 這 1,702 家裡大約一千家是台灣的中小企業                                                                                          | [^22]          | ✅   | —              | 「ranging from the largest domestic and international firms…to some 1,000 small- and medium-sized firms (SMEs) from Taiwan's sprawling tech sector」                                                                                                                                                                                    | 保留                                                                         |
| 121 | L120 | 機構           | 《Taiwan Business TOPICS》為台灣美國商會刊物                                                                                     | [^22]          | ✅   | —              | topics.amcham.com.tw（AmCham Taiwan 刊物）                                                                                                                                                                                                                                                                                              | 保留                                                                         |
| 122 | L120 | 引語           | 記者形容這些廠是做連接線、PC 電源、感測器的「unsung heroes」                                                                     | [^22]          | ⚠️   | 措辭濃縮       | 原文「Taiwan is home to over 2,000 companies in the tech sector. Many of them are unsung heroes manufacturing…cables to connect with the cloud, power supplies for PCs, and sensors」：形容對象是全台 2,000 多家科技廠中的「Many of them」，不是專指那一千家參展中小企業                                                                | 改「台灣兩千多家科技廠裡不少」                                               |
| 123 | L122 | 人名/引語      | Acrosser（車用電子）行銷人員 Eric Chang：「This year is very good」                                                              | [^22]          | ✅   | —              | 「"This year is very good," said Eric Chang, marketing specialist with Taiwanese vehicle electronics maker Acrosser Technology」                                                                                                                                                                                                        | 保留                                                                         |
| 124 | L122 | 人名/引語      | Avexir（電競零組件與配件）Nala Tsai：生意「is better than last year」                                                            | [^22]          | ✅   | —              | 「Nala Tsai, product and marketing specialist for Avexir…concurred that business "is better than last year."」                                                                                                                                                                                                                          | 保留                                                                         |
| 125 | L124 | 人名/引語      | All Best Electronics 的 Sebastian Hsieh：「The cloud is good for us」「People need higher speed, and we provide the cables.」    | [^22]          | ✅   | —              | 「"The cloud is good for us," said Hsieh. "People need higher speed, and we provide the cables."」                                                                                                                                                                                                                                      | 保留                                                                         |
| 126 | L124 | 語意           | 線材賣給台灣和中國的代工廠，最後裝進 Amazon、Google 等品牌的機器                                                                 | [^22]          | ✅   | —              | 「for sale to the contract manufacturers in Taiwan and China that are building the systems ordered by global brands such as Amazon and Google」                                                                                                                                                                                         | 保留                                                                         |
| 127 | L126 | 時間/事件      | 十一年後，雲端機房要的整櫃伺服器成了展場的主角                                                                                   | [^23]          | ✅   | —              | Tom's Day 4「booth after sprawling booth of Vera Rubin NVL72 racks」；2015→2026=11                                                                                                                                                                                                                                                      | 保留                                                                         |
| 128 | L126 | 修辭           | Hsieh 那句話說得早                                                                                                               | —              | 💬   | —              | 詮釋句                                                                                                                                                                                                                                                                                                                                  | 留作觀點                                                                     |
| 129 | L126 | 語意           | 回溫也比 AI 熱潮早來（2016 年）                                                                                                  | [^25][^24]     | ⚠️   | 措辭濃縮       | [^25] 的 2016 數字 1,602 家、5,009 攤位，低於 2015 的 1,702 家、5,072 攤位，並未回升；支持「回溫」的只有 23% 首度參展、822 場洽談與 AMD 發表，且無前一年對照                                                                                                                                                                            | 改「有轉機的跡象」或補 2015 對照；別用「回溫」配下降的家數                   |
| 130 | L126 | 事件/時間      | 2016 年 AMD 在 COMPUTEX 第一次公開展示全新 Zen 處理器架構                                                                        | [^24]          | ✅   | —              | 「AMD debuted the world's first live public demonstration of its revolutionary x86 "Zen" processor core architecture」（2016-05-31 新聞稿）                                                                                                                                                                                             | 保留                                                                         |
| 131 | L126 | 數字           | 2016：1,602 家、5,009 攤位、23% 首度參展、188 家國外大買主洽談 822 場                                                            | [^25]          | ✅   | 措辭濃縮       | 「1,602 家國內外廠商使用近 5,009 攤位…首度參展的廠商比率達到23%…188 家國外重量級買主與國內參展商舉辦 822 場洽談」                                                                                                                                                                                                                       | 保留                                                                         |
| 132 | L126 | 歸屬/語意      | 愛范兒 2016：國際大牌不會提前一天去上海 CES Asia 發新品，華碩、NVIDIA、戴爾、微軟願意花錢包下台北幾乎最貴的場地開發表會          | [^26]          | ✅   | —              | 「你不会看到有国际大牌会提前一天在上海借CES Asia东风举办新品发布会，但华硕、NVIDIA、戴尔和微软等厂商却愿意在COMPUTEX期间掏钱包下台北几乎是最贵的场地开发布会」（簡體→繁體轉換）                                                                                                                                                         | 保留                                                                         |

##### 三、小計

- 原子數：132
- ✅ 113　⚠️ 11　❌ 1　🔴 0　👻 0　💬 7
- ❌ 中：實質 1、措辭濃縮 0（措辭濃縮不應判 ❌，故為 0）
- ❌＋👻 比例（分母扣 💬）：1/125 = 0.8%（門檻 10%，未觸發退回）

###### ❌ 清單

- L80 那時他創立宏碁已經八年（1976→1984）：[^9] 維基「台北國際電腦展」頁 grep「1976」「創立」「創辦」：宏碁只出現在廠商名單；[^8] 論文亦無。腳註描述宣稱該頁載「施振榮 1976 年創立宏碁」，頁面查無（over-citing）。事實本身為真：維基「宏碁」「成立 1976年8月1日、創辦人施振榮」，1984−1976＝8

###### ⚠️ 清單（建議微調，非錯誤）

- L53 鴻海、廣達、緯創、緯穎、和碩、英業達、仁寶、神達的展區立著整櫃 Vera Rubin NVL72 伺服器平台：改引 [^23] 補整櫃；仁寶移出 NVL72 名單或改「AI 伺服器平台」
- L61 同一段時間，美國的 COMDEX、德國的 CeBIT 先後收攤：改「這四十多年間」或「先後」前加年份
- L74 卸任的前總統嚴家淦也到場參觀：改寫「前總統嚴家淦」並補一個載有全名的來源，或寫「嚴姓前總統」不宜；建議補源
- L87 圖說：2004 年 6 月的台北世貿中心中庭；1986 年起這棟樓是主場：保留，圖說可寫「世貿中心展場」
- L91 海外買主此後一路增加，到 2006 年 30,275 人：改「大致增加」或加「SARS 那年例外」
- L93 1987 年播出的一集美國公共電視節目《Computer Chronicles》：可保留；要嚴格就補 PBS 來源
- L95 24 人的小廠，八年後「一年」出貨超過百萬片：「一年」改「出貨量」
- L99 主辦方說是歷來規模最大：刪「主辦方說」或改「報導說」
- L106 展場從此分散在南港與信義兩地：補 [^9]
- L120 記者形容這些廠是做連接線、PC 電源、感測器的「unsung heroes」：改「台灣兩千多家科技廠裡不少」
- L126 回溫也比 AI 熱潮早來（2016 年）：改「有轉機的跡象」或補 2015 對照；別用「回溫」配下降的家數

###### 備註

- 本範圍內所有引號內中文（張笠三段、公會官網、貿協自介、商周／中央社）與英文（Computerworld、Acrosser、Avexir、All Best）逐字對上原頁，無改寫引語、無 third-person flip。
- 政大論文 PDF 的「來」字為相容字（U+F92D），NFKC 後逐字相符。
- 跨源差異（文章與其腳註一致，不算錯）：1999 年政大論文 907 家／1,927 攤位，iThome 912／1,922；2015 年 iThome／貿協 38,550 買主、165 國，Taiwan Business TOPICS 寫 39,130 國際訪客、162 國。若文章想並陳可加註。
- [^10] 公會官網 https 連線在我端 TLS 失敗（curl 000），http 與 Wayback 皆 200 且命中；請在發佈前用瀏覽器確認 https 對讀者可達。
- 現在式檢查：「時任輝達執行長」6/1 當時成立，維基載黃仁勳 2026-11-12 離任、11-23 復任；若文章以現況讀者為準，可考慮不用「時任」。

#### 查證員 2

# Computex.md 第 127–204 行事實查核（查證員 2/3，Full Mode）

> 範圍：L127–204（tw-bars、COMDEX 與 CeBIT 段、輝達與疫情到 2024–2026 段、上銀段、圖說、策展人筆記、Robots Take Over 影片 caption）及其腳註 [^2][^5][^6][^8][^9][^18][^20][^25][^27]–[^50]（[^19] 為 L140 圖說借用）。
> 方法：每頁 curl -sL -A Mozilla/5.0 取回，轉純文字 grep（含全形半形、千分位）；PDF 用 pdftotext；curl 被擋的三頁（[^30] Sucuri 挑戰、[^35] HTTP/2 錯誤、[^41] Akamai 403）改用內建瀏覽器，取 document.body.textContent；Commons 以 API extmetadata 驗圖說；YouTube 用 oEmbed。判定一律以腳註頁原文為準，未讀研究報告以外的結論。
> 分寸：實質錯（數字、年份、歸屬、引語、時序、over-citing）判 ❌；敘事濃縮判 ✅／⚠️ 並標「措辭濃縮」。Y\* = curl 不通但以瀏覽器開到原文。

##### 一、腳註四維表（URL_resolves / source_real / desc_accurate / claim_matches）

| 腳註  | URL_resolves | source_real | desc_accurate | claim_matches | 讀法                                                                                 | 原文怎麼說（逐字片段）                                                                                                                                  | 建議處置                                                                                                           |
| ----- | ------------ | ----------- | ------------- | ------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [^2]  | Y            | Y           | Y             | Y             | curl 200，頁面文字                                                                   | 33國1500家科技廠商…使用6,000個展位                                                                                                                      | 保留                                                                                                               |
| [^5]  | Y            | Y           | Y             | ⚠️            | curl 200                                                                             | 影片播放了…的影像，「台北就是這一切的起點」（頁面沒說是畫面字幕）                                                                                       | 正文「打出的字」改措辭                                                                                             |
| [^6]  | Y            | Y           | Y             | ⚠️            | curl 200                                                                             | 5/25 展前稿：「也將端出各式邊緣AI產品」；鴻海「展示NVIDIA Vera Rubin NVL72關鍵模組Compute Tray」                                                        | 正文「擺出」「整櫃」比展前稿強，改措辭                                                                             |
| [^8]  | Y            | Y           | Y             | Y             | curl 取得 PDF，pdftotext                                                             | 十一月到 COMDEX Fall 看趨勢、三月到 CeBIT 找應用、六月到 COMPUTEX 買產品；表 4-2 數字全吻合                                                             | 保留                                                                                                               |
| [^9]  | Y            | Y           | ⚠️            | Y             | curl 200，頁面文字                                                                   | 第九屆（1989年6月6日─6月12日）；躍升為世界第三、亞洲第一                                                                                                | 描述寫「施振榮 1976 年創立宏碁」，頁面 grep 1976 為 0 筆，刪該句描述（不影響正文）                                 |
| [^18] | Y            | Y           | Y             | Y             | curl 200                                                                             | 1,724 exhibitors occupied 5,042 booths … 1,800 exhibitors and about 5,400 booths at the 2012 event                                                      | 保留                                                                                                               |
| [^19] | Y            | Y           | —             | Y             | curl 200（L140 圖說借用，屬他人範圍腳註）                                            | 外商業者多半只派出副總裁階級應戰…停留時間不到去年的一半                                                                                                 | 圖說維持或補 [^19]                                                                                                 |
| [^20] | Y            | Y           | Y             | Y             | curl 200                                                                             | 人潮暴增7成；季辛格；雲達、技嘉、鴻佰；「很爭氣」；梁次震；CES                                                                                          | 保留                                                                                                               |
| [^25] | Y            | Y           | Y             | Y             | curl 200                                                                             | 總計共有 1,602 家國內外廠商使用近 5,009 攤位                                                                                                            | 保留                                                                                                               |
| [^27] | Y            | Y           | Y             | Y             | curl 200，頁面文字                                                                   | 225,000 (1996, peak)；2000 IBM/Apple/Compaq；invitation-only suites；500 exhibitors and 40,000 visitors                                                 | 保留；正文「最盛時兩千三百家」「從此沒有再辦」兩處需改（見原子表）                                                 |
| [^28] | Y            | Y           | Y             | Y             | curl 200；可見文字被付費牆擋，全文在頁內 JSON，grep postponement 命中                | Show organizer MediaLive International Inc. described the cancellation as a "postponement"…the next show would be in November 2005                      | 保留                                                                                                               |
| [^29] | Y            | Y           | Y             | ⚠️            | curl 200                                                                             | 1986 起獨立；peak attendance of 850,000；On 28 November 2018, Deutsche Messe AG announced；頁面無「32」                                                 | 「32 年」改綁 [^30]                                                                                                |
| [^30] | Y\*          | Y           | Y             | Y             | curl 回 307＋Sucuri JS 挑戰頁，改用內建瀏覽器 textContent 讀全文                     | discontinued after 32 years. This year’s event was the last…declining exhibitor and visitor numbers                                                     | 保留                                                                                                               |
| [^31] | Y            | Y           | Y             | Y             | curl 200                                                                             | 最輕鬆的理事長；大約7成收入來自會展；結構性改變；各縣市其實都有電腦公會；1500家廠商、4500個展位、將近5萬名國際買主                                      | 保留                                                                                                               |
| [^32] | Y            | Y           | ⚠️            | Y             | curl 200                                                                             | blog 日期 May 28, 2023；“We’re back”；first live keynote since the pandemic                                                                             | 描述寫「5 月 29 日」，頁面日期是 May 28，改「2023 年 5 月」                                                        |
| [^33] | Y            | Y           | ⚠️            | Y             | curl 200                                                                             | 黃仁勳2日晚間在台大綜合體育館發表演講…「台灣是無名的英雄，卻是世界的支柱」；頁面時間 2024/06/04                                                         | 描述「6 月 2 日報導」，頁面刊於 6/4（演講為 6/2），改「演講 6 月 2 日」                                            |
| [^34] | Y            | Y           | Y             | Y             | curl 200                                                                             | 類似「Intel Inside」…小角落…從未有過包下整棟場館…要求展區名稱必須冠上AI                                                                                 | 保留                                                                                                               |
| [^35] | Y\*          | Y           | Y             | Y             | curl 失敗（HTTP/2 framing 錯誤 rc=92，--http1.1 亦 000），改用內建瀏覽器 textContent | 其中AI伺服器的生產組裝代工更已佔全球九成                                                                                                                | 保留                                                                                                               |
| [^36] | Y            | Y           | Y             | Y             | curl 200（付費牆，僅標題與副標可讀）                                                 | [Opinion] Tech execs aren't joining the parade for the glam. They're in Taipei to impress partners and curry favor with those who determine their fate. | 保留；正文只引副標，吻合                                                                                           |
| [^37] | Y            | Y           | Y             | Y             | curl 200                                                                             | The supply chain we created for Vera Rubin is twice as large as Grace Blackwell；where it all begins                                                    | 保留                                                                                                               |
| [^38] | Y            | Y           | Y             | Y             | curl 200                                                                             | CEO Keynote四場…高通Cristiano Amon、Intel陳立武、Marvell的Matt Murphy、恩智浦(NXP)；睽違7年再度使用世貿一館                                             | 保留                                                                                                               |
| [^39] | Y            | Y           | ⚠️            | Y             | curl 200                                                                             | 四位CEO Keynote主講者和論壇近30位講者所屬企業市值加總，規模高達十兆美元                                                                                 | 描述「不含輝達自辦的 GTC Taipei」頁面無此句（頁面反而說 GTC 可納入廣義 COMPUTEX 效應、論壇講者含輝達），刪該句描述 |
| [^40] | Y            | Y           | Y             | Y             | curl 200                                                                             | 主題演講將於6月1日下午在南港展覽館2館7樓登場                                                                                                            | 保留                                                                                                               |
| [^41] | Y\*          | Y           | Y             | Y             | curl 403（Akamai），改用內建瀏覽器開頁成功                                           | Lip-Bu explained how compute must be reinvented beyond the socket to rackscale systems                                                                  | 保留                                                                                                               |
| [^42] | Y            | Y           | ⚠️            | ⚠️            | curl 200                                                                             | 昨日來台…今日宣布…投資超過100億美元；全頁沒有「主題演講」                                                                                               | 描述與正文「沒有主題演講」頁面都沒有；正文改綁 [^38]（名單不含蘇姿丰）                                             |
| [^43] | Y            | Y           | Y             | Y             | curl 200                                                                             | 去年第四季毛利率5.62%…廣達…毛利率6.33%                                                                                                                  | 保留                                                                                                               |
| [^44] | Y            | Y           | Y             | Y             | curl 200                                                                             | 今年COMPUTEX首度採用雙展區模式…成為史上規模最大的一屆展會                                                                                               | 保留                                                                                                               |
| [^45] | Y            | Y           | Y             | Y             | curl 200                                                                             | 發布日期 2026/05/31；從感測器、馬達、減速機到系統整合的完整產業鏈業者                                                                                   | 保留                                                                                                               |
| [^46] | Y            | Y           | Y             | Y             | curl 200                                                                             | 2013.04.15；成立於1989年，全球第三大精密滾珠螺桿及線性傳動元件廠                                                                                        | 保留                                                                                                               |
| [^47] | Y            | Y           | Y             | Y             | curl 200                                                                             | 雙臂八軸物流機器人；行星式滾柱螺桿；占比從前年7％提高至10％…12％；完整技術布局                                                                          | 保留；「封閉式場域」只在 [^49]                                                                                     |
| [^48] | Y            | Y           | Y             | Y             | curl 200                                                                             | 以「AI要落地，要看HIWIN」為訴求                                                                                                                         | 保留                                                                                                               |
| [^49] | Y            | Y           | Y             | Y             | curl 200                                                                             | 雙手搬運 60 公斤；臂長可達 2.5 米；「封閉式場域」；2 到 3 年                                                                                            | 保留                                                                                                               |
| [^50] | Y            | Y           | Y             | Y             | curl 200                                                                             | 與高通在大型面板級封裝（FOPLP）設備上強強聯手；頁面 2026/06/05                                                                                          | 保留                                                                                                               |

##### 二、原子表（全列，不抽樣）

| #   | 行號 | 類        | 原子                                                                                                                                                                       | 腳註              | 判定 | 實質或措辭濃縮 | 原文逐字片段                                                                                                                                                                                                                                            | 建議處置                                                               |
| --- | ---- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | L129 | 數字      | 標題「長到十二倍」（143→1,724）                                                                                                                                            | [^8][^18]         | ✅   | —              | 政大表 4-2：143 家廠商（1984）；Computerworld：1,724 exhibitors；1724/143=12.06                                                                                                                                                                         | 保留                                                                   |
| 2   | L129 | 數字      | 「之後停在一千五到一千七百家」                                                                                                                                             | [^18][^25][^2]    | ⚠️   | 措辭濃縮       | 2013=1,724、2015=1,702（[^21]）、2016=1,602、2026=1,500；2013 已略超 1,700，且 2012 約 1,800（Computerworld「1,800 exhibitors」）                                                                                                                       | 改「一千五到一千八百家」或「一千五百到一千七百多家」                   |
| 3   | L130 | 數字      | 1984｜143 家                                                                                                                                                               | [^8]              | ✅   | —              | 當屆規模為 143 家廠商參展，使用 298 個攤位                                                                                                                                                                                                              | 保留                                                                   |
| 4   | L131 | 數字      | 1990｜850 家                                                                                                                                                               | [^8]              | ✅   | —              | 共有 850 家廠商參展，使用 2139 個攤位                                                                                                                                                                                                                   | 保留                                                                   |
| 5   | L132 | 數字      | 2000｜1,030 家                                                                                                                                                             | [^8]              | ✅   | —              | COMPUTEX TAIPEI（6/5~6/9）有 1,030 家廠商參展，使用 2,151 個攤位                                                                                                                                                                                        | 保留                                                                   |
| 6   | L133 | 數字      | 2013｜1,724 家                                                                                                                                                             | [^18]             | ✅   | —              | A total of 1,724 exhibitors occupied 5,042 booths                                                                                                                                                                                                       | 保留                                                                   |
| 7   | L134 | 數字      | 2016｜1,602 家                                                                                                                                                             | [^25]             | ✅   | —              | 總計共有 1,602 家國內外廠商使用近 5,009 攤位                                                                                                                                                                                                            | 保留                                                                   |
| 8   | L135 | 數字      | 2026｜1,500 家（展前數）                                                                                                                                                   | [^2]              | ✅   | —              | 今年將有來自33個國家與地區、1,500家廠商齊聚南港、信義雙展區共同展出，使用6,000個展位                                                                                                                                                                    | 保留                                                                   |
| 9   | L136 | 機構/來源 | 來源「政大論文表 4-2（引台北市電腦公會會訊）」                                                                                                                             | [^8]              | ✅   | —              | 表 4-2 COMPUTEX Taipei 的發展歷程；資料來源：TCA 會訊；會員大會議事手冊；理監事會議事手冊；本研究整理                                                                                                                                                   | 保留                                                                   |
| 10  | L136 | 機構/來源 | 來源「Computerworld 2013」                                                                                                                                                 | [^18]             | ✅   | —              | Computex 2013 attendance flat over 2012 – Computerworld（Jun 10, 2013）                                                                                                                                                                                 | 保留                                                                   |
| 11  | L136 | 機構/來源 | 來源「科技新報 2016」                                                                                                                                                      | [^25]             | ✅   | —              | 頁面為外貿協會閉幕稿內容（1,602 家）                                                                                                                                                                                                                    | 保留                                                                   |
| 12  | L136 | 機構/來源 | 來源「經濟日報 2026」                                                                                                                                                      | [^2]              | ✅   | —              | 33國1500家科技廠商齊聚COMPUTEX 2026｜經濟日報                                                                                                                                                                                                           | 保留                                                                   |
| 13  | L140 | 時間      | 2015 年 6 月 2 日                                                                                                                                                          | Commons           | ✅   | —              | DateTimeOriginal 2015-06-02 11:06:54；描述「2015台北國際電腦展，台北南港展覽館展場」                                                                                                                                                                    | 保留                                                                   |
| 14  | L140 | 地點      | 南港展覽館展場                                                                                                                                                             | Commons           | ✅   | —              | 台北南港展覽館展場                                                                                                                                                                                                                                      | 保留                                                                   |
| 15  | L140 | 動作      | 「外商高層這一年待得短，攤位照樣開」                                                                                                                                       | [^19]（圖說未標） | ✅   | 措辭濃縮       | 外商業者多半只派出副總裁階級應戰……雖然照樣登台造勢，但其實停留時間不到去年的一半（風傳媒轉載商業周刊）                                                                                                                                                  | 保留；圖說不帶腳註，來源在 L118 的 [^19]                               |
| 16  | L140 | 物件      | Photo: NVIDIA Taiwan／CC BY 2.0                                                                                                                                            | Commons           | ✅   | —              | Artist: NVIDIA Taiwan；LicenseShortName: CC BY 2.0                                                                                                                                                                                                      | 保留                                                                   |
| 17  | L142 | 標題      | H2「拉斯維加斯和漢諾威的大展收攤了」                                                                                                                                       | [^27][^30]        | ✅   | 措辭濃縮       | COMDEX 2003 後取消；CeBIT 2018 停辦                                                                                                                                                                                                                     | 保留                                                                   |
| 18  | L144 | 時間      | 1989 年第九屆                                                                                                                                                              | [^9]              | ✅   | —              | 第九屆（1989年6月6日─6月12日）                                                                                                                                                                                                                          | 保留                                                                   |
| 19  | L144 | 引語/排名 | 「亞洲第一、世界第三」                                                                                                                                                     | [^9]              | ✅   | —              | 躍升為世界第三、亞洲第一的電腦展；此展覽在本屆已爬升到世界第三的排名，僅次於德國漢諾威 CeBIT 展                                                                                                                                                         | 保留                                                                   |
| 20  | L144 | 機構      | 前面只有漢諾威 CeBIT 與拉斯維加斯 COMDEX                                                                                                                                   | [^9]              | ✅   | —              | 僅次於 德國 漢諾威 CeBIT 展、（頁面後接 COMDEX）；政大 [^8]：「COMPUTEX 已經成為僅次於德國漢諾威 CeBIT 展之外的全球第二大」另有第二說                                                                                                                   | 保留；注意政大頁另有「全球第二大」的後期說法，與 1989 的「第三」不衝突 |
| 21  | L144 | 引語/共識 | 十一月 COMDEX Fall 看趨勢、三月 CeBIT 找應用、六月 COMPUTEX 買產品                                                                                                         | [^8]              | ✅   | —              | 十一月到 COMDEX Fall 看趨勢、三月到 CeBIT 找應用、六月到 COMPUTEX 買產品的共同認知                                                                                                                                                                      | 保留                                                                   |
| 22  | L146 | 時間/地點 | COMDEX 1979 年在拉斯維加斯起家                                                                                                                                             | [^27]             | ✅   | —              | each November from 1979 to 2003 … The first COMDEX was held in 1979 at the MGM Grand                                                                                                                                                                    | 保留                                                                   |
| 23  | L146 | 數字      | 1996 年巔峰 22.5 萬人參觀                                                                                                                                                  | [^27]             | ✅   | —              | attendance: 225,000 (1996, peak)                                                                                                                                                                                                                        | 保留                                                                   |
| 24  | L146 | 數字      | 最盛時參展商超過兩千三百家                                                                                                                                                 | [^27]             | ⚠️   | 措辭濃縮       | 頁面只有 2001 預估「from 2,350 to 2,000」（2,350 是 2000 年數字），沒有標「peak」；1996 年巔峰與 2,350 非同年                                                                                                                                           | 改「2000 年約 2,350 家」或刪「最盛時」                                 |
| 25  | L146 | 動作      | 2000 年 IBM、Apple、Compaq 退出                                                                                                                                            | [^27]             | ✅   | —              | In 2000, major companies such as IBM, Apple, and Compaq … decided to discontinue their involvement with COMDEX                                                                                                                                          | 保留                                                                   |
| 26  | L146 | 動作      | 九一一後大廠改在飯店開邀請制套房                                                                                                                                           | [^27]             | ✅   | —              | set up invitation-only suites in various Las Vegas hotels                                                                                                                                                                                               | 保留                                                                   |
| 27  | L146 | 數字      | 2003 年最後一屆 500 家廠商、4 萬人                                                                                                                                         | [^27]             | ✅   | —              | The last Las Vegas show in November 2003 attracted only 500 exhibitors and 40,000 visitors                                                                                                                                                              | 保留（頁面限定「Las Vegas」）                                          |
| 28  | L146 | 時間/機構 | 2004 年 6 月，主辦單位 MediaLive 取消當年的展                                                                                                                              | [^27][^28]        | ✅   | —              | Show organizer MediaLive International Inc. described the cancellation…；Wikipedia：In June 2004, COMDEX cancelled the 2004 exhibition                                                                                                                  | 保留                                                                   |
| 29  | L146 | 引語      | 英文字 postponement（延期）                                                                                                                                                | [^28]             | ✅   | —              | described the cancellation as a "postponement" and said it had formed an advisory board…next show would be in November 2005                                                                                                                             | 保留                                                                   |
| 30  | L146 | 動作      | 「這個展從此沒有再辦」                                                                                                                                                     | [^27][^28]        | ⚠️   | 實質           | Tampa 稿：「The company said the next show would be in November 2005」；Wikipedia：國際版 COMDEX 辦到 2005（Greece 2005-11-18~20），COMDEXvirtual 2010、2011 仍辦；政大 [^8]：「最終在 2005 年 COMDEX Fall 走入歷史」。拉斯維加斯主展 2003 後確實未再辦 | 加限定：「拉斯維加斯的主展從此沒有再辦」                               |
| 31  | L148 | 時間      | CeBIT 1986 年從漢諾威工業展獨立                                                                                                                                            | [^29]             | ✅   | —              | it was given a separate trade show starting in 1986                                                                                                                                                                                                     | 保留                                                                   |
| 32  | L148 | 數字      | 巔峰一屆 85 萬人參觀                                                                                                                                                       | [^29]             | ✅   | —              | a peak attendance of 850,000 visitors during the dot-com boom                                                                                                                                                                                           | 保留                                                                   |
| 33  | L148 | 時間/機構 | 2018 年 11 月 28 日 Deutsche Messe 宣布停辦                                                                                                                                | [^29][^30]        | ✅   | —              | On 28 November 2018, Deutsche Messe AG announced…；BTVN 稿頭「November 28, 2018」                                                                                                                                                                       | 保留                                                                   |
| 34  | L148 | 引語      | （declining exhibitor and visitor numbers）                                                                                                                                | [^30]             | ✅   | —              | struggling with declining exhibitor and visitor numbers in the past years                                                                                                                                                                               | 保留                                                                   |
| 35  | L148 | 引語      | 「This year's event was the last」                                                                                                                                         | [^30]             | ✅   | —              | This year’s event was the last, as Deutsche Messe AG announced in Hanover.（彎引號）                                                                                                                                                                    | 保留                                                                   |
| 36  | L148 | 數字      | 「前後一共辦了 32 年」                                                                                                                                                     | [^29]             | ⚠️   | 措辭濃縮       | 32 years 只在 [^30]：「will be discontinued after 32 years」；[^29] 頁面沒有「32」（1986–2018 以屆數算是 33 屆）                                                                                                                                        | 改綁 [^30]                                                             |
| 37  | L151 | 時間/攝影 | CeBIT 戶外廣場 2005 年 3 月攝；Florian K；CC BY-SA 3.0                                                                                                                     | Commons           | ✅   | —              | File:Cebit Hannover 2004.JPG：Artist Florian K；CC BY-SA 3.0；DateTimeOriginal 2005-03-16；描述「Cebit 2005, Hannover」（檔名寫 2004 但中繼資料與畫面橫幅 CeBIT 2005 一致）                                                                             | 保留                                                                   |
| 38  | L151 | 時間      | 「這個展在 2018 年宣布停辦」                                                                                                                                               | [^29][^30]        | ✅   | —              | 同 L148                                                                                                                                                                                                                                                 | 保留                                                                   |
| 39  | L154 | 動作      | 「COMPUTEX 從 1991 年起把攤位交給外銷做得最多的廠」                                                                                                                        | [^8]              | ✅   | 措辭濃縮       | 1991 年：COMPUTEX TAIPEI 改為純外銷展……改採用外銷實績分配攤位                                                                                                                                                                                           | 保留；「最多」為濃縮                                                   |
| 40  | L154 | 時間      | 2026 輝達自辦 GTC Taipei，同一週、地點台北                                                                                                                                 | [^2][^38]         | ✅   | —              | NVIDIA GTC Taipei 於 6 月 1 日至 4 日同期；周邊活動輝達年度GTC，移師TICC舉辦                                                                                                                                                                            | 保留                                                                   |
| 41  | L154 | 評價      | COMDEX 大廠「名字自己就會把人吸過去」、代工廠「需要一個買主一定會來的地方」                                                                                                | —                 | 💬   | —              | 推論句，無出處亦無反證                                                                                                                                                                                                                                  | 保留作觀點                                                             |
| 42  | L156 | 標題      | H2「輝達從前只在夥伴的攤位裡占一個角落」                                                                                                                                   | [^34]             | ✅   | 措辭濃縮       | 在合作廠商的攤位中設立一個小角落                                                                                                                                                                                                                        | 保留                                                                   |
| 43  | L158 | 動作      | 疫情那幾年展覽辦不成、COMPUTEX 改線上                                                                                                                                      | [^31]             | ✅   | —              | 幾乎所以展覽都沒法舉辦……台北國際電腦展……迅速啟動B計畫，既然實體不能辦……那就改辦線上                                                                                                                                                                     | 保留                                                                   |
| 44  | L158 | 人名/職稱 | 2024 年時任台北市電腦公會理事長、友達董事長彭双浪                                                                                                                          | [^31]             | ✅   | —              | 台北市電腦公會理事長暨友達董事長彭双浪接受中央社獨家專訪（113年4月21日）                                                                                                                                                                                | 保留（「時任」對 2024）                                                |
| 45  | L158 | 引語      | 「最輕鬆的理事長」（2020 疫情第一年）                                                                                                                                      | [^31]             | ✅   | —              | 2020年初就碰到新冠疫情，第1年幾乎沒事幹……自己是「最輕鬆的理事長」                                                                                                                                                                                       | 保留                                                                   |
| 46  | L158 | 數字      | 公會約七成收入來自會展                                                                                                                                                     | [^31]             | ✅   | —              | 當時TCA有大約7成收入來自會展事業                                                                                                                                                                                                                        | 保留                                                                   |
| 47  | L158 | 動作      | 展一停可能連薪水都發不出來                                                                                                                                                 | [^31]             | ✅   | —              | 這麼大的組織，可能連薪水都發不出來                                                                                                                                                                                                                      | 保留                                                                   |
| 48  | L158 | 引語      | 「因為疫情，整個潛力被逼出來，反而為TCA帶來結構性改變。」                                                                                                                  | [^31]             | ✅   | —              | 彭双浪說，「因為疫情，整個潛力被逼出來，反而為TCA帶來結構性改變。」                                                                                                                                                                                     | 保留（逐字相符）                                                       |
| 49  | L158 | 引語      | 一位退休電腦業總經理：「各縣市其實都有電腦公會，台北市電腦公會原本只是其中之一」                                                                                           | [^31]             | ✅   | —              | 一位已退休的電腦業總經理表示，「各縣市其實都有電腦公會，台北市電腦公會原本只是其中之一」                                                                                                                                                                | 保留（逐字相符）                                                       |
| 50  | L160 | 時間      | 2023 年 5 月                                                                                                                                                               | [^32]             | ✅   | —              | NVIDIA 部落格日期 May 28, 2023（台北演講當地為 5/29）                                                                                                                                                                                                   | 保留；見腳註 [^32] 描述日期                                            |
| 51  | L160 | 人名/職稱 | 輝達創辦人黃仁勳                                                                                                                                                           | [^32]             | ✅   | —              | NVIDIA founder and CEO Jensen Huang                                                                                                                                                                                                                     | 保留（「創辦人」不受 2026-11-12 卸任影響）                             |
| 52  | L160 | 動作      | 疫情後第一場實體主題演講                                                                                                                                                   | [^32]             | ✅   | 措辭濃縮       | In his first live keynote since the pandemic                                                                                                                                                                                                            | 保留                                                                   |
| 53  | L160 | 引語      | 「We're back」                                                                                                                                                             | [^32]             | ✅   | —              | “We’re back,” Huang roared as he took the stage                                                                                                                                                                                                         | 保留                                                                   |
| 54  | L160 | 物件/數字 | DGX GH200 最多串接 256 顆 GH200 Grace Hopper                                                                                                                               | [^32]             | ✅   | —              | to combine up to 256 NVIDIA GH200 Grace Hopper Superchips into a single data-center-sized GPU                                                                                                                                                           | 保留                                                                   |
| 55  | L160 | 數字      | 運算能力 1 exaflop                                                                                                                                                         | [^32]             | ✅   | —              | The DGX GH200 packs an exaflop of performance                                                                                                                                                                                                           | 保留                                                                   |
| 56  | L160 | 數字      | 隔年（2024）人潮暴增七成                                                                                                                                                   | [^20]             | ✅   | —              | 人潮暴增7成；4天8.51萬人次參訪年增7成                                                                                                                                                                                                                   | 保留                                                                   |
| 57  | L160 | 數字      | 2024 展前預估 1,500 家廠商                                                                                                                                                 | [^31]             | ✅   | —              | 今年Computex預計會有1500家廠商                                                                                                                                                                                                                          | 保留                                                                   |
| 58  | L160 | 數字      | 4,500 個展位                                                                                                                                                               | [^31]             | ✅   | —              | 動用4500個展位                                                                                                                                                                                                                                          | 保留                                                                   |
| 59  | L160 | 數字      | 近五萬名國際買主                                                                                                                                                           | [^31]             | ✅   | —              | 吸引將近5萬名國際買主來台                                                                                                                                                                                                                               | 保留                                                                   |
| 60  | L160 | 時間      | 開展前不到兩個月                                                                                                                                                           | [^31]             | ✅   | —              | 不到2個月，台北炙熱的6月即將迎來一場AI武林大會                                                                                                                                                                                                          | 保留                                                                   |
| 61  | L160 | 引語      | 「你唸得出名字的全球AI大咖，幾乎都會來」                                                                                                                                   | [^31]             | ✅   | —              | 「你唸得出名字的全球AI大咖，幾乎都會來」                                                                                                                                                                                                                | 保留（逐字相符）                                                       |
| 62  | L160 | 引語      | 「沒來Computex，就好像不是大咖？」                                                                                                                                         | [^31]             | ✅   | —              | 「沒來Computex，就好像不是大咖？」彭双浪笑著說                                                                                                                                                                                                          | 保留（逐字相符）                                                       |
| 63  | L162 | 人名/職稱 | 蘇姿丰、黃仁勳、時任英特爾執行長季辛格都來                                                                                                                                 | [^20]             | ✅   | —              | 黃仁勳和超微（AMD）董事長暨執行長蘇姿丰、英特爾（Intel）執行長季辛格（Pat Gelsinger）都踏進今年COMPUTEX展場                                                                                                                                             | 保留（2024 年季辛格仍為 CEO）                                          |
| 64  | L162 | 機構      | 逛雲達、技嘉、鴻佰攤位                                                                                                                                                     | [^20]             | ✅   | —              | 先後抵達雲達、技嘉、鴻佰等攤位逛展                                                                                                                                                                                                                      | 保留                                                                   |
| 65  | L162 | 人名/職稱 | 和碩董事長童子賢、公會榮譽理事長                                                                                                                                           | [^20]             | ✅   | —              | 和碩董事長童子賢以台北市電腦公會榮譽理事長身分                                                                                                                                                                                                          | 保留                                                                   |
| 66  | L162 | 動作      | 三人以前沒那麼重視台灣、讚譽有加、憑自己實力打拚                                                                                                                           | [^20]             | ✅   | 措辭濃縮       | AI三巨頭黃仁勳、蘇姿丰、季辛格以前沒那麼重視台灣，今年來參加COMPUTEX，對台灣讚譽有加……這完全是台灣憑自己的實力打拚出來                                                                                                                                  | 保留                                                                   |
| 67  | L162 | 引語      | 「很爭氣」                                                                                                                                                                 | [^20]             | ✅   | —              | 代表台灣「很爭氣」                                                                                                                                                                                                                                      | 保留（逐字相符）                                                       |
| 68  | L162 | 人名/職稱 | 廣達副董事長梁次震：盛況可比 CES，只是展場不夠多、不夠大                                                                                                                   | [^20]             | ✅   | 措辭濃縮       | 廣達副董事長梁次震說，COMPUTEX今年盛況堪比美國消費性電子展（CES），只不過展場不夠多、不夠大                                                                                                                                                             | 保留                                                                   |
| 69  | L162 | 時間      | 黃仁勳那年（2024）6 月 2 日在台大的演講，台灣是無名的英雄、世界的支柱                                                                                                      | [^33]             | ✅   | 措辭濃縮       | 黃仁勳2日晚間在台大綜合體育館發表演講……「台灣是無名的英雄，卻是世界的支柱」（頁面日期 2024/06/04）                                                                                                                                                      | 保留                                                                   |
| 70  | L164 | 人名/職稱 | 公會副總幹事楊櫻姿，2026 年開展前對中央社說                                                                                                                                | [^34]             | ✅   | —              | 台北市電腦公會副總幹事楊櫻姿接受中央社採訪指出（頁面 2026-04-03）                                                                                                                                                                                       | 保留                                                                   |
| 71  | L164 | 引語      | 輝達早年參展方式類似「Intel Inside」                                                                                                                                       | [^34]             | ✅   | —              | 類似「Intel Inside」，規模較小，主要是在合作廠商的攤位中設立一個小角落                                                                                                                                                                                  | 保留（逐字相符）                                                       |
| 72  | L164 | 動作      | 從來沒有包下整棟場館                                                                                                                                                       | [^34]             | ✅   | —              | 從未有過包下整棟場館的先例                                                                                                                                                                                                                              | 保留                                                                   |
| 73  | L164 | 動作      | PC 興盛年代英特爾、微軟也很少包場                                                                                                                                          | [^34]             | ✅   | —              | 就連PC興盛時期的英特爾、微軟等大廠也極少包場                                                                                                                                                                                                            | 保留                                                                   |
| 74  | L164 | 動作      | 現在廠商會要求展區名稱冠上 AI                                                                                                                                              | [^34]             | ✅   | —              | 甚至要求展區名稱必須冠上AI                                                                                                                                                                                                                              | 保留                                                                   |
| 75  | L166 | 引語/數字 | 資策會 MIC 2024 年 1 月：「AI伺服器的生產組裝代工更已佔全球九成」                                                                                                          | [^35]             | ✅   | —              | 其中AI伺服器的生產組裝代工更已佔全球九成（頁面日期 2024-01-18；curl 因 HTTP/2 錯誤取不到，改用內建瀏覽器 textContent）                                                                                                                                  | 保留（逐字相符）                                                       |
| 76  | L166 | 動作      | 2026 前夕鴻海、廣達、緯創在展區擺出 Vera Rubin NVL72 這類整櫃伺服器平台、也大秀機器人                                                                                      | [^6]              | ⚠️   | 措辭濃縮       | 頁面是 5/25 展前稿：「也將端出」「將攜手……展示……關鍵模組Compute Tray」；鴻海展的是「關鍵模組」非整櫃；廣達「也包含Vera Rubin NVL72等產品」                                                                                                              | 「擺出」改「展前宣布要展出」，「整櫃」改「機櫃平台與關鍵模組」         |
| 77  | L166 | 引語      | Tim Culpan 6/1 專欄副標：「Tech execs aren't joining the parade for the glam. They're in Taipei to impress partners and curry favor with those who determine their fate.」 | [^36]             | ✅   | —              | 副標逐字相符；頁面日期 Jun 01, 2026；內文付費牆，只驗到標題與副標                                                                                                                                                                                       | 保留                                                                   |
| 78  | L168 | 引語      | 輝達部落格：Vera Rubin 供應鏈是 Grace Blackwell 的兩倍大                                                                                                                   | [^37]             | ✅   | 措辭濃縮       | “The supply chain we created for Vera Rubin is twice as large as Grace Blackwell,” he said.                                                                                                                                                             | 保留                                                                   |
| 79  | L168 | 引語      | 「where it all begins」（一切從這裡開始）                                                                                                                                  | [^37]             | ✅   | —              | our supply chain here in Taiwan, where it all begins                                                                                                                                                                                                    | 保留（逐字相符）                                                       |
| 80  | L168 | 引語      | 開場影片「打出的字」：「台北就是這一切的起點」                                                                                                                             | [^5]              | ⚠️   | 措辭濃縮       | 影片播放了鴻海集團數位孿生工廠……影像，「台北就是這一切的起點」（頁面沒說是畫面字幕或旁白）                                                                                                                                                              | 改「開場影片的結語是」或補來源說明                                     |
| 81  | L171 | 物件      | 和碩展區 NVIDIA Vera Rubin NVL72 機櫃，貴賓聽取介紹                                                                                                                        | Commons／圖       | ✅   | —              | 目視：機櫃上方招牌 PEGATRON、NVIDIA VERA RUBIN NVL72，背板「歡迎 賴清德 總統」；Commons 描述：President Lai attends the opening ceremony of Computex Taipei 2026…                                                                                       | 保留                                                                   |
| 82  | L171 | 時間      | 6 月 1 日講台上說已全面量產                                                                                                                                                | [^37]             | ✅   | —              | Huang then announced NVIDIA Vera Rubin is ramping into full production（Monday, June 1 場次）                                                                                                                                                           | 保留                                                                   |
| 83  | L171 | 物件      | Taiwan Presidential Office／CC BY 4.0                                                                                                                                      | Commons           | ✅   | —              | Artist: Taiwan Presidential Office；LicenseShortName: CC BY 4.0                                                                                                                                                                                         | 保留                                                                   |
| 84  | L173 | 數字      | COMPUTEX 有四場 CEO 主題演講                                                                                                                                               | [^38]             | ✅   | —              | CEO Keynote四場重磅級主題演講                                                                                                                                                                                                                           | 保留                                                                   |
| 85  | L173 | 人名/機構 | Amon（高通）、陳立武（英特爾）、Matt Murphy（Marvell）、恩智浦執行長                                                                                                       | [^38]             | ✅   | —              | 有高通Cristiano Amon、Intel陳立武、 Marvell的Matt Murphy、恩智浦(NXP)等                                                                                                                                                                                 | 保留（「執行長」為稱呼濃縮）                                           |
| 86  | L173 | 數字      | 外貿協會算過：四場主題演講加論壇近 30 位講者，企業市值合計 10 兆美元                                                                                                       | [^39]             | ✅   | —              | 若將這四位CEO Keynote主講者和論壇近30位講者所屬企業市值加總，規模高達十兆美元                                                                                                                                                                           | 保留                                                                   |
| 87  | L173 | 時間/地點 | Amon 開幕主題演講 6 月 1 日下午、南港展覽館 2 館 7 樓                                                                                                                      | [^40]             | ✅   | —              | 主題演講將於6月1日下午在南港展覽館2館7樓登場                                                                                                                                                                                                            | 保留                                                                   |
| 88  | L173 | 引語      | 陳立武：運算必須跨出單一插槽、在機櫃尺度上重新發明（beyond the socket to rackscale）                                                                                       | [^41]             | ✅   | 措辭濃縮       | Lip-Bu explained how compute must be reinvented beyond the socket to rackscale systems（curl 403，用瀏覽器 textContent 讀到）                                                                                                                           | 保留；新聞稿為轉述，文章已標「英特爾的新聞稿說」                       |
| 89  | L173 | 動作      | 蘇姿丰這一屆沒有主題演講                                                                                                                                                   | [^42]             | ⚠️   | 措辭濃縮       | [^42] 頁面沒有此句；[^38] 四位主講者名單不含蘇姿丰（頁內「蘇姿丰」0 筆），屬以名單反推                                                                                                                                                                  | 改綁 [^38]，[^42] 描述同步改                                           |
| 90  | L173 | 時間      | 蘇姿丰 5 月 20 日到台灣                                                                                                                                                    | [^42]             | ✅   | —              | 超微董事長暨執行長蘇姿丰昨日來台（頁面 2026/05/21）                                                                                                                                                                                                     | 保留                                                                   |
| 91  | L173 | 時間/數字 | 隔天（5/21）宣布在台灣產業體系投資超過 100 億美元                                                                                                                          | [^42]             | ✅   | —              | 今日宣布……於台灣產業體系投資超過100億美元                                                                                                                                                                                                               | 保留                                                                   |
| 92  | L173 | 評價      | 「2026 年講台那一邊也排得更滿」                                                                                                                                            | —                 | 💬   | —              | 比較性評價，數字支撐見前後句                                                                                                                                                                                                                            | 保留作觀點                                                             |
| 93  | L175 | 數字      | 緯創 2025 年第四季毛利率 5.62%                                                                                                                                             | [^43]             | ✅   | —              | 去年第四季毛利率5.62%，低於前一季的7.39%                                                                                                                                                                                                                | 保留                                                                   |
| 94  | L175 | 數字      | 廣達同季 6.33%                                                                                                                                                             | [^43]             | ✅   | —              | 毛利率6.33%，季減0.52個百分點                                                                                                                                                                                                                           | 保留                                                                   |
| 95  | L175 | 評價      | 「財報倒是很安靜」                                                                                                                                                         | —                 | 💬   | —              | 修辭                                                                                                                                                                                                                                                    | 保留作觀點                                                             |
| 96  | L178 | 數字      | 十兆美元是講台上公司的市值                                                                                                                                                 | [^39]             | ✅   | —              | 同 L173                                                                                                                                                                                                                                                 | 保留                                                                   |
| 97  | L178 | 數字      | 「五、六趴」＝攤位後面廠的毛利率                                                                                                                                           | [^43]             | ✅   | 措辭濃縮       | 5.62%、6.33%（約五點六、六點三）                                                                                                                                                                                                                        | 保留                                                                   |
| 98  | L178 | 時間      | 兩個數字「出現在同一個禮拜」                                                                                                                                               | [^39][^43]        | ❌   | 實質           | 毛利率稿 2026-03-16（工商時報）；十兆稿 2026-05-26（今周刊／5/26 外貿協會說法）：相隔約十週                                                                                                                                                             | 改「同一年、同一座城」或「先後見報」                                   |
| 99  | L178 | 評價      | 「展場的熱度量到的，是世界多想要這批貨，量不到誰賺得多」                                                                                                                   | —                 | 💬   | —              | 論點句                                                                                                                                                                                                                                                  | 保留作觀點                                                             |
| 100 | L180 | 標題      | H2「上銀把滾珠螺桿搬進世貿一館」                                                                                                                                           | [^47]             | ✅   | 措辭濃縮       | 上銀整合自製滾珠螺桿……展出人形機器人核心模組；主展品為雙臂物流機器人與行星式滾柱螺桿（滾柱非滾珠）                                                                                                                                                      | 保留；標題為策展語                                                     |
| 101 | L182 | 時間      | 2026 年首度採用雙展區                                                                                                                                                      | [^44]             | ✅   | —              | 今年COMPUTEX首度採用雙展區模式，除南港展覽館一、二館外，更重返世貿一館                                                                                                                                                                                  | 保留（引外貿協會董事長說法）                                           |
| 102 | L182 | 數字      | 睽違七年重新用回世貿一館                                                                                                                                                   | [^38]             | ✅   | —              | 睽違7年再度使用世貿一館規劃為AI、機器人專館                                                                                                                                                                                                             | 保留                                                                   |
| 103 | L182 | 人名/引語 | 黃志芳：「成為史上規模最大的一屆展會」                                                                                                                                     | [^44]             | ✅   | 措辭濃縮       | 黃志芳表示……成為史上規模最大的一屆展會（頁面為間接引述，非直接引號）                                                                                                                                                                                    | 保留；「說」可保留，字詞逐字吻合                                       |
| 104 | L182 | 引語      | 官方新聞稿：「從全球科技製造重鎮進一步躍升為『全球AI解決方案中心』」                                                                                                       | [^45]             | ✅   | —              | 期待臺灣在AI機器人時代，從全球科技製造重鎮進一步躍升為『全球AI解決方案中心』                                                                                                                                                                            | 保留（逐字相符）                                                       |
| 105 | L184 | 動作      | 世貿一館第一次設 AI 機器人展區，加上另外兩個專區                                                                                                                           | [^45]             | ✅   | —              | 首度設立AI機器人展區；「AI機器人區」、「電子紙產業專區」及「科技應用暨體驗館（TechXperience）」三大亮點展區                                                                                                                                             | 保留                                                                   |
| 106 | L184 | 數字      | 世貿超過 180 家參展商                                                                                                                                                      | [^45]             | ✅   | —              | 今年世貿展區集結超過180家參展商                                                                                                                                                                                                                         | 保留                                                                   |
| 107 | L184 | 引語      | 「從感測器、馬達、減速機到系統整合的完整產業鏈」                                                                                                                           | [^45]             | ✅   | —              | 集結從感測器、馬達、減速機到系統整合的完整產業鏈業者                                                                                                                                                                                                    | 保留（逐字相符）                                                       |
| 108 | L187 | 時間/物件 | 2010 年的世貿一館；Masaru Kamikura；CC BY 2.0                                                                                                                              | Commons           | ✅   | —              | Computex_Taipei_at_TWTC_Hall_1_20100602.jpg：Artist Masaru Kamikura；CC BY 2.0；2010-06-02                                                                                                                                                              | 保留                                                                   |
| 109 | L187 | 動作      | 2026 年回到這座老館、設了第一個 AI 機器人展區                                                                                                                              | [^45]             | ✅   | —              | 重返世貿一館，首度設立AI機器人展區                                                                                                                                                                                                                      | 保留                                                                   |
| 110 | L189 | 人名/機構 | 首度跨界參展的上銀科技                                                                                                                                                     | [^47]             | ✅   | —              | 上銀科技首度參加2日登場的2026年台北國際電腦展……上銀首度跨界參加                                                                                                                                                                                         | 保留                                                                   |
| 111 | L189 | 時間      | 上銀 1989 年成立                                                                                                                                                           | [^46]             | ✅   | —              | 成立於1989年，全球第三大精密滾珠螺桿及線性傳動元件廠                                                                                                                                                                                                    | 保留                                                                   |
| 112 | L189 | 時間/數字 | 2013 年已是全球第三大精密滾珠螺桿與線性傳動元件廠                                                                                                                          | [^46]             | ✅   | —              | 頁面日期 2013.04.15                                                                                                                                                                                                                                     | 保留                                                                   |
| 113 | L189 | 物件      | 世貿一館展出雙臂八軸物流機器人（與大銀微系統、美國新創 Dexterity 合作）                                                                                                    | [^47]             | ✅   | —              | 攜手大銀微系統、美國新創公司Dexterity，合作開發具有AI功能的雙臂八軸物流機器人                                                                                                                                                                           | 保留                                                                   |
| 114 | L189 | 物件      | 專為機器人開發的行星式滾柱螺桿                                                                                                                                             | [^47]             | ✅   | —              | 專為機器人新開發的行星式滾柱螺桿                                                                                                                                                                                                                        | 保留                                                                   |
| 115 | L189 | 物件      | 與工研院合作的智慧夾爪                                                                                                                                                     | [^47]             | ✅   | —              | 秀出與工研院合作智慧夾爪系統                                                                                                                                                                                                                            | 保留                                                                   |
| 116 | L189 | 引語      | 訴求「AI要落地，要看HIWIN」                                                                                                                                                | [^48]             | ✅   | —              | 以「AI要落地，要看HIWIN」為訴求                                                                                                                                                                                                                         | 保留（逐字相符）                                                       |
| 117 | L191 | 數字      | 雙手能搬 60 公斤                                                                                                                                                           | [^49]             | ✅   | —              | 發表雙手搬運 60 公斤的八軸雙臂物流機器人                                                                                                                                                                                                                | 保留                                                                   |
| 118 | L191 | 數字      | 臂長可達 2.5 米                                                                                                                                                            | [^49]             | ✅   | —              | 臂長可達 2.5 米                                                                                                                                                                                                                                         | 保留                                                                   |
| 119 | L191 | 動作      | 上銀同一屆宣布跟高通在大型面板級封裝設備合作                                                                                                                               | [^50]             | ✅   | —              | 與晶片巨頭高通 (Qualcomm) 強強聯手，將邊緣 AI 技術導入半導體大型面板級封裝 (PLP) 移載設備；經濟日報：大型面板級封裝（FOPLP）設備                                                                                                                        | 保留                                                                   |
| 120 | L191 | 數字      | 機器人營收占比前年 7%、去年 10%、2026 Q1 12%                                                                                                                               | [^47]             | ✅   | —              | 去年營收占比從前年7％提高至10％，今年第一季機器人營收占比提升至12％                                                                                                                                                                                     | 保留                                                                   |
| 121 | L193 | 引語      | 上銀：「從精密傳動、致動模組到系統整合的完整技術布局」                                                                                                                     | [^47]             | ✅   | —              | 展現從精密傳動、致動模組到系統整合的完整技術布局                                                                                                                                                                                                        | 保留（逐字相符）                                                       |
| 122 | L193 | 人名/職稱 | 董事長卓文恒                                                                                                                                                               | [^47]             | ✅   | —              | 上銀董事長卓文恒表示                                                                                                                                                                                                                                    | 保留                                                                   |
| 123 | L193 | 動作      | AI 人形機器人要成熟商業化還需要一段時間                                                                                                                                    | [^49]             | ✅   | —              | AI 人形機器人要走向成熟商業化還需要一段時間                                                                                                                                                                                                             | 保留                                                                   |
| 124 | L193 | 引語      | 「封閉式場域」                                                                                                                                                             | [^49]             | ✅   | —              | 先在工廠等「封閉式場域」落地                                                                                                                                                                                                                            | 保留；僅 [^49] 有，[^47] 頁面 grep「封閉」0 筆，但兩腳註並列可接受     |
| 125 | L193 | 時間      | 未來兩三年 AI 專用型機器人普遍商用                                                                                                                                         | [^49]             | ✅   | 措辭濃縮       | 未來 2 到 3 年內，產業界將會普遍看到更多「AI 專用型機器人」的商業化與實際產業應用                                                                                                                                                                       | 保留                                                                   |
| 126 | L193 | 數字      | 成立 37 年                                                                                                                                                                 | [^46]             | ✅   | —              | 1989→2026=37                                                                                                                                                                                                                                            | 保留                                                                   |
| 127 | L193 | 評價      | 「理由跟 1981 年那群會員一樣：手上的貨，現在有人要」                                                                                                                       | —                 | 💬   | —              | 類比修辭                                                                                                                                                                                                                                                | 保留作觀點                                                             |
| 128 | L195 | 動作      | 1981 年那群會員做 PC 和主機板                                                                                                                                              | [^8]              | ✅   | —              | 台灣廠商因為藉著 PC、主機板，有機會切入到一個很時髦的領域                                                                                                                                                                                               | 保留                                                                   |
| 129 | L195 | 物件      | 2026 年多了做感測器、馬達、減速機和滾珠螺桿的廠                                                                                                                            | [^45]             | ✅   | 措辭濃縮       | 感測器、馬達、減速機（[^45]）；滾珠螺桿見 [^47]/[^46]                                                                                                                                                                                                   | 保留                                                                   |
| 130 | L195 | 評價      | 「攤位上的貨換了好幾輪」「一直是把貨做出來的台灣廠」                                                                                                                       | —                 | 💬   | —              | 總結修辭                                                                                                                                                                                                                                                | 保留作觀點                                                             |
| 131 | L197 | 動作      | 同一屆伺服器代工廠展區也擺出了機器人                                                                                                                                       | [^6]              | ⚠️   | 措辭濃縮       | 頁面為展前稿：「也大秀機器人」「也將端出……」，非展後確認；展後有〈Robots Take Over〉可補                                                                                                                                                                | 可保留，或改「展前宣布也要展出機器人」                                 |
| 132 | L197 | 物件      | 主辦方事後剪的官方回顧影片，片名〈Robots Take Over〉                                                                                                                       | YouTube           | ✅   | —              | oEmbed：title「Robots Take Over \| COMPUTEX 2026」、author_name「COMPUTEX TAIPEI」；uploadDate 2026-07-16；官網連到 youtube.com/user/COMPUTEXtv                                                                                                         | 保留                                                                   |
| 133 | L200 | 物件      | 嵌入影片 ID iL2EJLJu5iw                                                                                                                                                    | YouTube           | ✅   | —              | https://www.youtube.com/embed/iL2EJLJu5iw 的 oEmbed title 相符                                                                                                                                                                                          | 保留                                                                   |
| 134 | L203 | 物件      | 圖說：COMPUTEX TAIPEI 官方頻道〈Robots Take Over〉，2026 年展會機器人主題回顧                                                                                              | YouTube           | ✅   | —              | COMPUTEX 2026 concluded successfully under the theme "#AITogether," with #robotics as one of the show's biggest highlights                                                                                                                              | 保留                                                                   |

##### 三、小計

- 原子總數：134
- ✅ 119（其中 104 為原文相符；15 標「措辭濃縮」，不扭曲事實）
- ⚠️ 8（7 措辭濃縮、1 實質）
- ❌ 1（實質）
- 🔴 0
- 👻 0
- 💬 6
- 「實質」2：L146「這個展從此沒有再辦」（⚠️，缺「拉斯維加斯」限定，腳註 [^27] 自己寫國際版辦到 2005、COMDEXvirtual 2010–2011）；L178「兩個數字出現在同一個禮拜」（❌，毛利率稿 2026-03-16，十兆稿 2026-05-26）
- 「措辭濃縮」22（15 個 ✅ + 7 個 ⚠️）
- ❌＋👻 比例：1／128（扣 💬 6）≈ 0.8%，遠低於 10% 退回門檻

##### 四、另列觀察（不計入原子）

1. 腳註描述不準（⚠️ desc）：[^9]「1976 年創立宏碁」頁面無；[^32]「5 月 29 日」頁面為 May 28；[^33]「6 月 2 日報導」頁面為 6/4；[^39]「不含輝達自辦的 GTC Taipei」頁面無；[^42]「2026 年沒有 COMPUTEX 主題演講」頁面無。
2. 「時任／創辦人」職稱比時點：彭双浪（2024 理事長暨友達董事長，頁面 113 年 4 月 21 日）、季辛格（2024 英特爾執行長）、童子賢（和碩董事長、公會榮譽理事長）、梁次震（廣達副董事長）、卓文恒（2026 上銀董事長）皆對。本範圍內沒有把黃仁勳寫成「現任輝達執行長」的句子（L160 只寫「輝達創辦人」），不受 2026-11-12 卸任影響。
3. 圖說驗證：L140（Commons 2015-06-02、NVIDIA Taiwan、CC BY 2.0）、L151（File:Cebit Hannover 2004.JPG，Florian K、CC BY-SA 3.0、拍攝日 2005-03-16，檔名年份與中繼資料不一致，畫面橫幅為 CeBIT 2005）、L171（目視 PEGATRON 與 NVIDIA VERA RUBIN NVL72 招牌；Commons 授權 CC BY 4.0）、L187（Commons 2010-06-02、Masaru Kamikura、CC BY 2.0）皆相符。
4. tw-bars 所有列數字原文逐字吻合；唯一偏差是副標「一千五到一千七百家」而 2013 為 1,724、2012 約 1,800。
5. Robots Take Over 影片：oEmbed title「Robots Take Over | COMPUTEX 2026」、頻道 COMPUTEX TAIPEI，官網首頁連到同一頻道（youtube.com/user/COMPUTEXtv），上傳日 2026-07-16，吻合「事後剪的官方回顧」。

#### 查證員 3

# Computex 查證員 3/3：第 205 行到文末（FACTCHECK-PIPELINE Full Mode, Phase 2-4）

查核日 2026-12-02。範圍：展位缺口段、InnoVEX、閉幕數字、tw-stat／tw-note、Tom's Hardware／PC Gamer／IDC 段、結尾、延伸閱讀、§圖片來源、腳註 [^1][^23][^51]–[^58]（另因正文綁定而一併取頁：[^2][^11][^25][^34][^38][^44][^5]）。
方法：`curl -sL -A "Mozilla/5.0"` 取原頁（15 頁全部 HTTP 200，含 Tom's Hardware 四頁，未被擋）→ 轉純文字 → 對每個原子 regex 搜尋。圖片授權用 Commons API（extmetadata＋頁面 wikitext）。未讀 reports/research/2026-06/ 與任何 errata。

##### 一、腳註四維表

格式：`[^N]` URL_resolves / source_real / desc_accurate / claim_matches — 讀法 — 原文怎麼說 — 建議處置

- `[^1]` Y / Y / ⚠️ / Y — curl 200，頁面標題 Tom's Hardware Unfiltered Day 0，Published 1 June 2026，作者段落 Jeffrey Kampman: Senior Analyst, Graphics 在 Alcorn、Shields、Roach、Safford 之後 — 「In a world where nobody is launching truly new graphics cards, my Computex week will almost certainly be defined by data center products, integrated graphics processors, and AI accelerators of various shapes and sizes.」；黃仁勳那句為「prior to Jensen Huang’s keynote at 11」（Monday morning）。腳註描述寫「GTC Taipei 主題演講在當天上午 11 點」，頁面 grep「GTC」0 筆，只寫 Jensen Huang's keynote at 11 — 處置：描述把「GTC Taipei」拿掉或改「黃仁勳的主題演講」；正文綁的 claim（Kampman 引語）全成立。
- `[^23]` Y / Y / Y / Y — curl 200，Published 5 June 2026，By Joe Shields, Jeffrey Kampman, Jake Roach, Paul Alcorn — Alcorn 段「In the past, we typically saw strictly consumer products and the myriad of companies that feed into that ecosystem.」「Others have noted that there really isn’t an Asia-based trade show for data center tech, and it seems that Computex has now become that destination at an incredibly fast rate.」；Kampman 段「It’s getting harder and harder to find examples of earnest whimsy among booth after sprawling booth of Vera Rubin NVL72 racks and their supporting infrastructure.」「mused with Gigabyte staff about how the show and the industry have changed since I was last at Computex almost ten years ago」「Farewell, Computex, and I hope to be back in Taiwan soon.」 — 處置：保留。
- `[^51]` Y / Y / Y / Y — curl 200，2026.06.05 17:59 工商時報 李麗滿 — 「展期間吸引來自全球152個國家/地區共計11萬1,312位國內外買主在台交流」；標題「國內外買主逾11萬人 年增28.67％」；「InnoVEX2026規模亦再創新高，參展新創團隊突破500家，較去年成長超過11%…共吸引來自23國的新創企業參與」 — 處置：保留。
- `[^52]` Y / Y / ⚠️ / Y — curl 200，經濟日報 2026-06-01 11:00，記者黃淑惠 — 「好食好事加速器首度參展 InnoVEX 2026，於南港展覽館 2 館打造「HAOSHi Foodture Hub｜好食好事未來食農創新館」」。腳註描述稱「新聞稿報導」，頁面是經濟日報記者署名報導 — 處置：描述改「經濟日報報導」（小修）。
- `[^53]` Y / Y / Y / Y — curl 200，2026.06.02 13:43 中時即時 王玉樹 — 「首日6萬人預約參觀，創下新高」「南港展覽館及世貿一館雙區登場」 — 處置：保留（來源內文把開幕日寫成「今（1日）」，與標題日期 6/2 不一致，是來源筆誤，不影響本文）。
- `[^54]` Y / Y / Y / Y — curl 200，Focus Taiwan 05/23/2025 — 「The four-day Computex that wrapped up in Taipei on Friday welcomed 86,521 buyers from 152 countries this year, according to the Taiwan External Trade Development Council (TAITRA)」 — 處置：保留。
- `[^55]` Y / Y / ⚠️ / ❌（歸屬） — curl 200，Published 7 June 2026，作者 Hassam Nasir — 標題「AMD's RDNA 5 gaming GPUs are coming late next year, according to AIBs at Computex — manufacturers expect new Team Red cards in the second half of 2027 alongside Nvidia」；內文「Tweakers, a Dutch publication present at Computex 2026, asked a few manufacturers at the show about RDNA 5 and got varying responses. In general, the AIB partners suggested that we should see new GPUs about a year from now, but some thought hardware may not hit the shelves until late 2027 or early 2028.」「One manufacturer said it expects next-gen AMD graphics cards in the second or third quarter of 2027, while another said it could be pushed outside 2027 entirely and into early 2028.」 — 問廠商的是荷蘭媒體 Tweakers，不是 Tom's Hardware；內文給的是 2027 第二、三季到 2028 初的區間，「下半年」只是標題的概括。腳註描述「COMPUTEX 2026 期間報導」也不準（發稿 6 月 7 日，閉幕後兩天）— 處置：見原子 #54。
- `[^56]` Y / Y / Y / ⚠️ — curl 200，Published 21 December 2025，Jowi Morales — 標題「IDC expects average PC prices to jump by up to 8% in 2026 due to crushing memory shortages」；內文「The moderate scenario sees a 4.9% decline in the sales, while a more pessimistic forecast shows a larger 8.9% contraction… moderate forecasts hinting at a 4% to 6% increase in prices, but pessimistic ones suggesting price rises of up to 8%」 — 8% 是悲觀情境的上限，溫和情境是 4% 到 6% — 處置：正文可補「悲觀情境下」，或維持標題層級概括（措辭濃縮）。
- `[^57]` Y / Y / Y / Y — curl 200，PC Gamer，Features By Jacob Fox，Published 3 June 2026 — 標題「Computex 2026 has really highlighted the fact that PC gaming tech isn't all about gaming anymore」 — 處置：保留。正文只用標題，未引內文。
- `[^58]` Y / Y / Y / Y — curl 200，中央社訊息平台，發稿時間 2026/09/21 17:10:14 — 「將在2027年6月1日到4日於台北南港展覽館1、2館、世貿一館、台北國際會議中心（TICC）登場」「COMPUTEX 2026共吸引來自152個國家與地區的111,312名海內外專業人士到場參觀」「COMPUTEX 2027新增「資料中心與能源基礎設施區」展區」 — 處置：保留。
- 相關、正文綁定但不在我範圍的腳註（只取頁驗證綁定的 claim）：
  - `[^2]` Y / Y / Y / Y — 經濟日報 2026-05-26，「今年將有來自33個國家與地區、1,500家廠商齊聚南港、信義雙展區共同展出，使用6,000個展位」；展館寫「南港展覽館1、2館、世貿1館及台北國際會議中心」（四個場域）。
  - `[^11]` Y / Y / Y / Y — 中央社訊息平台：「InnoVEX 是兩會 2016 年開辦的新創展會」。
  - `[^25]` Y / Y / Y / Y — 科技新報：「217 個來自全球 22 國的新創團隊」「短短 3 天展期就吸引 10,975 人次參觀」；desc 的 1,602 家、5,009 攤位、23%、188 家、822 場全部命中。
  - `[^34]` Y / Y / Y / Y — 聯合新聞網（中央社稿）2026-04-03：「展位缺口高達500至600個，候補名單相當長」「研華相隔12年後，於去年重返COMPUTEX，三星顯示則首度以獨立形式參展」。
  - `[^38]` Y / Y / Y / Y — 工商時報 2026-05-31：「預期國際買主可望達4萬人創新高」；「睽違7年再度使用世貿一館」。
  - `[^44]` Y / Y / Y / Y — 聯合報：「今年COMPUTEX首度採用雙展區模式」。
  - `[^5]` Y / Y / Y / Y — 聯合新聞網：「黃仁勳上台時直呼，「回到家真好」，表示他的父母也在台下」；背板「更出現了…「王記府城肉粽」、「富霸王豬腳精品餐廳」…的字樣」。

##### 二、原子表

行號為 knowledge/Technology/Computex.md 實際行號。判定：✅ 開過原文且原文支持；⚠️ 措辭濃縮或略有出入；❌ 實質錯誤；💬 評價或修辭。

| #   | 行號    | 類               | 原子                                                                                                                                                                                     | 腳註            | 判定 | 實質或措辭濃縮                                                                                                                 | 原文逐字片段                                                                                                                                                                                                                                            | 建議處置                                                                                                                                                                                                               |
| --- | ------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 205     | 數字             | H2「展位還缺五、六百個」                                                                                                                                                                 | [^34]           | ✅   | —                                                                                                                              | 「展位缺口高達500至600個」                                                                                                                                                                                                                              | 保留                                                                                                                                                                                                                   |
| 2   | 207     | 時間             | 開展前                                                                                                                                                                                   | [^34]           | ✅   | —                                                                                                                              | 2026-04-03 11:40 中央社                                                                                                                                                                                                                                 | 保留                                                                                                                                                                                                                   |
| 3   | 207     | 人名／機構       | 楊櫻姿（台北市電腦公會副總幹事）對中央社透露                                                                                                                                             | [^34]           | ✅   | —                                                                                                                              | 「台北市電腦公會副總幹事楊櫻姿接受中央社採訪指出」「楊櫻姿透露」                                                                                                                                                                                        | 保留                                                                                                                                                                                                                   |
| 4   | 207     | 數字             | 展位缺口五、六百個                                                                                                                                                                       | [^34]           | ✅   | —                                                                                                                              | 「展位缺口高達500至600個」                                                                                                                                                                                                                              | 保留                                                                                                                                                                                                                   |
| 5   | 207     | 動作             | 廠商報名太踴躍、候補名單很長                                                                                                                                                             | [^34]           | ✅   | —                                                                                                                              | 「由於廠商報名極度踴躍…候補名單相當長」                                                                                                                                                                                                                 | 保留                                                                                                                                                                                                                   |
| 6   | 207     | 機構／數字／時間 | 研華隔了 12 年在 2025 年重返                                                                                                                                                             | [^34]           | ✅   | —                                                                                                                              | 「研華相隔12年後，於去年重返COMPUTEX」（稿件 2026-04，去年＝2025）                                                                                                                                                                                      | 保留                                                                                                                                                                                                                   |
| 7   | 207     | 機構             | 三星顯示第一次以獨立形式參展                                                                                                                                                             | [^34]           | ✅   | —                                                                                                                              | 「三星顯示則首度以獨立形式參展」                                                                                                                                                                                                                        | 保留                                                                                                                                                                                                                   |
| 8   | 209     | 時間／機構       | 2016 年，公會和貿協合辦新創展 InnoVEX                                                                                                                                                    | [^11]           | ✅   | —                                                                                                                              | 「InnoVEX 是兩會 2016 年開辦的新創展會」                                                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 9   | 209     | 數字             | 第一屆 22 國                                                                                                                                                                             | [^25]           | ✅   | —                                                                                                                              | 「217 個來自全球 22 國的新創團隊」                                                                                                                                                                                                                      | 保留                                                                                                                                                                                                                   |
| 10  | 209     | 數字             | 217 個新創團隊                                                                                                                                                                           | [^25]           | ✅   | —                                                                                                                              | 「全球 217 個新創團隊、25 個世界級金獎團隊」                                                                                                                                                                                                            | 保留                                                                                                                                                                                                                   |
| 11  | 209     | 數字             | 三天展期                                                                                                                                                                                 | [^25]           | ✅   | —                                                                                                                              | 「短短 3 天展期」                                                                                                                                                                                                                                       | 保留                                                                                                                                                                                                                   |
| 12  | 209     | 數字             | 10,975 人次參觀                                                                                                                                                                          | [^25]           | ✅   | —                                                                                                                              | 「就吸引 10,975 人次參觀」                                                                                                                                                                                                                              | 保留                                                                                                                                                                                                                   |
| 13  | 209     | 數字             | 2026 年突破 500 家                                                                                                                                                                       | [^51]           | ✅   | —                                                                                                                              | 「參展新創團隊突破500家」                                                                                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 14  | 209     | 數字             | 來自 23 國                                                                                                                                                                               | [^51]           | ✅   | —                                                                                                                              | 「共吸引來自23國的新創企業參與」                                                                                                                                                                                                                        | 保留                                                                                                                                                                                                                   |
| 15  | 209     | 機構／動作       | 好食好事加速器這一屆第一次參展                                                                                                                                                           | [^52]           | ✅   | —                                                                                                                              | 「好食好事加速器首度參展 InnoVEX 2026」                                                                                                                                                                                                                 | 保留                                                                                                                                                                                                                   |
| 16  | 209     | 地點／物件       | 南港展覽館 2 館、未來食農創新館                                                                                                                                                          | [^52]           | ✅   | —                                                                                                                              | 「於南港展覽館 2 館打造「HAOSHi Foodture Hub｜好食好事未來食農創新館」」                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 17  | 209     | 修辭             | 「一個電腦展裡，開始有人談怎麼吃」                                                                                                                                                       | —               | 💬   | —                                                                                                                              | 無（評價句，與來源事實不衝突）                                                                                                                                                                                                                          | 留作觀點                                                                                                                                                                                                               |
| 18  | 211-213 | 物件             | 影片 25n2MtIdsE4，標題 InnoVEX 2026 HIGHLIGHTS                                                                                                                                           | —               | ✅   | —                                                                                                                              | oEmbed：title「InnoVEX 2026 HIGHLIGHTS」author_name「COMPUTEX TAIPEI」                                                                                                                                                                                  | 保留                                                                                                                                                                                                                   |
| 19  | 215     | 機構             | 影片說明：COMPUTEX TAIPEI 官方頻道                                                                                                                                                       | —               | ✅   | —                                                                                                                              | oEmbed author_url https://www.youtube.com/@COMPUTEXtv                                                                                                                                                                                                   | 保留                                                                                                                                                                                                                   |
| 20  | 215     | 時間／數字       | 2016 年開辦，十年後參展團隊突破 500 家                                                                                                                                                   | [^11][^51]      | ✅   | —                                                                                                                              | 2016（[^11]）、「突破500家」（[^51]）                                                                                                                                                                                                                   | 保留                                                                                                                                                                                                                   |
| 21  | 217     | 數字             | 開展第一天 6 萬人預約參觀                                                                                                                                                                | [^53]           | ✅   | —                                                                                                                              | 「首日6萬人預約參觀，創下新高」                                                                                                                                                                                                                         | 保留                                                                                                                                                                                                                   |
| 22  | 217     | 時間             | 6 月 5 日閉幕                                                                                                                                                                            | [^51]           | ✅   | —                                                                                                                              | 發稿 2026.06.05 17:59；標題「COMPUTEX 2026超標落幕」                                                                                                                                                                                                    | 保留                                                                                                                                                                                                                   |
| 23  | 217     | 機構／數字       | 外貿協會統計四天                                                                                                                                                                         | [^51]           | ✅   | —                                                                                                                              | 展期 6/2–6/5（[^2][^58]）；「外貿協會統計」見 [^51] 引述                                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 24  | 217     | 數字             | 111,312 位國內外買主                                                                                                                                                                     | [^51]           | ✅   | —                                                                                                                              | 「共計11萬1,312位國內外買主」                                                                                                                                                                                                                           | 保留                                                                                                                                                                                                                   |
| 25  | 217     | 數字             | 152 個國家和地區                                                                                                                                                                         | [^51]           | ✅   | —                                                                                                                              | 「來自全球152個國家/地區」                                                                                                                                                                                                                              | 保留                                                                                                                                                                                                                   |
| 26  | 217     | 數字／時間       | 比前一年的 86,521 位                                                                                                                                                                     | [^54]           | ✅   | —                                                                                                                              | 「welcomed 86,521 buyers from 152 countries this year」（2025-05-23）                                                                                                                                                                                   | 保留                                                                                                                                                                                                                   |
| 27  | 217     | 數字             | 多了將近三成                                                                                                                                                                             | [^51][^54]      | ✅   | —                                                                                                                              | 標題「年增28.67％」；111,312/86,521＝+28.65%                                                                                                                                                                                                            | 保留                                                                                                                                                                                                                   |
| 28  | 220     | 時間／修辭       | tw-stat 標題「雙展區的第一年」                                                                                                                                                           | [^44][^53]      | ✅   | —                                                                                                                              | 「今年COMPUTEX首度採用雙展區模式」；「南港展覽館及世貿一館雙區登場」                                                                                                                                                                                    | 保留                                                                                                                                                                                                                   |
| 29  | 221     | 數字             | 1,500 家參展廠商                                                                                                                                                                         | [^2]            | ✅   | —                                                                                                                              | 「1,500家廠商」                                                                                                                                                                                                                                         | 保留                                                                                                                                                                                                                   |
| 30  | 221     | 時間             | 「展前數」                                                                                                                                                                               | [^2][^38]       | ✅   | —                                                                                                                              | 2026-05-26／05-31 展前稿                                                                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 31  | 221     | 數字             | 來自 33 國                                                                                                                                                                               | [^2]            | ✅   | 措辭濃縮（原文「33個國家與地區」）                                                                                             | 「來自33個國家與地區」                                                                                                                                                                                                                                  | 保留                                                                                                                                                                                                                   |
| 32  | 222     | 數字             | 6,000 個攤位                                                                                                                                                                             | [^2]            | ✅   | —                                                                                                                              | 「使用6,000個展位」                                                                                                                                                                                                                                     | 保留                                                                                                                                                                                                                   |
| 33  | 222     | 地點             | 分布在四個展館                                                                                                                                                                           | [^2][^38]       | ⚠️   | 措辭濃縮：四個場域含台北國際會議中心，非四個展館                                                                               | 「南港展覽館1、2館、世貿1館及台北國際會議中心」                                                                                                                                                                                                         | 可改「四個場館」，或維持（小事）                                                                                                                                                                                       |
| 34  | 223     | 數字             | 111,312 位國內外買主                                                                                                                                                                     | [^51]           | ✅   | —                                                                                                                              | 同 #24                                                                                                                                                                                                                                                  | 保留                                                                                                                                                                                                                   |
| 35  | 223     | 數字             | 來自 152 個國家／地區                                                                                                                                                                    | [^51]           | ✅   | —                                                                                                                              | 同 #25                                                                                                                                                                                                                                                  | 保留                                                                                                                                                                                                                   |
| 36  | 224     | 機構／時間       | 來源：經濟日報 2026-05、工商時報 2026-06-05（外貿協會閉幕統計）                                                                                                                          | [^2][^51]       | ✅   | —                                                                                                                              | 經濟日報 2026-05-26；工商時報 2026.06.05                                                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 37  | 229     | 數字             | 展前預期國際買主約 4 萬人                                                                                                                                                                | [^38]           | ✅   | —                                                                                                                              | 「預期國際買主可望達4萬人創新高」                                                                                                                                                                                                                       | 保留                                                                                                                                                                                                                   |
| 38  | 229     | 數字             | 閉幕統計 111,312 位包含國內買主                                                                                                                                                          | [^51]           | ✅   | —                                                                                                                              | 「11萬1,312位國內外買主」                                                                                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 39  | 229     | 推論             | 兩個數字口徑不同，不能拿來算成長                                                                                                                                                         | —               | 💬   | —                                                                                                                              | 無（推論句，來源用語「國際買主」對「國內外買主」支持此推論）                                                                                                                                                                                            | 留作觀點                                                                                                                                                                                                               |
| 40  | 229     | 引語／機構       | 2027 年招商稿把 111,312 寫成「海內外專業人士」                                                                                                                                           | [^58]           | ✅   | —                                                                                                                              | 「111,312名海內外專業人士到場參觀」                                                                                                                                                                                                                     | 保留（引號內字逐字相符）                                                                                                                                                                                               |
| 41  | 230     | 時間             | 來源日期：工商時報 2026-05-31、2026-06-05、中央社訊息平台 2026-09-21                                                                                                                     | [^38][^51][^58] | ✅   | —                                                                                                                              | 2026.05.31 07:44；2026.06.05；發稿時間 2026/09/21                                                                                                                                                                                                       | 保留                                                                                                                                                                                                                   |
| 42  | 233     | 機構／人名       | Tom's Hardware 總編輯 Paul Alcorn                                                                                                                                                        | [^23]           | ✅   | —                                                                                                                              | 「Paul Alcorn: Editor-in-Chief」                                                                                                                                                                                                                        | 保留                                                                                                                                                                                                                   |
| 43  | 233     | 時間             | 在最後一天的日記裡寫                                                                                                                                                                     | [^23]           | ✅   | —                                                                                                                              | 「Day 4 … Published 5 June 2026」                                                                                                                                                                                                                       | 保留                                                                                                                                                                                                                   |
| 44  | 233     | 引語             | 「In the past, we typically saw strictly consumer products and the myriad of companies that feed into that ecosystem.」                                                                  | [^23]           | ✅   | —                                                                                                                              | 同左，逐字相符                                                                                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 45  | 233     | 動作             | 這屆來了多得多的企業對企業廠商                                                                                                                                                           | [^23]           | ✅   | 措辭濃縮                                                                                                                       | 「this Computex has far more business-to-business (B2B) focused companies in attendance」                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 46  | 233     | 動作             | 有人說亞洲一直沒有專門的資料中心展                                                                                                                                                       | [^23]           | ✅   | 措辭濃縮                                                                                                                       | 「Others have noted that there really isn’t an Asia-based trade show for data center tech」                                                                                                                                                             | 保留                                                                                                                                                                                                                   |
| 47  | 233     | 引語             | 「it seems that Computex has now become that destination at an incredibly fast rate」                                                                                                    | [^23]           | ✅   | —                                                                                                                              | 同左，逐字相符                                                                                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 48  | 235-236 | 物件             | 圖：南港展覽館華碩大型展區，頂棚懸掛 ASUS 標誌，媒體與人群擠在展區前                                                                                                                     | —               | ✅   | —                                                                                                                              | 親看本機 webp 與 Commons 縮圖：ASUS 立體標誌掛在頂棚、前景攝影記者與人群                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 49  | 236     | 機構／授權       | Photo: Taiwan Presidential Office / Wikimedia Commons, CC BY 4.0                                                                                                                         | —               | ✅   | —                                                                                                                              | 見圖片授權表                                                                                                                                                                                                                                            | 保留                                                                                                                                                                                                                   |
| 50  | 238     | 人名／職稱       | Tom's Hardware 顯示卡分析師 Jeffrey Kampman                                                                                                                                              | [^1]            | ✅   | —                                                                                                                              | 「Jeffrey Kampman: Senior Analyst, Graphics」                                                                                                                                                                                                           | 保留                                                                                                                                                                                                                   |
| 51  | 238     | 時間             | 開展前一天                                                                                                                                                                               | [^1]            | ✅   | —                                                                                                                              | 「Published 1 June 2026」，展期 6/2 起                                                                                                                                                                                                                  | 保留                                                                                                                                                                                                                   |
| 52  | 238     | 引語             | 「nobody is launching truly new graphics cards」                                                                                                                                         | [^1]            | ✅   | —                                                                                                                              | 「In a world where nobody is launching truly new graphics cards」                                                                                                                                                                                       | 保留                                                                                                                                                                                                                   |
| 53  | 238     | 動作             | 這一週的重心會是資料中心產品、整合顯示晶片和各式 AI 加速器                                                                                                                               | [^1]            | ✅   | 措辭濃縮                                                                                                                       | 「defined by data center products, integrated graphics processors, and AI accelerators of various shapes and sizes」                                                                                                                                    | 保留                                                                                                                                                                                                                   |
| 54  | 238     | 動作／歸屬       | 同一週，Tom's Hardware 從顯示卡廠商那裡聽到，AMD 的下一代遊戲顯示卡要到 2027 年下半年才會出                                                                                              | [^55]           | ❌   | 實質：歸屬錯。向廠商問話的是荷蘭媒體 Tweakers，Tom's Hardware 是轉述；且內文區間是 2027 Q2–Q3 到 2028 初，「下半年」是標題概括 | 「Tweakers, a Dutch publication present at Computex 2026, asked a few manufacturers at the show about RDNA 5 and got varying responses」；「some thought hardware may not hit the shelves until late 2027 or early 2028」；標題「…second half of 2027」 | 改寫為「Tom's Hardware 轉述荷蘭媒體 Tweakers 在展場問到的板卡廠說法：多數預期約一年後，標題概括為 2027 年下半年，也有人說可能晚到 2028 年初」；或精簡成「據 Tom's Hardware 轉述，板卡廠預期…」並把「聽到」改成「轉述」 |
| 55  | 238     | 機構／數字／時間 | IDC 更早就預估                                                                                                                                                                           | [^56]           | ✅   | —                                                                                                                              | Published 21 December 2025（早於展期）                                                                                                                                                                                                                  | 保留                                                                                                                                                                                                                   |
| 56  | 238     | 數字             | 記憶體短缺會讓 2026 年的 PC 均價最多上漲 8%                                                                                                                                              | [^56]           | ⚠️   | 措辭濃縮：8% 是悲觀情境上限，溫和情境 4%–6%（標題層級為「up to 8%」）                                                          | 「moderate forecasts hinting at a 4% to 6% increase in prices, but pessimistic ones suggesting price rises of up to 8%」                                                                                                                                | 可補「悲觀情境下」；不補也不算錯（標題同寫 up to 8%）                                                                                                                                                                  |
| 57  | 240     | 時間／人稱       | 展期最後一天他又寫（Kampman）                                                                                                                                                            | [^23]           | ✅   | —                                                                                                                              | Day 4（5 June）Kampman 段                                                                                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 58  | 240     | 引語             | 「It’s getting harder and harder to find examples of earnest whimsy among booth after sprawling booth of Vera Rubin NVL72 racks and their supporting infrastructure.」                   | [^23]           | ✅   | —                                                                                                                              | 同左，逐字相符                                                                                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 59  | 240     | 動作／機構       | 跟技嘉的員工聊起                                                                                                                                                                         | [^23]           | ✅   | —                                                                                                                              | 「mused with Gigabyte staff about how the show and the industry have changed」                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 60  | 240     | 時間             | 從他上次來 COMPUTEX 到現在將近十年                                                                                                                                                       | [^23]           | ✅   | —                                                                                                                              | 「since I was last at Computex almost ten years ago」                                                                                                                                                                                                   | 保留                                                                                                                                                                                                                   |
| 61  | 240     | 機構／動作       | PC Gamer 的標題說，這屆展覽讓人看清 PC 電競硬體已經跨出了遊戲的範圍                                                                                                                      | [^57]           | ✅   | 措辭濃縮（譯意）                                                                                                               | 「Computex 2026 has really highlighted the fact that PC gaming tech isn't all about gaming anymore」                                                                                                                                                    | 保留                                                                                                                                                                                                                   |
| 62  | 240     | 修辭             | 攤位上的貨換成機櫃，買主找到要的東西，逛展的玩家少了驚喜，兩種感受都是真的                                                                                                               | —               | 💬   | —                                                                                                                              | 無（總結評價；「買主找到要的東西」無單獨出處，但與 [^51] 買主成長不衝突）                                                                                                                                                                               | 留作觀點                                                                                                                                                                                                               |
| 63  | 242     | 人稱／位置       | 離開前，Kampman 在日記結尾寫                                                                                                                                                             | [^23]           | ✅   | —                                                                                                                              | 該句為 Kampman 段最後一句                                                                                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 64  | 242     | 引語             | 「Farewell, Computex, and I hope to be back in Taiwan soon.」                                                                                                                            | [^23]           | ✅   | —                                                                                                                              | 同左，逐字相符                                                                                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 65  | 242     | 修辭             | 外國編輯收拾行李回家，攤位後面的台灣廠本來就住在這裡                                                                                                                                     | —               | 💬   | —                                                                                                                              | 無                                                                                                                                                                                                                                                      | 留作觀點                                                                                                                                                                                                               |
| 66  | 242     | 時間             | 明年的日期已公告，2027 年 6 月 1 日到 4 日                                                                                                                                               | [^58]           | ✅   | —                                                                                                                              | 「將在2027年6月1日到4日」                                                                                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 67  | 242     | 地點             | 南港展覽館一、二館、世貿一館和台北國際會議中心                                                                                                                                           | [^58]           | ✅   | —                                                                                                                              | 「南港展覽館1、2館、世貿一館、台北國際會議中心（TICC）」                                                                                                                                                                                                | 保留                                                                                                                                                                                                                   |
| 68  | 242     | 引語／物件       | 新增「資料中心與能源基礎設施區」                                                                                                                                                         | [^58]           | ✅   | —                                                                                                                              | 「新增「資料中心與能源基礎設施區」展區」                                                                                                                                                                                                                | 保留（名稱逐字相符）                                                                                                                                                                                                   |
| 69  | 244     | 時間             | 6 月 1 日那面背板                                                                                                                                                                        | [^5]            | ✅   | —                                                                                                                              | 聯合新聞網 2026-06-01 現場報導                                                                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 70  | 244     | 物件             | 高科技廠商的名字和肉粽店、豬腳店印在同一面牆                                                                                                                                             | [^5]            | ✅   | 措辭濃縮                                                                                                                       | 「今年除了高科技廠商外，更出現了黃仁勳的美食愛店「花娘小館」、「王記府城肉粽」、「富霸王豬腳精品餐廳」…的字樣」                                                                                                                                         | 保留                                                                                                                                                                                                                   |
| 71  | 244     | 動作             | 台下的父母聽著兒子說回到家                                                                                                                                                               | [^5]            | ✅   | 敘事濃縮（開場事實成立）                                                                                                       | 「黃仁勳上台時直呼，「回到家真好」，表示他的父母也在台下」                                                                                                                                                                                              | 保留                                                                                                                                                                                                                   |
| 72  | 244     | 時間             | 隔天開門的展館                                                                                                                                                                           | [^2][^58]       | ✅   | —                                                                                                                              | 展期 6 月 2 日至 5 日                                                                                                                                                                                                                                   | 保留                                                                                                                                                                                                                   |
| 73  | 244     | 修辭             | 攤位後面的台灣廠不需要回來，他們一直都在                                                                                                                                                 | —               | 💬   | —                                                                                                                              | 無                                                                                                                                                                                                                                                      | 留作觀點                                                                                                                                                                                                               |
| 74  | 244     | 預測             | 2027 年 6 月，世界會再來台北找他們一次                                                                                                                                                   | [^58]           | 💬   | 日期成立，「世界會再來」是預測修辭                                                                                             | 2027 年 6 月 1–4 日展期（[^58]）                                                                                                                                                                                                                        | 留作觀點                                                                                                                                                                                                               |
| 75  | 250     | 物件             | 延伸閱讀連結 /technology/半導體產業                                                                                                                                                      | —               | ✅   | —                                                                                                                              | knowledge/Technology/半導體產業.md 存在                                                                                                                                                                                                                 | 保留                                                                                                                                                                                                                   |
| 76  | 251     | 物件             | /technology/台灣人工智慧發展與未來策略                                                                                                                                                   | —               | ✅   | —                                                                                                                              | knowledge/Technology/台灣人工智慧發展與未來策略.md 存在                                                                                                                                                                                                 | 保留                                                                                                                                                                                                                   |
| 77  | 252     | 物件             | /technology/台灣機器人產業                                                                                                                                                               | —               | ✅   | —                                                                                                                              | knowledge/Technology/台灣機器人產業.md 存在                                                                                                                                                                                                             | 保留                                                                                                                                                                                                                   |
| 78  | 253     | 物件             | /technology/台灣電動車產業鏈發展                                                                                                                                                         | —               | ✅   | —                                                                                                                              | knowledge/Technology/台灣電動車產業鏈發展.md 存在                                                                                                                                                                                                       | 保留                                                                                                                                                                                                                   |
| 79  | 254     | 物件             | /technology/NVIDIA在台灣                                                                                                                                                                 | —               | ✅   | —                                                                                                                              | knowledge/Technology/NVIDIA在台灣.md 存在                                                                                                                                                                                                               | 保留                                                                                                                                                                                                                   |
| 80  | 255     | 物件             | /people/施振榮                                                                                                                                                                           | —               | ✅   | —                                                                                                                              | knowledge/People/施振榮.md 存在                                                                                                                                                                                                                         | 保留                                                                                                                                                                                                                   |
| 81  | 254     | 動作             | 描述「從夥伴攤位裡的一個角落到自辦 GTC Taipei」                                                                                                                                          | [^34]           | ✅   | 措辭濃縮                                                                                                                       | 「在合作廠商的攤位中設立一個小角落」                                                                                                                                                                                                                    | 保留                                                                                                                                                                                                                   |
| 82  | 255     | 人名／動作       | 施振榮「宏碁創辦人，擔任台北市電腦公會理事長時替這個展定名 COMPUTEX TAIPEI」                                                                                                             | [^11]           | ✅   | —                                                                                                                              | 「COMPUTEX TAIPEI 是台北市電腦公會施振榮理事長任內開辦及命名」                                                                                                                                                                                          | 保留                                                                                                                                                                                                                   |
| 83  | 250-253 | 修辭             | 四條延伸閱讀的描述句（半導體、AI、機器人、電動車）                                                                                                                                       | —               | 💬   | 導讀文字，描述他篇內容，屬他處範圍                                                                                             | 無                                                                                                                                                                                                                                                      | 留作導讀                                                                                                                                                                                                               |
| 84  | 259     | 數字             | 「9 張創用 CC 授權圖片（含首圖）」                                                                                                                                                       | —               | ✅   | —                                                                                                                              | 正文 8 張內嵌＋首圖 1 張＝9（grep article-images）                                                                                                                                                                                                      | 保留                                                                                                                                                                                                                   |
| 85  | 259     | 數字             | 「另嵌入 3 段官方頻道影片」                                                                                                                                                              | —               | ✅   | —                                                                                                                              | iframe 3 個：wSp6AiNIrsY（NVIDIA 官方頻道）、iL2EJLJu5iw（COMPUTEX TAIPEI）、25n2MtIdsE4（COMPUTEX TAIPEI）                                                                                                                                             | 保留                                                                                                                                                                                                                   |
| 86  | 259     | 物件             | 「全部 cache 於 public/article-images/technology/」                                                                                                                                      | —               | ✅   | —                                                                                                                              | 9 個檔案皆存在（含 hero computex-nangang-floor-2011.webp、cebit-hannover-2005.webp）                                                                                                                                                                    | 保留                                                                                                                                                                                                                   |
| 87  | 261-269 | 物件             | 9 筆圖片來源（作者、日期、授權）                                                                                                                                                         | —               | ✅   | —                                                                                                                              | 見圖片授權表，9 筆全部相符                                                                                                                                                                                                                              | 保留                                                                                                                                                                                                                   |
| 88  | 270     | 物件／機構       | 影片：NVIDIA〈NVIDIA GTC Taipei 2026 Keynote \| Full Replay〉、COMPUTEX TAIPEI〈Robots Take Over \| COMPUTEX 2026〉、COMPUTEX TAIPEI〈InnoVEX 2026 HIGHLIGHTS〉（皆為 YouTube 官方頻道） | —               | ✅   | —                                                                                                                              | oEmbed：「NVIDIA GTC Taipei 2026 Keynote \| Full Replay」author NVIDIA；「Robots Take Over \| COMPUTEX 2026」author COMPUTEX TAIPEI；「InnoVEX 2026 HIGHLIGHTS」author COMPUTEX TAIPEI                                                                  | 保留                                                                                                                                                                                                                   |

##### 三、圖片授權表

來源：Commons API extmetadata 與頁面 wikitext（2026-12-02 取得）。

| 檔名（Commons）                                                               | 作者                                                      | 日期                                                           | 授權逐字                                                                                 | 與 §圖片來源一致                                                     |
| ----------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Computex_Taipei_sign_inside_of_Taipei_Nangang_Exhibition_Center_20110531.jpg  | Masaru Kamikura                                           | 2011-05-31（DateTimeOriginal 2011-05-31 22:31:15）             | CC BY 2.0（https://creativecommons.org/licenses/by/2.0）                                 | 是（首圖，frontmatter 的 imageCredit／imageLicense 也一致）          |
| Computex_Taipei_in_Taipei_World_Trade_Center_2004-06.jpg                      | CheNing101（Author=「Own work」，Source=User:CheNing101） | 2004-06                                                        | 授權標籤 {{Self\|GFDL\|Cc-by-sa-3.0-migrated\|Cc-by-2.5}}；LicenseShortName「CC BY 2.5」 | 是（作者以上傳者／自攝署名）                                         |
| 2007Computex_Day2_AreaH-3.jpg                                                 | Rico Shen                                                 | 2007-06-06（「Created on 2007.6.6」；上傳 2007-06-22）         | CC BY-SA 3.0                                                                             | 是                                                                   |
| 2008Computex_ASUS_Eee_PC_Booth_at_TICC.jpg                                    | Rico Shen                                                 | 2008-06-03                                                     | CC BY-SA 4.0                                                                             | 是                                                                   |
| Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg              | NVIDIA Taiwan                                             | 2015-06-02                                                     | CC BY 2.0                                                                                | 是                                                                   |
| Cebit_Hannover_2004.JPG                                                       | Florian K                                                 | 2005-03-16（檔名標 2004，說明「Cebit 2005, Hannover」）        | CC BY-SA 3.0                                                                             | 是（§圖片來源已註明「Commons 檔名標 2004」）                         |
| 06.02*總統出席「2026年台北國際電腦展（COMPUTEX）開幕典禮」*-\_55309295664.jpg | Taiwan Presidential Office（Flickr 原攝影 Liu Shu fu）    | 2026-06-01 23:03 UTC＝2026-06-02 台灣時間；說明「2 June 2026」 | CC BY 4.0（FlickreviewR passed）                                                         | 是；縮圖親看為 PEGATRON 展區 Vera Rubin NVL72 機櫃，符合「和碩展區」 |
| Computex_Taipei_at_TWTC_Hall_1_20100602.jpg                                   | Masaru Kamikura                                           | 2010-06-02                                                     | CC BY 2.0                                                                                | 是                                                                   |
| 06.02*總統出席「2026年台北國際電腦展（COMPUTEX）開幕典禮」*-\_55308159892.jpg | Taiwan Presidential Office（Flickr 原攝影 Liu Shu fu）    | 2026-06-01 23:03 UTC＝2026-06-02；說明「2 June 2026」          | CC BY 4.0（FlickreviewR passed）                                                         | 是；縮圖親看為 ASUS 展區，符合「華碩展區」                           |

備註：兩張 2026 年檔案在 Commons 的說明只寫「總統出席開幕典禮」，沒有寫華碩或和碩，展區歸屬靠看圖判斷（頂棚「ASUS」標誌與「PEGATRON」標誌清楚）。署名「Taiwan Presidential Office」是 Commons 作者欄原文；若要署到攝影者，Flickr 原攝影為 Liu Shu fu（Commons 有 Category:Photographs by Liu Shu fu），屬可選的精細化，不是錯誤。

##### 四、小計

- 原子總數：88（含延伸閱讀連結 6、圖片來源與計數 5 項、影片 3 項）
- ✅：78
- ⚠️：2（#33 四個展館、#56 IDC 8%，兩者皆措辭濃縮）
- ❌：1（#54：[^55]，AMD 下代顯示卡時程的歸屬與區間）
- 🔴：0（15 頁全部 curl 取到原文）
- 👻：0
- 💬：7（#17、#39、#62、#65、#73、#74、#83）
- 實質：1（#54）
- 措辭濃縮：10（⚠️ 2＋ ✅ 8，含 #71 敘事濃縮）
- ❌＋👻 比例：1／(88−7)＝1.2%，遠低於 10% 退回門檻。

腳註層級待修（不屬原子，建議順手改）：[^1] 描述的「GTC Taipei」頁面未出現；[^52] 描述「新聞稿」實為經濟日報署名報導；[^55] 描述「COMPUTEX 2026 期間報導」實為閉幕後兩天、且內容是 Tweakers 在展場所問。

##### 五、需處置清單

1. 第 238 行（原子 #54）：「Tom's Hardware 從顯示卡廠商那裡聽到，AMD 的下一代遊戲顯示卡要到 2027 年下半年才會出」。原文是 Tom's Hardware 轉述荷蘭媒體 Tweakers 在展場問板卡廠的結果；標題寫 second half of 2027，內文則是「一年後左右」、一家預期 2027 第二或第三季、一家說可能到 2028 初。建議改成「Tom's Hardware 轉述荷蘭媒體 Tweakers 在展場問到的說法：板卡廠預期 AMD 下一代遊戲顯示卡約一年後才會出，最晚有人說到 2028 年初」，或至少把「聽到」換成「轉述」並加「多數預期」。
2. 第 238 行（#56）：選擇性補「悲觀情境下」。
3. 第 222 行（#33）：選擇性把「四個展館」改「四個場館」。
