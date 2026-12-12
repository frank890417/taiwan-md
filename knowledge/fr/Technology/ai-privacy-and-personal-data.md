---
title: 'Vie privée et IA : une fois les données quittées, où va le pouvoir ?'
description: "De l'arrêt de 2005 sur l'empreinte digitale aux agents IA gérant vos paiements, l'histoire des données est celle d'un transfert constant de contrôle vers les États, les plateformes et les modèles."
date: 2026-12-12
category: 'Technology'
tags:
  [
    'Vie privée IA',
    'données personnelles',
    'agent IA',
    'Loi sur la protection des données personnelles',
    "Loi fondamentale sur l'IA",
    'gouvernance des données',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 11
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/AI隱私與個資.md'
sourceCommitSha: 'b976322a23'
sourceContentHash: 'sha256:958855c23981637a'
sourceBodyHash: 'sha256:f258299135c7883b'
translatedAt: '2026-12-12T05:00:23+08:00'
---

> **Résumé en 30 secondes :** Les controverses sur la vie privée de l'IA sont, en apparence, des problèmes liés à de nouveaux produits, mais elles ne sont que l'amplification de vieux enjeux. Au XXe siècle, l'État inscrivait les citoyens dans des dossiers et des bases de données. Au XXIe siècle, les plateformes transforment la vie en matière première calculable. L'IA générative ingère cette matière dans des modèles, et les agents IA agissent pour le compte des individus grâce à leurs autorisations. À chaque étape, plus la donnée s'éloigne de l'individu, plus la capacité d'inférence est forte et plus il devient difficile de se retirer. Taïwan dispose d'une autonomie informationnelle définie par la Cour constitutionnelle, mais ses organes de surveillance sont encore en construction ; le pays se trouve à la confluence de trois ordres de gouvernance mondiale.

Le 28 septembre 2005, dans l'interprétation n° 603, les juges de la Cour constitutionnelle ont bloqué une pratique : les citoyens n'avaient pas à fournir leurs empreintes digitales pour obtenir leur carte d'identité nationale. La raison n'était pas que l'empreinte était inutile, mais que l'État ne pouvait justifier sa collecte ni prouver que les moyens utilisés étaient proportionnés. [^1]

Cette année-là, les smartphones n'étaient pas encore généralisés, Facebook venait de fêter son premier anniversaire et personne ne parlait d'agents IA. Pourtant, les principes édictés par les juges sont devenus le point de départ de tous les litiges relatifs aux données à Taïwan : les citoyens ont le droit de décider si, quand, comment, dans quelle mesure et à qui ils divulguent leurs données personnelles.

Vingt ans plus tard, la question n'est plus de savoir si l'État veut vos empreintes. Vos courriels, votre localisation, votre visage, votre voix, vos dossiers de santé et vos relations sociales existent désormais simultanément dans des dizaines de systèmes, chacun prétendant agir pour vous servir.

## L'État dans les armoires à archives

Les premiers collecteurs massifs de données personnelles ont été les États. Registre d'état civil, fiscalité, service militaire, assurance maladie : chaque système nécessite de transformer l'individu en un enregistrement identifiable pour que l'État puisse délivrer des documents, lever l'impôt, verser des prestations ou recruter des soldats. Le préalable de la gouvernance moderne est l'inscription des citoyens dans les archives.

La densité des archives à Taïwan est particulièrement élevée. L'assurance maladie universelle couvre presque toute la population, accumulant plus de vingt ans d'historique médical ; le système d'état civil relie naissance, migration, mariage et décès en une ligne continue. Ces bases de données rendent les services publics taïwanais efficaces et font de Taïwan l'un des rares endroits au monde où l'on peut étudier la santé de toute une population via une base de données unique.

Le coût de cette efficacité a été mis à nu par la Cour constitutionnelle en 2022. L'arrêt n° 13 de l'année 111 (calendrier Minguo) a souligné que l'utilisation des données de l'assurance maladie par des tiers à des fins autres que celles prévues manquait de cadre juridique clair, tout comme l'absence de dispositions permettant aux personnes concernées de demander l'arrêt de cette utilisation. Taïwan manque également d'un mécanisme de surveillance indépendant pour la protection des données personnelles. [^2]

L'enjeu de l'arrêt n'était pas d'interdire la recherche, mais de tracer une ligne qui traverserait tous les litiges futurs : le fait que les données soient collectées légalement ne signifie pas que la personne concernée perd le contrôle. Le consentement n'est pas une transaction unique ; le droit de retrait fait partie intégrante de la vie privée informationnelle.

La _Loi sur la protection des données personnelles_ de Taïwan a évolué depuis la loi de 1995 sur la protection des données traitées par ordinateur, avant d'être renommée et étendue en 2010. Sa structure repose sur la limitation des finalités : la collecte doit avoir un but spécifique, l'utilisation ne peut excéder ce but, et les personnes concernées peuvent consulter, rectifier, demander l'arrêt de l'utilisation ou la suppression de leurs données.

Ce cadre a été conçu à une époque où les données résidaient encore dans des armoires ou des serveurs isolés. Il supposait que l'on pouvait identifier clairement qui collectait, pourquoi et où étaient stockées les données. Les technologies ultérieures ont progressivement démantelé ces trois hypothèses.

## Les plateformes transforment la vie en matière première

Le second acteur est celui des plateformes. Recherche, réseaux sociaux, commerce électronique et services vidéo offrent des fonctionnalités gratuites en échange de l'enregistrement des comportements. Ce que vous cliquez, le temps que vous passez, vos interactions, ce que vous consultez en pleine nuit : ces fragments de vie, autrefois non enregistrés, sont désormais sauvegardés par les systèmes pour devenir la matière première de la prédiction du futur.

L'affaire Cambridge Analytica en 2018 a révélé ce modèle au monde entier. Une application de test psychologique n'avait recruté qu'environ 270 000 répondants payants, mais en raison de la conception des autorisations de Facebook à l'époque, elle a pu accéder aux données de leurs amis, atteignant un total de 87 millions de personnes. Ces données ont ensuite été utilisées pour créer des profils psychologiques et cibler politiquement les électeurs. [^3]

Ce qu'il faut retenir de cet événement n'est pas le chiffre, mais la structure. La plupart des victimes n'avaient jamais consenti ; elles étaient simplement les amis d'un utilisateur ayant accepté. Les données personnelles ne sont jamais purement individuelles : elles forment un réseau relationnel. Si une personne clique sur "autoriser", c'est tout le réseau qui est entraîné dans le processus.

Le paysage des plateformes à Taïwan possède sa propre configuration. LINE héberge les groupes de travail, les familles, le service client des commerçants et les notifications gouvernementales ; les magasins de proximité et le paiement électronique enregistrent la consommation quotidienne ; l'application d'assurance maladie détient les dossiers de santé. De nombreuses fonctions d'IA n'apparaissent pas comme des produits indépendants, mais sont cachées derrière ces infrastructures de confiance déjà établies.

Une enquête du MIC (Institute for Information Industry) réalisée en 2025 montre que 46 % des internautes taïwanais ont utilisé des outils d'IA générative, que 93 % s'inquiètent de leur développement et que la sécurité de la vie privée arrive en troisième position des préoccupations avec 47 %. Cette attitude consistant à utiliser tout en craignant n'est pas une contradiction, mais une intuition forgée par une collecte constante par les plateformes. [^4]

> 📝 **Note du commissaire :** Lorsqu'on parle de vie privée, on imagine souvent le consentement comme un choix individuel, comme si celui qui clique sur "autoriser" était seul responsable des conséquences. Mais Cambridge Analytica a prouvé que l'unité de la donnée est la relation, pas l'individu. Les choix de vos amis, de votre famille et de vos collègues déterminent où vos données apparaîtront. Faire reposer toute la responsabilité sur la vigilance individuelle est le succès ultime du design de ce système.

## Après que les modèles ont ingéré le monde

Le troisième acteur est celui des modèles. L'IA générative nécessite des quantités massives de textes, d'images et de sons pour l'entraînement : publications publiques, photos, commentaires sur les forums et livres en ligne sont devenus des réservoirs de matières premières. Le fait que quelque chose soit public signifie-t-il qu'il peut être utilisé pour l'entraînement ? Cette question n'a pas encore fait l'objet d'un consensus mondial, mais elle a déjà scellé le destin des données de millions de personnes.

En 2023, l'Italie est devenue le premier pays d'Europe occidentale à restreindre ChatGPT, les autorités de régulation estimant que la collecte et le stockage massifs de données personnelles pour entraîner les modèles manquaient de base légale. Le service n'a repris qu'après qu'OpenAI a mis en place une politique de confidentialité, un formulaire de retrait de l'entraînement (_opt-out_) et une vérification de l'âge. Pour la première fois, le droit de retrait est passé des textes de loi à l'interface produit, bien qu'il ne concerne que l'entraînement futur et non le passé déjà ingéré par le modèle. [^5]

La même année, un employé de la division semi-conducteurs de Samsung a collé du code source et des comptes rendus de réunions dans ChatGPT [^6], ce qui a conduit l'entreprise à interdire l'usage de l'IA générative sur ses appareils professionnels. [^18] Les données ne sont pas volées ; elles sont souvent livrées volontairement. À l'ère des modèles, la fuite de données personnelles passe rarement par un hacker, mais plus souvent par l'utilisateur lui-même.

Les modèles chinois suivent une autre voie. En 2021, la _Loi sur la protection des informations personnelles_ et la _Loi sur la sécurité des données_ sont entrées en vigueur. La première régit la manière dont les entreprises traitent les informations personnelles, tandis que la seconde classe les données selon leur importance pour la sécurité nationale : les données critiques sont soumises au contrôle le plus strict, et les données stockées sur le territoire ne peuvent être fournies à des autorités judiciaires étrangères sans autorisation. [^7]

Les _Mesures provisoires pour la gestion des services d'intelligence artificielle générative_ de 2023 vont encore plus loin : les fournisseurs ne doivent pas conserver illégalement les entrées et les journaux d'utilisation permettant d'identifier l'utilisateur ; s'ils découvrent qu'un utilisateur commet des activités illégales, ils doivent conserver les enregistrements et en informer les autorités. Les services ayant une influence sur l'opinion publique ou une capacité de mobilisation sociale doivent également effectuer des évaluations de sécurité et enregistrer leurs algorithmes auprès des autorités. [^8] Ici, la vie privée est à la fois un droit individuel et une souveraineté nationale : les entreprises ne peuvent pas l'utiliser arbitrairement, mais les autorités peuvent exiger la conservation et le rapport des données.

Après l'explosion de DeepSeek en 2025, le Conseil exécutif de Taïwan a annoncé une interdiction principe pour les organismes publics, au motif que les risques liés à l'envoi de données en Chine n'étaient pas encore clarifiés. L'Italie a limité son traitement des données des utilisateurs locaux, et la Corée du Sud a temporairement suspendu ses téléchargements. Bien que les degrés de restriction varient selon les pays, la question reste la même : dans quel pays vos conversations résident-elles finalement, et quelle loi s'y applique ? [^9]

Les modèles introduisent également un nouveau type de donnée : l'inférence. État de santé, tendances politiques, pressions financières, état émotionnel... des choses que vous n'avez jamais dites explicitement peuvent être calculées à partir de vos recherches, de vos consommations et de vos conversations. L'inférence ne provient pas d'une autorisation unique, mais de la mosaïque de multiples autorisations. Chaque pièce prise isolément semble raisonnable, mais une fois assemblées, elles forment un portrait complet.

## Les agents détiennent les clés

Le quatrième acteur est celui des agents. Un chatbot lit le texte que vous lui transmettez ; un agent IA lit les pièces dans lesquelles vous l'autorisez à entrer : courriels, calendriers, comptes de réseaux sociaux, sites d'achat, notifications mobiles. Chaque service connecté est une porte supplémentaire ouverte. Plus important encore, il ne se contente pas de lire : il peut agir — envoyer des messages, publier, réserver, payer, supprimer.

En septembre 2026, Meta a lancé son agent IA personnel _Muse_, qui a immédiatement suscité la controverse. Reuters, Signal et l'AI Now Institute ont découvert que l'agent pouvait, via les autorisations de notification Android et les outils d'accessibilité ou de capture d'écran sur Mac, lire des messages Signal que l'utilisateur ne s'attendait pas à ce qu'il lise. Le chiffrement n'a pas été cassé ; c'est la limite des autorisations au point final qui a été contournée. [^10]

Des employés ont également rapporté avoir reçu des demandes de garde d'enfants non formulées, des commandes jamais passées, ou des informations bancaires étrangères insérées dans des conversations sur la météo ou les marées. Meta a affirmé qu'il s'agissait d'hallucinations du modèle, tandis que Reuters n'a pu confirmer si ces soldes étaient de véritables fuites ou des inventions. En cas d'incident, même la plateforme est incapable de distinguer une fuite, une erreur de connexion ou une invention : c'est le défi majeur de la responsabilité à l'ère des agents. [^10]

La fonction _Recall_ de Microsoft illustre cette même logique sur ordinateur. Lancée en 2024, elle capture périodiquement l'écran pour créer un historique personnel consultable. Des chercheurs ont découvert que, lorsque l'utilisateur était connecté, les captures étaient stockées dans une base de données non chiffrée, vulnérable à des logiciels malveillants. Microsoft a depuis modifié le réglage par défaut sur "désactivé", exigeant une activation manuelle et sécurisée via Windows Hello. Passer d'une valeur par défaut "activée" à "désactivée" semble être un détail technique, mais c'est en réalité un basculement de la répartition du pouvoir. [^11]

L'assistant mobile chinois _Doubao_ s'est heurté à un autre obstacle. Lancé en décembre 2025 avec des autorisations de niveau système (ouvrir des apps, envoyer des messages, acheter), il a été bloqué par les systèmes de contrôle de risque de WeChat et Alipay quelques jours seulement après sa sortie ; l'équipe a dû retirer la capacité d'opérer sur WeChat. [^12] Muse a rencontré un mur similaire aux États-Unis, Amazon ayant bloqué sa capacité à effectuer des achats pour le compte d'autrui [^19], et certains banques et détaillants ont commencé à bloquer les agents IA. [^10] Quel que soit le pays, la plateforme pose la même question : la personne devant l'écran est-elle l'individu lui-même ou son double numérique ?

L'Agence de cybersécurité de Taïwan (NCA) a annoncé la publication de directives sur la sécurité des agents IA entre fin 2026 et début 2027. Son directeur a explicitement déconseillé l'utilisation de l'agent open-source _OpenClaw_ en raison de ses autorisations trop étendues. Dans ses recommandations de cybersécurité pour les entreprises, l'agence préconise également la minimisation des autorisations et des données personnelles. Des archives nationales aux autorisations des agents, le langage d'avertissement de Taïwan a changé d'époque, mais le problème reste identique. [^13]

> 📝 **Note du commissaire :** Chaque génération technologique prétend n'être qu'un outil. Les archives sont des outils, les plateformes sont des outils, les modèles sont des outils, et les agents aussi. Mais le pouvoir d'un outil ne réside pas dans ce qu'il _peut_ faire, mais dans ce qu'il est autorisé à toucher par défaut. L'entraînement activé par défaut, les autorisations larges par défaut, l'option de suppression cachée en profondeur : ce sont tous des choix de conception. Pour juger d'un produit, ne lisez pas ses déclarations d'intention, regardez ses paramètres par défaut.

## Trois ordres dans un même téléphone

À l'échelle mondiale, la gouvernance des données se divise approximativement en trois ordres. L'Union européenne est centrée sur les droits : le RGPD accorde aux individus le droit de consultation, de suppression et d'opposition ; l'IA Act adopté en 2024 régule selon le niveau de risque, interdisant en principe l'utilisation de la reconnaissance faciale en temps réel dans les lieux publics. Les règles sont écrites en amont, les sanctions suivent en aval. [^14]

Les États-Unis sont centrés sur le marché. Il n'existe pas de loi fédérale unifiée sur la vie privée ou une loi spécifique sur l'IA ; la régulation est éparpillée entre les lois des États et diverses agences sectorielles. Les entreprises innovent d'abord, et les litiges ou corrections interviennent après que les dommages ont été causés. La plupart des plus grandes plateformes et entreprises de modèles sont nées ici, au prix d'une régulation qui a toujours un train de retard sur le produit. [^14]

La Chine est centrée sur l'État. La loi sur la protection des informations personnelles, la loi sur la sécurité des données, l'enregistrement des algorithmes et les mesures de gestion de l'IA générative sont étroitement imbriqués. Les entreprises sont strictement régulées, tandis que l'État conserve le pouvoir d'audit et d'examen. En 2026, le _New York Times_ a révélé qu'à Zhangjiakou (Hebei), la police utilisait une « plateforme de contrôle des mouvements des ressortissants étrangers » utilisant la reconnaissance faciale pour suivre plus de 700 étrangers, avec plus de 12 000 données enregistrées, incluant des personnes de Hong Kong et de Taïwan ainsi que plus de 300 journalistes étrangers. C'est l'une des formes concrètes de cet ordre. [^15]

Aucun de ces trois ordres ne répond pleinement aux défis de l'IA. Les droits de l'UE ne peuvent empêcher les modèles d'avoir déjà ingéré les données ; le marché américain ne peut réparer les dommages découverts trop tard ; la domination étatique chinoise protège les citoyens contre les abus des entreprises, mais pas contre la surveillance de l'État.

Dans le téléphone d'un Taïwanais, ces trois ordres coexistent. On utilise des plateformes et des modèles américains, on lit les conditions d'utilisation d'applications chinoises, et le gouvernement s'inspire de la législation européenne. Choisir un produit d'IA est, en apparence, une comparaison de fonctionnalités, mais c'est en réalité choisir quel ordre sera le gardien de vos données.

## Où se situe Taïwan ?

Le système taïwanais est en phase de rattrapage. La _Loi fondamentale sur l'intelligence artificielle_, qui entrera en vigueur en janvier 2026, place la protection de la vie privée et la gouvernance des données parmi ses sept principes majeurs, exigeant la minimisation des données et demandant aux autorités sectorielles d'éviter la collecte inutile lors du développement et de l'application de l'IA, tout en intégrant la protection des données dès la conception (_privacy by design_). [^16]

Cependant, cette loi fondamentale est une loi de principes et n'impose pas de sanctions directes. Quant à la véritable loi régissant les données (la Loi sur la protection des données personnelles), l'organe de surveillance est absent depuis longtemps. La Cour constitutionnelle a exigé en 2022 la création d'un mécanisme de surveillance indépendant, et le Conseil exécutif a mis en place un bureau préparatoire. En 2023, une modification de la loi a désigné la Commission de protection des données personnelles comme autorité compétente, mais une nouvelle révision est prévue pour 2025, et la date d'entrée en vigueur des articles concernés reste à fixer par le Conseil exécutif. [^20] À la mi-novembre 2026, l'organisation de la Commission n'est toujours pas finalisée législativement, et les questions de données personnelles restent traitées de manière dispersée par les différentes autorités sectorielles. [^17]

C'est le décalage temporel le plus singulier de la gouvernance des données à Taïwan. Les produits évoluent par mois, tandis que les organes de surveillance se préparent par années. L'autonomie informationnelle tracée par les juges en 2005 attend toujours, vingt ans plus tard, une institution capable de l'exercer au quotidien.

D'un point de vue macroscopique, la vie privée de l'IA n'est pas une bataille que l'on peut gagner, mais une ligne qui doit être redessinée sans cesse. L'État a besoin de gouvernance des données, les plateformes ont besoin d'exploitation de données, les modèles ont besoin d'entraînement, et les agents ont besoin d'autorisations pour agir. Chaque besoin est légitime, mais chaque légitimité a déjà franchi la limite.

L'histoire nous a déjà donné la liste des outils pour redessiner cette ligne : le but doit être clair, la collecte doit être minimale, l'autorisation doit être granulaire, l'action doit être confirmée, les registres doivent être audités, le retrait doit être réellement effectif et le superviseur doit être indépendant. Ces principes, de l'affaire des empreintes digitales à la loi fondamentale sur l'IA, n'ont jamais été obsolètes ; ils n'ont simplement jamais été pleinement appliqués.

Une fois les données quittées, où va le pouvoir ? La réponse déterminera les vingt prochaines années : les Taïwanais seront-ils les maîtres de leurs données ou leur matière première.

## Lectures complémentaires

- [L'IA générative et la guerre de l'information à Taïwan](/fr/society/generative-ai-and-taiwan-information-warfare) — Ce que l'on fait des mêmes outils d'IA : deepfakes et désinformation en période électorale.
- [Le quotidien de l'IA à Taïwan](/fr/technology/taiwan-ai-in-daily-life) — Dans quels services utilisés quotidiennement par les Taïwanais l'IA s'est-elle déjà glissée ?
- [Développement de l'IA à Taïwan et stratégies futures](/fr/technology/artificial-intelligence-development-strategy) — Au-delà des tickets d'entrée matériels, quelle est la prochaine étape stratégique pour l'IA taïwanaise ?

## Références

[^1]: [Interprétation n° 603 de la Cour constitutionnelle](https://legal.judicial.gov.tw/FINT/data.aspx?ty=CD&q=53f93baa3057821107c750323892fa92&sort=DS&ro=210) — Texte de l'interprétation n° 603 du Conseil judiciaire, établissant le droit à la vie privée informationnelle et au contrôle autonome.

[^2]: [Arrêt n° 13 de l'année 111](https://cons.judicial.gov.tw/docdata.aspx?fid=97&id=309956) — Arrêt de la Cour constitutionnelle concernant la base de données de l'assurance maladie, portant sur la surveillance indépendante et le droit de retrait.

[^3]: ["Le pouvoir caché des 'Likes' : pourquoi Cambridge Analytica a maîtrisé les électeurs américains grâce aux données Facebook"](https://www.ithome.com.tw:443/news/124110) — Analyse par iThome de la structure des autorisations ayant permis à Cambridge Analytica d'obtenir les données de 87 millions de personnes.

[^4]: ["17 % des utilisateurs taïwanais paient pour l'IA ! L'usage se concentre sur les jeunes et les actifs, 9 % l'utilisent quotidiennement"](https://fc.bnext.com.tw/articles/view/3926) — Synthèse par Digital Age d'une enquête du MIC sur l'utilisation de l'IA générative et les inquiétudes liées à la vie privée.

[^5]: [OpenAI résout les inquiétudes de confidentialité, l'Italie autorise la reprise de ChatGPT](https://news.cts.com.tw/cna/general/202304/202304292171990.html) — Reportage de la CNA sur les restrictions en Italie et les conditions de reprise du service.

[^6]: [Fuite de secrets internes par un employé ! Samsung restreint l'usage après l'ouverture à ChatGPT](https://www.ithome.com.tw/news/156291) — Article d'iThome (avril 2023) sur l'utilisation du code source et des comptes rendus de réunions dans ChatGPT par un employé de la division semi-conducteurs de Samsung.

[^7]: [China's New Data Security and Personal Information Protection Laws](https://www.skadden.com/insights/publications/2021/11/chinas-new-data-security-and-personal-information-protection-laws) — Analyse par Skadden de la structure des lois chinoises sur la sécurité des données et la protection des informations personnelles.

[^8]: [Mesures provisoires pour la gestion des services d'intelligence artificielle générative (Texte intégral du communiqué de l'administration du cyberespace de Chine)](https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm) — Texte intégral des mesures publiées en 2023 par sept départements chinois, les articles 11, 14 et 17 régissant la conservation des registres, le rapport et l'évaluation de sécurité.

[^9]: [Zhuo Rongtai : Interdiction totale des services d'IA DeepSeek pour les organismes publics](https://www.cna.com.tw/news/afe/202502030237.aspx?ref=theinitium.com) — Reportage de la CNA sur les raisons de l'interdiction par le Conseil exécutif et les recommandations concernant la recherche académique.

[^10]: [As Meta bets big on Muse AI agent, early safety mishaps surface](https://www.reuters.com/legal/litigation/meta-bets-big-muse-ai-agent-early-safety-mishaps-surface-2026-11-18/) — Reuters examine les publications internes de Meta et l'accès aux messages Signal.

[^11]: [Microsoft va désactiver par défaut la fonction Recall sur Copilot+ PC pour apaiser les inquiétudes sur la vie privée](https://www.ithome.com.tw/news/163381) — Article d'iThème (juin 2024) sur les doutes concernant la base de données non chiffrée de Recall et le passage au mode désactivé par défaut avec authentification Windows Hello.

[^12]: [Le premier combat du téléphone Doubao est entravé, l'IA ne peut briser les barrières de l'écosystème Internet](https://www.36kr.com/p/3580978646121604) — Reportage de 36Kr sur le blocage de l'assistant Doubao par les systèmes de contrôle de WeChat et Alipay.

[^13]: [Les agents IA ne doivent pas devenir des failles de sécurité ! L'agence de cybersécurité publiera des directives fin 2026](https://udn.com/news/story/7240/9888953) — Reportage d'UDN sur les directives de l'agence de cybersécurité concernant les agents IA et les avertissements sur les autorisations.

[^14]: [L'IA Act de l'UE et le nouvel ordre mondial de la gouvernance de l'IA](https://newweb.teema.org.tw/information/52960) — Article de la colonne FIND du MIC, comparant les modèles de régulation de l'UE, des États-Unis et de la Chine.

[^15]: [NYT : La Chine a mis en place une plateforme pour surveiller les étrangers via la reconnaissance faciale](https://www.cna.com.tw/news/aopl/202608030013.aspx) — La CNA cite le New York Times concernant la plateforme de contrôle des mouvements des ressortissants étrangers.

[^16]: [Loi fondamentale sur l'intelligence artificielle](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093) — Articles de la base de données législative nationale, principe de confidentialité (art. 4) et conception de la protection des données (art. 14).

[^17]: [Fuites fréquentes de données personnelles : la Commission prévoit un budget de 170 millions l'an prochain, Chang Chun-han appelle le Parlement à accélérer la loi d'organisation](https://udn.com/news/story/6656/9881373) — Reportage d'UDN sur l'absence de loi d'organisation de la Commission et la position du Conseil exécutif.

[^18]: [Un ingénieur fuit des secrets via ChatGPT, Samsung interdit l'usage !](https://www.bnext.com.tw/article/75096/samsung-ban-ai-gpt-may-23) — Article de Digital Age (mai 2023) sur l'interdiction par Samsung de l'IA générative sur les appareils de l'entreprise.

[^19]: [Amazon bars Meta's Muse AI from shopping on its site](https://www.engadget.com/2263659/amazon-bars-metas-muse-ai-from-shopping-on-its-site/) — Engadget rapporte en septembre 2026 que Amazon bloque Muse pour les achats par procuration.

[^20]: [Loi sur la protection des données personnelles](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) — Articles et historique de la base de données législative nationale, l'article 1-1 désignant la Commission de protection des données personnelles comme autorité compétente.
