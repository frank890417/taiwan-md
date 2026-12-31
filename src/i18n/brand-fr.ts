/**
 * brand-fr.ts — /fr/brand Identity Manual strings (French). Same keys and order
 * as brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary: 花磚 carreaux de majolique · 識別手冊 Manuel d'identité visuelle ·
 * 標誌 symbole · 標準字 logotype · 組合 bloc-marque · 主題磚 carreaux thématiques ·
 * 角花 fleur d'angle · 冰裂 craquelé · 開片 tressaillage · 釉 émail · 凸線 lignes en relief ·
 * 平塗版 version en aplat · 行島 Île en lignes · 地形行 lignes topographiques ·
 * 圖版 Planche · 日治時期 période coloniale japonaise ·
 * 《萬花磚》<i>Myriad Tiles</i> · 《島嶼釉記》<i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Follows docs/editorial/per-language/TRANSLATION-fr.md: Taïwan with tréma,
 * decimal comma, 臺灣青 Vert de Taïwan (pairs with rouge de Taïwan).
 * Typography: narrow no-break space (U+202F) before : ; ? ! » % and after «.
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandFr = {
  fr: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': "Manuel d'identité visuelle",
    'brand.meta.description':
      "Manuel d'identité visuelle de Taiwan.md : l'île principale de Taïwan est sertie au centre d'un carreau de majolique, avec un quart de fleur à chaque angle ; la fleur ne s'ouvre entière que lorsque les carreaux forment un mur. Spécifications et téléchargements du symbole, du logotype, des couleurs, de la typographie, des icônes, des éléments graphiques et des carreaux thématiques.",
    'brand.manualName': "Manuel d'identité visuelle de Taiwan.md",
    'brand.list.sep': ', ',
    'brand.plate': 'Planche {n}',
    'brand.lockup.aria': 'Bloc-marque de Taiwan.md : symbole et logotype',
    'brand.spec.useIn': 'Usage',
    'brand.spec.notIn': 'À éviter',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      "L'île principale de Taïwan est sertie au centre d'un carreau de majolique, avec un quart de fleur à chaque angle ; c'est en assemblant les carreaux un à un que chaque fleur s'ouvre entière.",
    'brand.cover.wall.alt':
      'Mur de carreaux de majolique : {cols} × {rows}, {tiles} carreaux',
    'brand.cover.plate.caption':
      'Mur de carreaux de majolique, {cols} × {rows}, {tiles} carreaux, {kinds} motifs',
    'brand.cover.nav.aria': 'Chapitres du manuel',
    'brand.ch.origin': 'Origine et concept',
    'brand.ch.mark': 'Symbole',
    'brand.ch.wordmark': 'Logotype',
    'brand.ch.color': 'Couleur',
    'brand.ch.type': 'Typographie',
    'brand.ch.icons': 'Icônes',
    'brand.ch.graphics': 'Éléments graphiques',
    'brand.ch.categories': 'Carreaux thématiques',
    'brand.ch.layout': 'Mise en page et ton',
    'brand.ch.sources': 'Niveaux de source et indice des sources',
    'brand.ch.apps': 'Applications',
    'brand.ch.use': "Règles d'usage",
    'brand.ch.downloads': 'Téléchargements',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      "L'identité de Taiwan.md est issue de l'œuvre d'art génératif <i>Myriad Tiles</i>, créée en symbiose par l'artiste Che-Yu Wu et Taiwan.md.",
    'brand.origin.panel.alt':
      "Myriad Tiles : seize carreaux de majolique disposés en quatre rangées de quatre, en huit émaux ; le centre de l'un d'eux est l'île principale de Taïwan",
    'brand.origin.panel.caption.html':
      "<i>Myriad Tiles</i>, 4 × 4. Une section prélevée sur le mur {cols} × {rows} de <i>Glazed Island Chronicles</i> ; là où les carreaux se rejoignent, les fleurs d'angle s'assemblent en fleurs entières.",
    'brand.origin.quote.source': 'Che-Yu Wu, entretien du 4 décembre 2026',
    'brand.origin.quote.note':
      'Les citations de Che-Yu Wu sont traduites du chinois.',
    'brand.origin.source':
      'Source de la citation : Che-Yu Wu, entretien du 4 décembre 2026',

    'brand.origin.work.title': "L'œuvre",
    'brand.origin.work.desc': "Titre, artiste, version et champ d'utilisation.",
    'brand.origin.work.algorithm.term': 'Algorithme',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (titre provisoire)',
    'brand.origin.work.algorithm.desc':
      'Un algorithme qui génère des carreaux de majolique taïwanais',
    'brand.origin.work.wall.term': 'Mur',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (titre provisoire)',
    'brand.origin.work.wall.desc.html':
      'Le mur de carreaux de majolique cuit avec <i>Myriad Tiles</i> pour Taiwan.md',
    'brand.origin.work.artist.term': 'Artiste',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', en création symbiotique avec Taiwan.md',
    'brand.origin.work.version.term': 'Version',
    'brand.origin.work.version.desc':
      'v1.0, première version conceptuelle, 4 décembre 2026',
    'brand.origin.work.scope.term': "Champ d'utilisation",
    'brand.origin.work.scope.desc':
      "Libre d'utilisation dans le cadre du projet Taiwan.md ; pour tout usage hors de ce cadre, contactez d'abord l'auteur. Notice complète : ",
    'brand.origin.work.quote':
      "Je pense que c'est une symbiose, c'est-à-dire une œuvre d'art que j'ai créée avec Taiwan.md. Mais comme elle est entièrement reliée à mon propre parcours artistique, j'espère que les gens pourront aussi, au passage, découvrir les idées et l'histoire qui se trouvent derrière toute cette identité visuelle.",

    'brand.origin.question.title': 'Tout a commencé par une question',
    'brand.origin.question.desc': 'Du 10 novembre au 4 décembre 2026.',
    'brand.origin.question.p1.html':
      "L'œuvre <i>Myriad Tiles</i> est née d'une question posée le 10 novembre 2026 : le visuel principal de Taiwan.md pouvait-il être composé de carreaux de majolique ? Che-Yu Wu souhaitait une identité plus singulière, capable de représenter Taïwan et de s'étendre à tous les usages du site. La première série d'épreuves faisait du symbole un seul carreau, dont la fleur centrale était l'île principale de Taïwan.",
    'brand.origin.question.p2':
      "En moins d'un mois, l'œuvre a pris forme à travers quelques choix. Le visuel principal est devenu un système variable, engendré par des règles à la manière dont on produit les carreaux de majolique. Les sources ont été limitées aux carreaux de Taïwan et de la période coloniale japonaise. La surface est passée de l'aplat à l'émail, qui apporte matière, relief et fondus de couleur, et la saturation a été réduite en conséquence ; les défauts organiques d'une cuisson normale ont été conservés. La première version comptait trop de défauts : ce n'est qu'après les avoir réduits que la mesure actuelle a été fixée.",

    'brand.origin.home.title': 'Des carreaux dans les vieilles maisons',
    'brand.origin.home.desc': "Souvenirs et enseignement de l'artiste.",
    'brand.origin.home.p1':
      "Enfant, Che-Yu Wu a vu des carreaux de majolique dans les vieilles maisons de ses grands-mères paternelle et maternelle, sans y prêter une attention particulière. Des années plus tard, après que des personnes dévouées les eurent sauvegardés, classés et exposés un à un, il en a redécouvert la beauté : « Ce n'est qu'après que quelqu'un a pris soin d'en faire une exposition que j'ai découvert la beauté de la chose. »",
    'brand.origin.home.oblique.alt':
      "Le même ensemble 4 × 4 vu de biais : les lignes en relief ressortent, l'émail reflète la lumière",
    'brand.origin.home.oblique.caption':
      "Le même 4 × 4 vu de biais : l'épaisseur des lignes en relief et les reflets de l'émail.",
    'brand.origin.home.p2':
      "Les carreaux de majolique traversent aussi son enseignement. Lorsqu'il enseigne p5.js, il parle du rythme que crée la répétition, et des couleurs disposées à l'écran comme les vers d'un poème visuel. Dans le module consacré à la « répétition » de son cours en ligne sur Hahow, « Initiation à la création d'art interactif par le code », le premier exemple qu'il donne est celui des carreaux de majolique taïwanais.",
    'brand.origin.home.source':
      "Source de la citation : Che-Yu Wu, entretien du 4 décembre 2026. Cours : Hahow, « Initiation à la création d'art interactif par le code », 5-1 « Les boucles de base »",

    'brand.origin.algorithm.title': "L'algorithme dans le carreau",
    'brand.origin.algorithm.desc.html':
      'Comment <i>Myriad Tiles</i> cuit un carreau.',
    'brand.origin.algorithm.p1':
      "Pour Che-Yu Wu, les carreaux de majolique sont un algorithme présent depuis longtemps dans l'esthétique humaine. Les règles viennent d'abord, et les angles de chaque carreau peuvent se raccorder : « Quelle que soit la façon dont on assemble ces choses, elles peuvent toujours former un motif complet. » Les carreaux de majolique se situent ainsi à la croisée des humanités et de l'art du code, et rejoignent ses nombreuses années de création générative dans une même lignée.",
    'brand.origin.algorithm.p2.html':
      "<i>Myriad Tiles</i> transpose ce savoir-faire en programme. Chaque carreau porte un quart de fleur à chacun de ses quatre angles ; ce n'est qu'une fois les carreaux assemblés que les fleurs s'ouvrent entières à leur jonction. Le contour de l'île principale de Taïwan et la chaîne Centrale sont calculés à partir de données d'altitude, et les fleurs et les feuilles sont engendrées par des règles : rien n'est dessiné à la main ni décalqué sur des carreaux réels. Le motif central, les fleurs d'angle et les émaux, ainsi que les marbrures et les accumulations d'émail dues à la cuisson, sont déterminés par des règles et une graine. Le même moule avec un autre émail donne un autre carreau.",
    'brand.origin.algorithm.junction.alt':
      'À la jonction de quatre carreaux, quatre quarts de fleur forment une fleur rose',
    'brand.origin.algorithm.junction.caption':
      "L'angle où se rejoignent quatre carreaux. Chaque carreau porte un quart de fleur à son angle ; réunis, ils s'ouvrent en une fleur entière.",

    'brand.origin.steps.title': 'Comment un carreau est cuit',
    'brand.origin.steps.desc':
      'Un même ensemble 2 × 2, en six étapes, du dessin au trait à la cuisson.',
    'brand.origin.steps.intro.html':
      "Chaque carreau de <i>Myriad Tiles</i> sort de la même chaîne de production. Les six images ci-dessous montrent la même section 2 × 2 du mur : les trois premières étapes sont des textures planes ; les trois dernières calculent dans three.js les lignes en relief, l'émail et les traces de la cuisson.",
    'brand.origin.steps.1.title': 'Dessin au trait',
    'brand.origin.steps.1.text':
      "Le programme choisit un motif pour chaque carreau d'après ses coordonnées sur le mur et ajoute des fleurs d'angle là où quatre carreaux se rejoignent. Les traits blancs deviendront ensuite des lignes en relief.",
    'brand.origin.steps.1.alt':
      'Dessin au trait blanc sur fond gris foncé : les motifs de quatre carreaux et le contour de Taïwan',
    'brand.origin.steps.2.title': 'Couleurs de base',
    'brand.origin.steps.2.text':
      "Chaque surface de couleur reçoit la couleur de base de son jeu d'émaux ; les lignes en relief sont toujours blanc crème.",
    'brand.origin.steps.2.alt':
      'Les quatre carreaux remplis de couleurs de base saturées : lie-de-vin, blanc crème, vert herbe',
    'brand.origin.steps.3.title': 'Atténuation',
    'brand.origin.steps.3.text':
      "Chaque couleur se déplace à mi-chemin vers sa nuance atténuée dans l'espace colorimétrique OKLab (DULL = 0.5) ; clarté, chroma et teinte sont interpolés ensemble.",
    'brand.origin.steps.3.alt':
      'Les mêmes quatre carreaux, aux couleurs atténuées de moitié',
    'brand.origin.steps.4.title': 'Lignes en relief',
    'brand.origin.steps.4.text':
      'three.js surélève les lignes du dessin, calcule les normales et ménage des joints entre les carreaux. À ce stade, chaque couleur reste une surface uniforme.',
    'brand.origin.steps.4.alt':
      'Quatre carreaux en relief : lignes en saillie, surfaces de couleur planes et uniformes',
    'brand.origin.steps.5.title': 'Émaillage',
    'brand.origin.steps.5.text':
      "L'émail s'amincit au bord des lignes en relief et s'accumule dans les creux, avec un sens d'écoulement, un grain fin, un léger tressaillage et une ondulation en peau d'orange.",
    'brand.origin.steps.5.alt':
      'Les quatre carreaux émaillés, aux couleurs nuancées et brillantes',
    'brand.origin.steps.6.title': 'Cuisson',
    'brand.origin.steps.6.text':
      "Viennent enfin les défauts d'une cuisson normale : lignes en relief d'épaisseur inégale, émail coloré débordant légèrement des lignes, points de fer épars, et une surface légèrement gauchie.",
    'brand.origin.steps.6.alt':
      "Les quatre carreaux cuits, aux lignes en relief un peu irrégulières et à l'émail parsemé de petits défauts",

    'brand.origin.society.title': 'Des carreaux différents forment un seul mur',
    'brand.origin.society.desc':
      'Les carreaux de majolique et la société taïwanaise.',
    'brand.origin.society.p1':
      'Les carreaux de majolique sont une part importante de la mémoire culturelle de Taïwan. Che-Yu Wu aime la façon dont ils se combinent : chaque carreau diffère par sa couleur et sa forme, et pourtant tous composent ensemble un mur à la fois complet et beau.',
    'brand.origin.society.field.alt':
      'Quarante-huit carreaux du mur de Glazed Island Chronicles, en huit émaux et de motifs variés, vus de biais',
    'brand.origin.society.field.caption.html':
      'Une section 8 × 6 du mur de <i>Glazed Island Chronicles</i>, vue de biais.',
    'brand.origin.society.p2':
      "Il y voit l'image de la société taïwanaise. Les gens diffèrent par leurs positions et leurs idées, et se disputent parfois ; ce qu'ils finissent par composer reste pourtant un visage bienveillant et empreint de chaleur humaine, tel que le monde le voit et tel que les Taïwanais eux-mêmes s'en souviennent.",

    'brand.origin.flaws.title': "Les défauts de l'émail",
    'brand.origin.flaws.desc':
      'Les écarts de la mémoire, et grandir en se corrigeant.',
    'brand.origin.flaws.p1':
      "Chaque carreau porte les marbrures et les accumulations d'émail laissées par la cuisson, en quantités fixées par la graine. Ces défauts répondent à la situation d'une base de connaissances : différentes communautés voient un même fait depuis leur propre point de vue, leurs idées et leurs sentiments ne concordent pas toujours, et des cloisons séparent les informations. Pour Che-Yu Wu, les légers écarts de la mémoire sont tout simplement l'état du monde réel, et défauts et ambiguïtés donnent aux choses plus de relief : « C'est pourquoi nous devons d'autant plus laisser subsister ces points de vue et ces facettes en relief. »",
    'brand.origin.flaws.closeup.alt':
      "Gros plan sur l'émail : fin tressaillage sur l'émail blanc crème, un point de fer brun, et un émail bleu accumulé en profondeur le long d'une ligne en relief",
    'brand.origin.flaws.closeup.caption':
      "Gros plan sur l'émail. Fin tressaillage sur l'émail blanc crème, un point de fer brun, et l'émail bleu qui s'accumule plus profondément le long des lignes en relief.",
    'brand.origin.flaws.p2':
      "Les défauts témoignent aussi de la manière dont travaille Taiwan.md. Le projet avance par itérations, dans une boucle d'essais, d'erreurs et de corrections, et son exactitude progresse pas à pas. L'état parfait ne sera jamais atteint ; le projet s'efforce néanmoins de concevoir des mécanismes complets, pour que davantage de personnes puissent y prendre part.",

    'brand.origin.concept.title': 'La première version conceptuelle',
    'brand.origin.concept.desc':
      "Une œuvre qui croît et mute, et l'historique de ses versions.",
    'brand.origin.concept.p1.html':
      "Ce qui est en ligne aujourd'hui est la première version conceptuelle de <i>Myriad Tiles</i>. Che-Yu Wu définit le périmètre de l'œuvre comme l'ensemble des combinaisons que l'algorithme peut produire : « Tout ce qui se trouve dans ce domaine des possibles relève de la définition de cette œuvre. » Il lui a aussi imaginé des gènes et une évolution, afin que les carreaux de majolique, en tant que savoir-faire culturel, retrouvent une vie nouvelle et continuent de croître et de muter.",
    'brand.origin.concept.p2':
      "Plusieurs questions attendent la prochaine version : comment la catégorie d'un article, ses mots-clés, les évolutions de la culture et du temps pourraient correspondre à un carreau, et à quelle forme de croissance de la base de connaissances répond l'étape de l'émaillage.",
    'brand.origin.concept.log.1.date': '10 novembre',
    'brand.origin.concept.log.1.text':
      "Épreuves R1–R5. Le symbole est un carreau de majolique, dont l'île est la fleur principale.",
    'brand.origin.concept.log.2.date': '3 décembre',
    'brand.origin.concept.log.2.text':
      "R6. Visuel principal variable, préréglages clair et sombre, mur de carreaux 20 × 8, rendu de l'émail dans three.js.",
    'brand.origin.concept.log.3.date': '4 décembre',
    'brand.origin.concept.log.3.text.html':
      "v1.0. Sources limitées aux carreaux de Taïwan et de la période coloniale japonaise, émail et saturation réduite, défauts d'une cuisson normale, rendu préalable, Manuel d'identité visuelle v3. Les œuvres sont intitulées <i>Myriad Tiles</i> et <i>Glazed Island Chronicles</i>.",

    'brand.origin.memory.title': 'Un carreau, un souvenir',
    'brand.origin.memory.desc.html':
      'Comment croît le mur <i>Glazed Island Chronicles</i>.',
    'brand.origin.memory.p1.html':
      "<i>Glazed Island Chronicles</i> grandit avec Taiwan.md. Plus il y a de personnes pour apporter des connaissances et des souvenirs partagés, plus l'algorithme dispose de matière, et plus les carreaux qu'il cuit sont variés. Assembler des fragments de couleurs différentes en une image complète relève en soi d'un geste de commissaire d'exposition.",
    'brand.origin.memory.quote':
      "Chacun d'eux représente un certain souvenir ; quand les souvenirs de tous sont assemblés, ils forment le mur de carreaux de majolique de notre mémoire collective.",

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      "Un seul carreau de majolique : l'île principale de Taïwan au centre, un quart de fleur à chaque angle.",
    'brand.mark.hero.light.alt':
      'Symbole de Taiwan.md en carreau de majolique, vu de biais',
    'brand.mark.hero.dark.alt':
      'Symbole de Taiwan.md en carreau de majolique, préréglage sombre, vu de biais',
    'brand.mark.hero.caption':
      'Symbole, préréglage clair (remplacé par le préréglage sombre en mode sombre)',
    'brand.mark.structure.title': 'Construction',
    'brand.mark.structure.desc':
      'La forme vient des carreaux de majolique colorés qui ornaient les murs des maisons taïwanaises pendant la période coloniale japonaise.',
    'brand.mark.light.alt':
      'Symbole de Taiwan.md en carreau de majolique, préréglage clair',
    'brand.mark.dark.alt':
      'Symbole de Taiwan.md en carreau de majolique, préréglage sombre',
    'brand.mark.structure.shape.term': 'Forme',
    'brand.mark.structure.shape.desc':
      "Carré. Les quatre angles sont symétriques et des lignes en relief délimitent les surfaces de couleur ; quatre carreaux assemblés réunissent leurs fleurs d'angle en une seule.",
    'brand.mark.structure.island.term': 'Île',
    'brand.mark.structure.island.desc':
      "Le contour de l'île principale de Taïwan, divisé en petites cellules par un motif craquelé en trois couleurs alternées : blanc cassé, jaune crème et rose.",
    'brand.mark.structure.corners.term': 'Angles',
    'brand.mark.structure.corners.desc':
      'Un quart de rose à chaque angle : deux rangs de pétales, un cœur et deux feuilles.',
    'brand.mark.structure.lines.term': 'Lignes en relief',
    'brand.mark.structure.lines.desc':
      "Des lignes en relief séparent toutes les surfaces de couleur ; l'émail remplit les cellules qu'elles délimitent.",
    'brand.mark.structure.glaze.term': 'Émail',
    'brand.mark.structure.glaze.desc':
      "L'émail s'épaissit au bord des lignes en relief, les surfaces planes ondulent légèrement et portent quelques défauts d'une cuisson normale. Ondulations et défauts sont fixés par les coordonnées : un même carreau donne le même rendu à chaque fois.",
    'brand.mark.structure.source.term': 'Code source',
    'brand.mark.sizes.title': 'Trois tailles',
    'brand.mark.sizes.desc':
      "Dès que le carreau est trop petit pour laisser voir l'émail et les fleurs d'angle, on passe à la version en aplat ; une version distincte est figée à 16 px.",
    'brand.mark.sizes.render.label': 'Rendu',
    'brand.mark.sizes.render.text':
      'À partir de 64 px, PNG sur fond transparent',
    'brand.mark.sizes.flat.label': 'Aplat',
    'brand.mark.sizes.flat.text':
      "20–63 px : seulement le fond du carreau et l'île, l'île agrandie et cernée de rose",
    'brand.mark.sizes.px16.text':
      '19 px et moins : fond du carreau et île, sans contour',
    'brand.mark.sizes.actual': 'Taille réelle 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Versions de couleur',
    'brand.mark.versions.desc':
      "Sur fond clair, le carreau vert bouteille ; sur fond sombre, le fond et l'île échangent leurs couleurs.",
    'brand.mark.versions.light': 'Préréglage clair sur fond clair',
    'brand.mark.versions.dark': 'Préréglage sombre sur fond sombre',
    'brand.mark.versions.mono':
      "Monochrome (vectoriel, pour l'impression et les usages en une couleur)",
    'brand.mark.variable.title': 'Visuel principal variable',
    'brand.mark.variable.desc':
      "Le symbole est un ensemble de règles. Le site et l'application utilisent toujours les deux préréglages ; événements et présentations peuvent engendrer leurs propres carreaux à partir des mêmes règles.",
    'brand.mark.variable.alt':
      'Douze carreaux de majolique engendrés par les mêmes règles',
    'brand.mark.variable.fixed.term': 'Fixe',
    'brand.mark.variable.fixed.desc':
      'Carré, île au centre, un quart de fleur à chaque angle, lignes en relief',
    'brand.mark.variable.vary.term': 'Variable',
    'brand.mark.variable.vary.desc':
      "{glazes} émaux × {corners} fleurs d'angle ({cornerNames}) × {fills} découpes de l'île ({fillNames}) × avec ou sans feuilles, soit {combos} combinaisons",
    'brand.mark.variable.mark.term': 'Symbole',
    'brand.mark.variable.mark.desc':
      "Fleurs d'angle en forme de rose, île à motif craquelé, avec feuilles ; émail tiré des deux préréglages.",

    'brand.preset.light': 'Préréglage clair',
    'brand.preset.dark': 'Préréglage sombre',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'Les neuf lettres utilisent le même caractère ; seul le .md change de couleur.',
    'brand.wordmark.guide.aria':
      "Ligne de base, hauteur d'x et hauteur de capitale du logotype",
    'brand.wordmark.guide.cap': 'Hauteur de capitale {n}',
    'brand.wordmark.guide.xh': "Hauteur d'x {n}",
    'brand.wordmark.guide.base': 'Ligne de base 0',
    'brand.wordmark.glyphs.title': 'Dessin des lettres',
    'brand.wordmark.glyphs.font.term': 'Caractère',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, taille optique 72, graisse 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Approche',
    'brand.wordmark.glyphs.spacing.desc':
      "Resserrée de {n}/1000 em sur l'ensemble, crénage selon les paires intégrées à la police",
    'brand.wordmark.glyphs.delivery.term': 'Livraison',
    'brand.wordmark.glyphs.delivery.desc':
      'Entièrement vectorisé : aucune police à installer',
    'brand.wordmark.glyphs.note':
      'Newsreader est un caractère à empattements destiné à la lecture de presse, conçu par Production Type pour Google Fonts, avec un axe de taille optique. Le logotype utilise la plus grande taille, 72, où le contraste des pleins et des déliés est plus marqué que dans les tailles de texte. Parce que le caractère est open source, les sites dérivés peuvent légalement recréer leur propre logotype.',
    'brand.wordmark.ratio.title': 'Proportions',
    'brand.wordmark.ratio.desc':
      'Exprimées en unités de hauteur de capitale X (la hauteur du T), pour que le bloc-marque garde ses proportions à toute taille.',
    'brand.wordmark.ratio.markHeight.term': 'Hauteur du symbole',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, centré verticalement sur la hauteur de capitale',
    'brand.wordmark.ratio.gap.term': 'Écart symbole–texte',
    'brand.wordmark.ratio.clear.term': 'Zone de protection',
    'brand.wordmark.ratio.clear.desc':
      "{n} X sur tous les côtés, sans rien à l'intérieur",
    'brand.wordmark.ratio.zh.term': 'Sous-titre chinois',
    'brand.wordmark.ratio.zh.desc':
      "Source Han Sans TC 500, corps {size} X, interlettrage 0,14 em, ligne de base {base} X sous celle de « Taiwan », bord gauche aligné sur le bord d'encre du T",
    'brand.wordmark.ratio.min.term': 'Minimum',
    'brand.wordmark.ratio.min.desc':
      "Hauteur de capitale du bloc-marque {cap} px (environ {px} px pour l'ensemble) ; en deçà, le symbole seul.",
    'brand.wordmark.lockups.title': 'Blocs-marques',
    'brand.wordmark.lockups.desc':
      "Le sous-titre chinois s'utilise là où les lecteurs ne connaissent peut-être pas Taiwan.md.",

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      "L'interface utilise l'encre et le papier, le Vert de Taïwan seulement comme accent ; les carreaux ont leur propre jeu de couleurs d'émail.",
    'brand.color.primary.title': 'Couleurs principales',
    'brand.color.darkValue': 'Sombre',
    'brand.color.token.paper.name': 'Papier',
    'brand.color.token.paper.use': 'Fond de page',
    'brand.color.token.ink-1.name': 'Encre Kuroshio',
    'brand.color.token.ink-1.use': 'Titres, texte courant, logotype',
    'brand.color.token.brand.name': 'Vert de Taïwan',
    'brand.color.token.brand.use':
      '.md, liens, contours de focus, ligne du tropique du Cancer dans les lignes topographiques',
    'brand.color.token.signal.name': 'Bougainvillier',
    'brand.color.token.signal.use':
      'Une fois par page : correctifs, chiffre le plus important',
    'brand.color.token.paper-2.name': 'Papier 2',
    'brand.color.token.paper-2.use': 'Cartes, sections alternées',
    'brand.color.token.ink-2.name': 'Encre 2',
    'brand.color.token.ink-2.use': 'Texte secondaire, descriptions',
    'brand.color.token.ink-3.name': 'Encre 3',
    'brand.color.token.ink-3.use': 'Légendes, horodatages',
    'brand.color.token.line.name': 'Filet',
    'brand.color.token.line.use': 'Bordures, séparateurs',
    'brand.color.token.ok.name': 'Bon',
    'brand.color.token.ok.use': 'Validé, vérifié',
    'brand.color.token.warn.name': 'Attention',
    'brand.color.token.warn.use': 'À confirmer, obsolète',
    'brand.color.token.bad.name': 'Grave',
    'brand.color.token.bad.use': 'Échec, liens rompus',
    'brand.color.glaze.title': "Couleurs d'émail",
    'brand.color.glaze.desc':
      "Réservées aux carreaux. Sur fond clair, le préréglage clair ; sur fond sombre, le préréglage sombre. Les textes, boutons et liens de l'interface n'utilisent jamais les couleurs d'émail.",
    'brand.color.glaze.note':
      "Les couleurs d'émail reprennent des nuances claires et foncées du Vert de Taïwan et du Bougainvillier, plus le blanc cassé et le jaune crème ; leur chroma est plus bas que celui de la palette d'interface, pour qu'elles se lisent comme un émail cuit. L'usage de chaque couleur est indiqué dans",
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'Fond du carreau / fond de page {n}:1',
    'brand.color.area.title': 'Surface',
    'brand.color.area.desc':
      "Si le vert peut être lu comme une couleur partisane, c'est à cause de la surface qu'il occupe. Dans l'interface, le Vert de Taïwan n'occupe pas plus de 10 % de la mise en page ; le carreau s'utilise comme une image, et ses couleurs d'émail ne servent pas de fond à l'interface.",
    'brand.color.area.paper': 'Papier {n} %',
    'brand.color.area.paper-2': 'Papier 2 {n} %',
    'brand.color.area.ink-1': 'Encre {n} %',
    'brand.color.area.brand': 'Vert {n} %',
    'brand.color.area.note':
      "Le Vert de Taïwan est le Formosan Green des « trois couleurs de Taïwan » du ministère de la Culture (Pantone 3295 C), publiées en 2007 par l'Association culturelle nationale ; c'est aussi la couleur du .md que Taiwan.md utilise depuis toujours. Le Bougainvillier reprend un magenta de la famille du rouge de Taïwan, dans ces mêmes trois couleurs : une teinte qu'aucune des couleurs partisanes courantes n'utilise.",
    'brand.color.secondary.title': 'Couleurs secondaires',
    'brand.color.secondary.desc':
      "Les couleurs d'état s'accompagnent toujours d'une icône et d'un texte, jamais de la couleur seule.",
    'brand.color.contrast.title': 'Contraste',
    'brand.color.contrast.desc':
      'Le seuil est celui des WCAG pour le texte courant, 4,5:1. Pour la vérification complète, exécuter',
    'brand.color.contrast.descEnd': '. Les deux modes sont conformes.',
    'brand.color.data.title': 'Couleurs de données',
    'brand.color.data.desc':
      'Les couleurs catégorielles suivent un ordre fixe et ne se répètent pas en boucle. Nuages de points et cartes portent toujours des étiquettes directes : le Bleu pirolle et le Violet mélia sont indiscernables pour une vision daltonienne rouge-vert.',
    'brand.color.data.sequential': 'Séquentielle, 5 niveaux',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'Les caractères de base sont tous open source ; le site taiwan.md utilise en plus des caractères offerts par justfont.',
    'brand.type.base.title': 'Caractères de base',
    'brand.type.base.desc':
      "Sous licence SIL Open Font License : les sites dérivés en disposent sans aucune configuration. Le chinois suit les formes standard de caractères du ministère de l'Éducation.",
    'brand.type.base.latin': 'Titres latins, logotype',
    'brand.type.base.zhTitle': 'Titres chinois',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Interface, texte courant, sous-titre chinois',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Chiffres, notes, code',
    'brand.type.web.title': 'Caractères du site',
    'brand.type.web.desc':
      'justfont est le mécène typographique de Taiwan.md ; la licence web ne couvre que le domaine taiwan.md. Chacun de ces caractères a un caractère de base en repli.',
    'brand.type.web.body': 'Texte courant · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Intertitres · jf Lanyang Hei',
    'brand.type.web.quote': 'Citations · jf Lanyang Ming',
    'brand.type.web.headline': "Titres d'article · Rixing Song No. 2",

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} icônes au trait : épaisseur 1,75, extrémités plates, angles vifs ; les surfaces sont figurées par des hachures plutôt que remplies.',
    'brand.icons.grammar.title': 'Grammaire',
    'brand.icons.grammar.aria': 'Schéma de la grille des icônes',
    'brand.icons.grammar.grid.term': 'Grille',
    'brand.icons.grammar.grid.desc':
      '24 unités, le dessin restant dans les 20 du centre ; coordonnées entières ou demi-entières.',
    'brand.icons.grammar.rows.term': 'Hachures',
    'brand.icons.grammar.rows.desc':
      "Deux au plus, espacées d'au moins 4 unités ; traits parallèles espacés d'au moins 3 unités.",
    'brand.icons.grammar.taiwan.term': 'Taïwan',
    'brand.icons.grammar.taiwan.desc':
      "L'icône island est calculée à partir du trait de côte, avec le même code que le symbole.",
    'brand.icons.grammar.color.term': 'Couleur',
    'brand.icons.grammar.color.desc':
      'Toujours currentColor : elle suit le texte.',
    'brand.icons.grammar.a11y.term': 'Accessibilité',
    'brand.icons.grammar.a11y.desc':
      'aria-hidden pour les icônes décoratives ; aria-label uniquement pour les boutons sans texte.',
    'brand.icons.grammar.names.term': 'Noms',
    'brand.icons.grammar.names.desc':
      'Un seul mot anglais en minuscules, jamais renommé après publication.',
    'brand.icons.group.category': 'Catégories',
    'brand.icons.group.interface': 'Interface',
    'brand.icons.group.content': 'Contenu',
    'brand.icons.group.count': '{n} icônes',
    'brand.icons.sizes.title': 'Tailles',
    'brand.icons.sizes.desc':
      'Les emoji du site sont remplacés par des icônes à la compilation, selon {n} correspondances ; les commentaires des lecteurs et les drapeaux restent tels quels.',
    'brand.icons.size.16': 'Barre de navigation, tableaux, étiquettes',
    'brand.icons.size.20': 'Dans le texte, boutons',
    'brand.icons.size.24': 'Cartes, étapes',
    'brand.icons.size.32': 'Grille des catégories, à côté des titres',
    'brand.icons.size.48': 'Grands titres, états vides',
    'brand.icons.label.island': 'Île principale',
    'brand.icons.label.scroll': 'Histoire',
    'brand.icons.label.contour': 'Géographie',
    'brand.icons.label.temple': 'Culture',
    'brand.icons.label.bowl': 'Gastronomie',
    'brand.icons.label.brush': 'Art',
    'brand.icons.label.music': 'Musique',
    'brand.icons.label.chip': 'Technologie',
    'brand.icons.label.leaf': 'Nature',
    'brand.icons.label.person': 'Personnes',
    'brand.icons.label.community': 'Société',
    'brand.icons.label.coins': 'Économie',
    'brand.icons.label.scooter': 'Mode de vie',
    'brand.icons.label.ballot': 'Politique',
    'brand.icons.label.search': 'Rechercher',
    'brand.icons.label.arrow': 'Aller',
    'brand.icons.label.arrow-up': 'Haut',
    'brand.icons.label.arrow-down': 'Bas',
    'brand.icons.label.chevron': 'Suivant',
    'brand.icons.label.chevron-left': 'Précédent',
    'brand.icons.label.chevron-down': 'Déplier',
    'brand.icons.label.chevron-up': 'Replier',
    'brand.icons.label.external': 'Lien externe',
    'brand.icons.label.menu': 'Menu',
    'brand.icons.label.check': 'Terminé',
    'brand.icons.label.close': 'Fermer',
    'brand.icons.label.alert': 'Attention',
    'brand.icons.label.info': 'Information',
    'brand.icons.label.question': 'Question',
    'brand.icons.label.ban': 'Interdit',
    'brand.icons.label.clock': 'Heure',
    'brand.icons.label.calendar': 'Date',
    'brand.icons.label.id': "Pièce d'identité",
    'brand.icons.label.link': 'Lien',
    'brand.icons.label.refresh': 'Actualiser',
    'brand.icons.label.copy': 'Copier',
    'brand.icons.label.share': 'Partager',
    'brand.icons.label.download': 'Télécharger',
    'brand.icons.label.eye': 'Voir',
    'brand.icons.label.pin': 'Lieu',
    'brand.icons.label.flag': 'Marqueur',
    'brand.icons.label.mail': 'Courrier',
    'brand.icons.label.comment': 'Commentaire',
    'brand.icons.label.language': 'Langue',
    'brand.icons.label.globe': 'Monde',
    'brand.icons.label.home': 'Accueil',
    'brand.icons.label.pen': 'Écrire',
    'brand.icons.label.clip': 'Pièce jointe',
    'brand.icons.label.save': 'Enregistrer',
    'brand.icons.label.code': 'Code',
    'brand.icons.label.branch': 'Branche',
    'brand.icons.label.commit': 'Commit',
    'brand.icons.label.play': 'Lecture',
    'brand.icons.label.pause': 'Pause',
    'brand.icons.label.stop': 'Arrêt',
    'brand.icons.label.volume': 'Lecture à voix haute',
    'brand.icons.label.type': 'Taille du texte',
    'brand.icons.label.sun': 'Clair',
    'brand.icons.label.moon': 'Sombre',
    'brand.icons.label.book': 'Livre',
    'brand.icons.label.archive': 'Document',
    'brand.icons.label.news': 'Reportage',
    'brand.icons.label.chart': 'Données',
    'brand.icons.label.map': 'Carte',
    'brand.icons.label.mountain': 'Montagne',
    'brand.icons.label.wave': 'Mer',
    'brand.icons.label.seed': 'Pousse',
    'brand.icons.label.city': 'Ville',
    'brand.icons.label.civic': 'Institution publique',
    'brand.icons.label.train': 'Transports',
    'brand.icons.label.lantern': 'Lanterne',
    'brand.icons.label.camera': 'Image',
    'brand.icons.label.screen': 'Écran',
    'brand.icons.label.mic': 'Microphone',
    'brand.icons.label.headphones': 'Son',
    'brand.icons.label.art': 'Palette',
    'brand.icons.label.cap': 'Apprentissage',
    'brand.icons.label.briefcase': 'Travail',
    'brand.icons.label.medical': 'Soins médicaux',
    'brand.icons.label.balance': 'Comparer',
    'brand.icons.label.heart': 'Favori',
    'brand.icons.label.trophy': 'Réussite',
    'brand.icons.label.spark': 'Point fort',
    'brand.icons.label.shield': 'Protection',
    'brand.icons.label.tool': 'Outil',
    'brand.icons.label.network': 'Réseau',
    'brand.icons.label.dna': 'Organisme',
    'brand.icons.label.bug': 'Signaler un bogue',
    'brand.icons.label.door': 'Entrée',
    'brand.icons.label.dice': 'Hasard',
    'brand.icons.label.plug': 'Connexion',
    'brand.icons.label.antenna': 'Signal',
    'brand.icons.label.flame': 'Tendance',
    'brand.icons.label.brain': 'Conscience',
    'brand.icons.label.bone': 'Squelette',
    'brand.icons.label.lungs': 'Respiration',
    'brand.icons.label.petri': 'Mise en culture',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      "Les carreaux s'assemblent un à un en mur ; les lignes topographiques de l'île principale et les bandes génétiques des articles sont les deux autres graphismes.",
    'brand.graphics.wall.title': 'Mur de carreaux',
    'brand.graphics.wall.desc':
      'Les angles de quatre carreaux forment une fleur à leur jonction. Le carreau du symbole est mêlé au mur et suit les mêmes règles que tous les autres.',
    'brand.graphics.wall.alt': 'Mur de carreaux de majolique {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Spécifications',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} carreaux, {kinds} motifs',
    'brand.graphics.wall.useIn':
      "Grandes surfaces de l'accueil et des catégories, couvertures de présentation, toiles de fond d'événements",
    'brand.graphics.wall.notIn':
      "Le corps des articles ; ne jamais réduire au point qu'on ne distingue plus les carreaux un à un",
    'brand.graphics.close.alt': 'Mur de carreaux de majolique, vu de près',
    'brand.graphics.close.caption':
      'Le mur de carreaux vu de près : les angles de quatre carreaux forment une fleur à leur jonction',
    'brand.graphics.mold.title': 'Un moule, plusieurs émaux',
    'brand.graphics.mold.desc':
      "Le même moule avec un autre émail, c'est un autre carreau.",
    'brand.graphics.mold.alt': 'Le même moule en huit émaux',
    'brand.graphics.macro.alt': "L'émail d'un carreau de majolique, vu de près",
    'brand.graphics.macro.caption':
      "Cuisson : l'émail s'épaissit au bord des lignes en relief, les surfaces planes ondulent et portent quelques défauts d'une cuisson normale",
    'brand.graphics.ridge.title': 'Lignes topographiques',
    'brand.graphics.ridge.desc':
      "L'île principale de Taïwan est découpée en {n} lignes, soulevées selon l'altitude réelle ; la ligne du tropique du Cancer est en Vert de Taïwan.",
    'brand.graphics.ridge.history':
      "Le symbole de la v2, « Île en lignes », est ce même graphisme posé à plat. Depuis la v3, le symbole est toujours le carreau de majolique, et l'Île en lignes ne sert plus que de graphisme.",
    'brand.graphics.ridge.flat.aria': 'Symbole de Taiwan.md : Île en lignes',
    'brand.graphics.ridge.raised.aria':
      "Lignes topographiques : l'île principale de Taïwan en {n} lignes, soulevées selon l'altitude réelle",
    'brand.graphics.ridge.flat.label': 'À plat',
    'brand.graphics.ridge.flat.text': 'Île en lignes, {n} lignes',
    'brand.graphics.ridge.raised.label': 'Soulevé',
    'brand.graphics.ridge.raised.text':
      "Lignes topographiques, {n} lignes, la hauteur de chaque point tirée de l'altitude réelle",
    'brand.graphics.ridge.useIn':
      'Pages de données, pages de cartes, partout où il est question du relief de Taïwan',
    'brand.graphics.ridge.notIn':
      'Le corps des articles ; jamais comme motif de fond couvrant toute une surface',
    'brand.graphics.ridge.lift.term': 'Élévation',
    'brand.graphics.ridge.lift.desc':
      'Le point le plus haut ne dépasse pas 15 % de la hauteur de la mise en page',
    'brand.graphics.genes.title': 'Bande génétique',
    'brand.graphics.genes.desc':
      "Une rangée de pixels de l'image de couverture d'une carte d'article, étirée en bande de couleur : toutes les couleurs viennent de l'article lui-même. Le concept vient de la bande génétique de la charte graphique CHEYUWU 2023.",
    'brand.graphics.genes.owl': 'Kétoupa roux',
    'brand.graphics.genes.taiwania': "L'épée Yitian du fleuve Da'an",
    'brand.graphics.genes.typhoon': 'Typhons',
    'brand.graphics.genes.nightMarket': 'Culture des marchés de nuit',
    'brand.graphics.genes.soySauce': 'Sauce soja taïwanaise',
    'brand.graphics.genes.breakfast': 'Culture du petit-déjeuner taïwanais',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      "Chacun des treize grands thèmes a son carreau. Le centre porte le motif de ce thème ; les angles et les bords sont les mêmes que sur les carreaux du mur, de sorte qu'une fois les treize assemblés, les fleurs d'angle s'ouvrent toujours entières.",
    'brand.categories.set.title': 'Les treize carreaux',
    'brand.categories.set.redrawn':
      'Les carreaux {names} ont déjà été redessinés à la manière des carreaux de majolique réels ; les {n} carreaux marqués « Premier jet » le seront de la même façon.',
    'brand.categories.set.all':
      'Les treize carreaux sont dessinés à la manière des carreaux de majolique réels : sujets dessinés en grand qui se chevauchent, chaque surface de couleur cernée de lignes en relief.',
    'brand.categories.firstRound': 'Premier jet',
    'brand.categories.tile.alt':
      'Carreau thématique {name} : {motif}, émail {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Méthode de dessin',
    'brand.categories.method.desc':
      "D'après les carreaux de majolique vendus à Taïwan pendant la période coloniale japonaise : regarder des carreaux réels avant de dessiner.",
    'brand.categories.method.rule.1':
      "Chercher d'abord un modèle réel : pour les sujets que de vrais carreaux ont représentés, suivre leur composition et leur facture ; pour les sujets absents des carreaux réels (la technologie ou la politique, par exemple), garder le sujet du premier jet et le dessiner de la même manière.",
    'brand.categories.method.rule.2':
      'Dessiner les sujets en grand et les faire se chevaucher, sans les laisser flotter chacun de son côté sur le fond.',
    'brand.categories.method.rule.3':
      "Les formes portent dégradés et textures : la pêche passe du rouge carmin au vert pâle, chaque alvéole de l'ananas reçoit une touche d'émail brillant.",
    'brand.categories.method.rule.4':
      'Les feuilles sont à moitié foncées et à moitié claires, séparées par une nervure centrale.',
    'brand.categories.method.rule.5':
      "Chaque surface de couleur est cernée de lignes en relief. Celles-ci n'ont que deux épaisseurs : les contours extérieurs aussi épais que ceux des fleurs d'angle, les divisions intérieures d'un cran plus fines ; ce qui est devant recouvre les lignes en relief de ce qui est derrière.",
    'brand.categories.method.rule.6':
      "Les détails sont des surfaces de couleur, pas des traits fins : les marques des pétales, la peinture, les perles, les nœuds sont autant de plages d'émail distinctes.",
    'brand.categories.method.center.term': 'Centre du carreau',
    'brand.categories.method.center.desc':
      "Un thème par carreau. Le motif est dessiné dans une zone en croix (les angles sont réservés aux fleurs d'angle, le milieu des bords aux boutons floraux), son centre de gravité à moins de 2 % du centre du carreau dans toutes les directions",
    'brand.categories.method.glaze.term': 'Émail',
    'brand.categories.method.glaze.desc':
      "Six émaux pour l'instant : Acacia pour la géographie et la nature, Brique rouge pour l'histoire et la politique, Pirolle pour la société et les personnes, Jaune crème pour la gastronomie et le mode de vie, Bougainvillier pour l'art, la musique et la culture, Mélia pour l'économie et la technologie. La répartition n'est pas arrêtée",
    'brand.categories.method.useIn':
      "Les treize grands thèmes de la page d'accueil (mise en page encore à l'essai)",
    'brand.categories.method.details.term': 'Détails',
    'brand.categories.method.details.desc':
      " : principes de dessin et retours d'expérience, avec un outil de vérification du centre de gravité",

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      "Angles droits, filets fins, espaces blancs ; parler comme si l'on présentait Taïwan à un ami.",
    'brand.layout.measure.title': 'Largeurs de texte',
    'brand.layout.measure.desc': 'Les valeurs sont dans',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Accueil, À propos, Journal',
    'brand.layout.measure.article': 'Articles sur deux colonnes',
    'brand.layout.measure.wide': 'Listes, données, chronologie',
    'brand.layout.spacing.term': 'Espacements',
    'brand.layout.spacing.desc': 'Cinq niveaux : 1,5 / 2 / 2,5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Arrondis',
    'brand.layout.radius.desc':
      'Angles droits pour le symbole et les lignes ; cartes 8 px ; étiquettes 16 px ; aucun sur les photos',
    'brand.layout.shadow.term': 'Ombres',
    'brand.layout.shadow.desc':
      'Réservées aux menus et fenêtres contextuelles qui flottent au-dessus du contenu ; les cartes utilisent un filet de 1 px',
    'brand.layout.voice.title': 'Ton',
    'brand.layout.voice.desc':
      "Prendre position, oui, mais preuves à l'appui. La retenue dans l'écriture est définie dans MANIFESTO §11.",
    'brand.layout.voice.yes': 'À dire',
    'brand.layout.voice.no': 'À éviter',
    'brand.layout.voice.yes.1':
      "En 1988, un photographe entre dans les salines de Yunlin, son matériel sur l'épaule.",
    'brand.layout.voice.no.1':
      'Bienvenue à Taïwan, la belle île au trésor ! Partons ensemble à la découverte…',
    'brand.layout.voice.yes.2':
      "Un couple de kétoupas roux a besoin de six kilomètres de cours d'eau pour subsister.",
    'brand.layout.voice.no.2':
      'Pour bâtir un écosystème du savoir plus beau, nous progressons sans relâche.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      "Chaque citation reçoit un niveau et chaque article un indice des sources. Le niveau est marqué à la fois par la couleur, un symbole et un texte, pour rester lisible si l'un des trois manque.",
    'brand.sources.grades.title': 'Quatre niveaux',
    'brand.sources.grades.desc':
      "Une même famille de verts, du foncé au clair, pour que les personnes daltoniennes distinguent les niveaux par la luminosité. Le texte est toujours à l'encre et respecte WCAG AA. Les définitions suivent le tableau de SOURCES.md.",
    'brand.sources.col.sample': 'Échantillon',
    'brand.sources.col.glyph': 'Symbole',
    'brand.sources.col.color': 'Couleur (clair / sombre)',
    'brand.sources.col.def': 'Définition',
    'brand.sources.glyph.h': 'Trois barres pleines',
    'brand.sources.glyph.m': 'Deux barres pleines',
    'brand.sources.glyph.l': 'Une barre pleine',
    'brand.sources.glyph.u': 'Trois barres vides, contour en pointillé',
    'brand.sources.unrated.title': 'Ce qui distingue Non classé de Faible',
    'brand.sources.unrated.desc':
      "Faible est un jugement déjà rendu : blogs personnels, reprises et sites sans responsable identifiable. Non classé signifie que le tableau ne couvre pas encore ce site. Pour l'instant il compte comme Faible, mais la page ne doit pas l'étiqueter Faible ; il utilise donc des barres vides et un contour en pointillé au lieu d'une barre pleine.",
    'brand.sources.score.title': 'Indice des sources',
    'brand.sources.score.desc':
      "L'encadré de synthèse met l'indice en avant ; la barre voisine montre la composition, et « Comment les sources sont classées » s'ouvre sur une ligne par niveau. Les règles de calcul et les réserves viennent à la fin, en petits caractères.",
    'brand.sources.score.color':
      "L'indice est toujours à l'encre et ne change pas de couleur selon les tranches. Il résume une composition, et du rouge, de l'orange ou du vert se liraient comme un verdict. Pour savoir d'où vient le chiffre, lisez la barre.",
    'brand.sources.use.title': 'Usage',
    'brand.sources.use.1':
      'Liste des références : une étiquette à contour au début de chaque note.',
    'brand.sources.use.2':
      'Encadré de synthèse : des chiffres sans contour à côté de la barre, des étiquettes à contour dans la légende.',
    'brand.sources.use.3':
      "Carte de survol des notes : l'étiquette passe sur la première ligne de la carte et le titre de la source reste entier.",
    'brand.sources.use.code.before':
      'Les trois usages appellent le même composant, ',
    'brand.sources.use.code.after':
      " ; n'écrivez jamais l'étiquette à la main.",
    'brand.sources.dont.title': 'À éviter',
    'brand.sources.dont.color.title': 'La couleur seule',
    'brand.sources.dont.color.desc':
      'Sans symbole ni texte, les lecteurs daltoniens ne distinguent pas les niveaux.',
    'brand.sources.dont.traffic.title': 'Indice en feu tricolore',
    'brand.sources.dont.traffic.desc':
      "L'indice résume une composition ; le colorer se lit comme un verdict.",
    'brand.sources.dont.bare.title': 'Texte nu collé au titre',
    'brand.sources.dont.bare.desc':
      'Affichez le niveau avec le composant pour que la carte de survol puisse le déplacer.',
    'brand.sources.dont.alarm.title': 'Faible ou Non classé en alerte',
    'brand.sources.dont.alarm.desc':
      "Faible est un type de source et Non classé n'est pas encore évalué ; aucun des deux ne signifie que l'article est faux.",

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Sous 64 px, la version en aplat ; les grandes surfaces reviennent au mur de carreaux ; le symbole et le texte toujours sur un fond uni.',
    'brand.apps.web.title': 'Site web',
    'brand.apps.web.desc':
      "Le carreau de l'en-tête ne mesure que 22 px : il utilise la version en aplat. Les grandes surfaces de la page d'accueil reviennent au mur de carreaux ; le titre est posé sur le papier sous le mur, jamais par-dessus.",
    'brand.apps.web.home.label': 'Accueil',
    'brand.apps.web.home.text':
      "Mur de carreaux pleine largeur, d'une hauteur d'environ un tiers du premier écran ; titre et bouton sur le papier sous le mur",
    'brand.apps.web.header.label': 'En-tête, taille réelle',
    'brand.apps.web.header.text':
      'Hauteur de capitale du bloc-marque 13 px, carreau de 22 px, version en aplat ; en mode sombre, version en aplat sombre',
    'brand.apps.web.card.label': "Carte d'article",
    'brand.apps.web.card.text':
      "Image de couverture et bande génétique, sans carreau : les couleurs propres à l'article passent d'abord",
    'brand.apps.share.title': 'Partage',
    'brand.apps.share.desc':
      "Les images de partage doivent montrer le carreau assez grand pour qu'on voie les fleurs : hauteur de capitale du bloc-marque d'au moins 38 px, carreau de 64 px ou plus, en version rendue.",
    'brand.apps.share.og.label': 'Image de partage OG',
    'brand.apps.share.og.text': '1200 × 630, le mur à fond perdu sur la droite',
    'brand.apps.share.spore.label': 'Publication sociale (spore), carrée',
    'brand.apps.share.spore.text': '1080 × 1080, mur en haut, texte en bas',
    'brand.apps.devices.title': 'Application et onglets',
    'brand.apps.devices.desc':
      "L'icône de l'application est le carreau entier, sans fond ajouté ; les onglets du navigateur utilisent la version figée de 16 px.",
    'brand.apps.devices.appLight.alt': "Icône de l'application, claire",
    'brand.apps.devices.appDark.alt': "Icône de l'application, sombre",
    'brand.apps.devices.homeLight': "Écran d'accueil, clair",
    'brand.apps.devices.homeDark': "Écran d'accueil, sombre",
    'brand.apps.devices.tabs.label': "Onglets et gamme d'icônes, taille réelle",
    'brand.apps.devices.tabs.text': '192 · 128 · 64 rendu, 32 aplat, 16 figé',
    'brand.apps.print.title': 'Présentations et impression',
    'brand.apps.print.desc':
      'Les couvertures de présentation prennent le mur comme fond, le contenu posé sur une carte de papier ; les autocollants sont découpés le long du bord du carreau, avec une marge blanche.',
    'brand.apps.print.slide.label': 'Couverture de présentation',
    'brand.apps.print.stickerLight.alt': 'Autocollant, clair',
    'brand.apps.print.stickerDark.alt': 'Autocollant, sombre',
    'brand.apps.print.sticker.label': 'Autocollant',
    'brand.apps.print.sticker.text':
      'Découpe à la forme le long du bord du carreau, marge blanche de 3 mm',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      "Contenus sous CC BY-SA 4.0, code sous MIT : les ressources d'identité sont ouvertes elles aussi. Le nom Taiwan.md demande une autorisation préalable.",
    'brand.use.rights.title': 'Qui peut utiliser quoi, et comment',
    'brand.use.free.title': 'Sans demander',
    'brand.use.free.1':
      'Mentionner Taiwan.md dans un reportage, une critique, un enseignement ou une recherche',
    'brand.use.free.2':
      'Boutons, badges et diapositives renvoyant vers taiwan.md',
    'brand.use.free.3':
      'Utiliser tels quels les fichiers de la section Téléchargements',
    'brand.use.free.4': 'Les icônes au trait (MIT)',
    'brand.use.credit.title': 'En citant la source',
    'brand.use.credit.1':
      'Sites dérivés (forks) qui reprennent la mise en page, les icônes ou la méthode de génération des lignes topographiques',
    'brand.use.credit.2':
      'Écrire « Built on Taiwan.md » dans le pied de page ou le README, avec un lien retour',
    'brand.use.ask.title': "Demander d'abord",
    'brand.use.ask.1':
      'Laisser entendre un caractère officiel, une caution ou un partenariat',
    'brand.use.ask.2':
      'Produits dérivés, collecte de fonds, campagnes électorales ou propagande politique',
    'brand.use.ask.3':
      'Versions modifiées qui portent toujours le nom Taiwan.md',
    'brand.use.ask.4':
      'Utiliser le générateur de carreaux ou des images de carreaux en dehors de Taiwan.md, y compris sur des sites dérivés et dans des produits commerciaux',
    'brand.use.ask.tile.before':
      "Générateur de carreaux et images de carreaux : contacter d'abord l'auteur, Che-Yu Wu, via",
    'brand.use.ask.tile.after': '(licence : docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Nom Taiwan.md et autres usages de la marque :',
    'brand.use.forkbar.title': "Bandeau d'attribution des sites dérivés",
    'brand.use.forkbar.desc':
      "Pour les sites dérivés, à placer tout en haut de la page ou dans le pied de page. Pour créer votre propre symbole avec le générateur de carreaux, obtenez d'abord l'accord de l'auteur, Che-Yu Wu (cheyuwu.com).",
    'brand.use.forkbar.before':
      "Japan.md repose sur l'architecture de base de connaissances de",
    'brand.use.forkbar.after': '(open source)',
    'brand.use.misuse.title': 'Usages incorrects',
    'brand.use.misuse.glaze.title': 'Émaux hors palette',
    'brand.use.misuse.glaze.desc':
      'Les émaux se choisissent uniquement parmi les deux préréglages et les huit émaux de la grammaire.',
    'brand.use.misuse.stretch.title': 'Étirer ou écraser',
    'brand.use.misuse.stretch.desc': 'Le carreau est carré.',
    'brand.use.misuse.rotate.title': 'Faire pivoter',
    'brand.use.misuse.rotate.desc': "Le nord de l'île est toujours en haut.",
    'brand.use.misuse.dark.title': 'Préréglage clair sur fond sombre',
    'brand.use.misuse.dark.desc':
      'Sur fond sombre, le fond vert bouteille du carreau perd son contour ; utiliser alors le préréglage sombre.',
    'brand.use.misuse.flat.title': 'Version en aplat en grand format',
    'brand.use.misuse.flat.desc':
      'La version en aplat est réservée aux tailles de 32 px et moins ; à partir de 64 px, utiliser la version rendue.',
    'brand.use.misuse.crop.title': "Rogner les fleurs d'angle",
    'brand.use.misuse.crop.desc':
      "Chaque angle est un quart de fleur ; rognés, les carreaux ne s'assemblent plus en mur.",
    'brand.use.misuse.flag.title': 'Un drapeau national à la place du symbole',
    'brand.use.misuse.flag.desc':
      "Taiwan.md n'est ni un gouvernement ni un parti politique.",
    'brand.use.misuse.photo.title': 'Posé directement sur une photo',
    'brand.use.misuse.photo.desc':
      'Poser le carreau sur un fond uni, avec une zone de protection autour.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      "Par défaut, on fournit les deux PNG « Symbole, clair » et « Symbole, sombre ». Les fichiers vectoriels n'ont pas la texture de l'émail : ils servent à l'impression et à la découpe.",
    'brand.downloads.render.title': 'Symbole, version rendue',
    'brand.downloads.render.note':
      'À utiliser à partir de 64 px ; PNG sur fond transparent.',
    'brand.downloads.render.light': 'Symbole, clair {n}',
    'brand.downloads.render.dark': 'Symbole, sombre {n}',
    'brand.downloads.vector.title': 'Symbole, vectoriel',
    'brand.downloads.vector.note':
      "Pour l'impression et la découpe laser ; sans texture d'émail.",
    'brand.downloads.vector.light': 'Vectoriel, clair',
    'brand.downloads.vector.dark': 'Vectoriel, sombre',
    'brand.downloads.vector.mono': 'Vectoriel, monochrome',
    'brand.downloads.vector.wordmark': 'Logotype',
    'brand.downloads.small.title': 'Petites tailles',
    'brand.downloads.small.note': '32 px en aplat, 16 px figé.',
    'brand.downloads.small.light': '{n} px, clair',
    'brand.downloads.small.dark': '{n} px, sombre',
    'brand.downloads.wall.title': 'Mur de carreaux et couleurs',
    'brand.downloads.wall.wall': 'Mur de carreaux 4800 × 1920',
    'brand.downloads.wall.glazeTokens': "Tokens d'émail",
    'brand.downloads.wall.uiTokens': "Tokens de couleur de l'interface",
    'brand.downloads.ridge.title': 'Lignes topographiques',
    'brand.downloads.ridge.note':
      'Élément graphique, pour les pages de données et de cartes. Le symbole Île en lignes de la v2 a été retiré.',
    'brand.downloads.ridge.light': 'Lignes topographiques, fond clair',
    'brand.downloads.ridge.dark': 'Lignes topographiques, fond sombre',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      "Le symbole devient un carreau de majolique : l'île principale de Taïwan sertie au centre, un motif craquelé en trois couleurs, un quart de rose à chaque angle. Ajout des deux préréglages d'émail, du visuel principal variable et du mur de carreaux ; les rendus sont cuits à l'avance avant d'être mis en page. Le symbole Île en lignes est retiré et conservé comme élément graphique (lignes topographiques).",
    'brand.colophon.v2_2':
      'Logotype passé à la seule famille Newsreader, sous-titre chinois à Source Han Sans, symbole à {n} lignes.',
    'brand.colophon.v2_0':
      'Symbole Île en lignes, tokens de couleur en deux modes, icônes au trait, ce manuel.',
    'brand.colophon.v1_0':
      "Le logo de l'en-tête extrait pour la première fois comme ressource livrable.",
    'brand.colophon.credits.before':
      "Méthode inspirée du système d'identité de la base de connaissances NCKU ICID et de la charte graphique CHEYUWU 2023. Recherche de design : ",
    'brand.colophon.credits.mid': '. Code source et licences des polices : ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': "Fond d'émail",
    'brand.data.role.tile-island': "Corps de l'île",
    'brand.data.role.tile-island2': 'Île, seconde couleur',
    'brand.data.role.tile-petal': 'Pétales',
    'brand.data.role.tile-petal2': 'Couronne autour du cœur',
    'brand.data.role.tile-core': 'Cœur de la fleur',
    'brand.data.role.tile-leaf': 'Feuilles',
    'brand.data.role.tile-line': 'Lignes en relief',
    'brand.data.corner.rose': 'rose',
    'brand.data.corner.fan': 'éventail rond',
    'brand.data.corner.round-petal': 'pétales ronds',
    'brand.data.corner.cross-leaf': 'feuilles en croix',
    'brand.data.fill.two-tone': 'bicolore',
    'brand.data.fill.scale': 'écailles',
    'brand.data.fill.vein': 'nervures',
    'brand.data.fill.crackle': 'craquelé',
    'brand.data.glaze.mark-light': 'Symbole, clair',
    'brand.data.glaze.mark-dark': 'Symbole, sombre',
    'brand.data.glaze.magpie': 'Pirolle',
    'brand.data.glaze.brick': 'Brique rouge',
    'brand.data.glaze.bougainvillea': 'Bougainvillier',
    'brand.data.glaze.acacia': 'Acacia',
    'brand.data.glaze.cream': 'Jaune crème',
    'brand.data.glaze.chinaberry': 'Mélia',
    'brand.data.motif.history': 'Rouleau',
    'brand.data.motif.geography': 'Courbes de niveau (montagne)',
    'brand.data.motif.culture': 'Temple',
    'brand.data.motif.food': 'Ananas, pêche, banane',
    'brand.data.motif.art': 'Palette',
    'brand.data.motif.music': 'Yueqin (luth en forme de lune)',
    'brand.data.motif.technology': 'Puce, orchidée papillon',
    'brand.data.motif.nature': 'Lis de Formose',
    'brand.data.motif.people': 'Profil en relief',
    'brand.data.motif.society': 'Personnes en cercle',
    'brand.data.motif.economy': 'Pièces anciennes',
    'brand.data.motif.lifestyle': 'Scooter',
    'brand.data.motif.politics': 'Urne',
    'brand.data.datacolor.formosan-green': 'Vert de Taïwan',
    'brand.data.datacolor.magpie-blue': 'Bleu pirolle',
    'brand.data.datacolor.bougainvillea': 'Bougainvillier',
    'brand.data.datacolor.acacia-green': 'Vert acacia',
    'brand.data.datacolor.chinaberry-purple': 'Violet mélia',
    'brand.data.datacolor.brick-orange': 'Orange brique',
  },
} as const;
