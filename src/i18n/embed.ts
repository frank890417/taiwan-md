/**
 * embed.ts — 嵌入式模組（文章／用語／數據小卡、嵌入中心）專用字串。
 *
 * 能從既有模組拿的一律不在這裡重寫：閱讀分鐘（ui.ts article.sidebar.readingTimeTemplate）、
 * 查證狀態（latest.ts curation.*）、分類名（categoryConfig）、複製程式碼（topics.ts embed.*）。
 * 這裡只放小卡新出現的字。文章卡跟著文章語言走，所以 card.* 與 link.* 十三語齊；
 * 用語卡（詞庫只有中文）、數據卡（指標只有中英）與嵌入中心只寫 zh-TW／en。
 * 非中英的譯文是本 session 起草，待母語者校。
 *
 * 設計：reports/design-embed-modules-2026-12-02.md
 */

const zh = {
  'card.readFull': '閱讀全文 →',
  'card.notFound': '找不到這篇文章。它可能換了網址，或還沒有這個語言的版本。',
  'card.today': '今天的台灣',
  'link.embedArticle': '嵌入這篇',
  'term.eyebrow': '台灣說法',
  'term.china': '對岸常見',
  'term.hongkong': '香港',
  'term.example': '例句',
  'term.unverified': '來源待查證',
  'term.more': '看完整詞條 →',
  'term.notFound': '找不到這個詞條。',
  'term.source': 'Taiwan.md 台灣用語詞庫',
  'stat.asOf': '資料截至',
  'stat.compare': '對照',
  'stat.more': '看資料台灣 →',
  'stat.notFound': '找不到這個指標。',
} as const;

export type EmbedKey = keyof typeof zh;
type CardKey = Extract<EmbedKey, `card.${string}` | 'link.embedArticle'>;

const en: Record<EmbedKey, string> = {
  'card.readFull': 'Read the full article →',
  'card.notFound':
    'Article not found. It may have moved, or it has no version in this language yet.',
  'card.today': 'Taiwan today',
  'link.embedArticle': 'Embed this article',
  'term.eyebrow': 'Said in Taiwan',
  'term.china': 'Common in China',
  'term.hongkong': 'Hong Kong',
  'term.example': 'Example',
  'term.unverified': 'Source not yet verified',
  'term.more': 'Full entry →',
  'term.notFound': 'Term not found.',
  'term.source': 'Taiwan.md Taiwanese usage glossary',
  'stat.asOf': 'Data as of',
  'stat.compare': 'Compared with',
  'stat.more': 'More on Data Taiwan →',
  'stat.notFound': 'Indicator not found.',
};

// 文章卡十三語：只有 card.* 與 link.embedArticle。
const cardOnly: Record<string, Record<CardKey, string>> = {
  ja: {
    'card.readFull': '全文を読む →',
    'card.notFound':
      '記事が見つかりません。URLが変わったか、この言語版がまだありません。',
    'card.today': '今日の台湾',
    'link.embedArticle': 'この記事を埋め込む',
  },
  ko: {
    'card.readFull': '전문 읽기 →',
    'card.notFound':
      '글을 찾을 수 없습니다. 주소가 바뀌었거나 아직 이 언어 버전이 없습니다.',
    'card.today': '오늘의 대만',
    'link.embedArticle': '이 글 임베드하기',
  },
  es: {
    'card.readFull': 'Leer el artículo completo →',
    'card.notFound':
      'No encontramos este artículo. Puede que haya cambiado de dirección o que aún no exista en este idioma.',
    'card.today': 'Taiwán hoy',
    'link.embedArticle': 'Insertar este artículo',
  },
  fr: {
    'card.readFull': 'Lire l’article complet →',
    'card.notFound':
      'Article introuvable. Il a peut-être changé d’adresse ou n’existe pas encore dans cette langue.',
    'card.today': 'Taïwan aujourd’hui',
    'link.embedArticle': 'Intégrer cet article',
  },
  vi: {
    'card.readFull': 'Đọc toàn bài →',
    'card.notFound':
      'Không tìm thấy bài viết. Có thể địa chỉ đã đổi hoặc chưa có bản ngôn ngữ này.',
    'card.today': 'Đài Loan hôm nay',
    'link.embedArticle': 'Nhúng bài viết này',
  },
  id: {
    'card.readFull': 'Baca artikel lengkap →',
    'card.notFound':
      'Artikel tidak ditemukan. Alamatnya mungkin berubah, atau belum ada versi bahasa ini.',
    'card.today': 'Taiwan hari ini',
    'link.embedArticle': 'Sematkan artikel ini',
  },
  pt: {
    'card.readFull': 'Ler o artigo completo →',
    'card.notFound':
      'Artigo não encontrado. O endereço pode ter mudado ou ainda não há versão neste idioma.',
    'card.today': 'Taiwan hoje',
    'link.embedArticle': 'Incorporar este artigo',
  },
  hi: {
    'card.readFull': 'पूरा लेख पढ़ें →',
    'card.notFound':
      'लेख नहीं मिला। हो सकता है पता बदल गया हो, या इस भाषा में अभी संस्करण न हो।',
    'card.today': 'आज का ताइवान',
    'link.embedArticle': 'यह लेख एम्बेड करें',
  },
  ar: {
    'card.readFull': 'اقرأ المقال كاملًا ←',
    'card.notFound':
      'لم نعثر على هذا المقال. ربما تغيّر عنوانه أو لا توجد نسخة بهذه اللغة بعد.',
    'card.today': 'تايوان اليوم',
    'link.embedArticle': 'تضمين هذا المقال',
  },
  ru: {
    'card.readFull': 'Читать статью целиком →',
    'card.notFound':
      'Статья не найдена. Возможно, изменился адрес или версии на этом языке ещё нет.',
    'card.today': 'Тайвань сегодня',
    'link.embedArticle': 'Встроить статью',
  },
  de: {
    'card.readFull': 'Ganzen Artikel lesen →',
    'card.notFound':
      'Artikel nicht gefunden. Vielleicht hat sich die Adresse geändert, oder es gibt noch keine Fassung in dieser Sprache.',
    'card.today': 'Taiwan heute',
    'link.embedArticle': 'Diesen Artikel einbetten',
  },
};

export const embedUI: Record<string, Partial<Record<EmbedKey, string>>> = {
  'zh-TW': zh,
  en,
  ...cardOnly,
};

/** 取字：本語言 → en → zh-TW。 */
export function useEmbedT(lang: string) {
  return (key: EmbedKey): string => embedUI[lang]?.[key] ?? en[key] ?? zh[key];
}
