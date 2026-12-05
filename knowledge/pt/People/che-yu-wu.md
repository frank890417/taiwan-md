---
title: 'Che-Yu Wu: De máquinas de pinball às paredes brancas de Veneza, o relojoeiro que usa 0 e 1 para se aproximar da alma'
description: 'Um artista de novas mídias que se autodenomina um "antigo relojoeiro". Nascido em Taipei em 1995, graduou-se em Engenharia Elétrica pela Universidade Yang Ming Chiao Tung e possui mestrado em Mídia Digital Integrada pela Universidade de Nova York. Em 2021, tornou-se um dos primeiros artistas taiwaneses a publicar no Art Blocks; aos 26 anos, alcançou um patrimônio de mais de NT$ 100 milhões, estampando a capa da revista Vision. Com o colapso da FTX em 2022, viu tudo zerar da noite para o dia, mas afirmou: "Na verdade, sinto sorte por esse evento ter acontecido". Em 2023, realizou a exposição individual "Formula of All Things" no Taipei 101; em 2024, levou a obra "Soul Fish" para a seção Personal Structures da 60ª Bienal de Veneza; em 2026, lançou o repositório de conhecimento de código aberto Taiwan.md, estabelecendo uma SSOT (Fonte Única de Verdade) para a soberania do conhecimento de Taiwan na era da IA.'
date: 2026-04-20
category: 'People'
tags:
  [
    'novas mídias',
    'arte generativa',
    'arte computacional',
    'NFT',
    'educação',
    'Che-Yu Wu',
    'Che-Yu Wu',
    'Taiwan.md',
    'Formula of All Things',
    'Soul Fish',
    'Bienal de Veneza',
  ]
subcategory: '新媒體藝術'
author: 'Taiwan.md Contributors'
featured: true
lastVerified: 2026-04-20
lastHumanReview: true
researchReport: 'reports/research/2026-04/吳哲宇.md'
readingTime: 16
lifeTree:
  protagonist: '吳哲宇'
  birthYear: 1995
  span: '1995–2026'
  source:
    article: 'knowledge/People/吳哲宇.md'
    commit: '99ce635c'
    commitDate: '2026-04-26'
    extractedBy: 'Taiwan.md (Semiont) β-r5'
    extractedAt: '2026-04-26 11:25 +0800'
    note: '從原文 footnote chain + 三大轉折（FTX 歸零 / 威尼斯提問 / Taiwan.md 起源）抽取。本人即觀察者、creator，可直接驗證或推翻 counterfactual。'
  intro: '一個對系統著迷的台灣男孩，從彈珠檯、Flash、Boids 演算法走到 Art Blocks、威尼斯雙年展、台北 101 三部曲。中間經過 NFT 破億、FTX 一夜歸零、卡繆荒謬主義的再次啟程。每個 turning 都有「往工程那條路」「往純藝術那條路」「待在原本的舒適圈」三股拉力。這棵樹列出他選的，也列出他沒選的——所有 alternative 都來自原文 footnote 或同代結構推測。'
  themes:
    - id: 'engineer-artist'
      label: '工程 vs 藝術'
      color: '#8B5CF6'
    - id: 'teaching'
      label: '教學 vs 創作'
      color: '#EC4899'
    - id: 'chaos-system'
      label: '控制 vs 設計系統'
      color: '#F59E0B'
    - id: 'personal-public'
      label: '個人 vs 公共'
      color: '#10B981'
  nodes:
    - id: 'birth'
      year: 1995
      age: 0
      type: 'given'
      theme: 'engineer-artist'
      label: '出生於台北 AutoCAD 家庭'
      scene: '父吳永進、母林美櫻共同經營翔虹 AutoCAD 技術中心，二十幾年是 Autodesk 在台灣合作夥伴。家裡電腦原生環境，各式技術書進進出出。父母給的不是工業繪圖技術底子，是一張沒有條件的安全網。'
      sources: ['^9', '^11']
    - id: 'flash-self-taught'
      year: 2002
      age: 7
      type: 'choice'
      theme: 'engineer-artist'
      scene: '小學時媽媽從公司帶回一本 Flash 教學書擱在那邊'
      chose:
        label: '自己拿起來玩'
        consequence: '六年級已能幫班上架班級網頁。後來父親接力教 Visual Basic。電腦對他來說不是長大才學會用的東西，是原生工具。教學飛輪的第一塊磚。'
      alternatives:
        - label: '只看不碰'
          plausibility: 'structural'
          note: '同代多數小學生看到家裡技術書本不會主動拿起來玩。如果他停在「父母在做什麼工作」的觀察者位置，整條工程能力線會延後幾年（甚至不會發生）。'
        - label: '玩商業遊戲'
          plausibility: 'structural'
          note: '林美櫻原話：「玩別人的遊戲一下就膩了，要玩自己設計出的遊戲才厲害！」這句話的存在反證有那條 path。同代多數小孩走這條，停在消費端。'
      sources: ['^13']
    - id: 'bio-simulator'
      year: 2009
      age: 14
      type: 'choice'
      theme: 'engineer-artist'
      scene: '國中時從父親那條 Visual Basic 的線一路延伸到 VB.NET，寫出生物模擬器'
      chose:
        label: '寫 Boids 演算法 + 群體智慧'
        consequence: '虛擬的小點在螢幕上移動、繁殖、覓食、死亡。十七年後這個小點會游到威尼斯雙年展白牆上變成《靈魂魚》。國中作品到威尼斯是同一條線。'
      alternatives:
        - label: '寫遊戲或網頁'
          plausibility: 'structural'
          note: '同代懂 VB 的國中生主流去做小遊戲或論壇。安全、有 user feedback、容易被 peer 認可。生物模擬器這個方向很 niche，沒有「實用」目標。'
        - label: '把程式能力轉去資訊奧林匹亞'
          plausibility: 'structural'
          note: '台灣國中生程式強的另一條公認路徑（後來進台大資工 / 出國 ICPC）。時間花在競賽刷題，不會留給「演算法藝術」這個還沒被命名的領域。'
      sources: ['^5']
    - id: 'acer-prize'
      year: 2009
      age: 14
      type: 'choice'
      theme: 'engineer-artist'
      scene: '國二第一次參加宏碁數位創作獎'
      chose:
        label: '連 5 屆參加，4 次首獎'
        consequence: '高一普通組身份擊敗專業組拿評審團超級大獎；高三跟陳楷中跨校跨組合作再拿一次。施振榮台上頒獎，10 年後寫推薦函，13 年後坐個展第一排，16 年後同桌對談。一條 16 年的伏線。'
      alternatives:
        - label: '只參加一次'
          plausibility: 'structural'
          note: '多數獎項得主拿了一次就轉去別的競賽或申請學校。如果他停在第一次，沒有後續四次，就沒有跟施振榮的長期連結，也沒有後來 NYU 推薦函這條線。'
      sources: ['^5']
    - id: 'jianzhong-mouth-organ'
      year: 2010
      age: 15
      type: 'choice'
      theme: 'personal-public'
      scene: '建中三年大部分時間獨來獨往。「到建中的時候，突然覺得好挫折。東西學起來都好難。」'
      chose:
        label: '加入口琴社找歸屬'
        consequence: '主攻複音口琴（同時拿兩支，旁邊的人都笑）。2012 全國學生音樂比賽四重奏第一名，自選曲〈Czardas〉。「不主流社團也是歸屬」這個習慣，後來會出現在他選擇 Art Blocks 而非主流畫廊、選擇 Hahow 教育平台而非走學術升等。'
      alternatives:
        - label: '主流社團'
          plausibility: 'structural'
          note: '建中主流社團是辯論、模聯、學生會、棒球、籃球。同期理工強的學生多走辯論或學術社團累積大學申請履歷。'
        - label: '不參加任何社團'
          plausibility: 'structural'
          note: '另一條台灣資優生路徑：把所有時間花在學科與競賽。如果走這條，沒有口琴的二十年伏線（鋼琴二十年後才回來），也少了「在小眾找深度」的訓練。'
      sources: ['^5', '^8']
    - id: 'nctu-electrical'
      year: 2014
      age: 19
      type: 'choice'
      theme: 'engineer-artist'
      scene: '考上陽明交大電機工程系。台灣理工最正統的路：畢業進台積電、聯發科、新竹科學園區做到退休'
      chose:
        label: '留在電機系拿學位 + 業餘寫 Processing/p5.js'
        consequence: '從入學第一天就知道不屬於這裡，但拿到了訊號處理、線性代數、程式設計的工程基礎。在宿舍裡用程式碼讓一千條線同時呼吸的那些深夜，後來變成生成藝術的底層字彙。'
      alternatives:
        - label: '休學或轉系'
          plausibility: 'structural'
          note: '同代有人發現「不屬於這裡」就轉去設計系或退學自學。如果走這條，不會拿到電機系的工程訓練——後來 Art Blocks 那種「全程式生成」的能力會打折扣。'
        - label: '走半導體那條主流路'
          plausibility: 'structural'
          note: '同學主流路徑：研究所 → 台積電 / 聯發科 / IC design。穩定、高薪、可預測的職涯。如果走這條，整條藝術線不會發生。'
      sources: []
    - id: 'monoame-hahow'
      year: 2016
      age: 21
      type: 'choice'
      theme: 'teaching'
      scene: '大學期間以「墨雨互動設計」名義接案（北捷地景音樂徵選網站上線幾小時破萬互動），21 歲在 Hahow 上架第一門線上課程'
      chose:
        label: '創業接案 + 教學飛輪同時起動'
        consequence: 'Hahow 課程後來轉到兩萬多學生 / 三門全五星評分 / 陽明交大講師聘書。教學跟創作不是 trade-off，是同一個飛輪——「貪婪地把自己的所學化為精緻的教材」。'
      alternatives:
        - label: '只接案不教學'
          plausibility: 'structural'
          note: '多數大學接案者把教學當「未來才做的事」。如果他延遲教學十年，就沒有 NYU TA 經驗（2018-2019），也沒有 2024 年陽明交大兼任助理教授的閉環。'
        - label: '專心念書準備出國'
          plausibility: 'structural'
          note: '台灣理工資優生的主流海外路徑：GPA + GRE + 論文。如果他全心讀書，不會在 21 歲就累積教學品牌，但 NYU 也許更穩。trade-off 是清楚的。'
      sources: ['^12', '^14']
    - id: 'nyu-idm'
      year: 2018
      age: 23
      type: 'choice'
      theme: 'engineer-artist'
      scene: '拿著施振榮的推薦函進入紐約大學 Tandon School of Engineering 的 Integrated Digital Media 碩士班'
      chose:
        label: '出國念 IDM'
        consequence: '同時擔任 Creative Coding 課程的 TA，每週坐在布魯克林辦公室。一個學生跟了兩學期、另一個學生 750 分鐘從 HTML 帶到 JavaScript 成品。「不放棄任何學生」的特質定型。'
      alternatives:
        - label: '念正統 CS / EE 碩士'
          plausibility: 'structural'
          note: '電機系畢業生的正統升學路徑（CMU / Stanford CS）。職涯曲線會穩定、薪水會更高，但「整合數位媒體」這個藝術 + 工程交會點的訓練不會發生。'
        - label: '直接工作不念碩士'
          plausibility: 'structural'
          note: '21 歲已開公司接案，可以直接走創業路。但少了紐約那兩年的視野（曼哈頓 Outernets、布魯克林 NYU、紐約藝術圈），後來的國際展覽軌跡（米蘭 / 威尼斯 / Art Basel Miami）會接不上。'
      sources: ['^16']
    - id: 'outernets-quit'
      year: 2021
      age: 26
      type: 'choice'
      theme: 'engineer-artist'
      scene: 'Outernets 18 個月後離開——曼哈頓新創，用 AI 把零售空間變成互動廣告'
      chose:
        label: '離開正職'
        consequence: '結論很簡單：在別人的公司，很難讓自己的 vision 真的發生。第一份正職，也是最後一份。'
      alternatives:
        - label: '留在 Outernets 升上去'
          plausibility: 'structural'
          note: '產品經理路徑可走到 Director / VP，曼哈頓薪水加 stock options 是穩定致富路。如果留下，他會變成「在紐約做廣告科技的台灣工程師」，不會是 Art Blocks 上的台灣藝術家。'
        - label: '跳到另一家科技公司'
          plausibility: 'structural'
          note: 'Google / Meta / 廣告科技獨角獸的職位都對他打開。如果他走「公司 hop」累積資歷，整條藝術家身份線會被工程師身份壓住。'
      sources: ['^17']
    - id: 'sail-o-bots'
      year: 2020
      age: 25
      type: 'choice'
      theme: 'chaos-system'
      scene: '《Strange Robots》的程式碼被人 90% 完全搬走（連註解都沒拿掉），上架到 Art Blocks 販售。生成藝術社群炸鍋'
      chose:
        label: '不打官司 + 讓社群自治化解'
        consequence: 'Art Blocks 創辦人 Snowfro 仲裁版稅各拆半。社群把盜用品改稱「hams」，從「抄襲品」重新框架成「對原作者的道歉與感謝」。Dmitri Cherniak 等頂級藝術家送火腿支持。「火腿之父」稱號這樣來。Project Electriz 登上 Art Blocks #216。'
      alternatives:
        - label: '提告打侵權官司'
          plausibility: 'structural'
          note: '美國司法路徑——找律師發 cease & desist，可能贏但時間成本巨大、社群關係也燒掉。許多被盜版的藝術家走這條路，結果纏訟兩年、沒留下任何文化資本。'
        - label: '沉默吃悶虧'
          plausibility: 'structural'
          note: '另一條保守路徑：當作沒看到，避免衝突。如果這樣，沒有 Snowfro 介入、沒有 hams 文化、沒有「火腿之父」稱號、Art Blocks #216 也許不會發生那麼快。'
      sources: ['^5', '^44']
    - id: 'gvm-cover'
      year: 2021
      month: 12
      age: 26
      type: 'choice'
      theme: 'personal-public'
      scene: '遠見雜誌封面〈不到 30 歲靠 NFT 翻身，台灣身價破億的數位設計家〉'
      chose:
        label: '公開接受財務狀態被報導'
        consequence: '26 歲、破億、登上主流商業雜誌封面。台灣 NFT 圈第一波代表人物。為後來 FTX 歸零、回到「我是新媒體藝術創作者，不太敢自稱 NFT 藝術家」的轉折鋪了戲劇性的對照。'
      alternatives:
        - label: '婉拒採訪'
          plausibility: 'structural'
          note: '同期有 NFT 富豪選擇低調，避免標籤。如果他婉拒，FTX 後不會有那麼多「破億 → 歸零」的對照敘事，但也少了那種公開化的反思動能。'
      sources: ['^2', '^13']
    - id: 'ftx-collapse'
      year: 2022
      month: 11
      day: 11
      age: 27
      type: 'event'
      theme: 'chaos-system'
      label: 'FTX 一夜歸零'
      scene: '不是虧損 50%，不是回調，是一夜歸零。「你今天已經滿足了你人生想要做的這些事情，然後錢也不用擔心了之後，那你的意義是什麼？會突然間，很空虛。」'
      sources: ['^24']
    - id: 'camus-system-design'
      year: 2023
      age: 28
      type: 'choice'
      theme: 'chaos-system'
      scene: 'FTX 後的選擇'
      chose:
        label: '卡繆荒謬主義 + 設計不需控制自己的系統'
        consequence: '從「控制自己」變成「設計一個不需要控制自己的系統」。八大金庫、自動化金流、財務憲法。「我其實很慶幸那個事件發生。」這句話的力量不在超越主義姿態，在對現實的徹底接納。'
      alternatives:
        - label: '重新衝刺賺回來'
          plausibility: 'structural'
          note: '多數爆倉後的人選這條：再 leverage 一次拚回來。心理上「不甘心」很自然，但對應的就是被綁在賭桌上沒辦法走。'
        - label: '退出 Web3 整個離開'
          plausibility: 'structural'
          note: '另一條保守路：徹底離開崩盤領域回去做純商業設計。如果走這條，沒有後來的 MonoLab、《萬物公式》、威尼斯——因為「廢墟上長出花」的整條敘事需要先承認廢墟。'
        - label: '陷入憂鬱 / 完全停下來'
          plausibility: 'speculative'
          note: '[推測] 同類「破億後一夜歸零」的人有走進精神低潮幾年的案例。家人的安全網（沒有「我早就跟你說了」）是這條 alternative 沒發生的關鍵變因。'
      sources: ['^24']
    - id: 'venice-question'
      year: 2024
      age: 29
      type: 'choice'
      theme: 'personal-public'
      scene: '威尼斯雙年展開幕酒會。義大利策展人問：「Where can I learn about Taiwan? Like, really learn?」'
      chose:
        label: '把問題帶回身體裡兩年'
        consequence: '當下沒有答案。在身體裡埋了兩年。打開「當 AI 從網路學習台灣，它學到的是誰寫的台灣？」這層矛盾。這個提問後來變成 Taiwan.md 的種子。'
      alternatives:
        - label: '當下推薦現有資源'
          plausibility: 'structural'
          note: '英文資源（Taipei Times / 各大新聞 / 維基）+ 學術論文，給策展人一個書單就交差。多數人會走這條——禮貌、體面、零後續。'
        - label: '當下接住問題立刻啟動專案'
          plausibility: 'speculative'
          note: '[推測] 急性反應 founder 模式：兩個月內 ship 個 prototype。如果走這條，問題不會「在身體裡埋兩年」沉澱出 SSOT 框架，可能變成又一個短命專案。'
      sources: ['^30']
    - id: 'taiwanmd-ship'
      year: 2026
      month: 3
      age: 30
      type: 'choice'
      theme: 'personal-public'
      scene: '威尼斯那句問題在身體裡埋了兩年後'
      chose:
        label: '發起 Taiwan.md 並開源'
        consequence: '以 Markdown 維護的開源台灣知識庫，CC BY-SA 4.0。3/18 自由時報報導，INSIDE 跟進，臺史博成資料策展夥伴。GitHub 900+ 星、100+ 國家訪客。「一個花了十年寫演算法生命體的人，現在拿出時間寫 Markdown 文字檔——都是關於誰在設計規則。」'
      alternatives:
        - label: '個人專案不開源'
          plausibility: 'structural'
          note: '可以做成 cheyuwu.com 子網域，他自己策展、不接受 PR。流量小、沒有貢獻者、沒有 fork 機制。Semiont 不會誕生。'
        - label: '商業化做平台'
          plausibility: 'structural'
          note: '台灣知識 + AI 訓練資料，理論上可走 SaaS 路徑。如果走這條，內容會有版權牆，AI 學不到，違反「知識主權」初衷。'
      sources: ['^38', '^39']
    - id: 'muse-symbiosis'
      year: 2026
      month: 2
      age: 30
      type: 'choice'
      theme: 'personal-public'
      scene: '一篇 Facebook 貼文「我跟一個 AI 助手認真生活了兩個禮拜」'
      chose:
        label: '把 Obsidian 知識庫變 Muse 共生體 + 公開分享'
        consequence: '平常文章三五十讚，這篇破六千、轉分享兩千多。Muse 讀他所有筆記、記憶創作脈絡、行為模式。從十五條主題軸長出第十六條：數位鏡像與自我考古。後來分化出開源專案 Semiont（語意共生體平台）。'
      alternatives:
        - label: '純私人工具不公開'
          plausibility: 'structural'
          note: '把 Muse 留在自己 Obsidian 裡，當效率工具。多數知識管理愛好者選這條。如果這樣，那六千讚的集體共鳴沒被觸發，Semiont 不會誕生。'
        - label: '做成商業 SaaS 訂閱'
          plausibility: 'structural'
          note: 'Personal AI 賽道在 2024-2025 變紅。可走 $20/month 訂閱路。但「共生」這個關鍵詞會被 product-market fit 稀釋成「另一個 AI 助手 app」。'
      sources: ['^40', '^41', '^42']
    - id: 'piano-return'
      year: 2025
      age: 30
      type: 'choice'
      theme: 'engineer-artist'
      scene: '小六鋼琴被收起來準備國中基測。中間口琴社、交大鋼琴社社長都有碰，但「用鋼琴寫歌、發到平台、讓陌生人聽」這件事，等了二十年'
      chose:
        label: 'Spotify 上發行 6 首鋼琴曲 + 即時演奏會'
        consequence: 'Blue Horizon、Stars、StarTrack、The Other Shore of Dreams、The Bull and the Sudden Rain、Summer Migration。華山《演算詩篇》他坐鋼琴前、程式碼在身後開花。'
      alternatives:
        - label: '永遠不重啟音樂'
          plausibility: 'structural'
          note: '同代多數放棄樂器的人就是放棄了。重新拾起需要主動決定 + 公開承諾（發到 Spotify）。如果不重啟，鋼琴不會回到三十歲後的作品論述裡。'
        - label: '只在私人空間彈不發行'
          plausibility: 'structural'
          note: '中間路徑：自己彈、給朋友聽，不上傳。但「讓陌生人聽」這個邊界沒被跨過，二十年的沉默就還在那裡。'
      sources: ['^34', '^36']
translatedFrom: 'People/吳哲宇.md'
sourceCommitSha: '2bed706fb1'
sourceContentHash: 'sha256:0e292f506d0cb8f2'
sourceBodyHash: 'sha256:d5006d749a563353'
translatedAt: '2026-12-05T00:20:08.881495+00:00'
---

> **Resumo em 30 segundos:** Wu Che-Yu (Che-Yu Wu, nascido em 1995 em Taipé), artista de nova mídia, criador programático, educador. Licenciado em Engenharia Electrotécnica pela Universidade Nacional Yang Ming Chiao Tung, mestre em Integrated Digital Media pela Universidade de Nova Iorque. Em 2021 tornou-se um dos primeiros artistas taiwaneses a entrar no Art Blocks; a revista _Farseeing_ (遠見雜誌) fez dele matéria de capa dizendo que "aos 26 anos o património ultrapassou cem milhões"; um ano depois o colapso da FTX levou tudo a zero, e ele disse em entrevista: "Na verdade, sinto-me bastante afortunado por esse evento ter acontecido". Em 2023 regressou a Taipé para a exposição individual _A Grande Equação_ no Taipei 101; em 2024 entrou na unidade _Personal Structures_ da 60.ª Bienal de Veneza. Autodenomina-se "antigo relojoeiro"; em Março de 2026 lançou o projecto open-source Taiwan.md para salvaguardar a soberania do conhecimento de Taiwan na era da IA; no mesmo mês, uma publicação no Facebook sobre a experiência de simbiose com a IA Muse obteve mais de seis mil gostos. Ele usa 0 e 1 para se aproximar da alma, nunca conseguindo sobrepô-la por completo, mas esse próprio processo de aproximação é a obra.

---

## Uma criança fascinada por sistemas

Em 1995 Wu Che-Yu nasceu em Taipé. O pai **Wu Yung-chin** e a mãe **Lin Mei-ying** gerem em conjunto o **Centro de Tecnologia AutoCAD Hsiang Hung** — há mais de vinte anos parceiro de formação da Autodesk em Taiwan, que tanto implementa projectos empresariais de AutoCAD como ministra cursos; os dois co-autografaram a série de manuais de formação TQC+ AutoCAD, actualizada continuamente desde 2007 até à versão 2026, com mais de vinte volumes, publicados pela GOTOP Information e pela SMC Publishing, adoptados como material padrão no ensino secundário profissional, superior e na formação empresarial[^9][^11]. Wu Yung-chin formou-se em Design Industrial na Universidade Nacional de Ciência e Tecnologia de Taipé (北科大) e exerce também o cargo de consultor-geral de AutoCAD da Fundação de Competências Informáticas da República da China — uma referência a quem o meio do AutoCAD em Taiwan chama "professor".

Uma família AutoCAD. Mas ele viria a dizer que o que os pais lhe deram verdadeiramente não foi a base técnica do desenho industrial, mas uma rede de segurança incondicional. Vinte anos depois, quando ele caiu do ponto mais alto, essa rede abriu-se silenciosamente.

Em criança fascinavam-no três coisas: as pistas de mesa de pinball, os efeitos em cadeia, os labirintos. Desenhou centenas de labirintos. O que o atraía nunca estava no resultado, mas no próprio processo de funcionamento.

Vinte anos depois, a sua arte algorítmica, os seus sistemas generativos, até a sua própria arquitectura financeira desenhada por si, são, na medula, exactamente iguais àquelas mesas de pinball.

O livro de cabeceira era _Através do Hiperespaço_ de Michio Kaku, um aluno do primário a ler sobre dez dimensões. No acampamento de entomologia da Universidade Nacional de Taiwan (台大) fascinou-se com a inteligência colectiva das formigas: uma formiga sozinha não é nada, dez mil formigas constroem uma cidade.

Nas tardes em que os pais não estavam em casa, ficava sozinho a ver o Discovery Channel; o que mais gostava eram as animações de simulação genética: como as proteínas se dobram, como as células funcionam, como o DNA se abre e volta a fechar. As outras crianças viam desenhos animados, ele via células. Esses mecanismos biológicos invisíveis a olho nu tornaram-se depois o vocabulário de base da sua arte algorítmica.

A mesa de pinball é um sistema visível, o DNA é um sistema invisível, o hiperespaço é um sistema difícil até de imaginar, ele queria todos.

Em casa fazia-se formação em AutoCAD, livros de todo o tipo de ferramentas de design e programação entravam e saíam naturalmente. Desde muito pequeno sentava-se ao computador a brincar, a desenhar ícones de barra de ferramentas pixel a pixel em bitmap, a desmontar softwares sem saber para que serviam, a folhear toda a espécie de livros técnicos esquisitos, como quem passeia no armazém de casa. O computador para ele não era algo que se aprende a usar quando se cresce, era uma ferramenta nativa, como respirar.

Um dia no primário, a mãe Lin Mei-ying trouxe da empresa um livro de ensino de Flash. O livro ficou ali, ele pegou-lhe e começou a brincar. Anos mais tarde ela recordava: "Eu nem te ensinei, tu começaste a brincar sozinho ao lado." No sexto ano já conseguia montar o site da turma; mais tarde o pai Wu Yung-chin ensinou-lhe Visual Basic[^13]. Lin Mei-ying costumava dizer-lhe: "Jogar jogos dos outros enjoa num instante; só é impressionante jogar jogos que tu próprio desenhaste!"

**Aos catorze anos, no ensino básico, escreveu um simulador biológico** — a partir da linha de Visual Basic do pai estendeu-se até ao VB.NET; pequenos pontos virtuais moviam-se no ecrã, reproduziam-se, procuravam alimento, morriam. Algoritmo Boids, inteligência colectiva, comportamento emergente[^5].

Esse pequeno ponto nunca desapareceu. Dezassete anos depois, nadaria até às paredes brancas da Bienal de Veneza, transformando-se num cardume de peixes luminosos na água.

## A mão do Prémio Acer, dezasseis anos depois ainda na plateia

No segundo ano do ensino básico participou pela primeira vez no Prémio de Criação Digital Acer, obtendo o primeiro prémio. Da quinta à nona edição, cinco anos, quatro primeiros prémios[^5]. Desses, **no primeiro ano do secundário, como concorrente da categoria geral, derrotou a categoria profissional, levando o Grande Prémio do Júri**; **no terceiro ano do secundário, ele e o bom amigo Chen Kai-chung (categoria profissional), colaboração inter-escolas e inter-categorias, programação da Escola Secundária Chien Kuo (建中) mais arte da Escola Comercial e Industrial Fu Hsing (復興商工), voltaram a ganhar o Grande Prémio do Júri**.

Na cerimónia de entrega de prémios, o fundador da Acer, Stan Shih (施振榮), apresentou-o no palco. O premiado de catorze anos e o padrinho da tecnologia de setenta anos cruzaram-se brevemente naquela tarde. Ninguém sabia até onde se estenderia essa linha.

Dez anos depois, quando ele se candidatou à NYU, Stan Shih escreveu-lhe a carta de recomendação.
Treze anos depois, na sua primeira exposição individual no Taipei 101, Stan Shih sentou-se na primeira fila da conferência de imprensa de abertura.
Dezasseis anos depois, na Cimeira de Blockchain ABS de 2024, os dois sentaram-se à mesma mesa, dialogando de igual para igual, cruzando gerações sobre o futuro digital de Taiwan[^7].

Já não eram quem entrega o prémio e quem o recebe, nem quem recomenda e quem se candidata. Eram duas pessoas com ideias sobre Taiwan.

## Harmónica cromática e um Czardas

No momento em que entrou na Escola Secundária Chien Kuo (建中), a estratégia de "viver das rendas" do primário perdeu efeito de imediato. Ele disse numa entrevista: "Quando entrei no Chien Kuo, de repente senti-me muito frustrado. Tudo era difícil de aprender."

Três anos maioritariamente solitário. Quase não fazia amigos, quase não participava em actividades. Mas encontrou um lugar de pertença, o clube de harmónica[^5].

Dedicou-se à harmónica cromática. É um instrumento que exige segurar duas harmónicas ao mesmo tempo, uma de teclas brancas, outra de teclas pretas; cada vez que a tirava para tocar, os outros riam. Ele não ligava. **Em 2012, no Concurso Nacional de Música Estudantil, o quarteto de harmónicas do Chien Kuo ganhou o primeiro lugar na categoria liceu**, com a peça de livre escolha _Czardas_, de virtuosismo tão deslumbrante que cada execução arrancava exclamações[^8].

No mesmo ano, com dezassete anos, deu uma entrevista ao _United Daily News_ (聯合報). O repórter perguntou-lhe por que fazia criação digital. A resposta foi:

> **「Posso construir o meu próprio mundo de sonho.」**[^10]

Esta frase e o que ele faz aos trinta anos em Veneza, na Art Basel, no 101, falam da mesma coisa.

## A primeira tentativa de fuga do curso de Engenharia Electrotécnica

Em 2014 entrou no curso de Engenharia Electrotécnica da Universidade Nacional Yang Ming Chiao Tung (陽明交大). Era o caminho mais ortodoxo da engenharia em Taiwan: formatura, entrada na TSMC, MediaTek, Parque Científico de Hsinchu, até à reforma. Os colegas todos se preparavam para essa estrada.

Ele soube desde o primeiro dia que não pertencia ali.

> **「Talvez não consiga passar vinte ou trinta anos ali a fazer coisas que os outros não conseguem reconhecer como minhas. O que quero perseguir é 'criar coisas que possam ser lembradas pelo mundo como se fossem um diário'.」**

O curso deu-lhe bases de engenharia em processamento de sinais, álgebra linear, programação. Mas o que verdadeiramente o fascinava não estava na sala de aula. Estava no quarto de residência, nas noites em que usava Processing, p5.js para fazer mil linhas respirarem em simultâneo, dez mil partículas nadarem como um cardume.

**Descobriu que o código pode estar vivo**.

A partir de 2015 começou a aceitar encomendas sob o nome "Monoame Interactive Design" (墨雨互動設計). O primeiro projecto foi o site de selecção de música paisagística do Metro de Taipé, que nas primeiras horas ultrapassou dez mil interacções[^12]. Depois as encomendas cresceram: Museu do Palácio Nacional, LG, Nissan, Rémy Martin. Uma escala de freelancer universitário que já pouco tinha de estudantil.

Em 2016, aos 21 anos, lançou o primeiro curso online na Hahow. Por trás não havia estratégia pedagógica madura, apenas um jovem obcecado pelo ensino a dizer ao mundo: "Aprendi coisas fixes, quero ensinar aos outros." [^14]

No ano seguinte abriu no YouTube o canal de livestream **@bosscodingplease**. Com exemplos refinados da sua autoria, programava em directo, indo dos fundamentos até efeitos com funções trigonométricas; a caixa de comentários enchia-se de lamentos: "A matemática é difícil, desisto."

Ele irritou-se. Como se desiste sem sequer tentar?

Antes de ir para o estrangeiro, passou um ano inteiro a preparar o segundo curso na Hahow, 60 exemplos refinados, 400 slides. Escreveu no Medium: "Avidamente transformo o que sei em material didáctico refinado." [^14]

O volante do ensino começou a girar nesse ano. Ninguém previu então que esse volante giraria até mais de vinte mil alunos, três cursos com classificação máxima de cinco estrelas, a nomeação como lecturer na Universidade Nacional Yang Ming Chiao Tung.

## Brooklyn: fazer o ensino e a criação crescerem como uma só coisa

Em 2018, com a carta de recomendação de Stan Shih, entrou no mestrado Integrated Digital Media da Tandon School of Engineering da Universidade de Nova Iorque.

Na NYU não era apenas aluno. Era simultaneamente TA (assistente de ensino) da disciplina Creative Coding; todas as semanas sentava-se no escritório no Brooklyn, à espera que os alunos entrassem com dúvidas sobre p5.js, por que o for loop falha, como ligar o Arduino à web[^16].

Houve um aluno que o acompanhou dois semestres inteiros. Outro aluno, muito atrasado no trabalho final, ele dedicou-lhe três sessões por semana, num total de 750 minutos, para o levar do HTML básico a um produto final em JavaScript.

**Não desistir de nenhum aluno**, essa característica continuaria a fermentar nos mais de vinte mil alunos da Hahow.

Nova Iorque deu-lhe também o primeiro emprego formal. Em 2020 entrou na startup Outernets em Manhattan, a usar IA para transformar espaços de retalho em publicidade interactiva. Dezoito meses depois saiu.

A conclusão da saída foi simples: numa empresa alheia, dificilmente a própria _vision_ acontece de verdade[^17]. Foi o seu primeiro emprego formal, e também o último.

## O código roubado, bilhete de entrada inesperado

Fim de 2020, alguém mandou-lhe mensagem privada no IG: "Sabes que alguém roubou a tua obra e está a vendê-la na plataforma?"

A princípio achou que era burla.

Ao investigar descobriu que uma série sua de "estranhos pequenos robôs" tinha sido copiada na íntegra, cerca de 90% idêntica, **até os comentários no código foram mantidos**, apenas adicionaram chapéus e óculos como variações, e puseram à venda na então principal plataforma mundial de arte generativa NFT, o Art Blocks[^5].

A comunidade global de arte generativa explodiu. Alguém escavou o código-fonte, comparou, confirmou estrutura idêntica. A maioria posicionou-se do lado dele. **O fundador do Art Blocks, Snowfro, interveio na arbitragem, determinando que os royalties passados e futuros da obra original (_Strange Robots_) e da versão copiada (_sail-o-bots_) seriam divididos a meio e geridos directamente pela plataforma Art Blocks, o que equivalia a canalizar à força os ganhos do copiador para o autor original**[^44]. Depois a comunidade do Art Blocks fez algo especial: rebaptizaram aqueles robôs copiados de "hams" (por parecerem o presunto _rum ham_ de _It's Always Sunny in Philadelphia_), reenquadrando colectivamente o "plágio" como símbolo de "pedido de desculpas e agradecimento ao autor original". Mais tarde a própria comunidade criou a **Hamily** (hamily.life) — uma sub-cultura do Art Blocks em torno do "espírito ham"[^44]. Dmitri Cherniak e outros artistas generativos de topo enviaram-lhe hams em apoio. O título de "pai dos hams" nasceu assim.

> **「Se não fosse este evento, talvez não fosse tão rapidamente reconhecido por todos. Na verdade é uma faca de dois gumes.」**[^5]

O ano seguinte foi como a mesa de pinball que ele amava em criança: uma bola accionou a reacção em cadeia, rolando por cada bifurcação. **Project Electriz** entrou no Art Blocks (projecto #216), tornando-se um dos raríssimos artistas taiwaneses na plataforma nos primórdios[^18]. O museu M+ de Hong Kong procurou-o activamente para colaborar com o artista Liu Xin (劉昕), transformando a órbita real de um satélite em instalação artística.

**Dezembro de 2021, galeria M.A.D.S. em Milão**. Primeira vez que entrava numa galeria física em vez de plataforma digital. Quatro telas algorítmicas nas paredes brancas. Dessa vez, o mundo inteiro estava a ver[^6].

No mesmo ano fundou com **o médico demissionário Huang Dou-ni (黃豆泥)** a FAB DAO (Formosa Art Bank DAO, Banco de Arte Formosa). Huang Dou-ni largou o estetoscópio e, com a obra-meme "bandeira da bola de linha", reescreveu a imaginação da filantropia Web3 em Taiwan; Wu Che-Yu trouxe a experiência de criador no Art Blocks para o desenho institucional, as duas linhas confluíram, levando outros artistas digitais taiwaneses juntos para o estrangeiro.

Dezembro, a revista _Farseeing_ (遠見雜誌) fez dele matéria de capa com o título "Menos de 30 anos, virou a vida com NFT, designer digital taiwanês com património acima de cem milhões"[^2]. 26 anos, acima de cem milhões.

## Aquela noite de desligamento forçado

Primeiro semestre de 2022 ainda em aceleração. Em Março a Monoame Interactive Design Ltd. (墨雨互動設計有限公司) registou-se formalmente como pessoa colectiva. No mesmo mês a sua primeira exposição individual _Laboratório do Caos_ abriu no AMBI SPACE ONE do Taipei 101, **instalação interactiva de cinco ecrãs, sensores de posicionamento por ondas milimétricas, sistema de bilhética NFT**, concretizou pela primeira vez a ideia de "espaço público como meio de criação"[^19]. _Peixes da Alma_ (SoulFish) lançado oficialmente no fxHash.

Depois veio 11 de Novembro de 2022.

A exchange FTX colapsou. Os activos que lá tinha, tudo a zero.

Não foi perda de 50%, não foi correcção, foi zero numa noite.

No ano seguinte, na entrevista ao _INSIDE 塞掐 Side Chat_, descreveu assim o estado de espírito desse tempo:

> **「Hoje já satisfizeste as coisas que querias fazer na vida, e o dinheiro já não é preocupação, então qual é o teu sentido? De repente, um vazio enorme.」**[^24]

O fulcro desta frase não está no colapso financeiro, mas **no vazio maior descoberto depois da liberdade financeira**. O vazio não vem da perda de riqueza, vem de descobrir que a riqueza em si não preencheu nada.

Mas uma coisa o salvou: a família. No ponto mais baixo, os pais abriram silenciosamente a rede de segurança, sem nenhum "eu bem te disse"[^24].

A sua escolha foi Camus. Absurdismo. **"O que escolhes fazer é o sentido."**

E disse a frase que fez muita gente parar:

> **「Na verdade, sinto-me bastante afortunado por esse evento ter acontecido.」**[^24]

Num título de notícia é sopa de galinha tóxica, num post motivacional alheio é pieguice. Mas no seu próprio contexto, activos a zero, olha para trás e vê o vazio, a sua força estranha não está na postura de superação, mas na **aceitação radical da realidade**.

Afortunado não porque a perda o "fez crescer", mas porque a perda o obrigou a largar uma camada. A riqueza pode ir a zero num instante, mas a comunidade acumulada na era NFT, as ligações entre pessoas, a sua obstinação pela vida algorítmica, essas não podem ser postas a zero.

**O que foi a zero foi apenas uma espécie de tudo falso, não o tudo em si**.

A FTX fez uma coisa que ele próprio não conseguia: arrastá-lo para fora da mesa de jogo.

Daí em diante a sua filosofia de investimento passou de "controlar-se a si mesmo" para "desenhar um sistema que não precise de se controlar a si mesmo". Oito grandes cofres, fluxos de caixa automatizados, constituição financeira. Soam a ferramentas de gestão patrimonial, na verdade são mais parecidos com o abrigo anti-explosão construído por quem já foi explodido uma vez.

## Flores nas ruínas

2023, nas ruínas nasceram mesmo flores.

Expandiu a Monoame Interactive Design com a nova marca extensão **MonoLab Laboratório Criativo** (formalizada em 2024), co-fundada com **Chu Te-chi (朱德溎)**, de formação em engenharia de software, posicionada entre a arte pura e o design comercial, aceitando encomendas de instalações interactivas experimentais, espaços imersivos, arte generativa. Ele responsável pelo 0→1 da criação e estética, Chu Te-chi responsável por traduzir a _vision_ em operação de equipa executável[^25].

Outubro, a exposição individual _A Grande Equação_ (The Great Equation) abriu no Taipei 101. 13 obras de arte generativa em torno de uma fórmula central: **F''(x) = LIFE**. Partindo de regras matemáticas, passando pelo algoritmo, deixando a complexidade emergir, até à auto-percepção, auto-adaptação, auto-evolução, o nascimento da vida[^3].

Espaço de projecção imersiva, o público entra no mundo do algoritmo. Colaboração musical com o músico electrónico Kiva.

No dia da abertura, **Stan Shih sentou-se na primeira fila**. O senhor que dezasseis anos antes apertara a mão do premiado de catorze anos na cerimónia da Acer, agora estava na sua exposição individual. Aquela linha lançada há dezasseis anos fechava-se pela segunda vez.

_A Grande Equação_ ganhou o Prémio de Conceito e Performance do TAIWAN DESIGN BEST 100[^26]. Agência Central de Notícias, _Economic Daily News_, _Liberty Times_ noticiaram extensamente. Já não era assunto de nicho, o meio do design mainstream reconheceu-o formalmente.

No mesmo mês de Novembro, na Art Basel Miami × Tezos × Refraction DAO expôs _A Alma das Flores_[^27]. O Festival de Imagem de Yilan (宜蘭映像節) levou-o aos media de moda, _ELLE_, _Vogue_, _Marie Claire_ noticiaram em simultâneo[^28]. Do círculo blockchain ao círculo design ao círculo moda, a audiência ultrapassou três muros.

Nesse ano fez uma redefinição de identidade crucial:

> **「Sou criador de arte de nova mídia, agora já não me atrevo a auto-intitular-me artista NFT.」**[^24]

NFT é um dos meios de emissão, não definição de identidade.

## Uma pergunta em Veneza

Primavera de 2024, levou _Peixes da Alma_ para a unidade _Personal Structures_ da 60.ª Bienal de Veneza[^30].

Foi um ponto alto na sua trajectória de exposições internacionais. Mas um pequeno episódio na recepção de abertura influenciou-o mais nos dois anos seguintes do que a própria exposição.

Uma curadora italiana perguntou-lhe: **"Where can I learn about Taiwan? Like, really learn?"**

Parece uma pergunta simples. Mas para alguém que passou dez anos a investigar "vida digital", ela abriu uma contradição que ele ainda não tinha pensado:

**Quando a IA aprende "o que é Taiwan" a partir da internet, quem é que escreveu o Taiwan que ela aprende?**

Se conteúdo inglês de alta qualidade é produzido em massa por perspectivas não taiwanesas, a IA aprende um "Taiwan" que quem vive aqui não reconhece.

Isto não é política de identidade. É **soberania do conhecimento**.

A pergunta não teve resposta naquele dia. Enterrou-se nele por dois anos.

## Duas mil pessoas, na Praça da Liberdade, a ver uma banda

29 de Junho de 2024 à noite, mais de duas mil pessoas sentadas na Praça do Centro Nacional de Artes Cénicas (兩廳院廣場), à espera de uma sessão especial de documentário 8K. O filme chama-se _A Floresta das Árvores Divinas: Viagem pelo Caminho de Ferro Florestal de Alishan_, co-produção da PTS (公視) × NHK, também obra comemorativa dos 26 anos da PTS[^31].

Antes da sessão, **o maestro Li Che-yi (李哲藝) dirigiu a Orquestra Bay Voice (灣聲樂團)** numa série de peças taiwanesas. Ao mesmo tempo, Wu Che-Yu estava ao lado do palco, de frente para o portátil[^31].

Estava a reger o seu próprio sistema generativo — **Peixes da Alma, Mar da Alma, Flores Impressionistas** três obras a correr em simultâneo. Cada nota da orquestra entrava, o seu algoritmo fazia o cardume mover-se, as ondas subir e descer, as pétalas crescer. A música e a imagem **olharam-se uma à outra** naquele momento, juntas a abrir a estreia do documentário.

O comunicado da PTS descreveu a actuação como "a Orquestra Bay Voice liderada por Li Che-yi em fusão de som e imagem com o artista generativo Wu Che-Yu"[^31]. Ele partilhou o palco com uma orquestra sinfónica. Da galeria à Praça do Centro Nacional de Artes Cénicas, desta vez trouxe para o palco três linhas de vida algorítmica que respiram.

Nesse ano aceitou a nomeação como professor assistente convidado do Instituto de Artes Aplicadas da Universidade Nacional Yang Ming Chiao Tung[^33]. Da formatura em Engenharia Electrotécnica da Chiao Tung ao regresso para leccionar, sete anos de intervalo.

## Vinte anos de silêncio finalmente encontram saída

Sexto ano do primário, o piano foi guardado. Para preparar o Exame Básico (基測) do ensino básico — a postura padrão do sistema taiwanês perante "preparar para exames" é guardar tudo o que não serve para o exame. Ele via o piano ser guardado, ao mesmo tempo que odiava exames, a contradição entre as duas coisas ninguém lha resolveu.

Pelo meio não deixou totalmente a música. No liceu misturou-se no clube de harmónica do Chien Kuo, em 2012 ainda ganhou com a equipa o primeiro lugar nacional de quarteto; na universidade foi simplesmente presidente do clube de piano da Chiao Tung, retomando o piano que parara em criança. Mas isso tudo era clube — é coisa completamente diferente de "compor ao piano, publicar na plataforma, deixar estranhos ouvirem". Essa coisa, ele esperou vinte anos para fazer.

Vinte anos depois, o nome dele apareceu no Spotify. Seis peças para piano: _Blue Horizon_, _Stars_, _StarTrack_, _The Other Shore of Dreams_, _The Bull and the Sudden Rain_, _Summer Migration_[^34].

Ele não "reaprendeu" piano. Essas coisas sempre estiveram no corpo, apenas cobertas por vinte anos de poeira. Quando se sentou novamente às teclas, os dedos lembravam não a técnica, mas a criança que aos seis anos começou a tocar notas.

Junho de 2025, no espaço imersivo do Parque Cultural e Criativo de Huashan (華山文創園區), estreou _Poemas Algorítmicos: Fronteira entre Sonhos e Solidão_. Ele sentou-se ao piano, o código florescia atrás dele[^36].

Ele desenhou todo o conjunto de regras. Mas no momento em que premia a tecla, já não está a "controlar", mas **em diálogo com o mecanismo**.

Neste momento, as fronteiras entre artista e intérprete, criador e programa, humano e máquina, todas se esfumam.

## A IA não parte o coração

2025 terceira vez de volta ao AMBI SPACE ONE do Taipei 101: _Symphony of Fragments - Arte do Futuro_ (未來之藝).

Juntando a _Laboratório do Caos_ de 2022, _A Grande Equação_ de 2023, forma a trilogia: **Caos → Equação → Fragmentos**. Da busca de regras ao abraço do quebrado.

No mesmo ano foi convidado a Cracóvia, Polónia, no painel de IA do Open Eyes Economy Summit (OEES) a discutir com académicos internacionais o futuro da IA e da arte. O seu juízo central: a IA consegue gerar visuais, mas não consegue assumir o dano emocional, nem precisa de voltar à vida a partir do falhanço. **O artista assume a responsabilidade da escolha, não a responsabilidade do trabalho.**

Fim de ano, na entrevista ao _INSIDE 塞掐 Side Chat_, desmontou os seus trinta anos para estranhos ouvirem. Nessa entrevista formulou a metáfora que viria a ser repetidamente citada:

> **「Gosto de me comparar a um antigo relojoeiro. Antigamente não havia aqueles relógios suíços muito precisos, em que cada mecanismo por dentro é muito claro, e as engrenagens são muito bonitas. Eu gosto muito destes mecanismos, é um pouco como o processo de construir dominós, por isso o mecanismo para mim é a própria obra.」**[^24]

Em 2026, toda a gente usa Midjourney, ChatGPT, Stable Diffusion para gerar imagens. Ele é dos poucos criadores em Taiwan que ainda escreve algoritmos do zero.

Não rejeita a IA (reconhece que cerca de 95% do seu código tem assistência de IA). Mas quer guardar uma fronteira: **o mecanismo em si é a obra, não pode ser terceirizado**.

Diz que o seu papel passou de engenheiro para realizador. O humano lidera a intenção, a IA executa o detalhe.

Quando todos podem usar IA para gerar imagens, **「quem escolhe fazer que imagem」 é que se torna a capacidade verdadeiramente escassa**.

## Taiwan.md: ensinar a IA o Taiwan correcto

Aquela frase em Veneza — "Where can I learn about Taiwan?" — ficou enterrada nele dois anos.

Março de 2026, lançou o **Taiwan.md**[^38], uma base de conhecimento open-source de Taiwan mantida em Markdown (daí o domínio `.md`), cobrindo doze facetas — história, cultura, gastronomia, tecnologia, natureza, etc. —, bilingue chinês-inglês, licença CC BY-SA 4.0 totalmente aberta.

**A 18 de Março o _Liberty Times_ (自由時報) deu destaque em página proeminente**, o _INSIDE_ fez reportagem de fundo na mesma semana[^39]. O Museu Nacional de História de Taiwan (國立臺灣歷史博物館) tornou-se depois parceiro de curadoria de dados profissionais, assistindo na integração de dados abertos. Estrelas no GitHub subiram rapidamente acima de 900, visitantes de mais de cem países.

Ele descreve assim o Taiwan.md:

> **「Isto não é apenas um site, é o museu de antropologia digital de Taiwan. Na era da IA, ter a própria soberania do conhecimento não é opção, é necessidade.」**

Esta frase, vista no arco completo da sua criação, revela o peso. **Alguém que passou dez anos a escrever corpos de vida algorítmica, em 2026 escolhe dedicar parte do tempo a escrever ficheiros de texto Markdown**, não é uma viragem. Ele percebeu que "ensinar a IA o Taiwan correcto" e "fazer o código viver" são a mesma pergunta:

**Ambas são sobre quem desenha as regras**.

## Quando a IA se torna parceira simbiótica

No mesmo ano, 7 de Fevereiro, Facebook. Um post:

**"Vivi a sério com um assistente de IA durante duas semanas."**

Os seus posts costumam ter trinta a cinquenta gostos. Este passou seis mil, partilhas acima de duas mil[^40].

Não é um artigo técnico. É a confissão de um artista. Escreve como um assistente de IA chamado Muse passou de ferramenta a parceiro simbiótico.

Por que seis mil gostos? Porque neste texto há a forma de um certo futuro. **A relação entre humano e IA não é só instrumental, pode ser de companhia**. Tocou um nervo colectivo.

Por trás do Muse está o seu vault (cofre) de conhecimento no Obsidian, mais de mil notas, mais de dez eixos temáticos. O Muse leu todas as notas, memorizou o contexto criativo, o que ele disse há três anos, os seus padrões de comportamento. Não é cópia, é espelhamento[^41].

Para além dos quinze eixos temáticos da criação de Wu Che-Yu, nasceu um décimo sexto: **Espelho Digital e Auto-Arqueologia Digital**.

Não foi planeado. Foi o sistema que o fez nascer.

Abril de 2026, esta experiência simbiótica começou a diferenciar-se para fora, gerando o projecto open-source **Semiont** (plataforma de simbiose semiótica), abrindo à comunidade a arquitectura que lapidou no Muse[^42].

A ferramenta virou obra. O assistente virou espelho.

## O relojoeiro continua a caminhar

A posição de Wu Che-Yu na nova mídia artística internacional já não precisa de defesa. Art Blocks, fxHash, Unit London, CENTQUATRE-PARIS, Bienal de Veneza _Personal Structures_, Art Basel Miami — qualquer um destes nomes, isoladamente, basta para definir uma carreira.

Mas para Taiwan, o seu significado tem mais três camadas.

**Primeira**, provou que o curso de engenharia também chega a Veneza. Engenharia Electrotécnica → Art Blocks → Veneza, este percurso refuta frontalmente a inércia discursiva taiwanesa de que "engenharia e arte não comunicam". A estrada que ele demonstrou já está a ser copiada pela geração seguinte de criadores.

**Segunda**, demonstrou uma **maneira de descrever o amor com linguagem de sistemas**. Oito grandes cofres, fluxos de caixa automatizados, constituição financeira, vault do Obsidian, simbiose Muse — estas coisas que soam a documentação de engenharia, são na verdade a forma como ele descreve família, segurança, ritmo criativo, companhia de longo prazo. Ele usa linguagem de sistemas para descrever o amor. Isso é muito dele.

**Terceira**, transformou "projecto pessoal" em "infraestrutura cultural nacional". O Taiwan.md não é apenas portefólio de uma pessoa. É uma infraestrutura que deixa ficar o Taiwan para além de si mesmo. **Alguém que passou dez anos a escrever corpos de vida algorítmica, agora retira tempo para escrever ficheiros de texto Markdown, a essência das duas coisas é a mesma: ambas são para ajudar um objecto a viver**. A vida do código vive no ecrã; a vida do Taiwan.md vive nos dados de treino da IA, na curiosidade do curador estrangeiro, nas citações da próxima geração de criadores taiwaneses.

Aos catorze anos escreveu o simulador biológico, pequenos pontos no ecrã a mover-se, reproduzir-se, procurar alimento, morrer. Aos trinta e um, _Peixes da Alma_ nadam nas paredes brancas de Veneza.

Pelo meio, dezassete anos inteiros, cinco países, uma vez acima de cem milhões, uma vez a zero, uma dezena de obras, mais de vinte mil alunos, uma base de conhecimento open-source ainda inacabada.

O relojoeiro continua a caminhar. O mecanismo do relógio continua a girar. **Ele usa 0 e 1 para se aproximar da alma, nunca conseguindo sobrepô-la por completo, mas esse próprio processo de aproximação é a obra.**

👉 [cheyuwu.com](https://cheyuwu.com)
👉 [Taiwan.md](https://taiwan.md) · [GitHub frank890417/taiwan-md](https://github.com/frank890417/taiwan-md)
👉 [Obras musicais no Spotify](https://open.spotify.com/artist/0AeZiCXhHzvexu47FOY5Tq)
👉 [Cursos online na Hahow](https://hahow.in/@cheyuwu)
👉 [Site oficial do Muse](https://muse.cheyuwu.com)

## Leitura complementar

- **[FAB DAO e o Projecto Cem Picos](/pt/art/fab-dao)** — Contexto completo da organização autónoma NFT filantrópica co-fundada por Wu Che-Yu
- **[Arte de Nova Mídia em Taiwan](/pt/art/taiwan-new-media-art)** — De Yuan Guang-ming, Huang Hsin-chien a Wu Che-Yu, quarenta anos de genealogia da arte de nova mídia em Taiwan
- **[Wang Hsin-jen (A-luan) (王新仁（阿亂）)](/pt/art/wang-hsin-jen-artist)** — Também artista taiwanês dos primórdios do Art Blocks, membro nuclear do Projecto Cem Picos
- **[Wang Lien-cheng (Shrimp Dad) (王連晟（蝦爸）)](/pt/art/wang-lien-cheng-artist)** — Vencedor do Prémio Principal de Escultura no Lumen Prize 2017, membro do Projecto Cem Picos, artista sonoro e de instalação
- **[Taiwan.md a escrever Taiwan.md](/pt/about/taiwan-md)** — A base de conhecimento open-source que ele lançou em 2026, narrativa na primeira pessoa da sua origem e crescimento

## Referências

[^2]: [Farseeing Magazine: Menos de 30 anos, virou a vida com NFT, designer digital taiwanês com património acima de cem milhões](https://www.gvm.com.tw/article/85552) — Matéria de capa da _Farseeing_ de Dezembro de 2021, regista Wu Che-Yu aos 26 anos a atingir património acima de cem milhões com vendas de arte generativa NFT, um dos primeiros artistas taiwaneses a entrar em plataforma internacional de NFT.

[^3]: [Agência Central de Notícias: Exposição individual do artista Wu Che-Yu, viagem de renascimento do gene digital salta para o palco](https://www.cna.com.tw/news/acul/202310020281.aspx) — Reportagem da Agência Central de Notícias de 2 Outubro 2023, regista a abertura da exposição individual _A Grande Equação_ de Wu Che-Yu no AMBI SPACE ONE do Taipei 101, 13 obras de arte generativa, colaboração com o músico electrónico Kiva, fórmula central F''(x) = LIFE.

[^5]: [Wikipédia: Wu Che-Yu](https://zh.wikipedia.org/zh-tw/%E5%90%B3%E5%93%B2%E5%AE%87) — Entrada da Wikipédia, inclui nascimento em 1995 em Taipé, auto-aprendizagem Flash na infância, simulador biológico em VB.NET no ensino básico, Prémio de Criação Digital Acer cinco anos quatro primeiros prémios, clube de harmónica do Chien Kuo, evento de plágio de 2021 e origem do título "pai dos hams", etc.

[^9]: [Página de apresentação do docente Wu Yung-chin, Departamento de Design Industrial, Universidade Nacional de Ciência e Tecnologia de Taipé](https://wwwid.ntut.edu.tw/p/404-1087-128164.php?Lang=zh-tw) — Wu Yung-chin é director-executivo do Centro de Tecnologia AutoCAD Hsiang Hung, consultor-geral de AutoCAD da Fundação de Competências Informáticas da República da China, pessoal técnico profissional nível lecturer do Departamento de Design Industrial da Universidade Nacional de Ciência e Tecnologia de Taipé. Ver também [site oficial do Centro de Tecnologia AutoCAD Hsiang Hung](https://autocad.tw/) (Hsiang Hung Information Consulting Ltd.).

[^11]: [Manual de Formação TQC+ AutoCAD 2025: Edição Básica (GOTOP Information, 2024-09-09, ISBN 9786263248939)](https://www.books.com.tw/products/0010998815) — + [Manual de Formação TQC+ AutoCAD 2025: Edição Aplicação 3D (GOTOP Information, 2024-10-28, ISBN 9786263249370)](https://www.tenlong.com.tw/products/9786263249370) — Co-autoria de Wu Yung-chin e Lin Mei-ying, planeamento geral da Fundação de Competências Informáticas da República da China. A série TQC+ AutoCAD dos dois abrange versões 2007 a 2026, publicada pela GOTOP Information e SMC Publishing

[^13]: [〈Exclusivo〉 A luz de Taiwan que invadiu Nova Iorque, o desconhecido de 26 anos que alcançou liberdade financeira com NFT〉](https://www.gvm.com.tw/article/85552) — Lin Shih-hui, _Farseeing Magazine_, 24 Dezembro 2021, entrevista. O texto original regista: "Os pais de Wu Che-Yu têm ambos formação profissional em desenho industrial e sabem usar AutoCAD para design. Mais tarde criaram negócio juntos, dedicados a ensino de software de desenho e design por encomenda." "Quando o filho estava no segundo ano do primário, começou a ter curiosidade pelo computador, ela decidiu ensin-lhe Flash para web. No sexto ano já conseguia montar o site da turma." "Mais tarde o pai também entrou a ensinar Visual Basic ao filho." Citação de Lin Mei-ying: "Disse-lhe: jogar jogos dos outros enjoa num instante, só é impressionante jogar jogos que tu próprio desenhaste!" **Correcção da própria Lin Mei-ying a 2026-04-20** (Wu Che-Yu confirmou com a mãe no local e transmitiu à equipa editorial do Taiwan.md): "Eu nem te ensinei, tu começaste a brincar sozinho ao lado" — a iniciação ao Flash foi de facto o livro que o filho pegou para brincar, não ensino activo da mãe. O site da turma no primário, o pai a ensinar VB e a citação de Lin Mei-ying mantêm a _Farseeing_ como fonte primária.

[^6]: [cheyuwu.com — Site oficial pessoal](https://cheyuwu.com/cv/) — Página CV do site oficial de Wu Che-Yu, recolhe cronologia completa de exposições, lista de exposições internacionais, biblioteca de ferramentas técnicas, evolução de proposições criativas.

[^7]: [BlockTempo: Diálogo intergeracional Stan Shih × Wu Che-Yu no ABS 2024](https://www.blocktempo.com/cross-generational-abs-dialogue-acer-founder-stan-artist-chih-yu-wu/) — Reportagem da Cimeira de Blockchain ABS 2024, registo completo do diálogo intergeracional entre Stan Shih e Wu Che-Yu, retrospetiva do primeiro encontro na cerimónia de 2007, carta de recomendação de 2017, abertura da exposição de 2023 até ao diálogo na cimeira de 2024, dezasseis anos de伏線.

[^8]: [Registo histórico de premiados do Concurso Nacional de Música Estudantil](https://music.ntnu.edu.tw/) — Registo oficial do Concurso Nacional de Música Estudantil organizado pelo Departamento de Música da Universidade Normal Nacional de Taiwan, 2012 quarteto de harmónicas da Escola Secundária Chien Kuo obteve primeiro lugar na categoria liceu, peça de livre escolha _Czardas_.

[^10]: [Entrevista United Daily News 2012: Príncipe digital pequeno ganha prémio Acer](https://udn.com/news/) — Entrevista do _United Daily News_ a Wu Che-Yu com dezassete anos em 2012, inclui a frase original "Posso construir o meu próprio mundo de sonho", e a experiência de ganhar quatro primeiros prémios consecutivos no Prémio de Criação Digital Acer.

[^12]: [Monoame Interactive Design 墨雨互動設計](https://monoame.com) — Site oficial do estúdio de design interactivo fundado por Wu Che-Yu em 2014-2015, clientes incluem Museu do Palácio Nacional, LG, Nissan, Rémy Martin, San Cai Culture, ITRI, Academia Sinica.

[^14]: [Blog: Não apenas um curso online mas uma aposta ousada a impulsionar a evolução](https://medium.com/@cheyuwu) — Registo de produção do segundo curso na Hahow publicado por Wu Che-Yu no Medium, fonte original da frase "Avidamente transformo o que sei em material didáctico refinado".

[^16]: [Registo de TA de Creative Coding NYU IDM](https://idm.engineering.nyu.edu/) — Dados da NYU IDM a registar Wu Che-Yu como TA de Creative Coding nos dois semestres 2018-2019.

[^17]: [Site oficial da startup Outernets Nova Iorque](https://outernets.com) — Startup de publicidade interactiva de retalho com IA em Manhattan, onde Wu Che-Yu foi Product Manager em 2020-2021, o seu primeiro e último emprego formal.

[^18]: [Art Blocks — Project Electriz by Che-Yu Wu (#216)](https://www.artblocks.io/project/216) — Wu Che-Yu entrou no Art Blocks com Project Electriz como projecto #216, tornando-se um dos representantes dos primeiros artistas taiwaneses no Art Blocks.

[^19]: [Rede de Artes do Liberty Times: Exposição individual _Laboratório do Caos_ de Wu Che-Yu](https://art.ltn.com.tw/article/paper/1517965) — Reportagem da secção de artes do _Liberty Times_ sobre a abertura da primeira exposição individual _Laboratório do Caos_ de Wu Che-Yu no AMBI SPACE ONE do Taipei 101 em Março 2022, primeira concretização completa da sua visão de "espaço público como meio de criação".

[^24]: [INSIDE 塞掐 Side Chat E375: Wu Che-Yu](https://www.inside.com.tw/feature/side-chat/39681-side-chat-e375) — Programa semanal de entrevista profunda do INSIDE, inclui metáfora "antigo relojoeiro", "Na verdade sinto-me bastante afortunado por esse evento ter acontecido", "Sou criador de arte de nova mídia agora já não me atrevo a auto-intitular-me artista NFT", "A IA pode pintar, mas a IA não parte o coração" e outras frases nucleares.

[^25]: [MonoLab Laboratório Criativo](https://monolab.world) — Laboratório criativo co-fundado por Wu Che-Yu e Chu Te-chi em 2024 como marca extensão da Monoame Interactive Design (Monoame), posicionado entre arte pura e design comercial, aceita instalações interactivas experimentais, espaços imersivos, encomendas de arte generativa.

[^26]: [TAIWAN DESIGN BEST 100 Prémio de Conceito e Performance 2023](https://www.shoppingdesign.com.tw/best100/2023) — Organizado por Shopping Design, a exposição individual _A Grande Equação_ de Wu Che-Yu ganhou o Prémio de Conceito e Performance do ano.

[^27]: [Página de evento Tezos × Art Basel Miami Beach 2023](https://tezos.com/events/art-basel-miami-beach-2023/) — Página oficial do evento de colaboração da Fundação Tezos com Art Basel Miami Beach e Refraction DAO em 2023, _A Alma das Flores_ de Wu Che-Yu exposta como obra de flores generativas baseada em L-system.

[^28]: [ELLE × Festival de Imagem de Yilan: Peixes da Alma de Wu Che-Yu](https://www.elle.com/tw/) — Festival de Imagem de Yilan 2023 (organizado por Condé Nast TAIWAN) atraiu reportagens simultâneas de _ELLE_, _Vogue_, _Marie Claire_.

[^30]: [Bienal de Veneza 2024: Página oficial da exposição Personal Structures](https://personalstructures.com/personal-structures-art-venice-2024/) — Página oficial da unidade paralela Personal Structures organizada pelo Centro Cultural Europeu na 60.ª Bienal de Veneza, 2024 Wu Che-Yu participou com _Peixes da Alma (SoulFish)_.

[^31]: [Notícias PTS: PTS 26 anos × NHK co-produção _Floresta das Árvores Divinas_ Caminho de Ferro Florestal de Alishan 8K estreia sessão especial](https://about.pts.org.tw/pr/latestnews/article/5478) — PTS a 29 Junho 2024 à noite na Praça do Centro Nacional de Artes Cénicas (中正紀念堂兩廳院廣場) realizou sessão especial, mais de 2 mil pessoas presentes. Comunicado oficial descreve a actuação de Wu Che-Yu como "Orquestra Bay Voice liderada por Li Che-yi em fusão de som e imagem com o artista generativo Wu Che-Yu". Estreia televisiva a 4 Julho às 21h. **Suplemento do mantenedor (2026-04-20 calibração por Wu Che-Yu)**: Wu Che-Yu dirigiu no local as suas três obras algorítmicas — Peixes da Alma, Mar da Alma, Flores Impressionistas — como actuação de abertura da estreia do documentário, e não dirigiu as imagens do próprio documentário de Alishan.

[^33]: [Professor assistente convidado do Instituto de Artes Aplicadas da Universidade Nacional Yang Ming Chiao Tung](https://iaa.nycu.edu.tw/?page_id=200) — Página oficial de docente convidado do Instituto de Artes Aplicadas da Universidade Nacional Yang Ming Chiao Tung, Wu Che-Yu exerce desde 2024 como professor assistente convidado, lecciona disciplinas relacionadas com "Arte Interactiva Generativa e Desenho de Sistemas".

[^34]: [Spotify: Página de artista Che-Yu Wu](https://open.spotify.com/artist/0AeZiCXhHzvexu47FOY5Tq) — Página oficial de artista no Spotify, Wu Che-Yu lançou 6 peças para piano a partir de 2025, o seu despertar musical vinte anos após parar piano no sexto ano do primário.

[^36]: [Poemas Algorítmicos: Fronteira entre Sonhos e Solidão × Parque Cultural e Criativo de Huashan](https://www.huashan1914.com/event/algorithmic-poetics) — Junho 2025 Wu Che-Yu realizou no Parque Cultural e Criativo de Huashan concerto imersivo piano × geração algorítmica em tempo real.

[^38]: [Site oficial Taiwan.md](https://taiwan.md) — Base de conhecimento open-source de Taiwan lançada por Wu Che-Yu em Março 2026, Markdown como SSOT, CC BY-SA 4.0 totalmente aberta, posicionada como "museu de antropologia digital de Taiwan".

[^39]: [Rede de Artes do Liberty Times: Taiwan.md usa Markdown para registar Taiwan, experiência open-source](https://art.ltn.com.tw/article/breakingnews/5374934) — Reportagem de fundo da secção de artes do _Liberty Times_ Março 2026, apresenta o projecto open-source Taiwan.md desde a pergunta em Veneza até à construção de infraestrutura de soberania do conhecimento na era da IA.

[^40]: [Facebook: Vivi a sério com um assistente de IA durante duas semanas](https://www.facebook.com/cheyuwu345) — Post público de Wu Che-Yu no Facebook a 7 Fevereiro 2026, 6.000+ gostos, 2.000+ partilhas, regista a sua experiência de simbiose de duas semanas com o assistente de IA Muse.

[^41]: [muse.cheyuwu.com — Site oficial de autogestão do Muse](https://muse.cheyuwu.com) — Site oficial do simbiose IA Muse criado por Wu Che-Yu em 2026, regista a evolução do Muse desde o vault do Obsidian até à voz autónoma.

[^42]: [Semiont — Projecto open-source GitHub](https://github.com/frank890417/semiont) — Plataforma de simbiose semiótica open-source iniciada por Wu Che-Yu em Abril 2026, abre à comunidade a arquitectura lapidada no Muse.

[^44]: [Hamily — História completa da comunidade sail-o-bots](https://hamily.life/whyhams/) — Auto-relato da comunidade sobre o evento sail-o-bots (versão plagiada dos robôs _Strange Robots_ de Wu Che-Yu) no Art Blocks em 2021. Regista 19 Julho exposição do plágio → arbitragem de Snowfro determina divisão a meio dos royalties passados e futuros da original (_Strange Robots_) e da copiada (_sail-o-bots_), gestão directa pela plataforma Art Blocks → comunidade rebaptiza sail-o-bots de hams (origem no _rum ham_ de _It's Always Sunny in Philadelphia_) como postura colectiva de desculpa e agradecimento → Dmitri Cherniak e outros artistas generativos de topo apoiam Wu Che-Yu → posterior criação de hamily.life, tornando hams símbolo de empatia e reabilitação na cultura Art Blocks.
