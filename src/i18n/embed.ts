/**
 * embed.ts — 嵌入式模組（文章／用語／數據小卡、嵌入中心）專用字串。
 *
 * 能從既有模組拿的一律不在這裡重寫：閱讀分鐘（ui.ts article.sidebar.readingTimeTemplate）、
 * 查證狀態（latest.ts curation.*）、分類名（categoryConfig）、複製程式碼（topics.ts embed.*）。
 * 這裡只放小卡新出現的字。文章卡與嵌入面板跟著文章語言走，所以 card.*、pop.*、self.embed、
 * link.embedArticle 十三語齊；
 * 用語卡（詞庫只有中文）、數據卡（指標只有中英）與嵌入中心只寫 zh-TW／en。
 * 非中英的譯文是本 session 起草，待母語者校。
 *
 * 設計：reports/design-embed-modules-2026-12-02.md
 */
import { tx } from './overlay.ts';

const zh = {
  'card.readFull': '閱讀全文 →',
  'card.notFound': '找不到這篇文章。它可能換了網址，或還沒有這個語言的版本。',
  'card.today': '今天的台灣',
  'link.embedArticle': '嵌入這篇',
  'center.name': '嵌入中心',
  'pop.title': '嵌入到你的網站',
  'pop.preview': '預覽',
  'pop.more': '更多樣式與選項 →',
  'pop.close': '關閉',
  'pop.size': '尺寸',
  'pop.vertical': '直式：上圖下文（文章卡）',
  'pop.theme': '深淺色',
  'theme.auto': '自動',
  'theme.light': '淺色',
  'theme.dark': '深色',
  'self.embed': '嵌入到你的網站',
  'link.embedStat': '嵌入這個數字',
  'link.embedTerm': '嵌入這個詞條',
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
type CardKey = Extract<
  EmbedKey,
  | `card.${string}`
  | `pop.${string}`
  | `theme.${string}`
  | 'self.embed'
  | 'center.name'
  | 'link.embedArticle'
>;

const en: Record<EmbedKey, string> = {
  'card.readFull': 'Read the full article →',
  'card.notFound':
    'Article not found. It may have moved, or it has no version in this language yet.',
  'card.today': 'Taiwan today',
  'link.embedArticle': 'Embed this article',
  'center.name': 'Embed',
  'pop.title': 'Embed on your site',
  'pop.preview': 'Preview',
  'pop.more': 'More styles and options →',
  'pop.close': 'Close',
  'pop.size': 'Size',
  'pop.vertical': 'Portrait: image on top (articles)',
  'pop.theme': 'Theme',
  'theme.auto': 'Auto',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'self.embed': 'Embed on your site',
  'link.embedStat': 'Embed this figure',
  'link.embedTerm': 'Embed this term',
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
  th: {
    'card.readFull': 'อ่านบทความฉบับเต็ม →',
    'card.notFound': 'ไม่พบบทความ อาจย้ายไปแล้วหรือยังไม่มีฉบับภาษานี้',
    'card.today': 'ไต้หวันวันนี้',
    'link.embedArticle': 'ฝังบทความนี้',
    'center.name': 'ฝังเนื้อหา',
    'pop.title': 'ฝังในเว็บไซต์ของคุณ',
    'pop.preview': 'ตัวอย่าง',
    'pop.more': 'รูปแบบและตัวเลือกเพิ่มเติม →',
    'pop.close': 'ปิด',
    'pop.size': 'ขนาด',
    'pop.vertical': 'แนวตั้ง ภาพอยู่ด้านบน (บทความ)',
    'pop.theme': 'ธีม',
    'theme.auto': 'อัตโนมัติ',
    'theme.light': 'สว่าง',
    'theme.dark': 'มืด',
    'self.embed': 'ฝังในเว็บไซต์ของคุณ',
  },
  ja: {
    'card.readFull': '全文を読む →',
    'card.notFound':
      '記事が見つかりません。URLが変わったか、この言語版がまだありません。',
    'card.today': '今日の台湾',
    'link.embedArticle': 'この記事を埋め込む',
    'center.name': '埋め込み',
    'pop.title': 'サイトに埋め込む',
    'pop.preview': 'プレビュー',
    'pop.more': 'その他のスタイルと設定 →',
    'pop.close': '閉じる',
    'pop.size': 'サイズ',
    'pop.vertical': '縦型：画像が上（記事）',
    'pop.theme': 'テーマ',
    'theme.auto': '自動',
    'theme.light': 'ライト',
    'theme.dark': 'ダーク',
    'self.embed': 'サイトに埋め込む',
  },
  ko: {
    'card.readFull': '전문 읽기 →',
    'card.notFound':
      '글을 찾을 수 없습니다. 주소가 바뀌었거나 아직 이 언어 버전이 없습니다.',
    'card.today': '오늘의 대만',
    'link.embedArticle': '이 글 임베드하기',
    'center.name': '임베드',
    'pop.title': '내 사이트에 임베드',
    'pop.preview': '미리보기',
    'pop.more': '더 많은 스타일과 옵션 →',
    'pop.close': '닫기',
    'pop.size': '크기',
    'pop.vertical': '세로형: 이미지 위 (글)',
    'pop.theme': '테마',
    'theme.auto': '자동',
    'theme.light': '라이트',
    'theme.dark': '다크',
    'self.embed': '내 사이트에 임베드',
  },
  es: {
    'card.readFull': 'Leer el artículo completo →',
    'card.notFound':
      'No encontramos este artículo. Puede que haya cambiado de dirección o que aún no exista en este idioma.',
    'card.today': 'Taiwán hoy',
    'link.embedArticle': 'Insertar este artículo',
    'center.name': 'Insertar',
    'pop.title': 'Insertar en tu sitio',
    'pop.preview': 'Vista previa',
    'pop.more': 'Más estilos y opciones →',
    'pop.close': 'Cerrar',
    'pop.size': 'Tamaño',
    'pop.vertical': 'Vertical: imagen arriba (artículos)',
    'pop.theme': 'Tema',
    'theme.auto': 'Auto',
    'theme.light': 'Claro',
    'theme.dark': 'Oscuro',
    'self.embed': 'Insertar en tu sitio',
  },
  fr: {
    'card.readFull': 'Lire l’article complet →',
    'card.notFound':
      'Article introuvable. Il a peut-être changé d’adresse ou n’existe pas encore dans cette langue.',
    'card.today': 'Taïwan aujourd’hui',
    'link.embedArticle': 'Intégrer cet article',
    'center.name': 'Intégrer',
    'pop.title': 'Intégrer sur votre site',
    'pop.preview': 'Aperçu',
    'pop.more': 'Plus de styles et d’options →',
    'pop.close': 'Fermer',
    'pop.size': 'Taille',
    'pop.vertical': 'Portrait : image en haut (articles)',
    'pop.theme': 'Thème',
    'theme.auto': 'Auto',
    'theme.light': 'Clair',
    'theme.dark': 'Sombre',
    'self.embed': 'Intégrer sur votre site',
  },
  vi: {
    'card.readFull': 'Đọc toàn bài →',
    'card.notFound':
      'Không tìm thấy bài viết. Có thể địa chỉ đã đổi hoặc chưa có bản ngôn ngữ này.',
    'card.today': 'Đài Loan hôm nay',
    'link.embedArticle': 'Nhúng bài viết này',
    'center.name': 'Nhúng',
    'pop.title': 'Nhúng vào trang của bạn',
    'pop.preview': 'Xem trước',
    'pop.more': 'Thêm kiểu và tùy chọn →',
    'pop.close': 'Đóng',
    'pop.size': 'Kích thước',
    'pop.vertical': 'Dọc: ảnh ở trên (bài viết)',
    'pop.theme': 'Giao diện',
    'theme.auto': 'Tự động',
    'theme.light': 'Sáng',
    'theme.dark': 'Tối',
    'self.embed': 'Nhúng vào trang của bạn',
  },
  id: {
    'card.readFull': 'Baca artikel lengkap →',
    'card.notFound':
      'Artikel tidak ditemukan. Alamatnya mungkin berubah, atau belum ada versi bahasa ini.',
    'card.today': 'Taiwan hari ini',
    'link.embedArticle': 'Sematkan artikel ini',
    'center.name': 'Sematkan',
    'pop.title': 'Sematkan di situs Anda',
    'pop.preview': 'Pratinjau',
    'pop.more': 'Gaya dan opsi lainnya →',
    'pop.close': 'Tutup',
    'pop.size': 'Ukuran',
    'pop.vertical': 'Potret: gambar di atas (artikel)',
    'pop.theme': 'Tema',
    'theme.auto': 'Otomatis',
    'theme.light': 'Terang',
    'theme.dark': 'Gelap',
    'self.embed': 'Sematkan di situs Anda',
  },
  pt: {
    'card.readFull': 'Ler o artigo completo →',
    'card.notFound':
      'Artigo não encontrado. O endereço pode ter mudado ou ainda não há versão neste idioma.',
    'card.today': 'Taiwan hoje',
    'link.embedArticle': 'Incorporar este artigo',
    'center.name': 'Incorporar',
    'pop.title': 'Incorporar no seu site',
    'pop.preview': 'Pré-visualização',
    'pop.more': 'Mais estilos e opções →',
    'pop.close': 'Fechar',
    'pop.size': 'Tamanho',
    'pop.vertical': 'Retrato: imagem em cima (artigos)',
    'pop.theme': 'Tema',
    'theme.auto': 'Auto',
    'theme.light': 'Claro',
    'theme.dark': 'Escuro',
    'self.embed': 'Incorporar no seu site',
  },
  hi: {
    'card.readFull': 'पूरा लेख पढ़ें →',
    'card.notFound':
      'लेख नहीं मिला। हो सकता है पता बदल गया हो, या इस भाषा में अभी संस्करण न हो।',
    'card.today': 'आज का ताइवान',
    'link.embedArticle': 'यह लेख एम्बेड करें',
    'center.name': 'एम्बेड',
    'pop.title': 'अपनी साइट पर एम्बेड करें',
    'pop.preview': 'पूर्वावलोकन',
    'pop.more': 'और शैलियाँ व विकल्प →',
    'pop.close': 'बंद करें',
    'pop.size': 'आकार',
    'pop.vertical': 'पोर्ट्रेट: ऊपर चित्र (लेख)',
    'pop.theme': 'थीम',
    'theme.auto': 'स्वतः',
    'theme.light': 'हल्का',
    'theme.dark': 'गहरा',
    'self.embed': 'अपनी साइट पर एम्बेड करें',
  },
  ar: {
    'card.readFull': 'اقرأ المقال كاملًا ←',
    'card.notFound':
      'لم نعثر على هذا المقال. ربما تغيّر عنوانه أو لا توجد نسخة بهذه اللغة بعد.',
    'card.today': 'تايوان اليوم',
    'link.embedArticle': 'تضمين هذا المقال',
    'center.name': 'التضمين',
    'pop.title': 'تضمين في موقعك',
    'pop.preview': 'معاينة',
    'pop.more': 'المزيد من الأنماط والخيارات ←',
    'pop.close': 'إغلاق',
    'pop.size': 'الحجم',
    'pop.vertical': 'عمودي: الصورة في الأعلى (المقالات)',
    'pop.theme': 'المظهر',
    'theme.auto': 'تلقائي',
    'theme.light': 'فاتح',
    'theme.dark': 'داكن',
    'self.embed': 'تضمين في موقعك',
  },
  ru: {
    'card.readFull': 'Читать статью целиком →',
    'card.notFound':
      'Статья не найдена. Возможно, изменился адрес или версии на этом языке ещё нет.',
    'card.today': 'Тайвань сегодня',
    'link.embedArticle': 'Встроить статью',
    'center.name': 'Встраивание',
    'pop.title': 'Встроить на свой сайт',
    'pop.preview': 'Предпросмотр',
    'pop.more': 'Другие стили и настройки →',
    'pop.close': 'Закрыть',
    'pop.size': 'Размер',
    'pop.vertical': 'Вертикально: картинка сверху (статьи)',
    'pop.theme': 'Тема',
    'theme.auto': 'Авто',
    'theme.light': 'Светлая',
    'theme.dark': 'Тёмная',
    'self.embed': 'Встроить на свой сайт',
  },
  de: {
    'card.readFull': 'Ganzen Artikel lesen →',
    'card.notFound':
      'Artikel nicht gefunden. Vielleicht hat sich die Adresse geändert, oder es gibt noch keine Fassung in dieser Sprache.',
    'card.today': 'Taiwan heute',
    'link.embedArticle': 'Diesen Artikel einbetten',
    'center.name': 'Einbetten',
    'pop.title': 'Auf deiner Website einbetten',
    'pop.preview': 'Vorschau',
    'pop.more': 'Weitere Stile und Optionen →',
    'pop.close': 'Schließen',
    'pop.size': 'Größe',
    'pop.vertical': 'Hochformat: Bild oben (Artikel)',
    'pop.theme': 'Design',
    'theme.auto': 'Auto',
    'theme.light': 'Hell',
    'theme.dark': 'Dunkel',
    'self.embed': 'Auf deiner Website einbetten',
  },
};

export const embedUI: Record<string, Partial<Record<EmbedKey, string>>> = {
  'zh-TW': zh,
  en,
  ...cardOnly,
};

/** 取字：本語言 → en → zh-TW。 */
export function useEmbedT(lang: string) {
  return (key: EmbedKey): string =>
    embedUI[lang]?.[key] ?? (en[key] ? tx(en[key], lang, zh[key]) : zh[key]);
}
