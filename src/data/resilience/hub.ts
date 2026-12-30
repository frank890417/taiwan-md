/**
 * hub.ts — 國防韌性專題總頁（/resilience/）的內容資料。
 *
 * 規劃：docs/planning/defence-and-societal-resilience.md（專題地圖、各篇圖表欄、
 * 〈風險與維持中立〉）。頁面在 src/templates/resilience.template.astro。
 *
 * 這一頁的數字全部取自十五篇已上線文章裡的圖表與正文（那些數字都走過覆核與
 * 修稿），每一筆都帶出處與年份。文章改了數字，這裡要跟著改：用
 *   grep -n "<數字>" knowledge/Society/<篇名>.md
 * 回原文對一次。
 *
 * 不放的東西（規劃書〈風險與維持中立〉）：不定位、不彙整電網、管線、接收站、
 * 海纜登陸點等設施的位置與弱點；時間軸與區域彙總只寫公開事件與發生區域。
 * 國際比較不排名。
 *
 * 文章網址由 file（knowledge/ 底下的路徑）在 build 時算出；十五篇都已上線，
 * 原稿不在時建置直接失敗，不留「撰寫中」的空卡。
 *
 * 時間軸只收衝擊事件（軍事危機、天災、疫病、停電、斷纜、訊息事件），制度
 * 調整（例如委員會改組）寫在六項任務那一節。頁面描述寫死「八二三到馬太鞍溪
 * 的十三次衝擊」，增減事件要一起改 resilience.template.astro 的 description。
 */

export interface HubArticle {
  /** 專題地圖上的編號 01–15。 */
  no: number;
  /** knowledge/ 底下的路徑，不含 .md。 */
  file: string;
  /** 這篇回答的問題（讀者看得懂的一句）。 */
  question: string;
}

export interface HubPart {
  id: string;
  title: string;
  lede: string;
  articles: number[];
}

/** 指標的性質：名冊、存量、法定標準、規劃對照實際、實際事件。 */
export type IndicatorKind =
  | 'roster'
  | 'stock'
  | 'legal'
  | 'planVsActual'
  | 'event';

export const INDICATOR_KINDS: Record<
  IndicatorKind,
  { label: string; hint: string }
> = {
  roster: { label: '名冊', hint: '登記或取證的人數，不等於災時到場人數' },
  stock: { label: '存量', hint: '某個時點倉庫裡有多少' },
  legal: { label: '法定標準', hint: '法規要求的最低量，實際存量另計' },
  planVsActual: {
    label: '規劃對照實際',
    hint: '紙上準備的量與真的用到的量並列',
  },
  event: { label: '實際事件', hint: '一次真實事件裡量到的數字' },
};

export interface HubAxis {
  id: string;
  name: string;
  covers: string;
  value: string;
  label: string;
  kind: IndicatorKind;
  source: string;
  articles: number[];
}

export interface HubEvent {
  /** 排序與時間尺用的年份（小數表示月份）。 */
  t: number;
  date: string;
  title: string;
  body: string;
  kind: 'war' | 'disaster' | 'grid' | 'health' | 'cable' | 'info';
  article: number;
}

export interface HubRegion {
  id: string;
  name: string;
  cases: { year: string; text: string; article: number }[];
}

export interface HubChart {
  id: string;
  kicker: string;
  /** 圖下的一段文字：關鍵數字也寫進正文，不只放在圖裡。 */
  reading: string;
  module: string;
  body: string;
  article: number;
}

export const CHECKED = '2026-12-30';

export const ARTICLES: HubArticle[] = [
  {
    no: 1,
    file: 'Society/全社會防衛韌性',
    question:
      '停電、斷訊或大災害時，哪些服務要撐住、由誰負責，有哪些數字可以看？',
  },
  {
    no: 2,
    file: 'Society/一則訊息怎麼查',
    question: '找原話、原始影像和發布日期，把訊息傳開時被拿掉的那一段找回來。',
  },
  {
    no: 3,
    file: 'Society/台灣經濟韌性',
    question: '失去一部分市場時能不能替代？哪些產業回得快，代價落在誰身上？',
  },
  {
    no: 4,
    file: 'Society/台灣的電與進口能源',
    question:
      '燃料靠船進來，大停電卻都從島內一處設備開始，兩種斷法各要什麼對策？',
  },
  {
    no: 5,
    file: 'Society/糧食配送與交通韌性',
    question: '米的存量夠，難在從倉庫送進村里；橋斷了以後，貨車要等多久？',
  },
  {
    no: 6,
    file: 'Society/馬祖海纜斷線與修復',
    question: '海纜全斷時備援撐住了什麼？修纜船為什麼還要排外國的隊？',
  },
  {
    no: 7,
    file: 'Society/醫療社福與避難收容',
    question: '藥被沖走、離島要後送、長者進了收容所，照顧怎麼接得上？',
  },
  {
    no: 8,
    file: 'Society/民防與社區協作',
    question: '名冊上的人數和災時到場的人數之間，差了哪些訓練與連結？',
  },
  {
    no: 9,
    file: 'History/八二三砲戰與1996年飛彈危機',
    question: '兩次軍事危機裡，居民怎麼過日子，第一次總統直選怎麼如期投票？',
  },
  {
    no: 10,
    file: 'Society/從九二一到新冠疫情',
    question: '兩次全國危機都先借錢搶速度，誰被接住，誰落在網子外？',
  },
  {
    no: 11,
    file: 'Society/台灣國防與軍事現代化',
    question: '一年兵、教召新制與破兆的國防預算，紙上的數字和實際到位差在哪？',
  },
  {
    no: 12,
    file: 'Society/烏克蘭芬蘭以色列的民防經驗',
    question: '三個常被當成榜樣的國家各做成了什麼，又在最後一哩哪一步出錯？',
  },
  {
    no: 13,
    file: 'Society/波羅的海三國的民生韌性',
    question: '三國把「撐多久、靠誰撐」寫成數字，電網脫離俄羅斯又靠了誰？',
  },
  {
    no: 14,
    file: 'Society/對立議題的真問題',
    question: '十個最對立的題目，哪些事實可以一起查，查完剩下哪些價值選擇？',
  },
  {
    no: 15,
    file: 'Society/中國對台認知戰敘事索引',
    question: '七則常見說法，誰先說、誰放大，證據各自走到哪一步？',
  },
];

export const PARTS: HubPart[] = [
  {
    id: 'overview',
    title: '先看全圖',
    lede: '委員會的六項任務、做到哪裡、審計與演練指出的缺口。',
    articles: [1],
  },
  {
    id: 'services',
    title: '民生服務怎麼不斷',
    lede: '電、糧食與交通、通訊、醫療避難、民力，每篇都從一次真實事件寫起。',
    articles: [4, 5, 6, 7, 8],
  },
  {
    id: 'defence-economy',
    title: '國防與經濟',
    lede: '役期、教召與預算分開看；經濟看市場轉移的速度與留下的代價。',
    articles: [11, 3],
  },
  {
    id: 'history',
    title: '過去的危機',
    lede: '同時代紀錄與事後回憶分開標，看社會每次靠什麼撐過、誰付了代價。',
    articles: [9, 10],
  },
  {
    id: 'abroad',
    title: '別國的經驗',
    lede: '各國的地理、戰爭狀態與同盟條件不同，只做對照，不做排名。',
    articles: [12, 13],
  },
  {
    id: 'information',
    title: '訊息與分歧',
    lede: '查證方法、對立議題的真問題，以及可以追到原文的傳播鏈。',
    articles: [2, 14, 15],
  },
];

// 六軸名稱照總統府全社會防衛韌性委員會修訂後的設置要點（2026-12）。
export const AXES: HubAxis[] = [
  {
    id: 'people',
    name: '民力',
    covers: '民防團隊、防災士與社區自訓團，怎麼接上公共服務',
    value: '21 萬人以上',
    label: '防災士取證人數，2026 年 11 月底；2027 年目標 40 萬人',
    kind: 'roster',
    source: '內政部，中央社 2026-12-22、2026-12-24 報導',
    articles: [8],
  },
  {
    id: 'supplies',
    name: '民生物資',
    covers: '糧食與民生必需品的存量，以及送到家門口的最後一段',
    value: '56 萬公噸',
    label: '公糧稻米存量，2025 年底；安全存量標準是 30 萬公噸',
    kind: 'stock',
    source: '審計部 114 年度總決算審核報告，自由時報 2026-07-26 轉述',
    articles: [5],
  },
  {
    id: 'energy',
    name: '能源與基礎設施',
    covers: '燃料進口、發電結構與供電可靠度',
    value: '11 天以上',
    label: '天然氣法定安全存量；2027 年預計提高到 14 天',
    kind: 'legal',
    source: '經濟部能源署代理署長吳志偉，公視新聞 2026-03-05 報導',
    articles: [4],
  },
  {
    id: 'care',
    name: '社福醫療與避難',
    covers: '急救責任醫院、離島後送、長照與收容所',
    value: '258 萬 → 1 萬',
    label:
      '2024 年各縣市規劃的收容量約 258 萬 9 千人，當年五場颱風與地震實際收容約 1 萬 8 百人次',
    kind: 'planVsActual',
    source: '衛生福利部《衛生福利年報》114 年版',
    articles: [7],
  },
  {
    id: 'network',
    name: '資通與金融網路',
    covers: '海纜、微波與衛星備援，以及提款刷卡這些日常交易',
    value: '12.6 Gbps',
    label:
      '2025 年 2 月台馬海纜雙斷時的微波備援頻寬，高於馬祖平日尖峰 9.5 Gbps',
    kind: 'event',
    source: '數位發展部新聞稿，2025',
    articles: [6],
  },
  {
    id: 'transport',
    name: '交通運輸',
    covers: '道路、鐵路與海運接駁，斷路後多久恢復',
    value: '3 天 → 57 天',
    label: '2024 年 0403 地震後，蘇花下清水橋小型車與大型車各自恢復通行的天數',
    kind: 'event',
    source: '公視新聞 2024-04-06、2024-05-30 報導，天數自斷路日起算',
    articles: [5],
  },
];

// 只寫公開事件與發生區域，不寫設施名稱與位置。
export const EVENTS: HubEvent[] = [
  {
    t: 1958.65,
    date: '1958-08-23',
    title: '八二三砲戰',
    body: '金門居民編進民防隊，無償挖防空洞、冒著砲火搶運米鹽。',
    kind: 'war',
    article: 9,
  },
  {
    t: 1996.2,
    date: '1996-03',
    title: '飛彈危機與第一次總統直選',
    body: '飛彈落在基隆、高雄外海；3 月 23 日照常投票，投票率 76.04%。',
    kind: 'war',
    article: 9,
  },
  {
    t: 1999.72,
    date: '1999-09-21',
    title: '九二一地震',
    body: '當天宣布央行提撥 1,000 億元辦重建貸款，倒掉房子的舊房貸本金沒有人接手。',
    kind: 'disaster',
    article: 10,
  },
  {
    t: 2003.3,
    date: '2003',
    title: 'SARS',
    body: '暴露傳染病防治缺乏跨部會統籌的指揮體系，2004 年修法補上應變中心。',
    kind: 'health',
    article: 10,
  },
  {
    t: 2017.62,
    date: '2017-08-15',
    title: '815 大停電',
    body: '一次更換電源供應器的作業後電廠機組跳機，約 592 萬戶停電。',
    kind: 'grid',
    article: 4,
  },
  {
    t: 2020.1,
    date: '2020–2023',
    title: '新冠疫情',
    body: '指揮中心運作超過 1,192 天；紓困振興特別決算約 8,350 億元，96.18% 靠舉債。',
    kind: 'health',
    article: 10,
  },
  {
    t: 2021.37,
    date: '2021-05-13',
    title: '513 停電',
    body: '一座超高壓變電所故障，電送不出去，約 400 萬戶停電，當晚全面恢復。',
    kind: 'grid',
    article: 4,
  },
  {
    t: 2022.17,
    date: '2022-03-03',
    title: '303 大停電',
    body: '約 549 萬戶停電；事故前備轉容量率還有 24.61%，電明明夠，全台還是停了。',
    kind: 'grid',
    article: 4,
  },
  {
    t: 2023.1,
    date: '2023-02',
    title: '馬祖兩條海纜六天內全斷',
    body: '微波備援只有 2.2 Gbps；據居民回憶，一則 LINE 文字訊息要 15 到 20 分鐘才傳得出去。',
    kind: 'cable',
    article: 6,
  },
  {
    t: 2024.03,
    date: '2024-01-13',
    title: '總統大選開票夜',
    body: '彰化一間開票所劃記錯誤當場更正，流傳的影片卻停在更正之前。',
    kind: 'info',
    article: 2,
  },
  {
    t: 2024.26,
    date: '2024-04-03',
    title: '花蓮地震',
    body: '蘇花下清水橋小型車第 3 天恢復通行，運民生物資的大型車要等到第 57 天。',
    kind: 'disaster',
    article: 5,
  },
  {
    t: 2025.1,
    date: '2025-02',
    title: '馬祖海纜再度雙斷',
    body: '微波備援已擴到 12.6 Gbps，居民照樣提款、刷卡、網路交易。',
    kind: 'cable',
    article: 6,
  },
  {
    t: 2025.73,
    date: '2025-09-23',
    title: '馬太鞍溪堰塞湖溢流',
    body: '洪水沖進花蓮光復，收容所裡長者的慢性病藥物與健保卡被大水沖走。',
    kind: 'disaster',
    article: 7,
  },
];

export const EVENT_KINDS: Record<HubEvent['kind'], string> = {
  war: '軍事危機',
  disaster: '天災',
  health: '疫病',
  grid: '停電',
  cable: '斷纜',
  info: '訊息與制度',
};

// 區域彙總：只到區域，不到地點；案例都是文章裡寫過的公開事件。
export const REGIONS: HubRegion[] = [
  {
    id: 'islands',
    name: '離島',
    cases: [
      { year: '1958', text: '金門：八二三砲戰期間的民防隊與疏遷', article: 9 },
      { year: '2023–2026', text: '馬祖：台馬海纜多次全斷與修復', article: 6 },
      {
        year: '2024',
        text: '金門、連江、澎湖：288 趟駐地航空器緊急轉診',
        article: 7,
      },
    ],
  },
  {
    id: 'north',
    name: '北部',
    cases: [
      { year: '1996', text: '飛彈落在基隆外海', article: 9 },
      {
        year: '2026',
        text: '台北一間投票所開票劃記錯誤，當場更正',
        article: 14,
      },
    ],
  },
  {
    id: 'central',
    name: '中部',
    cases: [
      { year: '1999', text: '九二一地震與災後重建', article: 10 },
      {
        year: '2024',
        text: '彰化一間開票所的更正，與停在更正前的影片',
        article: 2,
      },
    ],
  },
  {
    id: 'south',
    name: '南部',
    cases: [{ year: '1996', text: '飛彈落在高雄外海', article: 9 }],
  },
  {
    id: 'east',
    name: '東部',
    cases: [
      { year: '2024', text: '花蓮地震後蘇花公路的分車種復通', article: 5 },
      { year: '2025', text: '光復鄉的洪水、收容所與災後醫療', article: 7 },
    ],
  },
];

export const CHARTS: HubChart[] = [
  {
    id: 'exports',
    kicker: '經濟｜市場',
    reading:
      '2015 年中國大陸加香港占台灣出口 39.5%，2025 年降到 26.6%；同一期間美國從 12.1% 升到 31.0%，東協維持在一成五到一成八之間。占比是報關目的地，不等於最終需求，也回答不了每個產業都能轉市場。',
    module: 'tw-line',
    body: `2025 年美國取代中國大陸與香港，成為台灣最大出口市場（%，占當年出口總值）
年 | 中國大陸＋香港 | 美國 | 東協
2015 | 39.5 | 12.1 | 18.1
2016 | 40.1 | 12.0 | 18.4
2017 | 41.2 | 11.7 | 18.5
2018 | 41.3 | 11.8 | 17.4
2019 | 40.1 | 14.1 | 16.4
2020 | 43.9 | 14.6 | 15.4
2021 | 42.3 | 14.7 | 15.7
2022 | 38.8 | 15.7 | 16.8
2023 | 35.2 | 17.6 | 17.6
2024 | 31.7 | 23.4 | 18.5
2025 | 26.6 | 31.0 | 18.5
來源：財政部統計處出口貿易值開放資料，Taiwan.md 依美元計價年度值自算（2015–2025）`,
    article: 3,
  },
  {
    id: 'power',
    kicker: '能源｜發電',
    reading:
      '燃氣占發電量從 2010 年的 24.39% 升到 2025 年的 47.69%，燃煤從 49.52% 降到 35.29%，核能降到 1.12%，再生能源升到 13.32%。燃氣比重越高，天然氣安全存量的天數就越常被拿出來討論。',
    module: 'tw-stack',
    body: `十五年間，燃氣取代燃煤成為最大的發電來源（占全國發電量 %）
年 | 燃煤 | 燃氣 | 核能 | 再生能源 | 其他
2010 | 49.52 | 24.39 | 16.85 | 3.50 | 5.74
2015 | 45.39 | 30.61 | 14.13 | 4.06 | 5.81
2020 | 44.94 | 35.65 | 11.22 | 5.48 | 2.71
2025 | 35.29 | 47.69 | 1.12 | 13.32 | 2.58
來源：經濟部能源署《能源統計手冊》2025 年版表 3-01；其他含燃油與抽蓄水力`,
    article: 4,
  },
  {
    id: 'food',
    kicker: '民生物資｜糧食',
    reading:
      '2025 年台灣的綜合自給率（熱量加權）是 30.4%，米是 107.3%，穀類只有 28.3%，黃豆所在的子仁及油籽類只有 2.3%。自給率是一年的流量統計，倉庫裡的存量另外算。',
    module: 'tw-bars',
    body: `同一年，米的自給率超過百分之百，穀類只有兩成八（2025 年，熱量加權）
*米 | 107.3%
水產類 | 112.3%
蛋類 | 99.9%
蔬菜類 | 80.8%
果品類 | 76.6%
肉類 | 70.0% | 畜禽飼料多為進口
乳品類 | 34.0%
綜合自給率 | 30.4%
穀類 | 28.3% | 含小麥、玉米
子仁及油籽類 | 2.3% | 含黃豆
來源：農業部《114 年農業統計年報》糧食自給率表（2025 年）`,
    article: 5,
  },
  {
    id: 'microwave',
    kicker: '資通網路｜備援',
    reading:
      '台灣對馬祖的微波備援，2023 年 2 月海纜雙斷時只有 2.2 Gbps，2025 年 2 月再度雙斷時已有 12.6 Gbps。備援補得起來，海纜本身的修復仍要等外國修纜船排到。',
    module: 'tw-bars',
    body: `台馬間的微波備援，2023 到 2025 年擴到五倍多
2023 年 2 月雙斷 | 2.2 Gbps
2023 年 3 月擴充 | 3.8 Gbps
2023 年 12 月新站 | 10.6 Gbps
*2025 年 2 月雙斷 | 12.6 Gbps
來源：公視 P#新聞實驗室、iThome 轉述中華電信、數位發展部新聞稿（2023–2025）`,
    article: 6,
  },
  {
    id: 'volunteers',
    kicker: '民力｜防災士',
    reading:
      '取得防災士證的人從 2025 年 12 月底的 10 萬 832 人，增加到 2026 年 11 月底的 21 萬人以上，政府的目標是 2027 年 40 萬人。證書不寫期限，也不附救災義務；審計部也指出，政府編管的各類民力有重複編管，而且只盤點了供給面。名冊人數回答的是「有多少人上過課」，災時有多少人會到場要另外量。',
    module: 'tw-bars',
    body: `防災士一年內從十萬人增加到二十一萬人，2027 年目標四十萬人
2025 年 12 月底 | 100,832 人
2026 年 4 月 | 110,000 人
2026 年 11 月 12 日 | 200,000 人
*2026 年 11 月底 | 210,000 人
來源：中國時報 2026-01-01、內政部 2026-04-08 與 2026-11-12、中央社 2026-12-22 與 2026-12-24`,
    article: 8,
  },
  {
    id: 'factcheck',
    kicker: '訊息｜查核',
    reading:
      'Taiwan.md 逐篇判讀台灣事實查核中心 2023 年 1 月到 2026 年 12 月的 2,347 篇報告，其中 247 篇落在十個對立題目：選舉爭議 77 篇最多，兵役與軍隊 40 篇次之。只有一人編碼；量的是查核中心選了哪些題來查，不是網路上有多少則謠言。',
    module: 'tw-bars',
    body: `四年查核報告裡，選舉題是兵役題的近兩倍（篇）
*選舉爭議 | 77
兵役、軍隊 | 40
統獨、兩岸路線 | 32
疑美 | 26
食安 | 22
南北、缺電 | 21
世代、少子化 | 13
核能 | 10
省籍、族群 | 3
兩岸經貿 | 3
來源：台灣事實查核中心查核報告資料庫，2023-01-03 至 2026-12-29，Taiwan.md 逐篇判讀`,
    article: 14,
  },
];

/** 國防篇的兩種建軍主張，原樣並列（〈台灣國防與軍事現代化〉的對比卡）。 */
export const DEFENCE_VERSUS = `以不對稱為主：先求撐過第一波 | 戰機軍艦也要：先應付每一天
大量小型、機動、便宜的防空反艦系統，分散後較能存活 | 灰色地帶侵擾天天發生，要靠待得久、看得見的戰機與軍艦回應
昂貴平台很難撐過入侵初期的攻擊 | 不對稱裝備為最後防線設計，不適合應付平日侵擾，也難以應付封鎖
保留少量戰機與潛艦處理灰色地帶 | 也同意不對稱應該是改革的基礎
李喜明；提姆比與艾利斯（2021） | 諾丁漢大學台灣研究中心報告（2025）
來源：TNSR 2021 年 12 月、諾丁漢大學台灣研究中心 2025 年報告`;

export const READING_NOTES: { title: string; body: string }[] = [
  {
    title: '宣告、演練、實際復原分開看',
    body: '設了多少站、演練過幾次，跟真的發生事情時服務多久恢復，是三種不同的證據。每個指標都標了它屬於哪一種。',
  },
  {
    title: '分母不同的數字不放在一起比',
    body: '2025 年進口能源依存度 94.62% 和陸港占出口 26.6%，一個是能源指標，一個是報關目的地比例，兩者不能相加或互相抵銷。',
  },
  {
    title: '別國經驗只做對照',
    body: '烏克蘭在戰時，芬蘭與波羅的海三國在北約與歐盟之內，以色列有不同的地理與兵役制度。比的是做法與失誤，不排韌性名次。',
  },
  {
    title: '歸因有強弱',
    body: '官媒原文可以直接引用；多個帳號說法相似只是線索；要多方研究分別指向同一個來源，才把歸因寫得更確定。',
  },
  {
    title: '分歧不等於被操弄',
    body: '對核能、兵役或兩岸路線有不同看法，是正常的公共討論。對立議題篇把各方最強的論點與真實的擔心並列，查證只針對說法，不針對持不同立場的人。',
  },
];
