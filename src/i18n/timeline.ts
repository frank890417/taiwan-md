/**
 * timelineUI — i18n strings for the 時間台灣 (/timeline) page: the history
 * timeline that unfolds Taiwan era by era (史前 → 當代) and links each era to
 * the site's articles. UI chrome only — era content (titles/intros/events)
 * lives in src/data/timeline-eras.json as localized inline structs.
 *
 * Born 2026-07-16 (哲宇 /goal: 地理台灣有 /map，時間台灣走這頁).
 * Design: reports/timeline-page-design-2026-07-16.md.
 */
export const timelineUI = {
  th: {
    'timeline.figures': 'บุคคลแห่งยุค',
    'timeline.prologueSource':
      'การแบ่งยุคนี้อิงแนวคิดประวัติศาสตร์เกาะไต้หวันที่นักประวัติศาสตร์เฉาหย่งเหอเสนอในปี 1990',
    'timeline.prologueSourceCta': 'อ่านบทความ',
    'timeline.outroMap': 'ไต้หวันในมิติพื้นที่บนแผนที่',
    'timeline.statEras': 'ยุค',
    'timeline.statEvents': 'เหตุการณ์สำคัญ',
    'timeline.statArticles': 'บทความที่เกี่ยวข้อง',
    'timeline.outroLinked': 'บทความที่เชื่อมไว้บนเส้นเวลา',
    'nav.timeline': 'เส้นเวลา',
    'nav.timeline.subtitle': 'ไต้หวันในแต่ละยุค',
    'timeline.meta.title':
      'เส้นเวลาประวัติศาสตร์ไต้หวัน ตั้งแต่ยุคก่อนประวัติศาสตร์ ยุคดัตช์ ราชวงศ์ชิง ยุคญี่ปุ่น จนถึงปัจจุบัน',
    'timeline.meta.description':
      'ไล่ดูประวัติศาสตร์ไต้หวันตั้งแต่ต้นกำเนิดชาวออสโตรนีเซียน ยุคดัตช์และสเปน ราชวงศ์เจิ้ง ราชวงศ์ชิง ยุคญี่ปุ่น กฎอัยการศึก การเปลี่ยนผ่านสู่ประชาธิปไตย จนถึงวันนี้ พร้อมบทความเชิงลึก',
    'timeline.eyebrow': 'จากยุคก่อนประวัติศาสตร์ถึงปัจจุบัน',
    'timeline.title': 'เส้นเวลาไต้หวัน',
    'timeline.subtitle':
      'แผนที่แสดงไต้หวันในมิติพื้นที่ หน้านี้แสดงมิติเวลา เลื่อนดูแต่ละยุคตั้งแต่ก่อนประวัติศาสตร์ถึงปัจจุบัน พร้อมบทความและงานวิจัยที่เกี่ยวข้อง',
    'timeline.heroNote':
      'เกาะคือเวที ผู้คนคือตัวเอก ส่วนระบอบการปกครองผลัดกันเข้ามาและจากไป',
    'timeline.jumpLabel': 'ข้ามไปยังยุค',
    'timeline.events': 'เหตุการณ์สำคัญ',
    'timeline.anchorsLabel': 'เริ่มที่นี่',
    'timeline.articlesLabel': 'บทความจากยุคนี้',
    'timeline.desertTitle': 'บทนี้ยังมีเนื้อหาน้อย',
    'timeline.desertCta': 'ช่วยเขียนเพิ่มเติม',
    'timeline.outroTitle': 'คุณก็เขียนประวัติศาสตร์ได้',
    'timeline.outroBody':
      'เส้นเวลานี้ร้อยเรียงจากบทความบนเว็บไซต์ บางยุคยังแทบว่างเปล่า Taiwan.md เป็นคลังความรู้โอเพนซอร์ส ทุกช่องว่างคือคำเชิญให้ร่วมเขียน',
    'timeline.outroContribute': 'ร่วมเขียนบทความ',
    'timeline.outroHistory': 'ดูหมวดประวัติศาสตร์',
    'timeline.overviewLabel': 'แปดยุค',
    'timeline.overviewTitle':
      'นับจากปี 1624 ยุคราชวงศ์ชิงกินเวลามากกว่าครึ่งของสี่ศตวรรษ',
    'timeline.overviewNote': 'ความยาวแถบแสดงจำนวนปี ยกเว้นยุคก่อนประวัติศาสตร์',
    'timeline.durationYears': '{n} ปี',
    'timeline.tocLabel': 'ยุค',
    'timeline.homeCta': 'เริ่มจากบทที่หนึ่ง',
  },
  en: {
    'timeline.figures': 'Faces of this era',
    'timeline.prologueSource':
      'The periodization here follows the Taiwan Island History perspective proposed by historian Tsao Yung-ho in 1990.',
    'timeline.prologueSourceCta': 'Read the article',
    'timeline.outroMap': 'Taiwan in space: the map',
    'timeline.statEras': 'eras',
    'timeline.statEvents': 'key moments',
    'timeline.statArticles': 'linked articles',
    'timeline.outroLinked': 'articles are already stitched into this axis',
    'nav.timeline': 'Timeline',
    'nav.timeline.subtitle': 'Taiwan, era by era',
    'timeline.meta.title':
      'Taiwan History Timeline: Prehistory, Dutch, Qing, Japanese Rule to Today',
    'timeline.meta.description':
      "Scroll through every era of Taiwan's history — Austronesian origins, Dutch and Spanish rule, the Zheng kingdom, Qing, the Japanese era, martial law, democratization and today — each linked to in-depth articles.",
    'timeline.eyebrow': 'FROM PREHISTORY TO TODAY',
    'timeline.title': 'Timeline of Taiwan',
    'timeline.subtitle':
      'The map unfolds this island in space; this page unfolds it in time. Scroll from prehistory to the present — every era connects to the articles and research on this site.',
    'timeline.heroNote':
      'With the island as the stage and its people as the protagonists — regimes are just the cast that comes and goes.',
    'timeline.jumpLabel': 'Jump to an era',
    'timeline.events': 'Key moments',
    'timeline.anchorsLabel': 'Start here',
    'timeline.articlesLabel': 'Articles from this era',
    'timeline.desertTitle': 'This chapter is still thin',
    'timeline.desertCta': 'Help write it',
    'timeline.outroTitle': 'You, too, are a writer of history',
    'timeline.outroBody':
      "This axis is stitched from the site's articles, and it is nowhere near finished — some eras are still nearly blank. Taiwan.md is an open-source knowledge base: every blank space is an invitation.",
    'timeline.outroContribute': 'Contribute an article',
    'timeline.outroHistory': 'Browse the History section',
    'timeline.overviewLabel': 'Eight eras',
    'timeline.overviewTitle':
      'Since 1624, Qing rule accounts for more than half of four centuries',
    'timeline.overviewNote':
      'Bar length follows the number of years. Prehistory is not to scale.',
    'timeline.durationYears': '{n} years',
    'timeline.tocLabel': 'Eras',
    'timeline.homeCta': 'Begin with Chapter One',
  },
  ja: {
    'timeline.figures': 'この時代の顔',
    'timeline.prologueSource':
      'このページの時代区分は、歴史学者・曹永和が1990年に提唱した「台湾島史観」に基づく。',
    'timeline.prologueSourceCta': '記事を読む',
    'timeline.outroMap': '地理でめぐる台湾（地図）',
    'timeline.statEras': 'の時代',
    'timeline.statEvents': 'の出来事',
    'timeline.statArticles': '本の記事',
    'timeline.outroLinked': '本の記事がこの軸に縫い込まれている',
    'nav.timeline': 'タイムライン',
    'nav.timeline.subtitle': '時代でめぐる台湾',
    'timeline.meta.title': '台湾の歩み — 先史から現在まで',
    'timeline.meta.description':
      '台湾の歴史を時代ごとにスクロールでたどる——南島の起源、オランダ・スペイン、鄭氏王朝、清朝、日本統治、戒厳令、民主化、そして現在。各時代がサイトの記事につながる。',
    'timeline.eyebrow': '先史から現在まで',
    'timeline.title': '台湾の歩み',
    'timeline.subtitle':
      '地図はこの島を空間に広げ、このページは時間に広げる。先史から現在までスクロールしながら、各時代の記事と研究へ。',
    'timeline.heroNote':
      '島を舞台に、人びとを主役に——政権は行き交う役者にすぎない。',
    'timeline.jumpLabel': '時代へジャンプ',
    'timeline.events': '重要な出来事',
    'timeline.anchorsLabel': 'まずはこの記事から',
    'timeline.articlesLabel': 'この時代の記事',
    'timeline.desertTitle': 'この時代の記事はまだ薄い',
    'timeline.desertCta': '一緒に書く',
    'timeline.outroTitle': 'あなたも歴史を書く人',
    'timeline.outroBody':
      'この軸はサイトの記事で縫い上げられており、まだ完成には程遠い。ほとんど空白の時代もある。Taiwan.md はオープンソースの知識庫——空白はすべて招待状だ。',
    'timeline.outroContribute': '記事を寄稿する',
    'timeline.outroHistory': '歴史カテゴリを見る',
    'timeline.overviewLabel': '八つの時代',
    'timeline.overviewTitle':
      '1624年以来の四百年、その半分以上を清朝統治が占める',
    'timeline.overviewNote':
      '横棒の長さは年数に比例する。先史には起点がないため、比例していない。',
    'timeline.durationYears': '{n}年',
    'timeline.tocLabel': '時代',
    'timeline.homeCta': '第一回から読む',
  },
  ko: {
    'timeline.figures': '이 시대의 얼굴',
    'timeline.prologueSource':
      '이 페이지의 시대 구분은 역사학자 차오융허가 1990년에 제창한 「타이완 섬 사관」을 따른다.',
    'timeline.prologueSourceCta': '글 읽기',
    'timeline.outroMap': '지리로 보는 타이완(지도)',
    'timeline.statEras': '개 시대',
    'timeline.statEvents': '개 순간',
    'timeline.statArticles': '편의 글',
    'timeline.outroLinked': '편의 글이 이미 이 축에 엮여 있다',
    'nav.timeline': '타임라인',
    'nav.timeline.subtitle': '시대로 보는 타이완',
    'timeline.meta.title': '타이완의 발자취 — 선사시대부터 오늘까지',
    'timeline.meta.description':
      '타이완의 역사를 시대별로 스크롤하며 따라간다. 오스트로네시아 기원, 네덜란드와 스페인, 정씨 왕조, 청, 일본 통치, 계엄, 민주화, 그리고 현재까지. 각 시대가 사이트의 글로 이어진다.',
    'timeline.eyebrow': '선사시대부터 현재까지',
    'timeline.title': '타이완의 발자취',
    'timeline.subtitle':
      '지도가 이 섬을 공간으로 펼친다면, 이 페이지는 시간으로 펼친다. 선사시대부터 현재까지 스크롤하며 각 시대의 글과 연구로 이어진다.',
    'timeline.heroNote':
      '섬을 무대로, 사람을 주인공으로. 정권은 오가는 배역일 뿐이다.',
    'timeline.jumpLabel': '시대로 이동',
    'timeline.events': '주요 순간들',
    'timeline.anchorsLabel': '여기서 시작',
    'timeline.articlesLabel': '이 시대의 글',
    'timeline.desertTitle': '이 시대의 글은 아직 얇다',
    'timeline.desertCta': '함께 쓰기',
    'timeline.outroTitle': '당신도 역사를 쓰는 사람',
    'timeline.outroBody':
      '이 축은 사이트의 글들로 엮였고, 아직 완성과는 거리가 멀다. 거의 비어 있는 시대도 있다. Taiwan.md는 오픈소스 지식 베이스다. 모든 공백은 초대장이다.',
    'timeline.outroContribute': '글 기고하기',
    'timeline.outroHistory': '역사 카테고리 보기',
    'timeline.overviewLabel': '여덟 개의 시대',
    'timeline.overviewTitle':
      '1624년 이후 400년, 그 절반 이상을 청 통치기가 차지한다',
    'timeline.overviewNote':
      '막대 길이는 햇수에 비례한다. 선사시대는 시작점이 없어 비례에 맞추지 않았다.',
    'timeline.durationYears': '{n}년',
    'timeline.tocLabel': '시대',
    'timeline.homeCta': '제1회부터 읽기',
  },
  es: {
    'timeline.figures': 'Rostros de esta era',
    'timeline.prologueSource':
      'La periodización de esta página sigue la perspectiva de la «historia de la isla de Taiwán», propuesta por el historiador Tsao Yung-ho en 1990.',
    'timeline.prologueSourceCta': 'Leer el artículo',
    'timeline.outroMap': 'Taiwán en el espacio: el mapa',
    'timeline.statEras': 'eras',
    'timeline.statEvents': 'momentos clave',
    'timeline.statArticles': 'artículos enlazados',
    'timeline.outroLinked': 'artículos ya están cosidos a este eje',
    'nav.timeline': 'Cronología',
    'nav.timeline.subtitle': 'Taiwán, era por era',
    'timeline.meta.title': 'Cronología de Taiwán: de la prehistoria a hoy',
    'timeline.meta.description':
      'Recorre cada era de la historia de Taiwán: orígenes austronesios, el dominio neerlandés y español, el reino Zheng, la era Qing, la era japonesa, la ley marcial, la democratización y el presente, con enlaces a artículos en profundidad.',
    'timeline.eyebrow': 'DE LA PREHISTORIA A HOY',
    'timeline.title': 'Cronología de Taiwán',
    'timeline.subtitle':
      'El mapa despliega esta isla en el espacio; esta página la despliega en el tiempo. Desplázate de la prehistoria al presente: cada era conecta con los artículos y la investigación del sitio.',
    'timeline.heroNote':
      'Con la isla como escenario y su gente como protagonista: los regímenes son solo actores que van y vienen.',
    'timeline.jumpLabel': 'Saltar a una era',
    'timeline.events': 'Momentos clave',
    'timeline.anchorsLabel': 'Empieza aquí',
    'timeline.articlesLabel': 'Artículos de esta era',
    'timeline.desertTitle': 'Este capítulo aún es escaso',
    'timeline.desertCta': 'Ayuda a escribirlo',
    'timeline.outroTitle': 'Tú también escribes la historia',
    'timeline.outroBody':
      'Este eje está cosido con los artículos del sitio y dista mucho de estar terminado: algunas eras siguen casi en blanco. Taiwan.md es una base de conocimiento de código abierto: cada vacío es una invitación.',
    'timeline.outroContribute': 'Aportar un artículo',
    'timeline.outroHistory': 'Explorar la sección de Historia',
    'timeline.overviewLabel': 'Ocho eras',
    'timeline.overviewTitle':
      'De los cuatro siglos que van desde 1624, más de la mitad transcurrió bajo el gobierno Qing',
    'timeline.overviewNote':
      'La longitud de cada barra sigue el número de años. La prehistoria no tiene punto de partida y no está a escala.',
    'timeline.durationYears': '{n} años',
    'timeline.tocLabel': 'Eras',
    'timeline.homeCta': 'Empezar por el primer capítulo',
  },
  fr: {
    'timeline.figures': 'Visages de cette ère',
    'timeline.prologueSource':
      "Le découpage de cette page suit la perspective de « l'histoire de l'île de Taïwan », proposée par l'historien Tsao Yung-ho en 1990.",
    'timeline.prologueSourceCta': "Lire l'article",
    'timeline.outroMap': "Taïwan dans l'espace : la carte",
    'timeline.statEras': 'ères',
    'timeline.statEvents': 'moments clés',
    'timeline.statArticles': 'articles reliés',
    'timeline.outroLinked': 'articles sont déjà cousus à cet axe',
    'nav.timeline': 'Chronologie',
    'nav.timeline.subtitle': 'Taïwan, ère par ère',
    'timeline.meta.title':
      'Chronologie de Taïwan — de la préhistoire à nos jours',
    'timeline.meta.description':
      "Parcourez chaque ère de l'histoire de Taïwan : origines austronésiennes, domination hollandaise et espagnole, royaume Zheng, ère Qing, ère japonaise, loi martiale, démocratisation et présent — chacune reliée aux articles du site.",
    'timeline.eyebrow': 'DE LA PRÉHISTOIRE À NOS JOURS',
    'timeline.title': 'Chronologie de Taïwan',
    'timeline.subtitle':
      "La carte déploie cette île dans l'espace ; cette page la déploie dans le temps. Faites défiler de la préhistoire au présent — chaque ère mène aux articles et recherches du site.",
    'timeline.heroNote':
      "L'île pour scène, ses habitants pour protagonistes — les régimes ne sont que des acteurs de passage.",
    'timeline.jumpLabel': 'Aller à une ère',
    'timeline.events': 'Moments clés',
    'timeline.anchorsLabel': 'Commencer ici',
    'timeline.articlesLabel': 'Articles de cette ère',
    'timeline.desertTitle': 'Ce chapitre reste mince',
    'timeline.desertCta': "Aidez à l'écrire",
    'timeline.outroTitle': "Vous aussi, vous écrivez l'histoire",
    'timeline.outroBody':
      "Cet axe est cousu des articles du site et il est loin d'être achevé : certaines ères restent presque vides. Taiwan.md est une base de connaissances open source — chaque blanc est une invitation.",
    'timeline.outroContribute': 'Proposer un article',
    'timeline.outroHistory': 'Parcourir la section Histoire',
    'timeline.overviewLabel': 'Huit ères',
    'timeline.overviewTitle':
      "Sur les quatre siècles écoulés depuis 1624, plus de la moitié s'est déroulée sous la domination Qing",
    'timeline.overviewNote':
      "La longueur des barres suit le nombre d'années. La préhistoire, sans point de départ, n'est pas à l'échelle.",
    'timeline.durationYears': '{n} ans',
    'timeline.tocLabel': 'Ères',
    'timeline.homeCta': 'Commencer au premier chapitre',
  },
  vi: {
    'timeline.figures': 'Những gương mặt của thời đại',
    'timeline.prologueSource':
      'Cách phân kỳ trên trang này dựa trên «Quan điểm lịch sử đảo Đài Loan» do nhà sử học Tào Vĩnh Hòa (Ts’ao Yung-ho) đề xuất năm 1990.',
    'timeline.prologueSourceCta': 'Đọc bài viết',
    'timeline.outroMap': 'Địa lý Đài Loan: Bản đồ',
    'timeline.statEras': 'thời đại',
    'timeline.statEvents': 'thời khắc then chốt',
    'timeline.statArticles': 'bài viết nối vào trục thời gian',
    'timeline.outroLinked': 'bài viết đã được nối vào trục thời gian này',
    'nav.timeline': 'Đài Loan theo dòng thời gian',
    'nav.timeline.subtitle': 'Mở rộng hòn đảo theo chiều thời gian',
    'timeline.meta.title':
      'Đài Loan theo dòng thời gian: Trục lịch sử từ thời tiền sử đến nay',
    'timeline.meta.description':
      'Cuộn từ trên xuống để mở ra từng thời đại của Đài Loan: từ nguồn gốc Nam Đảo, cuộc tranh giành giữa Hà Lan và Tây Ban Nha, thời Minh–Trịnh, thời Thanh cai trị, thời Nhật cai trị, thiết quân luật, dân chủ hóa đến đương đại — mỗi thời đại đều được kết nối với các bài viết chuyên sâu và nghiên cứu trên trang.',
    'timeline.eyebrow': 'Từ thời tiền sử đến nay',
    'timeline.title': 'Đài Loan theo dòng thời gian',
    'timeline.subtitle':
      'Bản đồ mở rộng hòn đảo này theo chiều không gian, còn trang này mở rộng nó theo chiều thời gian. Hãy cuộn từ thời tiền sử đến hiện tại; mỗi thời đại đều được kết nối với các bài viết và nghiên cứu trên trang.',
    'timeline.heroNote':
      'Lấy hòn đảo làm sân khấu, lấy con người làm nhân vật chính — các chính quyền chỉ là những diễn viên đến rồi đi.',
    'timeline.jumpLabel': 'Chuyển đến một thời đại',
    'timeline.events': 'Thời khắc then chốt',
    'timeline.anchorsLabel': 'Bắt đầu đọc từ bài này',
    'timeline.articlesLabel': 'Bài viết về thời đại này',
    'timeline.desertTitle': 'Giai đoạn này vẫn còn rất ít nội dung',
    'timeline.desertCta': 'Hãy cùng chấp bút',
    'timeline.outroTitle': 'Bạn cũng là người viết nên lịch sử',
    'timeline.outroBody':
      'Trục thời gian này được kết nối từ các bài viết trên trang, nhưng vẫn còn lâu mới hoàn chỉnh — một số thời đại gần như vẫn còn bỏ trống. Taiwan.md là một kho tri thức nguồn mở: mỗi khoảng trống đều là một lời mời.',
    'timeline.outroContribute': 'Đóng góp một bài viết',
    'timeline.outroHistory': 'Duyệt chuyên mục lịch sử',
    'timeline.overviewLabel': 'Tám thời đại',
    'timeline.overviewTitle':
      'Trong bốn thế kỷ kể từ năm 1624, thời Thanh cai trị chiếm hơn một nửa',
    'timeline.overviewNote':
      'Độ dài mỗi thanh tương ứng với số năm. Thời tiền sử không có điểm khởi đầu nên không vẽ theo tỷ lệ.',
    'timeline.durationYears': '{n} năm',
    'timeline.tocLabel': 'Các thời đại',
    'timeline.homeCta': 'Đọc từ hồi thứ nhất',
  },
  id: {
    'timeline.figures': 'Wajah zaman ini',
    'timeline.prologueSource':
      'Pembagian periode di halaman ini mengacu pada “Perspektif Sejarah Pulau Taiwan” yang dikemukakan oleh sejarawan Ts’ao Yung-ho pada tahun 1990.',
    'timeline.prologueSourceCta': 'Baca tulisan ini',
    'timeline.outroMap': 'Geografi Taiwan: Peta',
    'timeline.statEras': 'era',
    'timeline.statEvents': 'momen penting',
    'timeline.statArticles': 'artikel terhubung ke linimasa',
    'timeline.outroLinked': 'artikel telah terhubung ke linimasa ini',
    'nav.timeline': 'Taiwan dalam Lintasan Waktu',
    'nav.timeline.subtitle': 'Membentangkan Taiwan sepanjang waktu',
    'timeline.meta.title':
      'Taiwan dalam Lintasan Waktu: Linimasa Sejarah dari Prasejarah hingga Kini',
    'timeline.meta.description':
      'Gulir dari atas ke bawah untuk membentangkan setiap era Taiwan: mulai dari asal-usul Austronesia, persaingan Belanda-Spanyol, Kerajaan Tungning, pemerintahan Qing, pemerintahan Jepang, darurat militer, demokratisasi, hingga masa kini—setiap era terhubung dengan artikel mendalam dan riset di situs ini.',
    'timeline.eyebrow': 'Dari prasejarah hingga kini',
    'timeline.title': 'Taiwan dalam Lintasan Waktu',
    'timeline.subtitle':
      'Peta membentangkan Taiwan dalam ruang, sementara halaman ini membentangkannya dalam waktu. Gulir dari masa prasejarah hingga kini; setiap era terhubung dengan artikel dan riset di situs ini.',
    'timeline.heroNote':
      'Taiwan adalah panggungnya, manusia adalah tokoh utamanya—rezim hanyalah para pemain yang datang dan pergi.',
    'timeline.jumpLabel': 'Lompat ke suatu era',
    'timeline.events': 'Momen penting',
    'timeline.anchorsLabel': 'Mulai membaca dari sini',
    'timeline.articlesLabel': 'Artikel dari era ini',
    'timeline.desertTitle': 'Bagian ini masih sangat minim',
    'timeline.desertCta': 'Mari menulis bersama',
    'timeline.outroTitle': 'Anda juga penulis sejarah',
    'timeline.outroBody':
      'Linimasa ini dirajut dari artikel-artikel di situs ini, dan penulisannya masih jauh dari selesai—beberapa era bahkan nyaris kosong. Taiwan.md adalah basis pengetahuan sumber terbuka: setiap bagian yang kosong merupakan sebuah undangan.',
    'timeline.outroContribute': 'Kontribusikan sebuah artikel',
    'timeline.outroHistory': 'Jelajahi kategori sejarah',
    'timeline.overviewLabel': 'Delapan era',
    'timeline.overviewTitle':
      'Dari empat abad sejak 1624, lebih dari separuhnya berada di bawah pemerintahan Qing',
    'timeline.overviewNote':
      'Panjang batang mengikuti jumlah tahun. Prasejarah tidak memiliki titik awal sehingga tidak digambar sesuai skala.',
    'timeline.durationYears': '{n} tahun',
    'timeline.tocLabel': 'Era',
    'timeline.homeCta': 'Mulai dari bab pertama',
  },
  pt: {
    'timeline.figures': 'Os rostos desta era',
    'timeline.prologueSource':
      'A periodização desta página baseia-se na perspectiva histórica centrada na ilha de Taiwan, proposta pelo historiador Tsao Yung-ho em 1990.',
    'timeline.prologueSourceCta': 'Leia o artigo',
    'timeline.outroMap': 'Geografia de Taiwan: mapa',
    'timeline.statEras': 'eras',
    'timeline.statEvents': 'momentos decisivos',
    'timeline.statArticles': 'artigos ligados à linha do tempo',
    'timeline.outroLinked': 'artigos já ligados a esta linha do tempo',
    'nav.timeline': 'Taiwan através do tempo',
    'nav.timeline.subtitle': 'Explore a ilha ao longo do tempo',
    'timeline.meta.title':
      'Taiwan através do tempo: uma linha do tempo da pré-história ao presente',
    'timeline.meta.description':
      'Role para baixo e explore cada era de Taiwan: das origens austronésias, passando pelas disputas entre neerlandeses e espanhóis, pelo Reino de Tungning, pelo domínio Qing, pelo domínio japonês, pela lei marcial e pela democratização, até os dias atuais — cada era está ligada a artigos aprofundados e pesquisas do site.',
    'timeline.eyebrow': 'Da pré-história ao presente',
    'timeline.title': 'Taiwan através do tempo',
    'timeline.subtitle':
      'O mapa revela esta ilha no espaço; esta página a revela no tempo. Role da pré-história ao presente e encontre, em cada era, artigos e pesquisas do site.',
    'timeline.heroNote':
      'A ilha é o palco e as pessoas são as protagonistas — os regimes são apenas atores que vêm e vão.',
    'timeline.jumpLabel': 'Ir para uma era',
    'timeline.events': 'Momentos decisivos',
    'timeline.anchorsLabel': 'Comece por aqui',
    'timeline.articlesLabel': 'Artigos desta era',
    'timeline.desertTitle': 'Este período ainda tem pouco conteúdo',
    'timeline.desertCta': 'Venha escrever conosco',
    'timeline.outroTitle': 'Você também escreve a história',
    'timeline.outroBody':
      'Esta linha do tempo é costurada com os artigos do site, mas está longe de estar completa — algumas eras ainda estão quase em branco. Taiwan.md é uma base de conhecimento de código aberto: cada espaço em branco é um convite.',
    'timeline.outroContribute': 'Contribua com um artigo',
    'timeline.outroHistory': 'Explorar a categoria de história',
    'timeline.overviewLabel': 'Oito eras',
    'timeline.overviewTitle':
      'Dos quatro séculos desde 1624, mais da metade se passou sob domínio Qing',
    'timeline.overviewNote':
      'O comprimento de cada barra segue o número de anos. A pré-história não tem ponto de partida e não está em escala.',
    'timeline.durationYears': '{n} anos',
    'timeline.tocLabel': 'Eras',
    'timeline.homeCta': 'Começar pelo primeiro capítulo',
  },
  hi: {
    'timeline.figures': 'इस युग के चेहरे',
    'timeline.prologueSource':
      'इस पृष्ठ की काल-विभाजन पद्धति इतिहासकार त्साओ युंग-हो द्वारा 1990 में प्रस्तुत “ताइवान द्वीप-केंद्रित इतिहास-दृष्टि” से ली गई है।',
    'timeline.prologueSourceCta': 'यह लेख पढ़ें',
    'timeline.outroMap': 'ताइवान का भूगोल: मानचित्र',
    'timeline.statEras': 'युग',
    'timeline.statEvents': 'निर्णायक क्षण',
    'timeline.statArticles': 'लेख इस समयरेखा से जुड़े हैं',
    'timeline.outroLinked': 'लेख इस समयरेखा से जुड़ चुके हैं',
    'nav.timeline': 'समय में ताइवान',
    'nav.timeline.subtitle': 'द्वीप को समय के क्रम में खोलें',
    'timeline.meta.title':
      'समय में ताइवान: प्रागैतिहासिक काल से वर्तमान तक की ऐतिहासिक समयरेखा',
    'timeline.meta.description':
      'ऊपर से नीचे स्क्रॉल कर ताइवान के हर युग को खोलें: ऑस्ट्रोनेशियाई उद्गम, डच-स्पेनी होड़, झेंग शासन, छिंग शासन, जापानी शासन, मार्शल लॉ और लोकतंत्रीकरण से लेकर समकालीन दौर तक—हर युग साइट पर उपलब्ध गहन लेखों और शोध से जुड़ा है।',
    'timeline.eyebrow': 'प्रागैतिहासिक काल से वर्तमान तक',
    'timeline.title': 'समय में ताइवान',
    'timeline.subtitle':
      'मानचित्र इस द्वीप को स्थान के आयाम में खोलता है, जबकि यह पृष्ठ इसे समय के क्रम में खोलता है। प्रागैतिहासिक काल से वर्तमान तक स्क्रॉल करें; हर युग साइट पर उपलब्ध लेखों और शोध से जुड़ा है।',
    'timeline.heroNote':
      'मंच है द्वीप और मुख्य पात्र हैं लोग—सत्ताएँ तो केवल आने-जाने वाले कलाकार हैं।',
    'timeline.jumpLabel': 'किसी युग पर जाएँ',
    'timeline.events': 'निर्णायक क्षण',
    'timeline.anchorsLabel': 'यहाँ से पढ़ना शुरू करें',
    'timeline.articlesLabel': 'इस युग के लेख',
    'timeline.desertTitle': 'यह हिस्सा अभी बहुत अधूरा है',
    'timeline.desertCta': 'आइए, मिलकर लिखें',
    'timeline.outroTitle': 'आप भी इतिहास लिखने वालों में हैं',
    'timeline.outroBody':
      'यह समयरेखा साइट पर उपलब्ध लेखों को जोड़कर बुनी गई है, और इसका लेखन अभी पूरा होने से बहुत दूर है—कुछ युग अब भी लगभग रिक्त हैं। Taiwan.md एक ओपन-सोर्स ज्ञानकोश है: हर रिक्त स्थान एक आमंत्रण है।',
    'timeline.outroContribute': 'एक लेख का योगदान दें',
    'timeline.outroHistory': 'इतिहास श्रेणी देखें',
    'timeline.overviewLabel': 'आठ युग',
    'timeline.overviewTitle':
      '1624 से अब तक के चार सौ वर्षों में आधे से अधिक समय छिंग शासन का रहा',
    'timeline.overviewNote':
      'पट्टियों की लंबाई वर्षों की संख्या के अनुपात में है। प्रागैतिहासिक काल का कोई आरंभ-बिंदु नहीं है, इसलिए उसे अनुपात में नहीं दिखाया गया है।',
    'timeline.durationYears': '{n} वर्ष',
    'timeline.tocLabel': 'युग',
    'timeline.homeCta': 'पहले अध्याय से शुरू करें',
  },
  ar: {
    'timeline.figures': 'وجوه هذه الحقبة',
    'timeline.prologueSource':
      'يستند تقسيم الحقب في هذه الصفحة إلى «منظور تاريخ جزيرة تايوان» الذي طرحه المؤرخ تساو يونغ-هو عام 1990.',
    'timeline.prologueSourceCta': 'اقرأ هذا المقال',
    'timeline.outroMap': 'تايوان الجغرافية: الخريطة',
    'timeline.statEras': 'حقبة',
    'timeline.statEvents': 'لحظة مفصلية',
    'timeline.statArticles': 'مقال متصل بالمحور',
    'timeline.outroLinked': 'مقال متصل بهذا المحور',
    'nav.timeline': 'تايوان الزمنية',
    'nav.timeline.subtitle': 'تاريخ الجزيرة حقبةً بعد حقبة',
    'timeline.meta.title':
      'تايوان الزمنية: خط زمني من ما قبل التاريخ إلى الحاضر',
    'timeline.meta.description':
      'مرّر من الأعلى إلى الأسفل لتستعرض حقب تاريخ تايوان واحدةً تلو الأخرى: أصول الشعوب الأسترونيزية، والتنافس بين الهولنديين والإسبان، وعهد مينغ تشنغ، وعهد تشينغ، وفترة الحكم الياباني، والأحكام العرفية، والتحول الديمقراطي، وصولًا إلى الحاضر — وكل حقبة موصولة بمقالات وأبحاث معمّقة على الموقع.',
    'timeline.eyebrow': 'من ما قبل التاريخ إلى الحاضر',
    'timeline.title': 'تايوان الزمنية',
    'timeline.subtitle':
      'ترسم الخريطة هذه الجزيرة عبر المكان، وتبسطها هذه الصفحة على امتداد الزمن. مرّر من عصور ما قبل التاريخ حتى يومنا هذا، وستجد كل حقبة موصولة بمقالات الموقع ودراساته.',
    'timeline.heroNote':
      'الجزيرة هي المسرح، والإنسان هو البطل — الأنظمة السياسية مجرد ممثلين يأتون ويذهبون.',
    'timeline.jumpLabel': 'انتقل إلى حقبة معينة',
    'timeline.events': 'لحظات مفصلية',
    'timeline.anchorsLabel': 'ابدأ القراءة من هنا',
    'timeline.articlesLabel': 'مقالات هذه الحقبة',
    'timeline.desertTitle': 'هذه الحقبة ما زال محتواها شحيحًا',
    'timeline.desertCta': 'اكتبها معنا',
    'timeline.outroTitle': 'أنت أيضًا كاتب للتاريخ',
    'timeline.outroBody':
      'هذا المحور منسوج من مقالات الموقع، وما زال بعيدًا كل البعد عن الاكتمال — بعض الحقب لا تزال شبه فارغة. Taiwan.md قاعدة معرفية مفتوحة المصدر: كل فراغ فيها دعوة.',
    'timeline.outroContribute': 'ساهم بمقال',
    'timeline.outroHistory': 'تصفح تصنيف التاريخ',
    'timeline.overviewLabel': 'ثماني حقب',
    'timeline.overviewTitle':
      'من أربعة قرون منذ عام 1624، مضى أكثر من نصفها تحت حكم أسرة تشينغ',
    'timeline.overviewNote':
      'طول كل شريط يتبع عدد السنوات. ما قبل التاريخ ليس له نقطة بداية، فلم يُرسم وفق المقياس.',
    'timeline.durationYears': 'عدد السنوات: {n}',
    'timeline.tocLabel': 'الحقب',
    'timeline.homeCta': 'ابدأ من الفصل الأول',
  },
  ru: {
    'timeline.figures': 'Лица этой эпохи',
    'timeline.prologueSource':
      'Метод периодизации на этой странице основан на «истории острова Тайвань», предложенной историком Цао Юнхэ в 1990 году.',
    'timeline.prologueSourceCta': 'Читать статью',
    'timeline.outroMap': 'Географический Тайвань: карта',
    'timeline.statEras': 'эпох',
    'timeline.statEvents': 'ключевых событий',
    'timeline.statArticles': 'статей присоединено к оси',
    'timeline.outroLinked': 'статей уже присоединено к этой оси',
    'nav.timeline': 'Временной Тайвань',
    'nav.timeline.subtitle': 'Разворачиваем остров вдоль времени',
    'timeline.meta.title':
      'Временной Тайвань: историческая хронология от доисторических времён до наших дней',
    'timeline.meta.description':
      'Прокручивая вниз, разворачиваем каждую эпоху Тайваня: от происхождения народов австронезийской семьи, через голландско-испанское соперничество, эпоху Чжэн (королевство Дуннин), правление династии Цин, японское колониальное правление, военное положение, демократизацию до современности — к каждой эпохе примыкают глубокие статьи и исследования.',
    'timeline.eyebrow': 'От доисторических времён до наших дней',
    'timeline.title': 'Временной Тайвань',
    'timeline.subtitle':
      'Карта разворачивает этот остров вдоль пространства, эта страница — вдоль времени. Прокручивая от доисторических времён до наших дней, к каждой эпохе примыкают статьи и исследования.',
    'timeline.heroNote':
      'Остров — сцена, человек — главный герой; режимы лишь приходят и уходят как актёры.',
    'timeline.jumpLabel': 'Перейти к определённой эпохе',
    'timeline.events': 'Ключевые события',
    'timeline.anchorsLabel': 'Читать отсюда',
    'timeline.articlesLabel': 'Статьи этой эпохи',
    'timeline.desertTitle': 'Этот период ещё очень тонок',
    'timeline.desertCta': 'Написать вместе',
    'timeline.outroTitle': 'Вы тоже пишете историю',
    'timeline.outroBody':
      'Эта ось сшита статьями с платформы, и она далеко не завершена — некоторые эпохи почти пусты. Taiwan.md — это открытая база знаний: каждый пустой участок — это приглашение.',
    'timeline.outroContribute': 'Внести статью',
    'timeline.outroHistory': 'Просмотреть категорию истории',
    'timeline.overviewLabel': 'Восемь эпох',
    'timeline.overviewTitle':
      'Из четырёх веков, прошедших с 1624 года, больше половины пришлось на правление династии Цин',
    'timeline.overviewNote':
      'Длина полосы соответствует числу лет. У доисторического периода нет начальной точки, поэтому он показан не в масштабе.',
    'timeline.durationYears': 'Лет: {n}',
    'timeline.tocLabel': 'Эпохи',
    'timeline.homeCta': 'Начать с первой главы',
  },
  de: {
    'timeline.figures': 'Gesichter dieser Epoche',
    'timeline.prologueSource':
      'Die Periodisierung auf dieser Seite beruht auf dem 1990 vom Historiker Tsao Yung-ho entwickelten Konzept einer „Geschichte der Insel Taiwan“.',
    'timeline.prologueSourceCta': 'Artikel lesen',
    'timeline.outroMap': 'Taiwan geografisch: Karte',
    'timeline.statEras': 'Epochen',
    'timeline.statEvents': 'Schlüsselmomente',
    'timeline.statArticles': 'Artikel auf der Zeitleiste',
    'timeline.outroLinked':
      'Artikel sind bereits mit dieser Zeitleiste verknüpft',
    'nav.timeline': 'Taiwan im Lauf der Zeit',
    'nav.timeline.subtitle': 'Die Insel im Lauf der Zeit entfaltet',
    'timeline.meta.title':
      'Taiwan im Lauf der Zeit: Zeitleiste von der Vorgeschichte bis heute',
    'timeline.meta.description':
      'Von oben nach unten durch Taiwans Epochen scrollen: von den austronesischen Ursprüngen über die niederländisch-spanische Konkurrenz, das Königreich Tungning, die Qing-Herrschaft, die japanische Kolonialzeit, das Kriegsrecht und die Demokratisierung bis zur Gegenwart – jede Epoche ist mit vertiefenden Artikeln und Forschungsbeiträgen der Website verknüpft.',
    'timeline.eyebrow': 'Von der Vorgeschichte bis heute',
    'timeline.title': 'Taiwan im Lauf der Zeit',
    'timeline.subtitle':
      'Die Karte entfaltet diese Insel im Raum, diese Seite entfaltet sie in der Zeit. Scrollen Sie von der Vorgeschichte bis heute – jede Epoche ist mit Artikeln und Forschungsbeiträgen der Website verknüpft.',
    'timeline.heroNote':
      'Die Insel ist die Bühne, die Menschen sind die Hauptfiguren – Herrschaftssysteme sind nur wechselnde Darsteller.',
    'timeline.jumpLabel': 'Zu einer Epoche springen',
    'timeline.events': 'Schlüsselmomente',
    'timeline.anchorsLabel': 'Hier weiterlesen',
    'timeline.articlesLabel': 'Artikel zu dieser Epoche',
    'timeline.desertTitle': 'Dieser Abschnitt ist noch lückenhaft',
    'timeline.desertCta': 'Mitschreiben',
    'timeline.outroTitle': 'Auch Sie schreiben Geschichte',
    'timeline.outroBody':
      'Diese Zeitleiste ist aus den Artikeln der Website zusammengenäht, doch sie ist noch lange nicht fertig – manche Epochen sind noch nahezu leer. Taiwan.md ist eine quelloffene Wissenssammlung: Jede Lücke ist eine Einladung.',
    'timeline.outroContribute': 'Einen Artikel beitragen',
    'timeline.outroHistory': 'Kategorie Geschichte durchsuchen',
    'timeline.overviewLabel': 'Acht Epochen',
    'timeline.overviewTitle':
      'Von vier Jahrhunderten seit 1624 entfällt mehr als die Hälfte auf die Qing-Herrschaft',
    'timeline.overviewNote':
      'Die Balkenlänge entspricht der Zahl der Jahre. Die Vorgeschichte hat keinen Anfangspunkt und ist nicht maßstabsgetreu.',
    'timeline.durationYears': '{n} Jahre',
    'timeline.tocLabel': 'Epochen',
    'timeline.homeCta': 'Mit dem ersten Kapitel beginnen',
  },
  'zh-TW': {
    'timeline.figures': '這個時代的臉',
    'timeline.prologueSource':
      '這一頁的分期方法，來自歷史學家曹永和 1990 年提出的「臺灣島史觀」。',
    'timeline.prologueSourceCta': '讀這篇',
    'timeline.outroMap': '地理台灣：地圖',
    'timeline.statEras': '個時代',
    'timeline.statEvents': '個關鍵時刻',
    'timeline.statArticles': '篇文章接進軸線',
    'timeline.outroLinked': '篇文章已經接進這條軸線',
    'nav.timeline': '時間台灣',
    'nav.timeline.subtitle': '把島嶼沿時間展開',
    // 主查詢「台灣歷史」「台灣歷史時間表」：標題前段放查詢詞與時代名，品牌語「時間台灣」留在頁面 hero（2026-11-04 evolve）
    'timeline.meta.title':
      '台灣歷史時間軸：史前、荷西、明鄭、清領、日治、戒嚴到民主化',
    'timeline.meta.description':
      '由上往下滑，把台灣的每個時代展開：南島起源、荷西競逐、明鄭、清領、日治、戒嚴、民主化到當代——每個時代都接著站上的深度文章與研究。',
    'timeline.eyebrow': '從史前到現在',
    'timeline.title': '時間台灣',
    'timeline.subtitle':
      '地圖把這座島沿空間展開，這一頁把它沿時間展開。從史前一路滑到現在，每個時代都接著站上的文章與研究。',
    'timeline.heroNote': '以島嶼為舞台，以人為主角——政權只是來來去去的演員。',
    'timeline.jumpLabel': '跳到某個時代',
    'timeline.events': '關鍵時刻',
    'timeline.anchorsLabel': '從這篇讀起',
    'timeline.articlesLabel': '這個時代的文章',
    'timeline.desertTitle': '這一段還很薄',
    'timeline.desertCta': '一起來寫',
    'timeline.outroTitle': '你也是寫歷史的人',
    'timeline.outroBody':
      '這條軸線是用站上的文章縫起來的，而它遠遠沒有寫完——有些時代還幾乎空白。Taiwan.md 是開源的知識庫：每一段空白，都是一張邀請函。',
    'timeline.outroContribute': '貢獻一篇文章',
    'timeline.outroHistory': '瀏覽歷史分類',
    'timeline.overviewLabel': '八個時代',
    'timeline.overviewTitle': '1624 年以來的四百年，清治佔了一半以上',
    'timeline.overviewNote': '橫條長度照年數畫。史前沒有起點，不照比例。',
    'timeline.durationYears': '{n} 年',
    'timeline.tocLabel': '時代',
    'timeline.homeCta': '翻開第一回',
  },
};
