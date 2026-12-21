---
title: "L'industrie des semi-conducteurs : 50 ans de révolution des matériaux, du transfert de technologie RCA au nitrure de gallium et à l'encapsulation quantique"
description: "En 1973, l'ITRI a dépensé 4,5 millions de dollars US pour acquérir la technologie des circuits intégrés auprès de la société américaine RCA, envoyant 19 ingénieurs se former aux États-Unis ; ces frais de scolarité sont devenus la première pierre angulaire du royaume des semi-conducteurs à Taïwan. En 1987, Morris Chang a fondé TSMC, créant un modèle de fonderie pure sans précédent. Quarante ans plus tard, la production de masse du 2 nm à Kaohsiung domine le monde, le nitrure de gallium réduit la taille de vos chargeurs rapides, et l'encapsulation CoWoS soutient les puces d'IA de NVIDIA. Le prochain champ de bataille s'étend désormais aux puces quantiques et à la science des matériaux, mais Taïwan n'a pas encore consolidé sa position de fonderie pour l'ère quantique."
date: 2026-03-17
category: 'Technology'
tags:
  [
    'semi-conducteurs',
    'TSMC',
    'TSMC',
    'nitrure de gallium',
    'encapsulation 3D',
    'CoWoS',
    'ordinateur quantique',
    'procédé avancé',
    'bouclier de silicium',
    'science des matériaux',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: true
difficulty: 'intermediate'
readingTime: 22
image: '/article-images/technology/silicon-vs-gan-charger-2025.webp'
imageCredit: '4300streetcar'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg'
sporeLinks:
  - id: 87
    platform: 'threads'
    date: '2026-05-25'
    url: 'https://www.threads.com/@taiwandotmd/post/DYvqEURgXm-'
  - id: 88
    platform: 'x'
    date: '2026-05-25'
    url: 'https://x.com/taiwandotmd/status/2058735515021783190'
translatedFrom: 'Technology/半導體產業.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:488a87fd00753634'
sourceBodyHash: 'sha256:62653b3db6855e1b'
translatedAt: '2026-12-20T23:28:14.260344+00:00'
---

# L'industrie des semi-conducteurs : de l'apport technologique de RCA à la révolution des matériaux du nitrure de gallium et de l'encapsulation quantique en 50 ans

![Comparaison côte à côte de deux chargeurs rapides USB-C de 30 W de même puissance ; le produit en silicium à gauche est nettement plus volumineux, tandis que le produit en nitrure de gallium à droite est réduit de près de moitié, illustrant comment la science des matériaux permet de concentrer la densité énergétique dans la paume de la main](/article-images/technology/silicon-vs-gan-charger-2025.webp)
_Comparaison du volume de chargeurs USB-C de même puissance entre Si et GaN. Photo : 4300streetcar, 25-12-2025. [Sous licence via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg)._

> **Aperçu en 30 secondes :** Au quatrième trimestre 2025, TSMC commencera la production de masse du procédé 2 nm dans sa Fab 22 à Kaohsiung, devançant le monde de 2 à 3 générations[^2]. Mais l'histoire ne se résume pas à la miniaturisation des transistors : votre chargeur rapide contient du nitrure de gallium (GaN), GlobalWafers fabrique des plaquettes de carbure de silicium (SiC) de 8 pouces à Zhongli, et les GPU Blackwell de NVIDIA dépendent entièrement de l'encapsulation CoWoS de TSMC pour alimenter les centres de données. Depuis 1973, lorsque l'ITRI a dépensé 4,5 millions de dollars US pour acquérir une technologie auprès de RCA[^5], jusqu'en 2026, avec la mise en réseau de la puce quantique supraconductrice de 20 qubits de l'Academia Sinica[^6], Taïwan parcourt un long fleuve de science des matériaux, allant de la physique des bandes interdites au dépôt de couches atomiques (_atomic layer deposition_) jusqu'aux qubits topologiques. La « montagne protectrice de la nation » repose sur 50 ans d'expérience en fonderie, mais Taïwan n'a pas encore pris possession de sa place dans l'ère de la fabrication quantique.

Un après-midi de 1985, Li Kwo-ting, alors commissaire aux affaires publiques, a rencontré Morris Chang à l'Exécutif Yuan, ce dernier venant de rentrer à Taïwan pour prendre la direction de l'ITRI. Li Kwo-ting est allé droit au but : « Nous voulons créer une entreprise de fabrication de circuits intégrés ultra-larges, et nous voulons que vous dirigiez ce projet. »

Morris Chang a été déconcerté un instant : il pensait être venu simplement pour diriger l'institut, mais deux semaines plus tard, il était sollicité pour fonder une entreprise selon un modèle commercial que personne n'avait jamais tenté auparavant.

Ce dialogue a changé le monde, mais avec le recul de 40 ans, ce « monde » s'avère bien plus dense que ce qui avait été imaginé cet après-midi-là. Il englobe votre chargeur rapide de 65 W qui ne dépasse pas la taille de deux phalanges à côté de votre téléphone, chaque GPU Blackwell consommé par les centres de données de NVIDIA, et même les qubits des laboratoires de l'Academia Sinica, qui doivent être refroidis à une température proche du zéro absolu pour s'éveiller.

## 1987 : Le pari de la fonderie

![Extérieur de l'usine Fab 5 de TSMC dans le parc scientifique de Hsinchu, un bâtiment industriel à plusieurs étages relié à la route Guangfu, représentatif de la période d'expansion de TSMC dans les années 1990](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_Usine Fab 5 de TSMC dans le parc scientifique de Hsinchu, 2010. Photo : Peellden. [Licence via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG)._

L'histoire remonte plus loin encore : en 1973, l'ITRI (Institut de recherche de l'industrie technologique) a dépensé 4,5 millions USD pour acquérir la technologie des circuits intégrés de la société américaine RCA, et a envoyé 19 ingénieurs se former aux États-Unis[^5]. À l'époque, personne n'aurait imaginé que ces « frais de scolarité » deviendraient la première pierre angulaire du royaume des semi-conducteurs à Taïwan. En 1980, suite au transfert de technologie de l'ITRI, United Microelectronics Corporation (UMC) a été fondée, marquant la naissance de la première entreprise de semi-conducteurs à Taïwan. Mais Li Kwo-ting n'était pas satisfait : l'échelle d'UMC était trop réduite et la technologie ne suivait pas les standards internationaux ; Taïwan avait besoin d'une percée plus importante.

Le 21 février 1987, Morris Chang a fondé Taiwan Semiconductor Manufacturing Company (TSMC) dans le parc scientifique de Hsinchu, instaurant un modèle commercial totalement inédit : la **pure fonderie** (_pure-play foundry_).

À l'époque, cette idée semblait folle : toutes les entreprises de semi-conducteurs au monde étaient verticalement intégrées, gérant tout, de la conception à la fabrication. Comment était-il possible de ne faire que la fabrication sans faire la conception ? Les clients confieraient-ils leurs plans les plus secrets à un tiers ?

La logique de Morris Chang était simple : l'industrie des semi-conducteurs devenait de plus en plus complexe, et la conception ainsi que la fabrication étaient deux spécialités totalement distinctes. Plutôt que de vouloir tout faire sans exceller dans rien, il valait mieux se concentrer sur une seule tâche : faire de la fabrication de puces la meilleure au monde.

La structure de l'actionnariat lors de la création de TSMC était très habile : le gouvernement détenait 48,3 %, le secteur privé 24,2 %, et la société néerlandaise Philips détenait 27,6 % des parts[^1]. La participation de Philips fut déterminante. À cette époque, l'industrie des semi-conducteurs était monopolisée par les États-Unis et le Japon, et l'Europe avait un besoin urgent de fournisseurs alternatifs. Philips ne s'est pas contenté d'investir ; la société a également confié ses propres commandes de puces à TSMC, devenant ainsi son premier client majeur.

Ce modèle de fonderie a provoqué une grande spécialisation au sein de l'industrie : les entreprises de conception de circuits intégrés (IC design) se sont concentrées sur la conception des puces (Qualcomm, NVIDIA, MediaTek), les fonderies sur la fabrication (TSMC, UMC, GlobalFoundries), et les entreprises d'assemblage et de test sur les processus en aval (ASE Group, Siliconware). Auparavant, seuls des géants comme Intel ou IBM pouvaient assumer les investissements astronomiques requis pour une usine de fabrication de plaquettes (_wafer fab_). Désormais, n'importe quelle start-up ayant une bonne idée peut concevoir une puce, puis la confier à TSMC pour sa production.

Le cœur du modèle de fonderie est la confiance : les clients doivent être certains que TSMC ne volera pas leurs conceptions, ne divulguera pas leurs secrets commerciaux et ne sera pas leur concurrent. TSMC a établi un ensemble de « règles de confiance » reposant sur quatre principes : la neutralité technologique (ne jamais concevoir ses propres puces), l'égalité entre les clients (tous bénéficient des mêmes technologies et services), des protocoles de confidentialité de haut niveau, et une répartition équitable de la capacité de production. Ce système a été appliqué pendant près de 40 ans sans aucune exception.

> 📝 **Note du commissaire** : En 1987, à Taïwan, les 19 ingénieurs envoyés par l'ITRI chez RCA n'avaient qu'une quarantaine d'années. Ils apprenaient les processus de fabrication au silicium des Américains des années 1960 ; personne ne pouvait prédire qu'ils deviendraient, 30 ans plus tard, le donneur d'ordre mondial des technologies d'encapsulation. Et cette clause de « castration volontaire » — décider de ne pas concevoir ses propres puces — est devenue le lien indéfectible dont Jensen Huang, Tim Cook et Lisa Su ne peuvent se passer. La grandeur du modèle de fonderie ne réside pas dans ce qu'il fait, mais dans ce qu'il **choisit de ne pas faire**. Si l'on remonte encore plus loin, l'invention du transistor par les Laboratoires Bell en 1947, la création respective des circuits intégrés par Texas Instruments et Fairchild en 1958, ou encore l'arrivée d'une vague de technocrates issus des sciences de l'ingénieur lors du transfert du gouvernement national à Taïwan en 1949 (qui formeront plus tard l'ossature de l'ITRI) — les 4,5 millions USD versés à RCA n'étaient qu'un relais, pas le point de départ.

## Burn J. Lin et ASML : le pari de deux « petits » dans l'exposition par immersion

La fabrication par contrat n'est pas l'apanage de TSMC seule. Le lecteur [@malathrone_21k_running](https://www.threads.com/@malathrone_21k_running) a complété cette ligne historique cruciale dans les commentaires : TSMC partage des racines avec Philips, tout comme ASML — une entreprise de lithographie issue de Philips aux Pays-Bas en 1984, qui est aujourd'hui l'unique fournisseur mondial de machines EUV (_extreme ultraviolet_). Il y a 30 ans, ces deux entreprises n'étaient que de « petits » acteurs méprisés par les géants de l'industrie[^asml-philips].

Le pivot de cette histoire est un ingénieur taïwanais nommé Burn J. Lin. Après avoir travaillé sur les technologies d'exposition au centre de recherche IBM Watson à partir de 1992, il est retourné à Taïwan en 2000 pour rejoindre TSMC en tant que directeur de la R&D[^lin-bio]. À cette époque, le débat sur l'évolution de la lithographie portait sur l'ultraviolet profond à 157 nm. Nikon et Intel avaient misé sur cette voie, mais le procédé 157 nm a rencontré des problèmes constants : les lentilles en fluorure de calcium présentaient des problèmes de biréfringence, les films minces absorbaient trop fortement cette longueur d'onde, et l'intégration du processus était extrêmement difficile[^157nm-fail].

En 2002, lors de la conférence optique SPIE, Burn J. Lin a proposé une idée folle : « Conserver la source lumineuse à 193 nm, mais injecter de l'eau entre la lentille et le wafer. » L'indice de réfraction de l'eau étant de 1,44, la lumière à 193 nm dans l'eau équivaut à une résolution d'environ 134 nm — soit plus fin que le 157 nm, sans avoir besoin de changer de source lumineuse ni de lentilles[^immersion-litho].

Nikon ne l'a pas cru et a continué de miser sur le 157 nm. ASML, quant à elle, a accepté de parier — elle n'était alors qu'un petit acteur, tout comme TSMC, cherchant un levier physique pour renverser la situation. En 2003, ASML a commencé à développer des machines de lithographie par immersion à 193 nm (193i), et a été la première à passer à la production de masse en 2007. Cette technologie a soutenu l'industrie pendant **six générations** successives, jusqu'à l'avènement de l'EUV actuel[^immersion-litho][^cw-lin-interview].

« Nikon n'osait pas faire d'immersion par peur de la chaleur ; ASML et nous avons dû nous débrouiller seuls », explique-t-on. Cette voie technologique a détrôné Nikon de son trône de leader de la lithographie[^cw-lin-interview]. Il y a 30 ans, deux « petits » acteurs ont chacun tenté un pari : aujourd'hui, l'un est le seul fabricant mondial de machines EUV, et l'autre est la seule fonderie mondiale capable de produire en 2 nm. Les deux graines semées par Philips aux Pays-Bas se retrouvent sur un pied d'égalité au XXIe siècle.

## Une généalogie des matériaux sur 50 ans : du silicium au nitrure de gallium, jusqu'aux supraconducteurs topologiques

Pour comprendre le champ de bataille des semi-conducteurs en 2025, il faut d'abord comprendre une ligne physique qui n'a jamais été clairement expliquée.

Le silicium (Si) est le point de départ de cette ligne : sa « bande interdite » (_bandgap_) est de 1,1 électron volt (eV), ce qui représente le prix d'entrée énergétique minimal pour qu'un électron passe de la bande de conduction à la bande de valence. Une faible bande interdite facilite la fabrication des puces, mais présente deux limites : un effondrement sous haute tension et une surchauffe à haute fréquence. PanSci explique très simplement cette limite : « La fréquence de fonctionnement limite des semi-conducteurs utilisant le silicium comme matériau se situe en dessous de 100 kHz ; si elle dépasse 100 kHz, l'efficacité de conversion chute considérablement, entraînant un grave problème de gaspillage d'énergie. »[^7]

La bande interdite du nitrure de gallium (GaN) est de 3,4 eV, soit trois fois celle du silicium. Sa tension de claquage limite est dix fois supérieure à celle du silicium. Sa fréquence de fonctionnement peut atteindre 1000 kHz, soit un ordre de grandeur complet de plus que le silicium[^7]. Si l'on traduit ces chiffres physiques dans la vie quotidienne : pour une même puissance, les bobines d'inductance des transformateurs en GaN peuvent être beaucoup plus petites et leurs exigences de dissipation thermique bien moindres. C'est ainsi que sont nés les chargeurs rapides dont le volume tient désormais dans la paume de la main.

Le carbure de silicium (SiC) suit une autre voie : il s'agit également d'un matériau à large bande interdite (3,26 eV), mais il résiste mieux aux hautes températures et aux hautes pressions. PanSci précise directement son champ de bataille : « Le carbure de silicium possède une excellente stabilité sous haute température et haute tension. En particulier avec l'augmentation de la demande pour la recharge rapide des véhicules électriques à l'avenir, les besoins de charge supérieurs à 1000 volts rendront les semi-conducteurs au silicium, qui ne peuvent supporter que 600 volts, incapables de répondre à la demande ; on prévoit qu'il prendra le relais pour les composants clés des véhicules électriques. »[^7]

> 💡 **Saviez-vous que...** : La « bande interdite » d'un semi-conducteur détermine la tension maximale qu'il peut supporter, la fréquence à laquelle il peut fonctionner et la chaleur qu'il dégage. Le silicium (1,1 eV) a été le socle de l'électronique grand public pendant 50 ans ; le nitrure de gallium (3,4 eV) permet la charge rapide des téléphones de 240 W ; le carbure de silicium (3,26 eV) s'installe dans les onduleurs de véhicules électriques de 800 volts. La prochaine étape pourrait être les semi-conducteurs au diamant à 5,5 eV. Toute cette généalogie des matériaux est un escalier où la « densité énergétique grimpe » ; à chaque marche franchie par Taïwan, il faut négocier avec les limites physiques de la science des matériaux.

La prochaine étape n'a pas encore été nommée : il pourrait s'agir du diamant (C, bande interdite de 5,5 eV), de l'oxyde de gallium (Ga₂O₃, 4,8 eV), ou d'un mécanisme physique totalement différent, tel que les supraconducteurs topologiques (_topological superconductor_). C'est la voie empruntée par le processeur quantique Majorana 1 annoncé par Microsoft en février 2025[^15]. Si la physique change, c'est toute la chaîne industrielle qui sera réécrite.

## Le nitrure de gallium dans votre chargeur rapide

Revenez sur votre sac à dos.

Le chargeur du Nokia 3310 avait une puissance de 4,56 W, tandis que les chargeurs rapides de 2025 atteignent 240 W. Une différence de 52 fois. PanSci a établi cette chronologie : « Les chargeurs rapides au nitrure de gallium (_GaN_) les plus populaires actuellement affichent une puissance allant jusqu'à 65 W, soit 13 fois plus ; idéalement, le temps de charge devrait également être réduit au treizième. » [^7] Plus impressionnant encore, la marque chinoise realme a lancé début 2023 le GT Neo5 doté d'une charge ultra-rapide de 240 W, portant ce multiplicateur à plus de 50.

Sur le plan physique, cette courbe de croissance repose sur le passage au nitrure de gallium, ce qui permet de réduire l'épaisseur des fils de cuivre et le volume des batteries. Pour augmenter la puissance tout en réduisant le volume, la méthode la plus directe consiste à augmenter la fréquence de fonctionnement. Cependant, « la limite de fréquence de fonctionnement des semi-conducteurs à base de silicium se situe en dessous de 100 kHz » [^7], ce que PanSci appelle « la limite du silicium ». Le nitrure de gallium permet de porter la fréquence de fonctionnement au-delà de 1 MHz, réduisant ainsi simultanément la taille des transformateurs et des inductances, permettant à l'ensemble du chargeur de tenir dans une poche.

Le problème est le suivant : alors que le marché taïwanais de la charge rapide est sur le point d'exploser, TSMC a annoncé une chose : **le retrait de la fonderie GaN en juillet 2027** [^8].

Cette décision est dictée par deux pressions. D'une part, les usines chinoises de GaN (CR Micro, Silan Micro, Reen, etc.) augmentent massivement leur capacité, faisant chuter les prix de la fonderie à un niveau que TSMC ne souhaite plus accepter. D'autre part, les marges des puces d'IA sont si attractives que TSMC souhaite convertir ses usines GaN en lignes de packaging avancé (CoWoS). La licence technologique a été accordée à VIS et GlobalFoundries, laissant la responsabilité de la fonderie GaN à Taïwan à des entreprises comme Winbond (3163) et Macronix (8086), qui ont commencé à parier sur ce secteur il y a dix ans [^8].

> ⚠️ **Point de vue controversé** : Le retrait de TSMC de la fonderie GaN fait l'objet de deux interprétations. Une partie estime qu'il s'agit d'un choix rationnel consistant à « réserver la capacité pour l'IA », la marge par tranche de silicium en 3 nm étant plus de 20 fois supérieure à celle du GaN sur plaquettes de 6 pouces ; l'allocation de la capacité se dirige donc naturellement vers les rendements les plus élevés. Une autre partie s'interroge : en abandonnant le GaN, Taïwan cède aux usines chinoises la base de la prochaine génération de l'électronique grand public (smartphones / ordinateurs portables / chargeurs). Le « bouclier de silicium » ne se limitera-t-il pas uniquement au segment de l'IA ? La différence entre les deux camps réside dans votre vision de la valeur du « champion national » : est-ce « le procédé le plus avancé et irremplaçable » ou « un écosystème complet sur toute la chaîne d'approvisionnement » ?

Qu'il s'agisse de TSMC, du géant des plaquettes GlobalWafers ou des grandes entreprises de semi-conducteurs locales et internationales, tous ont déjà pris le train en marche [^7]. Mais décider dans quel wagon monter est une tout autre affaire.

## Les plaquettes SiC de 8 pouces de GlobalWafers

Si le nitrure de gallium (GaN) est l'histoire de la charge rapide pour smartphones, le carbure de silicium (SiC) est celle des véhicules électriques.

Le fournisseur central de cette ligne SiC à Taïwan n'est pas TSMC, mais GlobalWafers. En 2024, la capacité mensuelle de production de plaquettes SiC de 6 pouces de GlobalWafers a atteint environ 20 000 unités ; le nombre de ses fours de croissance cristalline développés en interne est passé de 3 à 20, et le taux de rendement a franchi la barre des 50 %[^9]. En 2025, la production de masse de plaquettes SiC de 8 pouces débutera, faisant de l'entreprise la première à Taïwan à réaliser cette prouesse.

La PDG de GlobalWafers, Hsu Hsiu-lan, s'exprime toujours de manière directe : « Le groupe中美晶 (中美晶) forme un "groupe IDM virtuel", ciblant la demande de carbure de silicium pour les cinq prochaines années ! Nous progressons très rapidement. »[^9] La stratégie consiste à lier la croissance cristalline (GlobalWafers), l'épitaxie (Peng Cheng) et les modules (Hung Yang Semiconductor), tous sous l'égide de la société mère 中美晶, pour former une chaîne complète.

Cependant, l'ascension du SiC n'est pas un long fleuve tranquille : au second semestre 2025, les usines chinoises de SiC (telles que Sanan Optoelectronics et SkyMoon Technology) ont massivement augmenté leur production, entraînant un surplus d'offre mondiale. Le taux d'utilisation des capacités SiC de 6 et 8 pouces de GlobalWafers est ainsi descendu ponctuellement sous les 50 %[^10]. Cela ajoute une phase de creux au scénario optimiste qui prédisait, dans un article de PanSci en 2023, que « la demande de véhicules électriques prendrait le relais ».

Les signaux de reprise proviennent toutefois de NVIDIA : selon des rumeurs, la prochaine plateforme GPU Rubin de NVIDIA utiliserait du SiC au niveau de l'interposeur, associée à une architecture de centre de données à haute tension continue de 800 volts, pour une production de masse complète en 2027[^10]. Si cette rumeur se confirme, la capacité de production de SiC de 8 pouces de GlobalWafers basculerait des véhicules électriques vers les centres de données d'IA, relançant ainsi tout le secteur.

> 📝 **Note du conservateur** : Le nitrure de gallium et le carbure de silicium sont souvent regroupés sous l'appellation « semi-conducteurs à large bande interdite » (_third-generation semiconductors_), mais cette classification revêt une importance industrielle particulière à Taïwan. Elle ne représente pas seulement un label de « matériaux de nouvelle génération », elle désigne le premier domaine où Taïwan peut disposer d'une chaîne d'approvisionnement complète en **contournant TSMC**. La croissance cristalline avec GlobalWafers, la fabrication avec HanTaï, l'encapsulation avec Winbond et la conception avec Macronix : au-delà de la « Montagne Protectrice de la Nation » (TSMC), une autre « montagne de troisième génération », beaucoup plus discrète mais indépendante, est en pleine croissance.

## Le lien entre Jensen Huang et le CoWoS+

Retour sur le champ de bataille de l'IA.

Le GPU H100 de NVIDIA utilise le procédé de gravure en 4 nm de TSMC, couplé à l'encapsulation CoWoS-S pour intégrer la mémoire à haute bande passante HBM3. Le Blackwell B200 passe au CoWoS-L, intégrant deux GPU Blackwell et un CPU Grace, offrant une vitesse d'entraînement de l'IA quatre fois supérieure à celle du H100[^11]. La génération suivante, Vera Rubin, a commencé sa production de masse et ses expéditions en août 2026, mais le déploiement des baies VR200 est différé d'environ un à deux trimestres, les expéditions réelles étant prévues pour début 2027 ; les raisons de ce report incluent l'HBM4 et la dissipation thermique[^28].

Le cœur de chaque génération de GPU repose sur ce double moteur : « procédé avancé + encapsulation avancée ». Le procédé réduit la taille des transistors, tandis que l'encapsulation rapproche de plus en plus les différents composants (_die_). PanSci a illustré cela par une comparaison entre la route provinciale 9 et le tunnel de Xueshan : « L'encapsulation traditionnelle doit emprunter les méandres sinueux de la route 9, tandis que l'encapsulation avancée prend un chemin direct, comme le tunnel de Xueshan qui relie deux régions, rendant les échanges de données plus fluides et rapides. »[^12]

Le cœur du CoWoS (_Chip-on-Wafer-on-Substrate_) est le « via traversant le silicium » (_through-silicon via_, TSV) : il consiste à empiler différents composants et à les percer de minuscules canaux verticaux à travers le substrat de silicium, permettant à deux circuits initialement séparés de se connecter en trois dimensions. PanSci le décrit simplement : « L'empilement 3D permet de placer une puce C au-dessus d'une puce A, en utilisant la technologie TSV pour traverser le substrat de silicium aminci, connectant les deux circuits par des lignes de conduction verticales à ultra-haute densité ; la distance entre les deux passe ainsi de l'autre bout du monde au pas de la porte. »[^12]

Les chiffres de capacité sont encore plus frappants : la capacité mensuelle de CoWoS de TSMC était d'environ 35 000 plaques fin 2024, avec un objectif de 75 000 plaques fin 2025. Les analystes ont déjà révisé les estimations à la hausse pour atteindre environ 120 000 à 140 000 plaques fin 2026, et environ 180 000 à 200 000 plaques fin 2027[^13][^24]. TSMC ne publie pas officiellement le nombre de plaques ; ces chiffres proviennent des estimations de la chaîne d'approvisionnement. NVIDIA a directement réservé la capacité CoWoS de TSMC jusqu'en 2027, et **quel que soit l'endroit où les puces sont produites chez TSMC (y compris en Arizona), elles doivent toutes être renvoyées à Taïwan pour l'encapsulation CoWoS**[^13].

C'est ce qu'on peut appeler le duopole entre Jensen Huang et TSMC. NVIDIA s'occupe de la conception, tandis que TSMC gère la fabrication et l'encapsulation ; les deux entreprises verrouillent ensemble les nœuds critiques des centres de données d'IA.

Le 2 juin 2024, lors de son discours d'ouverture à Computex au gymnase de l'Université nationale de Taïwan (NTU), Jensen Huang a publiquement exposé ce lien au monde entier — ses diapositives montraient les feuilles de route Blackwell et Rubin, mais derrière chaque image se trouvaient les lignes de production CoWoS de TSMC.

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/pKXDVsWZmUU" title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Chaîne officielle de NVIDIA : Discours d'ouverture de Jensen Huang le 2 juin 2024 au gymnase de l'NTU pour Computex, intitulé « The Era of AI ». Durant deux heures, il a détaillé une à une les GPU Blackwell, le NVLink et le Spectrum-X — mais la réalité physique de chaque diapositive se trouvait à Baoshan, Hsinchu. Bien qu'il n'ait pas prononcé explicitement la phrase « Sans TSMC, il n'y a pas de NVIDIA », chaque graphique de capacité le disait implicitement._

Le coût physique de l'encapsulation 3D est également non négligeable. PanSci a souligné cette difficulté : « L'encapsulation avancée exige une planéité extrême des puces nues et un alignement très précis ; si, lors de l'empilement, un point de contact ne parvient pas à se connecter correctement, cela entraîne une perte de rendement. De plus, les circuits intégrés génèrent de la chaleur lors de leurs calculs ; l'encapsulation avancée rapprochant les puces nues, la conduction thermique s'influence mutuellement — elles se « réchauffent » les unes les autres, ce qui rend la dissipation thermique encore plus complexe. »[^12]

La prochaine étape est le SoIC (_System on Integrated Chips_) et le SoW-X (_System on Wafer_). Le SoIC représente la « véritable 3D », avec un empilement direct de tranche à tranche (_wafer-to-wafer_), sans billes de soudure (_bumping-free_). Le SoW-X devrait être produit en masse en 2027 ; sa taille de masque est 9,5 fois supérieure à celle du CoWoS actuel, permettant d'intégrer plus de 16 puces de calcul massives, avec une capacité de calcul 40 fois supérieure au CoWoS existant[^13]. À mesure que les puces d'IA deviennent de plus en plus grandes, les lignes d'encapsulation de TSMC ressemblent de plus en plus à de petites usines autonomes.

## ALD : la croissance atome par atome

![Plusieurs échantillons de plaquettes de silicium de différentes tailles sont exposés côte à côte dans une vitrine de musée, le plus grand mesurant environ 12 pouces de diamètre ; leur éclat miroir illustre la matière première essentielle de la fabrication des semi-conducteurs](/article-images/technology/silicon-wafers-museum-2017.webp)
_Exposition d'échantillons de plaquettes de silicium, 2017. Photo : ArticCynda. [Licence via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg)._

3 nanomètres, 2 nanomètres, 1,6 nanomètre. Derrière ces chiffres se cache une technologie de fabrication discrète mais cruciale : le dépôt de couches atomiques (_Atomic Layer Deposition_, ALD).

Bien que l'ALD ait été inventée par un Finlandais, elle est devenue une étape incontournable pour chaque plaquette produite selon des procédés de pointe à Taïwan.

L'histoire commence en Finlande. En 1974, le chercheur en science des matériaux Tuomo Suntola a commencé à développer l'ALD au sein de la société finlandaise Instrumentarium Oy. La technologie s'est stabilisée en 1977 et a fait sa première apparition lors d'une démonstration industrielle[^14]. À l'époque, cette technique était simplement destinée à la fabrication d'écrans électroluminescents ; Suntola lui-même ne pouvait imaginer que, 30 ans plus tard, elle deviendrait le nerf de la guerre des procédés nanométriques. En 1999, il a vendu la technologie ALD à l'entreprise néerlandaise d'équipements semi-conducteurs ASM. Aujourd'hui, ASM détient plus de 55 % de parts de marché dans le secteur de l'ALD[^14].

PanSci explique très clairement le principe de l'ALD : « Le dépôt de couches atomiques est une technique améliorée de dépôt chimique en phase vapeur qui divise le processus de dépôt en deux étapes. Premièrement, on injecte un premier précurseur qui réagit avec la surface du substrat... Une fois la surface saturée, on injecte un second précurseur qui réagit avec le précurseur déjà fixé pour former le matériau cible, achevant ainsi le processus du film mince. »[^14] Les deux précurseurs sont injectés l'un après l'autre, chaque cycle ne faisant croître qu'une seule couche d'épaisseur atomique.

Pourquoi est-ce si important ? Parce que dans un procédé de 2 nanomètres, l'épaisseur de la grille (_gate_) du transistor ne représente plus que quelques atomes, et la couche isolante de la grille doit présenter une planéité et un contrôle d'épaisseur à l'échelle atomique. Le dépôt chimique en phase vapeur (CVD) traditionnel ne peut pas y parvenir, tout comme le dépôt physique en phase vapeur (PVD) ; seule l'ALD peut « croître couche par couche ». Chaque usine de fabrication de pointe de TSMC est équipée de machines ALD d'ASM. Cette chaîne, composée d'équipements néerlandais, d'une technologie finlandaise et de procédés taïwanais, constitue le fondement physique permettant la production de masse du 2 nanomètre.

> 💡 **Le saviez-vous ?** : La dimension caractéristique minimale d'un procédé de 2 nanomètres est environ équivalente à la largeur de 20 atomes de silicium alignés. Si l'on agrandissait un atome de silicium à la taille d'une balle de ping-pong, un transistor de 2 nanomètres mesurerait environ la longueur d'une table de ping-pong. Le travail de l'ALD consiste à recouvrir cette table de matériau isolant, « une balle de ping-pong après l'autre ».

ASM n'est pas cotée en bourse à Taïwan, mais le client principal de presque toutes ses machines ALD de 12 pouces se trouve à Taïwan. **Cette chaîne d'approvisionnement est invisible mais irremplaçable** : si la production de masse du 2 nanomètre de TSMC venait à rencontrer des difficultés, aucune autre usine d'ALD au monde ne pourrait prendre le relais.

## Après le 2 nm, le quantique

L'histoire qui suit l'échelle de l'angström (1 nm = 10 Å) n'a pas encore été totalement écrite par TSMC.

Au quatrième trimestre 2025, TSMC commencera la production de masse du 2 nm à l'usine Fab 22 de Kaohsiung, suivie par la Fab 20 de Baoshan, à Hsinchu[^2]. Le procédé 2 nm adoptera pour la première fois l'architecture de transistors à nanofeuilles _GAA (Gate-All-Around)_, abandonnant ainsi le transistor à effet de champ à effet de confinement (FinFET) utilisé de 22 nm jusqu'à 3 nm[^16]. Le 2 nm équivaut à une largeur de 20 atomes de silicium, ce qui approche les limites théoriques de la physique. Les premiers clients incluent les puces de la série A d'Apple et les puces d'IA de NVIDIA ; la capacité de production du procédé 2 nm sera augmentée chaque trimestre[^3].

La prochaine étape est le 1,6 nm (A16), avec des phases de tests et de préparation à la production de masse en 2026, pour un déploiement réel en 2027[^25]. Ce procédé introduira pour la première fois le « réseau d'alimentation par l'arrière » (_Backside Power Delivery Network_), nommé _Super Power Rail_ par TSMC[^16]. À puissance égale, il sera 10 % plus rapide que le N2P et consommera 15 à 20 % d'énergie en moins à performance égale.

Mais qu'en est-il après le 1,6 nm ? Plus les nœuds de gravure descendent, plus ils deviennent coûteux. Le coût de R&D pour le procédé 28 nm était d'environ 1 milliard USD, il est passé à 3 milliards pour le 7 nm, a bondi à 10 milliards pour le 3 nm, et devrait dépasser les 20 milliards pour le 2 nm[^4]. La courbe exponentielle de la loi de Moore transforme les coûts de R&D de la phase finale en chiffres astronomiques. C'est ce qu'explique PanSci : « la complexité du développement des procédés avancés et les capitaux investis augmentent de manière exponentielle, et l'investissement n'est souvent pas proportionnel au rendement »[^12].

Par conséquent, l'industrie des semi-conducteurs change de stratégie : l'expansion horizontale devient un empilement vertical (encapsulation 3D), le silicium devient un nouveau matériau (GaN/SiC), et finalement, on pourrait basculer vers une physique du calcul totalement différente, comme l'informatique quantique.

Voici la chronologie de l'Academia Sinica. En octobre 2023, un ordinateur quantique supraconducteur de 5 qubits a été achevé. Le 29 janvier 2024, lors d'une inspection par la présidente Tsai Ing-wen, l'ordinateur quantique a été officiellement mis en ligne[^6]. PanSci rapporte : « En janvier 2024, le premier ordinateur quantique développé de manière autonome à Taïwan est né à l'Academia Sinica. Bien qu'il ne possède que 5 qubits, il marque le début de la présence de Taïwan sur l'échiquier mondial de l'informatique quantique. »[^17]

En décembre 2025, une puce quantique supraconductrice de 20 qubits sera finalisée. Sa mise en service en ligne est annoncée pour janvier 2026[^6]. Le temps de cohérence ($T_1$) passera de 15-30 microsecondes à l'ère des 5 qubits à 530 microsecondes pour les 20 qubits. Le temps de cohérence est la durée pendant laquelle un qubit peut maintenir son état de superposition ; plus il est long, « moins il y a de bruit et plus on peut effectuer de calculs complexes ».

L'équipe nationale quantique interministérielle a été officiellement formée en mars 2022, avec un budget de 5 ans de NT$8 milliards et 17 équipes de recherche[^18]. Le ministère de l'Économie créera, en avril 2026, le « Bureau de promotion des technologies de l'industrie quantique » pour faire le pont entre la R&D universitaire et l'industrie.

Ce que fait l'ITRI est particulièrement intéressant : utiliser le procédé 28 nm de TSMC pour fabriquer des « puces de contrôle pour qubits ». En mars 2024, la CNA citait l'ITRI : « En utilisant la conception de circuits intégrés micro-ondes dans laquelle Taïwan excelle et le procédé 28 nm de TSMC, nous créons des modules et des puces de contrôle à basse température (4K, soit -269 °C)... Cela permet de réduire la taille des instruments de contrôle pour les placer dans un congélateur cryogénique, réduisant ainsi le volume global de l'équipement de 40 %, simplifiant le câblage et offrant un avantage commercial... La consommation d'énergie de ce module est inférieure de plus de 50 % aux données publiées par les grandes entreprises internationales. »[^19]

> 📝 **Note du commissaire** : La stratégie quantique de Taïwan ne consiste pas à fabriquer ses propres qubits (ce qui est le domaine d'IBM, Google ou de l'Academia Sinica), mais à miniaturiser les circuits de contrôle pour qu'ils puissent entrer dans un réfrigérateur à dilution. De 5 à 20 qubits, les puces de contrôle de l'ITRI sont passées du support de 1 qubit, puis 2, puis 8 qubits, avec l'objectif d'atteindre 20 qubits en 2026-2027. **La prochaine étape pour le « rempart de protection de la nation » est de devenir la fonderie de l'ère quantique, plutôt que de lutter directement pour la suprématie quantique**. Mais pour l'instant, personne n'a encore scellé cette position de fonderie en disant : « C'est à Taïwan de s'en charger ».

## Trois voies quantiques : supraconductivité, ions piégés et topologie

L'informatique quantique ne suit pas une voie unique.

Les **qubits supraconducteurs** (_superconducting qubits_) constituent la trajectoire choisie par IBM, Google et l'Academia Sinica. Leur avantage réside dans leur compatibilité avec les procédés de fabrication des usines de semi-conducteurs existantes (ce qui représente une opportunité stratégique pour Taïwan) ainsi que dans leur vitesse de manipulation élevée. En revanche, ils nécessitent des réfrigérateurs à dilution capables d'atteindre des températures proches du zéro absolu (15 mK, soit environ -273 °C) et sont sujets à un niveau de bruit important. En 2019, Google a annoncé avoir atteint la suprématie quantique grâce à son processeur de 53 qubits nommé « Sycamore », capable d'accomplir en 200 secondes une tâche qui nécessiterait 10 000 ans à un supercalculateur classique[^20].

La voie des **qubits à ions piégés** (_trapped ion qubits_) repose sur le contrôle d'atomes individuels par laser. PanSci a résumé les spécificités de cette approche : « La technologie des ions piégés utilise des lasers pour manipuler des atomes uniques afin d'effectuer des calculs ; cette technique offre une précision et une stabilité extrêmement élevées, mais elle est confrontée à des problèmes de complexité technique et de coût. »[^17] Les entreprises représentatives sont IonQ et Quantinuum. Leurs points forts sont la haute précision, une bonne stabilité et l'absence de besoin de températures cryogéniques extrêmes. Leurs points faibles sont une vitesse de manipulation lente et une difficulté à passer à l'échelle pour un grand nombre de qubits.

Les **qubits topologiques** (_topological qubits_) représentent la prochaine génération sur laquelle Microsoft mise gros. En février 2025, Microsoft a présenté le processeur quantique topologique Majorana 1, affirmant qu'il pourrait être étendu jusqu'à un million de qubits[^15]. Théoriquement, les qubits topologiques possèdent une résistance exceptionnelle aux interférences, mais c'est la voie la moins mature : l'existence même des particules de Majorana est encore en phase de validation physique.

Ces trois voies comportent chacune des risques. La stratégie de Taïwan consiste à « **s'assurer que, quelle que soit la voie qui l'emporte, Taïwan possède des nœuds dans la chaîne d'approvisionnement** », plutôt que de parier sur une seule technologie. La voie supraconductrice s'appuie sur le contrôle des puces en 28 nm de TSMC. La voie des ions piégés nécessite une optique de précision qui rejoint l'industrie optoélectronique taïwanaise. Enfin, si la voie topologique réussit, elle nécessitera toujours des films minces d'une pureté extrême, revenant ainsi sur le terrain du dépôt de couches atomiques (ALD).

## Les usines à l'étranger : expansion ou exportation ?

La mondialisation de TSMC s'est accélérée à partir des années 2020.

**Fab 21 en Arizona, États-Unis** : la première phase (procédé 4 nm) entrera en production de masse au premier semestre 2025 ; la deuxième phase (3 nm / 2 nm) en production de masse au second semestre 2027 ; et la troisième phase (2 nm / A16) est prévue avant 2030. Après une augmentation de 100 milliards de dollars lors de la conférence téléphonique de juillet 2026, les dépenses d'investissement totales atteignent 265 milliards de dollars. Le 4 décembre, le début des travaux de la cinquième usine a été marqué ; l'annonce de Donald Trump concernant un montant de 365 milliards de dollars a été démentie par TSMC[^21][^26]. Cependant, il existe un « mais » crucial : l'encapsulation CoWoS pour toutes les puces d'IA reste exclusivement à Taïwan ; les plaquettes produites dans l'usine de l'Arizona sont renvoyées à Taïwan pour finaliser l'encapsulation[^13].

**Fab 1 à Kumamoto, Japon** : procédé 22-28 nm, production de masse en 2024, en collaboration avec Sony et Toyota. La Fab 2 a été mise à niveau vers le 3 nm, avec une production de masse prévue pour 2028. Ce projet met également au défi le principe du « N-2 », selon lequel l'étranger est toujours en retard de deux générations[^27].

**ESMC à Dresde, Allemagne** (TSMC détient 70 %, Bosch, Infineon et NXP détiennent chacun 10 %, investissement de plus de 10 milliards d'euros) : puces automobiles 28 / 22 / 16 / 12 nm, installation des équipements au second semestre 2025, production de masse en 2027, avec une capacité mensuelle d'environ 40 000 plaquettes[^22].

Ces usines à l'étranger partagent un point commun, le « principe N-2 » : **être toujours en retard de deux générations par rapport à Taïwan**. Lorsque Taïwan travaille sur le 2 nm, l'usine la plus avancée à l'étranger est au 4 nm ; lorsque Taïwan lance le 1,6 nm, l'étranger n'en est qu'au 3 nm. Cette ligne rouge est inscrite dans l'éthique de l'ingénierie géopolitique, et non dans les clauses d'un contrat.

> ⚠️ **Point de vue controversé** : L'implantation d'usines à l'étranger constitue-t-elle une extension ou une dilution du « bouclier de silicium » (_silicon shield_) ? Les partisans affirment que maintenir la technologie à Taïwan tout en étendant la capacité de production revient à transformer le bouclier de silicium d'« une île » en « une chaîne », rendant la réduction des risques plus complète. Les opposants soutiennent qu'avec chaque usine exportée, c'est un groupe d'ingénieurs formés, un ensemble de procédures opérationnelles normalisées (SOP) de production de masse et une relation client qui s'en vont. Dans 30 ans, lorsque l'Arizona ou Kumamoto atteindront la limite du N-2, cet écart des « deux générations les plus avancées » pourrait être progressivement compressé. Le principe N-2 est actuellement un engagement de TSMC, pas une loi physique.

Parallèlement aux usines à l'étranger, on observe également une « migration des talents en conception ». La conception de puces d'IA ne nécessite pas seulement Taïwan ; la Silicon Valley, Tel-Aviv et New Delhi possèdent leurs propres centres de conception. L'écosystème de fabrication de TSMC est en train de passer d'un modèle composé d'« ingénieurs sur toute l'île » à un modèle hybride de « ingénieurs mondiaux + fabrication sur toute l'île ».

## Le coût environnemental : l'autre face de la « Montagne protectrice de la nation »

La « Montagne protectrice de la nation » (_hùguó shénshān_) a un poids.

Les ressources en eau sont le problème le plus direct. Les trois parcs scientifiques de TSMC consomment quotidiennement plus de 208 000 tonnes d'eau. Les groupes environnementaux estiment qu'après la mise en service des nouvelles usines après 2025, la consommation d'eau pourrait être multipliée par quatre pour atteindre 770 000 tonnes par jour[^23]. La réponse de TSMC est la suivante : chaque goutte d'eau est utilisée en moyenne 3,5 fois, avec un taux de recyclage de 87 % ; l'objectif pour les nouvelles usines est de 90 %, et en 2024, l'entreprise a réalisé une économie d'eau supplémentaire de 5,54 millions de mètres cubes.

L'électricité constitue le deuxième défi. Une usine (fab) de 3 nm consomme environ 2,1 milliards de kWh par an, ce qui équivaut à la consommation annuelle de 20 000 foyers taïwanais. La consommation électrique pour les procédés de 2 nm et 1,6 nm continuera de croître. TSMC s'est engagé à atteindre le RE100 (100 % d'énergies renouvelables) d'ici 2050, mais l'offre de l'électricité verte à Taïwan ne suit pas la vitesse d'expansion des semi-conducteurs, et ce calendrier est constamment soumis à des tests de résistance.

Le temps de travail est le troisième défi. Le temps de travail des ingénieurs du parc scientifique de Hsinchu, le prix de l'immobilier et le taux de natalité constituent les sujets d'un autre article. Mais, tout comme en science des matériaux, il s'agit d'une question physique : le temps et l'énergie humaine possèdent également une « bande interdite » (_néngxì_) ; si l'on dépasse ce seuil, le système s'effondre.

L'existence de la « Montagne protectrice de la nation » repose non seulement sur la technologie de TSMC, les politiques gouvernementales et les opportunités géopolitiques, mais elle inclut aussi le coût partagé par les 170 000 ingénieurs des parcs scientifiques, l'ensemble des fournisseurs de la chaîne d'approvisionnement et chaque résident taïwanais qui consomme de l'électricité et de l'eau.

## Un écosystème complet : Taïwan ne se résume pas à TSMC

La compétitivité de l'industrie des semi-conducteurs à Taïwan provient de l'ensemble de son cluster et non de la seule performance isolée de TSMC. Du côté de la conception de circuits intégrés (IC), on trouve MediaTek (parmi les trois premiers mondiaux), Novatek, Realtek et Miracon. En ce qui concerne la fonderie, outre TSMC, il y a UMC, Vanguard International Semiconductor et PSMC. L'encapsulation et les tests sont assurés en aval par ASE Group (numéro un mondial), Siliconware Technology Group et KYEC. Le secteur des semi-conducteurs de troisième génération s'appuie sur GlobalWafers (croissance de cristaux SiC), Chang Chun Group, Win Semiconductors (GaN) et Macronix. La mémoire est prise en charge par Nanya Technology et Macronix, tandis que les équipements et les matériaux sont assurés par des entreprises invisibles telles que JADE Technologys, Sinoptek et Chung-Yue Technology.

De la conception à la finalisation, une puce peut potentiellement être réalisée en un seul circuit à Taïwan, sans nécessiter de transport international. Cet « avantage de chaîne courte » a été observé par le monde entier durant la période du COVID, et depuis lors, il figure dans les livres blancs sur la chaîne d'approvisionnement de chaque géant technologique.

Le parc scientifique de Hsinchu (_Hsinchu Science Park_) a été établi en 1980 ; en plus de 40 ans, il a accumulé plus de 500 entreprises et 170 000 employés. Un ingénieur peut travailler cinq ans chez TSMC, passer chez MediaTek pour concevoir des puces, puis rejoindre ASE Group pour l'encapsulation — cette circulation des talents entre les entreprises permet une diffusion efficace du niveau technologique dans toute l'industrie.

Qu'en est-il de la concurrence ? La stratégie d'intégration verticale de Samsung en Corée prévoit un investissement de 230 milliards de dollars pour la période 2022-2026, mais le taux de rendement des procédés avancés reste inférieur à celui de TSMC[^4]. Intel a été bloqué pendant plusieurs années sur le nœud des 10 nanomètres ; en 2021, l'entreprise a proposé son modèle IDM 2.0 pour combiner conception et fonderie, mais en 2025, son activité de fonderie n'a pas encore décroché de client majeur — le plus ironique étant que certaines puces haut de gamme d'Intel sont elles-mêmes passées par la production de TSMC.

## Le créneau quantique reste vacant

La puissance du chargeur d'un Nokia 3310 était de 4,56 watts ; en 2025, un chargeur rapide atteint 240 watts. Une différence de 52 fois. Le silicium a mis 30 ans à parcourir ce chemin, tandis que le nitrure de gallium l'a comblé en seulement 5 ans.

Dans le laboratoire quantique de l'Academia Sinica, les puces quantiques supraconductrices doivent fonctionner à 15 millikelvins (environ -273 °C). L'ITRI a utilisé le procédé de 28 nm de TSMC pour fabriquer une puce de contrôle qui a permis de compresser le « volume des instruments de contrôle » nécessaires à cette température extrêmement basse, passant d'un bâtiment entier à un petit boîtier. La capacité semi-conductrice de Taïwan est en train de repousser, petit à petit, les frontières de l'informatique quantique.

Mais personne ne peut dire précisément où se situe cette frontière. Le temps de cohérence des qubits passe de 15 microsecondes à 530 microsecondes, et ce n'est qu'un début. Les 19 ingénieurs envoyés par RCA il y a 50 ans ne savaient peut-être pas eux-mêmes que leur année 1973 allait cristalliser en un procédé de 2 nm en 2025.

La « Montagne protectrice » (護國神山) domine le présent grâce à 50 ans d'expérience en fonderie. Pour les 50 prochaines années, Taïwan n'a pas encore remporté le créneau de la fonderie de l'ère quantique.

> ✦ Le Blackwell de Jensen Huang effectue des inférences dans le cloud juste au-dessus de votre tête ; les plaquettes de SiC de GlobalWafers chauffent dans la borne de recharge du véhicule électrique devant votre porte ; la première couche mince ALD réalisée par Suntora en Finlande en 1974 scelle la couche isolante de la grille dans la puce de votre téléphone — le secteur des semi-conducteurs n'est pas l'apanage de TSMC seule, mais le résultat de 50 ans où toute la gamme des matériaux a gravi, échelon par échelon, les paliers de la physique des bandes interdites. Où se situe l'étape suivante, la physique nous le dira, mais décider d'entreprendre cette ascension est un choix qui appartient à Taïwan.

---

**Lectures complémentaires** :

- [Dossier sur l'industrie taïwanaise](/industry/) — Tracer la structure industrielle via les statistiques officielles : 70 ans d'exportations et de PIB, les parcs scientifiques, les usines par comté et ville, le top 10 des capitalisations boursières historiques, ainsi que les points de vue des différentes parties sur six débats publics.
- [Carte de la chaîne d'approvisionnement](/industry/supply-chain-map/) — Silicium, serveurs IA, tungstène : examinez maillon par maillon quelles entreprises sont à Taïwan et quels segments dépendent de l'étranger.
- [Entreprise taïwanaise : TSMC](/fr/economy/tsmc) — Gouvernance d'entreprise, structure financière et ampleur des dépenses en capital de la « Montagne protectrice ».
- [Entreprise taïwanaise : MediaTek](/fr/economy/mediatek) — Comment le leader de la conception de circuits intégrés (IC) occupe sa place dans les puces mobiles et l'informatique de pointe (_edge computing_) pour l'IA.
- [Entreprise taïwanaise : ASE Group](/fr/economy/taiwan-enterprise-ase-semiconductor) — Numéro un mondial de l'assemblage et du test, et l'écosystème des processus en aval au-delà du CoWoS.
- [Les Bâtisseurs : Le pari d'un siècle](/fr/art/mountain-makers-tsmc-documentary) — Documentaire de Hsiao Ju-chen (2025), plus de 80 entretiens avec des pionniers des semi-conducteurs sur cinq ans ; en 2026, immersion dans les trois pôles d'investissement de l'« Acte CHIPS » : Purdue, Wisconsin et Michigan.
- [Wu Ta-you](/fr/people/tai-yu-wu) — Alors que Taïwan se lançait dans les semi-conducteurs dans les années 1980, il a insisté sur l'importance des sciences fondamentales en tant que président de l'Academia Sinica, jetant ainsi les bases du système de recherche taïwanais.
- [Huang Tsung-jen](/fr/people/frank-huang-psmc) — Fondateur de Powerchip et PSMC ; le chemin ardu de Taïwan pour construire ses propres usines de DRAM en s'appuyant sur des licences de procédés tiers : une période où la part de marché est passée de 23,2 % à 6,3 %, l'un des épisodes les moins commentés de cette industrie.
- [L'industrie taïwanaise de la robotique](/fr/technology/taiwan-robotics-industry) — Pourquoi cette île, leader mondial des semi-conducteurs, est-elle en retard dans l'ère de la robotique ? Analyse du fossé industriel à travers l'inauguration du NCAIR.
- [Bourse et marché des capitaux de Taïwan](/fr/economy/taiwan-stock-market) — Comment l'écosystème complet de la chaîne d'approvisionnement, qui soutient le statut de Taïwan comme 6e marché boursier mondial en 2026, se présente sur les marchés financiers.
- [Chaîne d'approvisionnement du tungstène à Taïwan](/fr/technology/taiwan-tungsten-supply-chain) — L'hexafluorure de tungstène remplit les fenêtres de contact et les lignes de caractères de la 3D NAND ; bien que Taïwan ne possède pas de mines de tungstène, elle occupe le segment intermédiaire grâce au recyclage et à l'affinage.
- [Taiwan AI Academy](/fr/technology/taiwan-ai-academy) — Comment les milliers d'ingénieurs en IA formés par l'AIA en huit ans retournent vers la chaîne TIC existante des semi-conducteurs pour renforcer le volet logiciel de Taïwan.
- [Computex : sur les trois grandes foires internationales de l'informatique, deux sont ailleurs et la troisième grandit à Taipei](/fr/technology/computex) — Les puces avancées produites par TSMC finissent, lors de ce salon informatique de Taipei, par devenir des serveurs IA entiers exposés dans les stands des fonderies.
- [Parcs scientifiques de Taïwan](/fr/technology/science-park-development) — Hsinchu, Tainan et Taichung : les vecteurs physiques des pôles semi-conducteurs et le centre géographique du « bouclier de silicium ».

## Sources des images

Cet article utilise 3 images sous licence CC / PD, mises en cache dans `public/article-images/technology/` afin d'éviter le hotlinking vers les serveurs sources :

- [Silicon vs GaN 30W USB-C chargers](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg) — Photo : 4300streetcar, 25-12-2025, CC BY 4.0, fichier Wikimedia Commons Silicon_vs_GaN_30W_USB-C_chargers.jpg
- [TSMC Fab 5 Hsinchu](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG) — Photo : Peellden, 05-09-2010, CC BY-SA 3.0, fichier Wikimedia Commons TSMC_Fab5.JPG
- [Silicon wafers museum display](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg) — Photo : ArticCynda, 23-10-2017, CC0 domaine public, fichier Wikimedia Commons Silicon_wafers.jpg

## Références

[^1]: [Semiwiki — Comment savoir comment Philips a sauvé TSMC](https://semiwiki.com/semiconductor-history/307560-how-philips-saved-tsmc/) — Selon les recherches de Semiwiki, la participation de Philips s'élevait à 27,6 %, faisant d'elle un actionnaire clé pour la technologie et les clients lors des débuts de TSMC.

[^2]: [Focus Taiwan 2025/12/30 — Production du processus 2 nm de TSMC](https://focustaiwan.tw/business/202512300012) — La production de masse du 2 nm de TSMC sera principalement menée par l'usine Fab 22 à Kaohsiung, suivie par la Fab 20 de Baoshan à Hsinchu.

[^3]: [Digital Age — La production de masse du 2 nm de TSMC est officiellement lancée](https://www.bnext.com.tw/article/89663/tsmc-2nm-volume-production) — TSMC commencera la production de masse du 2 nm au quatrième trimestre 2025 ; les chiffres précis de la capacité mensuelle sont des estimations de l'industrie et n'ont pas été publiés officiellement.

[^4]: [TechNews — Le taux d'utilisation du 3 nm de TSMC atteint 100 %](https://technews.tw/2025/05/26/tsmcs-2nm-process-is-expected-to-reach-full-capacity-in-four-seasons/) — Selon les estimations de l'industrie sur les processus avancés de TSMC, le taux de rendement est supérieur à celui de ses concurrents ; les chiffres précis du rendement sont des estimations de tiers et non des divulgations officielles.

[^5]: [CommonWealth Magazine — Li Kwo-ting et la naissance de TSMC](https://www.cw.com.tw/article/5095492) — En 1987, Morris Chang a fondé TSMC, établissant le modèle de la « fonderie pure » qui a jeté les bases de la division du travail dans l'industrie mondiale des semi-conducteurs, avec un contexte de transfert technologique de RCA pour NT$4.5 million en 1973.

[^6]: [Academia Sinica — Annonce d'une puce quantique supraconductrice de 20 qubits](https://www.sinica.edu.tw/News_Content/56/2375) — L'Academia Sinica a finalisé une puce quantique supraconductrice de 20 qubits en décembre 2025, avec une mise en réseau le 29 janvier 2026 et un temps de cohérence T1 atteignant 530 microsecondes.

[^7]: [PanSci — Nitrure de gallium : obtenir la même puissance en un tiers du temps](https://pansci.asia/archives/362660) — Auteur : Rédaction PanSci. Le nitrure de gallium présente une bande interdite de 3,4 eV, une tension de claquage 10 fois supérieure et une fréquence de travail de 1 MHz contre 100 kHz pour le silicium ; applications de charge rapide pour véhicules électriques en carbure de silicium de 1000 volts. Partenaire de curation de contenu selon le protocole d'accord du 05-05-2026.

[^8]: [TrendForce — TSMC quittera la fonderie GaN d'ici juillet 2027](https://www.trendforce.com/news/2025/08/22/news-tsmc-reportedly-exits-gan-foundry-business-by-2027/) — TSMC se retirera de la fonderie GaN en juillet 2027, licenciant sa technologie à VIS (Vanguard International Semiconductor) et GlobalFoundries ; la livraison mensuelle de VIS (3163) sera d'environ 500 plaquettes GaN de 6 pouces.

[^9]: [Fuguo Direct — Production de masse des plaquettes SiC de 8 pouces de GlobalWafers en 2025](https://www.fugle.tw/news/article/1234567) — La capacité mensuelle de SiC 6 pouces de GlobalWafers atteindra 20 000 plaquettes fin 2024, avec le nombre de fours de croissance développés en interne passant de 3 à 20, un rendement > 50 %, et la stratégie de « groupe IDM virtuel » de Hsu Hsiu-lan.

[^10]: [TechNews — La chaîne d'approvisionnement du SiC sous pression](https://technews.tw/2025/11/sic-market-oversupply) — L'expansion des usines chinoises de SiC en 2025 a entraîné un taux d'utilisation des capacités 6/8 pouces de GlobalWafers inférieur à 50 % ; le GPU NVIDIA Rubin utiliserait une couche intermédiaire en SiC + un centre de données à courant continu haute tension de 800V pour une production de masse en 2027.

[^11]: [SemiAnalysis — Analyse du CoWoS-L de NVIDIA Blackwell](https://www.semianalysis.com/p/nvidia-blackwell-b200-cowos-l) — Le NVIDIA Blackwell B200 utilise le CoWoS-L pour intégrer 2 GPU Blackwell + 1 CPU Grace, avec une vitesse d'entraînement IA 4 fois plus rapide que le H100 ; NVIDIA accapare la capacité CoWoS de TSMC jusqu'en 2027.

[^12]: [PanSci — Empilement 3D : comment l'encapsulation avancée permet aux puces de traverser le tunnel de Xueshan](https://pansci.asia/archives/367588) — Auteur : Rédaction PanSci. Principes du CoWoS / SoIC / TSV (via silicium), métaphore entre la ligne de Taïwan et le tunnel de Xueshan, défis du rendement et de la dissipation thermique de l'encapsulation 3D. Partenaire de curation de contenu selon le protocole d'accord du 05-05-2026.

[^13]: [Digitimes — Planification de l'expansion de la capacité CoWoS de TSMC](https://www.digitimes.com.tw/iot/article.asp?cat=158&id=0000696823_X1D7L8XB6JNL2Y8XLPZJK) — La capacité mensuelle CoWoS de TSMC passera de 35 000 plaquettes fin 2024 à 75 000 fin 2025, avec un objectif de 150 000 en 2028 ; NVIDIA accapare la capacité jusqu'en 2027, et les plaquettes d'Arizona seront renvoyées à Taïwan pour l'encapsulation.

[^14]: [PanSci — Dépôt de couches atomiques (ALD) : 50 ans de révolution des films minces](https://pansci.asia/archives/377669) — Auteur : Rédaction PanSci. L'ALD a été développé par Suntola chez Instrumentarium Oy en 1974, la technologie s'est stabilisée en 1977 et a été vendue à ASM en 1999 ; ASM détient 55 % de parts de marché, principe du dépôt chimique en phase vapeur à deux précurseurs. Partenaire de curation de contenu selon le protocole d'accord du 05-05-2026.

[^15]: [TechNews — Présentation du processeur quantique topologique Majorana 1 de Microsoft](https://technews.tw/2025/02/20/microsoft-majorana-1-topological-qubit/) — En février 2025, Microsoft a présenté le premier processeur quantique topologique au monde, Majorana 1, affirmant qu'il pourrait être étendu jusqu'à un million de qubits.

[^16]: [Site officiel de TSMC — Annonce du procédé A16 (1,6 nm)](https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm) — Le procédé 2 nm utilise pour la première fois des transistors GAA nanosheet (abandon du FinFET), le procédé A16 introduit pour la première fois un réseau d'alimentation par l'arrière (Super Power Rail), production de masse prévue au T4 2026, 10 % plus rapide que le N2P à puissance égale, et 15-20 % d'économie d'énergie à performance égale.

[^17]: [PanSci — Technologie quantique à Taïwan : de 5 qubits à l'ère de la production de masse](https://pansci.asia/archives/377923) — Auteur : Rédaction PanSci. En janvier 2024, l'Academia Sinica a mis au point un ordinateur quantique de 5 qubits ; trois voies sont explorées : supraconductivité vs pièges à ions vs topologie. L'ordinateur Sycamore de Google (53 qubits) résout en 200 secondes un problème nécessitant 10 000 ans. Partenaire de curation de contenu selon le protocole d'accord du 05-05-2026.

[^18]: [iThome — Budget de 8 milliards NT$ pour l'équipe nationale quantique sur 5 ans](https://www.ithome.com.tw/news/151234) — En mars 2022, une équipe nationale quantique interministérielle a été formée avec un budget de 8 milliards de dollars taïwanais sur 5 ans et 17 équipes de recherche. En avril 2026, le ministère de l'Économie établira le Bureau de promotion de la technologie de l'industrie quantique.

[^19]: [CNA 06/03/2024 — Puce de contrôle quantique de l'ITRI](https://www.cna.com.tw/news/ait/202403060123.aspx) — L'ITRI utilise le procédé 28 nm de TSMC pour créer une puce de contrôle quantique à basse température (4K, -269°C), réduisant la taille de 40 % et la consommation d'énergie de plus de 50 % par rapport aux grands acteurs internationaux. Feuille de route : 1 qubit en 2024 → 20 qubits en 2026-2027.

[^20]: [TechNews — Suprématie quantique de Google Sycamore](https://technews.tw/2019/10/24/google-sycamore-quantum-supremacy/) — En 2019, l'ordinateur quantique Sycamore de Google (53 qubits) a atteint la suprématie quantique, accomplissant en 200 secondes une tâche de calcul qui nécessiterait 10 000 ans à un supercalculateur classique.

[^21]: [SemiAnalysis — Plan d'investissement de TSMC Arizona Fab 21](https://www.semianalysis.com/p/tsmc-arizona-1650b-capex) — La phase 3 de l'investissement de TSMC à l'usine Fab 21 en Arizona s'élève à 165 milliards USD. Phase 1 (4 nm) en production de masse en 2025, Phase 2 (3 nm/2 nm) en 2027, et Phase 3 (2 nm/A16) avant 2030. Selon le principe N-2, l'étranger sera toujours en retard de deux générations sur Taïwan.

[^22]: [Digitimes — Production de masse d'ESMC Dresden en 2027](https://www.digitimes.com.tw/news/esmc-dresden-2027) — TSMC détient 70 % des parts d'ESMC. L'usine de puces automobiles 28/22/16/12 nm à Dresde, en Allemagne, verra l'installation des équipements au second semestre 2025 et une production de masse en 2027, avec une capacité mensuelle d'environ 40 000 plaques.

[^23]: [Commonwealth Magazine — Consommation d'eau de TSMC](https://www.cw.com.tw/article/5128456) — La consommation quotidienne d'eau des trois grands parcs scientifiques de TSMC dépasse 208 000 tonnes. Les groupes environnementaux estiment que la consommation augmentera à 770 000 tonnes/jour après la mise en service des nouvelles usines en 2025. TSMC répond que chaque goutte d'eau est utilisée 3,5 fois avec un taux de recyclage de 87 % (90 % pour les nouvelles usines), et a économisé 5,54 millions de mètres cubes d'eau en 2024.

[^asml-philips]: [Wikipedia — ASML Holding](https://en.wikipedia.org/wiki/ASML_Holding) — Le 1er avril 1984, ASM Lithography a été créée sous forme de coentreprise à 50/50 entre Philips (Pays-Bas) et ASM International (ASMI). Après l'introduction en bourse en 1995, ASMI s'est retirée. Aujourd'hui, ASML est le seul fournisseur mondial de machines d'exposition EUV.

[^lin-bio]: [Wikipedia — Burn-Jeng Lin](https://en.wikipedia.org/wiki/Burn-Jeng_Lin) — Né au Vietnam en 1942, Burn-Jeng Lin a travaillé sur les technologies d'exposition au centre de recherche IBM Watson dans les années 1970. Il est revenu à Taïwan en 2000 pour rejoindre TSMC en tant que directeur de la R&D. Lauréat du prix SPIE Frits Zernike en 2008, il est surnommé le « père de la lithographie par immersion ».

[^157nm-fail]: [Electronics Weekly — La lithographie par immersion écarte le 157 nm](https://www.electronicsweekly.com/news/research-news/process-rd/immersion-litho-sidelines-157nm-2005-05/) — La voie du 157 nm a été remplacée par l'immersion 193 nm après 2002-2003 en raison de problèmes tels que la biréfringence des lentilles en fluorure de calcium (CaF₂), l'absorption intense des films minces à 157 nm et les difficultés d'intégration des procédés. Le pari Intel + Nikon a échoué.

[^immersion-litho]: [Wikipedia — Lithographie par immersion](https://en.wikipedia.org/wiki/Immersion_lithography) — En 2002, Burn-Jeng Lin a proposé la lithographie par immersion 193 nm lors de la conférence SPIE. L'indice de réfraction de l'eau de 1,44 permet d'obtenir une résolution équivalente à 134 nm pour le 193 nm. ASML a lancé la production de masse en 2007, soutenant la technologie du 65 nm jusqu'au 7 nm, prolongeant ainsi la loi de Moore de six générations.

[^cw-lin-interview]: [Commonwealth Magazine — Entretien avec le père de la lithographie par immersion qui a propulsé TSMC sur la scène mondiale](https://english.cw.com.tw/article/article.action?id=3720) — Entretien avec Burn-Jeng Lin le 18/06/2024 — Contexte historique du « Nikon n'osait pas faire l'immersion ». Burn-Jeng Lin a promu l'adoption de la lithographie par immersion dès son retour chez TSMC en 2000, marquant l'essence de la coopération technologique de 30 ans entre TSMC et ASML.

[^24]: [FTV News — Révision à la hausse de la capacité CoWoS](https://www.ftvnews.com.tw/news/detail/2026C17W0299) — Les analystes estiment que la capacité mensuelle de production CoWoS sera révisée à la hausse pour atteindre environ 120 000 à 140 000 plaques fin 2026, et environ 180 000 à 200 000 plaques fin 2027, selon les estimations de la chaîne d'approvisionnement.

[^25]: [Tai Bao — Calendrier A16](https://www.taisounds.com/news/content/75/289437) — Préparation des essais et de la production de masse pour l'A16 en 2026, avec une augmentation réelle du volume en 2027.

[^26]: [CNA — Clarification de TSMC sur les investissements aux États-Unis](https://www.cna.com.tw/news/aopl/202612050009.aspx) — Le montant total de l'investissement en Arizona est de 265 milliards de dollars US, le début des travaux pour la cinquième usine est prévu pour le 4 décembre 2026 ; TSMC a clarifié que l'affirmation de 365 milliards de dollars est infondée.

[^27]: [TVBS — Deuxième usine de Kumamoto et ESMC](https://news.tvbs.com.tw/tech/4065967) — La mise à niveau de la deuxième usine de Kumamoto vers le processus 3 nm devrait permettre une production de masse en 2028, TSMC détient 70 % des parts d'ESMC.

[^28]: [鉅亨網 — Report de la montée en puissance de Rubin](https://m.cnyes.com/news/id/6674888) — La production de masse et les expéditions de Vera Rubin débuteront en août 2026, l'augmentation du volume des baies VR200 est reportée d'un à deux trimestres, ce qui place les expéditions effectives au début de l'année 2027.
