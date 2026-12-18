---
title: 'TAIDE: 7 Milliarden Parameter gegen 175 Milliarden – Warum Taiwan eigene Sprachmodelle entwickelt'
description: 'Am 14. Juni 2023 präsentierte die National Science and Technology Council (NSTC) mit TAIDE das erste große Sprachmodell in traditionellem Chinesisch, das auf einem Open-Source-Modell von Meta basiert und lediglich 7 Milliarden Parameter umfasst. Im April 2024 wurden die kommerzielle Version LX-7B sowie die für Forschung und Lehre lizenzierte Version LX-13B veröffentlicht. Trainiert mit rechtlich lizenzierten lokalen Texten, dient es als Werkzeug für die landwirtschaftliche Informationssuche, den Unterricht in Taiwunesisch, das Korrigieren von Aufsätzen sowie als Assistent für Behördenschreiben. Trotz über 180.000 Downloads stößt das Projekt auf die Hürden mangelnder Rechenleistung und begrenzter Datenmengen in traditionellem Chinesisch. Ab 2025 übernimmt das National Center for High-performance Computing (NCHC) die Leitung; die Strategie setzt nicht mehr auf maximale Größe, sondern auf den Aufbau eines souveränen KI-Korpus und die Bereitstellung für On-Device-Anwendungen.'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'Großes Sprachmodell',
    'Traditionelles Chinesisch',
    'NSTC',
    'Souveräne KI',
    'Generative KI',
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
translatedAt: '2026-12-18T18:52:28.840078+00:00'
---

# TAIDE: 7 Milliarden Parameter gegen 175 Milliarden – warum Taiwan sein eigenes Sprachmodell baut

> **30-Sekunden-Überblick:** Am 14. Juni 2023 stellte der Nationale Wissenschaftsrat Taiwans erstes traditionell-chinesisches Großes Sprachmodell TAIDE vor, mit nur 7 Milliarden Parametern, während ChatGPT 175 Milliarden nutzte. TAIDE vergleicht sich in der Herkunft: trainiert mit Taiwans legal lizenzierten traditionell-chinesischen Daten, schreibt es das Chinesisch, das Taiwaner gewohnt sind, und blockiert unangemessene Antworten. Drei Jahre später ist es zu Anwendungen in landwirtschaftlicher Suche, Taiwanisch-Unterricht, Aufsatzkorrektur und Behördenschreiben herangewachsen, mit über 180.000 Downloads, stößt aber an zwei Wände: Rechenleistung und Daten. TAIDE wettet darauf, ob Taiwaner künftig, wenn sie KI Fragen stellen, eine eigene Wahl haben.[^1][^4]

## Die Übersetzungsvorführung auf der Pressekonferenz

Am 14. Juni 2023 veranstaltete der Nationale Wissenschaftsrat die „Ergebnispräsentation der ersten Phase des TAIDE-Projekts“, bei der das 7B-Modell der vertrauenswürdigen KI-Dialogmaschine TAIDE gezeigt wurde. In dem auf der Pressekonferenz abgespielten Demonstrationsvideo übersetzte das Modell das englische „Taiwan's own Jay Chou“ in „Taiwans Sänger Jay Chou“, „K-Pop sensation BTS“ in „Koreanische Jungenmusikgruppe BTS“ und konnte zudem in Briefform fünf Pflichtziele für eine Taiwan-Reise empfehlen.[^1][^5]

7B bedeutet 7 Milliarden Parameter. ChatGPT nutzte damals GPT-3.5 mit 175 Milliarden Parametern – TAIDE hatte nur ein Fünfundzwanzigstel davon. Der Vorsitzende des Nationalen Wissenschaftsrats, Wu Cheng-chung (吳政忠), sagte auf der Pressekonferenz, TAIDE solle auf taiwanischer Kultur basieren, die vor Ort einzigartigen Sprache, Werte und Bräuche einfließen lassen, damit das Modell die Bedürfnisse lokaler Nutzer verstehe und darauf reagiere.[^1][^5]

Dieses 7B-Modell war das erste mittlere Modell, das das TAIDE-Projekt hervorbrachte. Auf Basis von Metas Open-Source-Urmodell LLaMA wurde es von akademischen Experten weiterentwickelt und trainingsseitig abgestimmt. Getestet wurden vier Aspekte: automatische Zusammenfassung, Textübersetzung, Briefschreiben und Artikelschreiben – besonders die Verarbeitungskraft und Antwortgenauigkeit im traditionellen Chinesisch seien stabiler und präziser.[^1][^8]

## Warum ein eigenes Sprachmodell nötig ist

Ende 2022 kam ChatGPT auf den Markt, ein halbes Jahr später kündigte Chinas Baidu den chinesischen Chatbot „Ernie Bot“ (文心一言) an. Taiwan ist eines der wenigen Länder, die traditionelles Chinesisch verwenden – der Bau eines eigenen traditionell-chinesischen Großen Sprachmodells rückte damit auf die Agenda.[^3]

Das Problem betrifft auch die Perspektive. In den globalen KI-Trainingsdaten dominiert vereinfachtes Chinesisch, traditionelles Chinesisch macht einen extrem geringen Anteil aus; Modellantworten tragen daher oft Chinas Sprachgewohnheiten und vorgegebene Sichtweisen. Die Geschäftsführerin von EY Advisory, Wan Yu-chun (萬幼筠), weist darauf hin, dass eine Eigenschaft von KI-Chatbots sei: „Ihre kulturell invasive Natur ist äußerst stark.“[^3][^13]

Ende Januar 2023 überreichte Professor Lee Yuh-jye (李育杰) vom Department of Applied Mathematics der Nationalen Yang-Ming-Chiao-Tung-Universität den Forschungsantrag für ein taiwanisches Großes Sprachmodell an den Vorsitzenden des Nationalen Wissenschaftsrats, Wu Cheng-chung. Dieser bewilligte umgehend über 200 Millionen NT$ aus dem technologieübergreifenden Entwicklungsfonds des Exekutiv-Yuans mit dem Auftrag, bis März 2024 die traditionell-chinesische Dialogmaschine TAIDE zu bauen und ein KI-Evaluierungszentrum einzurichten.[^3]

Lee Yuh-jye ist Gesamtkoordinator des TAIDE-Projekts; dahinter steht ein teamübergreifendes, ressortübergreifendes Team. Leitende Behörde ist der Nationale Wissenschaftsrat, ausführende Stelle das National Applied Research Laboratories (NARLabs). Das National Center for High-performance Computing (NCHC) von NARLabs verantwortet den Aufbau des neuen Supercomputers und der Anwendungsserviceplattform, das Science & Technology Policy Research and Information Center (STPI) die Einwerbung und Aufbereitung der Trainingsdaten, das Ministerium für digitale Entwicklung (moda) die Testumgebungsarchitektur und Modellevaluation. Laut _CommonWealth Magazine_ bündelte das Projekt mindestens 16 Einheiten von NARLabs, moda, Academia Sinica und diversen Universitäten.[^1][^2][^3]

## Vier Monate Nachhilfe in Chinesisch

Lee Yuh-jye beschreibt es so: TAIDE habe dem LLaMA-Urmodell „Chinesisch-Nachhilfe“ gegeben. Das Lehrmaterial bestand aus 10.236 MB Daten von 15 Regierungsstellen, davon über 70 % aus der chinesischen Nachrichtendatenbank der Zentralen Nachrichtenagentur (CNA) – diese Datenbank umfasst 4 Millionen Nachrichten. Lee sagt, die CNA habe vergleichsweise wenige reißerische Schlagzeilen, weshalb TAIDEs Tonfall wie der eines professionellen, gewissenhaften Assistenten wirke.[^3][^8]

Die Quellen des Lehrmaterials mussten allesamt legal lizenziert sein. Der Nationale Wissenschaftsrat betont, dass die für das Modelltraining verwendeten Textdaten ausschließlich mit legal erworbenen Lizenzen trainiert wurden – genau darin liegt der Ursprung des „vertrauenswürdigen“ im Namen TAIDE. Das Team erweiterte zudem traditionell-chinesische Zeichen und Vokabeln, damit generierte Texte flüssiger, präziser und stärker taiwanisch geprägt sind.[^1][^7]

Das 7B-Modell vom Juni 2023 war jedoch noch nicht für die Industrie einsetzbar. Lee Yuh-jye räumte auf der Pressekonferenz ein: Bei zu viel Text könne das Modell nicht mehr zusammenfassen und übersetzen; man müsse auf das 13B-Großmodell warten, damit es für die Industrie tauglich sei. Das nächste Ziel: bis Jahresende ein 13B-Modell und die Fähigkeit zur Verweigerung unangemessener Antworten vorzuführen – etwa keine Anleitung zur Herstellung von Schusswaffen oder Drogen.[^1][^8]

Lee dachte auch an weitergehende Anwendungen. Er sagte, wenn man eine Betrugs-Enzyklopädie als Korpus einspeise, könnten Bürger, die einen Betrug vermuten, TAIDE zumindest nach Fallbeispielen fragen und sich vor Augen führen lassen, dass Investitionen immer Risiken bergen.[^8]

## Das Modell in jedermanns Hände geben

Am 15. April 2024 veröffentlichte das TAIDE-Team offiziell die kommerzielle Open-Source-Version TAIDE LX-7B; die Forschungsversion TAIDE LX-13B war über Antrag auf Lizenzierung und Unterzeichnung eines Kooperations-Memorandums erhältlich. Beide Modelle basieren auf Metas Llama 2 und wurden durch Sammlung und Training traditionell-chinesischer und lokaler Texte entwickelt.[^2][^6]

Die veröffentlichten Modelle stärken fünf Kernfunktionen: automatische Zusammenfassung, Briefschreiben, Artikelschreiben, Chinesisch-Englisch- und Englisch-Chinesisch-Übersetzung, und sie entwickelten Mehrrunden-Dialogfähigkeit. Der Nationale Wissenschaftsrat berichtete dem Legislativ-Yuan, dass beide Modelle in den fünf Aufgaben bereits mit ChatGPT 3.5 vergleichbar abschneiden.[^2][^6]

In weniger als einer halben Monat verzeichnete LX-7B über 6.000 Downloads. Am 19. April veröffentlichte Meta Llama 3; das TAIDE-Team brauchte nur 4 Tage, um das Modell Llama 3-TAIDE-LX-8B-Chat-Alpha1 fertigzustellen und am 29. April zu veröffentlichen. Im Februar 2025 folgte ein weiteres 8B-Modell auf Basis von Llama 3.1.[^2][^4]

Am 11. Dezember 2023 verriet Digitalministerin Audrey Tang (唐鳳), dass sie täglich chinesische E-Mails mit der auf ihrem PC laufenden, feinabgestimmten TAIDE-Testversion beantworte. Vom Release 1 bis Release 11 habe die Brauchbarkeit deutlich zugenommen. Tang betonte: „Jede E-Mail, die ich absende, habe ich Wort für Wort geprüft.“[^9]

## Wohin das Modell gewachsen ist

TAIDE war von Anfang an nicht als Alleskönner-Chatbot konzipiert. Lee Yuh-jye erklärt: Man könne TAIDE als ein vorläufiges Modell verstehen, das traditionelles Chinesisch spricht; verschiedene Stellen nehmen es mit, trainieren es nach Bedarf zu auf spezifische Domänen spezialisierten Werkzeugen weiter – dabei bleiben die entstehenden Daten auf der jeweiligen Hardware und werden nicht an große Firmen wie OpenAI zurückgespielt.[^3]

Die „Shennong TAIDE“ der Nationalen Chung-Hsing-Universität ist eines der frühesten Beispiele. Der stellvertretende Professor Fan Yao-chung (范耀中) vom Department of Computer Science and Engineering führte Studierende beim Bau eines landwirtschaftlichen Wissensabrufsystems an; im Dezember 2023 ersetzten sie die Engine von ChatGPT durch TAIDE. Zwar erforderte die Einführung von TAIDE einige Stunden Training, im Gegensatz zu ChatGPT, das sofort nutzbar war, doch die chinesische Genauigkeit des Systems stieg deutlich. Fan rechnete vor: Früher kostete jede Frage-Antwort-Runde bei Shennong GPT etwa 1 bis 2 NT$ an OpenAI; mit TAIDE fallen nur noch die Stromkosten für zwei Laborcomputer an.[^3]

Ein Team der Nationalen Universität Tainan baute mit TAIDE einen Taiwanisch-Dialogroboter, der Grund- und Mittelschülern Taiwanisch beibringt. Im Oktober 2024 brachten die Nationale Universität Tainan und Ubitus den zweisprachigen Lernroboter „TaiYingHui“ heraus, der TAIDE zu einem Werkzeug für bilinguale Bildung und Bewahrung taiwanischer Kultur machte. Die Yang-Ming-Chiao-Tung-Universität trainierte Taiwanisch- und Hakka-Versionen von TAIDE-Modellen, ergänzt um Sprach-KI-Schnittstellen, sodass Computer Hören, Sprechen, Lesen und Schreiben in Mandarin, Taiwanisch, Hakka und Englisch beherrschen.[^2][^12]

Professor Wu Chun-hsing (吳俊興) von der Nationalen Universität Kaohsiung entwickelte die Open-Source-Generative-KI-Anwendungsplattform Kuwa GenAI OS, die TAIDE-Modelle vorinstalliert enthält, damit Entwickler flexibel Peripheriefunktionen kombinieren und Nutzer über eine einfache Weboberfläche mit dem Modell interagieren können. Die Academia Sinica nutzt TAIDE für die Beantwortung häufiger Verwaltungsfragen, Privatfirmen für intelligente Kundendienste.[^2][^7]

Auch im Bildungsbereich hat TAIDE seinen Platz. Das von Professor Tsai Tsung-han (蔡宗翰) der Nationalen Zentraluniversität geleitete Write-AI-Projekt baut auf dem TAIDE-Projekt des Nationalen Wissenschaftsrats auf, sammelte tausende Standardkorrekturdaten des College Entrance Examination Center (大考中心), erweiterte sie auf hunderttausende Trainingsdaten und schuf ein auf Taiwans Bildung spezialisiertes KI-Modell. Die Korrekturzeit für Aufsätze sank von 7 Minuten auf 15 Sekunden; Lehrer gewinnen Zeit für individuelle Förderung zurück.[^10]

Im Dezember 2023 wurde das Taiwan Artificial Intelligence Evaluation Center unter dem Ministerium für digitale Entwicklung offiziell eröffnet; TAIDE war das erste Große Sprachmodell, das sich der Prüfung unterzog.[^3]

## Die zwei Wände: Rechenleistung und Daten

TAIDEs erste Wand ist die Rechenleistung. In der frühen Entwicklungsphase nutzte man „Taiwania 2“ (台灣杉二號); später beschaffte das Team 9 DGX-H100-Hosts mit 72 GPUs und 4,8 PF Rechenleistung, exklusiv für die TAIDE-Modellentwicklung. Ab 2025 übernimmt das National Center for High-performance Computing das TAIDE-Projekt für vier Jahre; das Budget des ersten Jahres beträgt 140 Millionen NT$. Doch die 9 H100-Hosts wechselten von exklusiver zu größerer gemeinsamer Rechenleistung – das TAIDE-Projekt muss sich die Rechenleistung nun mit anderen Forschungsprojekten teilen, die verfügbaren Ressourcen könnten sogar geringer sein als zuvor.[^4]

Die zweite Wand sind die Daten. Legal lizenzierte traditionell-chinesische Daten sind schwer zu beschaffen; große Datenmengen fürs Training zusammenzutragen ist schwierig – bis heute hat TAIDE keine Version mit größerem Parameterumfang veröffentlicht. Der stellvertretende Dekan der College of Computer Science der Yang-Ming-Chiao-Tung-Universität, Wu Yi-cheng (吳毅成), spricht offen aus: Taiwans Entwicklung im KI-Bereich – von Hardware über Erfahrung bis zu Finanzmitteln – „fehlt fast alles.“[^3][^4]

Die Strategie dreht sich entsprechend. TAIDE bewegte sich von der frühen Vorreiterrolle beim traditionell-chinesischen lokalisierten Sprachmodell hin zu einer 2025 reduzierten Aktualisierungsfrequenz: Man wählt Open-Source-Modelle mit wichtigen Merkmalen aus, veröffentlicht darauf basierend neue Modelle und trainiert zugleich mit diversen Wertedaten, um die Übereinstimmung mit Taiwans lokalen pluralen Werten zu betonen. Inländisch haben bereits Teams von MediaTek, Taiwan AI Cloud (台智雲) u. a. traditionell-chinesische Modelle veröffentlicht; auch internationale Open-Source-Modelle verbessern stetig ihre Verarbeitung traditionell-chinesischer Daten. TAIDE jagt nicht mehr der Geschwindigkeit hinterher, sondern der Differenz.[^4]

> **📝 Kuratorennotiz:** Bewerten Sie TAIDE nicht an der Parametergröße. Der Abstand 7B zu 175B ist ein Budgetabstand, kein Fähigkeitsabstand. Ein erfahrener KI-Experte sagt direkt: Würde man es mit Staatskraft machen, seien zwei bis drei Milliarden zu wenig – drei Milliarden wären ungefähr richtig. TAIDEs Ziel war von Anfang an, das Modell zu bauen, das Taiwan am besten versteht, nicht das größte: kleines Modell, spezifische Aufgaben, Daten verlassen das Land nicht – diese drei Punkte zusammen sind sein Design.

## Die nächste Station der souveränen KI

TAIDEs nächster Schritt geht bereits über das Modell hinaus. Das Ministerium für digitale Entwicklung baut derzeit ein taiwanisches souveränes KI-Trainingskorpus auf – mit hochwertigen, traditionell-chinesischen, taiwanischen Perspektiven für die inländische Modellentwicklung, in der Hoffnung, auch von ausländischen Open-Source-Modellen übernommen zu werden. Das Ministerium erarbeitet zudem einen Gesetzesentwurf zur Förderung innovativer Datennutzung, um öffentliche Stellen zur Öffnung von Daten für KI-Forschung zu ermutigen.[^4]

Auch die Rechtsvorschriften wandelten sich vom Entwurf zum Gesetz. Der vom Nationalen Wissenschaftsrat erarbeitete Entwurf eines Grundgesetzes für Künstliche Intelligenz legt sieben Grundprinzipien fest: nachhaltige Entwicklung, menschliche Autonomie, Datenschutz, Informationssicherheit und Sicherheit, Transparenz und Erklärbarkeit, Fairness und Nichtdiskriminierung sowie Rechenschaftspflicht. Am 23. Dezember 2025 verabschiedete der Legislativ-Yuan das Grundgesetz für Künstliche Intelligenz in dritter Lesung; am 14. Januar 2026 wurde es verkündet und trat in Kraft. Das Gesetz umfasst 20 Artikel; die zentrale zuständige Behörde ist der Nationale Wissenschaftsrat.[^4][^15]

Am 27. Oktober 2026 erklärte der Vorsitzende des Nationalen Wissenschaftsrats, Wu Cheng-wen (吳誠文), im Legislativ-Yuan, TAIDE habe sich weiterentwickelt – sowohl Sprach- als auch Verhaltensmodelle lägen in neuen Versionen vor, die voraussichtlich noch vor Jahresende veröffentlicht und für die zivile Nutzung geöffnet würden. Das Ministerium für digitale Entwicklung baut gleichzeitig rasant ein autonomes, souveränes KI-Korpus auf, das auf traditionellem Chinesisch und eigener Kultur basiert.[^14]

_Nikkei Asia_ berichtete im Juli 2026, Taiwan beschleunige die Entwicklung eigener generativer KI-Modelle mit dem Ziel, lokale Sprachen und Kultur zu bewahren und die Abhängigkeit von ausländischen KI-Systemen zu verringern. Der Bericht weist darauf hin, dass TAIDE mit taiwanischen lokalen Daten in Kombination mit Googles Open-Source-Modell Gemma u. a. als Basismodelle trainiert wurde. Der stellvertretende Forschungsfellow Huang Han-hsuan (黃瀚萱) vom Institute of Information Science der Academia Sinica nennt TAIDE eine digitale „Festung“, die Taiwans Sprache, Geschichte und gesellschaftliche Autonomie schützen könne. Er sagt: Wenn man keine lokale KI-Fähigkeit aufbaue, übergebe man das „Gehirn“ der Gesellschaft nach außen.[^13]

Im Mai 2025 wurde das TAIDE-Modell im Qualcomm AI Hub gelistet. Das Team von Professor Tsai Tsung-han der Nationalen Zentraluniversität optimierte Llama3-TAIDE-LX-8B und deployte es auf den Snapdragon X Elite und Snapdragon 8 Elite Plattformen; gemessen wurden Ersttoken-Latenzen von 0,21 bis 6,77 Sekunden und ein Output von 10 Tokens pro Sekunde. TAIDE ist vom Regierungsprojekt auf den Geräte-Level vorgedrungen und hat damit einen zweiten Pfad eröffnet.[^11]

> **✦** „Wir können vielleicht nicht sofort mit den großen Engines mithalten, aber mit unserer eigenen Dialogmaschine haben die Menschen zumindest eine Wahl.“ – Lee Yuh-jye, Gesamtkoordinator des TAIDE-Projekts[^3]

TAIDE hat sich vom 7B-Modell im Juni 2023 bis heute entwickelt; die Parameter haben ChatGPT nicht eingeholt, die Anwendungen blühen noch nicht flächendeckend. Doch es hat drei Dinge hinterlassen: ein offen veröffentlichtes traditionell-chinesisches Basismodell, einen Schub taiwanischer KI-Talente, die herangebildet wurden, und eine überprüfbare These. Wu Yi-cheng sagt: Nach einem vollen Projektzyklus liegt die wichtigere Bedeutung für Taiwan darin, dass die KI-Aufzuchtumgebung eine Stufe höher gehoben wurde. TAIDE wettete nie auf Parameter, sondern auf Wahlmöglichkeit. Wenn Taiwaner künftig KI Fragen stellen – gibt es dann eine Option, die mit Taiwans Sprache, Taiwans Daten, Taiwans Werten antwortet?[^3][^4]

## Weiterführende Literatur

- [Taiwans KI-Entwicklung und zukünftige Strategie: Die Hardware-Eintrittskarte ist gelöst – wo wird die nächste Schlacht geschlagen?](/de/technology/artificial-intelligence-development-strategy) – TAIDEs Platz in Taiwans gesamtem KI-Strategiegefüge.
- [Taiwan AI Labs](/de/technology/taiwan-ai-labs) – Die von Du Yi-jin (杜奕瑾) gegründete gemeinnützige KI-Forschungseinrichtung, ein weiterer ziviler Pfad zum traditionell-chinesischen Modell.
- [Halbleiterindustrie](/de/technology/taiwan-semiconductor-industry) – Die Rechenleistungs- und Chip-Grundlage hinter TAIDE.
- [Generative KI und Taiwans Informationskrieg](/de/society/generative-ai-and-taiwan-information-warfare) – Die andere Seite generativer KI in Taiwans Informationsumfeld.
- [TAIDE offizielle Website](https://taide.tw/) – Modell-Downloads und Projektverlauf.

## Quellen

[^1]: [Nationaler Wissenschaftsrat: TAIDE-Dialogmaschine erste Ergebnisse veröffentlicht, Industrie, Behörden, Wissenschaft versammelt als Zeugen](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — – Erste-Phase-Ergebnis-Pressekonferenz am 14. Juni 2023, 7B-Modell, vier Fähigkeiten und ressortübergreifende Arbeitsteilung

[^2]: [Nationaler Wissenschaftsrat: TAIDE ein Jahr mit Erfolgen – Öffentlich-private Zusammenarbeit treibt großes Sprachmodell mit Taiwan-Charakter voran](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — – Ergebnispräsentation am 3. Mai 2024, LX-7B und LX-13B, 6.000 Downloads, Llama 3 in vier Tagen veröffentlicht und vielfältige Anwendungen

[^3]: [CommonWealth Magazine: „Chinas KI-Kulturinvasion verhindern“ – Taiwans erstes traditionell-chinesisches Großes Sprachmodell TAIDE, was kann es?](https://www.cw.com.tw/article/5129076) — – Kulturelle Invasion, Budget über 200 Millionen, CNA 4 Millionen Korpus, Shennong TAIDE und Experteneinschätzungen

[^4]: [iThome: Vom Souveränitätsmodell zum Ausbau öffentlicher Rechenleistung und traditionell-chinesischem Korpus – der nächste Schritt in Taiwans souveräner KI-Strategie](https://www.ithome.com.tw/news/168121) — – 200 Millionen Budget, 9 H100 Rechenleistung, 180.000 Downloads, Strategiewende und Souveränitätskorpus

[^5]: [TechNews: Taiwans KI-Dialogmaschine veröffentlicht Großmodell zum Jahresende, legt Fundament für kommerzielle Version](https://technews.tw/2023/06/15/taide/) — – Pressekonferenz-Demonstrationsübersetzung, Budget 2 bis 3 Milliarden und Parametervergleich 175B zu 7B

[^6]: [Legislativ-Yuan Bildungs- und Kulturausschuss: Aktueller Stand und zukünftige Richtung der KI-Förderung](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — – Nationaler Wissenschaftsrat berichtet Legislativ-Yuan über TAIDE-Fortschritt, fünf Aufgaben vergleichbar mit ChatGPT 3.5, 13B-Forschungsversion Lizenzierung und zukünftige Spezialversionen

[^7]: [iThome: Nationaler Wissenschaftsrat veröffentlicht traditionell-chinesisches Sprachmodell TAIDE-LX-7B!](https://www.ithome.com.tw/news/162312) — – Veröffentlichung am 15. April 2024, legal lizenzierte Texte, Kuwa-Plattform und Anwendungsfälle in verschiedenen Bereichen

[^8]: [Radio Taiwan International: Taiwans vertrauenswürdige KI-Dialogmaschine erste Ergebnisse – kann übersetzen, Briefe schreiben, automatisch zusammenfassen](https://www.rti.org.tw/news?uid=3&pid=59096) — – Lee Yuh-jye „Chinesisch-Nachhilfe“, 7B noch nicht für Industrie nutzbar und Betrugs-Enzyklopädie-Idee

[^9]: [Zentrale Nachrichtenagentur: Audrey Tang: KI-Engine TAIDE Testversion 11 – Briefschreiben hohe Brauchbarkeit](https://www.cna.com.tw/news/aipl/202312110153.aspx) — – 11. Dezember 2023, Tang nutzt TAIDE-Testversion für E-Mails, von Version 1 bis 11

[^10]: [Future City @ CommonWealth: Von TAIDE zu Write AI – Aufsatzkorrektur von 7 Minuten auf 15 Sekunden verkürzt, Lehrer für individuelle Förderung freigesetzt](https://futurecity.cw.com.tw/article/3860) — – Tsai Tsung-han über EDU TAIDE und Write AI, College-Entrance-Center-Daten und Modellteam

[^11]: [Qualcomm: TAIDE models added to Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — – TAIDE im Qualcomm AI Hub, Optimierung durch Team der Nationalen Zentraluniversität, Snapdragon-Plattform-Testergebnisse

[^12]: [Ubitus: Ubitus and Tainan University Launch TAIDE TaiYingHui Virtual Robot](https://ubitus.ai/taide/) — – Veröffentlichung des taiwanisch-englischen Co-Learning-Roboters TaiYingHui im Oktober 2024

[^13]: [Taiwan News: Taiwan develops AI model to protect language and culture](https://www.taiwannews.com.tw/news/6402476) — – Nikkei-Asia-Bericht über TAIDE als digitale Festung, Huang Han-hsuan über Gesellschafts-„Gehirn“ und Gemma-Basismodell

[^14]: [Zentrale Nachrichtenagentur: Nationaler Wissenschaftsrat: TAIDE weiterentwickelt – Jahresende Veröffentlichung neuer Modelle](https://www.cna.com.tw/news/aipl/202610270268.aspx) — – 27. Oktober 2026, Wu Cheng-wen kündigt Veröffentlichung von Sprach- und Verhaltensmodell-Neuvorlagen vor Jahresende und Öffnung für zivile Nutzung an

[^15]: [AI Policy Tracker: Taiwan's AI Basic Act is promulgated and takes effect](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — – Grundgesetz für KI am 23. Dezember 2025 in dritter Lesung verabschiedet, am 14. Januar 2026 verkündet und in Kraft getreten, Nationaler Wissenschaftsrat als zentrale Behörde

[^16]: [TAIDE offizielle Website](https://taide.stpi.niar.org.tw/) — – Leitende Behörde Nationaler Wissenschaftsrat, ausführende Stelle National Applied Research Laboratories, Projektstart am 27. April 2023
