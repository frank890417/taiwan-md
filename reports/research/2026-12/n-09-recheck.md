# 〈臺鵠〉改句覆核（n-09）

- 覆核日期：2026-12-25。覆核者不是寫手，也不是上一輪查核者。
- 範圍：`git diff f675511100..dfcf481f19 -- knowledge/Technology/TAIHU.md`。
- 作法：網頁用 WebFetch 引原句；PDF 用 WebFetch 存下的檔，以 pdftotext 抽字讀原文。「／」「；」隔開的是同一來源的不同句，「…」是中間略過。

| 腳註 | 判定 | 原句 | 怎麼改 |
| --- | --- | --- | --- |
| 前置欄位 description（15、21） | 撐不住 | 官網頁題「合作資料集」，列 16 項，其中有「臺灣主權 AI 訓練語料庫」；沒有把 16 項統稱「台灣人文資料」 | 「十六項台灣人文資料」改「十六項合作資料集」 |
| 3（30 秒概覽） | 撐得住 | Time-focused queries are the most challenging | 不改 |
| 7（翻譯、註釋） | 撐得住 | 再由旅荷台灣史學者江樹生進行荷文日誌翻譯、註釋 | 不改 |
| 7（瀏覽次數） | 撐得住 | 2017年起開放至2024年10月，瀏覽累計80萬5155次，且有439本博碩士論文曾引用 | 不改 |
| 11 | 撐得住 | 場景：台灣大學 數位人文技術與應用課程／學員：文學院學生／去設計評測 AI 的題目與答題標準 | 不改 |
| 10（策展人筆記一，正文沒掛腳註） | 撐不住 | SME 審核：歷史系研究生介入審核，確認 Query 與 Answer 的邏輯關係與證據力 | 原句只說介入審核，沒說「審過才算數」，改「再交給歷史系研究生審核」 |
| 16（正文「承接」） | 撐得住 | 台北帝大時期承接該批檔案後，並未整理 | 不改 |
| 16（腳註說明「伊能嘉矩手稿」） | 撐得住 | （2）伊能嘉矩手稿影像資料庫 | 不改 |
| 25（RAG 運作邏輯） | 撐得住 | 臺鵠採用「檢索增強生成」（RAG）技術，運作邏輯是「先找資料、再回答」 | 不改 |
| 25（傅立成的顧慮） | 撐得住 | 傅立成表示，生成式AI雖便利，但面對需要嚴謹考據的人文歷史，一旦編造錯誤資訊極易造成誤解 | 不改 |
| 32 | 撐得住 | reached the same uninformative chunk in its third retrieval call … retrieved the relevant first chunk in its fourth call | 不改 |
| 33（一對一錯） | 撐得住 | Q29 (Agentic 2.00, Static 4.75)；It consequently reported 340,000 taels | 不改 |
| 33（第二次查詢） | 撐得住 | During its second retrieval call, the agent shifted the information need from the “final actual total” to the broader “total amount allocated,” | 不改 |
| 33（策展人筆記二，正文沒掛腳註） | 撐得住 | The question asks for the net amount；the individual figures were supported by the retrieved evidence；incorrectly combined three transfers | 不改 |
| 37（在研討會介紹計畫） | 撐得住 | 接著葉教授以「臺鵠開示計畫」（TAIHUICAS）開啟研討會，該計畫旨在……開發一套……知識探勘系統 | 不改 |
| 37（Hadden「強調」） | 撐得住 | 並強調學生在使用AI時可能沒有意識到的信息缺失，這是因為某些數據未被收錄、從未記錄、未被優先考慮或未被數位化 | 不改 |
| 39（正文） | 撐得住 | 使用者可輸入簡單的問題，像清代劉銘傳的清丈影響？ | 不改 |
| 39（腳註說明） | 撐得住 | 首場是臺鵠人文知識探勘系統跟 ChatGPT 4-0 比較（提問例子同上一列） | 不改 |
| 40 | 撐得住 | 臺鵠系統榮獲 2025 年未來科技獎並首次公開亮相（作者葉素玲、洪迪凡） | 不改 |
| 43（小標） | 撐得住 | 最直接影響滿意度的「關鍵功能」則是能在 AI 回應中清楚標示引用來源 | 不改 |
| 43（驗證與彙整） | 撐得住 | 並協助驗證內容真實性與彙整多篇文獻重點 | 不改 |
| 47 | 撐得住 | 安排學生以系統為起點查找本地地名的歷史變化，再回到原始資料庫閱讀更完整的文獻 | 不改 |
| 50 | 撐得住 | 葉素玲也說，網路上有些資料來源可能是英文，雖然可以靠翻譯了解內容，但「語言不只是傳遞訊息，更承載價值與文化」 | 不改 |
| 52 | 撐得住 | cross-language queries and translation … present challenges in ensuring accurate translations … preserving terminology and historical context, he said（he 是傅立成） | 不改 |
| 57 | 撐得住 | 今天有一艘中國人的戎克船從漳州河來到此地……準備沒有軍門的通行證也要出航前往馬尼拉，被軍門下令逮捕，貨物全被沒收充公 | 不改 |

統計：查 25 撐不住 2 開不了 0
