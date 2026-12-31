---
title: 'Unterbrechung und Reparatur der Seekabel bei Matsu: Redundanz ist möglich, aber für Reparationsschiffe muss man sich in ausländische Warteschlangen einreihen'
description: 'Im Februar 2023 brachen beide Seekabel bei Matsu innerhalb von sechs Tagen; eine LINE-Nachricht brauchte 15 Minuten zum Versenden. 2025 geschah dasselbe, doch die Bewohner konnten weiterhin Geld abheben, da die Regierung die Mikrowellen-Redundanz auf 12,6 Gbps ausbaute und Satelliten als dritte Ebene hinzufügte. Die Dauer der eigentlichen Seekabelreparatur bleibt jedoch unverändert: Man muss auf ausländische Reparationsschiffe warten und auf günstiges Wetter hoffen; im Inland beträgt die durchschnittliche Reparaturdauer 108 Tage. Ein Gericht verurteilte einen Kapitän wegen Vorsatzes, doch ob es Auftraggeber gab, bleibt ungeklärt.'
date: 2026-12-30
category: 'Society'
tags:
  [
    'Seekabel',
    'Matsu',
    'Kommunikationsresilienz',
    'Gesellschaftliche Verteidigungsresilienz',
    'Chunghwa Telecom',
    'Ministerium für Digitale Entwicklung',
    'Grauzone',
  ]
subcategory: '社會韌性'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: false
readingTime: 14
researchReport: 'reports/research/2026-12/馬祖海纜斷線與修復.md'
image: '/article-images/society/dongyin-harbor-village-2017.webp'
imageCredit: '大頭家族'
imageLicense: 'CC BY-SA 2.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg'
curation: 'incubating'
rationale:
  why_this_hook: '從 2023 年一則等了十五分鐘的 LINE 訊息開場，再接 2025 年同樣兩條全斷卻能刷卡，讓讀者先感覺到備援投資的效果，才看見沒被補起來的修復排隊。'
  whats_excluded: '不列登陸站、機房、微波站位置與斷點距離，不整理目前仍在故障的纜線清單（敏感設施，需要時連回數發部頁面）；國際海纜與地緣政治全景留給〈海底電纜〉；兵推與演練推論不在範圍；2023 年修復延誤的「韓國公司棄標」只有單一來源的「據聞」，不寫。'
  where_it_hedges: '2023 年台馬二號修了「4 個月 23 天」只出自前數發部次長闕河鳴受訪；2023 年雙斷的肇事船只有 NCC 的「初判疑似」；宏泰 58 只寫到法院認定的不確定故意，不延伸到誰在背後指使；中華電信與數發部對同一條纜的狀態用詞不同，兩邊並列。'
  whos_pushing_back: '認為核心問題是中國蓄意破壞、文章把歸因寫得太保守的讀者；認為官方「不受影響」就是實情、文章放大地方抱怨的讀者；認為修纜船應由政府自建、或認為那是浪費的讀者。'
translatedFrom: 'Society/馬祖海纜斷線與修復.md'
sourceCommitSha: '73287583ad'
sourceContentHash: 'sha256:193baf00deb45d7b'
sourceBodyHash: 'sha256:a2f1c0d5acc83d39'
translatedAt: '2026-12-30T19:27:04+08:00'
translatedBy: 'ollama:gemma4:26b'
---

# Unterbrechung und Reparatur der Seekabel bei Matsu: Redundanz ist möglich, aber für Reparationsschiffe muss man sich in ausländische Warteschlangen einreihen

![Der Hafen von Dongyin und die Siedlung am Hang; im Vordergrund fährt ein orangefarbenes Schleppboot durch den Hafen bei klarem Himmel und blauem Meer](/article-images/society/dongyin-harbor-village-2017.webp)
_Dongyin, die nördlichste Insel der Matsu-Archipel, Sommer 2017. Als das Seekabel im Frühjahr 2026 beschädigt wurde, hielt man hier über zwanzig Tage lang mit Mikrowellenverbindungen durch. Foto: Da Tou Family, CC BY-SA 2.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg)._

Im Februar 2023 erinnerte sich Li Wen (李問), Vorsitzender des DPCC-Ortsverbandes der Landkreis Lienchiang auf Matsu, an die damalige Erfahrung beim Versenden von Nachrichten: „Alleine eine Textnachricht über LINE brauchte 15 bis 20 Minuten, um rauszukommen.“[^1]

In jenem Winter brachen innerhalb von sechs Tagen nacheinander die beiden Seekabel, die die Hauptinsel Taiwans mit Matsu verbinden. Das Online-Banking stand still, elektronische Zahlungen fielen aus, Buchungsseiten waren nicht erreichbar. Bewohner versammelten sich in dicken Jacken vor den Servicezentren von Chunghwa Telecom, nur um ein etwas schnelleres WLAN zu nutzen.[^1]

Zwei Jahre später, im Februar 2025, brachen dieselben beiden Kabel erneut nacheinander komplett aus. Dieses Mal hieß es in einer Pressemitteilung des Ministeriums für Digitale Entwicklung: Die lokale Bevölkerung könne „während der Reparaturarbeiten weiterhin alltägliche Dienste wie Geldabhebungen am Automaten, Kreditkartenzahlungen und Online-Transaktionen nutzen“.[^2]

> **30-Sekunden-Überblick:** Matsu kommuniziert über zwei Seekabel (Tai-Ma Nr. 2 und Tai-Ma Nr. 3) mit der Hauptinsel Taiwans; seit September 2026 kommt eine dritte Verbindung hinzu. Als 2023 beide Kabel ausfielen, betrug die Mikrowellen-Redundanz nur 2,2 Gbps – etwa ein Viertel der üblichen Spitzenlast. Matsu erlebte fast 50 Tage, in denen das „Tippen auf der Tastatur warten“ zum Alltag gehörte. Danach investierte die Regierung in den Ausbau der Mikrowellenverbindungen und den Aufbau von Satellitenkapazitäten. Als im Februar 2025 beide Kabel erneut ausfielen, lag die Mikrowellen-Kapazität bei 12,6 Gbps, was über der üblichen Spitzenlast von 9,5 Gbps liegt; die Behörden meldeten einen stabilen Dienst. Während die Ebene der Redundanz gestärkt wurde, hängt die Reparatur der Kabel selbst weiterhin davon ab, wann ein ausländisches Reparationsschiff verfügbar ist und das Wetter eine Reparatur zulässt. Da Taiwan keine eigenen Reparationsschiffe besitzt, stehen inländische Seekabel nach internationalen Kabeln in der Warteschlange; die durchschnittliche Reparaturdauer beträgt 108 Tage.

## Dieselbe Leitung: Anbieter spricht von „Kernfaserstörung“, Ministerium von „Kabelbruch“

Eine Schwierigkeit beim Lesen von Nachrichten über Seekabel ist, dass dieselbe Situation oft unterschiedlich beschrieben wird.

Ein Seekabel besteht nicht nur aus einer einzigen Glasfaser. Wenn ein Schleppnetz oder ein Anker einige Fasern beschädigt, können die restlichen Fasern weiterhin Daten übertragen – dies nennt man eine „Kernfaserstörung“ (芯線障礙). Im Oktober 2025 verfing sich das Schleppnetz eines chinesischen Fischerbootes in einem Ankerhaken eines versunkenen Schiffes und beschädigte dabei „zwei Fasern“ des Tai-Ma Nr. 2-Kabels; dies war die Formulierung, die im Gerichtsurteil verwendet wurde.[^3] Erst wenn alle Fasern unterbrochen sind, spricht man von einem „Kabelbruch“ (斷纜) oder einem „Totalausfall“. Nach einem Totalausfall wird die Kommunikation über Mikrowellen oder Satelliten umgeleitet; der Dienst bleibt bestehen, aber die Bandbreite reicht nicht aus, Webseiten laden langsam und Videos puffern – das ist eine „Geschwindigkeitsreduzierung“ (降速). Erst wenn beim Nutzer gar nichts mehr ankommt oder gesendet werden kann, spricht man in Schlagzeilen oft von einem „Netzausfall“ (斷網).

Das Problem ist, dass diese vier Begriffe nicht von derselben Instanz verwendet werden. Am frühen Morgen des 22. Januar 2025 trat am Tai-Ma Nr. 2 eine Störung auf. Das Ministerium für Digitale Entwicklung hielt am Vormittag eine Pressekonferenz ab und erklärte, nach vorläufiger Einschätzung läge bei beiden Tai-Ma-Kabeln eine „natürliche Degradation“ (自然劣化) vor.[^4] In einer späteren Pressemitteilung wurde präzisiert, dass das Tai-Ma Nr. 2-Kabel seit Oktober 2024 bereits mehrfach „Kernfaserbrüche“ erlitten habe, die restlichen Fasern jedoch die Kommunikation aufrechterhalten könnten.[^2] Chunghwa Telecom gab für dasselbe Kabel eine andere zeitliche Abfolge an: Teilweise Faserbrüche am 22. September 2024 und am 22. Januar 2025, ein Totalausfall erst am 16. Februar, wobei nach dem Totalausfall die „Kommunikation zwischen Taipeh und Matsu nicht beeinträchtigt“ sei.[^5] Als es am 6. Oktober 2026 erneut beim Tai-Ma Nr. 2 zu einem Vorfall kam, gab Chunghwa Telecom eine „Kernfaserstörung“ bekannt,[^14] während in der Störungstabelle des Ministeriums für dieselbe Leitung am selben Tag ein „Kabelbruch“ eingetragen war.[^26]

> 📝 **Anmerkung der Kuratoren**
> Wenn Sie von einem „Seekabelbruch“ lesen, stellen Sie zuerst drei Fragen: Sind nur einige Fasern oder das gesamte Kabel betroffen? Gibt es auf derselben Strecke ein zweites Kabel? Reicht die Bandbreite der Redundanz für wie viele Menschen aus? Die Antworten auf diese Fragen bestimmen, ob die Bewohner der Inseln jene Tage als „etwas langsam“ oder als „15 Minuten warten für eine Nachricht“ erleben. Da Anbieter, Ministerien, Lokaljournalisten und Bewohner oft unterschiedliche Fragen beantworten, muss man bei jedem Fachbegriff prüfen, wer ihn verwendet hat.

## Mikrowellen von 2,2 auf 12,6 Gbps ausgebaut

Bei dem Vorfall im Jahr 2023 fiel das Tai-Ma Nr. 2 am Abend des 2. Februar zuerst aus, woraufhin Matsu noch auf das Tai-Ma Nr. 3 ausweichen konnte. Am Mittag des 8. Februar fiel auch das Tai-Ma Nr. 3 aus,[^6] sodass Matsu nur noch über Mikrowellen verfügt.

Mikrowellen übertragen Signale von einer Antenne zur nächsten, ohne den Meeresboden zu nutzen, aber die Bandbreite ist wesentlich geringer. Damals betrug die Mikrowellenkapazität zwischen Taipeh und Matsu nur 2,2 Gbps. Chunghwa Telecom erweiterte diese im März notdürftig auf 3,8 Gbps, was immer noch weit unter der üblichen Spitzenlast von Matsu von 8 Gbps lag; eine Textnachricht verkürzte die Wartezeit von 15 Minuten auf ein bis zwei Minuten.[^1] Das Tai-Ma Nr. 3-Kabel wurde erst am 31. März repariert, was eine Phase der „Geschwindigkeitsreduzierung“ von etwa 50 Tagen bedeutete.[^1]

Nach diesem Ereignis wurde die Redundanz zu einem staatlich finanzierten Infrastrukturprojekt. Chunghwa Telecom baute neue Mikrowellenstationen; im Dezember 2023 wurde die Mikrowellenbandbreite von Taipeh nach Matsu auf 10,6 Gbps erhöht, was laut Anbieter als vollständige Redundanz für den Kommunikationsdienst zwischen Taipeh und Matsu ausreicht.[^7] Das Ministerium für Digitale Entwicklung subventionierte daraufhin ab 2023 den Bau von vier weiteren Mikrowellensystemen durch die Telekommunikationsanbieter.[^8] Als im Februar 2025 das Tai-Ma Nr. 2-Kabel erneut komplett ausfiel, betrug die Mikrowellenkapazität bereits 12,6 Gbps – höher als die übliche Spitzenlast von Matsu (9,5 Gbps) – und wurde vorrangig für Regierungsbehörden, Banken und Krankenhäuser reserviert.[^2]

```tw-bars
Mikrowellen-Redundanz zwischen Taipeh und Matsu: Mehr als verfünffacht in drei Jahren
Februar 2023 (beide Kabel ausgefallen) | 2,2 Gbps
März 2023 (Notfall-Erweiterung) | 3,8 Gbps
Dezember 2023 (neue Mikrowellenstation in Betrieb) | 10,6 Gbps
*Februar 2025 (erneuter Totalausfall beider Kabel) | 12,6 Gbps | Höher als die übliche Spitzenlast von 9,5 Gbps
Quelle: PTS News Lab, iThome (über Chunghwa Telecom), Pressemitteilungen des Ministeriums für Digitale Entwicklung
```

Satelliten bilden die dritte Ebene. Bis September 2026 hatte das Ministerium für Digitale Entwicklung in Matsu neun OneWeb-Low-Earth-Orbit (LEO)-Terminals und ein SES-Medium-Earth-Orbit (MEO)-Terminal installiert; zudem ist der Einsatz von Amazon LEO-Satelliten für das zweite Quartal 2027 geplant.[^8] Huang Sheng-hsiung (黃勝雄), Vorsitzender und CEO des Taiwan Network Information Center, vertritt die Ansicht, dass die zwei Seekabel als gegenseitige Redundanz normalerweise ausreichen: „Fällt eines aus, kann das andere die 100 % Last tragen. Fallen beide gleichzeitig aus, ist der Datendurchsatz gleich null.“ Seine Erwartungen an Satelliten sind jedoch zurückhaltend: „Gibt es weltweit Kommunikationsdienste, die von Seekabeln auf Satelliten umschalten? Kommerziell ist das noch nie vorgekommen.“[^9] Als Referenz dienen die Zahlen der US-amerikanischen Federal Communications Commission (FCC): Satelliten machen nur 0,37 % der internationalen Kommunikationskapazität der USA aus.[^10] Der Nutzen von Satelliten liegt darin, dass Regierungen und kritische Einrichtungen im schlimmsten Fall verbunden bleiben, auch wenn sie nicht das tägliche Internetvolumen einer ganzen Insel tragen können.

Im September 2026 blickte die Ministerin für Digitale Entwicklung, Lin Yi-ching (林宜敬), auf diesen Weg zurück und sagte, dass Matsu in den Jahren 2023 und 2025 „zweimal einen Totalausfall der Seekabel erlebt habe“, wobei es beim zweiten Mal dank der vorzeitigen Mikrowellen-Erweiterung und des Satellitenausbaus „keinen Netzausfall“ gegeben habe.[^11]

## Offizielle Meldung „keine Beeinträchtigung“, während das Rathaus von Beigan wartet

Ob eine „Beeinträchtigung“ vorliegt, hängt vom Standpunkt ab.

Am Vormittag des 22. Januar 2025 sagte Wu Chin-ping (吳金平), der Bürgermeister von Beigan, gegenüber einem Reporter von PTS: „Nach dem Kabelbruch sind unsere Dokumentensysteme im Netz extrem langsam geworden (laggy). Wenn wichtige Dokumente eintreffen, können wir sie nicht sofort sehen oder bearbeiten, was sehr problematisch ist.“ Im selben Bericht sagte der Matsu-Bewohner Chou Hsiao-ma (周小馬), dass das Internet zeitweise unterbrochen war und nun durch Mikrowellen gestützt werde: „Aber wenn die Leute während der Spitzenzeiten das Netz nutzen, kann es trotzdem zu gewissen Beeinträchtigungen kommen.“[^4] Die offizielle Aussage an jenem Tag lautete, die Mikrowellen-Redundanz sei vollständig. Beide Aussagen sind wahr: Geldabhebungen und Kartenzahlungen waren im Wesentlichen gesichert, aber Dokumentensysteme und die Nutzung während der Spitzenzeiten verlangsamten sich.

![Karte der Verwaltungsbezirke der Matsu-Archipel; die vier Gemeinden Nangan, Beigan, Juguang und Dongyin sind farblich markiert. Dongyin liegt oben rechts, getrennt durch das Meer von den anderen drei Gemeinden](/article-images/society/lienchiang-county-map-2019.webp)
_Die vier Gemeinden und fünf Inseln des Landkreises Lienchiang. Dongyin liegt im Norden, getrennt durch eine Wasserfläche von Nangan und Beigan. Wo das Seekabel bricht, entscheidet darüber, welche Gemeinde zuerst betroffen ist. Karte: Momocalbee, CC BY-SA 4.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg)._

Die Diskrepanz des Jahres 2026 traf Dongyin. Das Tai-Ma Nr. 2-Kabel fiel am 7. März komplett aus,[^12] und auch der Abschnitt des Tai-Ma Nr. 3, der Dongyin mit Beigan verbindet, war beschädigt. Die Internet- und Kommunikationsversorgung in Dongyin war über zwanzig Tage lang „vollständig auf das Mikrowellen-Redundanzsystem angewiesen“; das Kabelfernsehen konnte erst wieder normal empfangen werden, nachdem beide Kabel repariert waren. Am 21. Mai besuchte Chen Tzu-lin (陳子驎), der Vorsitzende des Gemeinderats von Dongyin, zusammen mit Ratsmitgliedern das Chunghwa Telecom Service Center in Dongyin, um nach dem Reparaturfortschritt zu fragen.[^13] Das Tai-Ma Nr. 2-Kabel wurde erst am 25. Mai wieder in Betrieb genommen – 79 Tage nach dem Totalausfall.[^12] Im selben Jahr erklärten die Störungsmeldungen von Chunghwa Telecom für das Tai-Ma Nr. 3 und Nr. 2: „Der Kommunikationsdienst wurde umgehend umgeleitet, die Kundendienste sind nicht beeinträchtigt.“[^14]

Liest man diese Aussagen zusammen, erkennt man: Das Ziel der Redundanz ist die Sicherung kritischer Dienste und des allgemeinen Internetzugangs – und das wurde erreicht. TV-Signale, hohe Datenlasten oder reibungslose Nutzung während der Spitzenzeiten waren nie Teil des Versprechens der Redundanz. Die offizielle Meldung „keine Beeinträchtigung“ bezog sich auf Ersteres; der Gemeinderat von Dongyin sorgte sich um Letzteres. Da keine systematischen Messprotokolle über die Geschwindigkeit während der Ausfallzeiten vorliegen, lässt sich nur anhand lokaler Berichte und Aussagen von Bürgermeistern und Bewohnern rekonstruieren, wie stark die Verlangsamung tatsächlich war.

## Reparationsschiffe kommen aus dem Ausland, inländische Kabel stehen hinten an

Selbst eine gute Redundanz ist nur ein Provisorium. Das Internet kehrt erst nach Matsu zurück, wenn das Seekabel an Bord eines Schiffes gehoben, repariert und wieder auf den Meeresgrund abgesenkt wurde – und wie schnell dieser Moment eintritt, kann Taiwan nicht selbst bestimmen.

Taiwan besitzt keine eigenen Seekabel-Reparationsschiffe. Chunghwa Telecom ist Mitglied in zwei Reparationsorganisationen: der Yokohama-Region sowie der Region Südostasien/Indischer Ozean. „Insgesamt stehen 6 Schiffe zur Verfügung, die nach Taiwan kommen können“, wobei die Schiffe Japan, Südkorea, Singapur usw. gehören. Wenn mehrere Seekabel gleichzeitig ausfallen, müssen sie sich gemäß den Reparaturregeln in eine Warteschlange einreihen.[^9] Im Januar 2025 fiel das internationale TPE-Seekabel vor der Nordostküste Taiwans aus; das japanische Reparationsschiff _KDDI Ocean Link_ traf am 13. Januar ein und schloss die Reparatur am Abend des 20. Januars ab. Zur gleichen Zeit wurden für die beiden Tai-Ma-Kabel singapurische Schiffe (_Cable Retriever_) angefordert; der Fortschritt hing von den Meeresbedingungen ab.[^9]

Internationale Kabel werden schneller repariert, da sie von Joint Ventures mehrerer Telekommunikationsanbieter betrieben werden, die auch gemeinsam die Reparationsflotte finanzieren. Der ehemalige stellvertretende Minister für Digitale Entwicklung, Chue He-ming (闕河鳴), erklärte: „Die Aktionärsstruktur der Seekabel und der Reparationsschiffe ist fast identisch, weshalb sie bei der Terminplanung eine höhere Priorität genießen.“ Inländische Kabel gehören allein Chunghwa Telecom, weshalb sie in der Rangfolge weiter hinten stehen.[^9] Bei einem Totalausfall der Tai-Ma-Kabel im Mai 2022 wurden sie durch andere Kabeln in der Warteschlange überholt; zudem verzögerte sich die Reparatur, weil mehrere Besatzungsmitglieder des Reparationsschiffs aufgrund von COVID-19 in Quarantäne mussten.[^9] Bei dem Vorfall im Jahr 2023 dauerte die Reparatur des Tai-Ma Nr. 2 laut Chue He-ming „4 Monate und 23 Tage“.[^9] Dies ist die einzige Quelle für diese Zahl; es gibt keine offiziellen Meldungen von Chunghwa Telecom oder dem Ministerium über das genaue Abschlussdatum der Reparatur in jenem Jahr.

```tw-bars
Tage vom Totalausfall bis zur Reparatur der Tai-Ma-Seekabel
2022 Tai-Ma Nr. 2 | 6 Tage | Das andere Kabel war bereits ausgefallen, Schiff war vorreserviert
2023 Tai-Ma Nr. 3 | 51 Tage
2025 Tai-Ma Nr. 3 | 46 Tage
2025 Tai-Ma Nr. 2 | 26 Tage
*2026 Tai-Ma Nr. 2 | 79 Tage | In Dongyin waren über 20 Tage nur Mikrowellen verfügbar
Quelle: CNA, PTS, Pressemitteilungen des Ministeriums für Digitale Entwicklung, Chunghwa Telecom (via CNA), United Daily News. Anzahl der Tage = Reparaturtag minus Ausfalltag
```

Die Anzahl der Tage in dieser Tabelle steht nicht im Zusammenhang mit dem Ausbau der Redundanz. Obwohl die Mikrowellenkapazität 2025 ausreichend war, dauerte die Reparatur des Tai-Ma Nr. 3 dennoch 46 Tage. Selbst als das Tai-Ma Nr. 4 im Jahr 2026 fast fertiggestellt war, dauerte die Reparatur des Tai-Ma Nr. 2 immer noch 79 Tage. Das Ministerium für Digitale Entwicklung hat 2026 drei Maßnahmen zur „Beschleunigung der Seekabelreparatur“ eingeführt und subventioniert etwa NT$27,94 Millionen, mit dem Ziel, die Reparaturzeit auf 64 bis 86 Tage zu senken (im Vergleich zum inländischen Durchschnitt von 108 Tagen).[^8] Ein globaler Referenzwert ist das Branchenmagazin _SubTel Forum_, das für 2023 eine weltweite durchschnittliche Reparaturdauer von 40 Tagen statistisch erfasst – wobei die Reparaturzeiten jährlich steigen, da der Ausbau der Flotte nicht mit der Zunahme der Seekabel Schritt halten kann.[^10]

## Eine Reparatur kostet 18 Millionen; 70 % gehen an das Schiff

Wie viel eine Reparatur kostet, war bisher nur als grobe Schätzung von Journalisten bekannt: Inländische Seekabelreparaturen kosten etwa 10 bis 20 Millionen NT$.[^9] Im März 2026 legte ein Zivilurteil des Bezirksgerichts Tainan die Kosten einer einzelnen Reparatur detailliert offen.

Es geht um den Fall „Hongtai 58“: Am 25. Februar 2025 um 03:04 Uhr erhielt das Rechenzentrum von Chunghwa Telecom eine Meldung über einen Linienbruch des Tai-Peng Nr. 3-Kabels; um 03:24 Uhr wurde die Küstenwache informiert.[^15] In der Folge forderte Chunghwa Telecom Schadensersatz vom Kapitän. Das Gericht setzte die Reparaturkosten aus sieben Posten fest:[^15]

```tw-bars
Kostenstruktur einer Seekabelreparatur (Schadensersatzfall Hongtai 58, in NT$)
*Seekabel-Reparationsschiff | 13.276.256
Begleitschiff (Escort) | 1.845.333
Lotsen, Schlepper, Schifffahrtsagentur | 1.822.089
Materialtransport | 610.000
Techniker für Tests im Rechenzentrum | 373.696
Personal auf dem Reparationsschiff | 186.848
Seekabel und Verbindungsmaterial (nach Abschreibung) | 108.176
Quelle: Bezirksgericht Tainan, Zivilurteil Nr. 233 (2026-03-24)
```

Die Summe aller sieben Posten beläuft sich auf 18.222.398 NT$. Allein die Miete des Reparationsschiffs macht 73 % der Kosten aus, Begleitschiffe und Schifffahrtsagenturen beanspruchen jeweils etwa 10 %. Das Material selbst ist am günstigsten: Das Kabel wurde 2014 fertiggestellt und hatte zum Zeitpunkt des Bruchs eine Lebensdauer von über zehn Jahren; die Materialkosten von über 1,18 Millionen NT$ wurden nach Abschreibung auf nur etwa 108.000 NT$ beziffert.[^15] Mit anderen Worten: Der Großteil des Geldes für die Seekabelreparatur fließt in die „Anreise des Schiffes“, was erklärt, warum die Warteschlange so kritisch ist.

Wer die Kosten trägt, ist umstritten. Chunghwa Telecoms Vorstandsvorsitzender, Chien Chih-cheng (簡志誠), erklärte, dass der Aufbau einer eigenen Reparationsflotte „wirtschaftlich vermutlich nicht rentabel“ sei; das Unternehmen hofft auf staatliche Subventionen für inländische Seekabelreparaturen. Chue He-ming entgegnete: „Die aktuellen Mikrowellen- und Satelliten-Redundanzen werden zu 100 % vom Staat finanziert. Da die Seekabel jedoch ein profitables Geschäft sind, würde eine staatliche Finanzierung der Reparaturen dem Prinzip der Privatisierung von Chunghwa Telecom widersprechen.“[^9] Es gibt derzeit zwei Fälle von Schadensersatz durch Verursacher: Im Fall Hongtai 58 wurde dies gerichtlich entschieden,[^15] während der Kapitän des Schiffes Min-Lian-Yu 60138 bereits während der Ermittlungen einen Vergleich mit Chunghwa Telecom schloss.[^3]

## Das Gericht urteilte auf Vorsatz, aber nicht, wer den Auftrag gab

Wenn ein Seekabel bricht, wollen alle wissen: Wer war es? Wie tief die Aufklärung geht, variiert von Fall zu Fall.

Hongtai 58 war ein Frachter unter togolesischer Flagge; der Kapitän und die Besatzung waren chinesische Staatsbürger. Das Bezirksgericht Tainan stellte fest, dass das Gebiet eine ausgewiesene Sperrzone für Ankerungen war und die elektronische Seekarte an Bord die Position des Kabels anzeigte. Dennoch befahl der Kapitän das Auswerfen des Ankers; da dieser nicht hielt, „tanzte“ der Rumpf in einer Zickzack-Bewegung, wodurch das Tai-Peng Nr. 3-Kabel während des Verdrängens durch die Küstenwache und des Einholens des Ankers riss. Das Gericht urteilte auf „unbestimmten Vorsatz zur Beschädigung der Leitung“ (基於毀壞纜線之不確定故意) und verurteilte ihn im Juni 2025 zu drei Jahren Haft; die Berufung wurde abgewiesen.[^16][^15] Der Kapitän sagte vor Gericht: „Ich habe zwar pflichtwidrig gehandelt, aber ich wollte das Kabel nicht absichtlich beschädigen.“[^16]

Der zuständige Staatsanwalt des Bezirksgerichts Tainan, Hsu Shu-han (徐書翰), führte eine forensische Untersuchung der Mobiltelefone der Besatzung durch, fand jedoch keine Gespräche mit Bezug zu nationaler Sicherheit oder Politik. Auf die Frage, wer die Anteilseigner hinter dem Schiffseigentümer seien, antwortete er: „Das lässt sich aus den Daten in Taiwan nicht feststellen.“[^9] Das Gericht bestätigte somit, dass der Kapitän trotz des Wissens um die mögliche Beschädigung handelte; ob es jedoch Befehlshaber gab, wurde juristisch nicht geklärt.

![Die Gedenktafel „Nördliche Grenze des Landes“ auf einer Aussichtsplattform an einer Klippe in Dongyin; am Boden sind Breitengrad und Längengrad markiert, im Hintergrund das graue Meer](/article-images/society/dongyin-northernmost-frontier-2019.webp)
_Die Gedenktafel „Nördliche Grenze des Landes“ in Dongyin. Der nördlichste Punkt der effektiven Verwaltung Taiwans liegt sehr nah an der chinesischen Küste; die Ursachen für Seekabelunfälle werden oft in diesen Gewässern debattiert. Foto: Viy4092, CC BY-SA 4.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg)._

Der Fall des chinesischen Fischerbootes Min-Lian-Yu 60138, das im Oktober 2025 zwei Fasern des Tai-Ma Nr. 2 beschädigte, verlief anders. Das Bezirksgericht Lienchiang stellte fest, dass das Navigationssystem an Bord die Seekabel markiert hatte, der Kapitän beim Fischen jedoch „unachtsam“ war. Er wurde wegen fahrlässiger Beschädigung eines Seekabels zu drei Monaten Haft (oder Geldstrafe) verurteilt; er gestand die Tat während der Ermittlungen und schloss einen Vergleich mit Chunghwa Telecom.[^3] Im Januar 2026 wurde der Kapitän ausgewiesen. Die Küstenwache nutzte beide Fälle, um das juristische Prinzip zu erläutern: „Vorsatz ist Vorsatz, Unfälle sind Unfälle.“[^17]

Viele andere Fälle bleiben auf einer früheren Ebene stehen. So wurde etwa das kamerunische Frachtschiff Shunxing 39, das am 3. Januar 2025 das internationale TPE-Kabel beschädigte, von Liang Wen-chieh (梁文傑), dem stellvertretenden Kommissar des Mainland Affairs Council, wie folgt kommentiert: „Es gibt Anzeichen, dass es dieses Schiff gewesen sein könnte, aber anhand der Spur kann die tatsächliche Absicht noch nicht bestätigt werden.“[^18] Bei dem Doppelausfall auf Matsu im Jahr 2023 vermutete die NCC (National Communications Commission) basierend auf Daten von Chunghwa Telecom, dass das Tai-Ma Nr. 2 durch ein chinesisches Fischerboot und das Tai-Ma Nr. 3 durch ein chinesisches Frachtschiff beschädigt worden sein könnte. Chunghwa Telecom erstattete Anzeige bei der Küstenwache,[^6][^19] doch in den öffentlichen Unterlagen finden sich keine Informationen über spätere Anklagen oder Urteile. Das Ministerium für Digitale Entwicklung beurteilt äußere Einwirkungen anhand der Form der Bruchstelle, Bildmaterial vor Ort sowie der Übereinstimmung von Schiffspur und Bruchpunkt.[^20]

Die Debatte um die Ursachen weitet sich auf die Politik aus: Nach dem Vorfall mit der Shunxing 39 bezeichnete der DPP-Abgeordnete Chen Kuan-ting (陳冠廷) dies als „Grauzonen-Nötigung durch externe Kräfte“, während der KMT-Abgeordnete Chen Yu-chen (陳玉珍) mahnte, vor Veröffentlichung der Untersuchungsergebnisse keine voreiligen Anschuldigungen zu erheben, um keine Panik in der Bevölkerung zu schüren.[^21] Das chinesische Büro für Taiwanangelegenheiten (TAO) bezeichnete die Seekabelbeschädigung als „häufigen Seeunfall“, der weltweit jährlich über hundert Mal vorkomme, und kritisierte den DPP für „reine Spekulationen“.[^18] Nach dem Urteil im Fall Hongtai 58 behaupteten die chinesische Polizei und das TAO zudem, zwei Taiwaner hätten das Schiff für Schmuggeloperationen gesteuert, und setzten Belohnungen aus. Die Küstenwache entgegnete daraufhin, dass der Kapitän und die Besatzung alle chinesische Staatsbürger seien und das Gericht bereits ein rechtskräftiges Urteil gefällt habe.[^22] Die Behauptungen der chinesischen Seite wurden in den taiwanesischen Gerichtsverfahren nicht durch Beweise gestützt, und das Urteil behandelte das Thema Schmuggel nicht.

## Nach der Inbetriebnahme des dritten Kabels

Am 18. September 2026 wurde das Tai-Ma Nr. 4 in Betrieb genommen. Mit einer Gesamtlänge von etwa 294 km umgeht die Route gezielt Fischereirechte und Fanggebiete. Es handelt sich um ein 24-Faser-Kabel mit doppelter Panzerung, das mittels Pflugmethode in einer Tiefe von 2,5 Metern verlegt wurde. Dies war das erste langfristige Seekabelprojekt auf See, das von einem lokalen Team (Oriental Wind Energy) als Generalunternehmer durchgeführt wurde.[^23] Die Gesamtkosten beliefen sich auf etwa 1,442 Milliarden NT$, wovon das Ministerium für Digitale Entwicklung etwa 165 Millionen NT$ subventionierte.[^11] Damit erhöht sich die Anzahl der Kabel zwischen Taipeh und Matsu von zwei auf drei, und die Kapazität steigt auf etwa 1,9 Tbps.[^23]

Auch rechtlich wurde eine Lücke geschlossen: Im Dezember 2025 verabschiedete das Legislative Yuan die „Sieben Seekabel-Gesetze“, nach denen Werkzeuge und Schiffe, die Seekabelausrüstung gefährden, direkt beschlagnahmt werden können.[^24] Im Januar 2026 lobten die Kontrollratsmitglieder Yeh Yi-chin (葉宜津) und Lai Ting-ming (賴鼎銘) in ihrem Untersuchungsbericht diese Gesetzesänderungen, wiesen jedoch darauf hin, dass der aktuelle Mechanismus „eher auf die nachträgliche Behandlung nach einem Kabelbruch konzentriert“ sei. Die Meldung von hochgefährdeten Schiffen vor einem Bruch sei noch nicht vollständig institutionalisiert. Zudem wiesen sie darauf hin, dass das Abschalten oder Fälschen des automatischen Identifikationssystems (AIS) durch Geisterflotten die Überwachung auf See erschwere.[^25] Laut Statistiken der Nationalen Sicherheitsbehörde brachen die Seekabel um Taiwan in den letzten drei Jahren durchschnittlich 7 bis 8 Mal pro Jahr; Gründe waren unter anderem Faserdegradation, Sandabsaugungen, Schleppnetze und Anker.[^9] Die Statistik des Ministeriums für Digitale Entwicklung zeigt ebenfalls durchschnittlich 7 bis 8 Störungen pro Jahr, wobei das Ministerium betont, dass die meisten auf menschliche Faktoren wie Ankerbeschädigungen oder Grundschleppnetzfischerei zurückzuführen seien.[^11]

Drei Kabel, zwei Ebenen der Redundanz und ein neuer Rechtsrahmen sollen verhindern, dass ein nächster Ausfall so gravierend wird wie im Jahr 2023. Die Planung der Reparationsschiffe bleibt jedoch in den ausländischen Flottenbereichen. Weniger als drei Wochen nach der Inbetriebnahme des Tai-Ma Nr. 4 kam es am 6. Oktober 2026 erneut zu einem Vorfall beim Tai-Ma Nr. 2. Chunghwa Telecom meldete eine Kernfaserstörung und gab an, dass die Kundendienste nicht beeinträchtigt seien,[^14] während die Störungstabelle des Ministeriums diesen Fall als Kabelbruch eintrug.[^26]

In der am 24. Dezember vom Ministerium aktualisierten Tabelle für Seekabelstörungen sind für die Verbindung zwischen Taipeh und Matsu noch Reparaturen ausstehend, wobei jede Zeile ein voraussichtliches Reparaturdatum enthält. Am Ende der Tabelle steht in kleiner Schrift: „Alle voraussichtlichen Reparaturzeiten unterliegen der Verfügbarkeit von Reparationsschiffen und den Meeresbedingungen.“[^26]

Die LINE-Nachricht, für die man 2023 fünfzehn Minuten warten musste, wird heute wahrscheinlich in wenigen Sekunden versendet. Aber auf das Schiff, das das Seekabel wieder verbindet, muss Matsu weiterhin warten.

---

**Weiterführende Literatur**:

- [Seekabel: Der Siliziumschild ist von oben sichtbar, die Lebensader unten unsichtbar](/de/technology/submarine-cables-taiwan-lifeline) — Ein Blick auf Taiwans globales Netzwerk aus der Perspektive internationaler Seekabel, Landungspunkte und Geopolitik; dieser Artikel behandelt den Teil der Inseln.
- [Gesellschaftliche Verteidigungsresilienz: Ein Handbuch für 9,8 Millionen Haushalte](/de/society/whole-of-society-defense-resilience) — Seekabel und Kommunikation als Teil der Achse „Informations- und Finanznetzwerke“ der gesellschaftlichen Resilienz.
- [Stromnetz-Resilienz](/de/society/taiwan-grid-resilience) — Eine weitere unsichtbare Lebensader: Wie Redundanz und Reparatur bei Stromausfällen koordiniert werden.
- [Lienchiang-Landkreis](/de/geography/lienchiang-county) — Geografie, Siedlungen und Kriegsgeschichte der fünf Inseln von Matsu; Verständnis dafür, warum hier Kabelbrüche zuerst spürbar sind.
- [Taiwanesisches Unternehmen: Chunghwa Telecom](/de/economy/taiwan-companies-chunghwa-telecom) — Das Unternehmen, dem alle inländischen Seekabel gehören, mit seiner Geschichte von staatlich zu privat.

## Bildquellen

Dieser Artikel verwendet 3 Bilder unter Creative Commons Lizenz, die alle im Cache `public/article-images/society/` gespeichert sind, um die Last der Quellserver zu vermeiden.

- [Hafen und Siedlung in Dongyin](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg) — Foto: Da Tou Family, 2017-07-21, CC BY-SA 2.0 (Hero-Bild)
- [Karte der Verwaltungsbezirke des Landkreises Lienchiang](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg) — Karte: Momocalbee, 2019-12-22, CC BY-SA 4.0
- [Gedenktafel „Nördliche Grenze des Landes“ in Dongyin](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg) — Foto: Viy4092, 2019-04-25, CC BY-SA 4.0

## Referenzen

[^1]: [Krise im Taiwansträßchen unter der Wasseroberfläche? Seekabel: Ein neues Kapitel in Chinas Grauzonenstrategie (PTS News Lab, 2023-07-30)](https://news.pts.org.tw/projects/taiwan-submarine-cable/) — Digitale Reportage von PTS über die 50-tägige Internetunterbrechung auf Matsu nach dem Ausfall der Kabel Tai-Ma Nr. 2 und 3 im Februar 2023, inklusive Interviews mit Li Wen und Szenen von Bewohnern vor Chunghwa Telecom sowie den Vergleich zwischen 2,2 Gbps Mikrowellen und der Spitzenlast von 8 Gbps.

[^2]: [Totalausfall des Tai-Ma Nr. 2 Seekabels: Ministerium für Digitale Entwicklung aktiviert Mikrowellen-Redundanz und beschleunigt Reparaturarbeiten (Ministerium für Digitale Entwicklung, 2025-02-17)](https://moda.gov.tw/press/press-releases/15210) — Pressemitteilung über den Totalausfall des Tai-Ma Nr. 2 am 16. Februar 2025 nach vorangegangenen Faserbrüchen; Einsatz von 12,6 Gbps Mikrowellen (über der Spitzenlast von 9,5 Gbps) zur Priorisierung von Behörden, Banken und Krankenhäusern.

[^3]: [Urteil des Bezirksgerichts Lianjiang, Fujian, Fall Nr. 20 (Strafrecht), 2025-12-04](https://data.judicial.gov.tw/opendl/JDocFile/LCDM/114%2c%e8%a8%b4%2c20%2c20251204%2c1.pdf) — Volltext des Urteils im Fall Min-Lian-Yu 60138; Feststellung, dass ein Schleppnetz an einem versunkenen Anker hängen blieb und zwei Fasern des Tai-Ma Nr. 2 beschädigte; Verurteilung wegen fahrlässiger Beschädigung und Hinweis auf Vergleich mit Chunghwa Telecom.

[^4]: [Vorläufige Einschätzung der Kabelbrüche bei Tai-Ma als Degradation: Ministerium für Digitale Entwicklung verspricht Reparatur bis spätestens Februar (PTS News, 2025-01-22)](https://news.pts.org.tw/article/735009) — Bericht über die Pressekonferenz des Ministeriums zur Mikrowellen-Redundanz sowie Interviews mit dem Bewohner Chou Hsiao-ma und Bürgermeister Wu Chin-ping über Verzögerungen in den Systemen.

[^5]: [Chunghwa Telecom: Reparatur von Tai-Ma Nr. 2 stellt Kommunikation wieder her (CNA via Yahoo Finance, 2025-03-14)](https://tw.stock.yahoo.com/news/%E4%B8%AD%E8%8F%AF%E9%9B%BB-%E5%8F%B0%E9%A6%AC%E7%AC%AC2%E6%B5%B7%E7%BA%9C%E4%BF%AE%E5%BE%A9-%E6%81%A2%E5%BE%A9%E9%9B%99%E6%B5%B7%E7%BA%9C%E9%80%9A%E4%BF%A1-110514829.html) — CNA berichtet über die Pressemitteilung von Chunghwa Telecom: Faserbrüche am 22.09.2024 und 22.01.2025, Totalausfall am 16.02., Reparatur von Tai-Ma Nr. 3 am 02.03. und Tai-Ma Nr. 2 am 14.03.

[^6]: [Unterbrechung der Tai-Ma-Seekabel; NCC: Vorläufige Vermutung einer Beschädigung durch chinesische Schiffe (TechNews, 2023-02-17)](https://technews.tw/2023/02/17/the-submarine-cable-was-damaged-suspected-to-be-caused-by-chinese-ship/) — Bericht über die Ausfälle am 02.02. und 08.02.2023 sowie die Information, dass das erste Reparationsschiff frühestens am 20. April eintreffen kann.

[^7]: [Um Wiederholung der Unterbrechung auf Matsu zu vermeiden: Chunghwa Telecom stärkt Resilienz durch Mikrowellen-Redundanz (iThome, 2023-12-26)](https://www.ithome.com.tw/news/160550) — Bericht über den Bau zweier neuer Mikrowellenstationen und die Erhöhung der Bandbreite auf 10,6 Gbps im Dezember 2023.

[^8]: [Tai-Peng Nr. 4 und Peng-Jin Nr. 4 sollen bis Jahresende fertiggestellt werden: Ministerium für Digitale Entwicklung schafft Land-See-Luft-Redundanz (Economic Daily News, 2026-09-18)](https://money.udn.com/money/story/7307/9762604) — Zusammenfassung der Redundanzstrategie (Seekabel, Mikrowelle, Satellit) und der geplanten OneWeb/SES/Amazon-Terminals.

[^9]: [Herausforderungen für Taiwans „digitale Lebensader“ angesichts der Seekabel-Krise (報導者, 2025-02-12)](https://www.twreporter.org/a/damaged-undersea-cables-raises-alarm-in-taiwan) — Tiefenbericht mit Interviews zu Reparationsflotten, Warteschlangen, Kosten und den Ermittlungen im Fall Hongtai 58.

[^10]: [Submarine Cables Face Increasing Threats Amid Geopolitical Tensions and Limited Repair Capacity (Recorded Future Insikt Group, 2025-07)](https://www.recordedfuture.com/research/submarine-cables-face-increasing-threats) — Englischer Forschungsbericht über globale Bedrohungen für Seekabel, unter Verwendung von FCC-Daten und SubTel Forum Statistiken.

[^11]: [Inbetriebnahme des Tai-Ma Nr. 4 Seekabels verbessert Redundanz (Commercial Times, 2026-09-19)](https://www.ctee.com.tw/news/20260919700063-439901) — Bericht über die Zeremonie zur Inbetriebnahme des neuen Kabels und Rückblicke der Ministerin Lin Yi-ching auf die Ausfälle von 2023 und 2025.

[^12]: [Totalausfall des Tai-Ma Nr. 2 im März; Chunghwa Telecom schließt Reparatur am 25. Mai ab, Dongyin wieder online (United Daily News, 2026-05-26)](https://udn.com/news/story/7238/9527075) — Bericht über den Ausfall am 07.03.2026 und die Wiederherstellung der Verbindung in Dongyin am 25.05.2026.

[^13]: [Dongyin auf Mikrowellen angewiesen; Reparatur des Tai-Ma Nr. 2 voraussichtlich Ende Mai (Liberty Times, 2026-05-22)](https://news.ltn.com.tw/news/life/breakingnews/5445567) — Lokaler Bericht über die Abhängigkeit von Mikrowellen und den Besuch des Gemeinderats bei Chunghwa Telecom.

[^14]: [Störungserklärung Tai-Ma Nr. 2 (Chunghwa Telecom, 2026-10-06)](https://www.cht.com.tw/home/cht/messages/2026/msg-261006-025211) — Offizielle Mitteilung über eine Kernfaserstörung am Tai-Ma Nr. 2; identische Formulierung wie bei der Störung von Tai-Ma Nr. 3 am 05.06.2026 (https://www.cht.com.tw/home/cht/messages/2026/msg-260605-085608).

[^15]: [Zivilurteil des Bezirksgerichts Tainan, Fall Nr. 233 (2026-03-24)](https://data.judicial.gov.tw/opendl/JDocFile/TNDV/114%2c%e9%87%8d%e8%a8%b4%2c233%2c20260324%2c1.pdf) — Volltext des Urteils über den Schadensersatzanspruch von Chunghwa Telecom gegen den Kapitän der Hongtai 58, inklusive Kostenaufstellung.

[^16]: [Strafurteil des Bezirksgerichts Tainan, Fall Nr. 235 (2025-06-12)](https://data.judicial.gov.tw/opendl/JDocFile/TNDM/114%2c%e8%a8%b4%2c235%2c20250612%2c1.pdf) — Erstinstanzliches Urteil im Fall Hongtai 58; Verurteilung wegen vorsätzlicher Beschädigung der Leitung.

[^17]: [Chinesisches Fischerboot beschädigt Tai-Ma Nr. 2 Seekabel; Gericht spricht „keinen Vorsatz“ aus! Kapitän ausgewiesen (Ettoday, 2026-01-09)](https://news.nextapple.com/local/20260109/34684A3CBB994492C868FBCBD5E46CD0) — Bericht über die Ausweisung des Kapitäns und das Prinzip der Unterscheidung zwischen Vorsatz und Unfall.

[^18]: [Chinesisches Frachtschiff beschädigt taiwanesisches Seekabel; TAO nennt es „häufigen Seeunfall“ (PTS News, 2025-01-09)](https://news.pts.org.tw/article/732998) — Bericht über die Reaktionen auf den Vorfall mit der Shunxing 39.

[^19]: [Totalausfall der Tai-Ma-Seekabel; NCC vermutet chinesische Beteiligung (PTS News, 2023-02-17)](https://news.pts.org.tw/article/623476) — Bericht über die vorläufige Einschätzung der NCC bezüglich der Schäden durch chinesische Schiffe.

[^20]: [Lücke in der Gesetzgebung schließen! Ministerium für Digitale Entwicklung etabliert Standards zur Schadensfeststellung (Liberty Times Finance, 2026-04-03)](https://ec.ltn.com.tw/article/breakingnews/5392164) — Interview über die Kriterien zur Identifizierung von Fremdeinwirkungen auf Seekabel.

[^21]: [Shunxing 39 kappt Seekabel; DPP sieht Grauzonen-Taktik, KMT warnt vor Panikmache (Xin Chuan Media, 2025-01-06)](https://www.cmmedia.com.tw/home/articles/51701) — Bericht über die politischen Reaktionen der Abgeordneten Chen Kuan-ting und Chen Yu-chen.

[^22]: [Chinesisches Frachtschiff Hongtai 58 beschädigt Seekabel; TAO behauptet Schmuggel durch Taiwaner (PTS News, 2025-12-24)](https://news.pts.org.tw/article/787318) — Bericht über die Behauptungen des TAO und die Antwort der Küstenwache.

[^23]: [Inbetriebnahme des Tai-Ma Nr. 4 Seekabels; Route umgeht Fischereigebiete zur Risikominimierung (PTS News, 2026-09-18)](https://news.pts.org.tw/article/827628) — Details zum Bau und zur Kapazität des neuen Kabels.

[^24]: [Legislativrat verabschiedet „Sieben Seekabel-Gesetze“; illegale Beeinträchtigung kann zur Beschlagnahmung führen (Newtalk, 2025-12-16)](https://newtalk.tw/news/view/2025-12-16/1009964) — Bericht über die Gesetzesänderungen zum Schutz der Telekommunikationsinfrastruktur.

[^25]: [Kontrollrat: Fortschritte in der Gesetzgebung begrüßt, aber Meldewesen vor Kabelbrüchen stärken (CNA via United Daily News, 2026-01-23)](https://udn.com/news/story/6656/9283970) — Bericht über die Untersuchung der Kontrollräte zur Überwachung von Hochrisikoschiffen.

[^26]: [Seekabel-Störungsstatus (Ministerium für Digitale Entwicklung, Stand: 24.12.2026)](https://moda.gov.tw/major-policies/subseacable/fault/1749) — Öffentliche Tabelle mit Störungsterminen und voraussichtlichen Reparaturdaten.
