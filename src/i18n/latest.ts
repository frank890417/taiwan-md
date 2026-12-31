/**
 * latestUI — i18n strings for the 時序主軸 (time-axis) feature: the /latest page,
 * the article-page "站上最新" rail, the /explore latest strip, and the nav/footer
 * "最新文章" entries. Spread into ui.ts per language like the other namespaces.
 *
 * Born 2026-06-09 (渤浚 reader feedback: hard to find the site's newest articles).
 * Design: reports/latest-articles-discoverability-design-2026-06-09.md.
 *
 * `curation.*` keys（查證狀態）也住這裡：卡片 pill、/latest 階段篩選、文章頁說明條與 🔎 徽章。
 * 2026-11-04 全站普查 §五.5：說明條依 frontmatter `curationReason` 分兩種——unverified（待查證）
 * ／thin（待擴寫）；缺欄位的舊文用 unverified。兩種都拿掉了舊文案的「社群貢獻」（判定看流程
 * 不看人，A 級補標的約四成是 Taiwan.md 自己早期寫的）。zh-TW／en 是報告 §五.5 的草案，其他 11 語
 * 照既有 curation.stage.* 字串的用詞補譯，待母語者校（reports/article-health-census-2026-11-04.md §十）。
 *
 * `citation.*`（專業引用分，2026-12-30）：文章頁腳註區上方那一行與分級說明。分級規則的 SSOT
 * 是根目錄 SOURCES.md §四；zh-TW 為準，其他 13 語待母語者校
 * （reports/design-professional-citation-score-2026-12-30.md §九）。
 */
export const latestUI = {
  th: {
    'nav.latest': 'ล่าสุด',
    'latest.meta.title': 'บทความล่าสุด',
    'latest.meta.description': 'ผลงานของ AI และผู้ร่วมเขียน เรียงจากใหม่ไปเก่า',
    'latest.eyebrow': 'ล่าสุด',
    'latest.title': 'บทความล่าสุด',
    'latest.subtitle': 'ผลงานของ AI และผู้ร่วมเขียน เรียงจากใหม่ไปเก่า',
    'latest.filterAll': 'ทั้งหมด',
    'latest.empty': 'ยังไม่มีเนื้อหา',
    'latest.changelogCta': 'ดูการอัปเดตทั้งหมดของ AI → ประวัติการเปลี่ยนแปลง',
    'latest.railHeading': 'ล่าสุดบนเว็บไซต์',
    'latest.railViewAll': 'ดูรายการล่าสุดทั้งหมด',
    'latest.exploreSub': 'เผยแพร่ไม่นานนี้',
    'latest.exploreSeeAll': 'ดูทั้งหมด →',
    'latest.minRead': 'นาที',
    'latest.dayCount': 'บทความ',
    'latest.today': 'วันนี้',
    'curation.stage.incubating': 'กำลังพัฒนา',
    'curation.stage.verified': 'บทความเชิงลึก',
    'curation.stage.standard': 'บทความทั่วไป',
    'curation.stage.incubating.unverified': 'กำลังพัฒนา · รอตรวจสอบข้อเท็จจริง',
    'curation.stage.incubating.thin': 'กำลังพัฒนา · รอเพิ่มเติมเนื้อหา',
    'curation.notice.unverified.before':
      'Taiwan.md ยังตรวจสอบบทความนี้ไม่ครบทุกบรรทัด โดยรวมอ่านได้แล้ว แต่คำพูดอ้างอิง วันที่ และตัวเลขบางส่วนอาจยังไม่ได้รับการตรวจสอบ หากพบข้อผิดพลาด ',
    'curation.notice.thin.before':
      'บทความนี้ยังเป็นฉบับร่างและรอการเรียบเรียงเชิงลึก หากคุณมีข้อมูล แหล่งอ้างอิง หรือภาพถ่ายเพิ่มเติม ',
    'curation.notice.cta': 'บอกเราได้เลย',
    'curation.notice.after': ' ',
    'curation.badge.verified':
      'ตรวจสอบเชิงลึกแล้ว · Taiwan.md ค้นคว้าและตรวจสอบข้อเท็จจริงของบทความนี้ทีละประเด็น',
    'latest.stageFilterLabel': 'ขั้นตอน',
    'latest.stageAll': 'ทุกขั้นตอน',
    'citation.label': 'แหล่งอ้างอิง',
    'citation.count': '{n} รายการ',
    'citation.high': 'สูง',
    'citation.mid': 'กลาง',
    'citation.low': 'ต่ำ',
    'citation.unrated': 'ยังไม่จัดระดับ',
    'citation.score': 'คะแนนแหล่งอ้างอิง',
    'citation.percentile': 'สูงกว่าบทความ {p}% ในเว็บไซต์นี้',
    'citation.how': 'วิธีจัดระดับแหล่งอ้างอิง',
    'citation.def.h':
      'เอกสารต้นฉบับ หอจดหมายเหตุและแหล่งเก็บรักษาระดับชาติ สถาบันวิจัย และวารสารวิชาการ',
    'citation.def.m':
      'สื่อและหน่วยตรวจสอบข้อเท็จจริงที่มีกองบรรณาธิการระบุชัดและเผยแพร่คำแก้ไข รวมถึงเว็บไซต์ทางการของบุคคลหรือองค์กรที่บทความกล่าวถึง',
    'citation.def.l':
      'บล็อกส่วนตัว การโพสต์ซ้ำ และเว็บไซต์ที่ไม่รู้ว่าใครรับผิดชอบ',
    'citation.def.u':
      'เว็บไซต์ที่ยังไม่อยู่ในตารางจัดระดับ ระหว่างนี้คิดน้ำหนักเท่ากับระดับต่ำ',
    'citation.counting':
      'แต่ละ URL นับครั้งเดียว แหล่งเดียวกันนับได้ไม่เกิน 5 รายการ และบทความที่มีแหล่งอ้างอิงน้อยมากจะได้คะแนนสูงไม่ได้',
    'citation.caveat':
      'คะแนนนี้บอกว่าบทความอ้างอิงแหล่งข้อมูลประเภทใด ไม่ได้หมายความว่าทุกประโยคผ่านการตรวจสอบแล้ว สถานะการตรวจสอบดูได้จากป้ายที่ต้นบทความ',
    'citation.rules': 'ตารางจัดระดับฉบับเต็ม',
    'citation.tag': 'ระดับแหล่งอ้างอิง',
    'curation.label': 'สถานะบทความ',
    'citation.none': 'ยังไม่มีคะแนน',
    'citation.noneHint': 'บทความนี้ยังไม่มีแหล่งอ้างอิงในเชิงอรรถให้คิดคะแนน',
  },
  en: {
    'nav.latest': 'Latest',
    'latest.meta.title': 'Latest articles',
    'latest.meta.description':
      'Recently written by the AI and contributors, newest first.',
    'latest.eyebrow': 'LATEST',
    'latest.title': 'Latest articles',
    'latest.subtitle':
      'Recently written by the AI and contributors, newest first.',
    'latest.filterAll': 'All',
    'latest.empty': 'Nothing here yet.',
    'latest.changelogCta': "The AI's full update activity → Changelog",
    'latest.railHeading': 'Latest on the site',
    'latest.railViewAll': 'See all latest',
    'latest.exploreSub': 'Recently published',
    'latest.exploreSeeAll': 'See all →',
    'latest.minRead': 'min',
    'latest.dayCount': 'articles',
    'latest.today': 'Today',
    'curation.stage.incubating': 'Evolving',
    'curation.stage.verified': 'In-depth curation',
    'curation.stage.standard': 'Standard article',
    'curation.stage.incubating.unverified': 'Evolving · Awaiting fact-check',
    'curation.stage.incubating.thin': 'Evolving · Awaiting expansion',
    'curation.notice.unverified.before':
      "This article hasn't finished Taiwan.md's line-by-line fact-check yet. It reads fine overall, but quotes, dates and figures may not all have been verified. Spot something off? ",
    'curation.notice.thin.before':
      'This article is still a sketch, waiting in line for an in-depth rewrite. Know more, or have sources or photos to share? ',
    'curation.notice.cta': 'Tell us',
    'curation.notice.after': '.',
    'curation.badge.verified':
      "Fact-checked in depth · This article went through Taiwan.md's in-depth research and item-by-item fact-checking",
    'latest.stageFilterLabel': 'Stage',
    'latest.stageAll': 'All stages',
    'citation.label': 'Sources cited',
    'citation.count': '{n}',
    'citation.high': 'High',
    'citation.mid': 'Mid',
    'citation.low': 'Low',
    'citation.unrated': 'Unrated',
    'citation.score': 'Source quality score',
    'citation.percentile': 'higher than {p}% of articles on this site',
    'citation.how': 'How sources are graded',
    'citation.def.h':
      'Original documents, national archives and collections, research institutes and academic journals.',
    'citation.def.m':
      "Media and fact-checkers with a named editorial desk that publishes corrections, plus the subject's own official site.",
    'citation.def.l':
      'Personal blogs, reposts and sites where no one is accountable.',
    'citation.def.u':
      'Sites not yet in the grading table; for now they are weighted the same as Low.',
    'citation.counting':
      'Each URL counts once, one source counts at most 5 times, and articles with very few sources cannot score high.',
    'citation.caveat':
      'This score reflects what kinds of sources the article cites. It does not mean every sentence has been fact-checked; the label at the top of the article shows fact-check status.',
    'citation.rules': 'Full grading table',
    'citation.tag': 'Source grade',
    'curation.label': 'Article status',
    'citation.none': 'Not scored',
    'citation.noneHint': 'This article has no footnoted sources to score yet',
  },
  ja: {
    'nav.latest': '最新の記事',
    'latest.meta.title': '最新の記事',
    'latest.meta.description': 'AIと貢献者が最近書き上げた記事を、更新順に。',
    'latest.eyebrow': '最新',
    'latest.title': '最新の記事',
    'latest.subtitle': 'AIと貢献者が最近書き上げた記事を、更新順に。',
    'latest.filterAll': 'すべて',
    'latest.empty': 'まだ記事がありません。',
    'latest.changelogCta': 'AIの全更新履歴（翻訳・修正・進化）→ 変更履歴',
    'latest.railHeading': 'サイトの最新',
    'latest.railViewAll': 'すべての最新記事',
    'latest.exploreSub': 'AIと貢献者の最新作',
    'latest.exploreSeeAll': 'すべて見る →',
    'latest.minRead': '分',
    'latest.dayCount': '本',
    'latest.today': '今日',
    'curation.stage.incubating': '進化中',
    'curation.stage.verified': '深度キュレーション',
    'curation.stage.standard': '正式記事',
    'curation.stage.incubating.unverified': '進化中・ファクトチェック待ち',
    'curation.stage.incubating.thin': '進化中・加筆待ち',
    'curation.notice.unverified.before':
      'この記事は、Taiwan.md の一項目ずつのファクトチェックがまだ終わっていません。おおむね読める内容ですが、引用・年・数字がすべて確認済みとは限りません。気になる箇所があれば、',
    'curation.notice.thin.before':
      'この記事はまだ骨組みの段階で、本格的な書き直しの順番を待っています。詳しく知っている方、資料や写真をお持ちの方は、',
    'curation.notice.cta': 'お知らせください',
    'curation.notice.after': '。',
    'curation.badge.verified':
      '詳細ファクトチェック済み・この記事は Taiwan.md の詳細リサーチと項目ごとのファクトチェックを経ています',
    'latest.stageFilterLabel': 'ステージ',
    'latest.stageAll': 'すべてのステージ',
    'citation.label': '引用元',
    'citation.count': '{n} 件',
    'citation.high': '高',
    'citation.mid': '中',
    'citation.low': '低',
    'citation.unrated': '未評価',
    'citation.score': '出典スコア',
    'citation.percentile': '本サイトの記事の {p}% より高い',
    'citation.how': '等級の見かた',
    'citation.def.h': '一次資料、国の公文書館・収蔵機関、研究機関、学術誌。',
    'citation.def.m':
      '編集責任者がいて訂正を出すメディアやファクトチェック機関、当事者の公式サイト。',
    'citation.def.l': '個人ブログ、転載、責任の所在がわからないサイト。',
    'citation.def.u':
      'まだ等級表に載っていないサイト。当面は「低」と同じ重みで数えます。',
    'citation.counting':
      '同じURLは1回だけ、同じ出典は最大5件まで数え、出典が少ない記事は高得点になりません。',
    'citation.caveat':
      'このスコアは記事がどの種類の出典を引いているかを示すもので、すべての文が検証済みという意味ではありません。検証の状況は記事冒頭の表示をご覧ください。',
    'citation.rules': '等級表の全文',
    'citation.tag': '出典の等級',
    'curation.label': '記事の状態',
    'citation.none': '未採点',
    'citation.noneHint': 'この記事には採点できる脚注の出典がまだありません',
  },
  ko: {
    'nav.latest': '최신 글',
    'latest.meta.title': '최신 글',
    'latest.meta.description': 'AI와 기여자가 최근 작성한 글을 최신순으로.',
    'latest.eyebrow': '최신',
    'latest.title': '최신 글',
    'latest.subtitle': 'AI와 기여자가 최근 작성한 글을 최신순으로.',
    'latest.filterAll': '전체',
    'latest.empty': '아직 글이 없습니다.',
    'latest.changelogCta': 'AI의 전체 업데이트 활동 → 변경 기록',
    'latest.railHeading': '사이트 최신',
    'latest.railViewAll': '모든 최신 글',
    'latest.exploreSub': 'AI와 기여자의 최신작',
    'latest.exploreSeeAll': '전체 보기 →',
    'latest.minRead': '분',
    'latest.dayCount': '편',
    'latest.today': '오늘',
    'curation.stage.incubating': '진화 중',
    'curation.stage.verified': '심층 큐레이션',
    'curation.stage.standard': '정식 기사',
    'curation.stage.incubating.unverified': '진화 중 · 사실 확인 대기',
    'curation.stage.incubating.thin': '진화 중 · 보강 대기',
    'curation.notice.unverified.before':
      '이 글은 아직 Taiwan.md의 항목별 사실 확인을 마치지 않았습니다. 전반적으로 읽을 만하지만 인용, 연도, 숫자가 모두 확인된 것은 아닐 수 있습니다. 의심스러운 부분이 있다면 ',
    'curation.notice.thin.before':
      '이 글은 아직 뼈대만 갖춘 상태로, 심층 개정을 기다리고 있습니다. 더 알고 계시거나 자료·사진이 있다면 ',
    'curation.notice.cta': '알려 주세요',
    'curation.notice.after': '.',
    'curation.badge.verified':
      '심층 사실 확인 완료 · 이 글은 Taiwan.md의 심층 조사와 항목별 사실 확인을 거쳤습니다',
    'latest.stageFilterLabel': '단계',
    'latest.stageAll': '모든 단계',
    'citation.label': '인용 출처',
    'citation.count': '{n}건',
    'citation.high': '높음',
    'citation.mid': '중간',
    'citation.low': '낮음',
    'citation.unrated': '미분류',
    'citation.score': '출처 신뢰 점수',
    'citation.percentile': '이 사이트 기사의 {p}%보다 높음',
    'citation.how': '등급 보는 법',
    'citation.def.h': '원본 문서, 국가 기록·소장 기관, 연구 기관, 학술지.',
    'citation.def.m':
      '책임 편집진이 있고 정정 보도를 내는 언론과 팩트체크 기관, 당사자의 공식 사이트.',
    'citation.def.l': '개인 블로그, 퍼온 글, 책임 주체를 알 수 없는 사이트.',
    'citation.def.u':
      '아직 등급표에 없는 사이트로, 당분간 낮음과 같은 가중치로 계산합니다.',
    'citation.counting':
      '같은 URL은 한 번만, 같은 출처는 최대 5건까지 계산하며 출처가 너무 적은 기사는 높은 점수를 받을 수 없습니다.',
    'citation.caveat':
      '이 점수는 기사가 어떤 종류의 출처를 인용했는지를 보여 줄 뿐, 모든 문장이 검증되었다는 뜻은 아닙니다. 검증 상태는 기사 첫머리의 표시를 보세요.',
    'citation.rules': '전체 등급표',
    'citation.tag': '출처 등급',
    'curation.label': '문서 상태',
    'citation.none': '점수 없음',
    'citation.noneHint': '이 글에는 아직 점수를 매길 각주 출처가 없습니다',
  },
  es: {
    'nav.latest': 'Recientes',
    'latest.meta.title': 'Artículos recientes',
    'latest.meta.description':
      'Escritos recientemente por la IA y los colaboradores, del más nuevo al más antiguo.',
    'latest.eyebrow': 'RECIENTE',
    'latest.title': 'Artículos recientes',
    'latest.subtitle':
      'Escritos recientemente por la IA y los colaboradores, del más nuevo al más antiguo.',
    'latest.filterAll': 'Todo',
    'latest.empty': 'Nada por aquí todavía.',
    'latest.changelogCta':
      'Toda la actividad de actualización de la IA → Registro de cambios',
    'latest.railHeading': 'Lo más reciente',
    'latest.railViewAll': 'Ver todo lo reciente',
    'latest.exploreSub': 'Publicados recientemente',
    'latest.exploreSeeAll': 'Ver todo →',
    'latest.minRead': 'min',
    'latest.dayCount': 'artículos',
    'latest.today': 'Hoy',
    'curation.stage.incubating': 'En evolución',
    'curation.stage.verified': 'Curaduría exhaustiva',
    'curation.stage.standard': 'Artículo estándar',
    'curation.stage.incubating.unverified':
      'En evolución · Pendiente de verificación',
    'curation.stage.incubating.thin': 'En evolución · Pendiente de ampliación',
    'curation.notice.unverified.before':
      'Este artículo aún no ha completado la verificación punto por punto de Taiwan.md. Se puede leer en general, pero es posible que no se hayan comprobado todas las citas, fechas y cifras. Si ves algo dudoso, ',
    'curation.notice.thin.before':
      'Este artículo todavía es un esbozo y espera turno para una reescritura a fondo. Si sabes más o tienes fuentes o fotos, ',
    'curation.notice.cta': 'avísanos',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Verificado a fondo · Este artículo pasó por la investigación en profundidad y la verificación punto por punto de Taiwan.md',
    'latest.stageFilterLabel': 'Etapa',
    'latest.stageAll': 'Todas las etapas',
    'citation.label': 'Fuentes citadas',
    'citation.count': '{n}',
    'citation.high': 'Alta',
    'citation.mid': 'Media',
    'citation.low': 'Baja',
    'citation.unrated': 'Sin clasificar',
    'citation.score': 'Puntuación de fuentes',
    'citation.percentile': 'superior al {p}% de los artículos del sitio',
    'citation.how': 'Cómo se clasifican las fuentes',
    'citation.def.h':
      'Documentos originales, archivos y colecciones nacionales, institutos de investigación y revistas académicas.',
    'citation.def.m':
      'Medios y verificadores con una redacción identificable que publica correcciones, además del sitio oficial de la persona o entidad tratada.',
    'citation.def.l':
      'Blogs personales, reproducciones y sitios sin responsable visible.',
    'citation.def.u':
      'Sitios que aún no están en la tabla; por ahora pesan igual que Baja.',
    'citation.counting':
      'Cada URL cuenta una vez, cada fuente cuenta como máximo 5 veces y los artículos con muy pocas fuentes no pueden puntuar alto.',
    'citation.caveat':
      'Esta puntuación muestra qué tipo de fuentes cita el artículo. No significa que cada frase esté verificada; el estado de verificación aparece al inicio del artículo.',
    'citation.rules': 'Tabla completa',
    'citation.tag': 'Nivel de la fuente',
    'curation.label': 'Estado del artículo',
    'citation.none': 'Sin puntuar',
    'citation.noneHint':
      'Este artículo aún no tiene fuentes en notas al pie que puntuar',
  },
  fr: {
    'nav.latest': 'Récents',
    'latest.meta.title': 'Derniers articles',
    'latest.meta.description':
      'Récemment écrits par l’IA et les contributeurs, du plus récent au plus ancien.',
    'latest.eyebrow': 'RÉCENT',
    'latest.title': 'Derniers articles',
    'latest.subtitle':
      'Récemment écrits par l’IA et les contributeurs, du plus récent au plus ancien.',
    'latest.filterAll': 'Tout',
    'latest.empty': 'Rien pour le moment.',
    'latest.changelogCta':
      'Toute l’activité de mise à jour de l’IA → Journal des modifications',
    'latest.railHeading': 'Les plus récents',
    'latest.railViewAll': 'Voir tous les récents',
    'latest.exploreSub': 'Publiés récemment',
    'latest.exploreSeeAll': 'Voir tout →',
    'latest.minRead': 'min',
    'latest.dayCount': 'articles',
    'latest.today': 'Aujourd’hui',
    'curation.stage.incubating': 'En évolution',
    'curation.stage.verified': 'Curation approfondie',
    'curation.stage.standard': 'Article standard',
    'curation.stage.incubating.unverified':
      'En évolution · Vérification en attente',
    'curation.stage.incubating.thin': 'En évolution · Développement en attente',
    'curation.notice.unverified.before':
      "Cet article n'a pas encore terminé la vérification point par point de Taiwan.md. Il se lit globalement bien, mais les citations, dates et chiffres n'ont peut-être pas tous été vérifiés. Vous repérez quelque chose de douteux ? ",
    'curation.notice.thin.before':
      "Cet article n'est encore qu'une ébauche, en attente d'une réécriture approfondie. Vous en savez plus, ou vous avez des sources ou des photos ? ",
    'curation.notice.cta': 'Dites-le-nous',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Vérifié en profondeur · Cet article a suivi la recherche approfondie et la vérification point par point de Taiwan.md',
    'latest.stageFilterLabel': 'Étape',
    'latest.stageAll': 'Toutes les étapes',
    'citation.label': 'Sources citées',
    'citation.count': '{n}',
    'citation.high': 'Élevé',
    'citation.mid': 'Moyen',
    'citation.low': 'Faible',
    'citation.unrated': 'Non classé',
    'citation.score': 'Score des sources',
    'citation.percentile': 'supérieur à {p} % des articles du site',
    'citation.how': 'Comment les sources sont classées',
    'citation.def.h':
      'Documents originaux, archives et collections nationales, instituts de recherche et revues académiques.',
    'citation.def.m':
      "Médias et vérificateurs dotés d'une rédaction identifiée qui publie des rectificatifs, ainsi que le site officiel de la personne ou de l'entité concernée.",
    'citation.def.l':
      'Blogs personnels, reprises et sites sans responsable identifiable.',
    'citation.def.u':
      "Sites pas encore inscrits au tableau ; pour l'instant, ils comptent comme Faible.",
    'citation.counting':
      'Chaque URL compte une fois, une même source au plus 5 fois, et un article avec très peu de sources ne peut pas obtenir un score élevé.',
    'citation.caveat':
      'Ce score indique quels types de sources l’article cite. Il ne signifie pas que chaque phrase a été vérifiée ; l’état de vérification figure en tête de l’article.',
    'citation.rules': 'Tableau complet',
    'citation.tag': 'Niveau de la source',
    'curation.label': "État de l'article",
    'citation.none': 'Non noté',
    'citation.noneHint':
      "Cet article n'a pas encore de sources en notes de bas de page à évaluer",
  },
  vi: {
    'nav.latest': 'Bài viết mới nhất',
    'latest.meta.title': 'Bài viết mới nhất',
    'latest.meta.description':
      'Các bài viết mới hoàn thành của AI và cộng tác viên, được sắp xếp theo thời gian hoàn thành.',
    'latest.eyebrow': 'Khám phá theo trình tự thời gian',
    'latest.title': 'Bài viết mới nhất',
    'latest.subtitle':
      'Các bài viết mới hoàn thành của AI và cộng tác viên, được sắp xếp theo thời gian hoàn thành.',
    'latest.filterAll': 'Tất cả',
    'latest.empty': 'Hiện chưa có dữ liệu.',
    'latest.changelogCta':
      'Muốn xem toàn bộ hoạt động cập nhật của AI (biên dịch, sửa lỗi, cải tiến)? → Nhật ký cập nhật',
    'latest.railHeading': 'Mới nhất trên trang',
    'latest.railViewAll': 'Xem tất cả bài viết mới nhất',
    'latest.exploreSub': 'Các bài viết mới hoàn thành của AI và cộng tác viên',
    'latest.exploreSeeAll': 'Xem tất cả →',
    'latest.minRead': 'phút',
    'latest.dayCount': 'bài',
    'latest.today': 'Hôm nay',
    'curation.stage.incubating': 'Đang hoàn thiện',
    'curation.stage.verified': 'Đã thẩm định chuyên sâu',
    'curation.stage.standard': 'Bài viết chính thức',
    'curation.stage.incubating.unverified': 'Đang hoàn thiện · Chờ kiểm chứng',
    'curation.stage.incubating.thin': 'Đang hoàn thiện · Chờ bổ sung',
    'curation.notice.unverified.before':
      'Bài viết này chưa hoàn tất quy trình kiểm chứng từng chi tiết của Taiwan.md. Nhìn chung có thể đọc được, nhưng các trích dẫn, năm tháng và số liệu có thể chưa được đối chiếu hết. Nếu thấy chỗ nào đáng ngờ, hãy ',
    'curation.notice.thin.before':
      'Bài viết này mới chỉ có khung sườn, đang chờ đến lượt được viết lại chuyên sâu. Nếu bạn biết thêm hoặc có tư liệu, hình ảnh, hãy ',
    'curation.notice.cta': 'báo cho chúng tôi',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Đã kiểm chứng chuyên sâu · Bài viết này đã qua quy trình nghiên cứu chuyên sâu và kiểm chứng từng chi tiết của Taiwan.md',
    'latest.stageFilterLabel': 'Giai đoạn',
    'latest.stageAll': 'Tất cả giai đoạn',
    'citation.label': 'Nguồn trích dẫn',
    'citation.count': '{n}',
    'citation.high': 'Cao',
    'citation.mid': 'Trung bình',
    'citation.low': 'Thấp',
    'citation.unrated': 'Chưa xếp hạng',
    'citation.score': 'Điểm nguồn tham khảo',
    'citation.percentile': 'cao hơn {p}% bài viết trên trang',
    'citation.how': 'Cách xếp hạng nguồn',
    'citation.def.h':
      'Tài liệu gốc, cơ quan lưu trữ và sưu tập cấp quốc gia, viện nghiên cứu và tạp chí học thuật.',
    'citation.def.m':
      'Báo chí và tổ chức kiểm chứng có ban biên tập rõ ràng và có đính chính, cùng trang chính thức của chính đối tượng được viết.',
    'citation.def.l':
      'Blog cá nhân, bài đăng lại và trang không rõ ai chịu trách nhiệm.',
    'citation.def.u':
      'Trang chưa có trong bảng xếp hạng; tạm tính trọng số như mức Thấp.',
    'citation.counting':
      'Mỗi URL chỉ tính một lần, mỗi nguồn tính tối đa 5 lần, và bài có quá ít nguồn không thể đạt điểm cao.',
    'citation.caveat':
      'Điểm này cho biết bài viết trích dẫn những loại nguồn nào, không có nghĩa mọi câu đã được kiểm chứng; trạng thái kiểm chứng ghi ở đầu bài.',
    'citation.rules': 'Bảng xếp hạng đầy đủ',
    'citation.tag': 'Hạng nguồn',
    'curation.label': 'Trạng thái bài viết',
    'citation.none': 'Chưa chấm điểm',
    'citation.noneHint': 'Bài viết này chưa có nguồn chú thích để chấm điểm',
  },
  id: {
    'nav.latest': 'Artikel terbaru',
    'latest.meta.title': 'Artikel terbaru',
    'latest.meta.description':
      'Artikel terbaru dari AI dan kontributor, diurutkan berdasarkan waktu penyelesaian.',
    'latest.eyebrow': 'Jelajahi kronologi',
    'latest.title': 'Artikel terbaru',
    'latest.subtitle':
      'Artikel terbaru dari AI dan kontributor, diurutkan berdasarkan waktu penyelesaian.',
    'latest.filterAll': 'Semua',
    'latest.empty': 'Belum ada data saat ini.',
    'latest.changelogCta':
      'Ingin melihat seluruh aktivitas pembaruan AI (penerjemahan, perbaikan, evolusi)? → Log pembaruan',
    'latest.railHeading': 'Terbaru di situs',
    'latest.railViewAll': 'Lihat semua artikel terbaru',
    'latest.exploreSub': 'Artikel terbaru dari AI dan kontributor',
    'latest.exploreSeeAll': 'Lihat semua →',
    'latest.minRead': 'menit',
    'latest.dayCount': 'artikel',
    'latest.today': 'Hari ini',
    'curation.stage.incubating': 'Berkembang',
    'curation.stage.verified': 'Kurasi mendalam',
    'curation.stage.standard': 'Artikel resmi',
    'curation.stage.incubating.unverified':
      'Berkembang · Menunggu pemeriksaan fakta',
    'curation.stage.incubating.thin': 'Berkembang · Menunggu pengembangan',
    'curation.notice.unverified.before':
      'Artikel ini belum menyelesaikan pemeriksaan fakta butir demi butir di Taiwan.md. Secara umum bisa dibaca, tetapi kutipan, tahun, dan angka mungkin belum semuanya dicek. Menemukan yang meragukan? ',
    'curation.notice.thin.before':
      'Artikel ini masih berupa kerangka dan sedang mengantre untuk ditulis ulang secara mendalam. Tahu lebih banyak, atau punya sumber atau foto? ',
    'curation.notice.cta': 'Beri tahu kami',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Diperiksa mendalam · Artikel ini telah melalui riset mendalam dan pemeriksaan fakta butir demi butir di Taiwan.md',
    'latest.stageFilterLabel': 'Tahap',
    'latest.stageAll': 'Semua tahap',
    'citation.label': 'Sumber yang dikutip',
    'citation.count': '{n}',
    'citation.high': 'Tinggi',
    'citation.mid': 'Sedang',
    'citation.low': 'Rendah',
    'citation.unrated': 'Belum dinilai',
    'citation.score': 'Skor sumber',
    'citation.percentile': 'lebih tinggi dari {p}% artikel di situs ini',
    'citation.how': 'Cara sumber dinilai',
    'citation.def.h':
      'Dokumen asli, arsip dan koleksi nasional, lembaga riset, dan jurnal akademik.',
    'citation.def.m':
      'Media dan pemeriksa fakta dengan redaksi yang jelas dan memuat ralat, serta situs resmi pihak yang dibahas.',
    'citation.def.l':
      'Blog pribadi, unggahan ulang, dan situs tanpa penanggung jawab yang jelas.',
    'citation.def.u':
      'Situs yang belum masuk tabel penilaian; untuk sementara bobotnya sama dengan Rendah.',
    'citation.counting':
      'Setiap URL dihitung sekali, satu sumber paling banyak 5 kali, dan artikel dengan sangat sedikit sumber tidak bisa mendapat skor tinggi.',
    'citation.caveat':
      'Skor ini menunjukkan jenis sumber yang dikutip artikel, bukan bahwa setiap kalimat sudah diverifikasi; status pemeriksaan fakta ada di bagian atas artikel.',
    'citation.rules': 'Tabel lengkap',
    'citation.tag': 'Tingkat sumber',
    'curation.label': 'Status artikel',
    'citation.none': 'Belum dinilai',
    'citation.noneHint':
      'Artikel ini belum memiliki sumber catatan kaki untuk dinilai',
  },
  pt: {
    'nav.latest': 'Artigos mais recentes',
    'latest.meta.title': 'Artigos mais recentes',
    'latest.meta.description':
      'Conteúdos recém-produzidos pela IA e pelos colaboradores, ordenados pela data de conclusão.',
    'latest.eyebrow': 'Exploração cronológica',
    'latest.title': 'Artigos mais recentes',
    'latest.subtitle':
      'Conteúdos recém-produzidos pela IA e pelos colaboradores, ordenados pela data de conclusão.',
    'latest.filterAll': 'Todos',
    'latest.empty': 'Ainda não há dados.',
    'latest.changelogCta':
      'Quer ver todas as atividades de atualização da IA (traduções, correções e evolução)? → Registro de alterações',
    'latest.railHeading': 'Mais recentes no site',
    'latest.railViewAll': 'Ver todos os artigos mais recentes',
    'latest.exploreSub':
      'Conteúdos recém-produzidos pela IA e pelos colaboradores',
    'latest.exploreSeeAll': 'Ver tudo →',
    'latest.minRead': 'min',
    'latest.dayCount': 'artigos',
    'latest.today': 'Hoje',
    'curation.stage.incubating': 'Em evolução',
    'curation.stage.verified': 'Curadoria aprofundada',
    'curation.stage.standard': 'Artigo padrão',
    'curation.stage.incubating.unverified':
      'Em evolução · Aguardando verificação',
    'curation.stage.incubating.thin': 'Em evolução · Aguardando ampliação',
    'curation.notice.unverified.before':
      'Este artigo ainda não concluiu a verificação item por item do Taiwan.md. A leitura é boa no geral, mas citações, datas e números talvez não tenham sido todos conferidos. Viu algo duvidoso? ',
    'curation.notice.thin.before':
      'Este artigo ainda é um esboço e aguarda sua vez para uma reescrita aprofundada. Sabe mais, ou tem fontes ou fotos? ',
    'curation.notice.cta': 'Conte para nós',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Verificado a fundo · Este artigo passou pela pesquisa aprofundada e pela verificação item por item do Taiwan.md',
    'latest.stageFilterLabel': 'Estágio',
    'latest.stageAll': 'Todos os estágios',
    'citation.label': 'Fontes citadas',
    'citation.count': '{n}',
    'citation.high': 'Alta',
    'citation.mid': 'Média',
    'citation.low': 'Baixa',
    'citation.unrated': 'Sem classificação',
    'citation.score': 'Pontuação das fontes',
    'citation.percentile': 'acima de {p}% dos artigos do site',
    'citation.how': 'Como as fontes são classificadas',
    'citation.def.h':
      'Documentos originais, arquivos e acervos nacionais, institutos de pesquisa e periódicos acadêmicos.',
    'citation.def.m':
      'Veículos e checadores com redação identificada que publicam correções, além do site oficial da pessoa ou entidade tratada.',
    'citation.def.l':
      'Blogs pessoais, republicações e sites sem responsável visível.',
    'citation.def.u':
      'Sites que ainda não estão na tabela; por enquanto pesam como Baixa.',
    'citation.counting':
      'Cada URL conta uma vez, cada fonte no máximo 5 vezes, e artigos com pouquíssimas fontes não chegam a uma pontuação alta.',
    'citation.caveat':
      'Esta pontuação mostra que tipo de fonte o artigo cita. Não significa que cada frase foi verificada; o estado da checagem aparece no início do artigo.',
    'citation.rules': 'Tabela completa',
    'citation.tag': 'Nível da fonte',
    'curation.label': 'Estado do artigo',
    'citation.none': 'Sem pontuação',
    'citation.noneHint':
      'Este artigo ainda não tem fontes em notas de rodapé para pontuar',
  },
  hi: {
    'nav.latest': 'नवीनतम लेख',
    'latest.meta.title': 'नवीनतम लेख',
    'latest.meta.description':
      'AI और योगदानकर्ताओं द्वारा हाल में तैयार किए गए लेख, पूर्ण होने के समय के क्रम में।',
    'latest.eyebrow': 'कालक्रमिक अन्वेषण',
    'latest.title': 'नवीनतम लेख',
    'latest.subtitle':
      'AI और योगदानकर्ताओं द्वारा हाल में तैयार किए गए लेख, पूर्ण होने के समय के क्रम में।',
    'latest.filterAll': 'सभी',
    'latest.empty': 'फ़िलहाल कोई डेटा उपलब्ध नहीं है।',
    'latest.changelogCta':
      'AI की सभी अपडेट गतिविधियाँ (अनुवाद, सुधार, उन्नयन) देखना चाहते हैं? → बदलाव लॉग',
    'latest.railHeading': 'साइट पर नवीनतम',
    'latest.railViewAll': 'सभी नवीनतम लेख देखें',
    'latest.exploreSub': 'AI और योगदानकर्ताओं द्वारा हाल में तैयार किए गए',
    'latest.exploreSeeAll': 'सभी देखें →',
    'latest.minRead': 'मिनट',
    'latest.dayCount': 'लेख',
    'latest.today': 'आज',
    'curation.stage.incubating': 'विकासशील',
    'curation.stage.verified': 'गहन क्यूरेशन',
    'curation.stage.standard': 'मानक लेख',
    'curation.stage.incubating.unverified': 'विकासशील · तथ्य-जाँच बाकी',
    'curation.stage.incubating.thin': 'विकासशील · विस्तार बाकी',
    'curation.notice.unverified.before':
      'इस लेख की Taiwan.md द्वारा बिंदुवार तथ्य-जाँच अभी पूरी नहीं हुई है। यह कुल मिलाकर पढ़ने लायक है, लेकिन उद्धरण, वर्ष और आँकड़े शायद सभी जाँचे नहीं गए हैं। कुछ संदिग्ध दिखे तो ',
    'curation.notice.thin.before':
      'यह लेख अभी केवल ढाँचा है और गहन पुनर्लेखन की कतार में है। अगर आप और जानते हैं या आपके पास स्रोत या तस्वीरें हैं, तो ',
    'curation.notice.cta': 'हमें बताएँ',
    'curation.notice.after': '।',
    'curation.badge.verified':
      'गहन तथ्य-जाँच पूरी · यह लेख Taiwan.md के गहन शोध और बिंदुवार तथ्य-जाँच से गुज़रा है',
    'latest.stageFilterLabel': 'चरण',
    'latest.stageAll': 'सभी चरण',
    'citation.label': 'उद्धृत स्रोत',
    'citation.count': '{n}',
    'citation.high': 'उच्च',
    'citation.mid': 'मध्यम',
    'citation.low': 'निम्न',
    'citation.unrated': 'अवर्गीकृत',
    'citation.score': 'स्रोत गुणवत्ता अंक',
    'citation.percentile': 'इस साइट के {p}% लेखों से अधिक',
    'citation.how': 'स्रोतों का वर्गीकरण कैसे होता है',
    'citation.def.h':
      'मूल दस्तावेज़, राष्ट्रीय अभिलेखागार और संग्रह, शोध संस्थान और अकादमिक पत्रिकाएँ।',
    'citation.def.m':
      'नामित संपादकीय टीम वाले और सुधार प्रकाशित करने वाले मीडिया व तथ्य-जाँच संस्थान, साथ ही संबंधित व्यक्ति या संस्था की आधिकारिक साइट।',
    'citation.def.l':
      'निजी ब्लॉग, दोबारा पोस्ट की गई सामग्री और ऐसी साइटें जिनका ज़िम्मेदार स्पष्ट नहीं।',
    'citation.def.u':
      'वे साइटें जो अभी वर्गीकरण तालिका में नहीं हैं; फ़िलहाल इन्हें निम्न के बराबर गिना जाता है।',
    'citation.counting':
      'हर URL एक बार गिना जाता है, एक स्रोत अधिकतम 5 बार, और बहुत कम स्रोतों वाले लेख ऊँचे अंक नहीं पा सकते।',
    'citation.caveat':
      'यह अंक बताता है कि लेख किस तरह के स्रोत उद्धृत करता है; इसका अर्थ यह नहीं कि हर वाक्य जाँचा जा चुका है। तथ्य-जाँच की स्थिति लेख की शुरुआत में दिखती है।',
    'citation.rules': 'पूरी वर्गीकरण तालिका',
    'citation.tag': 'स्रोत स्तर',
    'curation.label': 'लेख की स्थिति',
    'citation.none': 'अंक नहीं',
    'citation.noneHint': 'इस लेख में अभी अंक देने लायक फ़ुटनोट स्रोत नहीं हैं',
  },
  ar: {
    'nav.latest': 'أحدث المقالات',
    'latest.meta.title': 'أحدث المقالات',
    'latest.meta.description':
      'أحدث ما كتبه الذكاء الاصطناعي والمساهمون، مرتبة حسب وقت الانتهاء.',
    'latest.eyebrow': 'استكشاف زمني',
    'latest.title': 'أحدث المقالات',
    'latest.subtitle':
      'أحدث ما كتبه الذكاء الاصطناعي والمساهمون، مرتبة حسب وقت الانتهاء.',
    'latest.filterAll': 'الكل',
    'latest.empty': 'لا توجد بيانات حاليًا.',
    'latest.changelogCta':
      'تريد الاطلاع على سجل التحديثات الكامل للذكاء الاصطناعي (الترجمة، الإصلاح، التطور)؟ → سجل التحديثات',
    'latest.railHeading': 'تصفح الأحدث',
    'latest.railViewAll': 'عرض جميع أحدث المقالات',
    'latest.exploreSub': 'أحدث ما كتبه الذكاء الاصطناعي والمساهمون',
    'latest.exploreSeeAll': 'عرض الكل →',
    'latest.minRead': 'دقيقة',
    'latest.dayCount': 'مقال',
    'latest.today': 'اليوم',
    'curation.stage.incubating': 'قيد التطور',
    'curation.stage.verified': 'تحرير معمّق',
    'curation.stage.standard': 'مقال قياسي',
    'curation.stage.incubating.unverified': 'قيد التطور · بانتظار التحقق',
    'curation.stage.incubating.thin': 'قيد التطور · بانتظار التوسيع',
    'curation.notice.unverified.before':
      'لم يُكمل هذا المقال بعدُ التحقق من الحقائق بندًا بندًا في Taiwan.md. يمكن قراءته عمومًا، لكن الاقتباسات والتواريخ والأرقام ربما لم تُراجَع كلها بعد. إن لاحظت شيئًا مريبًا، ',
    'curation.notice.thin.before':
      'هذا المقال ما زال هيكلًا أوليًا، وينتظر دوره لإعادة كتابة معمّقة. إن كنت تعرف المزيد أو لديك مصادر أو صور، ',
    'curation.notice.cta': 'أخبرنا',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'تم التحقق المعمّق · خضع هذا المقال للبحث المعمّق والتحقق من الحقائق بندًا بندًا في Taiwan.md',
    'latest.stageFilterLabel': 'المرحلة',
    'latest.stageAll': 'جميع المراحل',
    'citation.label': 'المصادر المستشهد بها',
    'citation.count': '{n}',
    'citation.high': 'مرتفع',
    'citation.mid': 'متوسط',
    'citation.low': 'منخفض',
    'citation.unrated': 'غير مصنف',
    'citation.score': 'مؤشر جودة المصادر',
    'citation.percentile': 'أعلى من {p}% من مقالات الموقع',
    'citation.how': 'كيف تُصنَّف المصادر',
    'citation.def.h':
      'الوثائق الأصلية، والأرشيفات والمجموعات الوطنية، ومعاهد البحث، والمجلات الأكاديمية.',
    'citation.def.m':
      'وسائل الإعلام وجهات تدقيق الحقائق التي لها هيئة تحرير معروفة وتنشر التصحيحات، إضافة إلى الموقع الرسمي للشخص أو الجهة موضوع المقال.',
    'citation.def.l':
      'المدونات الشخصية وإعادة النشر والمواقع التي لا يُعرف المسؤول عنها.',
    'citation.def.u':
      'مواقع لم تُدرج بعد في جدول التصنيف، وتُحتسب مؤقتًا بوزن المستوى المنخفض.',
    'citation.counting':
      'يُحتسب كل رابط مرة واحدة، والمصدر الواحد 5 مرات على الأكثر، ولا يمكن لمقال قليل المصادر أن يحصل على مؤشر مرتفع.',
    'citation.caveat':
      'يبيّن هذا المؤشر أنواع المصادر التي يستشهد بها المقال، ولا يعني أن كل جملة قد دُققت؛ تظهر حالة التدقيق في أعلى المقال.',
    'citation.rules': 'جدول التصنيف الكامل',
    'citation.tag': 'مستوى المصدر',
    'curation.label': 'حالة المقال',
    'citation.none': 'بلا تقييم',
    'citation.noneHint': 'لا توجد في هذا المقال بعد مصادر في الحواشي لتقييمها',
  },
  ru: {
    'nav.latest': 'Последние материалы',
    'latest.meta.title': 'Последние материалы',
    'latest.meta.description':
      'Недавно написанные материалы от ИИ и авторов, отсортированные по времени завершения.',
    'latest.eyebrow': 'Хронологическое исследование',
    'latest.title': 'Последние материалы',
    'latest.subtitle':
      'Недавно написанные материалы от ИИ и авторов, отсортированные по времени завершения.',
    'latest.filterAll': 'Все',
    'latest.empty': 'Данных пока нет.',
    'latest.changelogCta':
      'Хотите увидеть полную активность обновлений ИИ (переводы, исправления, эволюцию)? → Журнал изменений',
    'latest.railHeading': 'Свежие на платформе',
    'latest.railViewAll': 'Посмотреть все последние материалы',
    'latest.exploreSub': 'Недавно написанные материалы от ИИ и авторов',
    'latest.exploreSeeAll': 'Посмотреть все →',
    'latest.minRead': 'мин.',
    'latest.dayCount': 'статей',
    'latest.today': 'Сегодня',
    'curation.stage.incubating': 'В процессе',
    'curation.stage.verified': 'Углублённая проверка',
    'curation.stage.standard': 'Стандартная статья',
    'curation.stage.incubating.unverified': 'В процессе · Ждёт проверки фактов',
    'curation.stage.incubating.thin': 'В процессе · Ждёт дополнения',
    'curation.notice.unverified.before':
      'Эта статья ещё не прошла построчную проверку фактов Taiwan.md. В целом её можно читать, но цитаты, даты и цифры, возможно, проверены не все. Заметили что-то сомнительное? ',
    'curation.notice.thin.before':
      'Пока это лишь набросок статьи, который ждёт своей очереди на глубокую переработку. Знаете больше или у вас есть источники и фотографии? ',
    'curation.notice.cta': 'Сообщите нам',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Глубоко проверено · Статья прошла углублённое исследование и построчную проверку фактов Taiwan.md',
    'latest.stageFilterLabel': 'Этап',
    'latest.stageAll': 'Все этапы',
    'citation.label': 'Цитируемые источники',
    'citation.count': '{n}',
    'citation.high': 'Высокий',
    'citation.mid': 'Средний',
    'citation.low': 'Низкий',
    'citation.unrated': 'Без оценки',
    'citation.score': 'Оценка источников',
    'citation.percentile': 'выше, чем у {p}% статей сайта',
    'citation.how': 'Как оцениваются источники',
    'citation.def.h':
      'Первичные документы, национальные архивы и собрания, научные институты и академические журналы.',
    'citation.def.m':
      'СМИ и фактчекеры с указанной редакцией, публикующие исправления, а также официальный сайт самого героя статьи.',
    'citation.def.l':
      'Личные блоги, перепечатки и сайты без видимого ответственного.',
    'citation.def.u':
      'Сайты, которых ещё нет в таблице; пока они учитываются с весом уровня «Низкий».',
    'citation.counting':
      'Каждый URL учитывается один раз, один источник — не более 5 раз, а статья с очень малым числом источников не может получить высокую оценку.',
    'citation.caveat':
      'Оценка показывает, на какие типы источников ссылается статья. Она не означает, что каждое предложение проверено; статус проверки указан в начале статьи.',
    'citation.rules': 'Полная таблица',
    'citation.tag': 'Уровень источника',
    'curation.label': 'Статус статьи',
    'citation.none': 'Без оценки',
    'citation.noneHint':
      'В этой статье пока нет источников в сносках для оценки',
  },
  de: {
    'nav.latest': 'Neueste Artikel',
    'latest.meta.title': 'Neueste Artikel',
    'latest.meta.description':
      'Die neuesten Beiträge von KI und Mitwirkenden, nach Fertigstellungszeit sortiert.',
    'latest.eyebrow': 'Chronologische Erkundung',
    'latest.title': 'Neueste Artikel',
    'latest.subtitle':
      'Die neuesten Beiträge von KI und Mitwirkenden, nach Fertigstellungszeit sortiert.',
    'latest.filterAll': 'Alle',
    'latest.empty': 'Derzeit sind noch keine Daten verfügbar.',
    'latest.changelogCta':
      'Alle Aktualisierungen der KI ansehen (Übersetzungen, Korrekturen, Weiterentwicklungen)? → Änderungsprotokoll',
    'latest.railHeading': 'Neu auf der Website',
    'latest.railViewAll': 'Alle neuesten Artikel ansehen',
    'latest.exploreSub': 'Die neuesten Beiträge von KI und Mitwirkenden',
    'latest.exploreSeeAll': 'Alle ansehen →',
    'latest.minRead': 'Min.',
    'latest.dayCount': 'Artikel',
    'latest.today': 'Heute',
    'curation.stage.incubating': 'In Entwicklung',
    'curation.stage.verified': 'Vertieft kuratiert',
    'curation.stage.standard': 'Regulärer Artikel',
    'curation.stage.incubating.unverified':
      'In Entwicklung · Faktencheck ausstehend',
    'curation.stage.incubating.thin': 'In Entwicklung · Ausbau ausstehend',
    'curation.notice.unverified.before':
      'Dieser Artikel hat den Punkt-für-Punkt-Faktencheck von Taiwan.md noch nicht abgeschlossen. Er ist insgesamt gut lesbar, aber Zitate, Jahreszahlen und Zahlen sind womöglich noch nicht alle geprüft. Ist Ihnen etwas zweifelhaft? ',
    'curation.notice.thin.before':
      'Dieser Artikel ist bisher nur ein Gerüst und wartet auf eine gründliche Überarbeitung. Sie wissen mehr oder haben Quellen oder Fotos? ',
    'curation.notice.cta': 'Sagen Sie es uns',
    'curation.notice.after': '.',
    'curation.badge.verified':
      'Gründlich geprüft · Dieser Artikel hat die Tiefenrecherche und den Punkt-für-Punkt-Faktencheck von Taiwan.md durchlaufen',
    'latest.stageFilterLabel': 'Phase',
    'latest.stageAll': 'Alle Phasen',
    'citation.label': 'Zitierte Quellen',
    'citation.count': '{n}',
    'citation.high': 'Hoch',
    'citation.mid': 'Mittel',
    'citation.low': 'Niedrig',
    'citation.unrated': 'Nicht eingestuft',
    'citation.score': 'Quellenwert',
    'citation.percentile': 'höher als {p} % der Artikel auf dieser Website',
    'citation.how': 'Wie Quellen eingestuft werden',
    'citation.def.h':
      'Originaldokumente, nationale Archive und Sammlungen, Forschungsinstitute und Fachzeitschriften.',
    'citation.def.m':
      'Medien und Faktenchecker mit benannter Redaktion, die Korrekturen veröffentlichen, sowie die offizielle Website der behandelten Person oder Organisation.',
    'citation.def.l':
      'Private Blogs, Weiterverbreitungen und Websites ohne erkennbare Verantwortliche.',
    'citation.def.u':
      'Websites, die noch nicht in der Tabelle stehen; vorerst zählen sie wie Niedrig.',
    'citation.counting':
      'Jede URL zählt einmal, eine Quelle höchstens fünfmal, und Artikel mit sehr wenigen Quellen können keinen hohen Wert erreichen.',
    'citation.caveat':
      'Dieser Wert zeigt, welche Art von Quellen der Artikel zitiert. Er bedeutet nicht, dass jeder Satz geprüft wurde; der Prüfstatus steht am Anfang des Artikels.',
    'citation.rules': 'Vollständige Tabelle',
    'citation.tag': 'Quellenstufe',
    'curation.label': 'Artikelstatus',
    'citation.none': 'Nicht bewertet',
    'citation.noneHint':
      'Dieser Artikel hat noch keine Fußnotenquellen zum Bewerten',
  },
  'zh-TW': {
    'nav.latest': '最新文章',
    'latest.meta.title': '最新文章',
    'latest.meta.description': 'AI 與貢獻者最近寫好的，依完成時間排序。',
    'latest.eyebrow': '時序探索',
    'latest.title': '最新文章',
    'latest.subtitle': 'AI 與貢獻者最近寫好的，依完成時間排序。',
    'latest.filterAll': '全部',
    'latest.empty': '目前還沒有資料。',
    'latest.changelogCta':
      '想看 AI 完整的更新活動（翻譯、修補、進化）？→ 更新日誌',
    'latest.railHeading': '站上最新',
    'latest.railViewAll': '看全部最新文章',
    'latest.exploreSub': 'AI 與貢獻者最近寫好的',
    'latest.exploreSeeAll': '看全部 →',
    'latest.minRead': '分鐘',
    'latest.dayCount': '篇',
    'latest.today': '今天',
    'curation.stage.incubating': '進化中',
    'curation.stage.verified': '深度策展',
    'curation.stage.standard': '正式文章',
    'curation.stage.incubating.unverified': '進化中 · 待查證',
    'curation.stage.incubating.thin': '進化中 · 待擴寫',
    'curation.notice.unverified.before':
      '這篇還沒走完 Taiwan.md 的逐條事實查證。內容大致可讀，但引語、年份、數字可能還沒逐一核對。讀到可疑的地方，',
    'curation.notice.thin.before':
      '這篇目前只寫到骨架，還在排隊等深度改寫。你知道更多、手上有資料或照片，',
    'curation.notice.cta': '告訴我們',
    'curation.notice.after': '。',
    'curation.badge.verified':
      '已深度查證 · 這篇走過 Taiwan.md 的深度研究與逐項事實查證流程',
    'latest.stageFilterLabel': '階段',
    'latest.stageAll': '全部階段',
    'citation.label': '引用來源',
    'citation.count': '{n} 筆',
    'citation.high': '高',
    'citation.mid': '中',
    'citation.low': '低',
    'citation.unrated': '未分級',
    'citation.score': '專業引用分',
    'citation.percentile': '高於本站 {p}% 的文章',
    'citation.how': '分級怎麼看',
    'citation.def.h': '原始文件、國家級典藏、研究機構與學術期刊。',
    'citation.def.m':
      '有具名編輯台、會更正的媒體與查核機構，以及當事人自己的官方網站。',
    'citation.def.l': '個人部落格、轉貼，以及看不出誰負責的網站。',
    'citation.def.u': '分級表還沒收的網站，暫時照低的權重算。',
    'citation.counting':
      '同一個網址只算一次，同一個來源最多算 5 筆，來源太少的文章拿不到高分。',
    'citation.caveat':
      '這個分數看的是文章引用了哪一類來源，不代表每一句都已逐條查證；查證進度看文章開頭的標示。',
    'citation.rules': '完整分級表',
    'citation.tag': '來源等級',
    'curation.label': '文章狀態',
    'citation.none': '尚未計分',
    'citation.noneHint': '這篇還沒有可計分的腳註來源',
  },
};
