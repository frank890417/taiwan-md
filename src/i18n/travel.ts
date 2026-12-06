/**
 * travel.ts — /travel（台灣旅遊手冊）介面文案。不放正文（正文在 src/data/travel/chapters/）。
 *
 * zh-TW 與 en 完整；其他語言一律退 en（跟 health.ts 同一個做法）。
 */
type Dict = Record<string, string>;

const zh: Dict = {
  'home.title': '台灣旅遊手冊：第一次來台灣要知道的事',
  'home.subtitle':
    '給第一次來台灣的人：入境、交通、錢與連線、季節。會變的規定都附官方來源與核對日。',
  'meta.title': '台灣旅遊手冊：第一次來台灣要知道的事',
  'meta.description':
    '給第一次來台灣的人：入境、交通、錢與連線、季節。會變的規定都附官方來源與核對日。',
  'checked.line': '本頁事實核對日：{date}',
  'emergency.h': '出事打給誰、手機要注意什麼',
  'chapters.h': '四章',
  'chapter.entry.blurb': '免簽資格、入國登記表、海關能帶什麼。',
  'chapter.getting-around.blurb': '從機場進城、捷運、高鐵與臺鐵怎麼搭。',
  'chapter.money-and-phone.blurb': '現金與刷卡、退稅、手機上網與 SIM 卡。',
  'chapter.when-to-go.blurb': '颱風、梅雨季與連假，什麼時候來比較好。',
  'chapter.pending': '這一章還在寫。',
  'crumb.home': '旅遊手冊',
  'foot.back': '回到手冊首頁',
  'foot.other': '其他章節',
  'stale.msg': '此條可能已變動，請以官方頁為準',
  'bc.home': '首頁',
};

const en: Dict = {
  'home.title': 'Taiwan Travel Handbook: what to know before your first trip',
  'home.subtitle':
    'For first-time visitors: entry, getting around, money and phones, and when to go. Rules that change carry their official source and the date we last checked.',
  'meta.title': 'Taiwan Travel Handbook: what to know before your first trip',
  'meta.description':
    'For first-time visitors: entry, getting around, money and phones, and when to go. Rules that change carry their official source and the date we last checked.',
  'checked.line': 'Facts on this page last checked: {date}',
  'emergency.h': 'Emergencies and your phone',
  'chapters.h': 'Four chapters',
  'chapter.entry.blurb':
    'Visa-free eligibility, the online arrival card, what you can bring through customs.',
  'chapter.getting-around.blurb':
    'From the airport into town, metro, high-speed rail and Taiwan Railway.',
  'chapter.money-and-phone.blurb':
    'Cash and cards, tax refunds, mobile data and SIM cards.',
  'chapter.when-to-go.blurb':
    'Typhoons, plum rain and public holidays: when to come.',
  'chapter.pending': 'This chapter is still being written.',
  'crumb.home': 'Travel handbook',
  'foot.back': 'Back to the handbook home',
  'foot.other': 'Other chapters',
  'stale.msg': 'This may have changed; check the official page',
  'bc.home': 'Home',
};

export const travelUI: Record<string, Dict> = { 'zh-TW': zh, en };

/** t(key, vars)：找不到退 en，再退 zh-TW，最後回 key。 */
export function useTravelT(lang: string) {
  const d = travelUI[lang] || en;
  return (key: string, vars?: Record<string, string | number>) => {
    let s = d[key] ?? en[key] ?? zh[key] ?? key;
    if (vars)
      for (const [k, v] of Object.entries(vars))
        s = s.split(`{${k}}`).join(String(v));
    return s;
  };
}

export const TRAVEL_CHAPTERS = [
  'entry',
  'getting-around',
  'money-and-phone',
  'when-to-go',
] as const;
export type TravelChapter = (typeof TRAVEL_CHAPTERS)[number];

/** 專題頁路徑：zh-TW 沒有語言前綴，其他語言加 /<lang>。 */
export function travelPath(lang: string, sub = ''): string {
  const base = lang === 'zh-TW' ? '' : `/${lang}`;
  return `${base}/travel/${sub ? sub.replace(/^\/|\/$/g, '') + '/' : ''}`;
}
