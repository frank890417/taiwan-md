---
title: 'Catalogue de modules de visualisation : dix-neuf façons de voir les données de Taïwan'
description: "Exemples vivants des modules de visualisation d'articles de Taiwan.md — utilisant des données réelles sur le logement, la population, la santé et le parlement à Taïwan pour rendre chaque module tw-* une fois, en complément de la syntaxe et des principes de design de graph.md."
date: 2026-06-06
category: 'About'
tags:
  [
    'Visualisation de données',
    'justice résidentielle',
    'politique du logement',
    'données ouvertes',
  ]
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-02T20:20:39+08:00'
---

# Catalogue de modules de visualisation : dix-neuf façons de voir les données de Taïwan

> **Aperçu en 30 secondes :** Cette page est un « exemple vivant » du système de visualisation de Taiwan.md — elle rend chaque type de module de visualisation d'article une fois, en utilisant exclusivement des données réelles de Taïwan (ratio prix immobilier/revenu, logements sociaux, vieillissement de la population, référendums, ratio infirmière/patient, sièges parlementaires). Elle est le complément du guide éditorial [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md) : **tandis que graph.md explique « quand utiliser quoi, comment bien faire et comment écrire la syntaxe », cette page vous permet de voir directement « à quoi cela ressemble ».** Chaque module est rendu en pur HTML/SVG, de sorte que les humains, les lecteurs d'écran, Google et les robots d'IA lisent exactement la même donnée — c'est la raison pour laquelle nous avons choisi la visualisation statique plutôt que les graphiques interactifs.

Lorsque l'on écrit un article sur des chiffres, le plus grand risque est de présenter les données sous forme d'une accumulation de paragraphes numériques ; le lecteur décroche dès le troisième pourcentage. Le travail de la visualisation consiste à transformer une « prose numérique dense » en une « structure lisible d'un coup d'œil ».

Cependant, la visualisation de Taiwan.md suit une discipline que les autres n'ont pas : **nous ne faisons que de la visualisation « compréhensible par les LLM (grands modèles de langage) »**. Un graphique interactif dessiné avec D3 ou Canvas est impressionnant, mais les robots d'IA comme GPTBot, PerplexityBot ou ClaudeBot n'exécutent pas le JavaScript ; pour eux, ce graphique est un espace vide. En revanche, nos graphiques utilisant du HTML sémantique et du SVG en ligne intègrent la donnée directement dans le code source. L'IA peut ainsi lire et citer les données de première main de Taïwan dans six langues différentes. **Une visualisation compréhensible par les LLM est une visualisation de la souveraineté.**

Les dix-neuf modules ci-dessous sont présentés par ordre de complexité, du simple « grand chiffre » aux « tuiles de comtés/villes » ou aux « arcs de sièges ». La version complète de la syntaxe et des principes de design se trouve dans graph.md ; ici, nous ne donnons qu'une brève explication : « ce que c'est et quand l'utiliser ».

## Grand chiffre tw-figure

La méthode la plus simple et la plus puissante : afficher un chiffre spectaculaire en grand pour illustrer une transformation par contraste. Idéal comme « statistique choc » pour ouvrir un article.

```tw-figure
67 000 → 870 000 NT$ / ping
Prix de vente des logements sociaux de Success (Cheng-gong) à Taipei en 1985 vs prix moyen immobilier en 2026 — même adresse, environ 13 fois plus cher.
Plateforme d'enregistrement des prix réels (Logements Success)
```

## Groupe de statistiques tw-stat

Lorsqu'un paragraphe contient trois ou quatre chiffres clés parallèles, il est préférable de les disposer sous forme de cartes en ligne plutôt que de rédiger une longue phrase, afin que le lecteur puisse les parcourir d'un coup d'œil.

```tw-stat
174 891 unités | Logements sociaux construits directement par l'État | 1976–1999
Plus de 390 000 unités | Total des logements sociaux au sens large | Jusqu'à l'abrogation en 2015
84,4 % | Taux d'accession à la propriété à Taïwan | 2024
Source : Communiqué du Conseil exécutif sur l'abrogation de la Loi sur les logements nationaux, Plateforme d'information immobilière du Ministère de l'Intérieur
```

Les modules éditoriaux contenant des données (groupes de stats, cartes de comparaison, axes politiques) doivent, tout comme les graphiques, comporter une mention `Source :`. Un audit global en juillet 2026 a révélé que le taux de citation des sources pour les modules surveillés par nos passerelles automatiques était de 100 %. Paradoxalement, ce sont ces trois modules à haute fréquence qui n'étaient pas surveillés, et 40 % d'entre eux manquaient de sources. Ils font désormais partie du filtre viz-health.

## Carte de comparaison tw-versus

Une comparaison point par point entre deux systèmes, deux positions ou deux états successifs. Couleurs chaudes à gauche, couleurs froides à droite, avec un « vs » au centre pour lire les différences ligne par ligne.

```tw-versus
Logements sociaux de Taïwan | Logements HOS de Hong Kong
Subventionnés, vendus à bas prix aux résidents | Subventionnés, vendus à bas prix aux résidents
Revente au prix du marché après un an d'occupation | Revente sur le marché ouvert soumise à une « compensation de la valeur foncière »
La plus-value revient presque entièrement à l'individu | La plus-value est récupérée par les fonds publics selon le taux de remise initial
Perte ponctuelle du stock public | Le profit public est récupérable
Source : Gazette du Yuan législatif, Housing Authority de Hong Kong
```

## Barres de proportion tw-bars

Comparaison de valeurs ou classement pour un petit nombre de catégories. La longueur des barres horizontales s'ajuste automatiquement à la valeur, la valeur maximale occupant toute la largeur. N'oubliez pas d'ajouter une ligne `Source :` à la fin du module de données ; elle deviendra automatiquement une mention de source en dessous.

```tw-bars
Taïwan 2014 | 8,41 fois
Taïwan 2024 | 10,76 fois
Taipei 2024 | 16,60 fois | Pic historique
Source : Plateforme d'information immobilière du Ministère de l'Intérieur, Centre d'études immobilières de l'Université de Chengchi
```

## Waffle tw-waffle

Composition d'une partie par rapport au tout. Cent carrés représentent 100 %, ce qui est plus intuitif qu'un diagramme circulaire — on peut réellement compter les cases. Idéal pour les données dont la somme des catégories est proche de 100 %.

```tw-waffle
Composition du logement à Vienne (2023)
Logements sociaux municipaux | 21,9
Logements sociaux à profit limité | 21,4
Propriété privée | 20,4
Location privée | 36,3
Source : Statistiques du logement de la ville de Vienne (Stadt Wien)
```

## Axe politique tw-timeline

Contexte des points clés d'un système ou d'une politique, reliés par une chronologie. Notez qu'il s'agit d'une « aide visuelle » ; cela ne doit pas être confondu avec les sous-titres du texte principal (ne pas utiliser de format chronologique comme « En 1975... » en titre).

```tw-timeline
1975 | Entrée en vigueur de la Loi sur les logements nationaux | L'État construit et vend, créant un système fermé de « critères d'éligibilité », les subventions sont verrouillées.
2002 | Le mur est abattu | La loi est modifiée pour supprimer les restrictions d'éligibilité ; les logements peuvent être revendus à n'importe qui après un an.
2015 | Abrogation de la Loi sur les logements nationaux | Raison officielle : le taux d'accession étant de 85 %, passage vers des logements sociaux uniquement locatifs.
2026 | Taoyuan rétablit les barrières | Logements abordables : la revente ne peut dépasser le prix d'achat initial.
Source : Gazette du Yuan législatif, Communiqué du Conseil exécutif sur l'abrogation de la Loi sur les logements nationaux
```

## Carte de citation tw-quote

Lorsqu'une phrase résume toute la tension centrale d'un article, amplifiez-la en carte de citation. N'ajoutez pas de guillemets vous-même, le module s'en charge. La citation doit être textuelle et vérifiable.

```tw-quote
« Une maison valant 30 millions sur le marché devient une maison de 60 à 70 millions... Cela appauvrit les pauvres pour enrichir les riches ; l'État utilise l'argent public pour aider les riches à rénover leurs maisons. »
Lin Chih-chun | Avocat, critique en 2025 la proposition « L'État finance la rénovation des logements Success »
```

## Barre de source tw-source

Regroupe les sources d'une analyse dans une puce discrète placée à côté du paragraphe. La crédibilité fait partie intégrante de la curation — les médias numériques taïwanais oublient souvent de citer leurs sources ; c'est là que nous pouvons faire la différence.

```tw-source
Plateforme d'information immobilière du Ministère de l'Intérieur, Enregistrement des prix réels, Centre d'études immobilières de l'Université de Chengchi, Gazette du Yuan législatif, Housing Authority de Hong Kong
```

## Boîte explicative tw-note

La crédibilité d'un article de données repose à moitié sur le « comment vous avez calculé ». Les journalistes utilisent des blocs 【Note】 pour expliquer les méthodes ou des (Notes) pour les corrections ; nous transformons cette convention en module. La première ligne doit être l'une des suivantes : `Note` / `Méthode` / `Remarque` / `Correction` / `Mise à jour`. Chaque ligne suivante constitue un paragraphe distinct.

```tw-note
Note
Sur cette page, l'« indice de vieillissement » = (population de 65 ans et plus ÷ population de 0 à 14 ans) × 100. Un score de 100 signifie autant de personnes âgées que d'enfants ; plus le chiffre est élevé, plus la structure démographique est « déséquilibrée ».
Les taux de vieillissement et l'indice de vieillissement sont tirés des statistiques de la Direction de la population du Ministère de l'Intérieur fin 2025. L'analyse complète des 22 comtés et villes est disponible dans 〈Voir Taïwan par les données : les 22 comtés et villes〉.
```

## Graphique linéaire tw-line

Tendances sur quatre points temporels ou plus, dessinées en SVG en ligne. Les limites de l'axe Y sont indiquées pour montrer l'échelle. Le point crucial est qu'il **génère automatiquement un tableau de données caché**, permettant aux lecteurs d'écran et aux robots d'IA de lire les données brutes. Le graphique est pour l'humain, le tableau est pour la machine ; ils partagent la même source.

```tw-line
Hausse décennale du ratio prix immobilier/revenu à Taïwan (multiplicateur)
Année | National
2014 | 8,41
2016 | 9,32
2018 | 8,57
2020 | 9,20
2022 | 9,61
2024 | 10,76
Référence : Point de départ en 2014 | 8,41
Source : Centre d'études immobilières de l'Université de Chengchi, Plateforme d'information immobilière du Ministère de l'Intérieur
```

Le graphique linéaire supporte également une **ligne de référence** : ajoutez une ligne `Référence : Étiquette | Valeur`, qui sera dessinée en pointillés sans extrémités, permettant de distinguer visuellement le seuil fixe des données mesurées. Le lecteur ne confondra pas un seuil constant avec une donnée évolutive.

## Graphique de pente tw-slope

Lorsque vous n'avez que « deux points temporels », un graphique linéaire gaspillerait l'espace vide central. Le graphique de pente laisse l'inclinaison de la ligne entre les deux points parler d'elle-même : qui a augmenté le plus vite, qui a dépassé qui. Ajouter un `*` au début d'une étiquette permet de mettre en évidence une ligne, les autres devenant grises pour servir de contexte.

```tw-slope
Ratio prix immobilier/revenu : qui a le plus progressé en dix ans (multiplicateur)
2014 | 2024
National | 8,41 | 10,76
*Taipei | 12,0 | 16,60
Source : Plateforme d'information immobilière du Ministère de l'Intérieur, Centre d'études immobilières de l'Université de Chengchi
```

## Carte thermique tw-heatmap

Comparaison matricielle (Région × Indicateur ou Année × Catégorie). Chaque colonne est normalisée selon l'intensité de la couleur : plus le chiffre est grand, plus la couleur est chaude. Comme il s'agit techniquement d'un tableau HTML, il est nativement lisible par l'IA — c'est pourquoi une carte thermique est préférable à une simple « image colorée » dans notre système.

```tw-heatmap
Comté/Ville | Ratio prix immobilier/revenu (multiplicateur) | Taux d'effort hypothécaire (%)
Taipei | 16,60 | 63,9
New Taipei | 13,03 | 56,9
Taichung | 11,11 | 48,0
Taoyuan | 9,0 | 40,0
Source : Plateforme d'information immobilière du Ministère de l'Intérieur
```

## Graphique à points tw-dot

Si les barres comparent des « quantités », les points montrent la « distribution » : tous les points tombent sur une même échelle, permettant de voir qui est regroupé et qui est une valeur aberrante. Une ligne avec une seule valeur est un _dot strip_ ; deux valeurs créent un intervalle ; trois valeurs (`Estimation | Borne inf | Borne sup`) créent un intervalle d'incertitude type sondage. L'erreur d'échantillonnage de ±3 % ne doit pas être ignorée, c'est souvent là que l'honnêteté visuelle fait défaut lors des années électorales. Le `*` permet aussi la mise en évidence.

```tw-dot
Les deux extrêmes du vieillissement : comtés les plus jeunes aux plus âgés (% de 65 ans et plus)
Hsinchu (comté) | 15,08 | Le plus jeune de Taïwan
Taoyuan | 16,72
Taichung | 17,40
New Taipei | 19,95
Tainan | 20,48
Kaohsiung | 20,79
*Chiayi (comté) | 24,11 | Indice de vieillissement le plus élevé
*Taipei | 24,18 | Le plus élevé de Taïwan
Source : Direction de la population du Ministère de l'Intérieur, fin 2025
```

## Barres empilées tw-stack

Le waffle est adapté à la composition d'un « tout » ; les barres empilées sont idéales pour **comparer des compositions sur plusieurs lignes** — chaque ligne est normalisée à 100 %, et si le paragraphe est assez large, les valeurs s'affichent directement dans les blocs de couleur.

```tw-stack
Trois référendums sur le nucléaire : Pour vs Contre (% des votes valides)
Référendum | Pour | Contre
2018 Nucléaire et vert | 59 | 41
2021 Relance de la centrale de fourth | 47 | 53
2025 Prolongation de la centrale de third | 74 | 26
Source : Résultats officiels de la Commission électorale centrale pour les trois référendums
```

## Pyramide tw-pyramid

Des barres dos à dos, un camp à gauche et l'autre à droite, partageant une étiquette centrale ; c'est le graphique classique de la démographie. Ici, nous l'utilisons pour observer le « déséquilibre » dans six comtés : les enfants à gauche, les personnes âgées à droite. En comparant les deux côtés, le vieillissement devient une réalité visuelle plutôt qu'un pourcentage abstrait.

```tw-pyramid
Déséquilibre démographique : ratio population jeune vs âgée dans six comtés (%)
Comté/Ville | 0–14 ans | 65 ans et plus
Hsinchu (comté) | 14,80 | 15,08
Taoyuan | 13,13 | 16,72
Taichung | 12,75 | 17,40
Taipei | 11,97 | 24,18
Keelung | 9,28 | 22,28
Chiayi (comté) | 8,27 | 24,11
Source : Direction de la population du Ministère de l'Intérieur fin 2025 ; ratio jeune calculé par (taux de vieillissement ÷ indice de vieillissement) × 100
```

## Tuiles de comtés tw-tiles

Les cartes choroplèthes de Taïwan souffrent de deux problèmes : la grande superficie de Hualien et Taitung accapare trop de poids visuel, et les formes dessinées par IA ressemblent souvent à un mélange entre une olive et une pomme de terre. Les tuiles organisent les 22 comtés et villes en blocs de taille égale (disposition fixe dans le système selon la position relative réelle), chaque bloc ayant le même poids, avec la donnée écrite directement dessus. La forme est toujours correcte car nous ne dessinons pas de formes.

```tw-tiles
Taux de vieillissement dans les 22 comtés et villes de Taïwan (% de 65 ans et plus)
Taipei | 24,18
New Taipei | 19,95
Taoyuan | 16,72
Taichung | 17,40
Tainan | 20,48
Kaohsiung | 20,79
Keelung | 22,28
Hsinchu (ville) | 16,16
Chiayi (ville) | 19,90
Hsinchu (comté) | 15,08
Miaoli | 20,23
Changhua | 20,37
Nantou | 22,66
Yunlin | 21,76
Chiayi (comté) | 24,11
Pingtung | 21,84
Yilan | 20,77
Hualien | 21,52
Taitung | 20,93
Penghu | 21,03
Kinmen | 19,69
Lienchiang | 17,14
Source : Direction de la population du Ministère de l'Intérieur, fin 2025
```

## Isotype tw-iso

« 174 891 unités » est un chiffre que l'on oublie aussitôt lu ; neuf points que l'on peut compter sur ses doigts non. L'isotype remplace les grands nombres par des unités comptables (« un symbole = tant d'unités »). C'est la méthode utilisée par les journalistes lors de reportages sur la pêche hauturière : transformer une masse numérique abstraite en unités tangibles pour le citoyen. Les symboles n'utilisent que des entiers (pas de demi-symbole), la valeur exacte est écrite à côté.

```tw-iso
Combien de logements sociaux l'État a construit en 24 ans
Unité : ● = 20 000 unités
Construits directement par l'État | 174 891 unités | 1976–1999
Total des logements sociaux (large) | Plus de 390 000 unités | Jusqu'à l'abrogation en 2015
Source : Communiqué du Conseil exécutif sur l'abrogation de la Loi sur les logements nationaux
```

## Arc de sièges tw-arc

Le parlement possède son propre graphique dédié : une matrice de points en demi-cercle, un point par siège, où les partis sont disposés en secteurs continus selon leur ordre de liste. Là où le diagramme circulaire compare des angles (ce que l'œil humain gère mal), l'arc de sièges permet de compter directement les points, la ligne de la majorité absolue étant tracée à sa place exacte. Ici, nous utilisons les résultats des élections législatives de 2024 : 113 sièges, aucun parti n'a la majorité absolue ; cette ligne pointillée est le point de départ des tensions politiques ultérieures. Notez qu'il s'agit d'un graphique parlementaire : pour les élections de maires/préfets (où il y a un gagnant par district), utilisez les tuiles de comtés ci-dessous.

```tw-arc
Sièges du Yuan législatif 2024 : aucun parti n'a la majorité (113 sièges)
Majorité absolue : 57
KMT | 52
DPP | 51
TPP | 8
Indépendants | 2 | Tendance bleu
Source : Commission électorale centrale
```

## Grilles de multiples tw-multiples

Mettre cinq lignes sur un seul graphique crée un plat de spaghettis ; les multiples séparent chaque ligne dans sa propre petite case, mais **toutes les cases partagent la même échelle**, permettant une comparaison directe des formes. Ici, nous utilisons le ratio infirmière/patient pour trois équipes : la carte thermique (ci-dessus) donne une matrice précise, tandis que les multiples montrent la forme — « chaque niveau grimpe vers la nuit profonde, avec la pente la plus raide au niveau de base ». Pour une même donnée, posez des questions différentes et choisissez le graphique approprié.

```tw-multiples
Plus la nuit est profonde et l'hôpital de base, plus le nombre de lits par infirmière augmente (personnes)
Colonne : Équipe | Ratio infirmière/patient
--- Centre médical
Jour | 6
Soir | 9
Nuit | 11
--- Hôpital régional
Jour | 7
Soir | 11
Nuit | 13
--- *Hôpital de district
Jour | 10
Soir | 13
Nuit | 15
Source : Annonce des standards du ratio infirmière/patient pour les trois équipes, Ministère de la Santé et du Bien-être, 2024
```

## Carte interactive externe tw-map

Les dix-neuf types précédents sont des graphiques statiques créés lors de la construction ; celui-ci est délibérément différent : il intègre dans l'article des cartes interactives open-source conçues pour être « intégrées », comme [Mini Taiwan Pulse](/fr/technology/mini-taiwan-pulse-civic-tech). Comment cela coexiste-t-il avec notre principe « lisible par les robots d'IA » ? Grâce à deux couches. La couche textuelle est toujours présente sur la page : titre, nom et lien de chaque vue, source des données ; l'humain, le lecteur d'écran et le robot d'IA peuvent tout lire. La couche cartographique ne se charge pas par défaut ; le lecteur doit cliquer sur « Charger la carte interactive » pour se connecter au site externe. Ainsi, tant qu'il n'a pas cliqué, la page n'envoie aucune requête à un tiers en votre nom.

Quand l'utiliser : quand un texte traite de la « répartition géographique ou des mouvements », et qu'une carte interactive existe déjà pour ces données. Quand ne pas l'utiliser : si vous devez comparer des taux entre comtés, utilisez les tuiles de comtés ci-dessus pour que les chiffres soient directement sur la page.

```tw-map
36 sites potentiels d'éolien offshore s'étendant de New Taipei à Pingtung, dont 21 au large de Changhua
Mer occidentale : Zones éoliennes offshore et éoliennes terrestres | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Zoom sur l'offshore de Changhua | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Source : Couche des sites éoliens offshore de Mini Taiwan Pulse (Migu) (lu le 02-12-2026, total 36 sites) ; positions des éoliennes terrestres © contributeurs OpenStreetMap
```

## Comment utiliser ces modules

Chaque module s'écrit sous la forme d'un bloc ` ```tw-* ` dans le Markdown de l'article, en utilisant `|` pour séparer les colonnes. Lors de la compilation, il est automatiquement transformé comme vu ci-dessus — l'auteur n'a pas besoin d'écrire de HTML ou de JavaScript. La syntaxe complète, le choix du module, comment concevoir les couleurs et les axes pour ne pas induire en erreur, ainsi que la liste de contrôle de visualisation avant publication, se trouvent dans [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

Ce système s'inspire de la philosophie éditoriale de [The Pudding](https://pudding.cool/) — la question précède la donnée, la conclusion doit être claire, l'annotation est centrale — mais il a évolué pour devenir un organe propre à Taiwan.md : statique, multilingue et lisible par l'IA. Le contexte complet du design est détaillé dans le [Rapport de conception du système de visualisation](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

Pour voir comment ces modules s'insèrent dans une narration au sein d'un article de fond réel, lisez [Logements sociaux et justice résidentielle](/fr/society/public-housing-justice) — la plupart des données de cette page proviennent de cette étude.

## Ce système évolue lui-même

La page que vous lisez est le résultat de trois cycles d'évolution. Puisqu'il s'agit d'une page traitant de chronologie, utilisons le module d'axe politique pour raconter notre propre histoire :

```tw-timeline
2026-06-06 | Naissance de dix modules | Après étude des typologies de The Pudding et FT, première génération : Grand chiffre, Carte de comparaison, Barres de proportion, Graphique linéaire.
2026-06-12 | Dix-sept modules une semaine plus tard | Ajout de la pente, du point, de l'empilement, de la pyramide, des tuiles et de l'isotype ; le vérificateur de pixels viz-shot naît le même jour, car « l'existence du markup » et « l'aspect correct » sont deux choses distinctes.
2026-07-16 | Dix-neuf modules, et maîtrise de six langues | Ajout de l'arc de sièges et des multiples ; les chaînes système comme « Source » sont désormais rendues en six langues ; les tuiles de comtés en anglais/japonais ne se dégradent plus en barres.
Source : Rapport de conception et d'évolution du système de visualisation Taiwan.md (juin 2026 à juillet 2026, public sur GitHub)
```

L'enjeu du troisième cycle n'était pas de nouveaux graphiques, mais un auto-examen honnête. L'audit global a révélé : les modules surveillés par nos passerelles avaient 100 % de citations de sources ; les trois modules à haute fréquence non surveillés manquaient de sources dans 40 % des cas. Les règles étaient dans le guide éditorial depuis deux mois, mais le comportement suivait uniquement la forme des instruments ; nous avons donc élargi les instruments pour qu'ils correspondent aux règles. Ce même cycle a permis de détecter que les chaînes système sur les pages anglaises, japonaises et coréennes s'affichaient systématiquement en chinois, incluant des caractères simplifiés dans les étiquettes d'accessibilité sans que personne ne s'en aperçoive. Pour un système qui prétend « rendre les données de Taïwan compréhensibles par les LLM dans six langues », ces détails sont plus cruciaux que de nouvelles fonctionnalités.

Des recherches récentes confirment cette approche : la précision des modèles d'IA multimodaux pour reconstruire des valeurs à partir d'images est peu fiable ; les nœuds textuels sont ce que les machines lisent le plus stablement. C'est pourquoi nous écrivons les chiffres directement sur les tuiles et attachons un tableau de données caché à chaque graphique. Le processus complet de recherche et les décisions de design sont détaés dans le [Rapport de recherche approfondie et d'implémentation du système de visualisation v3.0](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Lectures complémentaires :**

- [Logements sociaux et justice résidentielle](/fr/society/public-housing-justice) — L'histoire complète derrière ces données de logement : comment les logements sociaux sont passés de maisons abordables à des échelons d'actifs ; source de la plupart des modules de cette page.
- [Voir Taïwan par les données : les 22 comtés et villes](/fr/geography/data-taiwan-22-cities) — Les données de vieillissement pour les points, pyramides et tuiles de cette page proviennent de l'analyse complète des 22 zones de cet article.
- [Débats sur Taïwan et le nucléaire](/fr/society/taiwan-nuclear-debate) — L'histoire complète des trois référendums (barres empilées) : victoire du débat, défaite du système.
- [Loi médicale](/fr/society/medical-care-act) — L'histoire derrière les chiffres de ratio infirmière/patient (multiples) : la loi peut stipuler le nombre de lits, mais pas la présence des mains pour les soigner.
- [Grandes destitutions](/fr/history/great-recall-movement-2024) — La suite de la ligne de majorité absolue dans l'arc de sièges : comment le parlement sans majorité est arrivé à 31 demandes de destitution.
- [Crise de la dénatalité à Taïwan](/fr/society/taiwan-low-birth-rate-crisis) — L'incapacité d'acheter un logement et de faire des enfants, l'autre face de la justice générationnelle.

## Sources des images

Cet article utilise 1 image sous licence Creative Commons, mise en cache dans `public/article-images/society/` :

- [Skyline résidentielle de Taipei (vue de Xiangshan)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Photo: Heeheemalu, 2026, CC BY-SA 4.0 (hero)

## Références

[^1]: [Plateforme d'information immobilière du Ministère de l'Intérieur](https://pip.moi.gov.tw/Publicize/Info/E1050) — Statistiques officielles sur le ratio prix/revenu, l'effort hypothécaire, l'accession à la propriété, etc.

[^2]: [Centre d'études immobilières de l'Université de Chengchi](https://rer.nccu.edu.tw/article/detail/2210058908437) — Indicateurs historiques de capacité financière immobilière ; source des séquences du ratio prix/revenu pour les graphiques linéaires et barres de cette page.

[^3]: [Communiqué du Conseil exécutif sur l'abrogation de la Loi sur les logements nationaux](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Données officielles sur le nombre cumulé d'unités de logements sociaux (environ 390 000 unités).

[^4]: [Données démographiques de la Direction de la population du Ministère de l'Intérieur](https://www.ris.gov.tw/app/portal/346) — Taux de population de 65 ans et plus et indice de vieillissement par comté/ville fin 2025 ; source des données pour les points, pyramides, tuiles et notes de cette page. Pour la chaîne complète de vérification, voir 〈[Voir Taïwan par les données : les 22 comtés et villes](/fr/geography/data-taiwan-22-cities)〉.

[^5]: [Résultat du référendum n°16 de 2018 (PDF) de la Commission électorale centrale](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — Les pourcentages de vote « Pour » des trois référendums nucléaires (59 % / 47 % / 74 %) sont les résultats officiels ; voir la chaîne de vérification dans 〈[Débats sur Taïwan et le nucléaire](/fr/society/taiwan-nuclear-debate)〉.

[^6]: [CNA : Aucun parti n'a la majorité lors des élections législatives de 2024](https://www.cna.com.tw/news/aipl/202401130361.aspx) — La répartition des 113 sièges (KMT 52, DPP 51, TPP 8, Indépendants 2) est le résultat certifié ; voir la chaîne de vérification dans 〈[Grandes destitutions](/fr/history/great-recall-movement-2024)〉.

[^7]: [Annonce des standards du ratio infirmière/patient pour les trois équipes (2024) du Ministère de la Santé et du Bien-être](https://www.mohw.gov.tw/) — Valeurs standards pour les trois niveaux d'hôpitaux ; voir la chaîne de vérification dans 〈[Loi médicale](/fr/society/medical-care-act)〉.
