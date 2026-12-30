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

// ── 英文版（/en/resilience/）────────────────────────────────────────────────
//
// 跟上面的中文資料用同一組 key（篇號、id、事件日期）對上，中文那份一個字都不動。
// 數字只取自十五篇的英文版正文與圖表（英文版譯自覆核過的中文稿），而且每個數字都
// 要跟中文總頁同一筆一樣（萬、億換成 thousand、million、billion 的寫法）。
// tests/resilience-hub.test.mjs 兩邊都比：英文數字在英文原文裡找得到，也在中文
// 同一筆裡找得到；圖表的資料列要跟中文逐格相同。
//
// 圖表 body 照英文版文章裡同一張圖的寫法（列名、來源列），來源列寫「Source:」。

export interface HubEn {
  articles: Record<number, { file: string; question: string }>;
  parts: Record<string, { title: string; lede: string }>;
  kinds: Record<IndicatorKind, { label: string; hint: string }>;
  axes: Record<
    string,
    {
      name: string;
      /** 頭圖那一圈的短名。 */
      short: string;
      covers: string;
      value: string;
      label: string;
      source: string;
    }
  >;
  /** key 是中文事件的 date。 */
  events: Record<string, { title: string; body: string }>;
  eventKinds: Record<HubEvent['kind'], string>;
  /** cases 跟中文同一區的 cases 同順序。 */
  regions: Record<string, { name: string; cases: string[] }>;
  charts: Record<string, { kicker: string; reading: string; body: string }>;
  defenceVersus: string;
  /** 跟中文 READING_NOTES 同順序。 */
  readingNotes: { title: string; body: string }[];
}

export const EN: HubEn = {
  articles: {
    1: {
      file: 'Society/whole-of-society-defense-resilience',
      question:
        'When the power goes out, the network goes down, or a major disaster strikes, which services have to hold, who is responsible, and which numbers can you check?',
    },
    2: {
      file: 'Society/how-to-fact-check-a-message',
      question:
        'Find the original words, the original footage, and the date it was published, and recover the part that was cut as the message spread.',
    },
    3: {
      file: 'Society/taiwan-economic-resilience',
      question:
        'When part of a market is lost, can it be replaced? Which industries recover quickly, and who bears the cost?',
    },
    4: {
      file: 'Society/taiwan-electricity-and-imported-energy',
      question:
        'Fuel arrives by ship, yet every nationwide blackout began with one piece of equipment inside Taiwan. What does each way of failing call for?',
    },
    5: {
      file: 'Society/food-distribution-and-transport-resilience',
      question:
        'There is enough rice in storage; the hard part is getting it from the warehouse to every village. After a bridge goes down, how long do trucks wait?',
    },
    6: {
      file: 'Society/matsu-submarine-cable-outages-and-repair',
      question:
        'When every submarine cable was cut, what did the backup keep running? Why does the repair ship still wait in a foreign queue?',
    },
    7: {
      file: 'Society/healthcare-welfare-and-shelter-resilience',
      question:
        'Medicine swept away by floodwater, patients flown out from outlying islands, older people in a shelter: how does care keep going?',
    },
    8: {
      file: 'Society/civil-defense-and-community-cooperation',
      question:
        'Between the number on the roster and the number who show up in a disaster, what training and connections are missing?',
    },
    9: {
      file: 'History/823-bombardment-and-1996-missile-crisis',
      question:
        'In two military crises, how did residents get by, and how did the first direct presidential election go ahead on schedule?',
    },
    10: {
      file: 'Society/from-921-earthquake-to-covid-19',
      question:
        'Both national crises began by borrowing money to buy speed. Who was caught by the safety net, and who fell outside it?',
    },
    11: {
      file: 'Society/taiwan-defense-modernization',
      question:
        'One-year conscription, the new reservist training, and a defense budget past NT$1 trillion: where do the numbers on paper and what actually arrives part ways?',
    },
    12: {
      file: 'Society/ukraine-finland-israel-civil-defense-lessons',
      question:
        'Three countries often held up as models: what did each get right, and at which step of the last mile did each go wrong?',
    },
    13: {
      file: 'Society/baltic-states-civil-resilience',
      question:
        'The three countries put "how long to hold out, and who carries the load" into numbers. Who helped them take their power grids off Russia\'s?',
    },
    14: {
      file: 'Society/taiwan-polarizing-issues-real-questions',
      question:
        'Ten of the most polarizing topics: which facts can both sides check together, and which value choices are left once they do?',
    },
    15: {
      file: 'Society/prc-cognitive-warfare-narrative-index',
      question:
        'Seven common claims: who said each one first, who amplified it, and how far does the evidence go?',
    },
  },
  parts: {
    overview: {
      title: 'Start with the full picture',
      lede: "The committee's six tasks, how far each has come, and the gaps that audits and drills keep pointing to.",
    },
    services: {
      title: 'Keeping daily services running',
      lede: 'Power, food and transport, communications, medical care and shelter, and volunteers. Each article starts from a real event.',
    },
    'defence-economy': {
      title: 'Defense and the economy',
      lede: 'Conscription, reservist training, and the budget are read separately; the economy is read through how fast markets shifted and the costs left behind.',
    },
    history: {
      title: 'Past crises',
      lede: 'Contemporary records and later recollections are labelled separately, to see what carried society through each time and who paid for it.',
    },
    abroad: {
      title: 'What other countries tried',
      lede: 'Geography, wartime status, and alliances differ, so these articles set the countries side by side without ranking them.',
    },
    information: {
      title: 'Information and disagreement',
      lede: 'How to check a message, the real questions behind polarizing issues, and chains of spread that can be traced back to the original text.',
    },
  },
  kinds: {
    roster: {
      label: 'Roster',
      hint: 'People registered or certified; not the number who will turn up in a disaster',
    },
    stock: {
      label: 'Stockpile',
      hint: 'How much is in storage at one point in time',
    },
    legal: {
      label: 'Legal minimum',
      hint: 'The minimum the law requires; actual stocks are counted separately',
    },
    planVsActual: {
      label: 'Plan vs. actual',
      hint: 'What was prepared on paper, set beside what was actually used',
    },
    event: {
      label: 'Real event',
      hint: 'A figure measured during one actual event',
    },
  },
  axes: {
    people: {
      name: 'Civilian manpower',
      short: 'People',
      covers:
        'Civil defense units, disaster prevention specialists, and community response teams, and how they connect to public services',
      value: '210,000+',
      label:
        'Certified disaster prevention specialists, end of November 2026; the 2027 target is 400,000',
      source:
        'Ministry of the Interior, via CNA reports of 2026-12-22 and 2026-12-24',
    },
    supplies: {
      name: 'Essential supplies',
      short: 'Supplies',
      covers:
        "Stocks of food and daily necessities, and the last stretch to people's doors",
      value: '560,000 tonnes',
      label:
        'Government rice stockpile, end of 2025; the safety-stock standard is 300,000 tonnes',
      source:
        'National Audit Office, audit report on the 2025 (ROC 114) central government final accounts, as reported by the Liberty Times on 2026-07-26',
    },
    energy: {
      name: 'Energy and critical infrastructure',
      short: 'Energy',
      covers:
        'Fuel imports, the generation mix, and how reliably power is supplied',
      value: '11+ days',
      label:
        'Statutory natural gas reserve; expected to rise to 14 days in 2027',
      source:
        'Wu Chih-wei, Acting Director-General of the Energy Administration, reported by PTS News on 2026-03-05',
    },
    care: {
      name: 'Social welfare, medical care, and shelter',
      short: 'Care',
      covers:
        'Emergency responsibility hospitals, transfers from outlying islands, long-term care, and shelters',
      value: '2.58 million → 10,000',
      label:
        "In 2024, shelters planned by local governments could hold about 2,589,000 people; during that year's five typhoons and earthquakes they actually took in about 10,800 person-visits",
      source:
        'Ministry of Health and Welfare, Taiwan Health and Welfare Report, 2025 edition',
    },
    network: {
      name: 'Communications and financial networks',
      short: 'Networks',
      covers:
        'Submarine cables, microwave and satellite backup, and everyday transactions such as cash withdrawals and card payments',
      value: '12.6 Gbps',
      label:
        "Microwave backup capacity when both Taiwan-Matsu cables failed in February 2025, above Matsu's usual peak of 9.5 Gbps",
      source: 'Ministry of Digital Affairs press release, 2025',
    },
    transport: {
      name: 'Transportation',
      short: 'Transport',
      covers:
        'Roads, railways, and sea links, and how soon they reopen after a cut',
      value: '3 days → 57 days',
      label:
        'After the April 3, 2024 earthquake, the days until the Suhua Xiaqingshui Bridge reopened to small vehicles and to large vehicles',
      source:
        'PTS News, 2024-04-06 and 2024-05-30; days counted from the day the road was cut',
    },
  },
  events: {
    '1958-08-23': {
      title: 'The August 23 Bombardment',
      body: 'Kinmen residents were organized into civil defense units, dug shelters without pay, and hauled rice and salt under shellfire.',
    },
    '1996-03': {
      title: 'The missile crisis and the first direct presidential election',
      body: 'Missiles splashed down off Keelung and Kaohsiung; on March 23 the vote went ahead as scheduled, with a turnout of 76.04%.',
    },
    '1999-09-21': {
      title: 'The 921 earthquake',
      body: 'That day the government announced that the central bank would set aside NT$100 billion for reconstruction loans; nobody took over the principal on old mortgages for homes that had collapsed.',
    },
    '2003': {
      title: 'SARS',
      body: 'Exposed the lack of a cross-ministry command system for communicable disease control; a 2004 amendment added the response center.',
    },
    '2017-08-15': {
      title: 'The 815 blackout',
      body: 'After work to replace power supply units, generating units at a power plant tripped and about 5.92 million households lost power.',
    },
    '2020–2023': {
      title: 'COVID-19',
      body: 'The command center operated for more than 1,192 days; the special relief and stimulus budget closed at about NT$835 billion, 96.18% of it borrowed.',
    },
    '2021-05-13': {
      title: 'The 513 blackout',
      body: 'A fault at one extra-high-voltage substation kept power from being delivered; about 4 million households lost power, and all were restored that evening.',
    },
    '2022-03-03': {
      title: 'The 303 blackout',
      body: 'About 5.49 million households lost power. Before the incident the operating reserve margin was still 24.61%; there was enough electricity, and the whole country still went dark.',
    },
    '2023-02': {
      title: 'Both Matsu cables cut within six days',
      body: 'Microwave backup carried only 2.2 Gbps; residents recall that one LINE text message took 15 to 20 minutes to get through.',
    },
    '2024-01-13': {
      title: 'Presidential election counting night',
      body: 'A tally error at a Changhua polling station was corrected on the spot, but the video that spread stops before the correction.',
    },
    '2024-04-03': {
      title: 'The Hualien earthquake',
      body: 'The Suhua Xiaqingshui Bridge reopened to small vehicles on day 3; large trucks carrying supplies had to wait until day 57.',
    },
    '2025-02': {
      title: 'Both Matsu cables cut again',
      body: 'Microwave backup had grown to 12.6 Gbps, and residents kept withdrawing cash, paying by card, and shopping online.',
    },
    '2025-09-23': {
      title: 'The Mataian River barrier lake overflows',
      body: 'Floodwater swept into Guangfu, Hualien; older evacuees in shelters lost their chronic-condition medicine and NHI cards to the water.',
    },
  },
  eventKinds: {
    war: 'Military crisis',
    disaster: 'Natural disaster',
    health: 'Epidemic',
    grid: 'Blackout',
    cable: 'Cable cut',
    info: 'Information and institutions',
  },
  regions: {
    islands: {
      name: 'Outlying islands',
      cases: [
        'Kinmen: civil defense units and evacuation during the August 23 Bombardment',
        'Matsu: repeated total failures and repairs of the Taiwan-Matsu cables',
        'Kinmen, Lienchiang, Penghu: 288 emergency air medical transfers by stationed aircraft',
      ],
    },
    north: {
      name: 'North',
      cases: [
        'Missiles land off Keelung',
        'A tally error at a Taipei polling station, corrected on the spot',
      ],
    },
    central: {
      name: 'Central',
      cases: [
        'The 921 earthquake and reconstruction',
        'A correction at a Changhua polling station, and the video that stops before it',
      ],
    },
    south: { name: 'South', cases: ['Missiles land off Kaohsiung'] },
    east: {
      name: 'East',
      cases: [
        'The Suhua Highway reopens vehicle by vehicle after the Hualien earthquake',
        'Flooding, shelters, and medical care after the disaster in Guangfu',
      ],
    },
  },
  charts: {
    exports: {
      kicker: 'Economy | Markets',
      reading:
        "In 2015 China and Hong Kong took 39.5% of Taiwan's exports; by 2025 the share had fallen to 26.6%. Over the same period the US rose from 12.1% to 31.0%, while ASEAN stayed between 15.4% and 18.5%. The shares are customs destinations, not final demand, and they cannot show that every industry was able to switch markets.",
      body: `In 2025 the US overtook China and Hong Kong as Taiwan's largest export market (% of total exports that year)
Year | China + Hong Kong | US | ASEAN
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
Source: Ministry of Finance, Department of Statistics, open data on exports, calculated by Taiwan.md from annual US-dollar values (2015–2025)`,
    },
    power: {
      kicker: 'Energy | Generation',
      reading:
        "Gas rose from 24.39% of electricity generation in 2010 to 47.69% in 2025, while coal fell from 49.52% to 35.29%, nuclear dropped to 1.12%, and renewables climbed to 13.32%. The larger gas's share, the more often people ask how many days the natural gas safety stock lasts.",
      body: `In fifteen years, gas replaced coal as the largest source of power (% of national generation)
Year | Coal | Gas | Nuclear | Renewables | Other
2010 | 49.52 | 24.39 | 16.85 | 3.50 | 5.74
2015 | 45.39 | 30.61 | 14.13 | 4.06 | 5.81
2020 | 44.94 | 35.65 | 11.22 | 5.48 | 2.71
2025 | 35.29 | 47.69 | 1.12 | 13.32 | 2.58
Source: Energy Administration, Energy Statistics Handbook, 2025 edition, Table 3-01; \"Other\" includes oil and pumped-storage hydro`,
    },
    food: {
      kicker: 'Essential supplies | Food',
      reading:
        "In 2025 Taiwan's overall food self-sufficiency (calorie-weighted) was 30.4%. Rice stood at 107.3%, cereals at only 28.3%, and seeds and oilseeds, the group that includes soybeans, at just 2.3%. Self-sufficiency measures a year's flow; what sits in storage is counted separately.",
      body: `In the same year, rice self-sufficiency was above 100% while cereals were at 28% (2025, calorie-weighted)
*Rice | 107.3%
Seafood | 112.3%
Eggs | 99.9%
Vegetables | 80.8%
Fruit | 76.6%
Meat | 70.0% | Livestock and poultry feed is mostly imported
Dairy | 34.0%
Overall self-sufficiency | 30.4%
Cereals | 28.3% | Includes wheat and corn
Seeds and oilseeds | 2.3% | Includes soybeans
Source: Ministry of Agriculture, Agricultural Statistics Yearbook 2025 (ROC 114), food self-sufficiency table`,
    },
    microwave: {
      kicker: 'Communications | Backup',
      reading:
        'Microwave backup from Taiwan to Matsu carried only 2.2 Gbps when both cables failed in February 2023; when both failed again in February 2025 it had 12.6 Gbps. The backup could be built up, but repairing the cables themselves still waits for a foreign repair ship to become available.',
      body: `Microwave backup between Taiwan and Matsu grew more than fivefold from 2023 to 2025
February 2023, both cables down | 2.2 Gbps
March 2023, emergency expansion | 3.8 Gbps
December 2023, new microwave stations online | 10.6 Gbps
*February 2025, both cables down again | 12.6 Gbps
Source: PTS P# News Lab, iThome citing Chunghwa Telecom, Ministry of Digital Affairs press releases (2023–2025)`,
    },
    volunteers: {
      kicker: 'Civilian manpower | Disaster prevention specialists',
      reading:
        "Certified disaster prevention specialists grew from 100,832 at the end of December 2025 to more than 210,000 by the end of November 2026, and the government's target is 400,000 in 2027. The certificate has no expiry date and carries no duty to respond; the National Audit Office also found duplicate entries across the volunteer forces the government manages, and that only the supply side had been counted. The roster tells you how many people took the course. How many would turn up in a disaster has to be measured separately.",
      body: `Disaster prevention specialists went from 100,000 to 210,000 in a year; the 2027 target is 400,000
End of Dec 2025 | 100,832
Apr 2026 | 110,000
Nov 12, 2026 | 200,000
*End of Nov 2026 | 210,000
Source: China Times 2026-01-01; Ministry of the Interior 2026-04-08 and 2026-11-12; CNA 2026-12-22 and 2026-12-24`,
    },
    factcheck: {
      kicker: 'Information | Fact-checks',
      reading:
        'Taiwan.md read, one by one, the 2,347 reports the Taiwan FactCheck Center published from January 2023 to December 2026; 247 of them fell within ten polarizing topics. Election disputes led with 77, followed by military service and the armed forces with 40. A single person did the coding, and the count measures which claims the center chose to check, not how many rumors circulate online.',
      body: `Over four years, fact-checks on elections nearly doubled those on military service (reports)
*Election disputes | 77
Military service, armed forces | 40
Unification/independence, cross-Strait policy | 32
Skepticism toward the US | 26
Food safety | 22
North-south divide, power shortages | 21
Generations, low birth rate | 13
Nuclear energy | 10
Provincial origin, ethnicity | 3
Cross-Strait trade | 3
Source: Taiwan FactCheck Center report database, 2023-01-03 to 2026-12-29, each report judged by Taiwan.md`,
    },
  },
  defenceVersus: `Asymmetric first: survive the first wave | Fighters and warships too: deal with every day
Large numbers of small, mobile, inexpensive air defense and anti-ship systems, more survivable when dispersed | Gray-zone incursions happen daily and call for fighters and warships that can stay on station and be seen
Expensive platforms will struggle to survive the opening attacks of an invasion | Asymmetric equipment is designed for the last line of defense, ill-suited to everyday incursions and to a blockade
Keep small numbers of fighters and submarines for gray-zone missions | Also agrees that asymmetry should be the foundation of reform
Lee Hsi-ming; Timbie and Ellis (2021) | University of Nottingham Taiwan Research Hub report (2025)
Source: TNSR, December 2021; University of Nottingham Taiwan Research Hub, 2025 report`,
  readingNotes: [
    {
      title: 'Read declarations, drills, and actual recovery separately',
      body: 'How many stations were set up and how many drills were held are different evidence from how long a service took to come back when something really happened. Each indicator is labelled with the kind of evidence it is.',
    },
    {
      title: 'Numbers with different denominators are not compared',
      body: "Energy import dependence of 94.62% in 2025 and China and Hong Kong's 26.6% share of exports are an energy indicator and a share of customs destinations. They cannot be added together or set off against each other.",
    },
    {
      title: 'Other countries are for comparison only',
      body: 'Ukraine is at war, Finland and the Baltic states sit inside NATO and the EU, and Israel has a different geography and conscription system. The articles compare methods and mistakes and do not rank resilience.',
    },
    {
      title: 'Attribution comes in degrees',
      body: 'Text from state media can be quoted directly; similar wording across many accounts is only a lead. Attribution is written more firmly only when several separate studies point to the same source.',
    },
    {
      title: 'Disagreement is not the same as manipulation',
      body: "Holding different views on nuclear power, military service, or cross-Strait policy is ordinary public debate. The polarizing-issues article sets out each side's strongest arguments and real worries side by side; fact-checking targets claims, not the people who hold a different position.",
    },
  ],
};

/** 依頁面語言拿總頁資料：中文直接回上面那份，英文用 EN 蓋上同一組 key。 */
export function hubFor(lang: string) {
  if (lang !== 'en')
    return {
      ARTICLES,
      PARTS,
      // 頭圖一圈的短名：超過四個字的取前兩字（能源、社福、資通；四字以內照原名）。
      AXES: AXES.map((a) => ({
        ...a,
        short: a.name.length > 4 ? a.name.slice(0, 2) : a.name,
      })),
      INDICATOR_KINDS,
      EVENTS,
      EVENT_KINDS,
      REGIONS,
      CHARTS,
      DEFENCE_VERSUS,
      READING_NOTES,
    };
  return {
    ARTICLES: ARTICLES.map((a) => ({ ...a, ...EN.articles[a.no] })),
    PARTS: PARTS.map((p) => ({ ...p, ...EN.parts[p.id] })),
    AXES: AXES.map((a) => ({ ...a, ...EN.axes[a.id] })),
    INDICATOR_KINDS: EN.kinds,
    EVENTS: EVENTS.map((e) => ({ ...e, ...EN.events[e.date] })),
    EVENT_KINDS: EN.eventKinds,
    REGIONS: REGIONS.map((r) => ({
      ...r,
      name: EN.regions[r.id].name,
      cases: r.cases.map((c, i) => ({ ...c, text: EN.regions[r.id].cases[i] })),
    })),
    CHARTS: CHARTS.map((c) => ({ ...c, ...EN.charts[c.id] })),
    DEFENCE_VERSUS: EN.defenceVersus,
    READING_NOTES: EN.readingNotes,
  };
}
