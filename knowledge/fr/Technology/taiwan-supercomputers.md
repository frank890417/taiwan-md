---
title: 'Supercalculateurs de Taïwan : le pays fabrique les puces les plus rapides au monde, mais a failli ne pas disposer de sa propre puissance de calcul'
description: "En mai 2018, Taiwania 1 démarrait dans une salle machine de 10 ping (≈33 m²) avec 1,33 PFLOPS, entrant dans le TOP500 mondial. Sept mois plus tard, Taiwania 2 atteignait 9 PFLOPS et la 20ᵉ place. Sept ans plus tard, le Nano 4 de Jingchuang 26 culmine à 81,5 PFLOPS, offrant enfin à Taïwan la puissance nécessaire pour entraîner de grands modèles, mais l'électricité, les talents et les cas d'usage restent le prochain défi."
date: 2026-12-11
category: 'Technology'
tags:
  [
    'Supercalculateurs de Taïwan',
    'Taiwania',
    'Centre national de calcul haute performance',
    'TOP500',
    'intelligence artificielle',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-11
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 10
curation: 'incubating'
translatedFrom: 'Technology/超級電腦.md'
sourceCommitSha: '0a19bca323'
sourceContentHash: 'sha256:445b1ff61706494e'
sourceBodyHash: 'sha256:41958164070dc6fd'
translatedAt: '2026-12-12T05:00:45+08:00'
---

# Supercalculateurs de Taïwan : le pays fabrique les puces les plus rapides au monde, mais a failli ne pas disposer de sa propre puissance de calcul

> **Aperçu en 30 secondes :** Taïwan fabrique les puces d'IA pour le monde entier — les procédés avancés de TSMC, les serveurs d'IA de Foxconn et Quanta soutiennent la majeure partie du matériel d'IA mondial. Mais avant 2018, le seul supercalculateur national de Taïwan était le « Yufeng » à 177 TFLOPS ; les projets de recherche faisaient la queue, la résolution devait être réduite au minimum. Sept ans plus tard, le Nano 4 de Jingchuang 26 atteint 81,5 PFLOPS et se hisse à la 29ᵉ place mondiale du TOP500 : Taïwan dispose enfin de la puissance de calcul pour entraîner de grands modèles.

![Supercalculateur Taiwania 3](/article-images/technology/taiwania-3-supercomputer.webp)

_Légende : Supercalculateur Taiwania 3. Photographie : Institut national de recherche expérimentale, diffusée par l'agence centrale Focus Taiwan, Wikimedia Commons, licence gouvernementale d'ouverture des données version 1.0 (OGDL-Taiwan-1.0)._

En novembre 2018, le classement mondial des supercalculateurs TOP500 est publié : une machine nommée Taiwania 2 se classe 20ᵉ, et 10ᵉ au Green500 pour l'efficacité énergétique. C'est le meilleur résultat jamais obtenu par un supercalculateur taïwanais ; seuls les États-Unis, la Chine, la Suisse, le Japon, l'Allemagne, la Corée du Sud, l'Italie et la France le devancent.[^1]

Ce classement doit être mis en regard d'un autre fait : les wafers de TSMC, les serveurs de Quanta, les lignes d'assemblage de Foxconn portent la révolution matérielle de l'IA mondiale, mais plus tôt cette même année, les chercheurs taïwanais — simulation climatique, criblage pharmaceutique, entraînement d'IA — devaient encore faire la queue pour une seule machine. Savoir fabriquer des puces ne garantit pas d'avoir de la puissance de calcul : c'est le point de départ de l'histoire des supercalculateurs taïwanais.

## 10 ping, 1,33 pétaflops

Taiwania 1 démarre en mai 2018. Son nom vient de l'espèce endémique _Taiwania cryptomerioides_ (taiwania), d'où l'anglais _Taiwania_. Le directeur du Centre national de calcul haute performance (NCHC), Hsieh Shih-kung, déclare à l'inauguration que cette machine doit devenir, comme le taiwania, le socle stable de la recherche technologique taïwanaise.[^2]

Sa puissance est de 1,33 PFLOPS — 1,33 milliard de milliards d'opérations flottantes par seconde —, ce qui la place 95ᵉ au TOP500 : premier supercalculateur public taïwanais à atteindre l'échelle du petaflop.[^2] La machine comprend 630 nœuds de calcul purement CPU et 64 nœuds CPU+GPU, totalisant 25 200 cœurs Intel CPU, 256 GPU NVIDIA P100 et 3,4 Po de stockage, le tout dans une salle de 10 ping (≈33 m²), soit environ 7 fois la puissance de son prédécesseur, le Yufeng.

Mis en service en 2011, le Yufeng ne délivrait que 177 TFLOPS ; en 2018, il était saturé. Les projets de recherche s'empilaient, les temps d'attente s'allongeaient, la résolution devait être réduite au minimum.[^2] Taiwania 1 a repris le flambeau, ouvert au monde académique et industriel à un tarif équivalent à un dixième du coût d'utilisation ; le NCHC estimait que 70 % de la capacité serait consommée en deux ans, et une saturation totale la troisième année.

Ce chiffre de 10 ping en dit long sur la situation de l'époque. Taiwania 1 n'était ni un bâtiment, ni un parc entier : une machine de la taille d'une pièce, logeant les besoins de calcul scientifique d'une île. La pièce était petite, l'ambition grande.

## Sept mois, 9 PFLOPS, 20ᵉ place mondiale

Taiwania 1 était conçu pour le calcul scientifique généraliste ; Taiwania 2 vise l'IA dès le départ. Fin 2018, le NCHC forme une « équipe nationale » avec Quanta, ASUS et Taiwan Mobile ; en sept mois, Taiwania 2 est opérationnel : 9 PFLOPS, 20ᵉ au TOP500, 10ᵉ au Green500.[^1]

Son architecture est directe : 252 nœuds, chacun doté de 2 CPU Intel Xeon Gold et 8 GPU NVIDIA V100 ; efficacité énergétique de 11,285 GF/W, consommation de 798 kW.[^1] L'estimation initiale était de 7 PFLOPS ; après optimisation, l'équipe atteint 9 PFLOPS.

La répartition des ressources est explicite : la moitié de la capacité de calcul soutient les projets prospectifs pilotés par le gouvernement et la recherche universitaire — robotique intelligente, terrains d'essai pour véhicules autonomes, centres d'innovation en IA — ; l'autre moitié est allouée à l'industrie innovante : fintech, fabrication intelligente, santé intelligente, ville intelligente.[^1] Cette machine devient par la suite l'une des principales sources de puissance de calcul pour l'entraînement de grands modèles de langue en chinois traditionnel (TAIDE, etc.).

Ce délai de sept mois mérite d'être retenu. De la conception à la validation des performances, en passant par la supervision de la construction et l'assemblage, l'équipe nationale a livré une machine mondiale top 20 dans le créneau semestriel du TOP500. La vitesse elle-même est le premier récit de cette machine.

| Supercalculateur     | Mise en service | Puissance   | Architecture                   |
| -------------------- | --------------- | ----------- | ------------------------------ |
| Taiwania 1           | Mai 2018        | 1,33 PFLOPS | CPU principal, GPU additionnel |
| Taiwania 2           | Nov. 2018       | 9 PFLOPS    | GPU principal, calcul IA       |
| Taiwania 3           | Nov. 2020       | 2,7 PFLOPS  | CPU polyvalent                 |
| Taiwania 4           | 2024            | 3,53 PFLOPS | CPU, Intel Xeon                |
| Jingchuang 26 Nano 4 | 2025            | 81,5 PFLOPS | GPU, H200                      |

## CPU pour le climat, GPU pour les modèles

Taiwania 3 sort en novembre 2020 : 900 nœuds de calcul, 50 400 cœurs au total, processeurs Intel Xeon Platinum 8280, puissance globale de 2,7 PFLOPS.[^6] Contrairement à la voie GPU du n°2, le n°3 excelle en physique, chimie, sciences de l'atmosphère, mécanique des fluides — domaines gourmands en calcul scientifique pur. Système d'exploitation CentOS, ordonnanceur Slurm, interconnexion InfiniBand entre nœuds.

Après le n°3, la gamme Taiwania se bifurque : d'un côté, des machines CPU pour la science fondamentale ; de l'autre, des machines GPU pour l'IA. Cette ligne de partage est la plus nette sur le n°4.

Taiwania 4 est construit par ASUS.[^6] En mai 2023, NVIDIA annonce deux supercalculateurs taïwanais et indique que le n°4 adoptera le Grace CPU Superchip.[^3] Dans les présentations du NCHC, il porte le nom de code _Forerunner_ ; c'est _Forerunner 1_ qui figure au TOP500, avec des processeurs Intel Xeon et 62 496 cœurs au total.[^6][^10] Sa puissance est de 3,53 PFLOPS, 222ᵉ au TOP500 (nov. 2023), 92ᵉ au Green500, PUE de 1,275.[^5]

En avril 2023, des médias l'associent au moteur de dialogue taïwanais TAIDE ; le NCHC publie une mise au point : le n°4 est une machine CPU, remplaçant le Taiwania 1 vieillissant, destinée au calcul haute performance — prévision climatique, simulation astrophysique, modélisation moléculaire, simulation d'ingénierie — et non construite spécifiquement pour un moteur de dialogue.[^4] Utiliser une machine CPU pour de l'entraînement IA donnerait des performances bien inférieures à une machine GPU.

> 📝 **Note du curateur**
>
> Le raccourci courant est « la puissance de calcul, c'est la puissance nationale », le classement valant rang de puissance. Cette formule narrative est commode, mais elle inverse à moitié la causalité. Taiwania 4 n'est que 222ᵉ, Nano 4 est 29ᵉ ; aucune des deux n'est une « perdante » : elles calculent simplement des choses différentes. Les machines CPU calculent le climat, les molécules ; les machines GPU entraînent les modèles, font tourner l'IA ; le classement compare avec la même règle, mais les tâches ne sont pas sur la même ligne.

Taiwania 1 est ensuite retiré, remplacé par le n°4.[^4] Au même moment, la puissance de calcul IA nationale passe le relais à la nouvelle génération de machines GPU.

## Après 81,5 PFLOPS, où va la puissance de calcul ?

À partir de 2024, le NCHC déploie sous le programme Jingchuang une nouvelle génération de supercalculateurs.[^6] Le plus remarqué est le Nano 4 du système Jingchuang 26 : GPU NVIDIA H200, 81,5 PFLOPS, 29ᵉ mondial au TOP500 (nov. 2025), 73ᵉ au Green500.[^6]

Le Nano 5 du même système délivre 13 PFLOPS avec des GPU H100 et H200, 118ᵉ au TOP500 (juin 2025).[^6] L'usage de ces deux machines est clair : IA générative, R&D semi-conducteurs, calcul scientifique à grande échelle.

La planification gouvernementale ne s'arrête pas là. Selon le plan d'infrastructure IA de l'Exécutif, la puissance de calcul des supercalculateurs taïwanais devrait atteindre 480 PFLOPS d'ici 2029, avec de nouveaux supercalculateurs et centres de données à Shalun (Tainan) et au parc scientifique de Hsinchu.[^7]

Le secteur privé trace une autre voie. NVIDIA et Foxconn annoncent la construction à Kaohsiung du plus grand supercalculateur IA de Taïwan, basé sur la plateforme Blackwell GB200 NVL72 : 64 baies, 4 608 GPU Tensor Core, performance IA supérieure à 90 exaflops, déploiement complet prévu pour 2026.[^8] En 2025, Foxconn et NVIDIA annoncent à nouveau la co-construction d'une usine IA dotée de 10 000 GPU Blackwell.[^9]

Il faut se méfier d'un piège numérique : 90 exaflops est une performance IA, pas la performance FP64 double précision utilisée par le TOP500 ; les deux ne sont pas directement comparables.[^8] Même en tenant compte de cette différence, il s'agit du supercalculateur IA le plus rapide prévu à Taïwan à ce stade.[^8]

Des 0,177 PFLOPS du Yufeng aux 81,5 PFLOPS du Nano 4, la puissance de calcul nationale a crû de plus de 460 fois en quinze ans. Les chiffres sont impressionnants, mais le vrai goulot n'est pas dans la machine, mais derrière elle. Premier : l'électricité — les supercalculateurs sont des ogres énergétiques ; le PUE du Nano 4 est d'environ 1,18, déjà très efficace, mais les centres de données de niveau « usine IA » exigent encore une électricité stable et un refroidissement massif. Deuxième : les talents — ceux qui savent programmer en HPC, ajuster les modèles, gérer les clusters sont plus rares que les machines. Troisième : les usages — si la puissance ne sert qu'à grimper dans les classements, ce ne sont que des chiffres ; elle ne devient un véritable levier que lorsqu'elle sert au quotidien la prévision climatique, le criblage pharmaceutique, la R&D semi-conducteurs.

L'atout de Taïwan est de posséder non seulement des supercalculateurs, mais aussi la chaîne industrielle qui les fabrique : TSMC pour les puces, Quanta et ASUS pour les serveurs, Foxconn pour l'intégration système. Cet atout place Taïwan simultanément du côté de la fabrication et de l'utilisation à l'ère de l'IA.

La salle de 10 ping de 2018 est aujourd'hui retirée. Elle a cédé la place à une succession de machines plus grandes, et de centres de données plus vastes. La pièce a grandi, les problèmes aussi : Taïwan a mis huit ans pour se doter de sa propre puissance de calcul ; la question suivante est de décider quoi calculer avec, pour dessiner quel avenir.

## Lectures complémentaires

- [TAIDE](/technology/TAIDE) — Modèle de langue en chinois traditionnel du Conseil national des sciences et technologies ; son développement initial a utilisé la puissance de Taiwania 2.
- [NVIDIA à Taïwan](/fr/technology/nvidia-in-taiwan) — Partenaires et chaîne industrielle derrière le supercalculateur IA de Kaohsiung.
- [Industrie des semi-conducteurs](/fr/technology/taiwan-semiconductor-industry) — L'autre moitié de l'histoire : Taïwan qui fabrique les puces pour le monde.
- [Développement de l'IA à Taïwan et stratégie future](/fr/technology/artificial-intelligence-development-strategy) — Au-delà de la puissance de calcul, l'échiquier global de la stratégie IA taïwanaise.

## Références

[^1]: [Conseil national des sciences et technologies : Le supercalculateur IA autodéveloppé Taiwania 2 établit un nouveau record](https://www.nstc.gov.tw/nstc/attachments/9e8aaf91-8fcc-437f-9fad-8f380b15d212) — Communiqué du CNST, annonce les 9 PFLOPS de Taiwania 2, 20ᵉ au TOP500, 10ᵉ au Green500, architecture à 252 nœuds et répartition des ressources.

[^2]: [Conseil national des sciences et technologies : Tout pour l'IA ! Naissance du premier supercalculateur Peta taïwanais, Taiwania](https://digi.nstc.gov.tw/Page/1538F8CF7474AB4E/95d73a16-98eb-46ea-bf70-dbb49e04d41b) — Actualité du CNST, enregistre la mise en service de Taiwania 1 le 9 mai 2018, 1,33 PFLOPS, 95ᵉ au TOP500, 25 200 cœurs CPU et 3,4 Po de stockage.

[^3]: [HPCwire : Nvidia annonce quatre supercalculateurs, dont deux à Taïwan](https://www.hpcwire.com/2023/05/29/nvidia-announces-four-supercomputers-with-two-in-taiwan/) — Article anglais d'HPCwire, précise que Taiwania 4 est construit par ASUS, adopte le Grace CPU Superchip, 44 nœuds, pour la simulation climatique, etc.

[^4]: [NCHC : Le supercalculateur Taiwania 4 n'a pas été mis à niveau pour construire le moteur de dialogue taïwanais](https://www.nchc.org.tw/Message/MessageView/3832?mid=46&page=1) — Mise au point du NCHC : Taiwania 4 est une machine CPU, remplace Taiwania 1, utilisée pour le climat, l'astrophysique et la simulation d'ingénierie.

[^5]: [Yuan législatif : Comptes 2023 (année 112 de la République)](https://ppg.ly.gov.tw/ppg/download/agenda1/02/agendaAnnex/11/01/16/110116371.pdf) — Document des comptes du Yuan législatif, enregistre Taiwania 4 à 3,53 PFLOPS, 222ᵉ au TOP500, 92ᵉ au Green500, PUE 1,275.

[^6]: [NCHC : Présentation des services de recherche NCHC](https://indico4.twgrid.org/event/64/contributions/2929/attachments/1101/1517/20260318_ISGC_NCHC_final.pdf) — Présentation du NCHC, liste Nano 4 à 81,5 PFLOPS (29ᵉ TOP500), Nano 5 à 13 PFLOPS, et l'historique des puissances de la série Taiwania.

[^7]: [Taipei Times : Le Cabinet annoncera un grand plan IA](https://www.taipeitimes.com/News/front/archives/2025/06/08/2003838233) — Article anglais du Taipei Times, expose les dix grands plans d'infrastructure IA du gouvernement et l'objectif de 480 PFLOPS pour 2029.

[^8]: [Data Center Dynamics : Nvidia et Foxconn vont construire le supercalculateur IA le plus rapide de Taïwan](https://www.datacenterdynamics.com/en/news/nvidia-and-foxconn-to-build-taiwans-fastest-ai-supercomputer/) — Article anglais de Data Center Dynamics, relate le projet Blackwell de Foxconn et NVIDIA à Kaohsiung, performance IA > 90 exaflops.

[^9]: [NVIDIA : Foxconn construit une usine IA en partenariat avec Taïwan et NVIDIA](https://nvidianews.nvidia.com/news/foxconn-ai-factory-tsmc-taiwan-nvidia) — Communiqué NVIDIA de mai 2025, Foxconn et NVIDIA co-construisent un supercalculateur d'usine IA avec 10 000 GPU Blackwell.

[^10]: [TOP500 : Classement nov. 2023, places 201–300](https://www.top500.org/lists/top500/list/2023/11/?page=3) — Forerunner 1 est le système du NCHC, construit par ASUS, Intel Xeon Platinum 8480+, 62 496 cœurs, Rmax 3,53 PFLOPS.

## Sources des images

- **Supercalculateur Taiwania 3** : [Taiwania 3 Supercomputer](https://commons.wikimedia.org/wiki/File:Taiwania_3_Supercomputer.jpg) — Photographie de l'Institut national de recherche expérimentale, diffusée par l'agence centrale Focus Taiwan, Wikimedia Commons, licence gouvernementale d'ouverture des données version 1.0 (OGDL-Taiwan-1.0). Cet article utilise la version mise en cache dans `public/article-images/technology/taiwania-3-supercomputer.webp`.
