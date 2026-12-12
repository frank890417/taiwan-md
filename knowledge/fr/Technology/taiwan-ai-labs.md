---
title: 'Taiwan AI Labs'
description: "Institut de recherche non lucratif fondé en 2017 par le « père de PTT », Tu Yi-chin, spécialisé dans l'IA médicale et la défense cognitive."
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Intelligence artificielle',
    'Santé intelligente',
    'Tu Yi-chin',
    'Innovation technologique',
    "Défense contre la guerre de l'information",
    'FedGPT',
    'PTT',
  ]
subcategory: '人工智慧'
author: 'idlccp02'
featured: true
lastVerified: 2026-05-07
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/台灣人工智慧實驗室.md'
sourceCommitSha: 'e3d1865a43'
sourceContentHash: 'sha256:040f2785a0ba186c'
sourceBodyHash: 'sha256:e277ffd533540e06'
translatedAt: '2026-12-12T05:01:07+08:00'
---

# Taiwan AI Labs

> **Aperçu en 30 secondes :** Fondé en mars 2017 par le « père de PTT », Tu Yi-chin (杜奕瑾), Taiwan AI Labs est le premier institut de recherche en IA à vocation non lucrative en Asie. [^1] Parcours de Tu Yi-chin : en 1995, alors étudiant en deuxième année d'université, il crée PTT sur un ordinateur 486 dans sa résidence universitaire ; il rejoint Microsoft en 2006, puis intègre le département d'intelligence artificielle de Microsoft en 2012 (voir les nuances de titres de poste P0⚠️). [^2] Modèle linguistique : développement avec son partenaire stratégique Yating Intelligence du modèle d'entreprise **FedGPT**, entraîné sur plus de 60 milliards de tokens de corpus en chinois traditionnel. [^3] Domaines clés : santé intelligente, défense contre la guerre cognitive et application de distanciation sociale COVID-19 (via Bluetooth décentralisé). [^4]

---

## Contexte de création et philosophie centrale

Taiwan AI Labs a été fondé par Tu Yi-chin en mars 2017. [^1] À cette époque, le développement mondial de l'IA était largement dominé par les géants technologiques multinationaux. Constatant les avantages uniques de Taïwan — notamment dans le matériel semi-conducteur, les talents logiciels et la base de données du système de santé universel — Tu Yi-chin a décidé de revenir au pays pour fonder cet institut.

Titre professionnel de Tu Yi-chin : les communiqués de presse de TSMC et certains médias le décrivent comme « ancien directeur de recherche IA pour l'Asie-Pacifique chez Microsoft », tandis que Wikipédia mentionne simplement le « département d'intelligence artificielle de Microsoft ». En raison de ces divergences concernant son titre exact (P0⚠️), il est recommandé de se référer au profil LinkedIn officiel ou aux annonces du site web de Taiwan AI Labs. [^2]

Philosophie centrale : « Tech for Good » (la technologie pour le bien) et l'esprit _open source_. L'objectif n'est pas uniquement le profit commercial, mais la résolution des problèmes sociétaux, en partageant les résultats de la recherche avec les secteurs industriel, public et académique via l'open source ou des collaborations.

---

## Trois domaines de recherche principaux

### Santé intelligente (_Smart Healthcare_)

Utilisation des données du système de santé universel taïwanais et des données cliniques pour développer des applications d'IA médicale : reconnaissance d'imagerie médicale (tumeurs cérébrales, lésions pulmonaires), analyse de séquençage génétique par IA, etc.

Pour résoudre les problèmes de confidentialité des données médicales, l'institut utilise l'« apprentissage fédéré » (_Federated Learning_) : les modèles d'IA sont entraînés localement sur les serveurs de chaque hôpital ; seuls les paramètres du modèle sont renvoyés, garantissant que les données brutes des patients ne quittent jamais l'établissement, brisant ainsi les silos de données entre les institutions médicales.

### Villes intelligentes et interface homme-machine

Cela inclut des systèmes d'inspection par drones, l'analyse du trafic intelligent, ainsi que l'IA vocale et musicale « Yating » (雅婷) — capable de réaliser une reconnaissance vocale en chinois hautement localisée (incluant le _Guoyu_ taïwanais et le mélange chinois-anglais), ainsi que la création musicale.

### Défense contre la guerre de l'information et la guerre cognitive

Taïwan est considérée comme l'une des régions au monde les plus sévèrement touchées par les attaques de désinformation. Le projet « Infodemic » utilise l'IA pour analyser les comportements inauthentiques coordonnés (_Coordinated Inauthentic Behavior_) sur les réseaux sociaux, publiant régulièrement des rapports d'observation de l'environnement informationnel.

---

## Modèle linguistique en chinois traditionnel : FedGPT

En collaboration avec son partenaire stratégique Yating Intelligence, Taiwan AI Labs a développé le modèle linguistique d'entreprise **FedGPT**. Selon son site officiel, il est entraîné sur plus de 60 milliards de tokens de corpus en chinois traditionnel grâce à des technologies LLM développées localement à Taïwan. Ses réponses se basent sur la base de connaissances interne d'une organisation et utilisent l'apprentissage fédéré pour maintenir les secrets commerciaux et la vie privée des clients au sein de l'organisation. [^3] Tu Yi-chin a également présenté lors de la première _AI Expo for National Competitiveness_ aux États-Unis les modèles open source développés par Taïwan, TAIDE et TAME ; TAIDE est un projet soutenu par le National Science and Technology Council (voir [TAIDE](/technology/TAIDE)). Ces modèles visent à répondre au problème structurel où le corpus en chinois traditionnel représente une part infime des données d'entraînement mondiales de l'IA, rendant difficile l'évitement des biais préétablis issus du chinois simplifié.

---

## Pratiques de lutte contre la COVID-19

Pendant la pandémie à partir de 2020, Taiwan AI Labs a collaboré avec le gouvernement pour lancer l'application « Taiwan Social Distancing App » : utilisant la technologie Bluetooth décentralisée sans collecter de localisation GPS personnelle, elle a aidé au traçage épidémiologique tout en garantissant la vie privée, devenant un modèle international de prévention technologique [^4]. Ce produit constitue un cas concret du passage de l'idée de recherche « priorité à la vie privée » et « apprentissage fédéré » vers un déploiement public à grande échelle.

---

## Lectures complémentaires

- [Miin : Tu Yi-chin apprend à l'IA à détecter les comptes manipulateurs, mais finit poursuivi pour vol de nouvelles](/fr/technology/miin-music-app) — Produit phare de l'institut destiné au grand public, utilisant l'IA pour traquer les comptes coordonnés ; en conflit juridique pour droit d'auteur lié à l'agrégation de nouvelles fin 2025.
- [Développement et stratégie future de l'IA à Taïwan : des deux prix Nobel de 2024 au marché de nuit de Ningxia](/fr/technology/artificial-intelligence-development-strategy) — Replacer Taiwan AI Labs dans le contexte global de la domination matérielle et des deux prix Nobel de 2024, pour évaluer la distance entre TAIDE et la recherche fondamentale mondiale en IA.
- [Pourquoi Taïwan a besoin de sa propre base de connaissances](/fr/about/why-taiwan-needs-its-own-knowledge-base) — L'autre face de la capacité d'IA développée par le secteur privé : le déficit de corpus pour nourrir les modèles, et la mesure du refus de l'IA de répondre sur des sujets taïwanais.
- [Site officiel de Taiwan AI Labs](https://ailabs.tw/)
- [Tu Yi-chin — Wikipédia](https://zh.wikipedia.org/zh-tw/杜奕瑾)
- [BNext : Tu Yi-chin revient à Taïwan pour fonder un AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab)
- [IORG Centre d'études sur l'environnement informationnel de Taïwan](https://iorg.tw/)

---

## Références

[^1]: [Taiwan AI Labs : À propos de nous](https://ailabs.tw/zh/關於我們/) — Confirme la fondation par Tu Yi-chin en mars 2017 et son statut de premier institut de recherche IA non lucratif en Asie.

[^2]: [Wikipédia : Tu Yi-chin](https://zh.wikipedia.org/zh-tw/杜奕瑾) — Confirme la création de PTT sur un ordinateur 486 en résidence universitaire en 1995 ; entrée chez Microsoft en 2006 ; intégration du département IA de Microsoft en 2012 (divergences sur le titre exact de « Directeur de recherche Asie-Pacifique » P0⚠️).

[^3]: [Taiwan AI Labs : À propos de nous](https://ailabs.tw/zh/%E9%97%9C%E6%96%BC%E6%88%91%E5%80%91/) — Le site officiel mentionne les étapes clés : FedGPT entraîné sur plus de 60 milliards de tokens de chinois traditionnel, développé avec Yating Intelligence, et la présentation par Tu Yi-chin des modèles TAIDE et TAME lors de l'AI Expo aux États-Unis.

[^4]: [CDC du Ministère de la Santé et du Bien-être : Explication de l'application de distanciation sociale de Taïwan](https://www.cdc.gov.tw/) — Confirme que l'application utilise la technologie Bluetooth décentralisée sans collecte de position GPS.

[^5]: [BNext : Tu Yi-chin revient à Taïwan pour fonder un AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab) — Reportage sur le contexte et les motivations du retour de Tu Yi-chin pour fonder Taiwan AI Labs.

---

_Cet article a été rédigé par le contributeur communautaire @idlccp02, mis à jour le 07-05-2026 avec les résultats de la vérification des faits P0 (nuance sur le titre Microsoft de Tu Yi-chin)._
