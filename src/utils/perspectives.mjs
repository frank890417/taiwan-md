/**
 * perspectives.mjs — 多元觀點區塊（src/components/Perspectives.astro）的資料整理層
 *
 * 2026-12-30 起每一條觀點可以自帶出處（sourceName／url／date）、身分（role）與
 * 性質標籤（kind），整組可以有 perspectivesMeta（標題、說明、整組出處）。
 * 元件只負責畫，判斷都在這裡，這樣才測得到（tests/perspectives.test.mjs）。
 *
 * 相容規則：一組觀點沒有任何新欄位、也沒有 perspectivesMeta 時算「舊格式」，
 * 元件照 2026-04 的原樣畫（含那行寫死的「觀點來源：Threads 留言，2026-04-13」），
 * 既有四篇（張懸與安溥、Cicada、李洋、草東沒有派對）跟譯文畫面不變。
 *
 * 用法與 frontmatter 範例：docs/editorial/graph.md §多元觀點區塊。
 */

/** 觀點性質。前三種是「可以回頭查的紀錄」，後三種是「某人的看法或經歷」。 */
export const PERSPECTIVE_KINDS = [
  'factcheck',
  'official',
  'research',
  'stance',
  'firsthand',
  'reader',
];

/** 屬於「紀錄」的 kind：畫成實心標籤，跟「看法」的外框標籤分開。 */
export const RECORD_KINDS = new Set(['factcheck', 'official', 'research']);

const KIND_LABELS = {
  'zh-TW': {
    factcheck: '事實查核',
    official: '官方說法',
    research: '研究資料',
    stance: '立場主張',
    firsthand: '當事人說法',
    reader: '讀者留言',
  },
  en: {
    factcheck: 'Fact-check',
    official: 'Official statement',
    research: 'Research',
    stance: 'Position',
    firsthand: 'First-hand account',
    reader: 'Reader comment',
  },
  ja: {
    factcheck: 'ファクトチェック',
    official: '公式見解',
    research: '研究資料',
    stance: '立場・主張',
    firsthand: '当事者の証言',
    reader: '読者コメント',
  },
  ko: {
    factcheck: '팩트체크',
    official: '공식 입장',
    research: '연구 자료',
    stance: '입장·주장',
    firsthand: '당사자 증언',
    reader: '독자 의견',
  },
};

const TEXT = {
  'zh-TW': {
    legacyTitle: '這篇文章在不同人心中的形狀',
    multiTitle: '這件事，各方怎麼說',
    legacyFooter:
      '以上觀點來自社群讀者，呈現同一件事的不同面向。Taiwan.md 策展多元觀點，不裁判對錯。',
    multiFooter:
      '每一條觀點都標出說話的人和出處。標「事實查核」「官方說法」「研究資料」的是可以回頭查的紀錄，標「立場主張」「當事人說法」的是一方的看法或經歷。Taiwan.md 把各方並陳，並陳不代表各方證據一樣充分。',
    legacySource: '觀點來源：Threads 留言，2026-04-13',
    groupSourcePrefix: '觀點來源：',
    sourcePrefix: '出處：',
    sep: '，',
    roleSep: '，',
  },
  en: {
    legacyTitle: 'How this story landed differently',
    multiTitle: 'What each side says',
    legacyFooter:
      'Perspectives from community readers. Taiwan.md curates diverse viewpoints without judging right or wrong.',
    multiFooter:
      'Each perspective names who said it and where. Items marked Fact-check, Official statement or Research point to a record you can check; items marked Position or First-hand account are one side’s view or experience. Taiwan.md places them side by side, which does not mean the evidence on each side is equally strong.',
    legacySource: 'Source: Threads comments, 2026-04-13',
    groupSourcePrefix: 'Source: ',
    sourcePrefix: 'Source: ',
    sep: ', ',
    roleSep: ', ',
  },
  ja: {
    legacyTitle: 'この記事が読者の心に映った形',
    multiTitle: 'この件について、各方面の見方',
    sourcePrefix: '出典：',
    groupSourcePrefix: '出典：',
    sep: '、',
    roleSep: '、',
  },
  ko: {
    legacyTitle: '이 글이 독자 마음에 비친 모습',
    multiTitle: '이 사안에 대한 각 측의 시각',
    sourcePrefix: '출처: ',
    groupSourcePrefix: '출처: ',
    sep: ', ',
    roleSep: ', ',
  },
};

/** 取某語言的文字；缺的鍵退回英文（跟元件改版前的退回規則一致）。 */
export function perspectiveText(lang, key) {
  return TEXT[lang]?.[key] ?? TEXT.en[key];
}

export function kindLabel(kind, lang) {
  if (!PERSPECTIVE_KINDS.includes(kind)) return undefined;
  return KIND_LABELS[lang]?.[kind] ?? KIND_LABELS.en[kind];
}

const str = (v) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);

/** 只放行 http(s) 絕對網址；其他（javascript:、相對路徑、空字串）一律不做成連結。 */
export function safeHref(url) {
  const s = str(url);
  if (!s) return undefined;
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:'
      ? u.href
      : undefined;
  } catch {
    return undefined;
  }
}

/** YAML 不加引號的日期會被解析成 Date；統一回 YYYY-MM-DD 字串。 */
export function formatPerspectiveDate(v) {
  if (v instanceof Date && !Number.isNaN(v.getTime()))
    return v.toISOString().slice(0, 10);
  if (typeof v === 'number') return String(v);
  return str(v);
}

function hostLabel(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

/**
 * 一行出處：{ text, href?, date? }。有網址才給 href（元件畫成連結），沒網址只有文字。
 * sourceName、url、date 都沒有就回 undefined（元件不畫這一行）。
 */
export function sourceParts({ sourceName, url, date } = {}) {
  const href = safeHref(url);
  const d = formatPerspectiveDate(date);
  const text = str(sourceName) ?? (href ? hostLabel(href) : undefined);
  if (!text && !d) return undefined;
  return { text, href: text ? href : undefined, date: d };
}

/** @typedef {{ text: string, href?: string }} SourceSegment */

/**
 * 把一行出處攤成片段陣列，元件用一個 map 畫完：[{ text }, { text, href }, { text }]。
 * 分成片段而不在模板裡拼，是因為 Astro 會把模板裡的換行輸出成空白，
 * 中文的「出處：」「，」旁邊就多出一格。
 */
/**
 * @param {{ text?: string, href?: string, date?: string } | undefined} parts
 * @param {string} prefix
 * @param {string} sep
 * @returns {SourceSegment[] | undefined}
 */
export function sourceSegments(parts, prefix, sep) {
  if (!parts) return undefined;
  /** @type {SourceSegment[]} */
  const segs = [{ text: prefix }];
  if (parts.text) segs.push({ text: parts.text, href: parts.href });
  if (parts.date) segs.push({ text: (parts.text ? sep : '') + parts.date });
  return segs;
}

// 舊欄位 `source` 不在這裡：草東沒有派對那篇用它記內部編輯紀錄（哪則留言、觸發
// 了哪次修正），從來不顯示。顯示用的出處名稱是 sourceName。
const NEW_ITEM_KEYS = ['kind', 'role', 'sourceName', 'url', 'date'];

/** 舊格式＝沒有 perspectivesMeta，而且每一條都只有 author／text／dimension。 */
export function isLegacyPerspectives(perspectives, meta) {
  if (meta && typeof meta === 'object' && Object.keys(meta).length > 0)
    return false;
  return (perspectives ?? []).every(
    (p) => !NEW_ITEM_KEYS.some((k) => p?.[k] != null && p[k] !== ''),
  );
}

/**
 * 整理成元件要畫的形狀。
 * mode：'legacy'（舊格式，畫面照 2026-04 原樣）｜'community'（只有讀者留言）｜'multi'（各方並陳）
 */
export function normalizePerspectives(perspectives, meta, lang = 'zh-TW') {
  const list = Array.isArray(perspectives)
    ? perspectives.filter((p) => p && str(p.text))
    : [];
  const m = meta && typeof meta === 'object' ? meta : {};
  const legacy = isLegacyPerspectives(list, meta);

  const sourcePrefix = perspectiveText(lang, 'sourcePrefix');
  const sep = perspectiveText(lang, 'sep');
  const roleSep = perspectiveText(lang, 'roleSep');

  const items = list.map((p) => {
    const kind = PERSPECTIVE_KINDS.includes(p.kind) ? p.kind : undefined;
    const author =
      str(p.author) ?? (typeof p.author === 'number' ? String(p.author) : '');
    const role = legacy ? undefined : str(p.role);
    const source = legacy ? undefined : sourceParts(p);
    return {
      author,
      // 「— 名字，身分」的名字段；舊格式沒有 role，等於 author，畫面不變
      authorLine: role ? author + roleSep + role : author,
      text: p.text,
      dimension: str(p.dimension),
      role,
      kind: legacy ? undefined : kind,
      kindLabel: kind && !legacy ? kindLabel(kind, lang) : undefined,
      isRecord: kind ? RECORD_KINDS.has(kind) : false,
      source,
      sourceLine: sourceSegments(source, sourcePrefix, sep),
    };
  });

  const onlyReaders = items.every((i) => !i.kind || i.kind === 'reader');
  const mode = legacy ? 'legacy' : onlyReaders ? 'community' : 'multi';

  const title =
    str(m.title) ??
    perspectiveText(lang, mode === 'multi' ? 'multiTitle' : 'legacyTitle');
  // 頁尾說明：日文、韓文改版前就退回英文，這裡維持同一條退回規則
  const footerLang = lang === 'zh-TW' ? 'zh-TW' : 'en';
  const footer =
    mode === 'multi'
      ? TEXT[footerLang].multiFooter
      : TEXT[footerLang].legacyFooter;

  /** @type {{ text?: string, href?: string, date?: string, prefix?: string, plain?: boolean, line?: SourceSegment[] } | undefined} */
  let groupSource;
  if (mode === 'legacy') {
    groupSource = { text: TEXT[footerLang].legacySource, plain: true };
  } else {
    const g = sourceParts(m);
    if (g)
      groupSource = {
        ...g,
        prefix: perspectiveText(lang, 'groupSourcePrefix'),
        line: sourceSegments(
          g,
          perspectiveText(lang, 'groupSourcePrefix'),
          sep,
        ),
      };
  }

  return {
    mode,
    title,
    intro: str(m.intro),
    footer,
    groupSource,
    items,
  };
}
