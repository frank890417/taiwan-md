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
  'stamp.line': '事實核對日 {date} · 比對 {n} 個官方頁',
  'stamp.how': '怎麼查的',
  'how.h': '怎麼查的',
  'how.body':
    '每一條規定都對照官方原頁逐條比對，並附上來源。各節結尾的「來源」可以展開，看每條用了哪一頁、哪天核對。超過複查期限的那一列會自己標上「可能已變動」，這時以官方頁為準。',
  'hero.kicker': '台灣旅遊手冊',
  'hero.index.title': '台灣旅遊手冊',
  'hero.index.sub': '入境、交通、錢與連線、季節，先看答案。',
  'hero.entry.sub': '你的護照能不能進、要先填什麼、行李能帶什麼。',
  'hero.getting-around.sub': '從機場進城，到市區交通。',
  'hero.money-and-phone.sub': '付錢、退稅、手機上網。',
  'hero.when-to-go.sub': '颱風、梅雨、連假，先看日曆。',
  'photo.credit': '照片：{credit} · {license} · Wikimedia Commons',
  'chapters.h': '四章',
  'chapter.entry.blurb': '免簽資格、入國登記表、海關能帶什麼。',
  'chapter.getting-around.blurb': '從機場進城、捷運、高鐵與臺鐵怎麼搭。',
  'chapter.money-and-phone.blurb': '現金與刷卡、退稅、手機上網與 SIM 卡。',
  'chapter.when-to-go.blurb': '颱風季、梅雨季與 2027 年節日。',
  'chapter.pending': '這一章還在寫。',
  'crumb.home': '旅遊手冊',
  'foot.back': '回到手冊首頁',
  'foot.other': '其他章節',
  'stale.msg': '可能已變動，請以官方頁為準',
  'bc.home': '首頁',
};

const en: Dict = {
  'home.title': 'Taiwan Travel Handbook: what to know before your first trip',
  'home.subtitle':
    'For first-time visitors: entry, getting around, money and phones, and when to go. Rules that change carry their official source and the date we last checked.',
  'meta.title': 'Taiwan Travel Handbook: what to know before your first trip',
  'meta.description':
    'For first-time visitors: entry, getting around, money and phones, and when to go. Rules that change carry their official source and the date we last checked.',
  'stamp.line': 'Checked {date} against {n} official pages',
  'stamp.how': 'How we check',
  'how.h': 'How we check',
  'how.body':
    'Every rule is compared line by line against the official page and carries its source. The "Sources" panel at the end of each section opens to show which page each rule came from and the day it was verified. A row past its recheck date marks itself "May have changed"; when that happens, the official page prevails.',
  'hero.kicker': 'Taiwan Travel Handbook',
  'hero.index.title': 'Taiwan Travel Handbook',
  'hero.index.sub':
    'Entry, getting around, money and phones, seasons: answers first.',
  'hero.entry.sub':
    'Can your passport get in, what to file first, what your bag can carry.',
  'hero.getting-around.sub': 'From the airport into town, and around the city.',
  'hero.money-and-phone.sub': 'Paying, tax refunds, getting your phone online.',
  'hero.when-to-go.sub':
    'Typhoons, plum rain, public holidays: check the calendar first.',
  'photo.credit': 'Photo: {credit} · {license} · Wikimedia Commons',
  'chapters.h': 'Four chapters',
  'chapter.entry.blurb':
    'Visa-free eligibility, the online arrival card, what you can bring through customs.',
  'chapter.getting-around.blurb':
    'From the airport into town, metro, high-speed rail and Taiwan Railway.',
  'chapter.money-and-phone.blurb':
    'Cash and cards, tax refunds, mobile data and SIM cards.',
  'chapter.when-to-go.blurb':
    'Typhoon season, plum rain and 2027 public holidays.',
  'chapter.pending': 'This chapter is still being written.',
  'crumb.home': 'Travel handbook',
  'foot.back': 'Back to the handbook home',
  'foot.other': 'Other chapters',
  'stale.msg': 'May have changed; the official page prevails',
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
