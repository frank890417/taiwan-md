---
title: 'Communauté open source et g0v'
description: "Le 2 février 2020, la carte des masques en supérettes créée par l'ingénieur Wu Zhan-wei a été mise en ligne ; le 6 février, le système d'enregistrement nominatif pour les masques a été lancé, accompagné de la carte des masques en pharmacie, dont les versions ont ensuite dépassé les 140 variantes. Tout commence en octobre 2012, lorsque Kao Chia-liang, exaspéré par une vidéo promotionnelle du gouvernement coûtant plus de NT$40 millions, change le « o » de gov.tw en « 0 ». Sans patron, sans budget et sans bureau, g0v est passé de la visualisation de budgets de plus de 500 pages aux diffusions en direct ininterrompues pendant les 24 jours du mouvement étudiant du 3/18. La conclusion de cette expérience est la suivante : « forker » le gouvernement ne signifie pas le renverser, mais prouver qu'il existe de meilleures possibilités."
date: 2026-03-23
category: 'Technology'
tags: ['Technologie', 'Communauté open source', 'g0v', 'Civic Tech']
subcategory: '開源社群'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/開源社群與g0v.md'
sourceCommitSha: '1b8aee2ab6'
sourceContentHash: 'sha256:f8a81f63a14fbffb'
sourceBodyHash: 'sha256:0247040afa5d5a23'
translatedAt: '2027-01-02T04:59:19.385731+00:00'
patchedBy: 'ollama:gemma4:26b'
---

# La communauté open source et g0v

> **Résumé en 30 secondes :** En 2012, suite à une publicité gouvernementale coûteuse et vide de sens, un groupe d'ingénieurs a décidé de « forker le gouvernement » — transformant gov.tw en g0v.tw pour redéfinir ce que devrait être l'État. Huit ans plus tard, lors de l'épidémie de COVID-19, ces programmeurs « amateurs » ont mis en place une carte des masques en seulement 72 heures, permettant à tous les Taïwanais de consulter en temps réel le stock de masques dans les pharmacies conventionnées par l'assurance maladie. Ce n'est pas un bilan politique gouvernemental, c'est une victoire citoyenne.

Par une nuit d'octobre 2012, Kao Chia-liang était assis devant son ordinateur, regardant la publicité du gouvernement pour le « Plan de stimulation de la dynamique économique ». Plus il regardait, plus il s'énervait. Le gouvernement avait dépensé plus de NT$40 millions pour produire cette vidéo promotionnelle, mais le contenu était si creux qu'il en venait à se demander : n'aurait-il pas été plus utile de jeter cet argent directement dans un égout ?

Cette nuit-là, il prit une décision qui allait changer Taïwan : **si le gouvernement ne fait pas bien son travail, nous le ferons nous-mêmes.**

Il remplaça le « o » du domaine gouvernemental gov.tw par un « 0 », créant ainsi g0v.tw[^1]. Ce simple jeu de mots symbolisait un concept totalement nouveau : **fork the government** (forker le gouvernement). À l'instar des logiciels open source, si la version originale présente des problèmes, on crée une branche dérivée (_fork_) pour réécrire soi-même une meilleure version.

## Forker le gouvernement : une expérience citoyenne à l'ère numérique

g0v ne vise pas à renverser le gouvernement, mais à le « paralléliser » — utiliser la collaboration open source pour réimaginer à quoi devraient ressembler les services publics.

**Décembre 2012**, le tout premier hackathon g0v (le « zéroième ») se tient à l'Academia Sinica (中研院), avec une quarantaine de participants. Le premier projet : sortir le « Budget général du gouvernement central » de l'enfer des PDF, pour en faire un site de visualisation interactive.

À l'origine, le budget gouvernemental est un PDF de plus de 500 pages, bourré de chiffres et de tableaux incompréhensibles pour le commun des mortels. Les bénévoles de g0v restructurent ces données et créent des graphiques interactifs — **un clic suffit pour voir où partent vos impôts.**

> **📝 Note du curateur**
> Le choix de la visualisation budgétaire comme premier projet de g0v n'est pas un hasard. Le budget est le cœur de la politique démocratique — le gouvernement dépense l'argent du peuple, le peuple a le droit de savoir comment. Mais les documents budgétaires traditionnels sont conçus pour être illisibles. g0v a utilisé la technologie pour percer cette « opacité volontaire ».

Cette petite expérience prouve une chose : **le fait que le gouvernement ne le fasse pas ne signifie pas que c'est impossible. Simplement, personne ne s'en était chargé.**

## Le mouvement du 18 mars : démonstration de force du civic tech

Le 18 mars 2014 au soir, des étudiants occupent le Yuan législatif. Le lendemain matin, des bénévoles de g0v apparaissent sur place, non pour manifester, mais pour « installer l'infrastructure ».

**Personne ne les a organisés, personne ne les a dirigés.** Les participants de la communauté g0v ont spontanément accompli ceci :

- **Diffusion en direct** : mise en place d'un système multi-caméras, permettant au monde entier de voir la situation dans l'hémicycle
- **Centralisation de l'information** : création de dossiers hackfoldr[^2], collecte, tri et vérification en temps réel des informations circulant sur le net
- **Collaboration de masse** : mise en place d'un système d'écriture collaborative, permettant aux citoyens absents de participer à la collecte de données et au fact-checking
- **Liaison internationale** : traduction instantanée multilingue, pour que les médias internationaux comprennent immédiatement les revendications

**24 jours d'occupation, diffusion continue en haute qualité, sans coupure.** En 2014, c'était une prouesse technique inimaginable. Facebook Live n'existait pas encore, YouTube Live n'était pas répandu, mais les bénévoles de g0v ont construit avec des outils open source un système de streaming plus stable que ceux des médias professionnels.

Plus important encore, ils ont prouvé la puissance de la « transparence ». Grâce au direct, tout le monde voyait ce qui se passait dans l'hémicycle, rendant impossible toute manipulation des faits par le gouvernement. Ce modèle de « surveillance du gouvernement par la technologie » a ensuite été considéré à l'étranger comme un modèle possible ; la Corée du Sud, la Thaïlande, le Japon, l'Allemagne ont vu naître des communautés de civic tech similaires[^3].

## La carte des masques : un miracle en 72 heures

Début février 2020, la pandémie de COVID-19 éclate à Taïwan. Le gouvernement annonce une politique d'achat nominatif pour les masques, limitant chaque personne à deux masques par semaine. Le problème est le suivant : où peut-on en acheter ? Quelle pharmacie a encore du stock ?

**Le 2 février**, la carte des masques dans les supérettes (convenience stores), créée par l'ingénieur Wu Chan-wei, est mise en ligne[^9], s'appuyant sur les signalements manuels des internautes concernant les stocks disponibles[^10].

**Le 3 février**, Tang Feng, membre du Cabinet, contacte Wu Chan-wei et déclare sur la plateforme de g0v que le gouvernement rendrait publiques des données telles que la carte des pharmacies conventionnées par l'assurance maladie, la distribution des masques et les quantités en stock, espérant ainsi que la société civile aide à développer une nouvelle version de la carte des masques[^4].

**Le 6 février** à 10 heures du matin, la carte des masques en pharmacie est mise en ligne ; par la suite, plus de 140 versions différentes ont vu le jour[^4].

Il ne s'agit pas d'un projet commandé par le gouvernement à une société informatique, mais du résultat du « travail supplémentaire volontaire » des programmeurs de tout Taïwan. **Chacun souhaitait apporter sa pierre à l'édifice de la lutte contre l'épidémie, et la contribution des programmeurs consistait à écrire du code.**

Les versions les plus populaires incluent :

- **Taiwan Mask Map** par Howard Wu : une interface cartographique simple et claire.
- **Yǒu hái yǒu kǒuzhào ma** (Reste-t-il des masques ?) par l'internaute kiang : intégrant les avis sur les pharmacies et leurs informations d'ouverture.
- **Kǒuzhào nǎlǐ mǎi** (Où acheter des masques ?) par Finjon Kiang : prenant en charge la fonction de recherche vocale.

En l'espace de 72 heures, Taïwan s'est dotée du système de consultation des stocks de masques le plus complet au monde[^5]. **Alors que les citoyens d'autres pays faisaient encore la queue pour s'en procurer, les Taïwanais pouvaient déjà vérifier sur leur téléphone combien de masques il restait dans la pharmacie la plus proche.**

> **⚠️ Point de vue controversé**
> Certains ont critiqué le gouvernement pour avoir « externalisé ses responsabilités à des bénévoles », laissant la société civile créer gratuitement des systèmes pour l'État. La réponse de la communauté g0v a été très directe : nous ne sommes pas utilisés par le gouvernement, nous choisissons activement d'utiliser notre expertise pour contribuer à la société. De plus, les cartes des masques en open source se sont révélées plus ergonomiques, plus innovantes et mieux adaptées aux besoins des utilisateurs que les systèmes développés par le gouvernement lui-même.

## La magie de la collaboration open source

Le mode de fonctionnement de g0v est très simple : **pas de patron, pas d'employés, pas de budget, pas de bureaux.** Il n'y a qu'un groupe de personnes désireuses de résoudre des problèmes sociétaux par la technologie, et une culture de collaboration en open source.

### La culture des hackathons

Tous les deux mois est organisé un « dàsōng » (grand hackathon), où les participants proposent des idées, forment des équipes et passent à l'action sur place[^11]. Le processus est le suivant :

1. **Pitch de trois minutes** : n'importe qui peut monter sur scène pour présenter une idée.
2. **Formation libre d'équipes** : les personnes intéressées peuvent rejoindre un projet.
3. **Réalisation immédiate** : on commence à travailler concrètement dès le jour même.
4. **Présentation des résultats** : partage de l'avancement réalisé durant la journée l'après-midi.

**Personne n'est rejeté, aucune idée n'est niée.** La seule exigence est la suivante : le projet doit être en open source, afin que d'autres puissent poursuivre son amélioration.

### Outils de collaboration

- **Canaux Slack** : discussions quotidiennes et partage d'informations.
- **GitHub** : gestion du code et contrôle de version[^6].
- **HackMD** : prise de notes collaborative et comptes rendus de réunion.
- **Trello** : gestion de projet et suivi de l'avancement.

### Trois piliers fondamentaux

1. **Open source** : le code, les données et la documentation de tous les projets sont publics.
2. **Décentralisation** : il n'y a pas de hiérarchie ; n'importe qui peut lancer un projet.
3. **La primauté de l'action** : « Talk is cheap, show me the code » (les paroles ne coûtent rien, montre-moi le code).

> **💡 Le saviez-vous ?**
> Dans le milieu de g0v, le terme « sōng » est l'abréviation de hackathon. Un grand hackathon d'une journée organisé par les groupes de coordination (_jiūsōng_) tous les deux mois est appelé « dàsōng » ; une fois l'événement terminé, les participants organisent eux-mêmes des « xiǎosōng » (petits hackathons) de moindre envergure pour poursuivre le développement des projets[^11]. Pour ceux qui souhaitent participer pour la première fois mais ne savent pas par où commencer, un guide pour débutants est disponible sur le site officiel[^1].

## Projets majeurs et impact social

En huit ans, la communauté g0v a produit des centaines de projets, dont beaucoup ont directement influencé les politiques gouvernementales et le fonctionnement de la société.

### Transparence des travaux du Yuan législatif

Autrefois, les **procès-verbaux du Yuan législatif** n'existaient qu'en version texte, rendant quasi impossible pour le citoyen moyen de savoir ce que font réellement les députés. Les bénévoles de g0v ont créé la plateforme « Transparence des travaux du Yuan législatif », offrant :

- **Direct en temps réel** : streaming des séances
- **Archives des interventions** : statistiques et recherche dans les interventions de chaque député
- **Registres de vote** : résultats des votes sur les textes importants
- **Suivi des propositions** : parcours complet d'un texte, de sa dépôt à sa troisième lecture

Résultat : **les députés ont commencé à se soucier de leurs « données ».** Taux de présence, nombre d'interpellations, nombre de propositions — ces chiffres que personne ne suivait auparavant sont maintenant automatiquement compilés sur des sites web. Les élus découvrent que leurs moindres faits et gestes sont surveillés, et leur comportement commence à changer.

### vTaiwan : l'expérimentation de la démocratie numérique

En 2014, g0v et le gouvernement lancent conjointement la plateforme vTaiwan[^7], permettant aux citoyens de participer au processus d'élaboration des politiques. Le cas le plus célèbre est la controverse Uber :

**En 2015**, l'exploitation d'Uber à Taïwan provoque la colère des taxis. La méthode traditionnelle aurait été une décision unilatérale du gouvernement, mais vTaiwan ouvre une troisième voie : faire dialoguer toutes les parties prenantes sur une plateforme en ligne, pour trouver une solution gagnant-gagnant.

Après des mois de discussions en ligne et d'ateliers physiques, naît la politique des « taxis diversifiés », protégeant les droits des chauffeurs de taxi traditionnels tout en autorisant l'existence de modèles de service innovants.

**C'est la première fois que Taïwan utilise la « démocratie numérique » pour résoudre un conflit de politique publique.**

### Le moteur de l'open government

Les initiatives de g0v ont directement influencé les politiques gouvernementales :

- **2012** : le projet de visualisation budgétaire pousse le gouvernement à ouvrir les données budgétaires
- **2013** : le projet de transparence du Yuan législatif entraîne la diffusion en direct des séances
- **2014** : après le mouvement du Tournesol, le gouvernement s'engage à réviser la « Loi sur la publicité des informations gouvernementales »
- **2015** : la plateforme vTaiwan devient un canal officiel de participation aux politiques
- **2016** : Audrey Tang devient ministre sans portefeuille chargée du numérique, apportant l'expérience g0v au sein du gouvernement

## Influence et connexions internationales

L'expérience de g0v ne rayonne pas seulement sur Taïwan, elle inspire le mouvement civic tech mondial.

### Le réseau Code for All

g0v est membre fondateur du réseau international **Code for All**[^8], collaborant étroitement avec Code for Japan (Japon), Code for Korea (Corée du Sud), Code for America (États-Unis) et d'autres organisations.

**En 2019**, le g0v summit se tient à Taipei, rassemblant des communautés civic tech de plus de 30 pays pour partager expériences et technologies.

### Coopération internationale pendant la pandémie

En 2020, l'expérience de la carte des masques de g0v est reprise par d'autres pays :

- **Italie** : version Roma de la carte des masques
- **Allemagne** : version Berlin de la carte des masques
- **États-Unis** : carte PPE (équipements de protection individuelle)
- **Corée du Sud** : 마스크맵 (mask map)

Des bénévoles de g0v ont également activement aidé d'autres pays à mettre en place des systèmes similaires, partageant l'expérience taïwanaise de technologie anti-épidémique avec le monde entier.

## Défis et avenir

En tant qu'« organisation sans patron », g0v fait face aux défis communs à toutes les communautés open source.

### Pérennité des projets

Beaucoup de projets g0v naissent d'une « impulsion du moment », et manquent de maintenance à long terme. La carte des masques a été très active pendant la pandémie, mais s'est peu à peu abandonnée une fois la crise passée. **Comment faire durer les bons projets est le plus grand défi de g0v.**

### Épuisement des participants

Huit ans d'engagement bénévole intense ont fatigué certains contributeurs de la première heure. Comment attirer de nouveaux visages, comment rendre la participation plus durable, sont des questions que la communauté doit affronter.

### Relations avec le gouvernement

La relation entre g0v et le gouvernement est délicate : à la fois collaboration et surveillance. Lorsque le gouvernement adopte activement l'open source et la démocratie numérique, le rôle « d'opposition » de g0v devient flou. Comment préserver son indépendance et son esprit critique tout en collaborant est un défi permanent.

### Désinformation et guerre de l'information

À l'ère de la guerre informationnelle, le principe d'ouverture et de transparence peut être détourné. Comment rester ouvert tout en évitant de devenir un vecteur de fake news est un nouveau défi.

## Une expérience qui se poursuit

En 2012, quand Kao Chia-liang a transformé gov.tw en g0v.tw, il voulait juste exprimer son mécontentement envers le gouvernement. Douze ans plus tard, g0v est devenu une composante de la démocratie taïwanaise, et une force majeure du mouvement civic tech mondial.

Cette expérience a prouvé plusieurs choses :

1. **La technologie peut être un outil de participation citoyenne**, pas seulement un moyen de profit commercial
2. **L'ouverture et la transparence priment sur l'efficacité gouvernementale**, car la transparence engendre l'efficacité
3. **Une petite colère peut changer le monde**, pourvu qu'on accepte de retrousser ses manches
4. **Forker le gouvernement n'est pas le renverser**, mais prouver qu'une meilleure façon est possible

À une époque de recul démocratique, g0v nous rappelle : **les citoyens ne sont pas les utilisateurs du gouvernement, mais ses co-créateurs.** Ce que le gouvernement fait mal, nous pouvons le faire nous-mêmes. Ce qu'il fait bien, nous pouvons l'aider à le faire encore mieux.

Ce n'est pas une révolution achevée, mais une expérience continue. Chaque hackathon, chaque nouveau projet, chaque ligne de code répond à la même question : à l'ère numérique, à quoi peut ressembler la démocratie ?

La réponse s'écrit encore, et chaque personne prête à contribuer en est un auteur.

## Références

[^1]: [Site officiel de g0v (Zero Moment Government)](https://g0v.tw/) — Portail communautaire de g0v, présentant les hackathons et les modes de fonctionnement des différents projets.

[^2]: [Dossier collaboratif g0v hackfoldr](https://beta.hackfoldr.org/) — Plateforme de collaboration et de documents partagés utilisée à long terme par la communauté g0v.

[^3]: [A Guide to Win Democracy Back: Civic Tech Project and Community Handbook (Friedrich Naumann Foundation, 2025-06-09)](https://www.freiheit.org/fr/node/49973) — Manuel de technologie civique rédigé avec la participation de la communauté g0v et présenté par la fondation allemande Friedrich Naumann. Il décrit g0v comme l'une des forces les plus importantes de la démocratie numérique à Taïwan et un modèle potentiel pour le monde, incluant des cas provenant de Corée du Sud, de Thaïlande, du Japon et d'Allemagne.

[^4]: [Manager : « Je ne prends pas de décision ni de directive ! » Audrey Tang : Lorsque l'équipe est progressiste et transparente, la meilleure solution apparaît](https://www.managertoday.com.tw/articles/view/62063) — Documente le processus de développement de la carte des masques en pharmacie du 3 au 6 février 2020, ainsi que les versions ultérieures.

[^5]: [Entretien avec les développeurs de la Carte des Masques](https://www.ithome.com.tw/news/136038) — Entretien d'iThome avec les développeurs de la carte des masques, retraçant leur implication dans le projet de lutte contre l'épidémie.

[^6]: [Organisation GitHub de g0v](https://github.com/g0v) — Dépôts de code et historiques de collaboration pour les projets open source de la communauté g0v.

[^7]: [Plateforme de démocratie numérique vTaiwan](https://vtaiwan.tw/) — Plateforme de discussion politique en ligne et de recherche de consensus, fruit d'une collaboration entre g0v et le gouvernement.

[^8]: [Réseau international Code for All](https://codeforall.org/) — Site officiel du réseau international Code for All, qui relie les organisations mondiales de technologie civique.

[^9]: [The Reporter : Avant que la carte des masques ne soit achevée, il y avait cette histoire émouvante](https://www.storm.mg/lifestyle/3159648) — Publié le 30 octobre 2020, relatant comment Wu Zhan-wei a mis en ligne la carte des masques des supérettes sur son propre site le 2 février à 10 heures du matin.

[^10]: [TechNews : Les coulisses du premier jour de mise en œuvre du système nominatif pour les masques](https://technews.tw/2020/02/08/behind-the-scenes-of-mask-real-name-system/) — Reportage du 8 février 2020, expliquant que la version de la carte pour les supérettes reposait sur les signalements manuels des internautes.

[^11]: [Hackathon g0v (g0v Hackathon Group)](https://jothon.g0v.tw/) — Page d'événement du groupe de hackathon, précisant que l'événement a lieu une fois tous les deux mois sur une seule journée, avec des présentations de trois minutes et des rapports de résultats de cinq minutes ; après l'événement, les participants organisent publiquement des « mini-hackathons ».

## Sujets connexes

- [Fondation pour la culture open source](/fr/technology/open-culture-foundation) : Cette fondation qui, derrière g0v, gère la comptabilité, émet les factures, porte l'administratif pour la communauté, et qui, depuis l'arrière-scène, est devenue un chien de garde des droits numériques
- [Industrie des semi-conducteurs](/fr/technology/taiwan-semiconductor-industry) : La base de la puissance technologique de Taïwan
- [Mini Taiwan Pulse](/fr/technology/mini-taiwan-pulse-civic-tech) : Implémentation open source personnelle de civic tech 2026 — utiliser les données ouvertes TDX + Three.js pour dessiner Taïwan en trajectoires lumineuses 3D
