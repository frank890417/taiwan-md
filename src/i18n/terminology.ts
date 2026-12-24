/**
 * terminology.ts — 用語庫索引頁（/terminology 與 12 個 /{lang}/terminology）的介面文案。
 *
 * 2026-12-05 用語庫多語化第一期（#2172，reports/design-terminology-i18n-2026-12-05.md §三）：
 * 外語版原本是轉回中文頁的轉址頁，現在 13 語共用 src/templates/terminology-index.template.astro。
 *
 * 這裡只放介面字。台灣說法、中國說法本身是內容，原樣顯示中文；詞條說明的譯文是
 * 第二期的事，住 data/terminology/_i18n/{lang}.json，不進這張表。
 *
 * 寫法：
 *   - {n} {w} {terms} {sources} 是佔位，由 useTerminologyT() 的 vars 代入。
 *   - hero.stat.* 與 result.count 的 {n} 在模板裡會被包成 <strong>，所以語序由各語言決定
 *     （俄文、阿拉伯文的名詞要跟數字變格，改用「名詞：{n}」的寫法避開）。
 *   - 每個語言區塊的 key 要跟 'zh-TW' 一樣齊（check-ui-language 的 KEY_PARITY）。
 *     有幾個 key 目前只在中文頁用得到（hero.btn.*、expand.english、card.chinaPrefix 等），
 *     有幾個只在外語頁用得到（hero.notice、legend.summary、fork.*.desc、card.*Label 等），
 *     仍然 13 語都寫，免得哪天換頁面時掉回別的語言。
 *   - 各語言用詞照 docs/editorial/per-language/TRANSLATION-{lang}.md：台灣稱 Taiwan，
 *     中國稱 China（各語言的對應寫法），不用 Mainland、Chinese Taipei 這類說法。
 *     韓文照站上介面既有寫法用「대만」（指南寫 타이완 為 primary，但 ko 介面全站是 대만）。
 */
import { tx } from './overlay.ts';
import { getFallbackChain } from './utils';
import type { Lang } from '../types';

export const terminologyUI = {
  en: {
    'meta.title':
      'Taiwan and China terminology: different words for the same thing',
    'meta.description':
      '{terms} pairs of words that Taiwan and China use differently: the Taiwan usage, the China usage, where each came from and why they split. Compiled from {sources} sources.',
    'hero.title': '📖 Terminology Preservation',
    'hero.titleSub': 'How Taiwan and China say the same thing',
    'hero.intro1':
      'Taiwan and China often use different words for the same thing. This list sets the two usages side by side and explains where they parted.',
    'hero.intro2':
      'Languages borrow from each other all the time. We lay out the context; which words you keep is up to you.',
    'hero.notice':
      'The Chinese words are the entries themselves. Most explanations are still in Chinese for now and are marked “Original Chinese”; translations are on the way.',
    'hero.stat.terms': '{n} terms',
    'hero.stat.types': '{n} types of divergence',
    'hero.stat.sources': '{n} sources',
    'hero.btn.converter': '🔄 Terminology converter →',
    'hero.btn.forkGraph': '🌿 Language branch tree →',
    'hero.btn.quiz': '🗺️ Everyday words quiz →',
    'legend.summary': 'What do types A–F mean?',
    'filter.forkAria': 'Filter by type of divergence',
    'filter.all': 'All',
    'filter.toggle': 'Filter',
    'filter.subcatAria': 'Filter by subcategory',
    'filter.subcatAll': 'All categories',
    'fork.A': 'A Japanese legacy',
    'fork.B': 'B The 1949 split',
    'fork.C': 'C Internet era',
    'fork.D': 'D Taiwanese & Hakka roots',
    'fork.E': 'E Still diverging',
    'fork.F': 'F Same word, different feel',
    'fork.A.desc':
      'Completely different words on each side, usually Japanese vocabulary that stayed in Taiwan while China coined its own.',
    'fork.B.desc':
      'After 1949 Taiwan and China went separate ways, and the same idea grew different names.',
    'fork.C.desc':
      'New words from the internet era, which each side named in its own way.',
    'fork.D.desc':
      'Words rooted in Taiwanese, Hakka or Indigenous languages, with no local counterpart in China.',
    'fork.E.desc':
      'Words still drifting apart: each side understands the other’s version but prefers its own.',
    'fork.F.desc':
      'The same word on both sides, used in different situations and with a different feel.',
    'search.placeholder': 'Search terms…',
    'search.aria': 'Search terminology entries',
    'result.count': 'Matches: {n}',
    noResults: 'No terms match these filters.',
    'card.linkTitle': 'Terminology comparison and origin of “{w}”',
    'card.chinaPrefix': 'China: ',
    'card.hkPrefix': 'Hong Kong: ',
    'card.taiwanLabel': 'Taiwan usage',
    'card.chinaLabel': 'China usage',
    'card.hkLabel': 'Hong Kong usage',
    'card.gloss': 'Meaning',
    'card.zhOriginal': 'Original Chinese',
    'card.forkTreeTitle': 'Show the language branch tree',
    'card.forkTreeAria': 'Show the language branch tree for “{w}”',
    'card.expandAria': 'Expand the origin of {w}',
    'card.expandShow': 'Show origin',
    'card.expandHide': 'Hide',
    'expand.origin': 'Origin',
    'expand.taiwanPath': 'Path in Taiwan',
    'expand.chinaPath': 'Path in China',
    'expand.forkCause': 'Why they split',
    'expand.exceptions': 'Exceptions',
    'expand.sources': 'Sources',
    'expand.english': 'English:',
    'footer.github': '📂 Browse the term data on GitHub',
    'footer.contribute': '✏️ Contribute a term',
    'footer.article': '📝 The evolution of Taiwanese Mandarin',
    'footer.note':
      'The Terminology Preservation project keeps growing. Each entry records where the word came from and how it is used.',
    'popup.close': 'Close',
    'popup.origin': 'Origin',
    'popup.forkPoint': 'Fork point',
    'popup.sameWord': 'Same word, different feel',
    'popup.taiwan': '🇹🇼 Taiwan',
    'popup.china': '🇨🇳 China',
  },
  ja: {
    'meta.title': '台湾と中国の用語対照：同じものを指す違う言葉',
    'meta.description':
      '台湾と中国で言い方が異なる {terms} 組の言葉を収録。台湾での言い方、中国での言い方、それぞれの由来と分かれた理由を、{sources} 件の出典をもとにまとめています。',
    'hero.title': '📖 用語保存プロジェクト',
    'hero.titleSub': '台湾と中国、言葉の違い',
    'hero.intro1':
      '台湾と中国では、同じものを違う言葉で呼ぶことがよくあります。この一覧は両方の言い方を並べ、どこで分かれたのかを説明します。',
    'hero.intro2':
      '言語が互いに混ざり合うのはごく自然なことです。私たちは背景を示すだけで、どの言葉を残すかはあなたが決めてください。',
    'hero.notice':
      '見出しは中国語の単語そのものです。説明の多くはまだ中国語のままで、「中国語原文」と表示しています。翻訳は順次追加します。',
    'hero.stat.terms': '{n} 件の用語',
    'hero.stat.types': '{n} 種類の分岐',
    'hero.stat.sources': '{n} 件の出典',
    'hero.btn.converter': '🔄 用語変換ツール →',
    'hero.btn.forkGraph': '🌿 言語の系統樹 →',
    'hero.btn.quiz': '🗺️ 日常用語クイズ →',
    'legend.summary': 'A〜F の分類とは？',
    'filter.forkAria': '分岐の種類で絞り込む',
    'filter.all': 'すべて',
    'filter.toggle': '絞り込み',
    'filter.subcatAria': 'サブカテゴリで絞り込む',
    'filter.subcatAll': 'すべての分類',
    'fork.A': 'A 日本語の遺産',
    'fork.B': 'B 1949年の分岐',
    'fork.C': 'C ネット時代',
    'fork.D': 'D 台湾語・客家語の基層',
    'fork.E': 'E 分岐が進行中',
    'fork.F': 'F 同じ語、違う語感',
    'fork.A.desc':
      '台湾と中国でまったく違う言葉。多くは台湾に残った日本語由来の語で、中国は別の言葉を作りました。',
    'fork.B.desc':
      '1949年以降に台湾と中国が別々の道を歩み、同じ概念に別々の呼び名が育ちました。',
    'fork.C.desc':
      'ネット時代に生まれた新語で、それぞれが独自の言い方を作りました。',
    'fork.D.desc':
      '台湾語・客家語・原住民族の言語に根を持つ言葉で、中国には対応する土着の語がありません。',
    'fork.E.desc':
      'いまも分かれつつある言葉。互いの言い方は通じますが、好みが違います。',
    'fork.F.desc':
      '同じ言葉でも、台湾と中国で使う場面やニュアンスが異なります。',
    'search.placeholder': '用語を検索…',
    'search.aria': '用語の項目を検索',
    'result.count': '{n} 件',
    noResults: '条件に合う用語が見つかりません。',
    'card.linkTitle': '「{w}」の用語対照と由来',
    'card.chinaPrefix': '中国：',
    'card.hkPrefix': '香港：',
    'card.taiwanLabel': '台湾での言い方',
    'card.chinaLabel': '中国での言い方',
    'card.hkLabel': '香港での言い方',
    'card.gloss': '意味',
    'card.zhOriginal': '中国語原文',
    'card.forkTreeTitle': '言語の系統樹を見る',
    'card.forkTreeAria': '「{w}」の言語の系統樹を見る',
    'card.expandAria': '{w} の由来を開く',
    'card.expandShow': '由来を見る',
    'card.expandHide': '閉じる',
    'expand.origin': '語源',
    'expand.taiwanPath': '台湾での経緯',
    'expand.chinaPath': '中国での経緯',
    'expand.forkCause': '分かれた理由',
    'expand.exceptions': '例外',
    'expand.sources': '出典',
    'expand.english': '英語：',
    'footer.github': '📂 GitHub で用語データを見る',
    'footer.contribute': '✏️ 用語を投稿する',
    'footer.article': '📝 台湾華語の変遷',
    'footer.note':
      '用語保存プロジェクトは収録を続けています。各項目に語源の考証と使い方の目安を記しています。',
    'popup.close': '閉じる',
    'popup.origin': '語源',
    'popup.forkPoint': '分岐点',
    'popup.sameWord': '同じ語、違う語感',
    'popup.taiwan': '🇹🇼 台湾',
    'popup.china': '🇨🇳 中国',
  },
  ko: {
    'meta.title': '대만과 중국의 용어 대조: 같은 것을 가리키는 다른 말',
    'meta.description':
      '대만과 중국에서 다르게 쓰는 단어 {terms}쌍을 모았습니다. 대만에서의 표현, 중국에서의 표현, 각각의 유래와 갈라진 이유를 {sources}개 출처를 바탕으로 정리했습니다.',
    'hero.title': '📖 용어 보존 프로젝트',
    'hero.titleSub': '대만과 중국, 말의 차이',
    'hero.intro1':
      '대만과 중국은 같은 것을 다른 말로 부르는 경우가 많습니다. 이 목록은 두 표현을 나란히 놓고 어디서 갈라졌는지 설명합니다.',
    'hero.intro2':
      '언어가 서로 스며드는 것은 자연스러운 일입니다. 우리는 맥락을 펼쳐 보일 뿐, 어떤 말을 남길지는 당신이 정합니다.',
    'hero.notice':
      '표제어는 중국어 단어 그대로입니다. 설명은 아직 대부분 중국어이며 「중국어 원문」으로 표시해 두었습니다. 번역은 차례로 추가됩니다.',
    'hero.stat.terms': '{n}개 항목',
    'hero.stat.types': '{n}가지 분화 유형',
    'hero.stat.sources': '{n}개 출처',
    'hero.btn.converter': '🔄 용어 변환기 →',
    'hero.btn.forkGraph': '🌿 언어 계통수 →',
    'hero.btn.quiz': '🗺️ 일상 용어 퀴즈 →',
    'legend.summary': 'A~F 유형은 무슨 뜻인가요?',
    'filter.forkAria': '분화 유형으로 거르기',
    'filter.all': '전체',
    'filter.toggle': '필터',
    'filter.subcatAria': '하위 분류로 거르기',
    'filter.subcatAll': '전체 분류',
    'fork.A': 'A 일본어 유산',
    'fork.B': 'B 1949년 분화',
    'fork.C': 'C 인터넷 시대',
    'fork.D': 'D 대만어·하카어 기층',
    'fork.E': 'E 분화 진행 중',
    'fork.F': 'F 같은 말, 다른 어감',
    'fork.A.desc':
      '대만과 중국이 완전히 다른 말을 씁니다. 대부분 대만에 남은 일본어 어휘이고, 중국은 따로 새 말을 만들었습니다.',
    'fork.B.desc':
      '1949년 이후 대만과 중국이 갈라지면서 같은 개념에 서로 다른 이름이 생겼습니다.',
    'fork.C.desc':
      '인터넷 시대에 생긴 신조어로, 양쪽이 각자 자기 표현을 만들었습니다.',
    'fork.D.desc':
      '대만어·하카어·원주민 언어에 뿌리를 둔 말로, 중국에는 이에 해당하는 토착어가 없습니다.',
    'fork.E.desc':
      '지금도 갈라지고 있는 말입니다. 서로의 표현을 알아듣지만 선호가 다릅니다.',
    'fork.F.desc': '같은 단어라도 대만과 중국에서 쓰는 상황과 어감이 다릅니다.',
    'search.placeholder': '용어 검색…',
    'search.aria': '용어 항목 검색',
    'result.count': '{n}개 항목',
    noResults: '조건에 맞는 용어가 없습니다.',
    'card.linkTitle': '「{w}」의 용어 대조와 유래',
    'card.chinaPrefix': '중국: ',
    'card.hkPrefix': '홍콩: ',
    'card.taiwanLabel': '대만 표현',
    'card.chinaLabel': '중국 표현',
    'card.hkLabel': '홍콩 표현',
    'card.gloss': '뜻',
    'card.zhOriginal': '중국어 원문',
    'card.forkTreeTitle': '언어 계통수 보기',
    'card.forkTreeAria': '「{w}」의 언어 계통수 보기',
    'card.expandAria': '{w}의 유래 펼치기',
    'card.expandShow': '유래 보기',
    'card.expandHide': '접기',
    'expand.origin': '어원',
    'expand.taiwanPath': '대만에서의 경로',
    'expand.chinaPath': '중국에서의 경로',
    'expand.forkCause': '갈라진 이유',
    'expand.exceptions': '예외',
    'expand.sources': '출처',
    'expand.english': '영어:',
    'footer.github': '📂 GitHub에서 용어 데이터 보기',
    'footer.contribute': '✏️ 용어 기여하기',
    'footer.article': '📝 대만 화어의 변천',
    'footer.note':
      '용어 보존 프로젝트는 계속 수록 중입니다. 각 항목에 어원 고증과 사용 안내를 담았습니다.',
    'popup.close': '닫기',
    'popup.origin': '어원',
    'popup.forkPoint': '분기점',
    'popup.sameWord': '같은 말, 다른 어감',
    'popup.taiwan': '🇹🇼 대만',
    'popup.china': '🇨🇳 중국',
  },
  es: {
    'meta.title':
      'Terminología de Taiwán y China: palabras distintas para lo mismo',
    'meta.description':
      '{terms} pares de palabras que Taiwán y China usan de forma distinta: el uso en Taiwán, el uso en China, de dónde viene cada uno y por qué se separaron. Basado en {sources} fuentes.',
    'hero.title': '📖 Preservación terminológica',
    'hero.titleSub': 'Cómo dicen lo mismo Taiwán y China',
    'hero.intro1':
      'Taiwán y China suelen usar palabras distintas para la misma cosa. Esta lista pone los dos usos lado a lado y explica dónde se separaron.',
    'hero.intro2':
      'Que las lenguas se influyan entre sí es lo normal. Nosotros exponemos el contexto; qué palabras conservar lo decides tú.',
    'hero.notice':
      'Las palabras en chino son las propias entradas. Por ahora, la mayoría de las explicaciones siguen en chino y llevan la marca «Original en chino»; las traducciones irán llegando.',
    'hero.stat.terms': '{n} términos',
    'hero.stat.types': '{n} tipos de divergencia',
    'hero.stat.sources': '{n} fuentes',
    'hero.btn.converter': '🔄 Conversor de terminología →',
    'hero.btn.forkGraph': '🌿 Árbol de ramas lingüísticas →',
    'hero.btn.quiz': '🗺️ Test de palabras cotidianas →',
    'legend.summary': '¿Qué significan los tipos A–F?',
    'filter.forkAria': 'Filtrar por tipo de divergencia',
    'filter.all': 'Todos',
    'filter.toggle': 'Filtrar',
    'filter.subcatAria': 'Filtrar por subcategoría',
    'filter.subcatAll': 'Todas las categorías',
    'fork.A': 'A Herencia japonesa',
    'fork.B': 'B Separación de 1949',
    'fork.C': 'C Era de internet',
    'fork.D': 'D Raíz taiwanesa y hakka',
    'fork.E': 'E Divergencia en curso',
    'fork.F': 'F Misma palabra, otro matiz',
    'fork.A.desc':
      'Palabras totalmente distintas a cada lado; casi siempre vocabulario japonés que quedó en Taiwán mientras China creó el suyo.',
    'fork.B.desc':
      'Tras 1949, Taiwán y China siguieron caminos separados y un mismo concepto acabó con nombres distintos.',
    'fork.C.desc':
      'Palabras nuevas de la era de internet, que cada lado bautizó a su manera.',
    'fork.D.desc':
      'Palabras con raíz en el taiwanés, el hakka o las lenguas indígenas, sin equivalente local en China.',
    'fork.E.desc':
      'Palabras que aún se están separando: cada lado entiende la forma del otro, pero prefiere la suya.',
    'fork.F.desc':
      'La misma palabra a ambos lados, pero se usa en situaciones distintas y con otro matiz.',
    'search.placeholder': 'Buscar términos…',
    'search.aria': 'Buscar entradas de terminología',
    'result.count': 'Resultados: {n}',
    noResults: 'Ningún término coincide con estos filtros.',
    'card.linkTitle': 'Comparación terminológica y origen de «{w}»',
    'card.chinaPrefix': 'China: ',
    'card.hkPrefix': 'Hong Kong: ',
    'card.taiwanLabel': 'Uso en Taiwán',
    'card.chinaLabel': 'Uso en China',
    'card.hkLabel': 'Uso en Hong Kong',
    'card.gloss': 'Significado',
    'card.zhOriginal': 'Original en chino',
    'card.forkTreeTitle': 'Ver el árbol de ramas lingüísticas',
    'card.forkTreeAria': 'Ver el árbol de ramas lingüísticas de «{w}»',
    'card.expandAria': 'Desplegar el origen de {w}',
    'card.expandShow': 'Ver origen',
    'card.expandHide': 'Ocultar',
    'expand.origin': 'Origen',
    'expand.taiwanPath': 'Trayectoria en Taiwán',
    'expand.chinaPath': 'Trayectoria en China',
    'expand.forkCause': 'Por qué se separaron',
    'expand.exceptions': 'Excepciones',
    'expand.sources': 'Fuentes',
    'expand.english': 'Inglés:',
    'footer.github': '📂 Ver los datos de los términos en GitHub',
    'footer.contribute': '✏️ Aportar un término',
    'footer.article': '📝 La evolución del mandarín de Taiwán',
    'footer.note':
      'El proyecto de preservación terminológica sigue creciendo. Cada entrada recoge el origen de la palabra y cómo se usa.',
    'popup.close': 'Cerrar',
    'popup.origin': 'Origen',
    'popup.forkPoint': 'Punto de separación',
    'popup.sameWord': 'Misma palabra, otro matiz',
    'popup.taiwan': '🇹🇼 Taiwán',
    'popup.china': '🇨🇳 China',
  },
  fr: {
    'meta.title':
      'Terminologie Taïwan–Chine : des mots différents pour la même chose',
    'meta.description':
      '{terms} paires de mots que Taïwan et la Chine emploient différemment : l’usage à Taïwan, l’usage en Chine, l’origine de chacun et la raison de leur séparation. D’après {sources} sources.',
    'hero.title': '📖 Préservation terminologique',
    'hero.titleSub': 'Comment Taïwan et la Chine disent la même chose',
    'hero.intro1':
      'Taïwan et la Chine emploient souvent des mots différents pour la même chose. Cette liste met les deux usages côte à côte et explique où ils se sont séparés.',
    'hero.intro2':
      'Que les langues s’influencent les unes les autres est la norme. Nous exposons le contexte ; à vous de choisir les mots que vous gardez.',
    'hero.notice':
      'Les mots chinois sont les entrées elles-mêmes. Pour l’instant, la plupart des explications restent en chinois et portent la mention « Original chinois » ; les traductions arrivent progressivement.',
    'hero.stat.terms': '{n} termes',
    'hero.stat.types': '{n} types de divergence',
    'hero.stat.sources': '{n} sources',
    'hero.btn.converter': '🔄 Convertisseur de terminologie →',
    'hero.btn.forkGraph': '🌿 Arbre des branches linguistiques →',
    'hero.btn.quiz': '🗺️ Quiz des mots du quotidien →',
    'legend.summary': 'Que signifient les types A à F ?',
    'filter.forkAria': 'Filtrer par type de divergence',
    'filter.all': 'Tous',
    'filter.toggle': 'Filtrer',
    'filter.subcatAria': 'Filtrer par sous-catégorie',
    'filter.subcatAll': 'Toutes les catégories',
    'fork.A': 'A Héritage japonais',
    'fork.B': 'B Séparation de 1949',
    'fork.C': 'C Ère d’internet',
    'fork.D': 'D Fond taïwanais et hakka',
    'fork.E': 'E Divergence en cours',
    'fork.F': 'F Même mot, autre nuance',
    'fork.A.desc':
      'Des mots totalement différents de part et d’autre, le plus souvent un vocabulaire japonais resté à Taïwan, tandis que la Chine a forgé le sien.',
    'fork.B.desc':
      'Après 1949, Taïwan et la Chine ont suivi des chemins séparés, et un même concept a pris des noms différents.',
    'fork.C.desc':
      'Des mots nés à l’ère d’internet, que chaque côté a nommés à sa façon.',
    'fork.D.desc':
      'Des mots enracinés dans le taïwanais, le hakka ou les langues autochtones, sans équivalent local en Chine.',
    'fork.E.desc':
      'Des mots qui continuent de s’éloigner : chacun comprend la forme de l’autre, mais préfère la sienne.',
    'fork.F.desc':
      'Le même mot des deux côtés, employé dans d’autres situations et avec une autre nuance.',
    'search.placeholder': 'Rechercher un terme…',
    'search.aria': 'Rechercher dans les entrées terminologiques',
    'result.count': 'Résultats : {n}',
    noResults: 'Aucun terme ne correspond à ces filtres.',
    'card.linkTitle': 'Comparaison terminologique et origine de « {w} »',
    'card.chinaPrefix': 'Chine : ',
    'card.hkPrefix': 'Hong Kong : ',
    'card.taiwanLabel': 'Usage à Taïwan',
    'card.chinaLabel': 'Usage en Chine',
    'card.hkLabel': 'Usage à Hong Kong',
    'card.gloss': 'Sens',
    'card.zhOriginal': 'Original chinois',
    'card.forkTreeTitle': 'Voir l’arbre des branches linguistiques',
    'card.forkTreeAria': 'Voir l’arbre des branches linguistiques de « {w} »',
    'card.expandAria': 'Déplier l’origine de {w}',
    'card.expandShow': 'Voir l’origine',
    'card.expandHide': 'Replier',
    'expand.origin': 'Origine',
    'expand.taiwanPath': 'Parcours à Taïwan',
    'expand.chinaPath': 'Parcours en Chine',
    'expand.forkCause': 'Pourquoi ils ont divergé',
    'expand.exceptions': 'Exceptions',
    'expand.sources': 'Sources',
    'expand.english': 'Anglais :',
    'footer.github': '📂 Parcourir les données des termes sur GitHub',
    'footer.contribute': '✏️ Proposer un terme',
    'footer.article': '📝 L’évolution du mandarin de Taïwan',
    'footer.note':
      'Le projet de préservation terminologique continue de s’enrichir. Chaque entrée retrace l’origine du mot et son usage.',
    'popup.close': 'Fermer',
    'popup.origin': 'Origine',
    'popup.forkPoint': 'Point de séparation',
    'popup.sameWord': 'Même mot, autre nuance',
    'popup.taiwan': '🇹🇼 Taïwan',
    'popup.china': '🇨🇳 Chine',
  },
  vi: {
    'meta.title':
      'Thuật ngữ Đài Loan và Trung Quốc: những từ khác nhau cho cùng một điều',
    'meta.description':
      '{terms} cặp từ mà Đài Loan và Trung Quốc dùng khác nhau: cách nói ở Đài Loan, cách nói ở Trung Quốc, nguồn gốc của mỗi bên và lý do chúng tách ra. Tổng hợp từ {sources} nguồn.',
    'hero.title': '📖 Bảo tồn thuật ngữ',
    'hero.titleSub': 'Đài Loan và Trung Quốc nói cùng một điều ra sao',
    'hero.intro1':
      'Đài Loan và Trung Quốc thường dùng những từ khác nhau cho cùng một sự vật. Danh sách này đặt hai cách nói cạnh nhau và giải thích chúng tách ra từ đâu.',
    'hero.intro2':
      'Các ngôn ngữ thấm vào nhau là chuyện bình thường. Chúng tôi trình bày bối cảnh; giữ lại từ nào là do bạn quyết định.',
    'hero.notice':
      'Các từ tiếng Trung chính là mục từ. Hiện phần lớn lời giải thích vẫn bằng tiếng Trung và được đánh dấu “Nguyên văn tiếng Trung”; bản dịch sẽ được bổ sung dần.',
    'hero.stat.terms': '{n} mục từ',
    'hero.stat.types': '{n} kiểu phân nhánh',
    'hero.stat.sources': '{n} nguồn',
    'hero.btn.converter': '🔄 Công cụ chuyển đổi thuật ngữ →',
    'hero.btn.forkGraph': '🌿 Cây phân nhánh ngôn ngữ →',
    'hero.btn.quiz': '🗺️ Trắc nghiệm từ ngữ thường ngày →',
    'legend.summary': 'Các kiểu A–F nghĩa là gì?',
    'filter.forkAria': 'Lọc theo kiểu phân nhánh',
    'filter.all': 'Tất cả',
    'filter.toggle': 'Bộ lọc',
    'filter.subcatAria': 'Lọc theo tiểu mục',
    'filter.subcatAll': 'Tất cả danh mục',
    'fork.A': 'A Di sản tiếng Nhật',
    'fork.B': 'B Chia tách năm 1949',
    'fork.C': 'C Thời đại internet',
    'fork.D': 'D Gốc tiếng Đài và tiếng Khách Gia',
    'fork.E': 'E Đang phân nhánh',
    'fork.F': 'F Cùng từ, khác sắc thái',
    'fork.A.desc':
      'Hai bên dùng từ hoàn toàn khác nhau; phần lớn là từ vựng tiếng Nhật còn lại ở Đài Loan, trong khi Trung Quốc tự tạo từ riêng.',
    'fork.B.desc':
      'Sau năm 1949, Đài Loan và Trung Quốc đi theo hai con đường riêng, và cùng một khái niệm có những tên gọi khác nhau.',
    'fork.C.desc':
      'Từ mới của thời đại internet, mỗi bên tự đặt cách gọi riêng.',
    'fork.D.desc':
      'Từ có gốc từ tiếng Đài, tiếng Khách Gia hoặc ngôn ngữ của người bản địa, không có từ địa phương tương ứng ở Trung Quốc.',
    'fork.E.desc':
      'Những từ vẫn đang tách xa nhau: hai bên hiểu cách nói của nhau nhưng mỗi bên chuộng cách của mình.',
    'fork.F.desc':
      'Cùng một từ ở cả hai bên, nhưng dùng trong hoàn cảnh khác và mang sắc thái khác.',
    'search.placeholder': 'Tìm thuật ngữ…',
    'search.aria': 'Tìm trong các mục thuật ngữ',
    'result.count': '{n} mục từ',
    noResults: 'Không có thuật ngữ nào khớp với bộ lọc này.',
    'card.linkTitle': 'Đối chiếu thuật ngữ và nguồn gốc của “{w}”',
    'card.chinaPrefix': 'Trung Quốc: ',
    'card.hkPrefix': 'Hồng Kông: ',
    'card.taiwanLabel': 'Cách nói ở Đài Loan',
    'card.chinaLabel': 'Cách nói ở Trung Quốc',
    'card.hkLabel': 'Cách nói ở Hồng Kông',
    'card.gloss': 'Nghĩa',
    'card.zhOriginal': 'Nguyên văn tiếng Trung',
    'card.forkTreeTitle': 'Xem cây phân nhánh ngôn ngữ',
    'card.forkTreeAria': 'Xem cây phân nhánh ngôn ngữ của “{w}”',
    'card.expandAria': 'Mở nguồn gốc của {w}',
    'card.expandShow': 'Xem nguồn gốc',
    'card.expandHide': 'Thu gọn',
    'expand.origin': 'Nguồn gốc',
    'expand.taiwanPath': 'Con đường ở Đài Loan',
    'expand.chinaPath': 'Con đường ở Trung Quốc',
    'expand.forkCause': 'Vì sao tách ra',
    'expand.exceptions': 'Ngoại lệ',
    'expand.sources': 'Nguồn',
    'expand.english': 'Tiếng Anh:',
    'footer.github': '📂 Xem dữ liệu thuật ngữ trên GitHub',
    'footer.contribute': '✏️ Đóng góp thuật ngữ',
    'footer.article': '📝 Sự biến đổi của tiếng Quan Thoại Đài Loan',
    'footer.note':
      'Dự án bảo tồn thuật ngữ vẫn đang tiếp tục thu thập. Mỗi mục từ ghi lại nguồn gốc của từ và cách dùng.',
    'popup.close': 'Đóng',
    'popup.origin': 'Nguồn gốc',
    'popup.forkPoint': 'Điểm phân nhánh',
    'popup.sameWord': 'Cùng từ, khác sắc thái',
    'popup.taiwan': '🇹🇼 Đài Loan',
    'popup.china': '🇨🇳 Trung Quốc',
  },
  id: {
    'meta.title':
      'Terminologi Taiwan dan Tiongkok: kata berbeda untuk hal yang sama',
    'meta.description':
      '{terms} pasang kata yang dipakai secara berbeda oleh Taiwan dan Tiongkok: penggunaan di Taiwan, penggunaan di Tiongkok, asal-usul masing-masing, dan alasan keduanya berpisah. Disusun dari {sources} sumber.',
    'hero.title': '📖 Pelestarian Terminologi',
    'hero.titleSub': 'Cara Taiwan dan Tiongkok menyebut hal yang sama',
    'hero.intro1':
      'Taiwan dan Tiongkok sering memakai kata yang berbeda untuk hal yang sama. Daftar ini menjajarkan kedua penggunaan itu dan menjelaskan di mana keduanya berpisah.',
    'hero.intro2':
      'Bahasa saling memengaruhi itu hal biasa. Kami memaparkan konteksnya; kata mana yang Anda pakai, Anda sendiri yang memutuskan.',
    'hero.notice':
      'Kata-kata dalam bahasa Mandarin adalah entri itu sendiri. Untuk sementara sebagian besar penjelasan masih berbahasa Mandarin dan diberi tanda “Teks asli Mandarin”; terjemahannya akan menyusul.',
    'hero.stat.terms': '{n} istilah',
    'hero.stat.types': '{n} jenis perbedaan',
    'hero.stat.sources': '{n} sumber',
    'hero.btn.converter': '🔄 Pengonversi Istilah →',
    'hero.btn.forkGraph': '🌿 Pohon cabang bahasa →',
    'hero.btn.quiz': '🗺️ Kuis kata sehari-hari →',
    'legend.summary': 'Apa arti jenis A–F?',
    'filter.forkAria': 'Saring menurut jenis perbedaan',
    'filter.all': 'Semua',
    'filter.toggle': 'Saring',
    'filter.subcatAria': 'Saring menurut subkategori',
    'filter.subcatAll': 'Semua kategori',
    'fork.A': 'A Warisan bahasa Jepang',
    'fork.B': 'B Perpisahan 1949',
    'fork.C': 'C Era internet',
    'fork.D': 'D Akar bahasa Taiwan dan Hakka',
    'fork.E': 'E Masih berpisah',
    'fork.F': 'F Kata sama, nuansa beda',
    'fork.A.desc':
      'Kata yang sama sekali berbeda di kedua pihak, biasanya kosakata Jepang yang bertahan di Taiwan, sementara Tiongkok membuat katanya sendiri.',
    'fork.B.desc':
      'Setelah 1949 Taiwan dan Tiongkok menempuh jalan masing-masing, dan konsep yang sama mendapat nama yang berbeda.',
    'fork.C.desc':
      'Kata baru dari era internet yang dinamai masing-masing pihak dengan caranya sendiri.',
    'fork.D.desc':
      'Kata yang berakar pada bahasa Taiwan, Hakka, atau bahasa masyarakat adat, tanpa padanan lokal di Tiongkok.',
    'fork.E.desc':
      'Kata yang masih terus menjauh: kedua pihak memahami bentuk pihak lain, tetapi lebih suka bentuknya sendiri.',
    'fork.F.desc':
      'Kata yang sama di kedua pihak, tetapi dipakai dalam situasi berbeda dan dengan nuansa berbeda.',
    'search.placeholder': 'Cari istilah…',
    'search.aria': 'Cari entri terminologi',
    'result.count': '{n} istilah',
    noResults: 'Tidak ada istilah yang cocok dengan saringan ini.',
    'card.linkTitle': 'Perbandingan istilah dan asal-usul “{w}”',
    'card.chinaPrefix': 'Tiongkok: ',
    'card.hkPrefix': 'Hong Kong: ',
    'card.taiwanLabel': 'Penggunaan di Taiwan',
    'card.chinaLabel': 'Penggunaan di Tiongkok',
    'card.hkLabel': 'Penggunaan di Hong Kong',
    'card.gloss': 'Makna',
    'card.zhOriginal': 'Teks asli Mandarin',
    'card.forkTreeTitle': 'Lihat pohon cabang bahasa',
    'card.forkTreeAria': 'Lihat pohon cabang bahasa untuk “{w}”',
    'card.expandAria': 'Buka asal-usul {w}',
    'card.expandShow': 'Lihat asal-usul',
    'card.expandHide': 'Tutup',
    'expand.origin': 'Asal-usul',
    'expand.taiwanPath': 'Jalur di Taiwan',
    'expand.chinaPath': 'Jalur di Tiongkok',
    'expand.forkCause': 'Alasan berpisah',
    'expand.exceptions': 'Pengecualian',
    'expand.sources': 'Sumber',
    'expand.english': 'Bahasa Inggris:',
    'footer.github': '📂 Jelajahi data istilah di GitHub',
    'footer.contribute': '✏️ Sumbangkan istilah',
    'footer.article': '📝 Evolusi bahasa Mandarin Taiwan',
    'footer.note':
      'Proyek Pelestarian Terminologi terus bertambah. Setiap entri mencatat asal-usul kata dan cara pemakaiannya.',
    'popup.close': 'Tutup',
    'popup.origin': 'Asal-usul',
    'popup.forkPoint': 'Titik perpisahan',
    'popup.sameWord': 'Kata sama, nuansa beda',
    'popup.taiwan': '🇹🇼 Taiwan',
    'popup.china': '🇨🇳 Tiongkok',
  },
  pt: {
    'meta.title':
      'Terminologia de Taiwan e da China: palavras diferentes para a mesma coisa',
    'meta.description':
      '{terms} pares de palavras que Taiwan e a China usam de forma diferente: o uso em Taiwan, o uso na China, a origem de cada um e por que se separaram. Com base em {sources} fontes.',
    'hero.title': '📖 Preservação terminológica',
    'hero.titleSub': 'Como Taiwan e a China dizem a mesma coisa',
    'hero.intro1':
      'Taiwan e a China costumam usar palavras diferentes para a mesma coisa. Esta lista põe os dois usos lado a lado e explica onde eles se separaram.',
    'hero.intro2':
      'É normal que as línguas se influenciem. Nós mostramos o contexto; quais palavras manter é você quem decide.',
    'hero.notice':
      'As palavras em chinês são as próprias entradas. Por enquanto, a maioria das explicações continua em chinês e traz a marca “Original em chinês”; as traduções virão aos poucos.',
    'hero.stat.terms': '{n} termos',
    'hero.stat.types': '{n} tipos de divergência',
    'hero.stat.sources': '{n} fontes',
    'hero.btn.converter': '🔄 Conversor de terminologia →',
    'hero.btn.forkGraph': '🌿 Árvore de ramos linguísticos →',
    'hero.btn.quiz': '🗺️ Quiz de palavras do dia a dia →',
    'legend.summary': 'O que significam os tipos A–F?',
    'filter.forkAria': 'Filtrar por tipo de divergência',
    'filter.all': 'Todos',
    'filter.toggle': 'Filtrar',
    'filter.subcatAria': 'Filtrar por subcategoria',
    'filter.subcatAll': 'Todas as categorias',
    'fork.A': 'A Herança japonesa',
    'fork.B': 'B Separação de 1949',
    'fork.C': 'C Era da internet',
    'fork.D': 'D Raiz taiwanesa e hakka',
    'fork.E': 'E Divergência em curso',
    'fork.F': 'F Mesma palavra, outro tom',
    'fork.A.desc':
      'Palavras totalmente diferentes de cada lado; quase sempre vocabulário japonês que ficou em Taiwan enquanto a China criou o seu.',
    'fork.B.desc':
      'Depois de 1949, Taiwan e a China seguiram caminhos separados e o mesmo conceito ganhou nomes diferentes.',
    'fork.C.desc':
      'Palavras novas da era da internet, que cada lado batizou à sua maneira.',
    'fork.D.desc':
      'Palavras com raiz no taiwanês, no hakka ou nas línguas indígenas, sem equivalente local na China.',
    'fork.E.desc':
      'Palavras que ainda estão se afastando: cada lado entende a forma do outro, mas prefere a sua.',
    'fork.F.desc':
      'A mesma palavra dos dois lados, usada em situações diferentes e com outro tom.',
    'search.placeholder': 'Buscar termos…',
    'search.aria': 'Buscar nas entradas de terminologia',
    'result.count': 'Resultados: {n}',
    noResults: 'Nenhum termo corresponde a estes filtros.',
    'card.linkTitle': 'Comparação terminológica e origem de “{w}”',
    'card.chinaPrefix': 'China: ',
    'card.hkPrefix': 'Hong Kong: ',
    'card.taiwanLabel': 'Uso em Taiwan',
    'card.chinaLabel': 'Uso na China',
    'card.hkLabel': 'Uso em Hong Kong',
    'card.gloss': 'Significado',
    'card.zhOriginal': 'Original em chinês',
    'card.forkTreeTitle': 'Ver a árvore de ramos linguísticos',
    'card.forkTreeAria': 'Ver a árvore de ramos linguísticos de “{w}”',
    'card.expandAria': 'Abrir a origem de {w}',
    'card.expandShow': 'Ver origem',
    'card.expandHide': 'Recolher',
    'expand.origin': 'Origem',
    'expand.taiwanPath': 'Trajetória em Taiwan',
    'expand.chinaPath': 'Trajetória na China',
    'expand.forkCause': 'Por que se separaram',
    'expand.exceptions': 'Exceções',
    'expand.sources': 'Fontes',
    'expand.english': 'Inglês:',
    'footer.github': '📂 Ver os dados dos termos no GitHub',
    'footer.contribute': '✏️ Contribuir com um termo',
    'footer.article': '📝 A evolução do mandarim de Taiwan',
    'footer.note':
      'O projeto de preservação terminológica continua crescendo. Cada entrada registra a origem da palavra e como ela é usada.',
    'popup.close': 'Fechar',
    'popup.origin': 'Origem',
    'popup.forkPoint': 'Ponto de separação',
    'popup.sameWord': 'Mesma palavra, outro tom',
    'popup.taiwan': '🇹🇼 Taiwan',
    'popup.china': '🇨🇳 China',
  },
  hi: {
    'meta.title': 'ताइवान और चीन की शब्दावली: एक ही चीज़ के लिए अलग शब्द',
    'meta.description':
      'ऐसे {terms} शब्द-युग्म जिन्हें ताइवान और चीन अलग-अलग तरह से इस्तेमाल करते हैं: ताइवान का प्रयोग, चीन का प्रयोग, दोनों का मूल और वे अलग क्यों हुए। {sources} स्रोतों के आधार पर।',
    'hero.title': '📖 शब्दावली संरक्षण',
    'hero.titleSub': 'ताइवान और चीन एक ही बात कैसे कहते हैं',
    'hero.intro1':
      'ताइवान और चीन अक्सर एक ही चीज़ के लिए अलग शब्दों का इस्तेमाल करते हैं। यह सूची दोनों प्रयोगों को साथ-साथ रखती है और बताती है कि वे कहाँ से अलग हुए।',
    'hero.intro2':
      'भाषाओं का एक-दूसरे में घुलना-मिलना स्वाभाविक है। हम संदर्भ सामने रखते हैं; कौन-से शब्द अपनाने हैं, यह आप तय करें।',
    'hero.notice':
      'चीनी शब्द ही प्रविष्टियाँ हैं। फ़िलहाल ज़्यादातर व्याख्याएँ अभी चीनी में हैं और उन पर “मूल चीनी पाठ” लिखा है; अनुवाद धीरे-धीरे जुड़ेंगे।',
    'hero.stat.terms': '{n} प्रविष्टियाँ',
    'hero.stat.types': '{n} विभाजन-प्रकार',
    'hero.stat.sources': '{n} स्रोत',
    'hero.btn.converter': '🔄 शब्दावली परिवर्तक →',
    'hero.btn.forkGraph': '🌿 भाषा शाखा वृक्ष →',
    'hero.btn.quiz': '🗺️ रोज़मर्रा के शब्दों की प्रश्नोत्तरी →',
    'legend.summary': 'A–F प्रकारों का क्या अर्थ है?',
    'filter.forkAria': 'विभाजन के प्रकार से छाँटें',
    'filter.all': 'सभी',
    'filter.toggle': 'फ़िल्टर',
    'filter.subcatAria': 'उप-श्रेणी से छाँटें',
    'filter.subcatAll': 'सभी श्रेणियाँ',
    'fork.A': 'A जापानी विरासत',
    'fork.B': 'B 1949 का विभाजन',
    'fork.C': 'C इंटरनेट युग',
    'fork.D': 'D ताइवानी और हक्का जड़ें',
    'fork.E': 'E अभी भी अलग हो रहे',
    'fork.F': 'F एक शब्द, अलग भाव',
    'fork.A.desc':
      'दोनों ओर बिल्कुल अलग शब्द; ज़्यादातर जापानी शब्दावली जो ताइवान में बनी रही, जबकि चीन ने अपने शब्द गढ़े।',
    'fork.B.desc':
      '1949 के बाद ताइवान और चीन अलग राहों पर चले, और एक ही अवधारणा के अलग-अलग नाम बन गए।',
    'fork.C.desc':
      'इंटरनेट युग के नए शब्द, जिन्हें हर पक्ष ने अपने ढंग से नाम दिया।',
    'fork.D.desc':
      'ताइवानी, हक्का या मूलनिवासी भाषाओं में जड़ें रखने वाले शब्द, जिनका चीन में कोई स्थानीय समकक्ष नहीं है।',
    'fork.E.desc':
      'ऐसे शब्द जो अब भी अलग हो रहे हैं: दोनों पक्ष एक-दूसरे का रूप समझते हैं, पर अपना रूप पसंद करते हैं।',
    'fork.F.desc':
      'दोनों ओर एक ही शब्द, पर अलग स्थितियों में और अलग भाव के साथ इस्तेमाल होता है।',
    'search.placeholder': 'शब्द खोजें…',
    'search.aria': 'शब्दावली प्रविष्टियाँ खोजें',
    'result.count': 'परिणाम: {n}',
    noResults: 'इन फ़िल्टरों से मेल खाती कोई प्रविष्टि नहीं मिली।',
    'card.linkTitle': '“{w}” की शब्दावली तुलना और मूल',
    'card.chinaPrefix': 'चीन: ',
    'card.hkPrefix': 'हांगकांग: ',
    'card.taiwanLabel': 'ताइवान में प्रयोग',
    'card.chinaLabel': 'चीन में प्रयोग',
    'card.hkLabel': 'हांगकांग में प्रयोग',
    'card.gloss': 'अर्थ',
    'card.zhOriginal': 'मूल चीनी पाठ',
    'card.forkTreeTitle': 'भाषा शाखा वृक्ष देखें',
    'card.forkTreeAria': '“{w}” का भाषा शाखा वृक्ष देखें',
    'card.expandAria': '{w} का मूल खोलें',
    'card.expandShow': 'मूल देखें',
    'card.expandHide': 'छिपाएँ',
    'expand.origin': 'मूल',
    'expand.taiwanPath': 'ताइवान में सफ़र',
    'expand.chinaPath': 'चीन में सफ़र',
    'expand.forkCause': 'अलग होने का कारण',
    'expand.exceptions': 'अपवाद',
    'expand.sources': 'स्रोत',
    'expand.english': 'अंग्रेज़ी:',
    'footer.github': '📂 GitHub पर शब्दावली डेटा देखें',
    'footer.contribute': '✏️ शब्द जोड़ें',
    'footer.article': '📝 ताइवानी मैंडरिन का विकास',
    'footer.note':
      'शब्दावली संरक्षण परियोजना लगातार बढ़ रही है। हर प्रविष्टि में शब्द का मूल और उसका प्रयोग दर्ज है।',
    'popup.close': 'बंद करें',
    'popup.origin': 'मूल',
    'popup.forkPoint': 'विभाजन बिंदु',
    'popup.sameWord': 'एक शब्द, अलग भाव',
    'popup.taiwan': '🇹🇼 ताइवान',
    'popup.china': '🇨🇳 चीन',
  },
  ar: {
    'meta.title': 'مصطلحات تايوان والصين: كلمات مختلفة للشيء نفسه',
    'meta.description':
      'كلمات تستخدمها تايوان والصين بشكل مختلف: الاستخدام في تايوان، والاستخدام في الصين، وأصل كلٍّ منهما وسبب افتراقهما. عدد الأزواج: {terms}، وعدد المصادر: {sources}.',
    'hero.title': '📖 صون المصطلحات',
    'hero.titleSub': 'كيف تقول تايوان والصين الشيء نفسه',
    'hero.intro1':
      'كثيرًا ما تستخدم تايوان والصين كلمات مختلفة للشيء نفسه. تضع هذه القائمة الاستخدامين جنبًا إلى جنب وتشرح أين افترقا.',
    'hero.intro2':
      'تأثّر اللغات بعضها ببعض أمر طبيعي. نحن نعرض السياق، أما الكلمات التي تحتفظ بها فالقرار لك.',
    'hero.notice':
      'الكلمات الصينية هي المداخل نفسها. معظم الشروح ما زالت بالصينية حاليًا وعليها علامة «النص الصيني الأصلي»، والترجمات في الطريق.',
    'hero.stat.terms': 'المصطلحات: {n}',
    'hero.stat.types': 'أنواع الافتراق: {n}',
    'hero.stat.sources': 'المصادر: {n}',
    'hero.btn.converter': '🔄 محوّل المصطلحات ←',
    'hero.btn.forkGraph': '🌿 شجرة تفرّع اللغة ←',
    'hero.btn.quiz': '🗺️ اختبار الكلمات اليومية ←',
    'legend.summary': 'ماذا تعني الأنواع من A إلى F؟',
    'filter.forkAria': 'التصفية حسب نوع الافتراق',
    'filter.all': 'الكل',
    'filter.toggle': 'تصفية',
    'filter.subcatAria': 'التصفية حسب الفئة الفرعية',
    'filter.subcatAll': 'كل الفئات',
    'fork.A': 'A إرث ياباني',
    'fork.B': 'B افتراق 1949',
    'fork.C': 'C عصر الإنترنت',
    'fork.D': 'D جذور تايوانية وهاكا',
    'fork.E': 'E افتراق جارٍ',
    'fork.F': 'F الكلمة نفسها بإيحاء مختلف',
    'fork.A.desc':
      'كلمات مختلفة تمامًا على الجانبين، وغالبًا ما تكون مفردات يابانية بقيت في تايوان بينما صاغت الصين كلماتها الخاصة.',
    'fork.B.desc':
      'بعد عام 1949 سلكت تايوان والصين طريقين منفصلين، فصار للمفهوم الواحد اسمان مختلفان.',
    'fork.C.desc': 'كلمات جديدة من عصر الإنترنت، سمّاها كل جانب على طريقته.',
    'fork.D.desc':
      'كلمات تمتد جذورها إلى التايوانية أو الهاكا أو لغات الشعوب الأصلية، ولا مقابل محليًا لها في الصين.',
    'fork.E.desc':
      'كلمات ما زالت تفترق: يفهم كل جانب صيغة الآخر لكنه يفضّل صيغته.',
    'fork.F.desc':
      'الكلمة نفسها على الجانبين، لكنها تُستخدم في مواقف مختلفة وبإيحاء مختلف.',
    'search.placeholder': 'ابحث عن مصطلح…',
    'search.aria': 'البحث في مداخل المصطلحات',
    'result.count': 'النتائج: {n}',
    noResults: 'لا توجد مصطلحات تطابق هذه التصفية.',
    'card.linkTitle': 'مقارنة المصطلح وأصل «{w}»',
    'card.chinaPrefix': 'الصين: ',
    'card.hkPrefix': 'هونغ كونغ: ',
    'card.taiwanLabel': 'الاستخدام في تايوان',
    'card.chinaLabel': 'الاستخدام في الصين',
    'card.hkLabel': 'الاستخدام في هونغ كونغ',
    'card.gloss': 'المعنى',
    'card.zhOriginal': 'النص الصيني الأصلي',
    'card.forkTreeTitle': 'عرض شجرة تفرّع اللغة',
    'card.forkTreeAria': 'عرض شجرة تفرّع اللغة لـ«{w}»',
    'card.expandAria': 'توسيع أصل {w}',
    'card.expandShow': 'عرض الأصل',
    'card.expandHide': 'إخفاء',
    'expand.origin': 'الأصل',
    'expand.taiwanPath': 'المسار في تايوان',
    'expand.chinaPath': 'المسار في الصين',
    'expand.forkCause': 'سبب الافتراق',
    'expand.exceptions': 'استثناءات',
    'expand.sources': 'المصادر',
    'expand.english': 'بالإنجليزية:',
    'footer.github': '📂 تصفّح بيانات المصطلحات على GitHub',
    'footer.contribute': '✏️ أضف مصطلحًا',
    'footer.article': '📝 تطوّر لغة الماندرين في تايوان',
    'footer.note':
      'مشروع صون المصطلحات مستمر في الجمع. يسجّل كل مدخل أصل الكلمة وطريقة استخدامها.',
    'popup.close': 'إغلاق',
    'popup.origin': 'الأصل',
    'popup.forkPoint': 'نقطة الافتراق',
    'popup.sameWord': 'الكلمة نفسها بإيحاء مختلف',
    'popup.taiwan': '🇹🇼 تايوان',
    'popup.china': '🇨🇳 الصين',
  },
  ru: {
    'meta.title':
      'Терминология Тайваня и Китая: разные слова для одного и того же',
    'meta.description':
      'Слова, которые на Тайване и в Китае говорят по-разному: тайваньский вариант, китайский вариант, происхождение каждого и причина расхождения. Пар слов: {terms}, источников: {sources}.',
    'hero.title': '📖 Сохранение терминологии',
    'hero.titleSub': 'Как Тайвань и Китай называют одно и то же',
    'hero.intro1':
      'На Тайване и в Китае одну и ту же вещь часто называют разными словами. Этот список ставит оба варианта рядом и объясняет, где они разошлись.',
    'hero.intro2':
      'Языки постоянно влияют друг на друга, это нормально. Мы показываем контекст, а какие слова оставить, решаете вы.',
    'hero.notice':
      'Китайские слова и есть сами статьи словаря. Пока большинство пояснений остаются на китайском и помечены «Китайский оригинал»; переводы появятся постепенно.',
    'hero.stat.terms': 'Записей: {n}',
    'hero.stat.types': 'Типов расхождения: {n}',
    'hero.stat.sources': 'Источников: {n}',
    'hero.btn.converter': '🔄 Конвертер терминологии →',
    'hero.btn.forkGraph': '🌿 Дерево языковых ветвей →',
    'hero.btn.quiz': '🗺️ Тест на повседневные слова →',
    'legend.summary': 'Что означают типы A–F?',
    'filter.forkAria': 'Фильтр по типу расхождения',
    'filter.all': 'Все',
    'filter.toggle': 'Фильтр',
    'filter.subcatAria': 'Фильтр по подкатегории',
    'filter.subcatAll': 'Все категории',
    'fork.A': 'A Японское наследие',
    'fork.B': 'B Раскол 1949 года',
    'fork.C': 'C Эпоха интернета',
    'fork.D': 'D Корни в тайваньском и хакка',
    'fork.E': 'E Расхождение продолжается',
    'fork.F': 'F То же слово, другой оттенок',
    'fork.A.desc':
      'Совершенно разные слова по обе стороны; чаще всего японская лексика, оставшаяся на Тайване, тогда как Китай создал собственные слова.',
    'fork.B.desc':
      'После 1949 года Тайвань и Китай пошли разными путями, и одно и то же понятие получило разные названия.',
    'fork.C.desc':
      'Новые слова эпохи интернета, которые каждая сторона назвала по-своему.',
    'fork.D.desc':
      'Слова с корнями в тайваньском, хакка или языках коренных народов, без местного соответствия в Китае.',
    'fork.E.desc':
      'Слова, которые всё ещё расходятся: каждая сторона понимает вариант другой, но предпочитает свой.',
    'fork.F.desc':
      'Одно и то же слово по обе стороны, но в других ситуациях и с другим оттенком.',
    'search.placeholder': 'Искать термин…',
    'search.aria': 'Поиск по терминологическим статьям',
    'result.count': 'Найдено: {n}',
    noResults: 'Нет терминов, подходящих под эти фильтры.',
    'card.linkTitle': 'Сравнение терминов и происхождение «{w}»',
    'card.chinaPrefix': 'Китай: ',
    'card.hkPrefix': 'Гонконг: ',
    'card.taiwanLabel': 'Вариант Тайваня',
    'card.chinaLabel': 'Вариант Китая',
    'card.hkLabel': 'Вариант Гонконга',
    'card.gloss': 'Значение',
    'card.zhOriginal': 'Китайский оригинал',
    'card.forkTreeTitle': 'Показать дерево языковых ветвей',
    'card.forkTreeAria': 'Показать дерево языковых ветвей для «{w}»',
    'card.expandAria': 'Раскрыть происхождение {w}',
    'card.expandShow': 'Происхождение',
    'card.expandHide': 'Свернуть',
    'expand.origin': 'Происхождение',
    'expand.taiwanPath': 'Путь на Тайване',
    'expand.chinaPath': 'Путь в Китае',
    'expand.forkCause': 'Причина расхождения',
    'expand.exceptions': 'Исключения',
    'expand.sources': 'Источники',
    'expand.english': 'По-английски:',
    'footer.github': '📂 Данные терминов на GitHub',
    'footer.contribute': '✏️ Предложить термин',
    'footer.article': '📝 Эволюция тайваньского мандарина',
    'footer.note':
      'Проект сохранения терминологии продолжает пополняться. В каждой статье указано происхождение слова и то, как его употребляют.',
    'popup.close': 'Закрыть',
    'popup.origin': 'Происхождение',
    'popup.forkPoint': 'Точка расхождения',
    'popup.sameWord': 'То же слово, другой оттенок',
    'popup.taiwan': '🇹🇼 Тайвань',
    'popup.china': '🇨🇳 Китай',
  },
  de: {
    'meta.title':
      'Terminologie Taiwan und China: verschiedene Wörter für dasselbe',
    'meta.description':
      '{terms} Wortpaare, die Taiwan und China unterschiedlich verwenden: der Gebrauch in Taiwan, der Gebrauch in China, die Herkunft beider und warum sie auseinandergingen. Aus {sources} Quellen zusammengestellt.',
    'hero.title': '📖 Terminologie bewahren',
    'hero.titleSub': 'Wie Taiwan und China dasselbe sagen',
    'hero.intro1':
      'Taiwan und China verwenden für dieselbe Sache oft verschiedene Wörter. Diese Liste stellt beide Varianten nebeneinander und erklärt, wo sie sich getrennt haben.',
    'hero.intro2':
      'Dass Sprachen einander beeinflussen, ist normal. Wir legen den Zusammenhang offen; welche Wörter du behältst, entscheidest du selbst.',
    'hero.notice':
      'Die chinesischen Wörter sind die Einträge selbst. Die meisten Erklärungen sind vorerst noch auf Chinesisch und mit „Chinesisches Original“ gekennzeichnet; Übersetzungen folgen.',
    'hero.stat.terms': '{n} Begriffe',
    'hero.stat.types': '{n} Arten der Abweichung',
    'hero.stat.sources': '{n} Quellen',
    'hero.btn.converter': '🔄 Terminologie-Konverter →',
    'hero.btn.forkGraph': '🌿 Sprachstammbaum →',
    'hero.btn.quiz': '🗺️ Quiz zu Alltagswörtern →',
    'legend.summary': 'Was bedeuten die Typen A bis F?',
    'filter.forkAria': 'Nach Art der Abweichung filtern',
    'filter.all': 'Alle',
    'filter.toggle': 'Filter',
    'filter.subcatAria': 'Nach Unterkategorie filtern',
    'filter.subcatAll': 'Alle Kategorien',
    'fork.A': 'A Japanisches Erbe',
    'fork.B': 'B Trennung von 1949',
    'fork.C': 'C Internetzeitalter',
    'fork.D': 'D Taiwanische und Hakka-Wurzeln',
    'fork.E': 'E Noch im Auseinanderdriften',
    'fork.F': 'F Gleiches Wort, anderer Klang',
    'fork.A.desc':
      'Völlig verschiedene Wörter auf beiden Seiten, meist japanischer Wortschatz, der in Taiwan blieb, während China eigene Wörter prägte.',
    'fork.B.desc':
      'Nach 1949 gingen Taiwan und China getrennte Wege, und derselbe Begriff bekam verschiedene Namen.',
    'fork.C.desc':
      'Neue Wörter aus dem Internetzeitalter, die jede Seite auf ihre Weise benannt hat.',
    'fork.D.desc':
      'Wörter mit Wurzeln im Taiwanischen, im Hakka oder in indigenen Sprachen, ohne lokale Entsprechung in China.',
    'fork.E.desc':
      'Wörter, die sich noch auseinanderentwickeln: Beide Seiten verstehen die Variante der anderen, bevorzugen aber die eigene.',
    'fork.F.desc':
      'Dasselbe Wort auf beiden Seiten, aber in anderen Situationen und mit anderem Beiklang verwendet.',
    'search.placeholder': 'Begriffe suchen…',
    'search.aria': 'Terminologie-Einträge durchsuchen',
    'result.count': 'Treffer: {n}',
    noResults: 'Keine Begriffe passen zu diesen Filtern.',
    'card.linkTitle': 'Begriffsvergleich und Herkunft von „{w}“',
    'card.chinaPrefix': 'China: ',
    'card.hkPrefix': 'Hongkong: ',
    'card.taiwanLabel': 'In Taiwan',
    'card.chinaLabel': 'In China',
    'card.hkLabel': 'In Hongkong',
    'card.gloss': 'Bedeutung',
    'card.zhOriginal': 'Chinesisches Original',
    'card.forkTreeTitle': 'Sprachstammbaum anzeigen',
    'card.forkTreeAria': 'Sprachstammbaum für „{w}“ anzeigen',
    'card.expandAria': 'Herkunft von {w} aufklappen',
    'card.expandShow': 'Herkunft anzeigen',
    'card.expandHide': 'Einklappen',
    'expand.origin': 'Herkunft',
    'expand.taiwanPath': 'Weg in Taiwan',
    'expand.chinaPath': 'Weg in China',
    'expand.forkCause': 'Warum sie sich trennten',
    'expand.exceptions': 'Ausnahmen',
    'expand.sources': 'Quellen',
    'expand.english': 'Englisch:',
    'footer.github': '📂 Begriffsdaten auf GitHub ansehen',
    'footer.contribute': '✏️ Begriff beitragen',
    'footer.article': '📝 Die Entwicklung des taiwanischen Mandarin',
    'footer.note':
      'Die Sammlung wächst weiter. Jeder Eintrag hält fest, woher das Wort kommt und wie es verwendet wird.',
    'popup.close': 'Schließen',
    'popup.origin': 'Herkunft',
    'popup.forkPoint': 'Trennungspunkt',
    'popup.sameWord': 'Gleiches Wort, anderer Klang',
    'popup.taiwan': '🇹🇼 Taiwan',
    'popup.china': '🇨🇳 China',
  },
  'zh-TW': {
    'meta.title': '用語保存計畫：台灣與中國用語對照',
    // 2026-11-04 evolve：數字跟 hero 的「N 個詞條／N 個來源」同一個來源
    'meta.description':
      '收錄 {terms} 組台灣與中國用語對照：中國說法、台灣說法、詞源與分歧原因，引用 {sources} 個來源。查一個詞算不算中國用語、台灣怎麼說，也能用轉換器整段改寫。',
    'hero.title': '📖 用語保存計畫',
    'hero.titleSub': 'Terminology Preservation',
    'hero.intro1':
      'Taiwan.md 的文字讀起來像在台灣長大的人寫的，保留語言裡的生活經驗與文化記憶。',
    'hero.intro2':
      '語言彼此滲透是常態，把那份脈絡攤開——你保留哪些字、放下哪些字，由你自己決定。',
    'hero.notice':
      '中文詞就是詞條本身。說明大多還是中文，標著「中文原文」，各語言譯文陸續補上。',
    'hero.stat.terms': '{n} 個詞條',
    'hero.stat.types': '{n} 種分歧類型',
    'hero.stat.sources': '{n} 個來源',
    'hero.btn.converter': '🔄 用語轉換器 →',
    'hero.btn.forkGraph': '🌿 語言分支樹 →',
    'hero.btn.quiz': '🗺️ 日常用語測驗 →',
    'legend.summary': 'A 到 F 六種分歧類型是什麼意思？',
    'filter.forkAria': '依分歧類型篩選',
    'filter.all': '全部',
    'filter.toggle': '篩選',
    'filter.subcatAria': '依子分類篩選',
    'filter.subcatAll': '全部分類',
    'fork.A': 'A 日語遺產',
    'fork.B': 'B 1949分流',
    'fork.C': 'C 網路時代',
    'fork.D': 'D 台客語底層',
    'fork.E': 'E 正在分歧',
    'fork.F': 'F 同詞不同語感',
    // 說明句跟 src/pages/terminology/[id].astro 的 forkTypeBlurbs 同一套
    'fork.A.desc':
      '台灣與中國完全不同的詞，多半是台灣留下的日語底層，中國另起爐灶。',
    'fork.B.desc': '1949 年後台灣與中國分流，同一個概念各自演化出不同說法。',
    'fork.C.desc': '網路時代才冒出來的新詞，兩邊各自長出自己的講法。',
    'fork.D.desc': '底層來自台語、客語或原住民語，中國沒有對應的在地詞。',
    'fork.E.desc': '還在分歧中的詞，兩邊講法都聽得懂，但各有偏好。',
    'fork.F.desc': '同一個詞，兩邊語感不一樣，用起來的場合與味道有差。',
    'search.placeholder': '搜尋詞條…',
    'search.aria': '搜尋用語詞條',
    'result.count': '{n} 個詞條',
    noResults: '找不到符合條件的詞條。',
    'card.linkTitle': '「{w}」的用語對照與詞源',
    'card.chinaPrefix': '中：',
    'card.hkPrefix': '港：',
    'card.taiwanLabel': '台灣說法',
    'card.chinaLabel': '中國說法',
    'card.hkLabel': '香港說法',
    'card.gloss': '詞義',
    'card.zhOriginal': '中文原文',
    'card.forkTreeTitle': '查看語言分支樹',
    'card.forkTreeAria': '查看「{w}」的語言分支樹',
    'card.expandAria': '展開 {w} 詞源',
    'card.expandShow': '查看詞源',
    'card.expandHide': '收起',
    'expand.origin': '詞源',
    'expand.taiwanPath': '台灣路徑',
    'expand.chinaPath': '中國路徑',
    'expand.forkCause': '分歧原因',
    'expand.exceptions': '例外情境',
    'expand.sources': '來源',
    'expand.english': 'English:',
    'footer.github': '📂 在 GitHub 瀏覽詞條資料',
    'footer.contribute': '✏️ 貢獻詞條',
    'footer.article': '📝 台灣華語的演化',
    'footer.note': '用語保存計畫持續收錄中。每個詞條都有詞源考據與使用建議。',
    'popup.close': '關閉',
    'popup.origin': '詞源',
    'popup.forkPoint': '分歧點',
    'popup.sameWord': '同詞不同語感',
    'popup.taiwan': '🇹🇼 台灣',
    'popup.china': '🇨🇳 中國',
  },
};

export type TerminologyKey = keyof (typeof terminologyUI)['zh-TW'];

const tables = terminologyUI as Record<string, Record<string, string>>;

/**
 * 回傳 t(key, vars)。缺字時照 src/i18n/utils.ts 的 FALLBACK_CHAIN 往下找
 * （例如 pt → es → en → zh-TW），跟全站 t() 同一套政策。
 */
export function useTerminologyT(lang: Lang | string) {
  const chain = getFallbackChain(lang as Lang);
  return function tt(
    key: TerminologyKey | string,
    vars?: Record<string, string | number>,
  ): string {
    let out: string | undefined;
    const enText = tables.en?.[key as string];
    if (lang !== 'zh-TW' && !tables[lang]?.[key as string] && enText)
      out = tx(enText, lang, tables['zh-TW']?.[key as string]);
    else
      for (const code of chain) {
        const v = tables[code]?.[key as string];
        if (v) {
          out = v;
          break;
        }
      }
    if (out === undefined)
      out = tables['zh-TW']?.[key as string] ?? String(key);
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        out = out.split(`{${k}}`).join(String(v));
      }
    }
    return out;
  };
}
