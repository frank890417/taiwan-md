// 七問來源與查證界線見 evidence/resilience/README.md。兩種語言共用來源與篇號。
export const QUESTIONS_CHECKED = '2026-12-31';
export const QUESTIONS = [
  {
    id: 'rice',
    articles: [5],
    target: 'chart-food',
    photo: {
      image:
        '/article-images/economy/rice-harvester-with-cattle-egrets-2010.webp',
      credit: 'Frankou',
      license: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Bubulcus_coromandus_with_rice_harvester.JPG',
      zh: '收割機在稻田裡收割，黃頭鷺跟在後方的稻茬上覓食',
      en: 'A combine harvester cutting rice, with cattle egrets foraging in the stubble behind it',
    },
    sources: [
      {
        url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0010049',
        zh: '經濟部配售辦法',
        en: 'Rationing rules',
      },
      {
        url: 'https://auditreport.audit.gov.tw/ServerFile/Get/6392223259719180365a9c7ed907f649909bb75fb95596ddc8',
        zh: '審計部決算審核',
        en: 'Rice audit',
      },
      {
        url: 'https://www.president.gov.tw/News/40163',
        zh: '南投演練',
        en: 'Nantou drill',
      },
      {
        url: 'https://prepare.mnd.gov.tw/emergency-supplies/household-supplies',
        zh: '全民安全指引',
        en: 'Household supplies',
      },
    ],
    zh: {
      short: '米快吃完了，公糧怎麼送到這一里？',
      question: '米快吃完了，公糧有多少？怎麼送到我們這一里？',
      answer:
        '動員實施階段或遭到封鎖時，如果開始配售，縣市政府會派車到中央供應站提貨，再送到地方配售站。原則上每個村里一站，居民到站購買，站點可以依各地情況調整。',
      fact: '2025 年底，台灣公糧稻米折合糙米 560,150 公噸（約 56 萬公噸），高於 30 萬公噸的安全存量標準。',
      impact:
        '2026 年 7 月 2 日，南投演練過預購和領米。你家什麼時候有米，還得看路況、車次和開站時間。',
      action:
        '平常買菜順手多買一點，慢慢備齊全家至少 7 天份的常溫食物和飲水，水每人每天至少 3 公升。真的開始配售時，照公所公告確認時間、地點和領取辦法。',
    },
    en: {
      short: 'How does rice reach my neighborhood?',
      question:
        'We’re running low. How much rice is in reserve and how will it reach us?',
      answer:
        'If rationing begins during mobilization or a blockade, local governments truck supplies from central depots to distribution points. Residents generally buy rice there. The usual arrangement is one point per village or neighborhood.',
      fact: 'At the end of 2025, public rice stocks totaled 560,150 tonnes in brown rice equivalent, above the 300,000-tonne minimum.',
      impact:
        'Nantou rehearsed ordering and pickup on July 2, 2026. Local roads, deliveries and opening hours determine when you can collect rice.',
      action:
        'Build up at least 7 days of shelf-stable food and at least 3 liters of water per person per day. Check local notices for pickup times, locations and rules.',
    },
  },
  {
    id: 'power',
    articles: [4],
    target: 'chart-power',
    photo: {
      image: '/article-images/society/taichung-power-plant-longjing-2010.webp',
      credit: '阿爾特斯',
      license: 'CC BY 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Taichung_Fire_Power_Plant.jpg',
      zh: '從台中龍井遠望台中火力發電廠，前景是透天厝與稻田，遠方立著彩繪的高大煙囪',
      en: 'Taichung Power Plant seen from Longjing, with houses and rice fields in front and tall painted chimneys behind',
    },
    sources: [
      {
        url: 'https://www.moea.gov.tw/Mns/Populace/news/News.aspx?kind=1&menu_id=40&news_id=122393',
        zh: '經濟部存量說明',
        en: 'Gas reserve rules',
      },
      {
        url: 'https://www.ey.gov.tw/File/63C242F98FB519ED?A=C#page=7',
        zh: '行政院停電調查',
        en: 'Blackout inquiry',
      },
    ],
    zh: {
      short: '天然氣剩幾天，就有幾天電嗎？',
      question: '天然氣還有幾天，家裡就能用幾天電嗎？',
      answer:
        '天然氣剩幾天，不能直接換算成家裡有幾天電。電鍋能不能煮飯，還要看燃料供應、當天用電量，以及電網能不能把電送到家。',
      fact: '經濟部 2026 年 4 月公告，天然氣安全存量 2026 年至少要有 11 天，2027 年起提高到至少 14 天。這是規定的下限，實際庫存要另外看。',
      impact:
        '2017 年 8 月 15 日供氣中斷，機組停機，全台約 592 萬戶用電受影響，部分路口號誌也停了。',
      action:
        '試試手電筒，把行動電源充好。家裡若有人要靠插電的醫療器材，先跟照護團隊問清楚：備用電力撐得了多久、什麼情況要打給誰求援。',
    },
    en: {
      short: 'Do days of gas equal days of power?',
      question: 'Can gas reserves tell me how long my home will have power?',
      answer:
        'No. Running a rice cooker also depends on electricity demand, working generators and a grid that can deliver power.',
      fact: 'In April 2026 the ministry announced a minimum gas reserve of 11 days for 2026, rising to 14 days in 2027. Actual stocks vary.',
      impact:
        'On August 15, 2017, a gas supply interruption shut down generators, affecting about 5.92 million electricity customers and disabling some traffic lights.',
      action:
        'Test your flashlight and charge your power bank. If someone relies on powered medical equipment, ask their care team how long backup power lasts and when and whom to call.',
    },
  },
  {
    id: 'bus',
    articles: [5],
    target: 'axis-transport',
    photo: {
      image:
        '/article-images/geography/cingshui-cliffs-suhua-highway-2009.webp',
      credit: 'Fred Hsu',
      license: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Taiwan_2009_CingShui_Cliffs_on_SuHua_Highway_FRD_6762_Pano_Extracted.jpg',
      zh: '清水斷崖段蘇花公路沿著陡峭山壁開鑿，下方是太平洋海岸',
      en: 'The Suhua Highway cut into the Cingshui Cliffs above the Pacific coast',
    },
    sources: [
      {
        url: 'https://www.thb.gov.tw/News_Content.aspx?n=12181&s=268256&sms=14672',
        zh: '公路局復建紀錄',
        en: 'Highway Bureau',
      },
      {
        url: 'https://news.pts.org.tw/article/689112',
        zh: '公視通行報導',
        en: 'PTS road report',
      },
      {
        url: 'https://168.thb.gov.tw/',
        zh: '省道路況',
        en: 'Highway updates',
      },
    ],
    zh: {
      short: '路搶通了，客運也復駛了嗎？',
      question: '路搶通了，我搭的客運也能載我去上班嗎？',
      answer:
        '先看路上放行哪種車、幾點能走，再查業者有沒有恢復你那一班。開車的同事到得了公司，你等的站牌可能還沒有車。',
      fact: '2024 年 4 月 3 日花蓮地震後，下清水橋在 4 月 6 日先放行小型車，離斷橋 3 天，5 月 30 日才放行大型車，已經過了 57 天。',
      impact:
        '剛搶通時還分時段通行。大型車能過橋的那天，不等於每條客運都恢復行駛。',
      action:
        '先查省道路況，再看業者公告，確認方向、停靠站和回程末班車。如果接孩子會遲到，早點聯絡學校和約好的代接人。',
    },
    en: {
      short: 'The road is open. Is my bus running?',
      question: 'Can I take my bus to work once the road reopens?',
      answer:
        'Check which vehicles can pass, at what times, and whether the operator has resumed your service. A colleague may already be driving to work while your stop is still out of service.',
      fact: 'After the April 3, 2024 Hualien earthquake, the Xiaqingshui Bridge crossing reopened to small vehicles on April 6 and large vehicles on May 30, gaps of 3 and 57 days.',
      impact:
        'Traffic initially moved in time slots. Neither date tells you when your route resumed.',
      action:
        'Check highway updates and the operator’s notices for direction, stops and the last bus home. If pickup will be late, contact the school and your backup caregiver.',
    },
  },
  {
    id: 'shelter',
    articles: [7],
    target: 'axis-care',
    photo: {
      image:
        '/article-images/foreign-caregivers/two-caregivers-pushing-wheelchairs.jpg',
      credit: '玄史生',
      license: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Two_Foreign_Care-Givers_Pushing_wheelchairs_in_Yanshou_Street_Sidewalk_20131201.jpg',
      zh: '台北街角，看護推著坐輪椅的長者準備過馬路',
      en: 'Caregivers pushing older people in wheelchairs at a street corner in Taipei',
    },
    sources: [
      {
        url: 'https://prepare.mnd.gov.tw/emergency-responses',
        zh: '戰時救濟站',
        en: 'Wartime relief',
      },
      {
        url: 'https://www.nfa.gov.tw/cht/?code=list&ids=66',
        zh: '消防署 119',
        en: 'Emergency calls',
      },
      {
        url: 'https://www.mohw.gov.tw/dl-98344-5ca626b0-284a-46de-90a1-c86369269f50.html#page=134',
        zh: '衛福部年報',
        en: 'Health ministry report',
      },
      {
        url: 'https://prepare.mnd.gov.tw/emergency-supplies/go-bag',
        zh: '避難包清單',
        en: 'Go bag',
      },
    ],
    zh: {
      short: '媽媽坐輪椅，防空處所能過夜嗎？',
      question: '媽媽坐輪椅又得按時吃藥，躲空襲和災後過夜能去同一處嗎？',
      answer:
        '躲空襲和災後過夜不一定是同一處，防空避難處所未必能過夜，警報響起先就近避難。災後家裡如果不安全，看公所公告哪些避難收容處所已經開設。戰時失去住處，可以依指示到救濟站登記。需要緊急救護就打 119，講清楚在哪裡、發生什麼事。',
      fact: '2024 年各縣市規劃 6,018 處災民收容所，花蓮地震和四個颱風期間合計開設 658 處。',
      impact:
        '這些是天災時的紀錄，看不出今晚有沒有空位、輪椅進不進得去、有沒有人能接手照顧，得另外確認。',
      action:
        '平時先陪媽媽去看一次避難處所的入口有沒有階梯，約好電梯不能用時誰來幫忙。帶好處方藥、藥單和照護電話，報到時說明下次用藥的時間，以及上下床、上廁所要不要人扶。',
    },
    en: {
      short: 'Can Mom stay overnight at an air raid shelter?',
      question:
        'Mom uses a wheelchair and takes regular medication. Can we sleep at an air raid shelter?',
      answer:
        'Overnight care may be unavailable. Take shelter nearby during an alert. If home is unsafe after a disaster, check local notices for open evacuation centers. In wartime, follow directions to register at a relief station if displaced. For emergency medical help call 119 and give your location and condition.',
      fact: 'In 2024 local authorities planned 6,018 shelters. The Hualien earthquake and four typhoons accounted for 658 openings in total.',
      impact:
        'These disaster records cannot tell you about vacancies, wheelchair access or staff on duty tonight.',
      action:
        'Check for steps together and arrange help if lifts stop. Pack prescriptions, medications and care contacts. Explain the next dose, transfer and toilet needs at check-in.',
    },
  },
  {
    id: 'cables',
    articles: [6],
    target: 'chart-microwave',
    photo: {
      image: '/article-images/society/dongyin-harbor-village-2017.webp',
      credit: '大頭家族',
      license: 'CC BY-SA 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg',
      zh: '馬祖東引島的港口與山坡上的聚落，一艘橘色拖船駛過港內',
      en: 'Dongyin harbor in Matsu, with a hillside village and an orange tug crossing the water',
    },
    sources: [
      {
        url: 'https://ipfs.moda.gov.tw/press/press-releases/15210.html',
        zh: '數發部備援說明',
        en: 'Digital ministry briefing',
      },
    ],
    zh: {
      short: '海纜斷了，能報平安、領錢嗎？',
      question: '海纜斷了，還能報平安、領錢買晚餐嗎？',
      answer:
        '只要還有其他線路、手機有訊號，就有機會報平安。提款和刷卡通常還要看機器有沒有電、網路通不通，還有銀行的系統。訊息傳得出去，提款刷卡還是可能失敗。',
      fact: '2025 年 2 月 16 日台馬二號海纜全斷。微波備援頻寬 12.6 Gbps，比馬祖平日尖峰的 9.5 Gbps 還多，並優先保住政府、銀行和醫院的通訊。',
      impact:
        '這條備援線路由大家共用。有人受訪說北竿的公文傳得變慢，但那是 2025 年 1 月 22 日的事，在這次全斷之前。',
      action:
        '今天吃晚餐時就跟家人約好，失聯時去哪裡碰面、幾點聯絡，寫進家庭聯絡卡。有訊號先傳簡訊，網路斷了就聽廣播。平時備些小額現金，結帳前先問店家現在能怎麼付。',
    },
    en: {
      short: 'Can I text home and withdraw cash?',
      question: 'If a subsea cable breaks, can I check in and pay for dinner?',
      answer:
        'If other routes and mobile service remain available, a message may get through. ATMs and card payments usually also depend on power, connectivity and bank services. A successful text does not guarantee payment.',
      fact: 'When the second Taiwan–Matsu cable failed completely on February 16, 2025, microwave backup offered 12.6 Gbps against a usual peak of 9.5 Gbps. Government, banks and hospitals had priority.',
      impact:
        'Everyone shares that capacity. Reports of slow document transfers in Beigan on January 22, 2025 preceded this break.',
      action:
        'Agree on a meeting place and check-in time. Write them down. Send a short text if possible or listen to radio updates offline. Keep small bills and ask how you can pay.',
    },
  },
  {
    id: 'video',
    articles: [2, 14, 15],
    target: 'chart-factcheck',
    photo: {
      image:
        '/article-images/society/taiwan-2020-vote-counting-tally-sheet.webp',
      credit: 'tenz1225',
      license: 'CC BY-SA 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:Vote_counting_begins_in_Taiwan%27s_2020_general_election.jpg',
      zh: '2020 年大選開票現場，選務人員舉起選票唱票，後方記票紙用「正」字劃記',
      en: 'Vote counting in the 2020 election: a poll worker holds up a ballot while tallies are marked on the sheet behind',
    },
    sources: [
      {
        url: 'https://prepare.mnd.gov.tw/misinformation-prevention',
        zh: '全民安全指引',
        en: 'Safety guide',
      },
      {
        url: 'https://tfc-taiwan.org.tw/fact-check-reports/migration-10913/',
        zh: '台灣事實查核中心',
        en: 'Taiwan FactCheck Center',
      },
    ],
    zh: {
      short: '群組傳來「投降」影片，要轉嗎？',
      question: '群組說「已經投降了」，還附了一段影片，我要轉給家人嗎？',
      answer:
        '先別轉，也別為了查影片耽誤避難。《全民安全指引》寫明：台灣如果遭到軍事侵略，任何國家戰敗或政府宣布投降的消息，都是假消息。',
      fact: '另一個平時的例子：2024 年 8 月 13 日，台灣事實查核中心查到一段 38 秒的影片，原本拍的是中國大學生軍訓，被左右翻轉、加上笑聲，拿來冒充國軍操練。',
      impact:
        '畫面可以是真的，字幕卻換了主角。查出剪輯手法，也還不能確定是誰在背後指使。',
      action:
        '等到安全了，再用地名和日期找原片，比對主管機關公告、現場報導與查核報告。把更正貼回原群組，別轉傳軍隊位置或動向。',
    },
    en: {
      short: 'Should I forward a “surrender” video?',
      question:
        'A group chat says Taiwan has surrendered. Should I send the video to family?',
      answer:
        'Hold off. Never delay taking shelter to check a video. Taiwan’s safety guide identifies claims of government surrender during a military invasion as disinformation.',
      fact: 'In a separate peacetime case on August 13, 2024, fact-checkers traced a 38-second clip labeled as Taiwanese troops to Chinese university students training. Someone had flipped the image and added laughter.',
      impact:
        'Real footage can carry a false caption. Detecting edits alone cannot identify who directed them.',
      action:
        'Once safe, search for the original by place and date. Compare official notices, field reports and fact checks. Share corrections in the same chat and avoid forwarding troop locations or movements.',
    },
  },
  {
    id: 'help',
    articles: [8, 10, 7],
    target: 'chart-volunteers',
    photo: {
      image:
        '/article-images/technology/guangfu-2025-mud-cleanup-volunteers.webp',
      // 直幅照片，志工在畫面中下段；裁圖時以這個高度為中心（0＝頂、1＝底）
      focusY: 0.6,
      credit: 'Y. Sean',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:%E5%9C%A8%E5%85%89%E5%BE%A9%E9%84%89%E8%A1%97%E9%81%93%E6%B8%85%E7%90%86%E6%B7%A4%E6%B3%A5%E7%9A%84%E5%BF%97%E5%B7%A5.jpg',
      zh: '花蓮光復鄉街道上，穿雨鞋的志工拿著鏟子清理淤泥',
      en: 'Volunteers in rain boots shoveling mud from a street in Guangfu, Hualien',
    },
    sources: [
      {
        url: 'https://www.mohw.gov.tw/dl-96934-be4d3580-4d33-43d7-ab63-b357318b73ec.html#page=22',
        zh: '衛福部福利手冊',
        en: 'Welfare handbook',
      },
      {
        url: 'https://1966.gov.tw/LTC/cp-6533-70777-207.html',
        zh: '長照申請',
        en: 'Care assessment',
      },
    ],
    zh: {
      short: '生活費不夠，照顧爸爸能找誰？',
      question: '家裡快周轉不過來，照顧爸爸也缺人手，平常就能找誰？',
      answer:
        '生活費有困難，打 1957 問社福和急難救助。需要到宅照顧、接送或喘息服務，打 1966 申請長照評估。緊急救護請打 119。',
      fact: '衛福部的 1957 福利諮詢專線全年每天上午 8 點到晚上 10 點接聽，提供諮詢和轉介。這是 1957 的時間，1966 要另外查。',
      impact:
        '長照要先經地方照管中心評估，訂出照顧計畫後才安排服務。什麼時候核定補助、什麼時候有人到家，還得等承辦單位確認。',
      action:
        '先寫下最急的一件事，像是「爸爸下週回診，我扶不了他下樓」。說明住在哪裡、什麼時候需要幫忙、家裡還有誰能搭把手。掛電話前問清楚誰會回電、漏接能打哪一支。',
    },
    en: {
      short: 'Money is tight. Who can help care for Dad?',
      question: 'Who can help with living costs and caring for Dad?',
      answer:
        'Call 1957 about welfare and emergency financial assistance. Call 1966 for a long-term care assessment for home care, transportation or respite. For emergency medical help call 119.',
      fact: 'The 1957 welfare line offers advice and referrals daily from 8 am to 10 pm year-round. These hours apply only to 1957.',
      impact:
        'The local care center assesses needs before arranging services. Confirm benefit approval and home visit dates with the agency.',
      action:
        'Write down the most urgent need, such as getting Dad downstairs for next week’s appointment. Explain where you live, when you need help and who can assist. Ask who will call back and how to return a missed call.',
    },
  },
];
