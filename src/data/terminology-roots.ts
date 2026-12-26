/**
 * terminology-roots.ts — 台灣這邊的說法從哪個語言來（用語庫總覽頁「從哪裡來」）。
 *
 * 為什麼另外列一張表：詞條的 fork_type 分不出來歷（A「日語遺產」裡有 Google、Nike），
 * yaml 也沒有「來源語言」欄位，來歷只寫在 etymology 的文字裡。這裡是 2026-12-26 逐條讀完
 * 提到外語的 120 個詞條後認定的，規則：
 *   - etymology 明寫台灣這個說法「來自／借自／音譯自／意譯自」該語言；只寫「受影響」的不收
 *   - 詞條有附來源
 *   - 第二格是詞條原文裡出現的原詞，原文沒寫就留空
 * tests/terminology-index.test.mjs 逐條對回 yaml，詞條改了、對不上就會紅。
 * key 是 yaml 檔名。一個詞可以有兩層（機車、瓦斯、芭樂、蓮霧）。
 */
export const ROOT_LANGS = [
  'map', // 原住民族語／南島語系
  'nan', // 台語
  'hak', // 客語：目前 0 則，照實列
  'nl',
  'ms',
  'ja',
  'en',
  'yue',
  'es',
] as const;
export type RootLang = (typeof ROOT_LANGS)[number];

export const TERM_ROOTS: Readonly<
  Record<RootLang, readonly (readonly [file: string, word: string])[]>
> = {
  map: [['芭樂', '']],
  nan: [
    ['辦桌', ''],
    ['蚵仔煎', ''],
    ['陣頭', ''],
    ['歌仔戲', ''],
    ['吐槽', 'thuh-tshàu'],
    ['奧步', '歹步'],
    ['機車', 'ki-tshia'],
    ['芭樂', 'pa-lá'],
    ['蓮霧', ''],
    ['布袋戲', ''],
    ['八家將', ''],
    ['土地公', ''],
    ['媽祖', ''],
    ['翻車', '出鎚'], // 台灣說法是「出包」
  ],
  hak: [],
  nl: [['瓦斯', 'gas']],
  ms: [['蓮霧', 'jambu']],
  ja: [
    ['便當', '弁当'],
    ['歐巴桑', 'おばさん'],
    ['阿莎力', 'あっさり'],
    ['瓦斯', 'ガス'],
    ['味噌', 'みそ'],
    ['壽司', '寿司'],
    ['刺身', 'さしみ'],
    ['居酒屋', 'いざかや'],
    ['品質', 'ひんしつ'],
    ['企劃', '企画'],
    ['機車', '機動車'],
    ['程式', 'プログラム'],
    ['物件', 'オブジェクト'],
    ['模組', 'モジュール'],
    ['伺服器', 'サーボ'],
    ['解析度', '解像度'],
    ['彈幕', '弾幕'],
    ['打call', ''], // 台灣說法是「應援」
    ['打工人', ''], // 台灣說法是「社畜」
  ],
  en: [
    ['斑馬線', 'zebra crossing'],
    ['紐西蘭', 'New Zealand'],
    ['軟體', 'software'],
    ['便利商店', 'convenience store'],
    ['薩克斯風', 'saxophone'],
    ['阿斯匹靈', 'aspirin'],
    ['戴奧辛', 'dioxin'],
    ['安非他命', 'amphetamine'],
    ['性價比', 'Cost-Performance'], // 台灣說法是「CP值」
    ['硬碟', 'hard disk'],
    ['位元組', 'byte'],
    ['頻寬', 'bandwidth'],
    ['推論', 'inference'],
    ['痛點', 'Pain Point'],
    ['應激', 'stress'],
    ['硬核', 'hardcore'],
    ['技術棧', 'tech stack'],
    ['智能體', 'AI agent'],
    ['數位游民', 'Digital Nomad'],
    ['老年友好型', 'age-friendly'],
  ],
  yue: [['騎樓', '']],
  es: [['聖嬰', 'El Niño']],
};
