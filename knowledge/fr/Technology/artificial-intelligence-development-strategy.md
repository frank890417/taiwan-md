---
title: "Développement de l'intelligence artificielle à Taïwan et stratégies futures : le ticket d'entrée matériel est en main, où se jouera la prochaine bataille ?"
description: "Le 8 octobre 2024, le prix Nobel de physique est décerné à Hopfield et Hinton, le lendemain celui de chimie aux trois créateurs d'AlphaFold. Le 29 mai de la même année, Jensen Huang déguste des omelettes aux huîtres au marché de nuit de Ningxia à Taipei avec Morris Chang. Taïwan fabrique 90 % des serveurs IA mondiaux et 72 % des puces avancées, pourtant l'île est absente des réponses aux énigmes de 42 ans sur les réseaux de neurones et de 50 ans sur le repliement des protéines. Des Taiwan AI Labs fondées par le créateur de PTT, Ethan Tu, au modèle LLM en chinois traditionnel TAIDE soutenu par le Conseil national des sciences et technologies, cette île peut-elle se contenter d'être une usine de sous-traitance ?"
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Intelligence artificielle',
    'IA',
    'Semi-conducteurs',
    'Politique technologique',
    'Transformation numérique',
    'Prix Nobel',
    'AlphaFold',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md'
difficulty: 'advanced'
readingTime: 18
featured: true
lastVerified: 2026-05-19
lastHumanReview: true
image: '/article-images/technology/alphafold-cbln1-structure-2025.webp'
imageCredit: 'BQUB25-UPoch (own work, AlphaFold + PyMOL)'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png'
translatedFrom: 'Technology/台灣人工智慧發展與未來策略.md'
sourceCommitSha: 'b22767fc05'
sourceContentHash: 'sha256:712349c439e19c5e'
sourceBodyHash: 'sha256:c9bd2279625f6cd9'
translatedAt: '2026-12-19T00:11:11.286299+00:00'
---

# Développement de l'IA à Taïwan et stratégie future : le ticket d'entrée matériel est en main, où se jouera la prochaine bataille

> **Aperçu en 30 secondes :** Le 8 octobre 2024, le prix Nobel de physique est décerné au physicien à l'origine du réseau de Hopfield et au scientifique cognitif à l'origine de la rétropropagation[^N1]. Le lendemain, 9 octobre, le prix Nobel de chimie récompense trois chercheurs qui ont résolu grâce à l'IA l'énigme du repliement des protéines vieille de cinquante ans[^N2]. Le 29 mai de la même année, le PDG de NVIDIA, Huang Ren-hsun, apparaît au marché de nuit de Ningxia à Taipei aux côtés de Chang Chung-mou, Lin Bai-li et Tsai Li-hsing pour manger une omelette aux huîtres. TSMC détient 72 % des parts de marché mondial de la fonderie de wafers, tandis que Foxconn, Quanta et Wistron produisent ensemble neuf dixièmes des serveurs IA de la planète. Mais dans ce rituel scientifique qui, en l'espace de deux jours, confère sa légitimité à quarante-deux ans d'histoire des réseaux de neurones, aucun nom ne vient de Taïwan. Du laboratoire d'IA de Taïwan fondé par Tu Yi-chin, créateur de PTT, au grand modèle de langue en chinois traditionnel TAIDE sur lequel le gouvernement mise, un pari est en cours : passer de « fabriquer de l'IA » à « devenir de l'IA ».

---

## 42 ans de reconnaissance : deux Nobel en deux jours en 2024

Le matin du 8 octobre 2024, à Stockholm. L'Académie royale des sciences de Suède annonce que le prix Nobel de physique de l'année est décerné à deux scientifiques de l'IA : John J. Hopfield, professeur émérite de Princeton âgé de 91 ans, et Geoffrey Hinton, 76 ans, qui avait quitté Google cinq mois plus tôt. Le prix de 11 millions de couronnes suédoises est partagé à parts égales[^N1].

Le comité de sélection a motivé sa décision par « des découvertes et inventions fondamentales qui permettent l'apprentissage automatique avec des réseaux de neurones artificiels » (for foundational discoveries and inventions that enable machine learning with artificial neural networks)[^N1]. C'est la première fois dans l'histoire du Nobel de physique que le prix est attribué directement au domaine des réseaux de neurones.

Le lendemain, le 9 octobre, le prix de chimie. Trois lauréats : David Baker de l'Université de Washington, ainsi que deux chercheurs de DeepMind, Demis Hassabis et John Jumper. Baker reçoit la moitié du prix, Hassabis et Jumper se partagent l'autre moitié[^N2]. La motivation est divisée en deux parties : la première pour la « conception computationnelle de protéines » de Baker, la seconde pour la « prédiction de la structure des protéines » de Hassabis et Jumper.

Deux jours, deux Nobel, tous deux liés à l'IA. C'est sans précédent dans l'histoire des prix Nobel.

Comparons les échéances : lorsque Hopfield publie en 1982 dans les _Annales de l'Académie nationale des sciences des États-Unis_ (PNAS) son article intitulé « Neural networks and physical systems with emergent collective computational abilities », il vient tout juste de passer de la physique de la matière condensée aux neurosciences[^N3]. De 1982 à 2024, soit 42 ans exactement. L'article de 1986 où Hinton et Rumelhart transforment l'algorithme de rétropropagation en outil utilisable[^N4] a attendu 38 ans avant d'être couronné. AlphaFold, depuis sa première apparition au CASP13 en 2018 jusqu'au Nobel 2024, n'a eu besoin que de 6 ans.

En définitive, ces deux jours de Nobel n'ont pas récompensé ChatGPT, mais ces quelques articles vieux de trente ou quarante ans que personne ne comprenait à l'époque. Le décalage entre recherche fondamentale et applications industrielles a toujours été ainsi.

![Portrait officiel de Geoffrey E. Hinton lors de la semaine du Nobel à Stockholm le 8 décembre 2024, costume sombre, cheveux blancs, expression calme face à l'objectif](/article-images/technology/hinton-nobel-2024.webp)
_Geoffrey Hinton, lauréat du prix Nobel de physique 2024, semaine du Nobel à Stockholm. Photo : Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>)._

## Le dîner à plusieurs billions de dollars au marché de nuit de Ningxia

Le soir du 29 mai 2024, à la veille de l'ouverture du Computex, un groupe de convives inhabituels est apparu au marché de nuit de Ningxia à Taipei. Le PDG de NVIDIA, Huang Jen-hsun, accompagné du fondateur de TSMC, Chang Chung-mou, du président de Quanta, Lin Pai-li, et du PDG de MediaTek, Tsai Li-hsing, se serraient devant un stand pour manger des omelettes aux huîtres[^1]. Des passants ont reconnu Huang Jen-hsun, qui a été instantanément encerclé par des fans et des journalistes, une scène digne d'une chasse aux stars.

La capitalisation boursière cumulée des entreprises représentées à ce dîner dépasse plusieurs billions de dollars. Mais la vraie histoire ne se joue pas à table, elle se trouve dans la chaîne industrielle qui se cache derrière : les entreprises que ces personnes représentent soutiennent l'infrastructure physique mondiale du calcul IA. Lors de ce voyage à Taïwan, Huang Jen-hsun a déclaré publiquement : « Taïwan est l'un des pays les plus importants au monde. »[^2] Ce n'est pas une formule de politesse. Sans Taïwan, les fondations matérielles de la révolution de l'IA n'existeraient pas.

Né à Taipei en 1963, Huang Jen-hsun a passé son enfance à Tainan avant d'émigrer aux États-Unis à l'âge de neuf ans[^3]. L'entreprise NVIDIA qu'il a cofondée en 1993 est aujourd'hui synonyme de puces IA. Chaque GPU avancé conçu par NVIDIA, des A100 et H100 qui ont entraîné ChatGPT jusqu'à la dernière série Blackwell, est confié à TSMC pour sa fabrication[^4].

Quatre mois plus tard, les deux listes des prix Nobel annoncées à Stockholm ne contenaient aucun nom lié à ce dîner. Ce décalage n'est pas une coïncidence, c'est un fait structurel.

---

## Matériel : une île qui soutient toute la révolution de l'IA

La position de Taïwan dans la chaîne d'approvisionnement en matériel pour l'IA est telle que le terme « crucial » reste encore trop faible.

Dans le maillon de la fabrication de puces, TSMC a capté 72 % des parts de revenus du marché mondial de la fonderie de wafers en 2025[^5]. Sur les nœuds les plus avancés, 7 nm et moins, la part de marché de TSMC dépasse 90 %. NVIDIA détient environ 86 % du marché des GPU pour l'IA, et ces GPU sont presque tous fabriqués par TSMC[^6]. La grande majorité de la puissance de calcul mondiale utilisée pour entraîner et faire tourner les modèles d'IA naît dans les salles blanches de Taïwan.

Une fois les puces produites, elles doivent être assemblées en serveurs pour entrer dans les centres de données. Ce maillon est également dominé par Taïwan. Les trois grands ODM — Foxconn (Hon Hai), Quanta et Wistron — produisent ensemble environ 90 % des serveurs IA mondiaux[^7]. En 2025, le chiffre d'affaires annuel de chacune de ces trois entreprises a dépassé NT$1 000 milliards (environ 32 milliards USD), et les revenus des serveurs IA ont pour la première fois dépassé ceux de l'électronique grand public au deuxième trimestre[^8].

La performance des puces IA ne dépend pas seulement de la finesse de gravure, mais aussi de la technologie d'empaquetage. La technologie d'empaquetage avancé CoWoS (Chip on Wafer on Substrate) de TSMC est la clé permettant aux GPU haut de gamme de NVIDIA d'atteindre leurs objectifs de performance. En 2026, la seule demande de NVIDIA en wafers CoWoS est estimée à 595 000 unités, soit 60 % de la demande mondiale totale[^9].

Foxconn collabore qui plus est avec NVIDIA et le gouvernement taïwanais pour construire à Kaohsiung une usine IA / supercalculateur de classe 100 mégawatts (MW), basée sur la dernière architecture NVIDIA Blackwell[^10]. Taïwan passe ainsi du statut de « lieu de fabrication des puces IA » à celui de « lieu d'exécution de l'IA ».

![Usine TSMC Fab 5 au parc scientifique de Hsinchu, aspect des années 2010, site physique de la fonderie de wafers semi-conducteurs](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_Usine TSMC Fab 5 à Hsinchu, site physique de la fonderie de puces IA. Photo : Wikimedia Commons via [fichier TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg)._

La question est : le matériel a obtenu son ticket d'entrée, mais où se jouera la prochaine bataille ?

> 📝 **Note du curateur**
>
> Le récit courant veut que « la montagne sacrée qui protège Taïwan soutienne la révolution de l'IA ». Cette formule est commode sur le plan narratif, mais elle inverse en partie la causalité. C'est la révolution de l'IA qui avait besoin de GPU et a donc choisi TSMC, et non TSMC qui a grandi grâce à la révolution de l'IA. La vraie tension réside dans ceci : quand le GPU devient une marchandise, vers où la valeur de l'étape suivante va-t-elle glisser ? Les deux prix Nobel de 2024 donnent la réponse : le modèle lui-même — les 12 pages écrites par Hopfield, la nuit de 2012 où Hinton et son étudiant Krizhevsky ont fait chuter le taux d'erreur de reconnaissance d'images ImageNet d'AlexNet de 26,2 % à 15,3 %[^N5], et cet après-midi où l'équipe de Hassabis a permis à AlphaFold d'atteindre un GDT médian de 92,4 au CASP14.

## Hopfield 1982 : le modèle de mémoire d'un physicien

En 1982, le physicien de la matière condensée John Hopfield, à Princeton, a rédigé un article de seulement 12 pages, au titre très long : « Neural networks and physical systems with emergent collective computational abilities », publié dans les _Proceedings of the National Academy of Sciences_[^N3].

Ce qu'il a fait, en substance, c'est traduire la « mémoire » en langage physique.

En physique, il existe un objet appelé _spin glass_ (verre de spin) : un ensemble d'atomes magnétiques possédant chacun une direction de spin, interagissant entre eux, et le système entier trouve spontanément un point d'énergie minimale. Hopfield a transposé ce concept aux neurones : on imagine les neurones comme des spins, la force des connexions comme des interactions, et le réseau tout entier converge spontanément vers un état stable d'« énergie minimale » (_energy minimum_)[^N3]. Chaque _energy minimum_ correspond à un souvenir stocké.

L'élégance de ce modèle réside dans le fait qu'il permet de décrire la mémoire en langage physique. Donnée une piste incomplète, le réseau trouve de lui-même le point d'énergie minimale le plus proche et complète ainsi le souvenir tout entier. C'est l'ancêtre mathématique de ce que font aujourd'hui les IA génératives.

Cette même année 1982, à Taïwan, l'industrie électronique en était à ses débuts et TSMC n'existait pas encore. Morris Chang (張忠謀) devait attendre 1987 pour fonder cette entreprise qui, 42 ans plus tard, deviendrait la « montagne sacrée protectrice » du pays. L'article de Hopfield cumulait, en 2026, plus de 27 000 citations sur Google Scholar[^N6].

Plus intéressante encore est une phrase prononcée plus tard par Hopfield. Il a passé toute sa vie à faire de la physique de la matière condensée à Princeton, et son incursion en neurosciences était considérée par ses pairs de l'époque comme un « passe-temps ». Ce n'est qu'en 2024, avec l'annonce du prix Nobel, à 91 ans, que l'Académie royale des sciences de Suède lui a demandé ses impressions lors d'un entretien téléphonique ; il a répondu qu'il était inquiet face au fait que « personne ne comprend ni ne contrôle la direction de l'IA »[^N7].

Celui qui a posé les fondements mathématiques de l'IA moderne a profité du jour où il recevait sa médaille pour rappeler à tous de faire preuve de prudence.

![John J. Hopfield, portrait lors de l'interview de la semaine Nobel à Stockholm le 8 décembre 2024, costume sombre, cheveux blancs, expression calme](/article-images/technology/hopfield-nobel-2024.webp)
_John J. Hopfield, lauréat du prix Nobel de physique 2024, semaine Nobel à Stockholm. Photo : Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg).\_

## Hinton : cet article de 1986 et l'avertissement de 2023 lors de son départ de Google

Geoffrey Hinton, né en 1947 à Wimbledon (Londres), est un autre de ces hommes que l'histoire n'a voulu reconnaître qu'avec 38 ans de retard[^N8].

En 1986, Hinton, avec David Rumelhart et Ronald Williams, publia dans _Nature_ un article sur la rétropropagation (backpropagation)[^N4]. Le principe de cet algorithme : lorsque le réseau de neurones commet une erreur, le signal d'erreur est propagé en sens inverse à travers chaque couche, ajustant les poids de connexion couche par couche. C'est ainsi que s'entraînent aujourd'hui tous les modèles d'apprentissage profond.

Cet algorithme fut écrit en 1986, mais il fallut attendre que trois conditions soient réunies pour qu'il explose : une puissance de calcul suffisamment bon marché, des volumes de données suffisamment massifs, et des gens prêts à croire en cette voie. Les deux premières furent réunies au début des années 2010 ; les figures de proue de la troisième furent Hinton et ses deux étudiants Alex Krizhevsky et Ilya Sutskever. En 2012, leur réseau de neurones convolutif AlexNet, entraîné sur GPU, remporta le concours de reconnaissance d'images ImageNet avec un taux d'erreur top-5 de 15,3 %, distançant largement les 26,2 % du deuxième[^N5]. Ce fut à cet instant que l'industrie entière comprit que la rétropropagation fonctionnait vraiment.

En mars 2013, Google racheta la petite entreprise de Hinton, DNNresearch, pour 44 millions de dollars, intégrant ce chercheur de 65 ans à ses rangs[^N8]. Pendant la décennie qui suivit, il fut le savant en IA le plus respecté de la Silicon Valley.

Puis, le 1er mai 2023, le _New York Times_ publia un entretien : Hinton quittait Google.

La raison de son départ n'était pas la retraite. Dans l'entretien, il expliqua vouloir « pouvoir parler librement des risques de l'IA, sans avoir à considérer l'impact sur Google »[^N9]. Ses avertissements portaient notamment sur : les systèmes d'IA pourraient bientôt surpasser l'intelligence humaine, être détournés par des acteurs malveillants, et « il est difficile de voir comment on pourrait empêcher cela »[^N9]. Il alla même jusqu'à dire qu'il « regrette en partie » le travail de toute sa vie[^N9].

Lorsque le prix Nobel de physique 2024 lui fut décerné, il renouvela son avertissement lors d'un entretien téléphonique : il faut se méfier de la possibilité que l'IA échappe à tout contrôle[^N10].

L'homme qui a écrit l'algorithme d'entraînement de l'apprentissage profond et celui qui a écrit le modèle de mémoire se tinrent ensemble, ce jour d'octobre 2024, sur la tribune de l'Académie royale des sciences de Suède, avertissant tous deux que cette chose pourrait être plus dangereuse qu'on ne l'imagine. Cette scène fait écho, en contrepoint, à l'expression d'Oppenheimer observant le champignon atomique s'élever dans le désert du Nouveau-Mexique en 1945.

Deux mois plus tard, le 8 décembre 2024, Hinton prononça son discours Nobel dans l'Aula Magna de l'université de Stockholm. Intitulé « Machines de Boltzmann » — ce travail précoce, dans la lignée de Hopfield, qui intégrait les distributions de probabilité thermodynamiques dans les réseaux de neurones. En l'écoutant, on comprend que l'article de 1986 sur la rétropropagation n'était pas une intuition isolée, mais l'aboutissement de toute une pensée née à l'intersection de la physique et des sciences cognitives dans les années 1980 :

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/iCS1ds0UDP8" title="Boltzmann Machines — Nobel Prize lecture by Geoffrey Hinton, Nobel Prize in Physics 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Chaîne officielle de l'Académie royale des sciences de Suède : conférence de Geoffrey Hinton pour le prix Nobel de physique 2024, « Machines de Boltzmann », le 8 décembre 2024. Des machines de Boltzmann qu'il a écrites avec Sejnowski dans les années 1980, à la rétropropagation, jusqu'aux LLM d'aujourd'hui — quarante ans entiers. Dans les 5 dernières minutes, il réexpose une fois encore ses inquiétudes sur les risques de l'IA, cette fois depuis la tribune du Nobel._

---

## De PTT au laboratoire d'IA : les deux créations d'entreprise d'Ethan Tu

Revenons sur cette île qu'est Taïwan. Au moment où Hopfield rédigeait son modèle de mémoire, Taïwan ne faisait que commencer à avoir des départements d'informatique.

En 1995, Ethan Tu, étudiant de deuxième année en informatique à l'Université nationale de Taïwan, a mis en place [PTT](/fr/technology/ptt-bulletin-board-system/) dans son dortoir avec un ordinateur 486 et des logiciels open source, qui est devenu par la suite le plus grand tableau d'affichage électronique de Taïwan. Trente ans plus tard, PTT compte encore des centaines de milliers d'utilisateurs quotidiens, un véritable fossile vivant de la culture internet taïwanaise.

Ethan Tu a ensuite rejoint Microsoft, où il a participé au développement de l'assistant vocal Cortana. En avril 2017, il a renoncé à son salaire élevé de la Silicon Valley pour retourner à Taïwan et fonder le « Taiwan AI Labs » (Taiwan AI Labs), la première institution de recherche en IA à but non lucratif et ouverte d'Asie[^11].

Sa motivation était limpide : Taïwan dispose de talents logiciels de classe mondiale, mais ces talents partent tous pour la Silicon Valley. Il voulait créer une plateforme où ceux qui souhaitent revenir ou rester aient un lieu pour faire de la recherche en IA.

Le produit le plus connu de Taiwan AI Labs est « Yating Transcript » (雅婷逐字稿), un système de reconnaissance vocale optimisé pour le chinois traditionnel et l'accent taïwanais. Pendant la pandémie de COVID-19, le laboratoire a également développé des outils de détection de fausses informations et une IA médicale par apprentissage fédéré[^12]. Le point commun de ces projets : ils résolvent tous des problèmes locaux de Taïwan, en utilisant des données locales de Taïwan, plutôt que de simplement traduire des modèles américains.

L'histoire d'Ethan Tu, de PTT à AI Labs, est en quelque sorte le reflet du développement logiciel de Taïwan : ce n'est pas la capacité technique qui manque, c'est l'écosystème qui permet de retenir les talents.

> 💡 **Saviez-vous que**
>
> L'année où Hinton a publié la rétropropagation en 1986, le PIB de Taïwan était d'environ 77,9 milliards de dollars, le PIB par habitant d'environ 4 007 dollars, et le parc scientifique de Hsinchu n'était en activité que depuis six ans[^N11]. Ces trois événements se produisaient simultanément sur la même planète, mais il a fallu attendre 26 ans plus tard, sur le jeu de données ImageNet, pour que cette ligne historique se rejoigne. L'échelle temporelle de la recherche fondamentale est toujours plus longue que ce que le récit industriel laisse ressentir.

---

## AlphaFold : l'autre moitié du Nobel pour l'énigme du repliement des protéines vieille de 50 ans

L'histoire du Nobel de chimie 2024 commence par une question posée en 1972.

Cette année-là, le biochimiste américain Christian Anfinsen, lors de son discours de réception du prix Nobel de chimie, a émis une hypothèse : la structure tridimensionnelle de repliement d'une protéine est entièrement déterminée par sa séquence d'acides aminés[^N12]. Si cette hypothèse tenait, alors théoriquement, il suffirait de connaître une séquence d'acides aminés pour calculer la structure 3D correspondante. Mais ce « devrait » est resté lettre morte pendant un demi-siècle. Le repliement des protéines est qualifié de _grand challenge_. La communauté scientifique organise tous les deux ans le concours CASP, où toutes les prédictions soumises sont comparées aux structures expérimentales ; depuis sa création en 1994, 13 éditions se sont tenues sans qu'aucune ne parvienne à percer[^N13].

Ce n'est qu'en 2018, lors de CASP13, que DeepMind a engagé la première génération d'AlphaFold, qui a remporté la compétition, mais sa précision n'atteignait pas encore un niveau utilisable. Le véritable tournant survient le 30 novembre 2020 avec CASP14 : AlphaFold 2 obtient un score médian GDT de 92,4[^N13]. Un GDT de 92,4 signifie que plus de la moitié des prédictions présentent un écart de position atomique inférieur à un ångström par rapport aux valeurs expérimentales, atteignant ainsi la résolution expérimentale. L'organisateur de CASP, John Moult, a déclaré ce jour-là : « Dans une large mesure, ce problème est déjà résolu »[^N13].

Un problème insoluble depuis 50 ans a été résolu en six ans par une équipe de recherche londonienne.

Les choses ont ensuite accéléré. En juillet 2021, le code source d'AlphaFold 2 est rendu open source ; la même année, DeepMind collabore avec le Laboratoire européen de biologie moléculaire (EMBL-EBI) pour créer une base de données publique des structures protéiques prédites par AlphaFold. En juillet 2022, cette base de données couvrait 1 million d'espèces et environ 200 millions de structures protéiques, soit l'équivalent de la mise à disposition gratuite des modèles 3D de presque toutes les protéines connues sur Terre[^N14].

Le 8 mai 2024, DeepMind publie AlphaFold 3 dans _Nature_, étendant la capacité de prédiction des protéines isolées aux interactions entre protéines, ADN, ARN, ligands et ions[^N15]. Du développement de nouveaux médicaments à la conception de vaccins en passant par l'ingénierie enzymatique, tous les domaines qui ont besoin de savoir comment les molécules s'emboîtent voient leurs fondations réécrites par cet outil.

Demis Hassabis, l'auteur d'AlphaFold, n'est pas un biochimiste traditionnel. Il commence les échecs à 4 ans, obtient le titre de maître à 13 ans ; à 17 ans, il co-développe avec Peter Molyneux le jeu de simulation « Theme Park », qui se vend à plusieurs millions d'exemplaires[^N16]. En 2010, il fonde DeepMind à Londres avec Shane Legg et Mustafa Suleyman ; en 2014, Google l'acquiert pour 400 millions de livres sterling[^N16]. En 2016, AlphaGo de DeepMind bat Lee Sedol ; 2020 voit AlphaFold 2 ; 2024, le Nobel : trois événements espacés de moins de dix ans.

Le fil conducteur est le même pari : utiliser les réseaux de neurones pour résoudre des problèmes que le cerveau humain n'avait pas pu résoudre. Le jeu de go a des règles closes, le repliement des protéines a des règles ouvertes mais des contraintes physiques fortes. Hassabis a choisi le bon terrain de bataille pour ces deux défis.

Du côté de Taïwan, la recherche sur les glycoprotéines établie sous la présidence de Wong Chi-huey à l'Academia Sinica (2006-2016) constitue l'investissement académique taïwanais le plus proche de cette frontière[^N17]. L'Institut de recherche biomédicale et l'Institut de biochimie de l'Academia Sinica comptent également des équipes qui utilisent les poids open source d'AlphaFold pour des recherches en aval. Mais pour ce qui est du développement de modèles de base au niveau d'AlphaFold, Taïwan ne dispose actuellement d'aucune structure correspondante.

> ⚠️ **Point de vue controversé**
>
> L'attribution du Nobel de chimie à AlphaFold a suscité des débats dans le monde universitaire : une partie des biologistes structuraux estime que le prix aurait dû revenir aux auteurs des expériences clés les plus précoces en diffraction des rayons X ou en résonance magnétique nucléaire, plutôt qu'à un outil de calcul élevé au panthéon de la chimie[^N18]. L'autre partie considère que ce débat est lui-même dépassé — lorsqu'un algorithme permet en cinq ans à l'humanité de compléter les structures 3D de presque toutes les protéines de la Terre, cela _est_ de la chimie. Le débat entre les deux positions a progressivement basculé vers la seconde après octobre 2024, mais la tension qu'il représente n'a pas disparu : à mesure que les capacités de l'IA s'étendent, les frontières des disciplines traditionnelles doivent-elles être redessinées ?

## TAIDE : pourquoi Taïwan a-t-il besoin de son propre modèle de langage

En avril 2023, six mois après que ChatGPT a déferlé sur le monde, le Conseil national des sciences et technologies de Taïwan (NSTC) a lancé le projet « TAIDE », dont le nom complet est Trustworthy AI Dialogue Engine (moteur de dialogue d'IA générative de confiance)[^13].

Pourquoi un pays insulaire de 23 millions d'habitants voudrait-il créer son propre modèle de langage à grande échelle ?

La raison n'est pas seulement l'autonomie technique. Le chinois traditionnel représente une part infime des données d'entraînement mondiales de l'IA, la plupart des données chinoises provenant de sites en chinois simplifié. Lorsque les Taïwanais utilisent ChatGPT ou d'autres modèles, les réponses obtenues reflètent souvent les habitudes linguistiques et les présupposés de la Chine continentale. « 視頻 » (_shìpín_) au lieu de « 影片 » (_yǐngpiàn_), « 質量 » (_zhìliàng_) au lieu de « 品質 » (_pǐnzhì_) — ces différences apparemment mineures masquent en réalité un enjeu de subjectivité culturelle. Le magazine CommonWealth a titré son reportage sur TAIDE : « Prévenir l'invasion culturelle de l'IA chinoise »[^14].

En avril 2024, l'équipe de TAIDE a publié le modèle commercial TAIDE-LX-7B et le modèle académique TAIDE-LX-13B, qui performent bien dans des tâches telles que la rédaction, la traduction et la synthèse[^15]. Le 19 du même mois, Meta a publié Llama 3 ; l'équipe de TAIDE n'a eu besoin que de quatre jours pour produire Llama 3-TAIDE-LX-8B-Chat-Alpha1, publié le 29 avril[^16].

Ce qui est encore plus intéressant, c'est l'éclosion des applications. L'Université nationale Chung Hsing a utilisé TAIDE pour créer « Shennong TAIDE », un système de recherche de connaissances agricoles ; l'Université nationale de Tainan a développé un robot conversationnel taïwanais-anglais pour l'enseignement du taïwanais ; l'Université nationale Yang Ming Chiao Tung a quant à elle entraîné des versions taïwanaise et hakka du modèle TAIDE[^17].

Ces applications confirment une chose : un modèle de langage est à la fois un produit technologique et un vecteur culturel. Une IA qui ne comprend pas « 天穿日 » (_tiān chuān rì_) et « 媽祖遶境 » (_Mǎzǔ ràojìng_) ne peut pas véritablement servir les Taïwanais.

Toutefois, TAIDE reste de taille modeste : 8 milliards de paramètres pour la version commerciale et 13 milliards pour la version académique, soit plus de deux ordres de grandeur en deçà du niveau de GPT-4 d'OpenAI (estimé à plus de 1 000 milliards de paramètres). Ce fossé s'explique par le budget GPU, non par les capacités. L'entraînement d'un LLM de pointe nécessite une puissance de calcul chiffrée en centaines de millions de dollars, soit l'équivalent du budget annuel d'un organisme national de recherche.

## La cybersécurité IA née du piratage

Taïwan est l'un des pays les plus fréquemment ciblés par des cyberattaques au monde. Cette réalité malheureuse a involontairement engendré une industrie robuste de la cybersécurité par l'IA.

Fondée fin 2017, CyCraft (奧義智慧) est la première entreprise taïwanaise de cybersécurité à combiner l'IA et la surveillance des terminaux. Sa technologie a été incluse sept fois dans les rapports du cabinet d'études mondial Gartner, et c'est le seul fournisseur taïwanais à avoir passé trois fois l'évaluation faisant autorité MITRE ATT&CK des États-Unis[^18].

En février 2026, CyCraft a été cotée sur le marché Emerging Stock Board de la Bourse de Taïwan, devenant le premier éditeur de logiciels de cybersécurité par l'IA doté de capacités de R&D autonomes de niveau international sur le marché des capitaux taïwanais[^19].

Les clients de CyCraft couvrent les agences gouvernementales taïwanaises, les unités de défense, les banques et les entreprises de semi-conducteurs — précisément les cibles les plus souvent visées par des pirates d'État. L'entreprise dispose de filiales au Japon et à Singapour, et exporte son « expérience opérationnelle forgée par le piratage » vers l'ensemble de la région Asie-Pacifique.

Ce cas illustre une chose : l'avantage de Taïwan en matière d'IA ne provient pas seulement des semi-conducteurs, mais aussi des capacités opérationnelles aiguisées par sa situation géopolitique particulière.

---

## Politique : de l'« année de l'IA » au ministère du Développement numérique

Le développement de la politique d'IA de Taïwan peut se comprendre à travers trois nœuds (les plans annuels, budgets et cinq domaines clés sont récapitulés dans [« L'essor de la nation-insulaire de l'IA : le cadre politique de l'intelligence artificielle à Taïwan »](/fr/technology/ai-development-in-taiwan)).

2017-2018 marque la phase de démarrage. Le ministre de la Science et de la Technologie, Chen Liang-ge, proclame 2017 comme l'« année de l'IA » et présente la « stratégie du petit pays pour l'IA »[^21], reconnaissant que le marché taïwanais est restreint, mais soulignant trois atouts : la fabrication de semi-conducteurs, la chaîne d'approvisionnement TIC et les talents en sciences et ingénierie. En 2018, le premier « Plan d'action pour l'IA à Taïwan » est lancé, avec un investissement de plus de NT$40 milliards sur quatre ans, axé sur la construction de l'infrastructure de calcul pour l'IA, le « Taiwan AI Cloud » (TWCC)[^20].

2022 marque l'institutionnalisation. Le ministère du Développement numérique (moda) est créé, intégrant les affaires numériques auparavant dispersées entre le ministère de la Science et de la Technologie, le ministère de l'Économie et le ministère des Transports et des Communications. La portée de cette étape réside dans le fait que la politique d'IA passe d'un « projet du ministère de la Science et de la Technologie » à une « stratégie nationale interministérielle ». La même année, le gouvernement publie les « Orientations pour le développement de la recherche en intelligence artificielle », insistant sur les principes d'approche centrée sur l'humain, de transparence et d'explicabilité, d'équité et de non-discrimination.

Depuis 2023, c'est le virage vers l'IA générative. Le choc de ChatGPT provoque un revirement brutal de la politique. Le projet TAIDE est lancé, l'adoption de l'IA dans le secteur public s'accélère, et la « Loi fondamentale sur l'intelligence artificielle » est adoptée en troisième lecture le 23 décembre 2025, le Conseil national des sciences (NSTC) en étant l'autorité compétente[^22]. La stratégie de Taïwan est pragmatique : au lieu de rivaliser avec les États-Unis et la Chine sur le volume de publications en recherche fondamentale, elle greffe l'IA sur ses atouts manufacturiers existants. La fabrication intelligente, l'imagerie médicale, la prédiction du taux de rendement des semi-conducteurs : ce sont autant de domaines où Taïwan dispose de données, de scénarios d'application et de compétitivité.

Le problème, c'est que la liste des lauréats du Nobel de ces deux jours d'octobre 2024 ne compte aucun nom issu de cette voie de la « fabrication intelligente ».

## Anxiété : le déficit logiciel de l'empire du matériel

Derrière les chiffres éclatants, le développement de l'IA à Taïwan souffre d'un problème structurel : un grave déséquilibre entre le matériel et le logiciel.

Taïwan produit 90 % des serveurs IA mondiaux et la majeure partie des puces IA, mais dans les maillons « logiciels » que sont le développement de modèles IA, l'écosystème de données et les logiciels de plateforme, sa présence reste marginale.

Parmi les vingt premiers modèles IA mondiaux, y compris GPT, Claude, Gemini et LLaMA, aucun ne vient de Taïwan.

Si l'on compare avec les travaux primés par les deux prix Nobel 2024 — du réseau de Hopfield à la rétropropagation en passant par AlphaFold —, ces trois lignées sont toutes très éloignées de l'industrie taïwanaise.

La cause est une nouvelle version d'un vieux problème. Quand les ingénieurs de TSMC peuvent gagner plus de 2 millions NT$ par an, les start-ups logicielles peinent à attirer les meilleurs talents.

Google, Microsoft et NVIDIA ont établi des centres de R&D à Taïwan, dont les salaires et avantages créent un puissant effet d'aspiration.

Le premier choix d'un diplômé en informatique de l'Université nationale de Taïwan est souvent une entreprise étrangère ou le département IT de TSMC, plutôt que de rejoindre une start-up IA locale.

Le défi plus fondamental est celui des données. La valeur d'un modèle IA provient de ses données d'entraînement, et le volume de données de qualité en chinois traditionnel est infime comparé à l'anglais ou au chinois simplifié.

Les 23 millions d'habitants de Taïwan produisent naturellement un volume de texte bien inférieur à celui du monde anglophone ou de la Chine continentale.

Le projet TAIDE tente de résoudre ce problème, mais le désavantage d'échelle des données est structurel.

Le véritable pari de l'IA taïwanaise porte sur les applications verticales plutôt que sur les modèles de base : au lieu d'affronter OpenAI ou Google de front sur les modèles généralistes, Taïwan choisit de se positionner de manière irremplaçable dans l'IA pour les procédés semiconducteurs, l'imagerie médicale, la cybersécurité et le TAL en chinois traditionnel.

Dans ces domaines, Taïwan dispose d'avantages uniques en données et en scénarios d'application, difficiles à reproduire pour d'autres.

## Le choix de l'IA d'une île

En 2026, Taïwan se trouve dans une position unique : il n'a jamais été aussi indispensable dans la chaîne d'approvisionnement en matériel d'IA, tout en restant marginal dans l'écosystème logiciel d'IA.

Ce n'est pas entièrement une mauvaise chose. Historiquement, le modèle de réussite de Taïwan a toujours été de « ne pas être la marque, mais la marque derrière la marque ». Le modèle de fonderie pure inventé par Morris Chang en 1987 a fait de TSMC l'une des dix plus grandes entreprises mondiales par capitalisation boursière. Aujourd'hui, la même logique se rejoue dans l'industrie des serveurs d'IA : Foxconn ne fabrique pas de modèles d'IA, mais tous les modèles d'IA du monde tournent sur des serveurs assemblés par Foxconn.

Mais les règles du jeu de l'ère de l'IA pourraient être différentes. Lorsque le centre de gravité de la valeur glisse du matériel vers le logiciel et les données, la marge de profit du simple travail de sous-traitance se trouve compressée. Ces deux jours de 2024 où les prix Nobel ont été décernés, tous les lauréats étaient des gens de la couche logicielle. Hopfield a écrit des modèles mathématiques, Hinton des algorithmes d'entraînement, Hassabis des méthodes de résolution biologique. Tous ces travaux tournent sur du matériel fabriqué à Taïwan, mais les médailles n'ont pas été décernées au matériel.

Taïwan doit développer des capacités logicielles et de données sur la base de son hégémonie matérielle : le matériel reste le châssis, les nouvelles couches de valeur s'y superposent. TAIDE est une tentative, CyCraft en est une, Taiwan AI Labs en est une. Leur point commun : ne pas chercher à faire « la plus grande IA du monde », mais « l'IA qui comprend le mieux Taïwan ».

Il y a 42 ans, quand Hopfield a écrit ces 12 pages à Princeton, personne ne savait que cela deviendrait la base mathématique des modèles de mémoire humaine d'aujourd'hui. Il y a 50 ans, quand Anfinsen a émis l'hypothèse du repliement des protéines dans son discours Nobel, personne n'imaginait qu'il faudrait attendre cet après-midi de 2020 pour qu'une équipe de Londres la résolve. L'échelle temporelle de la recherche fondamentale est plus longue que n'importe quel Computex.

Ce repas au marché de nuit de Ningxia, c'est la position accumulée par Taïwan en 42 ans. La prochaine bataille se jouera où — non pas devant l'étal d'omelette aux huîtres, mais dans le courage qu'aura Taïwan de laisser un étudiant qui code dans un dortoir de l'Université nationale de Taïwan, dans vingt ou trente ans, remporter le Nobel qui appartiendra à cette île.

---

**Lectures complémentaires** :

- [L'essor de la nation-île de l'IA : le cadre politique de l'IA à Taïwan](/fr/technology/ai-development-in-taiwan) — Vue d'ensemble du cadre politique : les deux phases du plan d'action pour l'IA, les cinq domaines stratégiques, et la Loi fondamentale sur l'IA adoptée en troisième lecture fin 2025.
- [Industrie de l'IA](/fr/technology/artificial-intelligence-industry) — Côté entreprises : comment les secteurs de la santé, de la manufacture, de la finance, etc., intègrent l'IA sur le terrain.
- [Taiwan AI Labs](/fr/technology/taiwan-ai-labs) — Le parcours complet d'Ethan Tu de PTT à AI Labs, ainsi que le modèle en chinois traditionnel pour entreprises FedGPT.
- [TAIDE : 7 milliards de paramètres face à 175 milliards, pourquoi Taïwan doit-il encore créer son propre modèle de langage ?](/fr/technology/taide) — La version complète de la section TAIDE de cet article : comment le projet a démarré, les versions successives du modèle, et les deux murs que sont la puissance de calcul et les données.
- [École d'IA de Taïwan](/fr/technology/taiwan-ai-academy) — Cet appel inachevé, et l'académie militaire de l'IA fondée par Chen Sheng-wei avec 180 millions NT$ de financement participatif : huit ans d'histoire de formation de talents avec plus de 10 000 diplômés.
- [Le quotidien de l'IA à Taïwan](/fr/technology/taiwan-ai-in-daily-life) — Le récit de l'entrée de l'IA générative dans la vie quotidienne taïwanaise, de la commande au konbini au contrôle par lots de l'Assurance maladie nationale, observations au niveau des scénarios.
- [Entreprise taïwanaise : TSMC](/fr/economy/tsmc) — Leader mondial de la fonderie de wafers, cœur de la fabrication de puces d'IA, de l'histoire du modèle de fonderie pure de Morris Chang à l'emballage avancé.
- [Industrie des semi-conducteurs](/fr/technology/taiwan-semiconductor-industry) — De la conception de circuits intégrés au test d'emballage, la pleine vue de l'écosystème des semi-conducteurs taïwanais.
- [Développement de l'industrie de la cybersécurité à Taïwan](/fr/technology/taiwan-cybersecurity-industry-development) — Comment la pression géopolitique a engendré une industrie de la cybersécurité IA de niveau Asie-Pacifique.

## Sources des images

Cet article utilise 4 images du domaine public / sous licence CC, toutes mises en cache dans `public/article-images/technology/` pour éviter le hotlinking vers les serveurs sources :

- [Structure tridimensionnelle de la protéine CBLN1 par AlphaFold avec codage arc-en-ciel](https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png) — image d'en-tête, structure prédite par AlphaFold de la protéine CBLN1, codage couleur arc-en-ciel N→C terminus. Photo : BQUB25-UPoch (travail personnel, AlphaFold + PyMOL), 2025-11-15, CC BY 4.0.
- [Geoffrey E. Hinton, lauréat du prix Nobel de physique 2024 (recadré 3x4)](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>) — dans le texte, portrait officiel de Hinton lors de la semaine Nobel 2024. Photo : Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [John J. Hopfield, lauréat du prix Nobel de physique 2024 1 (recadré)](<https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg>) — dans le texte, portrait officiel de Hopfield lors de la semaine Nobel 2024. Photo : Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg) — dans le texte, usine Fab 5 de TSMC à Hsinchu, site physique de la fonderie de puces IA. Photo : Wikimedia Commons (cache existant).

## Références

[^1]: [Tom's Hardware : Les légendes des semi-conducteurs se promènent dans un marché de nuit taïwanais](https://www.tomshardware.com/tech-industry/semiconductor-legends-take-a-stroll-in-a-taiwanese-night-market-nvidia-tsmc-mediatek-and-quanta-heads-seen-eating-dinner) — Reportage du 29 mai 2024 sur le marché de nuit de Ningxia, montrant Jensen Huang, Morris Chang, Rick Tsai et C.C. Wei dînant ensemble.

[^2]: [Taiwan News : Le PDG de Nvidia qualifie Taïwan de « l'un des pays les plus importants au monde »](https://www.taiwannews.com.tw/news/5880054) — Déclarations publiques de Jensen Huang lors de sa visite à Taïwan le 30 mai 2024.

[^3]: [Wikipédia : Jensen Huang](https://en.wikipedia.org/wiki/Jensen_Huang) — Données biographiques : Jensen Huang, né en 1963 à Taipei, a passé son enfance à Tainan et a émigré aux États-Unis à l'âge de neuf ans.

[^4]: [Klover.ai : TSMC AI Fabricating Dominance](https://www.klover.ai/tsmc-ai-fabricating-dominance-chip-manufacturing-leadership-ai-era/) — Tous les GPU avancés de NVIDIA (A100, H100, série Blackwell) sont fabriqués en sous-traitance par TSMC. Voir

[^5]: [SQ Magazine : Statistiques sur les puces IA 2025](https://sqmagazine.co.uk/ai-chip-statistics/) — Source du chiffre de 72 % de part de marché du chiffre d'affaires de la fonderie de TSMC en 2025 ; voir également le rapport concomitant de Motley Fool.

[^6]: [PatentPC : L'explosion du marché des puces IA](https://patentpc.com/blog/the-ai-chip-market-explosion-key-stats-on-nvidia-amd-and-intels-ai-dominance) — Source du chiffre de 86 % de part de marché des GPU IA de NVIDIA.

[^7]: [Tech-Now : Taïwan mène le virage mondial des serveurs IA, dépassant les iPhones en 2025](https://tech-now.io/en/blogs/taiwans-ai-server-revolution-how-foxconn-and-odms-redefined-global-tech-leadership-in-2025) — Données selon lesquelles Foxconn, Quanta et Wistron assurent 90 % des expéditions mondiales de serveurs IA.

[^8]: [DigiTimes : Foxconn, Wistron et Quanta maintiendront un chiffre d'affaires de plusieurs billions de dollars grâce aux serveurs IA en 2026](https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html) — Rapport indiquant que les trois ODM ont dépassé le billion de NT$ de chiffre d'affaires annuel et que les serveurs IA surpassent l'électronique grand public.

[^9]: [36Kr : Qui se partagera la capacité de production CoWoS en 2026 ?](https://eu.36kr.com/en/p/3580962946874242) — Données selon lesquelles NVIDIA a besoin de 595 000 wafers CoWoS, soit 60 % de la demande mondiale.

[^10]: [NVIDIA Newsroom : Foxconn construit une usine IA en partenariat avec Taïwan et NVIDIA](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia) — Projet d'usine IA de 100 MW à Kaohsiung ; voir également le reportage de CNBC sur la capacité électrique de 100 MW.

[^11]: [Site officiel de Taiwan AI Labs : À propos de nous](https://ailabs.tw/zh/關於我們/) — Présentation officielle : Ethan Tu a fondé PTT à l'Université nationale de Taïwan en 1995 et est revenu à Taïwan en avril 2017 pour créer Taiwan AI Labs.

[^12]: [TechNews : Les talents de l'IA à Taïwan, partir ou rester ? Entretien avec le fondateur de Taiwan AI Labs, Ethan Tu](https://finance.technews.tw/2025/08/18/taiwan-ai-labs-ethan/) — Présentation des projets clés tels que la transcription verbatim de Yating et l'IA médicale par apprentissage fédéré.

[^13]: [Yuan exécutif : Perfectionner l'infrastructure IA de Taïwan — Construire un moteur de dialogue IA de confiance, TAIDE](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e) — Explication officielle du lancement du projet TAIDE en avril 2023.

[^14]: [CommonWealth Magazine : « Prévenir l'invasion culturelle de l'IA chinoise » — TAIDE, le premier grand modèle de langue en chinois traditionnel de Taïwan, que peut-il faire ?](https://www.cw.com.tw/article/5129076) — Reportage thématique sur TAIDE, source du discours sur la subjectivité culturelle des LLM en chinois traditionnel.

[^15]: [Conseil national des sciences : TAIDE a obtenu des résultats en un an, les secteurs public et privé font progresser ensemble un grand modèle de langue aux caractéristiques taïwanaises](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — En avril 2024, publication des versions TAIDE-LX-7B (commerciale) et 13B (recherche).

[^16]: [Conseil national des sciences et technologies (NSTC) : TAIDE obtient des résultats en un an, la coopération public-privé fait progresser conjointement un modèle de langage à grande échelle aux caractéristiques de Taïwan](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Résultats publiés le 3 mai 2024 ; achèvement de Llama 3-TAIDE-LX-8B-Chat-Alpha1 quatre jours après la sortie de Llama 3, rendu public le 29 avril.

[^17]: [Conseil national des sciences et technologies (NSTC) : TAIDE obtient des résultats en un an, la coopération public-privé fait progresser conjointement un modèle de langage à grande échelle aux caractéristiques de Taïwan](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Cas d'application énumérés lors de la présentation des résultats du 3 mai 2024 : système de récupération de connaissances agricoles de l'Université nationale Chung Hsing « Shennong TAIDE », robot de dialogue « taïwanais-anglais » de l'Université nationale de Tainan introduit dans l'enseignement du taïwanais aux élèves du primaire et du secondaire, modèle de langage à grande échelle TAIDE taïwanais-hakka de l'Université nationale Yang Ming Chiao Tung avec interface IA vocale.

[^18]: [CIO Taiwan : Panorama des entreprises taïwanaises de la cybersécurité — Aura Smart Technology](https://www.cio.com.tw/taiwanese-ahn-an-smart-technology/) — Description détaillée de la septième inclusion d'Aura Smart Technology dans Gartner et de sa troisième réussite à l'évaluation MITRE ATT&CK.

[^19]: [Site officiel d'Aura Smart Technology : Premier champion de la cybersécurité IA sur le marché de l'innovation ! Aura Cyber coté aujourd'hui](https://www.cycraft.com/news/taiwans-first-ai-cybersecurity-stock-20260205) — Communiqué de presse pour la cotation sur le marché de l'innovation le 5 février 2026.

[^20]: [Conseil national des sciences et technologies (NSTC) : Stratégie de recherche en IA](https://www.nstc.gov.tw/folksonomy/detail/dbf8da09-22be-4ef1-8294-8832fc6e8a26?l=ch) — Premier plan d'action taiwanais pour l'IA avec un budget de NT$40 milliards, construction du TWCC et autres cadres politiques.

[^21]: [Moonshot des semi-conducteurs, grande arène technologique : Chen Liang-ge : 16 milliards NT$ pour propulser l'IA de Taïwan — Global Views Monthly, 2017](https://www.gvm.com.tw/article/39819) — Le ministre des Sciences et Technologies Chen Liang-ge proclame 2017 comme l'année inaugurale de l'IA et présente une grande stratégie pour l'IA dans un petit pays à la mi-août.

[^22]: [Le Yuan législatif adopte la loi fondamentale sur l'IA en troisième lecture, le NSTC comme autorité compétente — TechNews, 2025-12-23](https://technews.tw/2025/12/23/artificial-intelligence-basic-law/) — La « Loi fondamentale sur l'intelligence artificielle » a été adoptée en troisième lecture par le Yuan législatif le 23 décembre 2025, le NSTC étant l'autorité centrale compétente.

[^N1]: [Communiqué de presse du prix Nobel de physique 2024](https://www.nobelprize.org/prizes/physics/2024/press-release/) — Le 8 octobre 2024, l'Académie royale des sciences de Suède a publié l'annonce officielle. Texte original : « The Royal Swedish Academy of Sciences has decided to award the Nobel Prize in Physics 2024 to John J. Hopfield and Geoffrey Hinton 'for foundational discoveries and inventions that enable machine learning with artificial neural networks.' » Prix de 11 millions de couronnes suédoises, partagé à parts égales entre les deux.

[^N2]: [Communiqué de presse du prix Nobel de chimie 2024](https://www.nobelprize.org/prizes/chemistry/2024/press-release/) — Annonce le 9 octobre 2024. Prix de 11 millions de couronnes suédoises, David Baker reçoit la moitié « for computational protein design », Demis Hassabis et John Jumper partagent l'autre moitié « for protein structure prediction ».

[^N3]: [PNAS, 79(8), 2554-2558](https://www.pnas.org/doi/10.1073/pnas.79.8.2554) — Hopfield, J. J. (1982). « Neural networks and physical systems with emergent collective computational abilities. »

[^N4]: [Nature, 323, 533-536](https://www.nature.com/articles/323533a0) — Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). « Learning representations by back-propagating errors. »

[^N5]: [NeurIPS 2012 / NIPS Proceedings](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) — Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). « ImageNet Classification with Deep Convolutional Neural Networks. »

[^N6]: [PanSci 泛科學 : Prix Nobel de physique 2024 — Hopfield et Hinton ouvrent l'ère de l'apprentissage automatique par réseaux de neurones artificiels](https://pansci.asia/archives/378242) — Partenaire de curation de contenu selon MOU du 2026-05-05. Couvre le contexte de la proposition du réseau de Hopfield, l'analogie du verre de spin, le cumul des citations de l'article et les liens mathématiques avec l'apprentissage profond contemporain.

[^N7]: [The Guardian : le lauréat du prix Nobel de physique 2024 John Hopfield met en garde contre les dangers de l'IA](https://www.theguardian.com/science/2024/oct/08/nobel-prize-physics-2024-john-hopfield-geoffrey-hinton-ai-machine-learning) — Reportage d'interview téléphonique du prix Nobel de physique du 8 octobre 2024, Hopfield et Hinton ont mis en garde contre les risques de l'IA le même jour.

[^N8]: [Wikipédia : Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton) — Hinton, né le 6 décembre 1947 à Wimbledon, Londres, a rejoint Google en mars 2013 après que Google a acquis DNNresearch pour 44 millions de dollars.

[^N9]: [BBC News : le « parrain de l'IA » Geoffrey Hinton met en garde contre les dangers en quittant Google](https://www.bbc.com/news/world-us-canada-65452940) — Le 1er mai 2023, après avoir quitté Google, Hinton exprime à la BBC ses inquiétudes sur les risques de l'IA. Citation originale : « I left so that I could talk about the dangers of AI without considering how this impacts Google », « a part of me now regrets my life's work ». Les détails de l'interview concomitante du NYT sont également cités dans ce reportage.

[^N10]: [Nature : le scientifique de l'IA Geoffrey Hinton remporte le prix Nobel de physique](https://www.nature.com/articles/d41586-024-03213-8) — Nature décrit en détail la cérémonie du prix Nobel de physique 2024 et l'interview téléphonique de Hinton.

[^N11]: [Wikipédia : Histoire économique de Taïwan](https://en.wikipedia.org/wiki/Economic_history_of_Taiwan) — Données du PIB de Taïwan en 1986 ; le parc scientifique de Hsinchu a été créé en décembre 1980.

[^N12]: [Science, 181(4096), 223-230](https://www.science.org/doi/10.1126/science.181.4096.223) — Anfinsen, C. B. (1973). "Principles that govern the folding of protein chains."

[^N13]: [Nature : « Cela changera tout » : l'IA de DeepMind fait un bond de géant dans la résolution des structures protéiques](https://www.nature.com/articles/d41586-020-03348-4) — Reportage sur la publication des résultats du CASP14 le 30 novembre 2020, AlphaFold 2 atteint un GDT médian de 92,4 ; l'organisateur du CASP, John Moult, commente : « in some sense the problem is solved ».

[^N14]: [DeepMind : AlphaFold révèle la structure de l'univers des protéines](https://www.deepmind.com/blog/alphafold-reveals-the-structure-of-the-protein-universe) — Le 28 juillet 2022, annonce de la base de données de structures protéiques AlphaFold couvrant 1 million d'espèces et environ 200 millions de structures protéiques.

[^N15]: [Abramson, J., Adler, J., Dunger, J. et al. (2024). Prédiction précise de la structure des interactions biomoléculaires avec AlphaFold 3. Nature 630, 493-500](https://www.nature.com/articles/s41586-024-07487-w) — Le 8 mai 2024, publication d'AlphaFold 3, étendant la prédiction aux complexes protéines-ADN / ARN / ligand / ion.

[^N16]: [Wikipédia : Demis Hassabis](https://en.wikipedia.org/wiki/Demis_Hassabis) — Hassabis commence les échecs à 4 ans, à 17 ans (1994) co-développe « Theme Park » avec Peter Molyneux, fonde DeepMind à Londres en 2010, et Google l'acquiert pour environ 400 millions de livres sterling en 2014.

[^N17]: [Centre de recherche en génomique de l'Academia Sinica](https://www.genomics.sinica.edu.tw/) — Centre de recherche sur la structure des glycoprotéines établi pendant le mandat du président Weng Chi-huey (2006-2016).

[^N18]: [PanSci 泛科學 : Prix Nobel de chimie 2024 — David Baker, Demis Hassabis, John Jumper résolvent le problème du repliement des protéines](https://pansci.asia/archives/378388) — Partenaire de curation de contenu selon MOU du 2026-05-05. Couvre la controverse du prix Nobel de chimie AlphaFold, la discussion sur les frontières disciplinaires entre biologie structurale et chimie computationnelle.

[^N19]: [PanSci 泛科學 : AlphaFold 3 prédit les interactions des protéines avec d'autres molécules, le développement de médicaments passe à la vitesse supérieure](https://pansci.asia/archives/377917) — Partenaire de curation de contenu selon MOU du 2026-05-05. Analyse des impacts en aval d'AlphaFold 3 sur le développement de médicaments et l'ingénierie enzymatique.

[^N20]: [PanSci 泛科學 : « Cerveau artificiel » OI défie l'IA — Le tissu cérébral en boîte de Pétri peut-il remplacer les puces de silicium ?](https://pansci.asia/archives/366027) — Partenaire de curation de contenu selon MOU 2026-05-05. Recherche sur le cerveau artificiel de l'équipe de Thomas Hartung à Johns Hopkins, comme direction de calcul alternative en dehors de la voie de l'IA.
