---
title: "NVIDIA à Taïwan : l'entreprise la plus chère au monde, sans produire un seul de ses propres puces"
description: "Lors du Computex en mai 2025, Jensen Huang, vêtu de son blouson en cuir, a fait apparaître les logos de 55 fournisseurs taïwanais sur l'écran géant — une entreprise américaine désignant publiquement toute l'industrie de l'île comme faisant partie intégrante de son propre corps. De la lettre écrite à Morris Chang en 1996 jusqu'à une capitalisation boursière dépassant les cinq billions de dollars, et le fait que la municipalité de Taipei ait débloqué NT$4,434 millions pour lui libérer un terrain, NVIDIA a déposé l'intégralité de son existence à Taïwan. En conséquence, Taïwan détient l'interrupteur mondial que personne ne peut éteindre, mais avec une marge brute de seulement 5 %, des ressources en eau et en électricité épuisées, et un risque de guerre pesant sur l'île : être indispensable ne signifie pas que Taïwan a le dernier mot."
date: 2026-06-22
category: 'Technology'
tags:
  [
    'NVIDIA',
    'Nvidia',
    'Jensen Huang',
    'IA',
    'semi-conducteurs',
    'TSMC',
    "chaîne d'approvisionnement",
    'bouclier de silicium',
    'intelligence artificielle',
    'Computex',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: false
researchReport: 'reports/research/2026-06/NVIDIA在台灣.md'
relatedDiary: ['2026-06-22-143854-nvidia-taiwan']
image: '/article-images/technology/computex-jensen-huang-2016.webp'
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/NVIDIA在台灣.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:94109025627100ea'
sourceBodyHash: 'sha256:0d136597d665ffbd'
translatedAt: '2026-12-20T05:36:13.757503+00:00'
---

# NVIDIA à Taïwan : l'entreprise la plus chère au monde, sans fabriquer une seule de ses puces

> **Résumé en 30 secondes :** NVIDIA a été l'entreprise la plus valorisée de la planète ; le 29 octobre 2025, sa capitalisation boursière a franchi la barre des 5 billions de dollars, faisant d'elle la première de l'histoire[^1]. Cependant, en décembre 2026, son action a chuté de moitié par rapport à son sommet d'octobre, avec une capitalisation oscillant entre NT$2,86 et NT$3,31 billions, perdant ainsi sa place de première capitalisation mondiale[^72]. Pourtant, elle ne possède pas une seule usine de fabrication de plaquettes (wafers) ; chaque puce d'IA est fabriquée par TSMC, et chaque serveur d'IA est assemblé par Foxconn, Quanta ou Wistron. Taïwan assure la fabrication en sous-traitance de 90 % des serveurs d'IA mondiaux[^2]. Cette dépendance est telle que NVIDIA est devenue le principal client de TSMC (représentant 19 % de son chiffre d'affaires)[^3], et que l'architecture de ses puces est, en retour, dictée par les taux de rendement de l'encapsulation à Taïwan[^4]. Le problème est que détenir les leviers de la vie d'autrui et simplement partager les bénéfices sont deux choses bien distinctes : la marge brute de NVIDIA est de 75 %, tandis que celle des fabricants de produits finis (ODM) taïwanais ne se situe qu'entre 5 % et 8 %[^5]. Cet article analyse comment cette relation inégale a évolué pour devenir ce qu'elle est aujourd'hui.

![Jensen Huang prononçant un discours sur la scène du Computex Taipei, portant son emblématique haut sombre, avec un écran de projection géant derrière lui et une audience nombreuse devant lui](/article-images/technology/computex-jensen-huang-2016.webp)
_Jensen Huang lors de son discours au Computex Taipei en 2016. Depuis 2023, il revient presque chaque année à ce salon pour annoncer les dernières puces d'IA de NVIDIA, devant une audience composée de toute la chaîne d'approvisionnement taïwanaise qui fabrique ces puces pour lui. Photo : NVIDIA Taiwan, 2016._

Le 19 mai 2025, au Taipei Nangang Exhibition Center. Jensen Huang, vêtu de son emblématique blouson en cuir, monte sur la scène principale du Computex. Derrière lui, un immense panneau s'illumine pour révéler un mur de logos : Advantech, Motiga, Delta Electronics, Gigabyte, Quanta, Wistron, Wiwynn, Foxconn, MediaTek, TSMC, UMC... l'un après l'autre, jusqu'à ce que le mur se fige sur les logos de 55 entreprises taïwanaises[^6]. Si l'on inclut la vidéo de remerciements diffusée sur place, un total de 122 entreprises taïwanaises ont été citées[^6].

C'était la première fois que les Taïwanais « voyaient » leur industrie tout entière être nommée, une par une, par une entreprise américaine.

La fierté était réelle, mais ce mur soulevait une question restée tacite : chaque logo sur ce mur travaille pour cette entreprise américaine, tandis que le véritable pouvoir appartient à celui qui a fait apparaître ce mur, et non à ceux qui y figurent.

<div
  class="video-embed"
  style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;"
>
  <iframe
    src="https://www.youtube.com/embed/TLzna9__DnI"
    title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025（Vidéo officielle complète）"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>

_Version intégrale du discours d'ouverture de Jensen Huang au COMPUTEX le 19 mai 2025 (chaîne officielle de NVIDIA). C'est lors de cette allocution qu'il a dévoilé ce mur de logos représentant 55 entreprises taïwanaises et annoncé que NVIDIA installerait son siège à l'étranger à Taipei._

## Une entreprise qui ne fabrique rien est devenue la plus chère de la planète

NVIDIA représente l'aboutissement ultime du modèle « fabless » (sans usine). Elle conçoit des puces, mais ne construit aucune usine, n'achète aucune machine de lithographie et ne produit pas une seule tranche de silicium (_wafer_). Un empire dont la capitalisation boursière atteint 5 billions de dollars ne possède pas une seule de ses propres usines de fabrication.

Elle a entièrement externalisé l'acte de fabrication à une île située de l'autre côté de l'océan Pacifique.

![Photographie microscopique du die de la puce GPU NVIDIA Ampere GA102, montrant une structure de circuits dense](/article-images/technology/nvidia-ampere-ga102-die.webp)
_Micrographie du die de la puce NVIDIA Ampere GA102, produite via le procédé 8 nm de TSMC. NVIDIA l'a conçue, mais chaque ligne dense tracée sur celle-ci a été gravée dans les usines de Taïwan. Photo : Fritzchens Fritz, CC0._

Ses puces les plus rentables (H200, Blackwell et la future Rubin) dépendent toutes des procédés 3 nm et 4 nm de TSMC[^7]. Dans son rapport annuel soumis à la Securities and Exchange Commission (SEC) des États-Unis, NVIDIA reconnaît noir sur blanc cette concentration : la chaîne d'approvisionnement de l'entreprise est principalement concentrée dans la région Asie-Pacifique, utilisant des fondeurs de semi-conducteurs tels que TSMC pour produire des tranches de silicium[^8]. Cette déclaration figure dans les documents juridiques déposés par la société auprès de la SEC. En d'autres termes, NVIDIA désigne elle-même Taïwan comme sa principale source de risque géopolitique.

La fabrication de la puce ne suffit pas. Pour qu'un GPU devienne une unité de calcul opérationnelle, il doit d'abord subir un encapsulage avancé (_advanced packaging_), puis être intégré dans un serveur. L'encapsulage CoWoS de TSMC constitue actuellement le goulot d'étranglement mondial, et NVIDIA absorbe à elle seule environ 60 % de la capacité de production CoWoS (les médias taïwanais estiment ce chiffre à plus de 70 %)[^9]. Une fois encapsulées, les puces sont livrées aux fabricants taïwanais pour l'assemblage : le système de racks GB200 NVL72 est réalisé par Ingrasys (Foxconn), et selon les estimations d'E.SUN Securities, sa part de marché dans l'assemblage de racks IA dépasse les 40 %[^10] ; Quanta fabrique des serveurs cloud et détient plus de la moitié des parts de marché des 50 plus grands centres de données[^11] ; enfin, la nouvelle usine d'IA de Wistron à Zhubei est entièrement accaparée par les commandes de NVIDIA[^12].

```tw-stat
75,0 % | Marge brute annuelle de NVIDIA pour l'exercice 2025 | Rapport annuel SEC
19 %   | Part de NVIDIA dans le chiffre d'affaires de TSMC en 2025 | A dépassé Apple pour devenir le premier client
~90 %  | Part de Taïwan dans la fabrication de serveurs IA mondiaux | Atteint 100 % si l'on inclut les fournisseurs de marques américaines
~60 %  | Part de NVIDIA dans la capacité d'encapsulage CoWoS de TSMC | Estimée à 70 % par les médias taïwanais
Source : Rapport 10-K de NVIDIA (SEC), TrendForce, MIC (Institute for Information Industry), Ministère de l'Économie
```

Taïwan détient 90 % de la fabrication mondiale de serveurs IA ; si l'on inclut les fournisseurs de marques américaines, ce chiffre atteint 100 %[^2]. Cela signifie que presque chaque machine physique effectuant des calculs d'IA sur Terre est passée entre les mains de Taïwanais.

En superposant ces chiffres, la contradiction fondamentale apparaît : **l'entreprise la plus précieuse ne fabrique rien, car tout son corps repose sur Taïwan**. Taïwan est l'interrupteur qu'elle ne peut pas éteindre.

Cependant, détenir les constantes vitales de quelqu'un et toucher une part de ses profits sont deux choses bien distinctes. Le prochain mur se cache derrière ces 55 logos.

## Derrière le mur de logos se cache le creux de la courbe en U

L'industrie manufacturière repose sur un concept bien connu appelé la « courbe en U » (_smile curve_) : les extrémités sont hautes, tandis que le milieu est bas. Les deux extrémités, qui maîtrisent la marque, la conception et la technologie, dégagent des marges abondantes ; en revanche, la partie centrale, responsable de l'« assemblage et de la fabrication », affiche les marges les plus faibles. C'est précisément cette partie centrale qui constitue le rôle de Taïwan.

La marge brute annuelle de NVIDIA pour l'exercice fiscal 2025 (FY2025) s'élève à 75,0 %, selon les chiffres déclarés par l'entreprise auprès de la SEC[^5]. Sur la même période, voici les marges brutes des entreprises taïwanaises qui assemblent ses serveurs : Hon Hai (Foxconn) 6,18 %, Quanta 4,78 % (son niveau le plus bas en près de 15 trimestres), Wistron 5,21 % et Wiwynn 7,2 %[^13]. La marge brute de NVIDIA est environ douze fois supérieure à celle de Hon Hai et seize fois supérieure à celle de Quanta.

```tw-bars
Qui capte le profit : Marges brutes de la chaîne d'approvisionnement IA (%)
*NVIDIA | 75,0 | Conception, marque, écosystème CUDA
Delta Electronics | 37,0 | Alimentation, refroidissement (technologie)
Unimicron | 21,3 | Substrats ABF (technologie)
Wiwynn | 7,2 | Assemblage de serveurs
Hon Hai | 6,18 | Assemblage de systèmes de racks
Wistron | 5,21 | Assemblage de serveurs
Quanta | 4,78 | Assemblage de serveurs cloud
Source : NVIDIA SEC 10-K, conférences de résultats des entreprises (trimestres FY2025–FY2026)
```

Cette image révèle un fait contre-intuitif : parmi les entreprises taïwanaises, plus elles sont proches du simple « assemblage », plus la marge est faible ; plus elles sont proches de la « technologie », plus la marge est élevée. Delta Electronics, spécialisée dans l'alimentation et le refroidissement, affiche 37 %, tandis qu'Unimicron, qui fabrique des substrats ABF, est estimée à 21,3 %[^14]. La différence ne réside pas dans le fait d'être « une entreprise taïwanaise », mais dans la position occupée sur la courbe. Dans la phase d'assemblage, la marge reste mince, peu importe qui l'exécute.

> 📝 **Note du commissaire** : En mai 2026, Morgan Stanley a calculé un chiffre encore plus cinglant : la marge brute de la valeur ajoutée de l'assemblage au niveau du système complet pour les fabricants ODM est passée de 2,7 % pour la génération précédente de racks GB300 à 1,9 % pour la génération suivante VR200[^15]. Autrement dit, chaque fois que NVIDIA lance une nouvelle puce plus puissante, les entreprises taïwanaises doivent investir davantage de capital tout en subissant des taux de marge plus faibles. Plus la chaîne d'approvisionnement progresse, plus le creux de la courbe est écrasé. Le logo sur le mur est prestigieux, mais la marge au bas de la courbe est dérisoire ; ces deux réalités peuvent coexister.

La fierté et le coût se déchirent sur une même chaîne. Portée par l'explosion de l'IA, la croissance économique de Taïwan en 2025 a été d'environ 7,37 %, soit la plus rapide en quinze ans, plaçant le pays parmi les leaders mondiaux[^16]. Cependant, Jiang Min-hua, chercheur spécialisé dans l'économie taïwanaise, souligne un chiffre froid : la majorité des Taïwanais ne ressentent pas les bénéfices de cette prospérité économique[^16]. Les 10 % les plus riches captent 48 % des revenus de Taïwan, tandis que les 50 % les plus pauvres n'en reçoivent que 12 %[^16]. En d'autres termes, le revenu par habitant des 10 % les plus aisés est vingt fois supérieur à celui des 50 % les moins aisés.

Un article publié par _The Reporter_ en juin 2026 décrit de manière plus concrète cette divergence en « K » : la « population active directement employée dans la chaîne de croissance principale de l'IA, des semi-conducteurs et de l'électronique représente moins de 10 % de la population active totale »[^17]. Un travailleur du secteur de la restauration, avec un salaire mensuel total de NT$38 484, ne perçoit que 34,6 % du salaire d'un employé de l'industrie de fabrication de composants électroniques[^17]. Les dividendes de l'IA sont réels, mais ils sont concentrés entre les mains du capital et d'une minorité d'ingénieurs ; la majorité des gens observent la vague depuis le rivage.

C'est là le premier sens de l'expression « indispensable, mais sans pouvoir décisionnel » : Taïwan détient l'interrupteur, mais n'en reçoit que les 5 %.

## Taïwan l'a soutenu autrefois, mais a failli le détruire

Pour comprendre comment cette relation asymétrique a commencé, il faut remonter à la fin des années 1990, à l'époque où NVIDIA faisait la course contre la mort.

Fondée en 1993, NVIDIA a frôlé la faillite à plusieurs reprises durant ses premières années. En août 1997, lors du lancement de la puce graphique RIVA 128, il ne restait « qu'un mois de salaire » en caisse [^18]. Durant cette période, Jensen Huang ouvrait chaque réunion mensuelle de l'entreprise par la même sentence en anglais : notre entreprise n'est plus qu'à trente jours de la faillite [^18]. Cette phrase est devenue plus tard une sorte de croyance interne chez NVIDIA, mais elle n'a jamais été prononcée en chinois.

Ce qui a véritablement sauvé NVIDIA de cette crise, ce fut un apport de 5 millions de dollars de SEGA, et non Taïwan [^19]. Il est important de le préciser d'emblée, car l'affirmation selon laquelle « Taïwan a sauvé NVIDIA » est souvent présentée de manière trop romantique.

Le rôle joué par Taïwan est tout autre : celui de l'artère vitale de la fabrication. Vers 1996, Jensen Huang, alors âgé de 32 ans, écrivit une lettre au fondateur de TSMC, Morris Chang, pour demander si TSMC pouvait assurer la fabrication en sous-traitance des puces de NVIDIA [^20]. Mi Yu-jie de TSMC s'est souvenue plus tard, en 2025, que cette « coopération profonde a débuté à un moment crucial, en 1997 », lorsque « Morris Chang a personnellement contacté le fondateur de NVIDIA, Jensen Huang, pour répondre à la demande de services de fabrication de NVIDIA » [^21]. En 1998, les deux parties ont officiellement signé un contrat, faisant de TSMC le principal fondeur de NVIDIA [^20]. Ce modèle de division du travail — « la conception dans la Silicon Valley, la fabrication grâce à TSMC » — a depuis lors ancré l'existence physique de NVIDIA sur cette île.

> 💡 **Saviez-vous que...** : Selon une version qui circule, lorsque Jensen Huang a reçu l'appel de Morris Chang, il aurait crié avec excitation aux personnes présentes pour qu'elles se taisent, car c'était Morris Chang qui appelait [^22]. Cette scène est un récit de seconde main et le ton n'est peut-être pas exact, mais elle capture une réalité : à l'époque, cette petite entreprise au bord du gouffre considérait un appel de TSMC comme une corde de sauvetage.

Seulement, cette corde a failli se transformer en nœud coulant : en 1998, une erreur dans un procédé chimique de TSMC a entraîné la mise au rebut d'un grand lot de puces NVIDIA, ce qui a presque de nouveau précipité l'entreprise vers la chute [^23]. Une description plus honnête serait donc la suivante : Taïwan n'a pas été le « sauveur de la faillite » de NVIDIA, mais son « artère vitale de fabrication » — une artère liée dans les deux sens, que Taïwan a soutenue, mais qui a aussi failli la détruire. La symbiose n'est jamais une faveur à sens unique.

La suite de l'histoire est plus familière. En 2006, NVIDIA lance CUDA ; à l'époque, presque tout le monde considérait cela comme une décision insensée. En 2012, le chercheur Alex Krizhevsky utilise deux cartes graphiques NVIDIA GTX 580 dans la chambre de ses parents pour entraîner AlexNet, faisant chuter le taux d'erreur de la reconnaissance d'images ImageNet de 26 % à 15,3 % [^24]. Ce moment a prouvé que le GPU était le moteur de l'apprentissage profond (_deep learning_). En 2022, ChatGPT a déclenché une soif mondiale de puissance de calcul, et la capitalisation boursière de NVIDIA s'est depuis envolée comme une fusée.

```tw-timeline
1993 | Fondation de NVIDIA dans la Silicon Valley | Jensen Huang et deux autres personnes fabriquent des puces graphiques
1996 | Jensen Huang écrit à Morris Chang | Demande de fabrication à TSMC ; signature officielle en 1998, l'ancrage physique se fait à Taïwan
2006 | Lancement de CUDA | Transforme le GPU en plateforme de calcul généraliste, considéré alors comme une décision folle
2012 | AlexNet entraîné avec deux GTX 580 | Prouve que GPU = moteur de l'apprentissage profond
2022 | Sortie de ChatGPT | Explosion de la demande mondiale de puissance de calcul, envolée de la capitalisation de NVIDIA
2025 | Capitalisation dépassant les 5 billions de dollars | Première entreprise de l'histoire à atteindre ce seuil, annonce la même année l'établissement d'un siège social overseas à Taïwan
Source : 《The Nvidia Way》, podcast Acquired, Wikipédia, CNBC
```

D'une petite entreprise à trente jours de la faillite jusqu'à la première entreprise de 5 billions de dollars de l'histoire — chaque puce intermédiaire a été fabriquée à Taïwan.

![Jensen Huang tenant un GPU RTX Blackwell lors de son discours d'ouverture au CES 2025](/article-images/technology/jensen-huang-ces-2025-blackwell.webp)
_Jensen Huang brandissant la nouvelle génération de GPU Blackwell au CES 2025. De l'entrepreneur qui devait dire en réunion « nous n'avons plus que trente jours avant la faillite » à celui qui tient aujourd'hui cette puce convoitée par le monde entier — et qui ne peut toujours être produite qu'à Taïwan. Photo : Pronoia, CC0._

## L'irremplaçabilité a-t-elle une limite ?

Cela nous amène à une question à laquelle il faut répondre avec honnêteté : cette « irremplaçabilité » de Taïwan est-elle permanente, ou possède-t-elle des limites temporelles ?

À court terme, les frontières sont si rigides qu'elles ne laissent pratiquement aucune marge : entre 2025 et 2027, les GPU d'IA les plus avancés de NVIDIA, de la fabrication à l'encapsulation finale, dépendent à 100 % des lignes de production CoWoS-L de TSMC situées sur le territoire taïwanais[^25]. TSMC détient environ 90 % à 92 % de la capacité mondiale de procédés avancés inférieurs à 5 nm, et sa capacité d'encapsulation avancée dépasse la somme de tous ses concurrents[^26]. Les recherches du professeur Chou Yun-tsai de l'Université scientifique et technologique de Taïwan (Taiwan Tech) sont très explicites : il est irréalisable de disperser la sous-traitance de TSMC à court terme, car construire une nouvelle usine de fabrication de plaquettes (_wafer fab_) de pointe nécessite trois à quatre ans et plus de 10 milliards de dollars[^27].

La preuve technique la plus solide ne se trouve pas dans un rapport, mais dans la conception même des produits de NVIDIA. La prochaine génération, Rubin Ultra, était initialement prévue avec une encapsulation à « quatre puces » (_four-die_), mais TrendForce a indiqué en avril 2026 que cette configuration ferait gonfler la surface d'encapsulation jusqu'à 7,5 ou 8 fois la limite de la photomasque, ce qui « affecterait gravement le rendement et les coûts » ; par conséquent, la conception « s'oriente désormais vers une architecture à deux puces » (_dual-die_)[^4]. Cette phrase mérite réflexion : c'est la limite physique du rendement d'encapsulation à Taïwan qui dicte, en retour, l'apparence des puces de NVIDIA. Même la plus puissante entreprise de conception de puces au monde doit adapter ses designs aux rendements de Taïwan ; il s'agit d'un point de blocage au niveau physique, si rigide qu'il n'y a aucune marge de négociation possible.

Cependant, une « limite rigide à court terme » ne signifie pas « pour toujours ». Taïwan a déjà connu des précédents douloureux.

En 2002, Taïwan a lancé la politique industrielle des « Deux étoiles à deux billions » (_Liang Zhao Shuang Xing_), où les dalles LCD et la DRAM (mémoire) étaient considérées comme les piliers irremplaçables de la protection nationale. Quel fut le résultat ? Faute de technologies de base, l'investissement en R&D n'était que de 6 %, bien loin des 10 % à 21 % investis par la Corée, le Japon, les États-Unis et l'Europe. Ces deux industries ont été progressivement vidées de leur substance par la Corée du Sud et la Chine. Un rappel ultérieur du _United Daily News_ est cinglant : « Les fabricants de dalles et les usines de mémoire DRAM qui brillaient autrefois ont subi des pertes massives quelques années plus tard en raison de l'excès d'offre sur le marché international. Les internautes les surnomment ironiquement "Mao San Dao Si" (un jeu de mots sur la faible rentabilité), signifiant que leur marge brute n'est que de 3 à 4 %. L'industrie des "Deux étoiles à deux billions" est devenue l'industrie des "Deux billions de tristesse" »[^28].

> ⚠️ **En quoi cette situation diffère-t-elle de celle des dalles et de la DRAM ?** À l'époque, les secteurs des dalles et de la DRAM ont été démantelés parce que Taïwan ne maîtrisait pas les technologies de base, permettant à n'importe qui de les rattraper. Cette fois, les fossés de l'IA semblent bien plus profonds : TSMC maîtrise effectivement la propriété intellectuelle (_IP_) des procédés, et le rendement de l'encapsulation CoWoS ainsi que la viscosité de tout l'écosystème ne peuvent être répliqués simplement en injectant de l'argent pendant trois ou cinq ans. Mais ce n'est pas une raison pour que Taïwan se repose sur ses lauriers. SMIC a déjà annoncé la production de masse en 5 nm, bien que son rendement ne soit qu'un tiers de celui de TSMC et que ses coûts soient 50 % plus élevés, accusant un retard d'environ cinq ans[^29]. Mais cinq ans, dans le secteur technologique, n'est pas l'éternité. Considérer une « dépendance profonde » comme une « sécurité éternelle » est précisément l'erreur commise par ceux de 2002.

Après 2028, des fissures commenceront à apparaître. En décembre 2025, NVIDIA investira environ 5 milliards de dollars pour prendre une participation dans Intel, avec pour véritable objectif de « garantir un accès prioritaire aux capacités d'encapsulation avancées d'Intel aux États-Unis », prévues pour l'architecture Feynman en 2028[^30]. L'usine d'encapsulation AP1 de TSMC en Arizona devrait entrer en production de masse en 2028[^31]. À Taïwan, Powertech a développé l'encapsulation PiFO, qui rivalise avec le CoWoS-L avec des coûts de production inférieurs d'environ 30 %, et « plusieurs fabricants de puces IA américains » se bousculent déjà pour travailler avec eux[^32]. Ce sont des signes réels de relâchement, même s'ils ne font pas encore partie de la chaîne d'approvisionnement principale des GPU les plus avancés de NVIDIA.

Un chiffre illustre parfaitement la subtilité de la situation actuelle : TrendForce prévoit que le déficit entre l'offre et la demande de CoWoS passera de l'actuel environ 20 % à environ 10 % fin 2026[^33]. Cependant, ce déficit se réduit grâce à l'expansion de la capacité de TSMC elle-même, et non par l'arrivée de fournisseurs alternatifs[^33]. En d'autres termes, jusqu'à aujourd'hui, ce goulot d'étranglement ne peut être résolu que par Taïwan.

L'irremplaçabilité est un fait technique, mais elle possède une limite rigide située aux alentours de 2028. Les atouts de Taïwan ont une date de péremption.

## 4,434 millions de NT$ : une ville libère un terrain pour une entreprise de plusieurs billions

Si la marge brute est une balance abstraite du pouvoir, ce qui s'est passé au parc technologique de Beitou-Shilin (Beishi) à Taipei au second semestre 2025 constitue la tranche la plus tranchante de cette balance.

L'histoire remonte à 2021 : à l'époque, la municipalité de Taipei avait mis aux enchères les terrains T17 et T18 du parc Beishi (totalisant 3,89 hectares) sous forme de droit de superficie de 50 ans. Shin Kong Life a remporté l'enchère en étant l'unique soumissionnaire avec une offre de 4,4 milliards de NT$[^34]. Pendant les trois années suivantes, ce terrain est resté inutilisé, envahi par les mauvaises herbes.

En mai 2025, lors du Computex, Jensen Huang a annoncé que le futur siège international de NVIDIA, le « Constellation Headquarters », envisageait de s'installer à Beishi[^35]. Mais un problème est survenu : le droit de superficie de ce terrain était toujours entre les mains de Shin Kong Life, et un droit de superficie géré par l'État ne peut pas être directement transféré. NVIDIA, Shin Kong Life et la municipalité de Taipei sont restés bloqués pendant cinq mois concernant ce terrain[^36].

La solution finale a consisté pour la municipalité de Taipei à payer pour permettre le retrait de Shin Kong Life. Le 12 novembre 2025, le conseil municipal de Taipei a approuvé sans objection une indemnité de résiliation de 4,434 milliards de NT$, que la municipalité versera à Shin Kong Life pour récupérer le terrain[^37]. Ce montant s'élève précisément à 4 434 064 085 NT$[^37].

```tw-figure
NT$4,434,064,085
Indemnité de résiliation versée par la municipalité de Taipei à Shin Kong Life pour récupérer le terrain de Beishi et le remettre à NVIDIA (approuvé par le conseil municipal le 12/11/2025)
Conseil municipal de Taipei, CNA, iNews
```

La facture de résiliation présentée par Shin Kong Life a provoqué une explosion au sein du conseil. Lorsque la conseillère du Kuomintang (KMT), You Shu-hui, a reçu ce document, elle a écrit : « En voyant que dans les 8 pages de factures de Shin Kong Life, la municipalité de Taipei doit même rembourser des frais de désherbage, d'entretien environnemental, d'ajustement de logo et de frais de notaire, je ne peux que sourire amèrement. L'entretien de l'environnement n'est-il pas censé être la responsabilité du locataire ? Même les frais d'ajustement du logo suite à la fusion entre Taishin et Shin Kong doivent être payés par la ville ? C'est ahurissant... Quel désarroi. »[^38] Elle a néanmoins fini par voter pour, ajoutant une phrase qui résumait l'atmosphère de la séance : « La facture de Shin Kong Life est inconcevable, mais la priorité va à l'intérêt général »[^38].

Ce jour-là, une scène rare s'est produite au conseil municipal : une harmonie inhabituelle entre les partis bleu (KMT), vert (DPP) et blanc (TPP), le groupe du Parti démocratique progressiste (DPP) allant jusqu'à scander « Soutien à NVIDIA, signature rapide du contrat »[^39]. Un terrain et une entreprise étrangère ont réussi à faire parler d'une seule voix des partis politiques qui s'affrontent habituellement.

> 📝 **Note du conservateur** : Il est utile de s'arrêter pour observer cette structure de pouvoir. Pour permettre l'installation d'une entreprise pesant plusieurs billions de dollars, la municipalité et le conseil d'une ville mobilisent des fonds publics, transcendent les clivages partisans et surmontent tous les obstacles pour lui nettoyer un terrain occupé par l'ancien locataire. NVIDIA n'a pas déboursé ces 4,434 milliards de NT$ ; cette somme est avancée par les contribuables de Taipei (dont 1,441 milliard de NT$, représentant le cumul des coûts propres et des impôts déjà payés par Shin Kong Life, sont ensuite absorbés globalement par NVIDIA)[^40]. « Être indispensable ne signifie pas avoir le dernier mot » prend ici sa forme la plus concrète : quand vous avez trop besoin qu'une personne reste, vous finissez par payer pour elle des factures qui ne devraient pas être les vôtres.

## Le siège social : une vitrine ou des racines déjà ancrées ?

Qu'est-ce que NVIDIA a réellement apporté à Taïwan ? Il faut distinguer deux aspects pour ne pas commettre d'erreur d'appréciation.

Le premier est la « vitrine » : le siège de Constellation, dont l'architecture en forme de « vaisseau spatial » s'inspire du siège américain, pourra accueillir environ 4 000 personnes. Le 3 décembre 2026, les murs de soutènement continus ont été approuvés lors de l'examen urbain, et le début des travaux est prévu pour 2027 ; la conception de l'ensemble de la zone fera l'objet d'une approbation distincte[^41][^73]. Si l'on s'en tient à cet aspect, il n'est pas déraisonnable de se demander si ce « siège social » n'est pas qu'une simple opération de relations publiques.

Le second aspect concerne les « racines déjà profondément ancrées ». NVIDIA n'est pas arrivée à Taïwan en 2025. L'entreprise possède déjà des bureaux à Neihu, Taipei, avec environ 1 800 employés (selon des estimations médiatiques et non des chiffres officiels)[^42]. Dès 2021, elle a obtenu l'approbation du ministère de l'Économie pour son « Projet de centre de recherche et développement innovant en IA », représentant un investissement total de NT$24,3 milliards, dont NT$6,7 milliards de subventions gouvernementales, avec l'objectif de recruter 1 000 nouveaux chercheurs entre 2022 et 2027[^43]. En novembre 2025, elle a fondé « NVIDIA Taiwan Classic Co., Ltd. », augmentant son capital social de NT$1 milliard à NT$3,3 milliards — il s'agit d'une entité juridique indépendante capable de payer ses propres impôts et de détenir des actifs[^44].

Ainsi, la vérité sur l'« implantation du siège » se situe entre les deux : l'ancrage réel de la recherche et développement est une réalité, et la filiale assujettie à l'impôt est bien établie, mais le très médiatisé siège social Constellation n'en est encore qu'au stade des plans. On ne peut se contenter de ne présenter qu'une seule de ces deux réalités.

## L'île asséchée par cette chaîne d'approvisionnement

Au-delà du prestige et des factures financières, il existe une autre dette, payée par chaque habitant de cette île : l'eau, l'électricité, l'air et des logements inaccessibles.

![Extérieur de l'usine de TSMC à Taichung, façade grise avec le logo TSMC](/article-images/technology/tsmc-taichung-factory.webp)
_L'usine de TSMC à Taichung. Le corps physique de chaque génération de GPU de NVIDIA prend forme dans ce type d'installations, tandis que l'eau et l'électricité consommées par ces usines constituent une autre facture que cette île est en train de payer. Photo : Briáxis F. Mendes, CC BY-SA 4.0._

Commençons par l'électricité. En 2025, la consommation électrique mondiale de TSMC s'élève à 28,77 milliards de kWh, dont environ 25,8 milliards de kWh pour ses sites à Taïwan, soit environ 9,1 % de la consommation totale de l'île. Les énergies renouvelables représentent 11,4 % de la consommation des sites taïwanais de l'entreprise ; il est ici crucial de distinguer les données mondiales des données spécifiques aux sites de Taïwan, et non de diviser la consommation mondiale par la consommation totale de Taïwan[^45][^74]. S&P Global prévoit que d'ici 2030, la consommation électrique de TSMC pourrait atteindre 23,7 % de la consommation totale de Taïwan[^45]. Cela signifie qu'à cette échéance, pour quatre unités d'électricité consommées à Taïwan, près d'une serait utilisée par cette seule entreprise.

```tw-line
Part de la consommation électrique de TSMC dans le total de Taïwan : une seule entreprise assèche près d'un quart de l'électricité de l'île (%)
Année | Part (%)
2023 | 8,96
2030 | 23,7
Source : S&P Global, rapport RSE de TSMC
```

Les émissions de carbone suivent la même courbe : le rapport de Greenpeace d'avril 2025, intitulé 《L'ombre après l'éclat des puces》, calcule que la consommation électrique pour la fabrication mondiale de puces IA est passée de 218 GWh à 984 GWh, soit une augmentation de plus de 3,5 fois par an. Rien qu'à Taïwan, la consommation a bondi à 375,8 GWh, « représentant jusqu'à 38 % du total mondial »[^46]. En raison de la forte dépendance de TSMC aux combustibles fossiles, ses émissions de carbone liées à la fabrication de puces IA atteignent 185 700 tonnes d'équivalent CO2. Greenpeace l'a directement désignée comme le « champion des émissions de carbone dans la fabrication de puces IA »[^46].

Qu'en est-il de NVIDIA ? Greenpeace lui attribue la note F. Le rapport indique que les « émissions de la chaîne d'approvisionnement de NVIDIA ont presque doublé au cours des trois dernières années, passant de 3,51 millions de tonnes en 2022 à 6,91 millions de tonnes en 2024 », et que l'entreprise « ne fait que transférer les émissions de carbone et la pollution de sa chaîne d'approvisionnement vers le reste du monde »[^46]. En d'autres termes, la valorisation et le prestige sont au nom de NVIDIA, tandis que les émissions de carbone et la pollution restent dans le ciel de Taïwan.

Il en va de même pour l'eau : TSMC consomme plus de 200 000 tonnes d'eau par jour, et les 81 000 tonnes d'eau fournies quotidiennement par les quatre usines de recyclage d'eau de Tainan sont « presque entièrement destinées à TSMC »[^47]. Le coût en est supporté par les terres agricoles : les champs de la région de Jianan ont subi deux arrêts d'irrigation en 2021 et 2023 pour céder l'eau à l'industrie des semi-conducteurs[^48]. La fabrication d'une seule tranche de silicium de 12 pouces nécessite 8 327 litres d'eau[^49]. Sur cette île, des agriculteurs ont dû cesser de cultiver leurs terres pour que les puces puissent avoir de l'eau.

Vient ensuite le logement. Après l'annonce par NVIDIA de l'installation de son siège à la zone de Beishi Science Park (Beishike), les prix de l'immobilier dans ce secteur ont immédiatement réagi. Le Bureau du développement industriel de Taipei estime que la population active résidente de Beishike pourrait atteindre 60 000 personnes, mais selon les statistiques de la 591, il n'y a qu'environ 1 476 logements disponibles à la vente (les terrains résidentiels ne représentant que 13,8 % de la zone)[^50]. Que 60 000 personnes se disputent 1 476 logements permet d'imaginer l'évolution des prix : certains rapports indiquent que les transactions pour de nouveaux projets dans le cœur de Beishike ont déjà dépassé 1,5 million de NT$ par _ping_[^51].

Il convient de distinguer deux choses ici pour ne pas fausser l'analyse de cette anxiété. Selon le registre des prix réels, la transaction la plus élevée pour un immeuble résidentiel dans le district de Shilin en 2025 était de 570 400 NT$ par mètre carré, soit environ 1,88 million de NT$ par _ping_ (au n° 39, route Jihe, pour un prix total de 447 millions de NT$)[^52]. Cependant, ces prix astronomiques concernent des résidences de luxe à Tianmu et dans le centre de Shilin, ce qui est une autre affaire que Beishike elle-même. Le chiffre de plus de 1,5 million de NT$ par _ping_ pour les nouveaux projets de Beishike est un ensemble de données distinct rapporté par les médias. Ces deux chiffres ne doivent pas être confondus. Mais peu importe lequel, ils pointent vers le même sentiment : la croissance se produit dans ma rue, mais je ne peux pas me l'offrir.

> ⚠️ **« Pourquoi les prix augmentent-ils alors que l'entreprise n'a même pas commencé ses travaux ? »** : La réaction des résidents locaux est bien réelle. Certains opérateurs ont confié en privé qu'en raison du manque de services de proximité dans le parc, « beaucoup d'employés ne sont pas disposés à déménager... et même après avoir emménagé, un tiers d'entre eux démissionnent en raison des difficultés de transport »[^53]. Sur PTT, l'opinion anonyme est encore plus directe : on s'est lassé du thème TSMC, maintenant on change simplement pour le thème NVIDIA[^54]. Un siège social qui n'a pas encore commencé ses travaux fait déjà grimper les prix de l'immobilier local — c'est la version la plus concrète de la divergence en K appliquée au quotidien. Il faut être honnête : il est vrai que l'IA permet à Taïwan d'être vue par le monde, mais il est tout aussi vrai que l'eau et l'électricité sont asséchées et que les logements deviennent inaccessibles ; les deux réalités doivent être inscrites dans l'histoire.

## Ce n'est pas seulement Taïwan qui en dépend

En prenant un peu de recul, on observe un phénomène plus vaste : dans la relation entre NVIDIA et Taïwan, l'interdépendance est bidirectionnelle, voire multidirectionnelle. Même les deux rives du détroit se retrouvent prisonnières de cette structure.

![Le hall d'exposition Computex au Nangang Exhibition Center à Taipei, avec des allées larges bordées de stands de fournisseurs d'informations et de foules rassemblées](/article-images/technology/computex-nangang-floor-2015.webp)
_Le hall d'exposition Computex du Nangang Exhibition Center à Taipei. Chaque année en juin, les acheteurs du monde entier affluent dans ce centre pour acquérir ce qui est produit par cette chaîne d'approvisionnement taïwanaise — et Taïwan n'est pas la seule à ne pas pouvoir s'en passer. Photo : NVIDIA Taiwan, CC BY 2.0._

C'est le concept du « bouclier de silicium » (_silicon shield_) : Taïwan détient les puces dont le monde entier a besoin, et cette irremplaçabilité devient une couche de protection. Mais le bouclier de silicium est à double tranchant. Il est à la fois un talisman et une poudrière attachée à l'île. Le milieu académique appelle ces deux faces le « bouclier de silicium » (_silicon shield_) et le « piège de silicium » (_silicon trap_) : ce même niveau de concentration peut dissuader une agression, mais peut aussi devenir, à l'inverse, un motif d'agression ou un point de défaillance unique[^55].

Un débat plus vif a été lancé en 2021 par un article de l'United States Army War College, préconisant une stratégie extrême de « terre brûlée / destruction des nids » : si la Chine envahissait Taïwan, il faudrait être prêt à détruire l'industrie des semi-conducteurs pour ne laisser aucun profit à l'adversaire. Cependant, les voix opposées sont tout aussi puissantes : même si une telle mesure parvenait à dissuader la Chine à court terme, cet auto-sabotage économique ne ferait que retarder l'agression jusqu'au jour où la Chine pourra produire ses propres semi-conducteurs ; de plus, il est peu probable que le peuple taïwanais considère la destruction de sa propre industrie comme étant dans son intérêt[^56]. Ce n'est pas à Taïwan de trancher cette question, mais elle plane réellement derrière chaque discussion sur le fait de savoir si « Taïwan possède des leviers de négociation ».

Le bouclier de silicium est même en train d'être dilué par TSMC elle-même. Afin de diversifier les risques géopolitiques, TSMC a investi 165 milliards de dollars aux États-Unis pour l'expansion de ses usines[^57]. Un titre du _MIT Technology Review_ d'août 2025 affirmait : « Le bouclier de silicium de Taïwan pourrait être en train de s'affaiblir »[^58]. L'inquiétude réside dans le fait que la délocalisation des capacités de production pourrait diluer les leviers de Taïwan sur son propre territoire, laissant des pays comme les États-Unis penser que Taïwan n'est plus aussi digne d'être défendue[^58]. Mais Bonnie Glaser, du German Marshall Fund, rappelle également que cet écosystème ne se déplace pas si facilement : l'écosystème créé par Taïwan est véritablement unique, fruit de la synergie entre un vivier de talents, une culture et le cadre juridique taïwanais, et il ne peut être facilement reproduit ailleurs[^59]. Paul Triolo, chercheur sur la technologie chinoise, est encore plus direct : en ce qui concerne la fabrication de pointe, l'Arizona est loin d'en être au niveau, et ne le sera jamais[^60].

Et l'exemple le plus frappant de l'asymétrie de cette dépendance se trouve dans un instant politique.

Le 29 mai 2024, Jensen Huang a déclaré publiquement à Taïwan : « Taiwan is one of the most important countries in the world. » (Taïwan est l'un des pays les plus importants au monde)[^61]. Quelques jours plus tard, le 2 juin, lors d'une conférence à l'Université nationale de Taïwan (NTU), il a décrit « Taïwan comme un héros anonyme, mais comme le pilier du monde »[^62].

```tw-quote
Taïwan est un héros anonyme, mais c'est le pilier du monde.
Jensen Huang | PDG de NVIDIA, discours à la NTU lors du Computex, 2024
```

Dix-huit jours plus tard, Chen Bin-hua, porte-parole du Bureau des affaires de Taïwan de Chine, a réagi : « Face à ces propos extrêmement erronés, le peuple et les internautes chinois ont exprimé leur vive indignation. Taïwan n'a jamais été un pays... nous espérons qu'il fera ses devoirs »[^63].

Mais un autre aspect est révélateur : l'agence de presse officielle _Central News Agency_ a remarqué à l'époque que les médias financiers chinois avaient publié de nombreux reportages sur la visite de Jensen Huang à Taïwan, mais qu'« aucune mention n'était faite du fait que Jensen Huang ait déclaré que "Taïwan est un pays important", omettant ainsi ce sujet sensible qui est pourtant habituellement considéré comme une priorité absolue »[^64]. En d'autres termes, si les autorités protestent fermement par la parole, les médias financiers choisissent le silence.

> 📝 **Note du commissaire d'exposition** : Ce silence révèle la véritable position du pouvoir. La Chine a besoin des puces de NVIDIA ; ainsi, même lorsque Jensen Huang prononce les mots que Pékin peut le moins accepter, les médias continentaux choisissent de ne pas rapporter l'information ni de l'amplifier, de peur de nuire à leurs relations avec ce « gourou de l'IA ». Une phrase circule largement : la Chine a besoin de NVIDIA, mais NVIDIA n'a pas besoin de la Chine[^65]. Dans cette relation, même le vaste marché des deux rives du détroit se retrouve, dans une certaine mesure, étranglé par la chaîne d'approvisionnement d'une entreprise américaine. C'est là toute l'étrange position de l'île de Taïwan : le monde entier, y compris la partie qui souhaite le plus changer son statut, ne peut se passer des puces fabriquées ici. Toutefois, « le monde ne peut pas se passer de vous » et « cela vous rend donc en sécurité et maître du jeu » sont deux choses bien distinctes. L'auteur ne tire pas de conclusion politique pour Taïwan, mais cette tension elle-même mérite que chaque lecteur la soupèse par lui-même.

## Indispensable ne signifie pas décider

Revenons à ce mur de logos représentant 55 entreprises.

Chaque nom sur ce mur est bien réel : ils sont l'incarnation physique de la révolution de l'IA mondiale. Sans eux, NVIDIA, avec sa capitalisation de 5 billions de dollars, ne pourrait livrer pas même une seule puce. Cette irremplaçabilité est un fait technique, pas une figure de style. Taïwan devrait en être fier.

Pourtant, tout au long de ce parcours, on constate que le prestige, la valorisation et le pouvoir décisionnel reviennent à ceux qui ont érigé ce mur, tandis que les marges brutes de 5 %, l'épuisement des ressources en eau et en électricité, l'explosion du prix de l'immobilier et le risque de guerre pesant sur l'île retombent sur les noms inscrits sur ce mur. Taïwan détient l'interrupteur que le monde entier ne peut s'empêcher d'actionner, mais cela ne lui donne pas pour autant le dernier mot. De plus, cet avantage possède une date de péremption située aux alentours de 2028.

Taïwan n'est pas resté immobile : en 2025, Lai Ching-te a proposé de faire de Taïwan l'un des « cinq principaux centres de calcul mondiaux » et de développer une « IA souveraine »[^66] ; Foxconn construit à Kaohsiung un supercalculateur national utilisant 10 000 puces Blackwell[^67] ; et les « dix nouvelles grandes constructions pour l'IA » du Conseil exécutif prévoient d'investir plus de NT$100 milliards avec un objectif de valeur ajoutée de NT$15 billions[^68]. Il s'agit d'une tentative de passer de la simple « sous-traitance pour autrui » à une volonté de « calcul pour soi-même » : gravir d'un échelon le bas de la courbe en sourire.

Mais le chemin est encore long : le modèle linguistique propre à Taïwan, TAIDE, est décrit comme ayant un niveau de « lycéen », alors que les géants internationaux atteignent déjà celui de « doctorant »[^69]. Tandis que le gouvernement sud-coréen achète d'un coup 260 000 GPU, Taïwan se retrouve encore en pleine impasse pour une parcelle de terrain ou une indemnité de résiliation[^70]. Entre le moment où l'on a décroché un appel de Morris Chang et celui où l'on capte la puissance de calcul du monde entier, il a fallu près de trente ans à Taïwan pour arriver jusqu'à ce mur. Mais monter sur le mur et reprendre la plume sont deux choses bien distinctes.

Ce mur continuera de briller : lors du prochain Computex, le panneau de fond de Jensen Huang affichera encore plus de logos. En 2026, il a révélé que les dépenses annuelles de NVIDIA à Taïwan s'élevaient à environ 150 milliards de dollars US, contre seulement 10 à 15 milliards il y a cinq ans[^71]. La question « Taïwan est-il important ? » a déjà trouvé sa réponse. Celle que Taïwan doit résoudre est bien plus difficile : quand le monde entier ne peut se passer de ce que vous fabriquez, comment transformer l'« indispensable » en un véritable « pouvoir de décision » ?

Les noms sur le mur se multiplient. La main qui tient la plume finira-t-elle par être la sienne ? Pour cette plume, Taïwan ne fait que commencer à tendre la main.

---

**Lectures complémentaires** :

- [Jensen Huang : du jeune garçon qui nettoyait les toilettes au leader en blouson de cuir d'un empire de 5 billions](/fr/people/jensen-huang) — L'histoire personnelle du fondateur de NVIDIA ; cet article n'en effleure que les contours, découvrez ses racines à Tainan et son parcours de croissance ici.
- [L'industrie des semi-conducteurs](/fr/technology/taiwan-semiconductor-industry) — Pourquoi Taïwan est devenu le centre mondial de la fabrication de puces ; cet article offre un contexte plus complet sur la chaîne d'approvisionnement.
- [Entreprise taïwanaise : TSMC](/fr/economy/tsmc) — Cette « montagne protectrice de la nation » qui fabrique chaque puce pour NVIDIA, et l'envers du décor de son épuisement des ressources.
- [Morris Chang : le destinataire de cette lettre et l'empire de la fonderie qu'il a bâti](/fr/people/tsmc-morris-chang) — L'homme qui a reçu la lettre de Jensen Huang en 1996, le fondateur de TSMC.
- [Computex : sur les trois grands salons informatiques internationaux, deux sont ailleurs, le dernier est à Taipei](/fr/technology/computex) — Auparavant, NVIDIA ne disposait que d'un petit coin sur les stands de ses partenaires ; ce sont les usines taïwanaises derrière ces stands qui sont les véritables interlocuteurs que les PDG viennent voir chaque année à Taipei.
- [L'industrie de l'intelligence artificielle](/fr/technology/artificial-intelligence-industry) — De la fabrication des puces NVIDIA à la création d'un écosystème d'IA, la place de Taïwan dans la vague de l'IA.
- [Développement de l'IA à Taïwan et stratégies futures](/fr/technology/artificial-intelligence-development-strategy) — IA souveraine, TAIDE et l'ambition nationale de Taïwan pour gravir les échelons de la sous-traitance.
- [Histoires technologiques de Taïwan : une puce à 100 points, un micro à 60 points](/fr/technology/taiwan-tech-storytelling) — Deux manières de voir une même puce : comment la technologie taïwanaise peut apprendre à capter la prime de valeur que NVIDIA tire de ses récits.
- [Entreprise taïwanaise : Foxconn](/fr/economy/foxconn-precision-industry) — Le géant de l'assemblage qui produit 40 % des racks d'IA mondiaux, la main la plus imposante au bas de la courbe en sourire.

## Sources des images

- [Jensen Huang au Computex Taipei](https://commons.wikimedia.org/wiki/File:Jensen_Huang_at_Computex_Taipei_20160531c.jpg) — Photo : NVIDIA Taiwan, 2016, CC BY 2.0 (image principale, Jensen Huang prononçant un discours sur la scène du Computex)
- [Die GPU NVIDIA Ampere GA102](<https://commons.wikimedia.org/wiki/File:Nvidia@8nm@Ampere@GA102@GeForce_RTX_3090@S_TW_2032A1_SNNB9W.000_GA102-300-A1_DSC06025-DSC06107_(50740715646).jpg>) — Photo : Fritzchens Fritz, CC0 (micrographie d'une puce _die_)
- [Jensen Huang tenant une RTX Blackwell au CES 2025](<https://commons.wikimedia.org/wiki/File:Jensen_Huang_-_RTX_Blackwell_-_Nvidia_Keynote_-_CES_2025_Las_Vegas_(3).jpg>) — Photo : Pronoia, CC0
- [Usine de TSMC à Taichung](https://commons.wikimedia.org/wiki/File:TSMC_logo_on_Taichung_factory_building.jpg) — Photo : Briáxis F. Mendes, CC BY-SA 4.0
- [Computex Taipei au centre d'exposition de Taipei Nangang](https://commons.wikimedia.org/wiki/File:Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg) — Photo : NVIDIA Taiwan, 2015, CC BY 2.0
- Vidéo : [NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025](https://www.youtube.com/watch?v=TLzna9__DnI) — Chaîne YouTube officielle de NVIDIA

## Références

[^1]: [NVIDIA devient la première entreprise à atteindre une capitalisation boursière de 5 billions de dollars](https://www.cnbc.com/2025/10/29/nvidia-5-trillion-market-cap.html) — Selon un rapport de CNBC du 29 octobre 2025, NVIDIA est devenue la première entreprise de l'histoire à dépasser une capitalisation boursière de cinq billions de dollars, portée par la demande de puissance de calcul pour l'IA.

[^2]: [Taïwan détient 90 % du marché mondial des serveurs IA](https://technews.tw/) — Selon les données du ministère de l'Économie et du MIC (Institute for Information Industry), les expéditions de l'industrie taïwanaise des serveurs représentaient déjà plus de 80 % du marché mondial, et la production, l'assemblage et la sous-traitance de serveurs IA occupent désormais 90 % du marché mondial. En incluant les fournisseurs de marques américaines, ce chiffre atteint 100 %, le facteur déterminant étant l'exigence des clients américains pour une production hors de Chine.

[^3]: [TrendForce : NVIDIA devient le principal client de TSMC](https://www.trendforce.com/) — Données de TrendForce au 1er juin 2026 : la contribution du « Client A » (NVIDIA) au chiffre d'affaires de TSMC est passée de 12 % en 2024 à 19 % en 2025, dépassant Apple (de 22 % à 17 %) pour devenir le principal client. Source primaire : rapport annuel 2025 de TSMC (investor.tsmc.com).

[^4]: [TrendForce : Rubin Ultra adopte une architecture à double die](https://www.trendforce.com/news/) — Analyse de TrendForce au 1er avril 2026 : l'encapsulation à quatre dies ferait gonfler la surface jusqu'à 7,5–8 fois la limite du masque, ce qui « nuirait gravement au rendement et aux coûts ». La conception s'est donc tournée vers un double die. L'IA occupera 36 % de la capacité de gravure en 3 nm en 2026, contre seulement 5 % en 2025. Les limites physiques du rendement d'encapsulation déterminent directement l'architecture des puces.

[^5]: [NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Rapport annuel FY2025 déposé par NVIDIA auprès de la Securities and Exchange Commission (SEC) des États-Unis, affichant une marge brute GAAP annuelle de 75,0 % (contre 72,7 % pour l'exercice FY2024).

[^6]: [Synthèse du discours de Jensen Huang au Computex 2025 : le mur de logos des 55 entreprises taïwanaises](https://money.udn.com/money/story/5612/8750451) — Compilation de l'Economic Daily News listant mot pour mot les 55 entreprises taïwanaises mentionnées sur le panneau d'arrière-plan de la scène du Computex 2025 (研揚, 智邦, 台達電... TSMC, UMC, Unimicron, Wistron, Wiwynn, Chung Tai), avec un autre rapport indiquant que le total atteint 122 entreprises en incluant le panneau et la vidéo de remerciement.

[^7]: [La dépendance de NVIDIA envers les procédés 3/4 nm de TSMC](https://www.ainvest.com/news/) — Analyse industrielle : les puces les plus rentables de NVIDIA (H200, Blackwell, Rubin) dépendent entièrement des procédés 3 nm et 4 nm de TSMC, constituant un goulot d'étranglement tant pour la fabrication que pour l'encapsulation.

[^8]: [Divulgation de la concentration de la chaîne d'approvisionnement NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Texte original du rapport annuel de NVIDIA : « Our supply chain is mainly concentrated in the Asia-Pacific region. We utilize foundries, such as Taiwan Semiconductor Manufacturing Company Limited, or TSMC... to produce our semiconductor wafers. » La section Facteurs de risque énumère la concentration géographique des fournisseurs, de la fonderie et du test/encapsulation comme un risque géopolitique.

[^9]: [Capacité CoWoS de TSMC et part de NVIDIA](https://www.financialcontent.com/article/tokenring-2025-12-26-tsmc-boosts-cowos-capacity) — Selon FinancialContent et SiliconAnalysts, NVIDIA représente environ 60 % de la capacité CoWoS de TSMC (SiliconAnalysts mentionne environ 595 000 wafers). Les médias taïwanais estiment que ce chiffre atteindra 70 % en 2025, les trois principaux clients (NVIDIA, Broadcom, AMD) totalisant plus de 85 %.

[^10]: [Foxconn détient plus de 40 % de parts de marché dans l'assemblage de racks IA](https://vocus.cc/) — Estimations d'E.SUN Securities : Foxconn (Ingrasys) est responsable des modules GPU, des cartes Switch, des cartes Compute et des systèmes de racks pour le GB200 NVL72, avec une part de marché supérieure à 40 %. L'usine de Tainan a été certifiée par le Forum Économique Mondial comme la première usine « phare » mondiale de serveurs IA (décembre 2023).

[^11]: [Quanta détient plus de la moitié des parts de marché des 50 plus grands centres de données](https://www.artificialintelligence-news.com/news/ai-servers-transform-taiwan-manufacturing-giants/) — Selon AI News, Quanta (QCT) est responsable de l'intégration L10 et L11, détenant plus de 50 % de parts de marché parmi les 50 plus grands centres de données cloud, ce qui en fait le deuxième plus grand assembleur de serveurs au monde.

[^12]: [La nouvelle usine IA de Wistron à Zhubei est accaparée par les commandes de NVIDIA](https://vocus.cc/) — Rapport industriel : Wistron est responsable des HGX/DGX, et sa nouvelle usine du parc IA de Zhubei a été « entièrement réservée par la forte demande de commandes de NVIDIA ».

[^13]: [Données des conférences téléphoniques sur les marges brutes des fabricants de serveurs IA taïwanais](https://www.cnyes.com/) — Conférences trimestrielles FY2025–FY2026 des différentes entreprises : Foxconn Q1 FY2026 marge brute de 6,18 % (les serveurs IA dépassent 50 % du chiffre d'affaires Cloud Network) ; Quanta 4,78 % (baisse trimestrielle de 1,54 point de pourcentage, niveau le plus bas en près de 15 trimestres) ; Wistron 5,21 % ; Wiwynn 7,2 % (contre 9,4 % à la même période l'année dernière).

[^14]: [Marges brutes des entreprises taïwanaises de la chaîne d'approvisionnement secondaire (E.SUN Securities)](https://vocus.cc/) — Les entreprises taïwanaises les plus proches du segment technologique affichent des marges plus élevées : Delta Electronics (alimentation/refroidissement) détient plus de 60 % de parts de marché pour l'alimentation des serveurs IA, avec une marge brute de 37 % au Q1 FY2026 ; Unimicron (substrats ABF) détient plus de 70 % de parts de marché pour les substrats d'ASIC IA, étant actuellement le seul fournisseur de plaques NVIDIA CoWoP, avec une marge brute estimée à 21,3 %.

[^15]: [Morgan Stanley : la marge brute de la valeur ajoutée de l'assemblage ODM chute](https://newtalk.tw/) — Newtalk cite un rapport de Morgan Stanley du 22 mai 2026, indiquant que la marge brute de la valeur ajoutée de l'assemblage de systèmes complets ODM est passée de 2,7 % pour le GB300 à environ 1,9 % pour le VR200. La valeur ajoutée par rack ODM est passée d'environ 108 000 USD pour le GB300 à 149 600 USD pour le VR200. Note : il s'agit de la marge brute de la valeur ajoutée de l'assemblage du système complet, ce qui diffère de la marge brute globale de l'entreprise (5–7 %).

[^16]: [Taiwan Insight : L'économie taïwanaise est prospère, mais la majorité n'en ressent pas les bénéfices](https://taiwaninsight.org/) — Min-Hua Chiang de l'Université de Nottingham a écrit le 12 janvier 2026 : « most people in Taiwan did not feel the benefits of the thriving economy. » (la plupart des gens à Taïwan ne ressentent pas les bénéfices d'une économie florissante) et « The top 10% earners in Taiwan received 48% of total income, whereas the bottom 50% only received 12%. » (les 10 % des plus hauts revenus à Taïwan ont reçu 48 % du revenu total, tandis que les 50 % les moins aisés n'ont reçu que 12 %). Le taux de croissance économique estimé pour 2025 est de 7,37 %, plaçant le pays parmi les meilleurs au monde.

[^17]: [The Reporter : La divergence en K sous l'éclat de l'IA](https://www.twreporter.org/) — Une tribune de Wang Ying-da publiée par The Reporter le 11 juin 2026 indique : « La population employée directement dans les principales chaînes de croissance de l'IA, des semi-conducteurs et de la chaîne d'approvisionnement électronique représente moins de 10 % de la population active totale. » « Le salaire mensuel total moyen dans le secteur de la restauration est de NT$38,484, ce qui ne représente que 34,6 % de celui du secteur de la fabrication de composants électroniques. » La part du chiffre d'affaires de l'industrie manufacturière provenant des secteurs liés à l'électronique est passée de 58,0 % à 64,7 %.

[^18]: [« The Nvidia Way » : À trente jours de la faillite](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — D'après l'ouvrage de Tae Kim (2024) et le podcast Acquired/Sequoia, la devise interne de NVIDIA est « Our company is thirty days from going out of business. » (Notre entreprise est à trente jours de la faillite), prononcée en ouverture de chaque réunion mensuelle. En août 1997, lors de l'expédition du RIVA 128, il ne restait à l'entreprise qu'environ un mois de salaires. Il s'agit d'une devise en anglais, sans version littérale en chinois.

[^19]: [5 millions de dollars de SEGA ont sauvé NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Selon le podcast Acquired et les archives historiques de NVIDIA, c'est un versement de 5 millions de dollars de la part de SEGA qui a véritablement sorti NVIDIA de sa crise financière à la fin des années 1990, et non Taïwan, clarifiant ainsi la version romancée selon laquelle « Taïwan aurait sauvé NVIDIA ».

[^20]: [Jensen Huang a écrit à Morris Chang pour demander une fabrication en sous-traitance](https://www.ettoday.net/) — ETtoday cite que vers 1996, Jensen Huang a écrit une lettre au fondateur de TSMC, Morris Chang, pour lui demander « si TSMC pouvait fabriquer la première puce de NVIDIA en sous-traitance ». En 1998, les deux parties ont officiellement signé un contrat de coopération, faisant de TSMC le principal fondeur de semi-conducteurs.

[^21]: [TSMC (Mi Yu-jie) : Une coopération profonde née en 1997](https://technews.tw/) — TechNews rapporte le 19 mai 2025 que Mi Yu-jie de TSMC s'est remémoré : « La coopération profonde a commencé à un moment crucial, en 1997. Le fondateur de TSMC, Morris Chang, a personnellement contacté le fondateur de NVIDIA, Jensen Huang, pour répondre aux demandes de services de fabrication de NVIDIA. »

[^22]: [Scène où Jensen Huang reçoit l'appel de Morris Chang (témoignage indirect)](https://www.businessweekly.com.tw/) — Une version illustrée tirée d'un ouvrage de Business Weekly rapporte que lorsque Jensen Huang a reçu l'appel de Morris Chang, il aurait crié à ses collègues : « Tout le monde ! Faites moins de bruit ! C'est Morris Chang qui appelle ! ». Il s'agit d'un récit indirect, le ton n'est donc pas nécessairement exact.

[^23]: [En 1998, une erreur de procédé chez TSMC a failli détruire NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Selon le podcast Acquired et les archives historiques de NVIDIA, une erreur dans un procédé chimique chez TSMC en 1998 a entraîné la mise au rebut d'un grand nombre de puces NVIDIA, manquant de nouveau de faire couler l'entreprise — confirmant le cadre de symbiose bilatérale où « Taïwan est le moteur de la fabrication plutôt que le sauveur de la faillite ».

[^24]: [AlexNet entraîné avec deux GTX 580](https://en.wikipedia.org/wiki/AlexNet) — Selon Wikipédia et Tom's Hardware, en 2012, Alex Krizhevsky a utilisé deux cartes graphiques NVIDIA GTX 580 dans la chambre de ses parents pour entraîner AlexNet, faisant passer le taux d'erreur de reconnaissance d'images sur ImageNet de 26 % à 15,3 %, soit 10,8 points de pourcentage d'avance sur le second. Cela a prouvé que le GPU est le moteur du deep learning. CUDA a été lancé en 2006.

[^25]: [Blackwell/Rubin dépendent à 100 % du CoWoS-L à Taïwan](https://finance.biggo.com/news/) — Analyse industrielle (citant le Financial Times) : de 2025 à 2027, les GPU IA les plus avancés de NVIDIA dépendront à 100 %, de la fabrication jusqu'au packaging final, des lignes de production CoWoS-L de TSMC situées à Taïwan.

[^26]: [TSMC détient environ 90–92 % des procédés avancés mondiaux](https://www.csis.org/analysis/countering-chinas-challenge-american-ai-leadership) — Analyse du CSIS : TSMC produit environ 92 % des semi-conducteurs les plus avancés au monde (en dessous de 5 nm). Sa capacité de packaging avancé dépasse la somme de tous ses concurrents, et près de 90 % de ses clients dépendent de Taïwan, notamment Apple, Amazon, Google, NVIDIA et Qualcomm.

[^27]: [Yuntsai Chou de l'Université de technologie de Taipei : impossible de diversifier la sous-traitance de TSMC à court terme](https://www.sciencedirect.com/) — Étude de Yuntsai Chou (Université de technologie de Taipei) dans ScienceDirect en 2025 : « Taiwan's supply chain would be particularly vulnerable to a quarantine initiated before 2027 » et « Diversifying TSMC foundries is not feasible in the short term. Building a new leading-edge fab takes 3–4 years and costs $10B+. ». L'objectif de production de masse du processus 2 nm de TSMC en Arizona est fixé à 2030.

[^28]: [United Daily News : Les « deux étoiles à deux billions » deviennent une industrie de la tristesse à deux billions](https://udn.com/) — Rétrospective de l'United Daily News sur la politique des « deux étoiles à deux billions » (panneaux LCD et mémoire DRAM) : après avoir connu un essor temporaire, ces secteurs ont subi d'importantes pertes dues à la surproduction du marché international. Les internautes les surnomment ironiquement « Maoshan Daoshi » (jeu de mots sur une marge brute de seulement 3 à 4 %), transformant l'industrie des deux billions en une industrie de la tristesse à deux billions. Le secteur des panneaux et de la DRAM a été vidé de sa substance car l'investissement en R&D n'était que de 6 % (bien inférieur aux 10-21 % de la Corée, du Japon, des États-Unis et de l'Europe).

[^29]: [Le rendement du 5 nm de SMIC n'est qu'un tiers de celui de TSMC](https://technews.tw/2025/03/28/) — Rapport de TechNews du 28 mars 2025 : « Pour un processus de fabrication identique, les wafers 5 nm de SMIC sont 50 % plus chers que ceux de TSMC, et leur rendement n'est que de 33 % par rapport à celui de TSMC en raison de l'utilisation exclusive d'équipements DUV ». La production de masse a été annoncée pour décembre 2025, soit un retard d'environ cinq ans.

[^30]: [NVIDIA investit 5 milliards de dollars dans Intel pour s'assurer des capacités d'encapsulation](https://www.intel.com/) — En décembre 2025, NVIDIA a acquis environ 5 % des parts d'Intel. Le véritable objectif est de « garantir un accès prioritaire aux capacités d'encapsulation avancées d'Intel aux États-Unis » pour l'architecture Feynman prévue en 2028, répondant ainsi aux goulots d'étranglement du CoWoS de TSMC. Il s'agit d'une stratégie de couverture à long terme et non d'un remplacement à court terme.

[^31]: [L'usine d'encapsulation AP1 de TSMC en Arizona produira en masse en 2028](https://www.tomshardware.com/) — Selon des rapports industriels, les usines d'encapsulation AP1/AP2 de TSMC en Arizona débuteront leur construction début 2026, avec une production de masse prévue pour l'AP1 en 2028. Actuellement, 100 % des puces (y compris celles fabriquées à Phoenix, Arizona) doivent être renvoyées à Taïwan pour l'encapsulation. L'usine Amkor en Arizona commencera sa production de masse début 2028.

[^32]: [L'encapsulation PiFO de Powertech s'aligne sur le CoWoS-L](https://www.trendforce.com/news/) — TrendForce, le 10 novembre 2025 : « La technologie d'encapsulation avancée PiFO — comparée au CoWoS-L de TSMC — est devenue la principale alternative de l'industrie ». Les substrats en verre offrent une meilleure dissipation thermique et un coût de production inférieur d'environ 30 %. Plusieurs fabricants de puces IA américains se tournent vers cette solution, avec des commandes déjà enregistrées jusqu'en 2027. Cependant, les clients sont « d'autres fabricants de puces IA américains » et non explicitement le GPU principal de NVIDIA.

[^33]: [TrendForce : Le déficit de CoWoS se réduit grâce à l'expansion de TSMC](https://www.trendforce.com/news/) — TrendForce, le 15 juin 2026 : « the CoWoS supply-demand gap is expected to narrow significantly from around 20% currently to about 10% by the end of 2026 ». La capacité mensuelle pourrait atteindre un record de 120 000 à 140 000 unités en 2026. Le déficit se réduit grâce à l'expansion propre de TSMC et non par l'arrivée de fournisseurs alternatifs.

[^34]: [Shin Kong Life remporte les droits de superficie T17/T18 du parc technologique de Taipei (Beishi)](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA, en 2021, la municipalité de Taipei a mis aux enchères les droits de superficie de 50 ans pour les terrains T17 et T18 du parc Beishi (totalisant 3,89 hectares). Shin Kong Life a été l'unique soumissionnaire avec une offre de NT$2,8 milliards pour le T17 et NT$1,6 milliard pour le T18 (soit un total de NT$4,4 milliards), laissant les terrains inutilisés pendant trois ans.

[^35]: [Jensen Huang annonce au Computex 2025 que le siège de Constellation s'installera à Beishi](https://focustaiwan.tw/business/202505190009) — Focus Taiwan : Lors du Computex en mai 2025, Jensen Huang a annoncé que le siège international de NVIDIA, « Constellation », envisage le parc technologique de Beitou-Shilin. L'investissement dépassera NT$40 milliards, avec un début de construction en 2026, une mise en service en 2030 et la création de plus de 10 000 emplois.

[^36]: [Impasse de cinq mois entre NVIDIA, Shin Kong Life et la municipalité de Taipei](https://news.pts.org.tw/article/777650) — PTS : En raison du fait que les droits de superficie T17/T18 sont détenus par Shin Kong Life et que les droits de superficie à usage public ne peuvent être transférés directement, l'acquisition des terrains est restée bloquée entre les trois parties pendant environ cinq mois.

[^37]: [Le conseil municipal de Taipei approuve 4,434 milliards de frais de résiliation](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA, le 12 novembre 2025, le conseil municipal de Taipei a approuvé sans objection une indemnité de résiliation de NT$4 434 064 085 pour que la municipalité récupère les terrains auprès de Shin Kong Life. L'annulation des droits de superficie est prévue pour le 28 décembre.

[^38]: [You Shu-hui critique la facture de résiliation de Shin Kong Life](https://www.nextapple.com/) — E-News (vérifié via WebFetch) : La conseillère du KMT, You Shu-hui, a déclaré mot pour mot : « En voyant les 8 pages de factures de Shin Kong Life, où même le désherbage, l'entretien de l'environnement, l'ajustement du logo et les frais de notaire doivent être remboursés par la municipalité de Taipei, je ne peux que sourire amèrement... Même les frais d'ajustement du logo suite à la fusion entre Taishin et Shin Kong Life doivent être payés par la ville ? C'est ahurissant... Quel désespoir. » Elle a ajouté : « La facture de Shin Kong Life est inconcevable, mais l'intérêt général prime ».

[^39]: [Droit en langage clair : les partis du conseil municipal s'accordent sur l'annulation du contrat](https://plainlaw.me/) — Mouvement de vulgarisation juridique : « Le 12 novembre, le conseil municipal de Taipei a approuvé le projet d'indemnité de résiliation de NT$4,434 milliards ; tout au long du processus, les différents partis ont collaboré harmonieusement, le groupe du DPP allant jusqu'à proclamer "Soutien à NVIDIA, signature rapide" », le président Dai Shih-chin « n'a émis aucune objection et a pris note », sous les applaudissements de l'assemblée.

[^40]: [Analyse de la composition des NT$4,434 milliards d'indemnités de résiliation](https://www.nextapple.com/) — Selon les calculs d'Eslite News et des experts-comptables mandatés par la municipalité de Taipei, Shinju avait initialement payé environ NT$3 milliards (sans travaux pendant 3 ans) et a présenté une facture de résiliation de NT$4,47 milliards (incluant les frais de désherbage, d'ajustement du logo et de clôture) ; après un ajustement de NT$40 millions par les comptables, le montant est fixé à NT$4,434 milliards, dont NT$1,441 milliards représentant les coûts propres de Shinju et les taxes déjà payées seront pris en charge globalement par NVIDIA.

[^41]: [Le comité de l'urbanisme approuve le design du siège social au style 'Starship' de Constellation](https://www.cna.com.tw/news/) — CNA, 26 janvier 2026 : fusion des terrains T17 (2,29 ha) et T18 (1,6 ha), taux d'emprise au sol passant de 50 % à 70 %, coefficient d'utilisation de 300 %, hauteur de 119,5 mètres, design inspiré du 'Starship' du siège américain, taux de couverture végétale de 80 %, capacité d'environ 4 000 personnes, début des travaux fin 2026 et mise en service en 2030.

[^42]: [NVIDIA compte environ 1 800 employés à Taïwan](https://www.digitimes.com/news/a20250519PD231/) — Selon les estimations de médias tels que Digitimes, NVIDIA compte environ 1 800 employés dans ses bureaux de Neihu à Taipei (n° 8, Jihu Road) et dispose de trois filiales ; il s'agit de chiffres estimés par les médias et non de données officielles.

[^43]: [Projet du Centre de recherche et développement d'innovation IA de NVIDIA](https://focustaiwan.tw/business/202505190009) — Focus Taiwan et le Ministère de l'Économie : en 2021, NVIDIA a obtenu l'approbation du « Projet de centre de R&D d'innovation IA » avec un investissement total de NT$24,3 milliards et une subvention gouvernementale de NT$6,7 milliards, prévoyant le recrutement de 1 000 nouveaux membres pour l'équipe de R&D entre 2022 et 2027.

[^44]: [Création de NVIDIA Taiwan Classic Co., Ltd.](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA : NVIDIA a fondé « NVIDIA Taiwan Classic Co., Ltd. » en novembre 2025, avec un capital social passant de NT$1 milliard à NT$3,3 milliards ; il s'agit d'une entité juridique indépendante capable de payer ses propres impôts et de détenir des actifs.

[^45]: [S&P : La consommation électrique de TSMC pourrait atteindre 23,7 % de celle de Taïwan en 2030](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Initium et S&P Global : en 2023, la consommation électrique de TSMC était de 24,775 milliards de kWh, soit 8,96 % du total de Taïwan (16,2 % pour le secteur industriel) ; en 2024, elle s'est élevée à 27,456 milliards de kWh avec seulement 14,1 % d'énergies renouvelables ; S&P prévoit qu'en 2030, sa consommation pourrait atteindre 23,7 % du total national.

[^46]: [Greenpeace : « L'ombre après la gloire des puces »](https://www.greenpeace.org/taiwan/press/44037/) — Rapport de Greenpeace du 10 avril 2025 (verbatim disponible) : la consommation électrique mondiale pour la fabrication de puces IA est passée de 218 GWh à 984 GWh (une augmentation de plus de 3,5 fois par an) ; la consommation électrique à Taïwan a explosé pour atteindre 375,8 GWh, « représentant jusqu'à 38 % du total mondial » ; les émissions de carbone des puces IA de TSMC ont atteint 185 700 tonnes métriques, faisant d'elle le « champion des émissions de carbone » ; NVIDIA est noté F, et les émissions de la chaîne d'approvisionnement sont passées de 3,51 millions de tonnes à 6,91 millions de tonnes en trois ans, ce qui « ne fait que transférer les émissions de carbone et la pollution de la chaîne d'approvisionnement vers d'autres régions du monde ».

[^47]: [L'eau recyclée de Tainan est presque entièrement destinée à TSMC](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Initium : la consommation d'eau quotidienne de TSMC dépasse 200 000 tonnes (56 000 tonnes au parc scientifique de Hsinchu, 53 000 tonnes à Central Taiwan, 99 000 tonnes au parc scientifique du Sud) ; les quatre usines de traitement d'eau recyclée de Tainan fournissent 81 000 tonnes par jour, ce qui est « presque entièrement destiné à TSMC ».

[^48]: [Les terres agricoles de Jianan ont subi deux arrêts d'irrigation en 2021 et 2023 pour l'industrie des semi-conducteurs](https://theinitium.com/) — Selon les rapports de The Initium et d'autres médias, les terres agricoles de la région de Jianan ont subi deux interruptions d'irrigation en 2021 et 2023 afin de réallouer l'eau d'irrigation à l'industrie des semi-conducteurs.

[^49]: [Un wafer de 12 pouces nécessite 8 327 litres d'eau](https://www.greenpeace.org/taiwan/) — Greenpeace et données industrielles : la fabrication d'un seul wafer de 12 pouces nécessite environ 8 327 litres d'eau.

[^50]: [60 000 emplois à Beishi Ke pour seulement 1 476 logements disponibles](https://house.udn.com/house/story/123590/8769929) — Economic Daily News (Immobilier) : le Bureau du développement économique de Taipei estime que la population active résidente de Beishi Ke pourrait atteindre 60 000 personnes, mais les statistiques de 591 indiquent qu'il n'y a que environ 1 476 logements vendables, les terrains résidentiels ne représentant que 13,8 % de la zone totale.

[^51]: [Nouveaux projets dans le secteur stratégique de Beishi Ke dépassent NT$1,5 million par ping](https://www.ctee.com.tw/news/20260603701575-430601) — Reportage de Commercial Times en juin 2026 : les transactions pour de nouveaux projets dans le secteur stratégique de Beishi Ke ont dépassé NT$1,5 million par ping ; « 60 000 personnes se disputent 1 500 logements », les résidents locaux craignent des embouteillages similaires à Neihu et s'interrogent sur la légitimité de cette hausse alors que « l'entreprise n'a pas encore commencé les travaux ».

[^52]: [Registre des prix réels : le prix de vente maximal pour un logement dans le district de Shilin est de NT$1,88 million par ping](https://lvr.land.moi.gov.tw/) — Service de consultation des transactions immobilières du Ministère de l'Intérieur : en 2025, la transaction la plus élevée pour un immeuble résidentiel dans le district de Shilin était de NT$570 400 par mètre carré (environ NT$1,88 million par ping, n° 39 Jihu Road, prix total de NT$447 millions), avec de nombreux cas dépassant NT$1,5 million par ping. Note : il s'agit de résidences de luxe à Tianmu et dans le centre de Shilin, et non du secteur Beishi Ke lui-même.

[^53]: [Opérateurs : les services de proximité sont insuffisants, un tiers des employés démissionnent](https://house.udn.com/house/story/123590/8769929) — United Daily News (Immobilier) cite un opérateur (anonyme) : « En raison du manque de commodités de proximité, de nombreux employés ne veulent pas déménager dans le parc... et même après avoir déménagé, un tiers des employés démissionnent à cause des problèmes de transport » ; le directeur du département des transports, Hsieh Ming-hung, a déclaré que le bureau évalue l'ajout de trois lignes de transport pour Beishi Ke.

[^54]: [Opinion anonyme sur PTT : Changement de sujet vers NVIDIA](https://www.ptt.cc/) — Discussions anonymes sur PTT (non traçables individuellement, servant d'opinion publique anonyme) : « L'effet TSMC était devenu lassant, maintenant on change simplement de sujet pour passer à NVIDIA » ; « Beaucoup d'ingénieurs à Neihu habitent dans d'autres comtés, est-ce que tout le monde emménagera au parc scientifique de Taipei dès que NVIDIA arrivera ? La logique ne tient pas ».

[^55]: [Débat sur le Bouclier de Silicium et le Piège de Silicium](https://www.researchgate.net/) — Recherche ResearchGate 2025 intitulée « Silicon Shield or Silicon Trap? », explorant la dualité de la concentration des puces à Taïwan, qui constitue à la fois une protection dissuasive (Bouclier de Silicium) et une incitation à l'agression ou un point de défaillance unique (Piège de Silicium).

[^56]: [Contre-arguments à la stratégie du « Nid Brisé » / de la « Terre Brûlée »](https://thenewslens.com/) — The News Lens et Parameters de l'U.S. Army War College (McKinney & Harris, 2021) sur le discours et les contre-arguments du « Broken Nest » : « L'auto-sabotage économique, même s'il réussit à dissuader la Chine à court terme, pourrait ne faire que retarder l'agression chinoise jusqu'à ce que la Chine puisse atteindre ses objectifs de production nationale de semi-conducteurs » ; « il est peu probable que le public taïwanais considère un tel sabotage comme étant dans son propre intérêt ».

[^57]: [Expansion de TSMC aux États-Unis pour 165 milliards de dollars US](https://www.foreignaffairs.com/) — TSMC a annoncé un investissement total de 165 milliards de dollars US (65 milliards plus 100 milliards) pour l'expansion de ses usines en Arizona, afin de diversifier les risques géopolitiques.

[^58]: [MIT Technology Review : Le bouclier de silicium de Taïwan pourrait s'affaiblir](https://www.technologyreview.com/) — MIT Technology Review, 15 août 2025, « Taiwan's silicon shield could be weakening » : « Now some Taiwan specialists and some of the island's citizens are worried that this 'silicon shield,' if it ever existed, is cracking. » Inquiétude quant à ce que la délocalisation des capacités de production dilue les atouts locaux de Taïwan.

[^59]: [Bonnie Glaser : L'écosystème de Taïwan est difficile à reproduire](https://www.technologyreview.com/) — MIT Technology Review cite Bonnie Glaser de la Fondation Marshall allemande : « The ecosystem they created is truly unique. It's a function of the talent pipeline, the culture, and laws in Taiwan; you can't easily replicate it anywhere. »

[^60]: [Paul Triolo : L'Arizona n'atteindra jamais ce niveau](https://www.technologyreview.com/) — MIT Technology Review cite l'expert en politique technologique Paul Triolo évaluant l'usine TSMC en Arizona : « Arizona ain't that yet, and never will be. »

[^61]: [Jensen Huang : Taïwan est l'un des pays les plus importants au monde](https://www.cna.com.tw/) — Rapports multiples de la CNA, Jensen Huang a déclaré publiquement à Taïwan le 29 mai 2024 : « Taiwan is one of the most important countries in the world. » (citation originale en anglais).

[^62]: [Discours de Jensen Huang à l'Université Nationale de Taïwan lors du Computex 2024 : Taïwan est un héros anonyme, pilier du monde](https://www.tbotaiwan.com/) — Transcription complète du discours de Jensen Huang à l'Université Nationale de Taïwan lors du Computex 2024 ; la vidéo de fin indique mot pour mot : « Taïwan est un héros anonyme, mais c'est le pilier du monde. », « Merci, Taïwan ! », « Taïwan est le centre de nos partenaires très précieux, tout chez NVIDIA commence ici. »

[^63]: [Le Bureau des Affaires Taïwanaises et Hong Kong du Conseil d'État répond aux propos de Jensen Huang](https://zh.wikinews.org/) — Wiki News, Chen Bin-hua, porte-parole du Bureau des Affaires Taïwanaises et Hong Kong du Conseil d'État chinois (18 jours après les faits) : « Concernant ces propos extrêmement erronés, le peuple et les internautes de Chine continentale ont exprimé leur forte insatisfaction. Taïwan n'a jamais été un pays... nous espérons qu'il se remettra à niveau. »

[^64]: [CNA : Les médias chinois censurent la déclaration de Jensen Huang « Taïwan est un pays important »](https://www.cna.com.tw/) — CNA, le 3 juin 2024 : « Les médias financiers locaux ont publié de nombreux rapports connexes, mais aucun ne mentionne que Jensen Huang a déclaré que « Taïwan est un pays important », semblant omettre ce sujet sensible qui est habituellement considéré comme une « priorité absolue ». »

[^65]: [Experts : La Chine a besoin de NVIDIA, mais NVIDIA n'a pas besoin de la Chine](https://www.voacantonese.com/a/china-s-media-turned-a-blind-eye-to-jensen-huang-s-statement-20240607/7646642.html) — Voice of America (cantonais) cite des commentaires d'experts analysant comment le silence des médias financiers chinois sur les propos de Jensen Huang concernant « Taïwan est un pays important » reflète la relation asymétrique : « La Chine a besoin de NVIDIA, mais NVIDIA n'a pas besoin de la Chine ».

[^66]: [Lai Ching-te : Les cinq principaux centres de calcul mondiaux et l'IA souveraine](https://www.bnext.com.tw/article/79391/sovereign-ai) — Digital Age, Lai Ching-te a proposé en octobre 2025 l'objectif de faire de Taïwan l'un des « cinq principaux centres de calcul mondiaux » et de développer une « IA souveraine ».

[^67]: [Hon Hai construit un supercalculateur national avec 10 000 puces Blackwell](https://blogs.nvidia.com.tw/blog/foxconn-ai-factory-tsmc-taiwan-nvidia/) — Blog NVIDIA Taïwan, Hon Hai (Foxconn) construit à Kaohsiung un supercalculateur national utilisant 10 000 puces Blackwell, dépassant les 90 exaflops, en collaboration avec TSMC et le National Science and Technology Council pour créer la première usine d'IA de Taïwan.

[^68]: [Les dix nouvelles grandes constructions de l'IA du Conseil exécutif](https://iknow.stpi.niar.org.tw/post/Read.aspx?PostID=21832) — STPI iKnow, le projet « Dix nouvelles grandes constructions de l'IA » du Conseil exécutif prévoit d'investir plus de NT$ 100 milliards avant 2040, avec un objectif de valeur de production de 15 billions de NT$.

[^69]: [TAIDE est comme un lycéen, les géants internationaux sont au niveau master](https://www.cw.com.tw/article/5137534) — Magazine CommonWealth : le modèle de langage local taïwanais TAIDE est décrit « comme un lycéen, alors que les géants internationaux ont déjà atteint le niveau master ». Le budget annuel du projet TAIDE est même inférieur au coût d'un seul entraînement des modèles internationaux ; TAIDE débute avec 9 unités (72 puces) H100.

[^70]: [Le gouvernement sud-coréen achète 260 000 GPU](https://www.cw.com.tw/) — CommonWealth Magazine et rapports industriels : le gouvernement sud-coréen a directement acheté 260 000 GPU, contrastant avec l'hésitation relative de Taïwan dans ses prises de décisions politiques.

[^71]: [Jensen Huang Computex 2026 : environ NT$ 150 milliards de dépenses annuelles à Taïwan](https://cryptobriefing.com/nvidia-150b-taiwan-silicon-shield-ai/) — Cryptobriefing et Reuters : lors du Computex 2026, Jensen Huang a révélé que NVIDIA dépense environ NT$ 150 milliards par an à Taïwan (contre seulement 10 à 15 milliards il y a cinq ans). Les partenaires de la chaîne d'approvisionnement Vera Rubin ont doublé, incluant 150 entreprises taïwanaises, et TSMC produit environ 90 % des processus les plus avancés au monde.

[^72]: [CNA — Capitalisation boursière de NVIDIA](https://www.cna.com.tw/news/afe/202612160014.aspx) — En décembre 2026, la capitalisation boursière de NVIDIA se situe entre environ 2,86 et 3,31 billions de dollars US ; elle n'est plus la première mondiale, le franchissement des cinq billions étant un événement historique survenu le 29 octobre 2025.

[^73]: [CNA — Examen de l'aménagement urbain du parc scientifique de Taipei](https://www.cna.com.tw/news/afe/202612030153.aspx) — Le 3 décembre 2026, l'examen de l'aménagement urbain a approuvé les murs de soutènement continus, avec un début des travaux prévu en 2027.

[^74]: [Digitimes — Consommation électrique de TSMC](https://technews.tw/2026/08/24/tsmc-global-power-consumption-climbs-2025-28-8-billion-kwh-10-percent-taiwan-annual-total/) — En 2025, la consommation électrique mondiale est de 28,77 milliards de kWh, dont environ 25,8 milliards de kWh pour les usines taïwanaises, soit environ 9,1 % de la consommation totale de Taïwan.
