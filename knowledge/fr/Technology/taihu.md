---
title: "Tai-Gu : d'abord chercher les sources historiques, ensuite répondre aux questions humanistes sur Taïwan"
description: "Le 9 décembre 2026, une équipe interuniversitaire de l'Université nationale de Taïwan a présenté le système Tai-Gu. Dirigé par Yeh Su-ling, ce projet réunit des chercheurs de l'Université nationale de Taïwan, de l'Université centrale et de l'Université nationale de Taïwan Normal, après environ trois ans de développement. Il connecte seize bases de données humanistes sous licence pour utiliser la génération augmentée par récupération (RAG) afin de trouver d'abord les documents originaux, puis de structurer des réponses incluant les sources et une vérification phrase par phrase, permettant à chaque réponse de s'appuyer sur des sources historiques. L'équipe prévoit également de collaborer avec le Musée national d'histoire de Taïwan pour intégrer la technologie de génération de connaissances dans la Mémoire culturelle nationale, avec une mise en service prévue au Musée du centenaire de l'Université nationale de Taïwan en 2028."
date: 2026-12-10
category: 'Technology'
tags:
  [
    'intelligence artificielle',
    'humanités numériques',
    'recherche historique',
    'génération augmentée par récupération',
    'humanités taïwanaises',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-10
lastHumanReview: false
readingTime: 6
curation: 'incubating'
curationReason: 'unverified'
rationale:
  why_this_hook: '從「先找史料，再回答」切入，因為臺鵠的差異在可追溯的檢索流程，而不只是使用了生成式 AI。'
  whats_excluded: '不把臺鵠寫成台灣史百科全書，也不把它與通用聊天機器人做性能排名；前者超出單篇篇幅，後者缺乏同條件評測資料。'
  where_it_hedges: '涉及未來功能、資料庫擴充與 2028 年營運時使用「規劃」「預計」；涉及回答正確性時區分來源標示、查核功能與人文判讀。'
  whos_pushing_back: '研究者可能質疑對話介面會掩蓋史料脈絡，AI 使用者可能把引用誤認成正確保證。文章以原始資料回看、逐句查核、授權邊界與語意歧義回應這兩種疑慮。'
translatedFrom: 'Technology/TAIHU.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:75c84e95bb4ba2b1'
sourceBodyHash: 'sha256:080d3b2b10ae6772'
translatedAt: '2026-12-18T14:32:01.473305+00:00'
---

> **Aperçu en 30 secondes :** Taïhu est un système d'exploration des connaissances en humanités taïwanaises développé par l'équipe interuniversitaire de l'Université nationale de Taïwan. Il connecte les sources historiques dispersées dans les institutions de conservation à une interface conversationnelle, permettant aux utilisateurs de poser des questions en langage naturel, puis organise les réponses grâce à la technologie de génération augmentée par récupération. Chaque segment de réponse indique sa source, et l'utilisateur peut également vérifier si les énoncés sont étayés par la documentation.[^1] [^2]

## Une question, d'abord explorer seize bases de données

Le 9 décembre 2026, l'Université nationale de Taïwan rend public le système Taïhu. Le projet est dirigé par Yeh Su-ling, professeure au département de psychologie et doyenne de la faculté des sciences de l'Université nationale de Taïwan, et réunit des chercheurs en humanités, intelligence artificielle et psychologie de l'Université nationale de Taïwan, de l'Université centrale et de l'Université normale de Taïwan.[^8] [^10]

Le nom anglais de « Taïhu » est TAIwan HUmanities Conversational AI Knowledge Discovery System. Le nom chinois emprunte le « hu » de « honghu » (le cygne sauvage), faisant écho au dicton « yanque an zhi honghu zhi zhi » (comment les moineaux et les passereaux pourraient-ils connaître l'ambition du cygne sauvage), et décrit bien le travail du système : partir de questions quotidiennes pour remonter aux confins des connaissances humaines de Taïwan.[^1] [^4]

Un moteur de recherche classique renvoie l'utilisateur vers des pages de résultats. Taïhu veut résoudre une autre difficulté : les ressources historiques de Taïwan sont dispersées dans différentes institutions, avec des formats de données, des interfaces de recherche et des seuils d'accès variés. L'utilisateur peut, dans une même interface conversationnelle, interroger un toponyme, un personnage ou un événement, puis revenir aux sources originales pour en examiner le contexte.[^1] [^5]

> 📝 **Note du curateur :** Ce qui est le plus intéressant chez Taïhu, c'est qu'il ramène l'IA « qui répond comme un humain » vers l'habitude de la recherche en humanités : « où est la preuve ? ».

Les bases de données partenaires actuellement publiques incluent le _Bulletin du Conseil provincial de Taïwan_, les _Archives administratives de Taïwan des Ming et des Qing_, le _Taiwan Nichinichi Shinpo en chinois classique_, le _Journal du château de Zeelandia_, la _Banque nationale de la mémoire culturelle_ et le _Service d'information sur les noms géographiques_. La page officielle des jeux de données liste également les _Gazetteers de Taïwan_, les _Archives Tamsui-Xin_, l'_Encyclopédie des archives du Gouvernement général de Taïwan_, les _Estampes de stèles anciennes de Taïwan_ et le _Dictionnaire des objets folkloriques de Taïwan_.[^6]

Le _Taipei Times_ rapporte que l'équipe indique que le système intègre 16 bases de données dûment autorisées, dont certaines sources historiques ne sont pas facilement trouvables par une recherche web classique. Les données couvrent la période néerlandaise, la période des Zheng, la période Qing, la période japonaise et la société d'après-guerre.[^4]

## « D'abord récupérer, puis répondre » est son cœur

Taïhu adopte la génération augmentée par récupération (retrieval-augmented generation, RAG). Après l'envoi d'une question, le système extrait d'abord les textes pertinents des ressources en humanités désignées, puis transmet les résultats de récupération au modèle de langage pour organiser la réponse. Cet ordre diffère de celui qui ne s'appuie que sur la mémoire du modèle pour produire une réponse.[^1] [^2]

La réponse indique les sources en regard des paragraphes. L'utilisateur peut prévisualiser la source originale, consulter le texte intégral, ou demander au système de vérifier plus avant. La fonction de vérification indique phrase par phrase si le contenu trouve un appui documentaire, et déploie les sources correspondantes et le processus de raisonnement.[^1]

L'utilisateur peut spécifier le jeu de données à consulter ; à défaut, le système sélectionne automatiquement les sources pertinentes parmi les 17 jeux de données. Les médias mentionnent 16 bases de données autorisées, tandis que la page de présentation du système parle de 17 jeux — les deux chiffres proviennent de pages différentes. La documentation officielle précise que le système peut aussi intégrer une recherche web, mais limitée à des sites académiques, gouvernementaux, d'information et d'histoire de Taïwan préalablement filtrés.[^1]

Une fois la réponse générée, Taïhu peut en organiser le contenu en carte heuristique, aidant l'utilisateur à visualiser les relations entre personnages, événements et lieux. Le système propose aussi des questions prolongées, transformant une requête en porte d'entrée pour la prochaine question de recherche.[^1] [^2]

L'utilisateur doit néanmoins revenir à la lecture des sources. Taïhu raccourcit le temps de la première ronde de recherche documentaire, permettant à l'utilisateur de se faire d'abord un contour du sujet, avant de retourner aux sources primaires pour une lecture fine. La publication du Conseil national des sciences et technologies (NSTC) positionne aussi Taïhu comme outil d'appui à la phase amont de la recherche : le chercheur peut d'abord saisir le fil conducteur, puis retourner dans chaque base de données pour une lecture détaillée.[^2]

## Trois ans de développement, transformer la recherche experte en question quotidienne

L'_United Daily News_ rapporte que Taïhu a nécessité environ 3 ans de développement. L'équipe a progressé pas à pas, de l'organisation des bases de données en humanités, à la conception de la récupération, au raccordement au modèle de langage et à la recherche sur l'expérience utilisateur, pour convertir le flux de travail de recherche documentaire familier aux spécialistes en une interface conversationnelle accessible au grand public.[^10]

Les questions démontrées lors de la présentation étaient très ancrées dans le quotidien : d'où vient le nom de mon lieu d'origine ? Quand les Taïwanais ont-ils commencé à fêter Noël ? Ce type de questions ne demande pas à l'utilisateur de connaître au préalable le nom de la base de données, ni de deviner la classification archivistique. Le système comprend d'abord la question, puis cherche les sources historiques pertinentes dans les données autorisées.[^10]

Cette conversion change le point d'entrée, sans changer le statut des sources. L'Agence de presse centrale (CNA) rapporte que Taïhu prend les sources originales récupérées comme base de la réponse, avec citation phrase par phrase et mécanisme de vérification, permettant à l'utilisateur de distinguer « l'énoncé organisé par le système » de « ce que la documentation écrit réellement ».[^8]

La Radio Taiwan International (RTI) et l'_United Daily News_ décrivent toutes deux le système par « on peut demander, et on peut vérifier » : la première moitié abaisse le seuil de recherche, la seconde préserve le chemin de traçabilité dont la recherche en humanités a besoin.[^10] [^11]

## Pourquoi faire une IA pour les humanités taïwanaises

Yeh Su-ling souligne dans un entretien à la Radio Taiwan International que les IA généralistes donnent souvent des réponses génériques, mais comprendre l'histoire et la culture de Taïwan requiert un contexte local. Elle estime que la langue ne transmet pas seulement de l'information, elle porte aussi de nombreuses valeurs et cultures profondes.[^11]

Ce jugement explique aussi pourquoi Taïhu ne fait pas de « plus de données » son unique objectif. Les sources diffèrent par leur époque, leur régime politique, leur langue et leur but de compilation. Un même toponyme peut s'écrire différemment selon les périodes, un même terme peut changer de référence selon le contexte textuel. Mettre ces matériaux dans une même barre de recherche exige encore que chercheurs en humanités et ingénieurs en IA traitent ensemble les ambiguïtés.[^2] [^11]

L'Agence de presse centrale (CNA) et le _Liberty Times_ présentent tous deux Taïhu comme un fruit de recherche du projet du Conseil national des sciences et technologies. La collaboration interuniversitaire associe l'Université nationale de Taïwan, l'Université centrale et l'Université normale de Taïwan, avec des membres issus de la psychologie, du génie électrique et informatique, de l'histoire et des humanités numériques.[^8] [^9]

La liste officielle des jeux de données de Taïhu renvoie respectivement au Musée national d'histoire de Taïwan, à l'Institut de documentation taïwanaise de l'Académie d'histoire, au Centre de recherche en humanités numériques de l'Université nationale de Taïwan, au Bureau de gestion des biens culturels de la ville de Tainan, au Département des affaires foncières du Ministère de l'intérieur et à la Bibliothèque de l'Université nationale de Taïwan. Ces institutions détiennent chacune différents types d'archives, de journaux, de toponymes ou de mémoires culturelles, ce qui permet au système de traiter dans une même conversation des questions traversant plusieurs collections.[^6]

## La valeur des sources humaines commence après la citation

Taïhu a reçu le Prix de la technologie du futur à l'Exposition de l'innovation technologique de Taïwan 2025, et a été présenté publiquement pour la première fois en octobre de la même année. La publication du Conseil national des sciences et technologies indique que l'évaluation a porté non seulement sur l'innovation technique, mais aussi sur le potentiel d'application et l'impact culturel des résultats.[^2] [^3]

Les questions démontrées sur le stand relevaient aussi de l'usage culturel quotidien. L'utilisateur peut demander l'origine d'un toponyme, la vie à l'époque japonaise, chercher un décor historique pour un roman, ou trouver des matériaux à l'imaginaire taïwanais pour une chanson. Si la réponse inclut le texte original, le créateur, au moment de l'inspiration, peut revenir vérifier le contexte documentaire.[^2]

Le scénario éducatif repose sur le même ordre. L'enseignant peut demander aux élèves de chercher d'abord l'évolution d'un toponyme via Taïhu, puis de retourner aux sources pour lire les documents complets. L'élève s'exerce ainsi simultanément à poser des questions, lire des sources, et juger si un contenu généré est étayé par des preuves.[^2]

> 📝 **Le vrai seuil :** L'IA organise les sources en phrases accessibles, mais ne peut pas faire le travail d'interprétation documentaire à la place de l'utilisateur. La citation rend la réponse interrogeable, elle ne dispense pas de l'interrogation elle-même.

## Il réduit le risque d'hallucination, sans éliminer la responsabilité de recherche

Le mécanisme de vérification de Taïhu répond directement au problème d'hallucination de l'IA générative. L'équipe explique dans la publication du Conseil national des sciences et technologies que le système indique les sources documentaires et les extraits nécessaires, et compare la réponse, la réponse de référence et les documents pertinents selon des critères d'évaluation, pour vérifier si les citations sont appropriées.[^2]

Cette conception rend les erreurs plus faciles à détecter, mais « avoir une citation » n'équivaut pas automatiquement à « l'explication est correcte ». Un même terme peut désigner des choses différentes selon les époques, et le vocabulaire des textes historiques peut différer de celui d'aujourd'hui. L'équipe doit donc traiter en continu le jugement sémantique, l'ambiguïté lexicale et la variation linguistique historique.[^2]

L'exemple démontré dans le reportage de la Public Television Service (PTS) est « comment les marchés de nuit de Taïwan se sont-ils formés ». Après la génération de la réponse, l'utilisateur peut activer la « vérification des sources », pour voir si les documents trouvés suffisent à soutenir la réponse. Ce flux sépare en deux étapes « trouver les matériaux » et « juger si les matériaux soutiennent la thèse ».[^13]

Lors d'un entretien avec le professeur Tsai Tsung-han du département d'informatique de l'Université centrale, _Future City_ place Taïhu dans la discussion sur les « benchmarks locaux ». Il souligne que les archives des Ming et des Qing, le _Bulletin du Conseil provincial de Taïwan_ et le _Journal du château de Zeelandia_ peuvent servir à tester si le modèle trouve les bonnes preuves, et non seulement si la réponse est fluide. C'est un autre angle de la transformation par l'équipe de l'évaluation des connaissances humaines en fonctionnalité système.[^12]

Taïhu n'entraîne pas non plus un nouveau grand modèle de langage à partir de zéro. La foire aux questions officielle précise que le système renforce principalement l'application des modèles existants dans le domaine des humanités taïwanaises par le RAG, l'ingénierie de prompt, la récupération de données et la conception système.[^7]

La publication du Conseil national des sciences et technologies ajoute que les données partenaires sont intégrées après obtention d'autorisation, avec un usage limité à la consultation et à la citation de contenu, sans réentraînement du modèle. Cette disposition sépare deux questions : comment le modèle génère les phrases, et comment les données de conservation peuvent être utilisées légalement et de façon traçable.[^2]

Le multilinguisme est un autre problème pas encore simplement résolu. Le _Taipei Times_ rapporte que la manière dont une question en anglais récupère des sources chinoises, et dont la réponse est traduite en anglais, peut impliquer l'exactitude des terminologies et du contexte historique. C'est aussi là que les sources humaines ne peuvent pas se contenter d'une simple conversion linguistique.[^4]

Actuellement, Taïhu étend aussi ses scénarios d'usage vers le mobile et les services culturels publics. L'Agence de presse centrale (CNA), le _Liberty Times_ et la Radio Taiwan International (RTI) rapportent que, outre la version web, le système propose l'assistant LINE de Taïhu, permettant à l'utilisateur de consulter l'histoire et la culture locales. L'Université nationale de Taïwan prévoit également de collaborer avec le Musée national d'histoire de Taïwan pour introduire la technologie de génération de connaissances dans le site de la Banque nationale de la mémoire culturelle.[^8] [^9] [^11]

L'équipe indique au _Taipei Times_ que le système pourrait à l'avenir intégrer une sortie vocale en taïwanais, et que les capacités multilingues seront envisagées selon les besoins. La recherche interlingue et la traduction doivent encore traiter la terminologie historique et le contexte culturel.[^4]

L'Université nationale de Taïwan prévoit qu'en 2028, pour le centenaire de l'université, le Musée du centenaire reprenne l'exploitation. L'équipe indique aussi qu'elle continuera d'étendre les bases de données et de collaborer avec plus d'institutions culturelles. Ce calendrier fait passer Taïhu d'une démonstration de recherche ponctuelle à un système nécessitant la maintenance à long terme des autorisations de données, de la qualité de récupération et du service public.[^8] [^10]

La signification de Taïhu réside donc dans un changement très concret : les sources historiques de Taïwan peuvent d'abord être interrogées, puis être vues. L'interface conversationnelle rapproche plus de gens des collections, la citation par segment renvoie le lecteur aux documents eux-mêmes. Le terminus de la reste cette source.

## Comment une question devient une réponse traçable

Le processus d'utilisation de Taïhu peut se décomposer en plusieurs actions consécutives. L'utilisateur pose d'abord sa question en langage quotidien, le système détermine les époques, personnages, toponymes ou événements concernés, puis extrait les textes pertinents des jeux de données disponibles. Le modèle de langage reçoit non pas une question vide, mais des fragments documentaires déjà organisés par la récupération.[^1] [^2]

Ensuite, le modèle assemble les fragments en une réponse plus lisible. Les indications de source en regard de la réponse informent l'utilisateur de l'origine de chaque segment de texte. Si la question implique plusieurs époques ou lieux, la carte heuristique peut organiser les relations présentes dans la réponse, mais elle reste un outil de lecture, ne remplaçant pas le contexte des sources originales.[^1]

Vient enfin la vérification. L'utilisateur peut demander au système de relire la réponse phrase par phrase, pour voir si une affirmation donnée trouve un appui dans les documents récupérés. Cette étape est importante, car « avoir récupéré un texte pertinent » et « ce texte suffit à soutenir l'affirmation complète » ne sont pas la même chose. Le reportage de la Public Television Service (PTS) compte aussi la fonction de vérification des sources parmi les caractéristiques du système.[^2] [^13]

Ce flux offre à l'utilisateur trois points où s'arrêter pour vérifier : la question est-elle clairement posée, les matériaux trouvés par le système sont-ils vraiment pertinents, la réponse générée dépasse-t-elle ce que les matériaux peuvent soutenir. Pour le chercheur, c'est plus utile que de n'obtenir qu'un résumé au ton fluide. Pour le lecteur ordinaire, cela offre aussi une méthode progressive pour apprendre la lecture documentaire.[^1] [^2]

## Seize bases de données, seize contextes de matériaux

Les « seize bases de données » ne sont pas seize articles web au contenu identique. La page officielle des jeux de données liste des matériaux incluant journaux, bulletins, archives administratives, gazetteers, estampes de stèles, données toponymiques et dictionnaire d'objets folkloriques. Chaque jeu de données diffère par son temps de formation, son but de compilation, ses habités graphiques et ses objets de description.[^6]

Par exemple, les archives administratives laissent les documents du processus de gouvernance, les journaux reflètent le récit public d'une époque donnée, les documents d'histoire locale peuvent préserver la mémoire communautaire et les appellations locales. Quand l'utilisateur interroge un toponyme, la réponse peut toucher à la fois au nom officiel, au nom vernaculaire et aux graphies variantes de différentes époques. Ces différences ne se résolvent pas en fusionnant simplement les textes, il faut encore regarder l'époque et la provenance des données.[^2] [^6]

Le Conseil national des sciences et technologies précise que les données partenaires de Taïhu sont intégrées après autorisation. La mission du système est de permettre la consultation et la citation des données par l'utilisateur, pas de transvaser sans limite tout le contenu des collections dans le modèle. Cette disposition préserve aussi la responsabilité des institutions de conservation sur le mode d'usage de leurs données.[^2]

Le choix du jeu de données fait donc partie de l'expérience utilisateur. L'utilisateur peut spécifier un jeu de données pour cantonner la question à un certain corpus, ou laisser le système choisir automatiquement les sources. Lorsque la réponse implique plusieurs jeux de données, le lecteur doit particulièrement veiller aux différences de temps et d'identité entre les matériaux, sans traiter tous les textes comme un même locuteur.[^1] [^6]

## Revenir de la réponse à l'habitude de lecture documentaire

Taïhu convient pour traiter plusieurs types de travaux en phase initiale de recherche. Le premier est l'établissement d'une carte thématique. Quand l'utilisateur n'est pas encore familier avec un toponyme, un personnage ou un événement, il peut poser d'abord quelques questions larges, organiser les mots-clés via les questions prolongées, puis retourner dans les bases de données consulter les textes complets.[^1] [^2]

Le second est la comparaison inter-époques. L'_United Daily News_ rapporte que le chercheur peut utiliser le système pour la comparaison de documents inter-époques. Ce travail demande de vérifier d'abord le sens d'un même terme dans chaque période, puis de comparer si la description a changé. La réponse générée peut aider à organiser les différences, mais ne peut pas décider à la place du lecteur ce que ces différences signifient.[^10]

Le troisième est d'introduire les sources humaines dans l'enseignement et la création. L'enseignant peut partir d'une question locale, demander à l'élève de formuler une deuxième question, et enfin confronter la réponse aux sources primaires. Le créateur peut utiliser Taïhu pour chercher décors, toponymes ou matériaux d'époque, puis vérifier si les textes cités correspondent vraiment aux besoins de l'œuvre. Le Conseil national des sciences et technologies cite l'éducation et la création parmi les scénarios d'application de Taïhu.[^2]

Ces usages partagent un principe : traiter d'abord la réponse comme un index, pas comme une conclusion finale. La valeur de l'index est de guider le lecteur vers les matériaux ; la responsabilité de la conclusion reste au jugement du lecteur sur les matériaux. C'est aussi pourquoi Taïhu place la citation à côté de la réponse.[^1] [^2]

## Le benchmark local mesure la preuve, pas l'éloquence

Lors de l'entretien avec le professeur Tsai Tsung-han du département d'informatique de l'Université centrale, _Future City_ place Taïhu dans la discussion sur les « benchmarks locaux ». Il souligne que les archives des Ming et des Qing, le _Bulletin du Conseil provincial de Taïwan_ et le _Journal du château de Zeelandia_ peuvent servir à tester si le modèle trouve les bonnes preuves, et non seulement si la réponse est fluide.[^12]

Cette direction comble une lacune des évaluations classiques des modèles de langage. Un modèle peut connaître les toponymes taïwanais courants, mais être incapable de traiter les graphies variantes des textes anciens ; il peut connaître l'époque approximative d'un événement, mais mélanger les systèmes de différentes époques. L'évaluation des connaissances humaines exige de mettre ensemble le sujet, la réponse de référence et les documents pertinents, pour voir si l'erreur survient à l'étape de récupération, de compréhension ou de génération.[^2] [^12]

Le reportage de la Public Television Service (PTS) mentionne que Fu Li-cheng explique que le système décompose les sources après génération, pour confirmer si les documents trouvés suffisent à soutenir le résultat. Cette seconde vérification fait que l'évaluation ne regarde pas seulement si la réponse est juste ou fausse, mais peut aussi demander quels matériaux ont été cités, et si la citation correspond vraiment à l'affirmation.[^13]

Pour Taïhu, le benchmark n'est pas un classement collé à l'extérieur du système. Il influence simultanément comment les données sont organisées, comment les questions sont conçues, et comment les réponses sont vérifiées. Quand les sujets viennent des sources historiques de Taïwan, l'évaluation force aussi l'équipe à affronter les problèmes concrets des noms locaux, de la langue historique et des contextes inter-époques.[^2] [^12]

## Le contexte porté par la langue ne revient pas par la seule traduction

Taïhu traite des matériaux humains multilingues et multi-époques. Les sources peuvent utiliser le chinois classique, le japonais ou le langage administratif de différentes périodes, tandis que l'utilisateur peut poser sa question en chinois moderne ou en anglais. Le système doit d'abord juger le sens des termes dans les matériaux, puis traiter la récupération interlingue et la réponse. Cela diffère de la traduction mot à mot d'une phrase moderne vers une autre langue.[^4]

Yeh Su-ling dit dans le reportage de la Public Television Service (PTS) que la langue ne transmet pas seulement l'information, elle porte aussi des valeurs et de la culture. Cette phrase peut s'appliquer au travail concret de Taïhu : les différentes graphies d'un même toponyme peuvent indiquer un changement de système administratif ou d'usage social ; la traduction d'un même terme peut emporter la position historique du texte original.[^13]

Le _Taipei Times_ rapporte que l'équipe compte la récupération de sources chinoises par question anglaise, et la traduction de la réponse en anglais, parmi les défis restant à traiter. L'équipe a aussi discuté la possibilité d'une sortie vocale personnalisée et en taïwanais. Pour que ces fonctions aboutissent, outre le modèle vocal, il faut maintenir la correspondance entre les termes originaux, les termes traduits et les sources.[^4]

Ainsi, la direction multilingue de Taïhu n'est pas seulement d'ajouter des langues d'interface. Elle doit encore permettre à l'utilisateur de voir quelle langue de matériaux a été utilisée pour une réponse, et lui donner l'occasion de retourner au texte original. Pour la recherche historique, le texte original n'est pas un ornement de la réponse, il fait partie de l'interprétation.[^1] [^4]

## Comment le lecteur ordinaire peut utiliser Taïhu

L'utilisateur peut commencer par des questions concrètes, pas trop larges. Par exemple, demander d'abord le nom d'un toponyme à une certaine époque, puis poursuivre en demandant dans quelles sources il apparaît, et enfin exiger la vérification des phrases concernées. Cette démarche permet de mieux voir les sources et la portée de la réponse que de demander d'emblée un résumé de plusieurs siècles d'histoire.[^1] [^13]

Après avoir lu la réponse, on peut d'abord regarder trois points. Premièrement, les sources citées sont-elles de la même époque que la question. Deuxièmement, la source est-elle un document primaire, une compilation, ou une recherche web complémentaire fournie par le système. Troisièmement, la conclusion de la réponse va-t-elle un pas plus loin que le texte cité. Ces trois vérifications aident le lecteur à distinguer donnée, organisation et inférence.[^1] [^2]

Si la réponse fait apparaître une époque, un personnage ou un toponyme inconnus, on peut en faire la prochaine question, et consulter la source originale. La carte heuristique et les suggestions de l'assistant conviennent pour trouver la direction suivante, la citation par segment pour confirmer que le segment actuel tient la route. Leur division du travail diffère.[^1]

L'assistant LINE abaisse le seuil d'entrée. Le reportage de la Public Television Service (PTS) note qu'outre la version web, Taïhu propose un assistant LINE, permettant à l'utilisateur de poser des questions d'histoire locale sur son téléphone. Cela rapproche le système de la question quotidienne, mais rend aussi l'affichage des sources et l'opération de vérification plus importants, car l'écran du téléphone incite davantage à ne lire que le résumé.[^13]

## Du projet de recherche au service public, il reste un travail de maintenance

Pour que Taïhu fournisse un service durable, l'équipe doit gérer en continu les autorisations de données, les mises à jour de données, la qualité de récupération et les versions de modèle. Ajouter une base de données ne se limite pas à augmenter le nombre de fichiers, il faut aussi vérifier le format, l'indexation, le marquage temporel et la position de citation. Si le contenu des données est révisé, la présentation des sources des réponses existantes doit être re-vérifiée.[^2] [^6]

L'Université nationale de Taïwan prévoit de collaborer avec le Musée national d'histoire de Taïwan pour introduire la technologie de génération de connaissances dans la Banque nationale de la mémoire culturelle. La direction rapportée par l'Agence de presse centrale (CNA) est de rendre les matériaux culturels ouverts existants plus faciles à interroger et à comprendre. Pour maintenir la crédibilité, il faut encore relier chaque contenu généré à sa source matérielle, et distinguer clairement la collection originale de l'organisation du système.[^8] [^10]

L'équipe prévoit qu'en 2028 le Musée du centenaire de l'Université nationale de Taïwan reprenne l'exploitation. À ce moment, la capacité du système à fonctionner durablement dépendra de la continuité des collaborations sur les données, de la maintenance du mécanisme de vérification, et de la capacité des utilisateurs ordinaires à comprendre les sources. Ces travaux ne sont pas aussi visibles qu'une démonstration de modèle, mais ils décident si Taïhu peut passer de résultat de recherche à porte d'entrée publique stable.[^8] [^11]

Sous cet angle, le problème à long terme de Taïhu n'est pas de savoir s'il peut répondre à plus de questions, mais si chaque réponse peut préserver le chemin de retour vers la source. Les données augmenteront, les modèles seront mis à jour, les interfaces changeront. Tant que la source reste visible, le lecteur a encore la possibilité de vérifier comment le système est arrivé à cette réponse.

## Lectures complémentaires

- [Développement de l'intelligence artificielle à Taïwan et stratégies futures](/fr/technology/artificial-intelligence-development-strategy) — Comprendre la direction du développement de l'IA à Taïwan sous l'angle de la politique nationale et de la structure industrielle.

- [Banque nationale de la mémoire culturelle](/fr/technology/national-cultural-memory-bank) — L'une des données partenaires de Taïhu, et une porte d'entrée majeure de la conservation numérique taïwanaise.

- [IA générative et guerre de l'information à Taïwan](/fr/society/generative-ai-and-taiwan-information-warfare) — Approfondir la discussion sur la fiabilité de l'information et les risques sociaux de l'IA générative.

- [Système officiel Taïhu](https://taihu.ntu.edu.tw/) — Accéder à Taïhu, consulter la présentation du système et les jeux de données partenaires.

## Références

[^1]: [Taïhu officiel : Présentation du système](https://taihu.ntu.edu.tw/intro/oursystem) — Explique le nommage de Taïhu, l'interface conversationnelle, le choix des bases de données, la citation des sources, la vérification factuelle, la carte heuristique et la fonction de questions prolongées.

[^2]: [Conseil national des sciences et technologies : Poser la question du goût de Taïwan : le système Taïhu remporte le Prix de la technologie du futur 2025](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Présente l'origine du projet, les sources historiques partenaires, la technique RAG, les méthodes d'évaluation, la recherche utilisateur et les applications éducatives et créatives.

[^3]: [Institut de recherche sur l'histoire de Taïwan de l'Université normale de Taïwan : Taïhu reçoit le Prix de la technologie du futur à l'Exposition de l'innovation technologique de Taïwan 2025](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Annonce de récompense de l'unité partenaire de recherche, consignant le nom complet du projet, les écoles partenaires et le calendrier public.

[^4]: [Taipei Times : NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Reportage en anglais d'un média grand public sur le lancement, les bases de données partenaires, la citation phrase par phrase, les défis interlingues et les plans ultérieurs.

[^5]: [Taïhu officiel : Connaître Taïhu](https://taihu.ntu.edu.tw/intro/) — Explique la dispersion des ressources humaines taïwanaises dans différentes unités, et l'objectif du projet d'intégrer les sources primaires par un système conversationnel.

[^6]: [Taïhu officiel : Jeux de données partenaires](https://taihu.ntu.edu.tw/intro/data) — Liste les jeux de données partenaires, les institutions de conservation, les sources de données et les informations d'autorisation et de coopération.

[^7]: [Taïhu officiel : Foire aux questions](https://taihu.ntu.edu.tw/intro/faqs) — Explique la différence entre Taïhu et TAIDE, l'unité d'exécution, le mécanisme RAG et la conception actuelle sans réentraînement de grand modèle de langage de base.

[^8]: [Agence de presse centrale : L'Université nationale de Taïwan lance le système « Taïhu », l'IA générative fait revivre les documents historiques](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Reportage sur la présentation de décembre 2026, le directeur de projet, le RAG, la vérification des sources, l'assistant LINE, la collaboration avec la Banque nationale de la mémoire culturelle et le plan d'exploitation 2028.

[^9]: [Liberty Times : L'Université nationale de Taïwan lance le système « Taïhu », l'IA générative fait revivre les documents historiques](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Reprise du reportage de l'Agence de presse centrale, croisant les sources du projet Taïhu, l'équipe interuniversitaire, les sources historiques partenaires, le benchmark et les modes d'usage public.

[^10]: [United Daily News : Explorer l'histoire de Taïwan en discutant, l'équipe interuniversitaire de l'Université nationale de Taïwan développe le système « Taïhu »](https://udn.com/news/story/6928/9929462) — Reportage sur les trois ans de développement, les 16 bases de données autorisées, les applications éducatives et de recherche, la comparaison inter-époques de documents et le plan de collaboration avec la Banque nationale de la mémoire culturelle.

[^11]: [Radio Taiwan International : L'équipe interuniversitaire de l'Université nationale de Taïwan développe le système « Taïhu », la recherche de documents historiques taïwanais plus professionnelle](https://www.rti.org.tw/news?uid=3&pid=1056449) — Entretien avec le directeur et le co-directeur du projet, compléments sur le contexte local, la coopération sur les données, le RAG, la vérification des sources et l'assistant LINE.

[^12]: [Future City @ Commonwealth : De l'utilisateur au faiseur de règles, Taïwan a besoin de sa propre règle de mesure pour l'IA](https://futurecity.cw.com.tw/article/3913) — Entretien avec le professeur Tsai Tsung-han du département d'informatique de l'Université centrale, expliquant le point de vue de Taïhu établissant un benchmark local avec les sources historiques taïwanaises.

[^13]: [Public Television Service : L'Université nationale de Taïwan construit le système d'exploration de connaissances « Taïhu », permettant de comprendre les humanités taïwanaises à partir de questions quotidiennes](https://news.pts.org.tw/article/839265) — Reportage sur les 16 bases de données primaires autorisées, l'exemple de la question sur les marchés de nuit, le RAG, l'indication des sources, la vérification des sources, la carte heuristique et l'assistant LINE.
