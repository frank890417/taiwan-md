/**
 * intro.ts — 國防韌性專題總頁（/resilience/、/en/resilience/）頁首的專題開場。
 *
 * 讀者先拿到一張地圖，再進七問：什麼是國防韌性與社會韌性、台灣為什麼需要、
 * 誰在做、平時與緊急時差在哪、這個專題怎麼讀。
 *
 * 研究筆記（每個數字與機構名稱的原文出處）：
 *   reports/research/2026-12/國防韌性專題開場.md
 * 中文草稿（跑 article-health 的那一份，改字時兩邊一起改）：
 *   reports/research/2026-12/國防韌性專題開場-草稿.md
 *
 * 結構：
 * - INTRO_SOURCES：七筆來源，中英文共用同一個網址，n 是段落 cites 對應的編號。
 * - INTRO.zh / INTRO.en：kicker、title、lede、五個 block、bridge。
 *   每段 { text, cites }，cites 是 INTRO_SOURCES 的 n，可渲染成上標或段末來源。
 *   每個 block 另附 card（一句短版），版面做成小卡時可只顯示 card。
 * - bridge.href 指向七問選單（模板裡 id="questions"）。
 *
 * 會跟著別的檔變的數字：
 * - 「13 次衝擊，11 次跟戰爭無關」取自 hub.ts 的 EVENTS（kind 為 war 的兩筆以外
 *   都算）。hub.ts 增減事件時，這裡的數字與 title 要一起改。
 * - 防災士人數、急救訓練人數取自 2026-12-24 總統府新聞，換新數字時連 cites 一起換。
 *
 * 不放的東西（規劃書〈風險與維持中立〉）：設施位置與弱點、整體「能撐幾天」、
 * 國際排名、個別民間團體名稱。
 */

export const INTRO_CHECKED = '2026-12-31';

export interface IntroSource {
  n: number;
  url: string;
  zh: string;
  en: string;
}

export interface IntroPara {
  text: string;
  /** INTRO_SOURCES 的 n。 */
  cites: number[];
}

export interface IntroBlock {
  id: 'what' | 'why' | 'who' | 'when' | 'read';
  title: string;
  /** 一句短版，小卡用。 */
  card: string;
  body: IntroPara[];
}

export interface IntroContent {
  kicker: string;
  title: string;
  lede: IntroPara;
  blocks: IntroBlock[];
  bridge: { text: string; label: string; href: string };
}

export const INTRO_SOURCES: IntroSource[] = [
  {
    n: 1,
    url: 'https://technews.tw/2025/03/14/submarine-cables-taiwan-mazu/',
    zh: 'TechNews：台馬第二海纜修復（2025-03-14）',
    en: 'TechNews: Matsu cable repaired (2025-03-14, in Chinese)',
  },
  {
    n: 2,
    url: 'https://www.mnd.gov.tw/NewUpload/歷年國防報告總檢討(QDR)/歷年國防報告總檢討(QDR).files/歷年國防報告總檢討(QDR)-114/114年四年期國防總檢討QDR(中文版).pdf',
    zh: '國防部：114 年四年期國防總檢討',
    en: 'Ministry of National Defense: 2025 Quadrennial Defense Review (in Chinese)',
  },
  {
    n: 3,
    url: 'https://www.esist.org.tw/attachments/handbook/2025/docs/1-01.%E8%83%BD%E6%BA%90%E6%8C%87%E6%A8%99%28114%29.pdf',
    zh: '能源署：能源指標（114）',
    en: 'Energy Administration: energy indicators, 2025',
  },
  {
    n: 4,
    url: 'https://www.president.gov.tw/File/Doc/515dc0e6-2f03-483f-a326-960540cb0d8c',
    zh: '總統府：委員會設置要點（115 年 12 月修正）',
    en: 'Presidential Office: committee charter, amended December 2026 (in Chinese)',
  },
  {
    n: 5,
    url: 'https://www.president.gov.tw/File/Doc/3d11cbf2-37db-4d62-a7d9-dabbe26042ef',
    zh: '總統府：委員會第 1 次會議紀錄（2024-09-26）',
    en: "Presidential Office: minutes of the committee's first meeting (2024-09-26, in Chinese)",
  },
  {
    n: 6,
    url: 'https://www.president.gov.tw/News/40556',
    zh: '總統府：委員會第 10 次會議新聞（2026-12-24）',
    en: 'Presidential Office: tenth committee meeting (2026-12-24, in Chinese)',
  },
  {
    n: 7,
    url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=F0070013',
    zh: '全國法規資料庫：全民防衛動員準備法',
    en: 'Laws & Regulations Database: All-out Defense Mobilization Readiness Act',
  },
];

export const INTRO: { zh: IntroContent; en: IntroContent } = {
  zh: {
    kicker: '先認識這個專題',
    title: '海纜斷了，電話還通',
    lede: {
      text: '2025 年 2 月 16 日，台灣通往馬祖的海纜在淡水外海全斷。台馬之間的通信立刻自動轉到微波備援，沒有中斷，一直撐到 3 月 14 日海纜修好。這個專題談的是停電、斷纜或地震那天，日子怎麼繼續過下去。',
      cites: [1],
    },
    blocks: [
      {
        id: 'what',
        title: '國軍撐住防線，社會讓防線後面的日子照常過',
        card: '國防韌性讓國軍挨過攻擊還能作戰，社會韌性讓家裡照樣有電、有米、看得到病、打得通電話。',
        body: [
          {
            text: '國防部 2025 年的《四年期國防總檢討》把兩種韌性寫在同一節。國防韌性要讓國軍挨過攻擊還能作戰，所以部隊分散部署，重要裝備有多套備援，不會一次就全部癱瘓。社會韌性要讓社會的核心功能和政府持續運作，家裡照樣有電、有米、看得到病、打得通電話。兩者合起來，叫全社會防衛韌性。',
            cites: [2],
          },
        ],
      },
      {
        id: 'why',
        title: '13 次衝擊，11 次跟戰爭無關',
        card: '同一座米倉、同一張電網，颱風天和戰時都得靠它，所以兩種準備放在一起做。',
        body: [
          {
            text: '台灣 2025 年的能源有 94.62% 靠進口，地震和颱風年年都來。國防部的規劃以中共的軍事威脅為前提。本專題記下 13 次衝擊，從 1958 年八二三砲戰到 2025 年馬太鞍溪堰塞湖溢流，其中卻有 11 次是天災、疫病、停電、斷纜和錯誤訊息流傳。所以平時備災和戰時準備，用的是同一套東西。',
            cites: [3, 2, 4],
          },
        ],
      },
      {
        id: 'who',
        title: '從總統府的會議桌，到村里的防災士',
        card: '總統府委員會定方向，各部會分六項執行，縣市編組民防，全國防災士超過 21 萬人。',
        body: [
          {
            text: '2024 年 6 月，賴清德總統宣布成立全社會防衛韌性委員會，9 月 26 日第一次開會，定下「維持政府運作」、「維持社會民生核心功能持續運作」、「必要時支援軍事行動」三個目標。委員有政府官員、產業與民間團體代表，也有學者。',
            cites: [5, 4],
          },
          {
            text: '2026 年 12 月起，工作分成六項：民力、民生物資、能源與關鍵基礎設施、社福醫療與避難、資通與金融、交通運輸。各部會分頭執行，縣市政府平時把轄區內的民力列冊管理，編成民防團隊。全國防災士已超過 21 萬人，13 萬人參加過全民急救訓練。總統在第一次會議上說：「凡是觸及社會與民眾，都是『全社會防衛韌性』的範圍。」',
            cites: [4, 2, 6, 5],
          },
        ],
      },
      {
        id: 'when',
        title: '平時排進年度施政，緊急命令發布後才動員',
        card: '平時是動員準備階段。總統依憲法發布緊急命令後，才進入動員實施階段。',
        body: [
          {
            text: '《全民防衛動員準備法》把時間分成兩段。平時是動員準備階段，中央和縣市把動員準備寫進每年的施政計畫，也支援災害防救。戰事發生或將發生、或遇緊急危難，總統依憲法發布緊急命令，才進入動員實施階段。這時要集合全民的力量支援作戰，也要顧住大家的基本生活。2026 年的城鎮韌性演習結合漢光演習，中央、地方、國軍和民間照同一套劇本一起演練。',
            cites: [7, 6],
          },
        ],
      },
      {
        id: 'read',
        title: '先問七件生活裡的事',
        card: '先讀七個生活問題，每題先回答，再接到圖表、六項任務和十五篇長文。',
        body: [
          {
            text: '十五篇文章把政府說了什麼、演練了什麼、災後實際恢復多少分開寫，數字都附出處和年份。先讀下面七個問題，從米、電、客運一路問到群組裡的影片，讀完再接到圖表、六項任務和長文。',
            cites: [],
          },
        ],
      },
    ],
    bridge: {
      text: '緊急狀況時大家會問的七個問題',
      label: '看七個問題 ↓',
      href: '#questions',
    },
  },
  en: {
    kicker: 'About this guide',
    title: 'The cables went down, and the phones still worked',
    lede: {
      text: 'On February 16, 2025, the undersea cable linking Taiwan to Matsu broke completely off the coast of Tamsui. Calls and data switched automatically to a backup microwave link and kept flowing until the cable was repaired on March 14. This guide is about that kind of day: a blackout, a cut cable, or an earthquake, and daily life still carries on.',
      cites: [1],
    },
    blocks: [
      {
        id: 'what',
        title:
          'The military holds the line, and society keeps life going behind it',
        card: 'Defense resilience keeps the armed forces fighting after an attack. Societal resilience keeps power, rice, medical care and communications reaching people.',
        body: [
          {
            text: "Taiwan's 2025 Quadrennial Defense Review puts the two kinds of resilience in the same section. Defense resilience means the armed forces can absorb an attack and keep fighting: units disperse, and key equipment has several backups so a single strike cannot knock it out. Societal resilience means the core functions of society and government keep running, so power, rice, medical care and communications still reach people. Together they are called whole-of-society defense resilience.",
            cites: [2],
          },
        ],
      },
      {
        id: 'why',
        title: '13 shocks, 11 of them unrelated to war',
        card: 'The same rice reserves and the same power grid serve in a typhoon and in wartime, so Taiwan prepares for both together.',
        body: [
          {
            text: "Taiwan imported 94.62% of its energy in 2025, and earthquakes and typhoons arrive every year. The defense ministry plans around the military threat from the People's Republic of China. Yet of the 13 shocks this guide records, from the 1958 August 23 bombardment of Kinmen to the 2025 Mataian River barrier lake overflow, 11 were natural disasters, epidemics, blackouts, cable cuts and information incidents. The same rice reserves and the same power grid have to serve in a typhoon and in wartime, so Taiwan prepares for both together.",
            cites: [3, 2, 4],
          },
        ],
      },
      {
        id: 'who',
        title:
          'From a table in the Presidential Office to disaster prevention specialists in every neighborhood',
        card: 'A presidential committee sets direction, ministries carry out six tasks, local governments organize civil defense, and more than 210,000 people are certified disaster prevention specialists.',
        body: [
          {
            text: 'President Lai Ching-te announced the Whole-of-Society Defense Resilience Committee in June 2024. At its first meeting on September 26 it set three goals: keep the government running, keep the core functions of society and daily life running, and support military operations when necessary. Its members come from government, industry, civic groups and academia.',
            cites: [5, 4],
          },
          {
            text: 'Since December 2026 the work has been split into six tasks: civilian manpower; essential supplies; energy and critical infrastructure; social welfare, medical care and shelter; communications and finance; and transportation. Ministries carry them out, and in peacetime city and county governments keep rosters of local civilian manpower and organize civil defense teams. More than 210,000 people are now certified disaster prevention specialists, and 130,000 have taken first aid training. At the first meeting, the president said that anything touching society and the public falls within whole-of-society defense resilience.',
            cites: [4, 2, 6, 5],
          },
        ],
      },
      {
        id: 'when',
        title:
          'Peacetime preparation is built into yearly budgets, and mobilization starts only with an emergency decree',
        card: 'Peacetime is the preparation stage. Mobilization begins only after the president issues an emergency decree under the Constitution.',
        body: [
          {
            text: "Taiwan's All-out Defense Mobilization Readiness Act divides time into two stages. In peacetime, the preparation stage, central agencies and local governments build preparation into their yearly plans and also support disaster relief. Only when war breaks out or is imminent, or in an emergency, and the president issues an emergency decree under the Constitution, does the implementation stage begin: the whole society is mobilized to support military operations while basic daily needs are maintained. In 2026 the Urban Resilience Exercise was held together with the Han Kuang exercise, so central and local governments, the armed forces and civilians drilled in a shared scenario.",
            cites: [7, 6],
          },
        ],
      },
      {
        id: 'read',
        title: 'Start with seven everyday questions',
        card: 'Start with seven everyday questions. Each gives a direct answer first, then links to charts, the six tasks and 15 in-depth articles.',
        body: [
          {
            text: 'Across the 15 articles, government announcements, drills and actual recovery are listed separately, and every number comes with a source and a year. Start with the seven questions below, from rice, power and buses to a video in the family group chat. Each gives a direct answer first, then leads to charts, the six tasks and the full articles.',
            cites: [],
          },
        ],
      },
    ],
    bridge: {
      text: 'Seven questions people ask in an emergency',
      label: 'See the seven questions ↓',
      href: '#questions',
    },
  },
};

export const introFor = (lang: 'zh-TW' | 'en'): IntroContent =>
  lang === 'en' ? INTRO.en : INTRO.zh;
