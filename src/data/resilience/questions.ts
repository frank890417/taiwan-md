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
        url: 'https://law.moea.gov.tw/LawContent.aspx?id=FL019960&media=print',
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
        '動員實施階段或封鎖時，若啟動配售，縣市政府派車到中央供應站提貨，再送到地方配售站。原則上一村里一站，居民到站購買，站點可因地調整。',
      fact: '2025 年底，台灣公糧稻米折合糙米 56 萬 150 公噸，高於安全存量標準 30 萬公噸。',
      impact:
        '2026 年 7 月 2 日南投演練了預購和領取。你家幾時有米，還得看路況、車次和開站時間。',
      action:
        '買菜時逐次備足全家至少 7 天份的常溫食物和每人每天至少 3 公升水。配售時依公所公告確認時間、地點和領取辦法。',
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
        '不能這樣算。電鍋能不能煮飯，得看燃料供應、當天用電量，還有電網能不能把電送到家。',
      fact: '經濟部 2026 年 4 月公告，天然氣安全存量當年要求至少 11 天，2027 年起提高到至少 14 天。這是規定下限，實際庫存另計。',
      impact:
        '2017 年 8 月 15 日供氣中斷，機組停機，全台約 592 萬戶用電受影響，部分路口號誌也停了。',
      action:
        '試試手電筒，把行動電源充好。家人若靠用電的醫療器材生活，先和照護團隊確認備用電力能用多久、何時向誰求援。',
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
        '先看路上放行哪種車、幾點能走，再查業者有沒有恢復你那一班。開車的同事到得了公司，你等的站牌還可能沒有車。',
      fact: '2024 年 4 月 3 日花蓮地震後，下清水橋在 4 月 6 日放行小型車，5 月 30 日才放行大型車，距斷橋分別過了 3 天和 57 天。',
      impact:
        '剛搶通時還分時段通行。橋上放行大型車的日期，不能當成每條客運路線復駛的日期。',
      action:
        '先查省道路況，再對業者公告的方向、停靠站和回程末班車。若接孩子會遲到，及早聯絡學校和約好的代接人。',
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
        '防空避難處所未必能過夜。警報響起先就近避難。災後住家不安全，查公所公告已開設的避難收容處所。戰時失去住處可依指示到救濟站登記。緊急救護打 119，說明位置和狀況。',
      fact: '2024 年各縣市規劃 6,018 處災民收容所，花蓮地震和四場颱風合計開設 658 處。',
      impact:
        '這是天災紀錄。今晚有沒有空位、輪椅能不能進去、誰能接手照顧，得另外確認。',
      action:
        '陪媽媽看入口有沒有階梯，約好電梯停時誰協助。帶好處方藥、藥單和照護電話，報到時說明下次用藥時間、移位和如廁需求。',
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
        '還有其他線路和手機訊號，就有機會報平安。提款和刷卡通常還要看機器供電、連線和銀行端服務。傳得出文字，交易仍可能失敗。',
      fact: '2025 年 2 月 16 日台馬二號海纜全斷，微波備援頻寬 12.6 Gbps，高於馬祖平日尖峰的 9.5 Gbps，優先維持政府、銀行與醫院通訊。',
      impact:
        '整條線路由大家共用。北竿公文傳送變慢的訪談在 2025 年 1 月 22 日，早於這次全斷。',
      action:
        '晚餐時約好失聯後的碰面處和聯絡時間，寫進家庭聯絡卡。有訊號先傳短訊，斷網聽廣播。平時備些小額現金，付款前問店家能怎麼收。',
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
        '先別轉，也別為了查影片耽誤避難。若台灣遭受軍事侵略，全民安全指引明列政府宣布投降的說法是假訊息。',
      fact: '另一起平時案例中，台灣事實查核中心在 2024 年 8 月 13 日查到一段 38 秒的中國大學生軍訓影片被左右翻轉、加上笑聲，冒充國軍操練。',
      impact:
        '畫面可以是真的，字幕卻換了主角。查出剪輯手法，還不足以指認誰在幕後指揮。',
      action:
        '等安全後，用地名和日期找原片，比對主管機關公告、現場報導與查核報告。把更正貼回原群組，別轉傳軍隊位置或動向。',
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
      fact: '衛福部列的 1957 福利諮詢專線全年每天上午 8 點到晚上 10 點提供諮詢和轉介。這個時段只適用於 1957。',
      impact:
        '長照要經地方照管中心評估，再依計畫安排。何時核定補助、何時有人到家，還得等承辦單位確認。',
      action:
        '先寫下最急的一件事，像是「爸爸下週回診，我扶不了他下樓」。說明住哪裡、何時需要幫忙、誰能協助。掛電話前問清楚誰會回電、漏接能打哪一支。',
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
