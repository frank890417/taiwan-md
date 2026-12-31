# 中文詞彙延伸閱讀擴版驗證

以 `f1fbd4d691` 的正式詞條與中文文章為基準。首版 82 詞、104 條連結。覆核表擴充後為 **374／2,355 詞（15.88%）**、396 條連結，首版連結全數保留。離四成目標還差 568 詞。候選空間夠大，語境覆核是這次的主要缺口。

## 研究門檻與重算

原可行性報告的 M3-High 使用台灣詞形、別名與異體字，依標題、標籤、小標及正文加權，門檻 20 分，每詞前三篇。實驗報告記錄 954／2,355 詞（40.5%）、2,020 條候選、抽樣 12／16 正確。它另建議上線前加文件頻率上限 80、停用詞、腳註清理及覆寫。

依報告建議在 1,563 篇中文文章上重算。候選用詞條載入器的正式 ID，取台灣欄變體，比對時統一寬窄字形、大小寫、臺／台和裏／裡。標題與標籤各 20，小標 12，正文加 `(1 + ln(詞頻)) × ln((文章數 + 1) / (文件頻率 + 1))`。研究交件列出加權欄位及分數門檻，未列各欄係數或細部切詞實作。這裡沿用首版程式的權重，使用子字串重算 20 分候選，再套報告建議的前置過濾。回算為 332／2,355 詞（14.10%）、525 對，與研究的 954 詞有落差，無法把差異歸因到單一規則。

實際產生器改用 6 分作候選起點，使用中文斷詞邊界，最終必須在覆核表內，頁面最多三篇。6 分共有 1,077 個候選詞，這個數字包含尚待確認語境的候選。三次無人工清單的試跑分別顯示 753、661、359 詞。逐類查核發現降低分數、加正文段數或標題命中，都會留下多義與搭便車式的提及，最後採覆核表。

| 排除類型 | 抽查與處置 |
| --- | --- |
| 跨詞邊界 | 「漁業配額」不能成為「業配」候選。「做出包綠豆餡」不等於「出包」。正式配對要求兩端都在斷詞邊界。 |
| 同形異義或轉喻 | 花磚的「貼上」是實物黏貼，「還原」在藍染是化學用法，「自由落體設計」是公司名。這些配對不列入覆核表。 |
| 腳註及書目 | 「行政院全球資訊網」的來源標題不能增加正文詞頻。剝掉腳註定義與標記，忽略參考資料等段落。 |
| 通用詞 | 台灣、資料、開始、報導、直接、不會列為停用詞。任一詞形出現在超過 80 篇時略過。 |
| 地名、職稱及順口提及 | 〈蘋果西打〉的「賴比瑞亞」是公司登記地，〈鐵窗牌美食〉的「留言區」是反應發生的地方。即使多次出現，也須有實質內容才保留。 |

## 固定抽樣

抽自實際顯示的詞條與文章對，排除曾用來調規則的 245 個詞條 ID。排序雜湊用固定種子 `20270103`，取前 40 對。抽樣母體 261 對，抽中首版 8 對、新增 32 對。逐條核對正文。**37 對通過、3 對未過（92.5%）**，新增對為 29／32（90.63%）。同詞義且有具體解說或實例才通過。三件缺失保留於這次量測，後續修訂需重新抽樣。

| 序 | 詞條 ID | 文章路徑 | 判讀 |
| ---: | --- | --- | --- |
| 1 | `module` | `/about/視覺化模組型錄/` | 通過。型錄逐一說明頁面模組怎麼使用與嵌入。 |
| 2 | `震央` | `/technology/地震預警系統/` | 通過。用震央遠近解釋預警盲區與 P 波、S 波之間的時間差。 |
| 3 | `門市取貨` | `/lifestyle/台灣便利商店文化/` | 通過。以博客來與超商合作交代到店取貨流程與普及程度。 |
| 4 | `開放原始碼` | `/technology/台灣技術年會文化/` | 通過。COSCUP 一節解釋開放原始碼社群如何組織、分享技術並延續年會。 |
| 5 | `勞工保險` | `/economy/投保薪資的天花板/` | 通過。用勞保投保薪資級距與上限說明保費和保障如何計算。 |
| 6 | `音箱` | `/technology/台灣音響產業發展/` | 通過。談台灣喇叭箱的製造、代工與產地遷移。 |
| 7 | `房貸` | `/society/國宅與居住正義/` | 通過。用房貸負擔率與住宅政策說明家庭購屋壓力。 |
| 8 | `dou-jiang` | `/food/台灣早餐文化/` | 通過。以永和豆漿的店家、學徒與早餐店分支寫豆漿的日常史。 |
| 9 | `原聲帶` | `/technology/大宇雙劍/` | 通過。有一節解釋遊戲配樂的製作、收錄與流傳，並區分遊戲與電視版本。 |
| 10 | `貝里斯` | `/society/台灣邦交國與國際外交/` | 通過。記載貝里斯的邦交、聯合國聯名行動和外長受到制裁的具體案例。 |
| 11 | `軟體套件` | `/technology/台灣軟體產業發展/` | 通過。對照量身設計與同一套軟體賣給多家客戶，具體說明套裝軟體。 |
| 12 | `數位憑證` | `/technology/數位身分證與數位政府/` | 通過。說明皮夾裝哪些證明、資料存在哪裡及如何只出示必要資訊。 |
| 13 | `子音` | `/technology/東亞文字輸入法/` | 通過。用韓文二伐式與泰文輸入拆解子音在鍵位與拼寫的角色。 |
| 14 | `bento` | `/food/台灣鐵路便當/` | 通過。全篇寫鐵路便當的販售、供應及車站生活。 |
| 15 | `broadband` | `/economy/台灣企業：中華電信/` | 通過。有偏鄉寬頻建設一節，交代 HiNet 與光纖覆蓋。 |
| 16 | `零部件` | `/economy/工具機聚落大肚山精密機械王國/` | 通過。交代精密零組件供應商如何與工具機廠在同一聚落分工。 |
| 17 | `ji-qi-xue-xi` | `/technology/iPAS與AI人才認證/` | 未過。機器學習出現在考科及課綱，文章未展開技術或實例。 |
| 18 | `帕金森氏症` | `/culture/支語誤判學/` | 通過。逐個對讀病名的台灣與中國寫法，直接釐清名稱。 |
| 19 | `匯出` | `/technology/第二大腦在台灣/` | 通過。比較筆記匯出格式及搬家後會遺失哪些結構。 |
| 20 | `wa-leng-zhi` | `/economy/造紙/` | 通過。解釋瓦楞紙箱的外銷需求，以及瓦楞紙的堆疊承重要求。 |
| 21 | `效能` | `/technology/超級電腦/` | 通過。以浮點運算量衡量效能，並說明 AI 與雙精度榜單數字無法直接相比。 |
| 22 | `民政局` | `/society/台灣同婚與性別平權/` | 通過。說明戶政事務所受理登記、拒絕登記與其後釋憲的制度關係。 |
| 23 | `亂數` | `/economy/發票/` | 通過。以發票抽獎的權數與亂數區間解釋機率如何被改變。 |
| 24 | `吉里巴斯` | `/society/台灣邦交國與國際外交/` | 通過。除了斷交時間，還交代吉里巴斯選舉與台灣邦交的關係。 |
| 25 | `單元劇` | `/art/植劇場/` | 通過。交代植劇場用不同題材的獨立單元劇組成帶狀播出。 |
| 26 | `探勘` | `/economy/麥寮填出來的地/` | 通過。用麥寮碳封存案例說明地質探勘範圍與評估目的。 |
| 27 | `磁碟` | `/technology/功字裡的那根反斜線/` | 未過。磁碟只用來指稱檔案所在環境，正文解釋的是編碼與路徑。 |
| 28 | `單身狗` | `/history/羅漢腳/` | 通過。直接對讀辭典的單身漢義，並交代羅漢腳在移民社會的用法與語氣。 |
| 29 | `taiwanese_banquet` | `/food/台灣辦桌文化/` | 通過。全篇從總舖師、祭祀及喜宴說明辦桌的做法。 |
| 30 | `倒數計時` | `/lifestyle/小綠人/` | 通過。解釋行人號誌如何將步伐和剩餘秒數結合。 |
| 31 | `巡迴醫療` | `/people/陳翠玉/` | 通過。有山地巡迴醫療一節，說明到社區而非只在院內的服務方式。 |
| 32 | `小鮮肉` | `/culture/支語誤判學/` | 未過。小鮮肉只在質詢列舉中出現，文章未展開該詞的詞義或用法。 |
| 33 | `流量` | `/society/報導者/` | 通過。藉不顯示點閱率的編輯室說明新聞機構如何取捨流量。 |
| 34 | `IKEA` | `/food/國際品牌在地化/` | 通過。有 IKEA 專節，解釋餐廳與行銷如何在台灣落地。 |
| 35 | `晶體管` | `/technology/半導體產業/` | 通過。對照鰭式與環繞閘極電晶體，說明製程世代改變。 |
| 36 | `驅動程式` | `/economy/台灣企業：瑞昱半導體/` | 通過。以網路晶片的 FreeBSD 驅動程式說明硬體如何獲得作業系統支援。 |
| 37 | `股價指數` | `/economy/台灣股市與資本市場/` | 通過。用加權指數、台灣 50 指數和成分權重說明指數代表的市場訊息。 |
| 38 | `在地化` | `/food/國際品牌在地化/` | 通過。比較國際品牌為台灣市場調整商品、餐點與服務的案例。 |
| 39 | `代管` | `/society/社會住宅與居住正義/` | 通過。包租代管一節直接定義代管服務，並與包租分開說明。 |
| 40 | `投影機` | `/art/沉浸式展覽與大型投影/` | 通過。比較投影機亮度、檔期與大型光雕的實際使用條件。 |

## 重跑

```sh
node scripts/core/build-terminology-articles.mjs --research > "$TMPDIR/term-research.jsonl"
node scripts/core/build-terminology-articles.mjs --candidates > "$TMPDIR/term-candidates.jsonl"
wc -l "$TMPDIR/term-candidates.jsonl"
npm run prebuild:term-articles
node --test tests/terminology-index.test.mjs tests/terminology-wording.test.mjs
```

```text
[terminology-articles research] 1563 篇文章，332/2355 個正式詞條有候選（14.10%），525 條連結
1077 term-candidates.jsonl
[terminology-articles] 1563 篇文章，374/2355 個正式詞條有延伸閱讀（15.88%），396 條連結
legacy=104 retained=104 added=292 max=3
ℹ tests 29
ℹ pass 29
ℹ fail 0
```

下列程式可重現抽樣。排除表用詞條 ID 去重，涵蓋六類候選和三輪調門檻時看過的詞。

```python
import hashlib
import json
from pathlib import Path
from urllib.parse import unquote

tuning_ids = set("""
Facebook Google an-zan ashari ba-mian bandwidth bicycle bit bonus_dividend buluo-ke coding 
college_entrance_exam_tw college_entrance_exam_tw2 comment_section consultation 
convenience_store ditiezhan fu-jian gao-jia-qiao gong-che-zhan gongche guo-dao 
instant_noodles izakaya ji-pai jiche jiyi-ti kiwi leng-qi ma-zu metal-shed photocopy 
pineapple ping-ban planning_proposal potato print queue ren-gong-zhi-hui ren-she resolution 
search song-bing sponsored_content su-jiao-dai submit tanzania three-views tomato top-student 
tu-di-gong variable waiter wassi window-gui xing-dong-zhi-fu xiu-xian yansuan-fa 
year_end_party you-er-yuan young-woman-address zhi-hui-xing-shou-ji zhi-xun 串子 串流 主機板 
乙太網路 休士頓 例外 保存 修補程式 傳送 元件 免運 入口網站 全球資訊網 公交 刊登 利多 利比裡亞 
副業 劇情片 劊客 助理 動畫片 勞動基準法 匹配 厄瓜多 含金量 命令列 咋的 商業模式 嘎了 園遊會 
圖元 土石流 在學 報導文學 塑料 增資 夜餐 大型機 太陽眼鏡 奧巴馬 字型 字首 孟加拉 安非他命 
實習醫師 寫死 封禁 小費 屏幕文字 屏蔽 巨量 帛琉 床戲 廁所 建置 復原 意大利 愛滋 慢動作 慢班 
手搓 打工人 打錢 拉滿 拉黑 持續整合 掉線 損益表 搜尋引擎 擴充 攝影機 散架 整合裝置電路 
數位媒體 數位落差 數據機 斷檔、缺售 方便麵 晶片 智慧財產權 智能手機 智能體 最頂 杜拜 梵高 
標配 機率 檔名 檔案 檔案名稱 氣喘 治癒 法定代理人 洋芋片 涼麵 渡輪 滾回 瀏覽 瀏覽量 無限捲動 
營業稅 玻璃纖維 瓜地馬拉 生命線 發動機 白酒 監視 直譯器 矢量 破防 硅谷 社會保險 神經網路 
程式設計 程式設計師 稽核 突尼西亞 立方公尺 管飽 純水 絲滑 緊張 縮圖 群組 義大利麵 翻車 聯考 
育幼院 腦子 臉部辨識 臺式計算機 航太 艾特 芮氏 草泥馬 萌新 螢光幕 行政處分 視覺化 觀光局 
解除合約 許可證 語音辨識 谷底 負成長 貼上 貼圖 資料來源 資遣 質性研究 超額 跳樓機 跳閘 身分證 
轉折點 逆轉 通膨 連線 過街橋 遺失 還原 郵輪 金槍魚 金融卡 錄影帶 關係企業 雜湊 雪梨歌劇院 
雷射 電機 電腦磁盤 電鍋 青年活動中心 音訊 預設 預購 頻率 駭客 高級感 黃油 黏貼
""".split())
index = json.loads(Path("src/data/terminology-articles.json").read_text())
pairs = [
    (term, unquote(article["href"]))
    for term, articles in index.items()
    if term not in tuning_ids
    for article in articles
]
assert len(tuning_ids) == 245
assert len(pairs) == 261
assert max(map(len, index.values())) == 3
for i, (term, href) in enumerate(
    sorted(pairs, key=lambda pair: hashlib.sha256(
        f"20270103\n{pair[0]}\n{pair[1]}".encode()
    ).hexdigest())[:40],
    1,
):
    print(i, term, href)
```

## 本機頁面與去向

用 Astro 開本機站。擷取詞彙頁的 `td-reading` 區塊，逐一核對連結和產生檔一致，請求文章時要求 HTTP 200、有主標題且無跳轉。三個詞的首版均無連結。另查中文「貼上」及英文 Google 頁的區塊缺席。

```text
HTTP 200 /terminology/Google/ → /people/簡立峰/
HTTP 200 /terminology/resolution/ → /technology/台灣太空產業發展/
HTTP 200 /terminology/consultation/ → /people/蒼藍鴿/
HTTP 200 /terminology/貼上/ 延伸閱讀=0
HTTP 200 /en/terminology/Google/ 延伸閱讀=0
```

以 `npm run prebuild:sync`、`npm run prebuild:gitinfo`、`npm run prebuild:term-articles` 準備本機內容後，啟動 `astro dev`，從自己站台的位址執行下列檢查。完整部署建置與正式站未驗。

```python
import json
import os
import re
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen

index = json.loads(Path("src/data/terminology-articles.json").read_text())

def page(path):
    with urlopen(os.environ["BASE"] + path) as response:
        assert response.status == 200
        assert response.geturl() == os.environ["BASE"] + path
        return response.read().decode()

for term in ("Google", "resolution", "consultation"):
    route = "/terminology/" + quote(term) + "/"
    section = re.search(
        r'<section\b[^>]*aria-labelledby="td-reading"[^>]*>(.*?)</section>',
        page(route),
        re.S,
    )
    assert section and "延伸閱讀" in section[1]
    links = re.findall(r'<a\b[^>]*href="([^"]+)"', section[1])
    assert links == [article["href"] for article in index[term]]
    assert all('<h1' in page(path) for path in links)

for route in ("/terminology/" + quote("貼上") + "/", "/en/terminology/Google/"):
    assert 'id="td-reading"' not in page(route)
```
