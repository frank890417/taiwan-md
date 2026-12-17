---
title: "La Montagne Sacrée de la Nation : du rôle de la chaîne centrale face aux typhons à l'ascension de TSMC"
description: "Initialement un surnom pour la chaîne centrale de Taïwan, le terme « Montagne Sacrée de la Nation » a été transféré à TSMC vers 2020. Avec une part de marché de 71 % en 2025, ce titre soulève des débats sur le « bouclier de silicium » et l'impact des usines à l'étranger."
date: 2026-12-13
category: 'Technology'
tags:
  [
    'Montagne Sacrée de la Nation',
    'TSMC',
    'Bouclier de silicium',
    'semi-conducteurs',
    'Morris Chang',
    'Tsai Ing-wen',
    'Chips Act',
    'géopolitique',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md Contributors'
difficulty: 3
readingTime: 16
featured: false
lastVerified: 2026-12-13
curation: 'incubating'
lastHumanReview: false
image: '/article-images/technology/tsmc-fab18-tainan-2025.webp'
imageCredit: '4300streetcar / Wikimedia Commons'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Trucks_entering_and_leaving_TSMC_Fab_18_May_2025.jpg'
rationale:
  why_this_hook: '護國神山先是中央山脈擋颱風的民間暱稱，2020 年前後搬到一家公司頭上。一個地形詞變成國安詞，恰好裝下台灣把經濟命脈、安全焦慮與集體自尊壓在同一家企業身上的全部矛盾，站上已有台積電與半導體產業專文，缺的正是這個詞本身的傳記。'
  whats_excluded: '不重寫台積電公司史與製程技術細節，不做股價預測與投資建議，不把矽盾寫成已被證明的安全保證，也不逐一盤點每個自稱下一座護國神山的產業口號。這些分別屬於站上既有專文、財經分析與政策宣傳。'
  where_it_hedges: '護國神山指台積電的確切首用者與首用日期查無單一可信出處，本文只寫 2020 至 2021 年財經出版與新聞已普遍使用，市占數字分開標明 TrendForce 的晶圓代工營收口徑與先進製程產能口徑，不混用，矽盾效果無法實證，護國與懷璧其罪兩說並列具名。'
  whos_pushing_back: '張忠謀本人公開不認同矽盾說，認為中國高層未必這樣想，主張海外設廠稀釋保護的人與主張核心留台即可的人互相反駁，把每個新興產業都封為下一座護國神山的政策語言，也被質疑是詞彙通貨膨脹。'
translatedFrom: 'Technology/護國神山.md'
sourceCommitSha: '730b698a82'
sourceContentHash: 'sha256:476f2cb5af180246'
sourceBodyHash: 'sha256:61803a6ead464aff'
translatedAt: '2026-12-18T00:49:27+08:00'
---

> **Aperçu en 30 secondes :** La « Montagne Sacrée de la Nation » désignait à l'origine la chaîne centrale (_Zhongyang Shanmai_), qui bloque les typhons venant de l'est pour protéger la partie ouest. Vers 2020, ce titre a été transféré à TSMC en raison de ses chiffres : TrendForce estime sa part de marché dans la fonderie de semi-conducteurs à 71,0 % au troisième trimestre 2025. Le concept de « bouclier de silicium » (_silicon shield_) existait déjà dans le monde anglophone (notamment via Craig Addison en 2001), et Tsai Ing-wen l'a utilisé personnellement dans _Foreign Affairs_ en 2021. Cependant, Morris Chang lui-même ne souscrit pas pleinement au concept de bouclier de silicium. Entre les usines à l'étranger, les factures d'eau et d'électricité, et la quête d'une « prochaine » montagne sacrée, ce terme oscille entre éloge, anxiété et controverse. [^5][^6][^8]

```tw-stat
71,0 % | Part de marché de TSMC dans la fonderie | T3 2025, selon les revenus de TrendForce
69,9 % | Part de marché annuelle de TSMC en 2025 | Selon les revenus de TrendForce
69 % | Processus avancés (<7 nm) dans le CA de TSMC | Rapport annuel 2024 de TSMC
NT$ 5 315,1 milliards | Valeur de l'industrie IC taïwanaise en 2024 | Statistiques de l'ITRI (International Institute of Industrial Science)
Sources : TrendForce via Taipei Times, rapport annuel 2024 de TSMC, NSC citant l'ITRI
```

Les soirs d'alerte aux typhons, les présentateurs de journaux à Taïwan disent souvent la même chose : « La Montagne Sacrée de la Nation bloquera le passage ». Cette montagne est la chaîne centrale ; lorsque les typhons progressent de l'océan Pacifique vers l'ouest et percutent ces crêtes de 3 000 mètres, les circulations de basse couche sont déchirées par le relief, épargnant ainsi les plaines densément peuplées de l'ouest. L'expert météorologique Zheng Ming-dian a expliqué à plusieurs reprises que la chaîne centrale modifie considérablement l'intensité et la trajectoire des typhons, bien que la zone et la méthode de protection varient selon la provenance du typhon ; l'énergie ne disparaît pas, elle se transforme souvent en précipitations extrêmes sur le versant au vent. L'expression « Montagne Sacrée de la Nation » était d'abord une marque de gratitude des Taïwanais envers leur relief, teintée d'une pointe d'autodérision : elle bloque le vent, mais pas la pluie. [^1]

Vers 2020, ce titre a changé de propriétaire. Dans les actualités financières, les débats politiques et les discours présidentiels, la Montagne Sacrée n'est plus un relief, mais une entreprise. Les usines de TSMC sont majoritairement construites sur les terrains plats des parcs scientifiques, et aucune ne se trouve au sommet d'une montagne. Appeler une entreprise une « montagne », c'est transposer l'imaginaire géographique à l'industrie : une montagne ne déménage pas, elle se dresse entre l'ennemi et le foyer, elle mérite d'être vénérée et respectée par la nation. Le géographe de l'Université nationale de Taïwan (NTU), Xu Jin-yu, note que si le terme désignait initialement la protection contre les typhons, son application à TSMC est paradoxale : le capital est mobile, alors que la montagne est perçue comme immuable. Toute la tension du terme réside dans ce contraste. [^19]

## L'année où l'action a franchi les 600 NT$, le terme entre dans la presse financière

Il n'existe pas d'inventeur unique pour l'usage de « Montagne Sacrée de la Nation » désignant TSMC. Le terme semble avoir été forgé collectivement par le milieu financier lors de la hausse des cours en 2020. En novembre 2020, le gestionnaire de fonds Que You-shang publie _Les révélations sur l'action à croissance lente : TSMC_, où il décrit TSMC comme une opportunité incontournable. Lors de la recommandation de ce livre par le service d'eau, il était également mentionné que TSMC était devenue la « Montagne Sacrée ». En janvier 2021, alors que l'action dépassait les 625 NT$, la présentatrice financière Zhu Chu-wen notait dans ses carnets qu'il n'était pas surprenant que TSMC devienne cette montagne sacrée face à l'envolée des cours. Ces exemples montrent qu'à la fin de 2020, le terme ne nécessitait plus d'explication dans le langage économique. [^2][^3]

La même année, le mot est passé du marché boursier au récit national. En décembre 2021, la Cour suprême a invité Morris Chang à prononcer un discours sur l'importance de préserver l'avantage semi-conducteur de Taïwan ; les comptes rendus mentionnent une question posée sur place : « Taïwan pourra-t-elle avoir une autre Montagne Sacrée ? ». La réponse de Morris Chang a défini le terme : si la définition repose sur l'importance mondiale, une part de marché élevée et des années d'efforts, alors en trouver une seconde sera difficile. Il a également rappelé que Samsung Electronics en Corée du Sud est déjà un concurrent redoutable. Le fondateur a ainsi fixé trois conditions : importance mondiale, haute part de marché et accumulation sur le long terme. Depuis, tous les débats sur la « prochaine » montagne tournent autour de ces critères. [^4]

Il est notable que dans ce discours, Morris Chang parlait de définitions et de difficultés, et non de célébration. Si le terme est un éloge dans le langage populaire, il a été déconstruit en conditions par son fondateur. Ce décalage traverse la seconde partie de vie du mot : plus les gens l'utilisent pour se rassurer, plus ceux qui dirigent l'entreprise rappellent qu'il n'y a aucune garantie.

> 📝 **Note du commissaire** : L'absence d'un premier utilisateur identifiable pour ce terme est un fait en soi. Le surnom de la chaîne centrale vient du peuple, tout comme celui de TSMC issu du marché ; aucun communiqué gouvernemental ou d'entreprise n'a officialisé ce nom. Qu'un vocabulaire de sécurité nationale soit forgé par les cours de bourse avant d'être repris par le président et les universitaires montre que l'imaginaire sécuritaire de Taïwan passe d'abord par le marché avant d'intégrer le langage politique.

## En 2001, un livre anglais place le « bouclier » devant la « montagne »

Le monde anglophone possède un équivalent plus ancien : le _silicon shield_ (bouclier de silicium). Une thèse de master de l'Institut de sciences politiques de la NTU souligne que le journaliste Craig Addison a publié en 2001 _Silicon Shield: Taiwan's Protection Against Chinese Attack_. Il y soutenait que l'irremplaçabilité de Taïwan dans la chaîne d'approvisionnement mondiale est en soi une dissuasion contre une attaque militaire chinoise, car détruire la capacité de production taïwanaise nuirait gravement à l'économie des alliés comme des ennemis. À l'époque, TSMC n'avait pas encore sa part de marché actuelle ; le bouclier de silicium était une théorie qui a ensuite été rattrapée par les chiffres. [^5]

En novembre 2021, la présidente Tsai Ing-wen a publié un article dans _Foreign Affairs_, intégrant le bouclier de silicium au discours officiel de Taïwan. Elle y écrit que l'industrie des semi-conducteurs est une « montagne sacrée » (bouclier de silicium) permettant à Taïwan de se protéger et de protéger les autres contre les tentatives de régimes autoritaires de perturber les chaînes d'approvisionnement mondiales. Le Bureau des affaires chinois (MAC) a republié l'intégralité de l'article, et des commentaires du King's College London ont souligné qu'il s'agissait de la première fois qu'une présidente taïwanaise mentionnait explicitement le bouclier de silicium dans une publication internationale. Le concept est passé d'un livre de 2001 à un article signé par la présidente vingt ans plus tard. [^6][^7]

La « Montagne Sacrée » et le « Bouclier de Silicium » parlent de la même chose, mais avec des tons différents. Le bouclier est un langage stratégique destiné à Washington et au lecteur international, mettant l'accent sur la chaîne d'approvisionnement et la dissuasion. La montagne est un langage populaire, destiné aux Taïwanais eux-mêmes, empreint de mémoire géographique et d'une certaine révérence quasi religieuse. L'un prouve à l'extérieur que Taïwan est indispensable ; l'autre rassure à l'intérieur sur le fait que Taïwan ne sera pas abandonnée. Leur convergence en 2021 n'est pas un hasard : cette année-là, face à la pénurie mondiale de puces, le ministre allemand de l'Économie écrivait pour demander l'aide de Taïwan pour les puces automobiles, marquant la première fois que Taïwan réalisait que son calendrier de production pouvait influencer des ministres de grandes puissances.

```tw-timeline
2001 | Craig Addison publie Silicon Shield | Origine écrite du concept de bouclier de silicium
2020 | La presse financière nomme TSMC Montagne Sacrée | Publication de Que You-shang, "Les révélations sur TSMC"
2021 | Tsai Ing-wen utilise le terme dans Foreign Affairs | Le bouclier de silicium entre dans le discours présidentiel
2021 | Morris Chang définit les 3 conditions de la Montagne Sacrée | Importance mondiale, part de marché, long terme
2024 | L'investissement de TSMC en Arizona passe à 65 milliards USD | Subventions du Chips Act US jusqu'à 6,6 milliards USD
2025 | Part de marché de TSMC dans la fonderie : 71,0 % | Statistiques T3 de TrendForce
Sources : Thèses NTU, MAC, Cour suprême, AFP via TechXplore, Taipei Times citant TrendForce
```

## Les chiffres qui soutiennent la montagne : près de 70 % de part de marché

La « Montagne Sacrée » n'est pas qu'une figure de style ; elle repose sur des chiffres vérifiables, bien que l'utilisation de différentes méthodes de calcul puisse donner l'impression que la montagne est plus haute qu'elle ne l'est réellement. La première méthode est la part de marché en revenus de fonderie. Selon TrendForce, au troisième trimestre 2025, la part mondiale de TSMC dans la fonderie de semi-conducteurs a atteint 71,0 %, dépassant pour la première fois les 70 %. Pour l'ensemble de l'année 2025, sa part est de 69,9 %, avec un chiffre d'affaires de 122,54 milliards USD. C'est le socle le plus solide de cette montagne. [^8]

La deuxième méthode concerne la structure des revenus de TSMC elle-même. Le rapport annuel 2024 de TSMC indique un chiffre d'affaires consolidé de 2 894,3 milliards NT$, où les processus avancés de moins de 7 nm représentent 69 % des revenus de fonderie (dont le 3 nm représente 18 %). L'entreprise a fabriqué 11 878 types de produits pour 522 clients. Le fait que les procédés avancés pèsent près de 70 % signifie que la valeur de l'entreprise est concentrée sur des nœuds technologiques que les autres ne peuvent pas réaliser ou font mal, ce qui constitue précisément l'irremplaçabilité requise par le concept de bouclier de silicium. [^9]

La troisième méthode concerne l'échelle de l'industrie entière. Selon l'ITRI, la valeur de l'industrie IC taïwanaise en 2024 était de 5 315,1 milliards NT$, soit une hausse de 22,4 %. La fabrication IC représentait 3 419,5 milliards NT$. Le NSC cite ces mêmes statistiques pour indiquer que Taïwan est première mondiale en capacité de fonderie et d'encapsulation/test, et deuxième en conception IC. Plus de 70 % des puces mondiales de moins de 10 nm proviennent de Taïwan, et ce chiffre grimpe à 90 % pour celles de moins de 5 nm. Il faut distinguer : les 70-90 % concernent la distribution géographique des capacités de production avancée, tandis que les 71,0 % concernent la part de marché en revenus de fonderie. Les deux chiffres sont massifs, mais ne mesurent pas la même chose. [^10]

![Extérieur de l'usine 18 de TSMC au parc scientifique du sud et camions de livraison](/article-images/technology/tsmc-fab18-tainan-2025.webp)

_Usine 18 de TSMC dans le parc scientifique du Sud (Tainan), mai 2025. L'usine 18 est une base de production pour les procédés 5 nm et 3 nm ; TSMC y a annoncé la production de masse du 3 nm en 2022. Photo : 4300streetcar, CC BY 4.0, Wikimedia Commons, [page du fichier](https://commons.wikimedia.org/wiki/File:Trucks_entering_and_leaving_TSMC_Fab_18_May_2025.jpg)._

En superposant ces trois perspectives, l'image de la Montagne Sacrée devient complète : une entreprise capte 70 % des revenus mondiaux de fonderie, ses propres revenus dépendent à 70 % des procédés avancés, et 90 % des capacités les plus avancées au monde se trouvent à Taïwan. Si un seul maillon rompt, les chaînes d'approvisionnement des téléphones, des serveurs IA et de l'automobile doivent être entièrement réorganisées. La logique du bouclier de silicium repose sur ce coût de réorganisation : celui qui attaque Taïwan doit d'abord calculer la facture que lui et le monde entier devront payer.

## La montagne protège du vent, mais attire les convoitises

L'envers de la « Montagne Sacrée » est le risque lié à la possession d'un trésor trop précieux. Avec les mêmes chiffres, les partisans de la protection y voient une dissuasion, tandis que les sceptiques y voient une incitation : parce que les puces sont si cruciales, la valeur stratégique du contrôle de Taïwan augmente, transformant les usines de simples actifs en cibles à conquérir ou à détruire. Ce débat ne peut être résolu par l'expérience, car l'efficacité du bouclier de silicium ne peut être affirmée que durant les jours où la guerre n'a pas lieu ; personne ne peut apporter de preuve contraire.

La réfutation la plus sérieuse vient du fondateur lui-même. En décembre 2026, lors d'une interview pour le podcast de la _Harvard Business Review_, l'animateur a mentionné que beaucoup d'Américains et de Taïwanais considèrent TSMC comme un bouclier protégeant Taïwan contre une invasion chinoise. Morris Chang a répondu qu'il ne pensait pas ainsi, et doutait que les hauts dirigeants chinois le pensent aussi. Il a souligné que TSMC est conscient de sa responsabilité : en cas d'arrêt de production, l'économie mondiale et la vie de milliards de personnes seraient dévastées. Les journaux _Commercial Times_ et _Lianhe Zaobao_ ont rapporté cet entretien. Le fondateur de la Montagne Sacrée a ramené le terme de « garantie de sécurité » à une « responsabilité économique », marisant ainsi l'enthousiasme par une dose de réalisme. [^12]

Le milieu académique suit une autre voie. Pam Kennedy, chercheuse au Stimson Center, analyse dans _Taiwan Insight_ le concept de « bouclier IA ». Elle note que ce discours dépend de la demande américaine pour les puces IA taïwanaises : plus la demande est forte, plus les États-Unis sont intéressés par la sécurité de Taïwan. Mais cette même dépendance pousse les États-Unis à rapatrier la production sur leur sol, rendant le bouclier fluctuant selon la conjoncture de l'IA et le rythme de relocalisation. Elle estime que la sécurité de Taïwan ne peut ultimement reposer sur une seule industrie. En d'autres termes, le bouclier risque d'être démantelé par son propre succès : plus il est indispensable, plus les acheteurs s'empressent de trouver des substituts. [^11]

```tw-versus
Lecture "Protectionniste" | Lecture "Convoitise"
Le coût de détruire la capacité de Taïwan est trop élevé, dissuasion contre la Chine | La valeur des puces augmente l'incitation stratégique à contrôler Taïwan
La dépendance mondiale oblige les États-Unis à maintenir la paix dans le détroit | La dépendance pousse les États-Unis à rapatrier la production, affaiblissant le bouclier
71,0 % de part de marché est la preuve de l'irremplaçabilité | La concentration des parts de marché crée un risque de point de défaillance unique
Sources : Discours sur le bouclier de silicium (Craig Addison), article de Tsai Ing-wen (2021), analyse de Pam Kennedy (2026), interview de Morris Chang (2026)
```

Les deux camps utilisent les mêmes chiffres, mais divergent sur la perception des décisions à Pékin. Les partisans de la protection supposent que le coût économique entre dans le calcul du leadership chinois ; les sceptiques supposent que la souveraineté et le récit historique pèsent plus lourd que la comptabilité. Le doute de Morris Chang porte précisément sur cette hypothèse : il n'est pas certain que l'adversaire raisonne selon la logique du bouclier de silicium. Le sentiment de certitude que les quatre mots « Montagne Sacrée de la Nation » procurent à Taïwan est précisément ce qui est le plus difficile à prouver stratégiquement.

## Les bulldozers de l'Arizona poussent vers l'extérieur de la montagne

En 2020, TSMC a annoncé la construction d'une usine à Phoenix, en Arizona, pour un investissement de 12 milliards USD. En 2022, les États-Unis ont adopté le _CHIPS and Science Act_, prévoyant 52,7 milliards USD pour soutenir la fabrication locale de semi-conducteurs. En avril 2024, TSMC a annoncé une troisième usine en Arizona, portant l'investissement total américain à 65 milliards USD, avec des subventions directes allant jusqu'à 6,6 milliards USD et des prêts de 5 milliards USD prévus par le département du Commerce américain. En décembre 2026, lors du début des travaux de la cinquième phase, le _Central News Agency_ (CNA), citant Reuters, rapportait que l'engagement total d'investissement de TSMC aux États-Unis atteignait 265 milliards USD, avec un parc en Arizona prévoyant 12 usines de fonderie et d'encapsulation avancée ainsi qu'un centre de R&D. En six ans, la promesse d'investissement a été multipliée par vingt-deux. [^13][^14]

L'implantation à l'étranger a immédiatement alimenté le débat sur la Montagne Sacrée. La théorie de la « dilution » soutient que déplacer la capacité aux États-Unis, au Japon ou en Allemagne réduit la dépendance mondiale envers Taïwan, amincissant ainsi le bouclier de silicium et diminuant les raisons d'aider Taïwan en cas de crise. À l'inverse, la théorie du « cœur à Taïwan » souligne que la R&D et la production les plus avancées restent sur l'île, les usines étrangères ayant un retard technologique de une ou deux générations ; le sommet de la montagne ne bouge pas. Lors de son entretien en 2026, Morris Chang a rejoint cette seconde vision, affirmant que malgré l'expansion internationale, le cœur opérationnel reste à Taïwan, tout en admettant que le manque d'électricité à Taïwan est l'une des raisons de ces investissements étrangers. [^12]

Au fond de ce débat se trouve la différence fondamentale entre une montagne et une entreprise. La chaîne centrale ne peut pas être déplacée par des subventions ; TSMC, si. Les États-Unis n'achètent pas des puces avec le _Chips Act_, ils achètent une assurance en déplaçant une partie de la montagne sur leur territoire. Ce que le gouvernement taïwanais peut faire, c'est s'assurer que le sommet reste sur l'île. C'est ici que la métaphore de la Montagne Sacrée montre ses premières failles : on vénère une montagne, mais on prend des décisions pour une société cotée qui doit rendre des comptes à ses actionnaires et gérer les coûts de l'électricité et des subventions.

## Factures d'eau et d'électricité, réseaux et prix de l'immobilier

Vénérer une montagne a un coût, et les factures arrivent entre les mains de personnes réelles. En 2021, Taïwan a subi une grave sécheresse ; les comtés de Miaoli, Taichung et le nord de Changhua ont dû instaurer des restrictions d'eau (système 5 jours d'eau / 2 jours sans), et les entreprises des parcs scientifiques ont été priées de réduire leur consommation. TSMC a dû déployer des camions-citernes pour assurer son approvisionnement. L'AFP rapportait alors qu'il n'y avait pas eu de typhon touchant Taïwan l'année précédente, une première en 56 ans, et que le niveau des réservoirs était tombé sous les 20 %. Cette année-là, la relation entre la Montagne Sacrée et la chaîne centrale est devenue ironique : la vraie montagne n'a pas apporté de pluie, mais l'entreprise appelée « montagne » ne pouvait pas se permettre de couper l'eau. [^15]

L'électricité est une autre facture. La consommation d'énergie et les achats d'énergies renouvelables de TSMC sont massifs ; leurs proportions respectives sont souvent des estimations médiatiques plutôt que des chiffres officiels, il convient donc de citer les sources et l'année. L'immobilier est la troisième facture. Le journal _Liberty Times_ citait une étude immobilière indiquant qu'entre 2020 et 2024, les prix de l'immobilier dans les dix districts où TSMC a implanté des usines ont augmenté de plus de 20 %. Les hausses les plus fortes ont été observées à Xinshi (Tainan) et Baoshan (Hsinchu). Dans les localités accueillant la Montagne Sacrée, la distance que les jeunes doivent parcourir pour acheter un logement s'est allongée. [^16]

> 📝 **Note du commissaire** : La répartition des coûts de la Montagne Sacrée est rarement mentionnée dans les discours élogieux. Les terres agricoles privées de l'irrigation, la pression sur le réseau électrique et l'envolée des prix de l'immobilier sont supportées par des gens qui ne sont pas forcément actionnaires. Si un terme ne parle que de protection sans parler de factures, il passe du descriptif à la propagande. Réintégrer l'eau, l'électricité et l'immobilier dans le débat n'est pas s'opposer à cette montagne, c'est faire savoir à ceux qui la vénèrent ce qu'ils paient réellement.

## Où sera la prochaine montagne ? Chaque industrie fait la queue

Après la popularité de la Montagne Sacrée, un nouveau type de phrase est apparu dans le discours politique taïwanais : « la prochaine Montagne Sacrée ». Lors d'interpellations au Parlement, la députée Kao Chia-yu a demandé au président du Conseil du développement économique (NDC), Kung Ming-hsin, où se trouvait la prochaine Montagne Sacrée cultivée par le fonds de développement national, critiquant le fait que Taïwan ne semble avoir qu'une seule TSMC. Kung a répondu que le fonds investissait dans l'IA, la 5G et l'AIoT, mais il n'a pas pu citer d'entreprise emblématique. Cette gêne lors de l'interpellation mesure le poids du terme : il est devenu un test pour les politiques industrielles ; ne pas savoir répondre équivaut à un échec. [^18]

Le milieu académique a transformé cette expression en thèmes de conférences. En 2022, un forum interdisciplinaire de la NTU portait sur « Comment trouver la prochaine Montagne Sacrée ». L'intervenant Tsai Chih-hung a proposé que les conditions d'une montagne sacrée soient d'être si grande que le monde ne puisse s'en passer, tout en avertissant que les talents, les terres et l'énergie de Taïwan ne devaient pas être engloutis par une seule entité. Il a listé la technologie quantique, les satellites à basse orbite et la cybersécurité comme pistes potentielles. Des forums aux interpellations parlementaires, « la prochaine Montagne Sacrée » est devenue la question par défaut pour discuter de l'avenir industriel de Taïwan. [^17]

Le problème est que les trois conditions fixées par Morris Chang — importance mondiale, haute part de marché et accumulation sur le long terme — ne peuvent être obtenues par simple slogan politique. Il a fallu plus de trente ans à TSMC, de sa création en 1987 à sa domination actuelle, avec le transfert technologique de l'ITRI, les terrains des parcs scientifiques, les fonds gouvernementaux et d'innombrables nuits blanches d'ingénieurs. Décerner le titre de Montagne Sacrée à une industrie émergente reviendrait à donner un prix sans avoir traversé ces trente années. À ce stade, le terme est passé du descriptif au souhait, puis du souhait au langage de bilan politique, perdant en substance à chaque usage. La vraie question n'est pas de savoir où sera la prochaine montagne, mais si Taïwan peut accepter de ne pas en avoir de seconde, tout en gérant correctement les factures et les risques de la première.

```tw-note
Note explicative :
Il n'existe pas de source unique fiable identifiant le premier utilisateur du terme « Montagne Sacrée de la Nation » pour désMC. Cet article s'appuie sur l'usage généralisé constaté dans la presse financière en 2020 et les médias en 2021 comme preuves les plus précoces. Les chiffres de part de marché sont présentés selon trois méthodes distinctes : revenus de fonderie (TrendForce), part des revenus des procédés avancés (rapport annuel TSMC) et distribution géographique des capacités (NSC/ITRI) ; ces données ne sont pas interchangeables. L'efficacité du bouclier de silicium comme moyen de dissuasion n'étant pas démontrable, l'article présente les deux points de vue (protection vs convoitise) ainsi que la réserve exprimée par Morris Chang.
```

## La montagne ne déménage pas, l'entreprise, si

Revenons au présentateur de journal lors d'une nuit de typhon. La manière dont la chaîne centrale bloque le vent est de rester sur place et de laisser les circulations s'y briser ; elle n'a pas besoin de subventions, ne manque pas d'électricité, n'a pas de conférences de presse à tenir et ne déplacera pas une crête vers l'Arizona pour satisfaire un client. Si TSMC est appelée « montagne », c'est parce que Taïwan a transféré sa confiance envers le relief vers la capacité de production d'une entreprise. Mais une entreprise calcule ses coûts, peut manquer d'énergie et peut être poussée par les subventions ou les pressions des grandes puissances ; son fondateur lui-même intervient pour dire : « ne nous considérez pas comme un bouclier ».

Cela ne signifie pas que le terme « Montagne Sacrée de la Nation » est inapproprié. Une part de marché de 71,0 %, près de 70 % de revenus issus des procédés avancés et une valeur industrielle de plusieurs billions de NT$ sont des faits réels. Taïwan a mis quarante ans à se rendre indispensable à la chaîne d'approvisionnement mondiale, et c'est un accomplissement réel. Il faut cependant distinguer : l'accomplissement est un fait économique, la protection est une déduction politique. Le premier se vérifie dans les rapports annuels, le second repose sur des conjectures concernant les décisions de Pékin ou de Washington. Présenter une déduction comme un fait transforme la sécurité en anesthésiant ; présenter un accomplissement comme dépourvu de sens stratégique est une autre forme d'aveuglement.

La biographie de ce terme va des typhons de la chaîne centrale aux cours de bourse de 2020, du livre anglais de 2001 à l'article présidentiel de 2021, pour finir avec les bulldozers de l'Arizona et les débats au Parlement. Elle enregistre en réalité la condition de Taïwan : assez petite pour avoir besoin d'une montagne pour se protéger, assez grande pour que le monde entier fasse la queue pour ses puces. Lors du prochain typhon, le présentateur dira encore que la Montagne Sacrée bloquera le passage. Dans l'esprit de l'auditeur, il pensera peut-être à la montagne, ou peut-être à l'usine. Les deux peuvent bloquer une partie de la tempête, mais aucune ne peut tout arrêter ; c'est là toute l'honnêteté de ce terme.

## Lectures complémentaires

- [Industrie des semi-conducteurs](https://taiwan.md/technology/%E5%8D%8A%E5%B0%8E%E9%AB%94%E7%94%A2%E6%A5%AD/) — Panorama de l'écosystème taïwanais, de la conception à la fabrication et au test/encapsulation
- [Développement des parcs technologiques](https://taiwan.md/technology/%E7%A7%91%E6%8A%80%E5%9C%92%E5%8D%80%E7%99%BC%E5%B1%95/) — Comment les zones industrielles accueillant la Montagne Sacrée se sont étendues de Hsinchu à tout Taïwan

## Sources d'images

- Usine 18 de TSMC et camions : 4300streetcar, CC BY 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Trucks_entering_and_leaving_TSMC_Fab_18_May_2025.jpg (converti en webp)
- Photos de fonderies TSMC via Wikimedia Commons ; la vue extérieure de l'usine 18 est un plan large incluant des camions sans gros plans de logos, licence vérifiable.

## Références

[^1]: [La chaîne centrale, Montagne Sacrée et typhons](https://www.rti.org.tw/id/news?uid=3&pid=174423) — Radio Centrale citant le météorologue Zheng Ming-dian sur les mécanismes d'influence des typhons par la chaîne centrale

[^2]: [Les révélations sur l'action à croissance lente : TSMC](https://www.kingstone.com.tw/basic/2800000064094/?lid=ebook_normal_eeee&actid=ebook_normal_eeee) — Référence bibliographique de Jinsitang mentionnant TSMC comme Montagne Sacrée en 2020

[^3]: [Raisons de l'envolée du cours de TSMC au-dessus de 600 NT$](https://medium.com/@truewingchu/台積電股價噴破六百新高價-背後原因-8f817eed973c) — Notes d'observation de la présentatrice Zhu Chu-wen en janvier 2021 utilisant le terme Montagne Sacrée

[^4]: [La Cour suprême invite Morris Chang à parler des avantages des semi-conducteurs de Taïwan](https://www.judicial.gov.tw/tw/cp-1887-547560-0ab2c-1.html) — Communiqué de la Cour suprême sur les trois conditions de la Montagne Sacrée

[^5]: [Politique de fabrication de puces, le rôle de Taïwan](https://tdr.lib.ntu.edu.tw/bitstream/123456789/87066/1/ntu-111-1.pdf) — Thèse de master NTU sur l'origine du concept de bouclier de silicium (Craig Addison, 2001)

[^6]: [President Tsai publishes article in Foreign Affairs](https://www.mac.gov.tw/EN/News_Content.aspx?n=B7C204243029BC59&sms=29BD1E466E967AF7&s=F578217763C5E3F8) — Publication intégrale du MAC de l'article de Tsai Ing-wen en 2021 mentionnant le bouclier de silicium

[^7]: [How Taiwan came to dominate the global chip industry](https://www.kcl.ac.uk/news/comment-how-taiwan-came-to-dominate-the-global-chip-industry) — Commentaire du King's College London sur les propos de Tsai Ing-wen en 2021

[^8]: [TSMC nets nearly 70% of 2025 foundry market](https://www.taipeitimes.com/News/biz/archives/2026/03/14/2003853777) — Taipei Times citant TrendForce sur la part de marché de TSMC en 2025

[^9]: [TSMC 2024 Annual Report](https://investor.tsmc.com/static/annualReports/2024/english/index.html) — Rapport annuel 2024 de TSMC (revenus, procédés avancés et clients)

[^10]: [Annonce d'appel à projets pour les technologies de puces haute performance](https://rd.nthu.edu.tw/userfiles/files/20251209142304851.pdf) — Annonce du NSC citant l'ITRI sur la valeur de l'industrie IC en 2024

[^11]: [Supply and Demand: Taiwan's AI Shield Conundrum](https://taiwaninsight.org/2026/10/21/supply-and-demand-taiwans-ai-shield-conundrum/) — Analyse de Pam Kennedy (Stimson Center) sur la vulnérabilité du bouclier IA

[^12]: [Morris Chang : TSMC n'est pas un bouclier](https://www.ctee.com.tw/news/20261210700086-439901) — Commercial Times rapportant l'entretien de 2026 de Morris Chang

[^13]: [Biden lands another big Taiwan chip investment](https://techxplore.com/news/2024-04-biden-big-taiwan-chip-investment.pdf) — AFP sur l'investissement de TSMC en Arizona et le Chips Act

[^14]: [Trump assiste au début des travaux de TSMC en Arizona](https://news.cts.com.tw/cna/general/202612/202612053108663.html) — TTV citant CNA/Reuters sur l'investissement total de 265 milliards USD

[^15]: [Taiwan imposes water rationing as drought worsens](https://phys.org/pdf536903974.pdf) — AFP sur la sécheresse à Taïwan en 2021 et les mesures de TSMC

[^16]: [Hausse des prix immobiliers dans les zones d'implantation de TSMC](https://ec.ltn.com.tw/article/breakingnews/4835123) — Liberty Times citant une étude sur l'évolution des prix entre 2020 et 2024

[^17]: [Comment trouver la prochaine Montagne Sacrée](https://ems.ntu.edu.tw/News_Content_n_64149_s_206387.html) — Forum interdisciplinaire de la NTU (2022) sur les conditions d'une nouvelle industrie pilier

[^18]: [Interpellation au Parlement : La prochaine Montagne Sacrée](https://ivod.ly.gov.tw/Demand/Speech/128808) — Enregistrement vidéo de l'interpellation de Kao Chia-yu

[^19]: [Holy Mountain That Protects the Nation](https://events.rdmobile.com/Lists/Details/1802070) — Résumé de la communication de Xu Jin-yu (NTU) sur le transfert de la métaphore de la montagne vers TSMC
