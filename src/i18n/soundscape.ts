/**
 * soundscape.ts — 聲景頁的介面文字（2026-12-25 改版：地圖、時辰、選輯、播放器）。
 *
 * 只寫 zh-TW 與 en，其餘十一語走譯文疊層（data/page-i18n/{lang}.json，見 overlay.ts）。
 * 頁首、投稿區、想收集清單的舊文案仍在 src/data/soundscape-data.ts（各語言寫在一起）。
 * 改了英文原句，要一起補十一語的譯文，page-i18n.mjs check 會擋。
 */
import { txTree } from './overlay.ts';

const zh = {
  statVerified: '{n} 個授權已確認',
  statPending: '{n} 個授權確認中',
  statWanted: '{n} 個徵集中',

  browse: '瀏覽方式',
  viewMap: '地圖',
  viewHours: '時辰',
  viewSets: '選輯',
  viewCats: '分類',

  category: '分類',
  county: '縣市',
  allCategories: '全部分類',
  allCounties: '全部縣市',
  reset: '清除篩選',
  showing: '聲音：{n}',
  none: '這個組合還沒有聲音。',

  mapLabel: '台灣聲音地圖',
  mapHelp: '點單一圓點直接聽；點有數字的圓點，看那一帶的聲音。',
  legendExact: '錄音地點',
  legendApprox: '大概位置',
  legendCounty: '只知道縣市',
  zoomOut: '看整個台灣',
  insetLienchiang: '連江',
  insetKinmen: '金門',
  insetDiaoyutai: '釣魚臺列嶼',
  noPlace: '沒有地點',
  markerPlay: '播放：{title}',
  markerPlayApprox: '播放：{title}（大概位置）',
  markerCluster: '這一帶的聲音：{n}',
  markerCounty: '{county}，只知道縣市的聲音：{n}',

  hoursLabel: '一天二十四小時的錄音',
  hoursHelp: '只放有記下錄音時刻的聲音。點一個小時，就聽那個時候的台灣。',
  hoursEmpty: '目前還沒有記下錄音時刻的聲音，全部列在下面的「時刻不詳」。',
  hourItem: '{h}，聲音：{n}',
  hourUnknown: '時刻不詳',
  bandNight: '深夜',
  bandDawn: '清晨',
  bandMorning: '上午',
  bandAfternoon: '下午',
  bandDusk: '傍晚',
  bandEvening: '夜晚',

  playSet: '播放整份選輯',
  play: '播放',
  pause: '暫停',
  previous: '上一個聲音',
  next: '下一個聲音',
  seek: '播放位置',
  seekValue: '{a}，全長 {b}',
  continuous: '連續播放',
  closePlayer: '關閉播放器',
  player: '播放器',
  jump: '看這個聲音的說明',
  queueAt: '第 {i} 個，共 {n} 個',
  loadError: '這個音檔載入失敗，請稍後再試。',
  embedNote: '這個聲音用來源網站的播放器播放。',

  recorded: '錄音日期',
  dateUnknown: '日期不詳',
  placeApprox: '大概位置',
  author: '作者',
  license: '授權條款',
  pending: '授權確認中',
  permission: '站方已取得同意',
  source: '來源',
  edited: '經過裁切或剪輯',
  original: '原檔，沒有剪輯',
  editUnknown: '沒有註明是否剪輯',
  copyLink: '複製連結',
  copied: '已複製連結',
  copyFailed: '複製失敗，請從網址列複製',

  readingTitle: '邊聽邊讀',
  relatedArticle: '相關文章',
  wantedTitle: '想收集的聲音',
  wantedIntro: '這些聲音還缺人錄。你身邊聽得到的話，歡迎錄下來。',
};

type Strings = typeof zh;

const en: Strings = {
  statVerified: '{n} with confirmed licenses',
  statPending: '{n} with licenses being confirmed',
  statWanted: '{n} wanted',

  browse: 'Ways to browse',
  viewMap: 'Map',
  viewHours: 'Time of day',
  viewSets: 'Collections',
  viewCats: 'Categories',

  category: 'Category',
  county: 'City or county',
  allCategories: 'All categories',
  allCounties: 'All cities and counties',
  reset: 'Clear filters',
  showing: 'Sounds: {n}',
  none: 'No sounds match this combination yet.',

  mapLabel: 'Sound map of Taiwan',
  mapHelp:
    'Select a single dot to listen. Select a numbered dot to see the sounds in that area.',
  legendExact: 'Recording location',
  legendApprox: 'Approximate location',
  legendCounty: 'City or county only',
  zoomOut: 'See all of Taiwan',
  insetLienchiang: 'Lienchiang',
  insetKinmen: 'Kinmen',
  insetDiaoyutai: 'Diaoyutai Islands',
  noPlace: 'No location given',
  markerPlay: 'Play: {title}',
  markerPlayApprox: 'Play: {title} (approximate location)',
  markerCluster: 'Sounds in this area: {n}',
  markerCounty: '{county}, sounds with only the city or county known: {n}',

  hoursLabel: 'Recordings across 24 hours',
  hoursHelp:
    'Only recordings with a noted time appear here. Select an hour to hear Taiwan at that moment.',
  hoursEmpty:
    'No recording has a noted time yet. They are all listed below under “Time unknown”.',
  hourItem: '{h}, sounds: {n}',
  hourUnknown: 'Time unknown',
  bandNight: 'Late night',
  bandDawn: 'Early morning',
  bandMorning: 'Morning',
  bandAfternoon: 'Afternoon',
  bandDusk: 'Dusk',
  bandEvening: 'Evening',

  playSet: 'Play the whole collection',
  play: 'Play',
  pause: 'Pause',
  previous: 'Previous sound',
  next: 'Next sound',
  seek: 'Playback position',
  seekValue: '{a} of {b}',
  continuous: 'Play continuously',
  closePlayer: 'Close player',
  player: 'Player',
  jump: 'Go to this sound’s details',
  queueAt: '{i} of {n}',
  loadError: 'This recording could not be loaded. Please try again later.',
  embedNote: 'This sound plays in the source website’s own player.',

  recorded: 'Recorded',
  dateUnknown: 'Date unknown',
  placeApprox: 'approximate location',
  author: 'By',
  license: 'License terms',
  pending: 'License being confirmed',
  permission: 'Used with permission',
  source: 'Source',
  edited: 'Trimmed or edited',
  original: 'Original file, unedited',
  editUnknown: 'Editing not noted',
  copyLink: 'Copy link',
  copied: 'Link copied',
  copyFailed: 'Could not copy. Please copy it from the address bar.',

  readingTitle: 'Read while you listen',
  relatedArticle: 'Related articles',
  wantedTitle: 'Sounds we are looking for',
  wantedIntro:
    'Nobody has recorded these for us yet. If you can hear one near you, please record it.',
};

export const soundscapeStrings = { zh, en };

export const soundscapeText = (lang: string): Strings =>
  lang === 'zh-TW' ? zh : txTree(en, lang, zh);
