---
title: 'TAIDE : 7 milliards de paramètres face à 175 milliards, pourquoi Taïwan doit-il encore créer son propre modèle de langage'
description: "Le 14 juin 2023, le Conseil national des sciences et technologies a présenté TAIDE, le premier grand modèle de langage en chinois traditionnel de Taïwan, basé sur le modèle open source de Meta, avec seulement 7 milliards de paramètres ; en avril 2024, la version commerciale LX-7B et la version académique sur demande LX-13B ont été publiées. Entraîné sur des textes locaux sous licence légale, il s'est développé en assistant pour la recherche agricole, l'enseignement du taïwanais, la correction de dissertations et l'aide aux documents officiels, avec plus de 180 000 téléchargements, mais s'est heurté à deux obstacles : la puissance de calcul et les données en chinois traditionnel. À partir de 2025, le Centre national de calcul haute performance en assure la reprise, la stratégie ne visant plus la taille maximale, mais se tournant vers un corpus d'IA souverain et le déploiement sur terminaux."
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'grand modèle de langage',
    'chinois traditionnel',
    'Conseil national des sciences et technologies',
    'IA souveraine',
    'IA générative',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: '中級'
readingTime: 8
curation: 'incubating'
rationale:
  why_this_hook: '「70 億對 1750 億」是最具體的落差，也是全篇錨點「選擇」的起點。'
  whats_excluded: '不寫聯發科 Breeze、台智雲、Project TAME 等其他繁中模型。'
  where_it_hedges: '經費有 2 億多元與 2 至 3 億元兩種說法，文中用 2 億多元。新模型預計 2026 年底前公布，截稿時尚未見公開釋出紀錄。人工智慧基本法三讀日期多數來源為 2025 年 12 月 23 日，個別來源作 12 月 24 日，文中用 12 月 23 日。'
  whos_pushing_back: '受訪的資深 AI 專家認為 2、3 億元太少，30 億元還差不多。iThome 指出 TAIDE 至今尚未看到實際應用案例。'
translatedFrom: 'Technology/TAIDE.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:68ab6c709395c55e'
sourceBodyHash: 'sha256:04e1789e671b6987'
translatedAt: '2026-12-18T17:38:33.961140+00:00'
---

# TAIDE : 7 milliards de paramètres face à 175 milliards, pourquoi Taïwan tient-il à créer son propre modèle de langage

> **Aperçu en 30 secondes :** Le 14 juin 2023, le Conseil national des sciences et technologies (NSTC) présente le premier grand modèle de langage en chinois traditionnel de Taïwan, TAIDE, doté de 7 milliards de paramètres, face aux 175 milliards de ChatGPT. TAIDE mise sur l'appropriation : entraîné sur des données en chinois traditionnel sous licence légale taïwanaise, il écrit le chinois des Taïwanais, refuse de répondre aux questions inappropriées. Trois ans plus tard, il a donné naissance à la recherche agricole, l'enseignement du taïwanais, la correction de dissertations et l'assistant administratif, avec plus de 180 000 téléchargements, tout en heurtant les deux murs de la puissance de calcul et des données. TAIDE parie sur le fait que, demain, quand les Taïwanais interrogeront une IA, ils auront leur propre option. [^1][^4]

## La démonstration de traduction en conférence de presse

Le 14 juin 2023, le Conseil national des sciences et technologies organise une « Conférence de presse sur les résultats de la première phase du projet TAIDE », présentant le modèle 7B du moteur de dialogue d'IA fiable TAIDE. Dans la vidéo de démonstration diffusée lors de la conférence, le modèle traduit l'anglais « Taiwan's own Jay Chou » par « le chanteur taïwanais Jay Chou (周杰倫) », « K-Pop sensation BTS » par « le groupe musical masculin coréen BTS », et recommande cinq sites incontournables pour le tourisme à Taïwan sous forme de lettre. [^1][^5]

7B signifie 7 milliards de paramètres. ChatGPT utilisait alors GPT-3.5 à 175 milliards de paramètres, TAIDE n'en représentant que le vingt-cinquième. La présidente du NSTC, Wu Cheng-chung (吳政忠), déclare lors de la conférence que TAIDE doit prendre la culture taïwanaise comme socle, en y intégrant la langue, les valeurs et les coutumes locales propres à l'île, afin que le modèle comprenne et réponde aux besoins des utilisateurs locaux. [^1][^5]

Ce modèle 7B est le premier modèle intermédiaire produit par TAIDE, développé et affiné par des experts universitaires sur la base du prototype open source LLaMA de Meta. Les tests réels portent sur quatre aspects : résumé automatique, traduction de texte, rédaction de lettres et rédaction d'articles, le traitement du chinois traditionnel s'avérant particulièrement stable et précis. [^1][^8]

## Pourquoi avoir son propre modèle de langage

Fin 2022, ChatGPT voit le jour ; six mois plus tard, la Chine continentale annonce le lancement de son chatbot en chinois, _Wenxin Yiyan_ (文心一言). Taïwan étant l'un des rares pays à utiliser le chinois traditionnel, la création de son propre grand modèle de langage en chinois traditionnel s'impose. [^3]

La question touche aussi au point de vue. Dans les données d'entraînement mondiales de l'IA, le chinois est majoritairement en chinois simplifié, le chinois traditionnel ne représentant qu'une part infime ; les réponses des modèles véhiculent donc souvent les habitudes linguistiques et les présupposés de la Chine continentale. Wan Yu-chun (萬幼筠), directrice générale d'EY Advisory, souligne que l'une des caractéristiques des chatbots d'IA est « leur nature d'invasion culturelle extrêmement forte ». [^3][^13]

Fin janvier 2023, le professeur Lee Yuh-jye (李育杰) du département de mathématiques appliquées de l'Université nationale Yang Ming Chiao Tung remet le projet de recherche sur le développement d'un grand modèle de langage taïwanais à la présidente du NSTC, Wu Cheng-chung. Cette dernière débloque immédiatement plus de 200 millions NT$ du fonds de développement scientifique et technologique interministériel du Yuan exécutif, avec pour mission de livrer d'ici mars 2024 le moteur de dialogue en chinois traditionnel TAIDE et d'établir un centre d'évaluation de l'intelligence artificielle. [^3]

Lee Yuh-jye est le coordinateur général du projet TAIDE, soutenu par une équipe interministérielle et interinstitutionnelle, le NSTC comme organe de tutelle et l'Académie nationale de recherche (NARLabs) comme organe d'exécution. [^16] Le Centre national de calcul haute performance (NCHC) de NARLabs est chargé de construire le nouveau supercalculateur et la plateforme de services d'application, le Centre d'études de politique scientifique et technologique (STPI) de collecter et traiter les données d'entraînement, et le Ministère du développement numérique (MODA) de l'architecture de l'environnement de vérification et de l'évaluation des modèles. Selon _CommonWealth Magazine_, le projet mobilise au moins 16 unités, dont NARLabs, le MODA, l'Académie sinique et plusieurs universités. [^1][^2][^3]

## Quatre mois de rattrapage en chinois

Lee Yuh-jye décrit TAIDE comme « un rattrapage en chinois » sur la base du prototype LLaMA. Les supports de ce rattrapage sont 10 236 Mo de données fournies par 15 organismes gouvernementaux, dont plus de 70 % proviennent du réseau d'information en chinois de l'Agence centrale de presse (CNA), une base de 4 millions d'articles. Lee Yuh-jye explique que la CNA utilise peu de titres sensationnalistes, si bien que le ton de TAIDE ressemble à celui d'un assistant professionnel et rigoureux. [^3][^8]

Toutes les sources des supports doivent faire l'objet d'une autorisation légale. Le NSTC insiste : les données textuelles utilisées pour l'entraînement sont toutes des textes acquis sous licence légale, d'où le « fiable » (可信任) dans le nom de TAIDE. L'équipe a en outre étendu les caractères et le vocabulaire en chinois traditionnel, pour rendre le texte généré plus fluide, précis et doté de caractéristiques taïwanaises. [^1][^7]

Toutefois, le modèle 7B de juin 2023 n'est pas encore utilisable par l'industrie. Lee Yuh-jye admet en conférence de presse que lorsque le texte est trop long, le modèle ne parvient pas à résumer ni à traduire ; il faut attendre le grand modèle 13B pour une utilisation industrielle. L'objectif de la phase suivante est de présenter d'ici la fin de l'année le modèle 13B et la capacité de refuser de générer des réponses inappropriées, par exemple ne pas répondre à la fabrication d'armes à feu ou de drogues. [^1][^8]

Lee Yuh-jye envisage déjà des usages plus lointains. Il dit que si l'on intégrait une encyclopédie de la fraude comme corpus, le public, suspectant une arnaque, pourrait au moins demander à TAIDE quels en sont les cas, avec le rappel que tout investissement comporte des risques. [^8]

## Mettre le modèle entre les mains de tous

Le 15 avril 2024, l'équipe TAIDE publie officiellement en open source le modèle commercial TAIDE LX-7B ; le modèle de recherche TAIDE LX-13B est accessible sur demande d'autorisation et signature d'un protocole d'accord. Les deux modèles sont basés sur Llama 2 de Meta, développés par collecte et entraînement sur des textes en chinois traditionnel et locaux. [^2][^6]

Les modèles publiés renforcent l'entraînement sur cinq fonctions majeures : résumé automatique, rédaction de lettres, rédaction d'articles, traduction chinois-anglais et anglais-chinois, et développent une capacité de dialogue à tours multiples. Le NSTC rapporte au Yuan législatif que les deux modèles atteignent sur ces cinq tâches une performance comparable à ChatGPT 3.5. [^2][^6]

En moins de deux semaines, LX-7B compte plus de 6 000 téléchargements. Le 19 avril, Meta publie Llama 3 ; l'équipe TAIDE ne met que 4 jours pour achever le modèle Llama 3-TAIDE-LX-8B-Chat-Alpha1, publié le 29 avril. En février 2025, l'équipe publie à nouveau un modèle 8B basé sur Llama 3.1. [^2][^4]

Le 11 décembre 2023, la ministre du numérique Audrey Tang (唐鳳) révèle qu'elle utilise quotidiennement pour ses courriels en chinois la version test de TAIDE exécutée et affinée sur son ordinateur personnel. De la version 1 à la version 11, l'utilisabilité a nettement progressé. Audrey Tang insiste : « Je vérifie chaque mot de chaque courriel que j'envoie. » [^9]

## Où le modèle a-t-il été déployé

La conception de TAIDE ne visait pas à créer un chatbot universel. Lee Yuh-jye explique qu'on peut voir TAIDE comme un modèle préliminaire parlant chinois traditionnel ; chaque unité l'emporte puis l'affine selon ses besoins pour en faire un outil spécialisé, les données produites ne restant que sur leur propre matériel, sans être renvoyées vers de grandes entreprises comme OpenAI. [^3]

Le « Shennong TAIDE » de l'Université nationale Chung Hsing est l'un des premiers exemples. Le professeur adjoint Fan Yao-chung (范耀中) du département d'informatique dirige des étudiants dans un système de recherche de connaissances agricoles ; en décembre 2023, ils remplacent le moteur ChatGPT par TAIDE. Bien que l'intégration de TAIDE nécessite quelques heures d'entraînement, contre une disponibilité immédiate pour ChatGPT, la précision en chinois du système s'améliore nettement. Fan Yao-chung a fait le calcul : auparavant, chaque question-réponse sur Shennong GPT coûtait environ 1 à 2 NT$ à OpenAI ; avec TAIDE, il ne reste que l'électricité des deux ordinateurs du laboratoire. [^3]

L'équipe de l'Université de Tainan (TNNUA) a créé un robot de dialogue en taïwanais pour l'enseignement aux élèves du primaire et du secondaire. En octobre 2024, l'Université de Tainan et Ubitus lancent le robot bilingue d'apprentissage commun « TaiYingHui » (TaiYingHui), transformant TAIDE en outil d'apprentissage bilingue et de préservation de la culture taïwanaise. L'Université nationale Yang Ming Chiao Tung a quant à elle entraîné des versions taïwanaise et hakka de TAIDE, couplées à une interface vocale d'IA, dotant l'ordinateur de capacités d'écoute, parole, lecture et écriture en mandarin, taïwanais, hakka et anglais. [^2][^12]

L'équipe du professeur Wu Chun-hsing (吳俊興) de l'Université nationale de Kaohsiung a développé la plateforme d'application d'IA générative open source Kuwa GenAI OS, intégrant préchargés les modèles TAIDE, permettant aux développeurs d'assembler et connecter flexiblement les fonctions périphériques, les utilisateurs interagissant avec le modèle via une simple interface web. L'Académie sinique utilise TAIDE pour répondre aux questions administratives fréquentes, des entreprises privées l'emploient pour le service client intelligent. [^2][^7]

Le milieu éducatif accueille aussi TAIDE. Le projet Write AI dirigé par le professeur Tsai Tsung-han (蔡宗翰) de l'Université nationale centrale, basé sur le projet TAIDE du NSTC, a collecté des milliers de copies de notation standard du Centre des examens universitaires (CEEC), les étendant à des centaines de milliers pour l'entraînement, créant un modèle d'IA dédié à l'éducation taïwanaise. Le temps de correction d'une dissertation passe de 7 minutes à 15 secondes, les enseignants récupérant du temps pour l'enseignement différencié. [^10]

En décembre 2023, le Centre taïwanais d'évaluation de l'intelligence artificielle, sous l'égide du Ministère du développement numérique, est officiellement inauguré ; TAIDE est le premier grand modèle de langage à y être évalué. [^3]

## Les deux murs : puissance de calcul et données

Le premier mur de TAIDE est la puissance de calcul. Au début du développement, le modèle utilise « Taiwan Fir 2 » (台灣杉二號) ; ensuite, l'équipe achète 9 serveurs DGX H100, soit 72 GPU et 4,8 PF de puissance de calcul dédiés au développement de TAIDE. À partir de 2025, le NCHC reprend le projet TAIDE pour quatre ans, avec un budget de 140 millions NT$ la première année, mais les 9 serveurs H100 passent de puissance dédiée à puissance partagée plus large ; le projet TAIDE doit partager la puissance de calcul avec d'autres projets de recherche, les ressources disponibles pouvant être moindres qu'auparavant. [^4]

Le second mur est les données. L'obtention d'autorisations pour des données en chinois traditionnel n'est pas aisée, la collecte de grandes quantités de données pour l'entraînement est difficile ; TAIDE n'a toujours pas publié de version à plus grande échelle de paramètres. Le vice-doyen de la faculté d'informatique de l'Université nationale Yang Ming Chiao Tung, Wu Yi-cheng (吳毅成), admet franchement que dans le domaine de l'IA, Taïwan « manque de presque tout : matériel, expérience, budget ». [^3][^4]

La stratégie s'adapte en conséquence. TAIDE, qui visait initialement à lancer en premier un modèle de langage localisé en chinois traditionnel, réduit en 2025 sa fréquence de mise à jour, choisissant de publier de nouveaux modèles sur des versions open source à caractéristiques importantes, tout en entraînant les modèles sur des données à valeurs multiples, insistant sur la conformité aux valeurs locales diversifiées de Taïwan. Des équipes nationales comme MediaTek (聯發科) et Taiwan AI Cloud (台智雲) ont déjà publié des modèles en chinois traditionnel, et la capacité des modèles open source internationaux à traiter le chinois traditionnel ne cesse de progresser ; TAIDE ne cherche plus la vitesse mais la différence. [^4]

> **📝 Note du curateur :** Ne jugez pas TAIDE à la taille de ses paramètres. L'écart entre 7B et 175B est un écart de budget, pas de capacité. Un expert senior en IA le dit clairement : si c'est l'État qui le fait, investir deux ou trois milliards est trop peu, il en faut environ 30 milliards. L'objectif de TAIDE dès le départ est de créer le modèle qui comprend le mieux Taïwan, pas le plus grand : petit modèle, tâches spécifiques, données qui ne sortent pas du territoire, ces trois points combinés forment sa conception.

## La prochaine étape de l'IA souveraine

La suite de TAIDE dépasse déjà le modèle lui-même. Le Ministère du développement numérique construit une base de données d'entraînement pour l'IA souveraine de Taïwan, fournissant aux développeurs nationaux des corpus de haute qualité, en chinois traditionnel, selon la perspective taïwanaise, et espérant qu'ils soient adoptés par des modèles open source étrangers. Le MODA prépare également un projet de loi pour promouvoir l'innovation et l'utilisation des données, encourageant le secteur public à ouvrir ses données à la recherche en IA. [^4]

La réglementation passe du projet à la loi. Le projet de loi fondamentale sur l'intelligence artificielle du NSTC énoncé sept principes fondamentaux : développement durable, autonomie humaine, protection de la vie privée, sécurité de l'information et sûreté, transparence et explicabilité, équité et non-discrimination, responsabilité. Le 23 décembre 2025, le Yuan législatif adopte en troisième lecture la Loi fondamentale sur l'intelligence artificielle, promulguée le 14 janvier 2026, 20 articles au total, le NSTC en étant l'autorité centrale compétente. [^4][^15]

Le 27 octobre 2026, le président du NSTC, Wu Cheng-wen (吳誠文), annonce au Yuan législatif que TAIDE a connu un développement supplémentaire, incluant de nouvelles versions de modèles de langage et de modèles de comportement, prévues pour être publiées d'ici la fin de l'année et ouvertes à l'usage civil. Le MODA construit simultanément et rapidement une base de données d'IA souveraine autonome, centrée sur le chinois traditionnel et la culture propre. [^14]

_Nikkei Asia_ rapporte en juillet 2026 que Taïwan accélère le développement de ses propres modèles d'IA générative, visant à préserver les langues et la culture locales, et à réduire la dépendance aux systèmes d'IA étrangers. L'article indique que TAIDE est entraîné en combinant des données locales taïwanaises avec des modèles de base open source de Google comme Gemma. Le chercheur associé Huang Han-hsuan (黃瀚萱) de l'Institut des sciences de l'information de l'Académie sinique qualifie TAIDE de « forteresse » numérique, protégeant la langue, l'histoire et l'autonomie sociale de Taïwan. Il déclare : si l'on ne développe pas de capacités locales en IA, c'est livrer le « cerveau » de la société à l'extérieur. [^13]

En mai 2025, le modèle TAIDE rejoint le Qualcomm AI Hub ; l'équipe du professeur Tsai Tsung-han de l'Université nationale centrale a optimisé et déployé Llama3-TAIDE-LX-8B sur les plateformes Snapdragon X Elite et Snapdragon 8 Elite, avec un temps de première réponse mesuré entre 0,21 et 6,77 secondes, et un débit de 10 tokens par seconde. TAIDE sort du projet gouvernemental pour entrer dans les terminaux, ouvrant une seconde voie. [^11]

> **✦** « Nous ne pourrons peut-être pas rivaliser d'emblée avec les grands moteurs, mais avoir notre propre moteur de dialogue, c'est au moins offrir un choix à tous. » — Lee Yuh-jye, coordinateur général du projet TAIDE [^3]

Depuis le modèle 7B de juin 2023 jusqu'à aujourd'hui, TAIDE n'a pas rattrapé ChatGPT en paramètres, ses applications n'ont pas encore fleuri partout. Mais il laisse trois choses : un modèle de base en chinois traditionnel publié en open source, une cohorte de talents taïwanais en IA formés, et une proposition vérifiable. Wu Yi-cheng dit qu'après un tour de piste, le sens le plus important pour Taïwan est d'avoir fait monter d'un cran l'environnement de formation de l'IA. TAIDE n'a jamais parié sur les paramètres, mais sur le choix. Quand les Taïwanais interrogeront demain une IA, y aura-t-il une option qui répondra dans la langue de Taïwan, avec les données de Taïwan, selon les valeurs de Taïwan. [^3][^4]

## Lectures complémentaires

- [Développement de l'intelligence artificielle à Taïwan et stratégie future : le ticket d'entrée matériel est en main, où se joue la prochaine bataille](/fr/technology/artificial-intelligence-development-strategy) — La place de TAIDE dans la stratégie globale d'IA de Taïwan.
- [Laboratoire d'intelligence artificielle de Taïwan (Taiwan AI Labs)](/fr/technology/taiwan-ai-labs) — Institution de recherche à but non lucratif fondée par Ethan Tu (杜奕瑾), l'autre voie civile de construction de modèles en chinois traditionnel.
- [Industrie des semi-conducteurs](/fr/technology/taiwan-semiconductor-industry) — La base de puissance de calcul et de puces derrière TAIDE.
- [IA générative et guerre de l'information à Taïwan](/fr/society/generative-ai-and-taiwan-information-warfare) — L'autre visage de l'IA générative dans l'environnement informationnel taïwanais.
- [Site officiel de TAIDE](https://taide.tw/) — Téléchargement des modèles et historique du projet.

## Références

[^1]: [NSTC : Publication des résultats préliminaires du moteur de dialogue TAIDE, témoins de la collaboration industrie-gouvernement-académie](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — Conférence de presse sur les résultats de la première phase le 14 juin 2023, modèle 7B, quatre capacités et répartition interministérielle.

[^2]: [NSTC : TAIDE a des résultats en un an, public et privé font avancer ensemble un grand modèle de langage aux caractéristiques taïwanaises](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Conférence de résultats du 3 mai 2024, LX-7B et LX-13B, 6 000 téléchargements, Llama 3 en quatre jours et applications diversifiées.

[^3]: [CommonWealth Magazine : « Prévenir l'invasion culturelle de l'IA chinoise » — Le premier grand modèle de langage en chinois traditionnel de Taïwan, TAIDE, que peut-il faire ?](https://www.cw.com.tw/article/5129076) — Invasion culturelle, budget de plus de 200 millions, corpus de 4 millions d'articles de la CNA, Shennong TAIDE et avis d'experts.

[^4]: [iThome : Du modèle souverain à l'expansion de la puissance de calcul publique et du corpus en chinois traditionnel — La prochaine étape de la stratégie d'IA souveraine de Taïwan](https://www.ithome.com.tw/news/168121) — Budget de 200 millions, 9 serveurs H100, 180 000 téléchargements, virage stratégique et corpus souverain.

[^5]: [TechNews : Le moteur de dialogue taïwanais sortira un grand modèle d'ici la fin de l'année, posant les bases du développement commercial](https://technews.tw/2023/06/15/taide/) — Démonstration de traduction en conférence, budget de 200 à 300 millions et comparaison de paramètres 175B contre 7B.

[^6]: [Commission de l'éducation et de la culture du Yuan législatif : Situation actuelle et orientations futures de la promotion de l'intelligence artificielle (IA)](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — Rapport du NSTC au Yuan législatif sur l'avancement de TAIDE, cinq tâches comparables à ChatGPT 3.5, mode d'autorisation du 13B version recherche et planification future de version spécialisée.

[^7]: [iThome : Le NSTC publie le modèle de langage en chinois traditionnel TAIDE-LX-7B !](https://www.ithome.com.tw/news/162312) — Publication du LX-7B le 15 avril 2024, textes sous licence légale, plateforme Kuwa et cas d'application par domaine.

[^8]: [Radio Taiwan International : Résultats préliminaires du moteur de dialogue taïwanais fiable — traduction, rédaction de lettres, résumé automatique](https://www.rti.org.tw/news?uid=3&pid=59096) — Lee Yuh-jye « rattrapage en chinois », 7B pas encore utilisable par l'industrie et idée de l'encyclopédie anti-fraude.

[^9]: [CNA : Audrey Tang : Moteur d'IA TAIDE version test 11, haute utilisabilité pour la rédaction de courriels](https://www.cna.com.tw/news/aipl/202312110153.aspx) — Le 11 décembre 2023, Audrey Tang utilise la version test de TAIDE pour écrire, de la version 1 à la version 11.

[^10]: [Future Cities @ CommonWealth : De TAIDE à Write AI — Correction de dissertations de 7 minutes à 15 secondes, libérant les enseignants pour l'enseignement différencié](https://futurecity.cw.com.tw/article/3860) — Tsai Tsung-han sur EDU TAIDE et Write AI, données du CEEC et équipe de modèles.

[^11]: [Qualcomm : Les modèles TAIDE ajoutés au Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — TAIDE sur Qualcomm AI Hub, optimisation par l'équipe de l'Université nationale centrale, résultats sur plateformes Snapdragon.

[^12]: [Ubitus : Ubitus et l'Université de Tainan lancent le robot virtuel TAIDE TaiYingHui](https://ubitus.ai/taide/) — Lancement en octobre 2024 du robot d'apprentissage commun taiwanais-anglais TaiYingHui.

[^13]: [Taiwan News : Taïwan développe un modèle d'IA pour protéger la langue et la culture](https://www.taiwannews.com.tw/news/6402476) — Reportage de Nikkei Asia sur TAIDE comme forteresse numérique, Huang Han-hsuan sur le « cerveau » de la société et le modèle de base Gemma.

[^14]: [CNA : NSTC : TAIDE a progressé davantage, publication des nouveaux modèles d'ici la fin de l'année](https://www.cna.com.tw/news/aipl/202610270268.aspx) — Le 27 octobre 2026, Wu Cheng-wen annonce la publication d'ici la fin de l'année des nouveaux modèles de langage et de comportement, ouverts à l'usage civil.

[^15]: [AI Policy Tracker : La Loi fondamentale sur l'IA de Taïwan est promulguée et entre en vigueur](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — Loi fondamentale sur l'IA adoptée en troisième lecture le 23 décembre 2025, promulguée le 14 janvier 2026, NSTC comme autorité centrale compétente.

[^16]: [Site officiel de TAIDE](https://taide.stpi.niar.org.tw/) — Organe de tutelle NSTC, organe d'exécution NARLabs, projet lancé le 27 avril 2023.
