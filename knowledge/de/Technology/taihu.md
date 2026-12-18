---
title: 'Tai-Gu: Erst historische Quellen finden, dann Fragen zur taiwanischen Kultur beantworten'
description: 'Am 9. Dezember 2026 stellte ein interuniversitäres Team der Nationalen Taiwan-Universität das Tai-Gu-System vor. Das unter der Leitung von Yeh Su-ling entwickelte Projekt vereint Forscher der NTU, der Central University of National Taiwan und der National Taiwan Normal University und war etwa drei Jahre lang in der Entwicklung. Es verbindet sechzehn lizenzierte geisteswissenschaftliche Datenbanken, um mittels Retrieval-Augmented Generation (RAG) zuerst Originaldokumente zu finden und diese dann in Antworten zu strukturieren, die Quellenangaben sowie eine Satz-für-Satz-Überprüfung enthalten, sodass jede Antwort auf historische Belege zurückgeführt werden kann. Das Team plant zudem eine Zusammenarbeit mit dem Nationalen Taiwan-Museum für Geschichte, um generative Wissenstechnologien in das Nationale Archiv für Kulturerinnerungen einzubinden, und beabsichtigt, den Betrieb im Jahr 2028 an das NTU Centennial Hall zu übertragen.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Künstliche Intelligenz',
    'Digitale Geisteswissenschaften',
    'Geschichtsforschung',
    'Retrieval-Augmented Generation',
    'Taiwanische Kultur',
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
translatedAt: '2026-12-18T14:38:26.842271+00:00'
---

> **30-Sekunden-Überblick:** TAIHU ist ein von einem interuniversitären Team der National Taiwan University (NTU) entwickeltes System zur Erforschung der humanwissenschaftlichen Kenntnisse Taiwans. Es verbindet in Archivinstitutionen verteilte historische Quellen mit einer Dialogschnittstelle, sodass Nutzer Fragen in natürlicher Sprache stellen können, die mittels Retrieval-Augmented Generation (RAG) beantwortet werden. Jede Antwortabschnitt ist mit Quellenangaben versehen, wodurch die Verifizierung der Belege ermöglicht wird. [^1] [^2]

## Eine Frage, sechzehn Datenbanken

Am 9. Dezember 2026 veröffentlichte die National Taiwan University das TAIHU-System. Das Projekt wird von der Professorin und Dekanin der Naturwissenschaften an der NTU, Yeh Su-ling (葉素玲), geleitet und vereint Forscher aus den Bereichen Geisteswissenschaften, KI und Psychologie von der NTU, der Central University und der National Taiwan Normal University. [^8] [^10]

Der englische Name „TAIHU“ steht für _TAIwan HUmanities Conversational AI Knowledge Discovery System_. Der chinesische Name entlehnt das Zeichen „Hu“ (鵠) von „Honghu“ (鴻鵠), was auf das Zitat „Wie kann ein Spatz die Ambitionen eines großen Schwans verstehen?“ anspielt. Dies verdeutlicht die Aufgabe des Systems: Ausgehend von alltäglichen Fragen den fernen Pfaden der kulturellen Kenntnisse Taiwans nachzugehen. [^1] [^4]

Während herkömmliche Suchmaschinen Nutzer zu Listen von Ergebnissen führen, adressiert TAIHU eine andere Schwierigkeit: Die historischen Daten Taiwans sind über verschiedene Institutionen verteilt, wobei sich Formate, Suchschnittstellen und Zugangshürden unterscheiden. Über eine einzige Dialogschnittstelle können Nutzer nach Ortsnamen, Personen oder Ereignissen fragen und direkt zur Originalquelle zurückkehren, um den Kontext zu prüfen. [^1] [^5]

> 📝 **Anmerkung der Kuratoren:** Das Interessanteste an TAIHU ist, dass es die KI, die darauf getrimmt ist, „wie ein Mensch zu antworten“, zurück zu der in den Geisteswissenschaften üblichen Gewohnheit führt: „Wo ist der Beweis?“.

Zu den derzeit verfügbaren Kooperationsdaten gehören unter anderem das _Gazette of the Taiwan Provincial Assembly_, die _Verwaltungsarchive von Taiwan während der Ming- und Qing-Dynastien_, die _Hanwen Taiwan Daily News_, das _Zeitschrift der Fortkerk (Vermeer/Zeelandia)_, das _National Cultural Memory Bank_ sowie der _Geographical Information Service_. Die offizielle Seite listet zudem lokale Chroniken (_Fangzhi_), Archive aus Dan-Xin, das Lexikon der Archive des Gouverneursamtes von Taiwan, Rubbings antiker Inschriften und das Wörterbuch für taiwanische Volkskunde auf. [^6]

Laut einem Bericht der _Taipei Times_ integriert das Team 16 lizenzierte Datenbanken, von denen einige durch eine normale Websuche schwer zu finden sind. Die Daten decken die Zeit der niederländischen Herrschaft, die Ära der Zheng-Dynastie, die Qing-Zeit, die japanische Kolonialzeit und die Nachkriegsgesellschaft ab. [^4]

## „Erst suchen, dann antworten“ ist der Kern

TAIHU nutzt Retrieval-Augmented Generation (RAG). Nachdem ein Nutzer eine Frage gestellt hat, sucht das System zunächst relevante Texte aus den spezifizierten humanwissenschaftlichen Daten heraus und übergibt diese Ergebnisse einem Sprachmodell, um eine Antwort zu strukturieren. Dieser Ablauf unterscheidet sich grundlegend von Modellen, die Antworten rein aus ihrem internen Gedächtnis generieren. [^1] [^2]

Die Antworten enthalten neben den Absätzen Quellenangaben. Nutzer können die Originaldaten in der Vorschau einsehen, den Volltext lesen oder das System um eine weitere Verifizierung bitten. Die Verifizierungsfunktion markiert Satz für Satz, ob der Inhalt durch Dokumente gestützt wird, und zeigt die entsprechenden Quellen sowie den logischen Herleitungsprozess an. [^1]

Nutzer können spezifische Datensätze auswählen; falls keine Angabe erfolgt, wählt das System automatisch aus 17 Datensätzen die relevantesten Quellen aus. Während Medienberichte von 16 lizenzierten Datenbanken sprechen, nennt die Systemvorstellung 17 Sätze – diese Zahlen stammen aus unterschiedlichen Dokumentationen. Die offizielle Beschreibung weist darauf hin, dass das System auch Websuchen integrieren kann, wobei der Suchradius auf gefilterte akademische, staatliche, journalistische und historische Websites Taiwans beschränkt bleibt. [^1]

Nach Abschluss der Antwort kann TAIHU den Inhalt als Mindmap strukturieren, um die Beziehungen zwischen Personen, Ereignissen und Orten zu visualisieren. Das System schlägt zudem weiterführende Fragen vor, wodurch eine einzelne Abfrage zum Ausgangspunkt für die nächste Forschungsfrage werden kann. [^1] [^2]

Die Nutzer müssen dennoch zur Lektüre der Originalquellen zurückkehren. TAIHU verkürzt die Zeit für die erste Recherchephase, sodass Nutzer erst einen thematischen Überblick gewinnen können, bevor sie mit der Detaillektüre der Primärtexte beginnen. Publikationen des National Science and Technology Council (NSTC) positionieren TAIHU als Hilfsmittel für die frühe Forschungsphase: Forscher können den Kontext erfassen und dann in den einzelnen Datenbanken detailliert lesen. [^2]

## Drei Jahre Entwicklung: Von professioneller Suche zu alltäglichen Fragen

Laut _United Daily News_ dauerte die Entwicklung von TAIHU etwa drei Jahre. Das Team deckte alles ab – von der Organisation humanwissenschaftlicher Datenbanken über das Suchdesign und die Anbindung von Sprachmodellen bis hin zur Untersuchung der Nutzererfahrung –, um den bisherigen, für Forscher vertrauten Prozess der Datensuche in eine Dialogschnittstelle zu verwandeln, die auch für Laien nutzbar ist. [^10]

Die bei der Veröffentlichung demonstrierten Fragen waren sehr lebensnah: „Woher kommt der Name meines Heimatortes?“ oder „Wann begannen die Menschen in Taiwan mit dem Feiern von Weihnachten?“. Solche Fragen erfordern nicht, dass der Nutzer den Namen der Datenbank kennt oder sich durch Archivklassifikationen arbeiten muss. Das System versteht zuerst die Frage und sucht dann in den lizenzierten Daten nach den relevanten historischen Belegen. [^10]

Dieser Wandel verändert den Zugang, aber nicht den Status der historischen Quellen. Laut _Central News Agency_ (CNA) nutzt TAIHU die gefundenen Originaldaten als Grundlage für die Antwort und verwendet Satz-für-Satz-Quellenangaben sowie Verifizierungsmechanismen, damit Nutzer zwischen der „vom System strukturierten Aussage“ und dem „tatsächlichen Wortlaut der Dokumente“ unterscheiden können. [^8]

Berichte von _Radio Taiwan International_ (RTI) und _United Daily News_ beschreiben das System als „fragbar und überprüfbar“: Der erste Teil senkt die Hürde für die Suche, während der zweite Teil den für die Geisteswissenschaften notwendigen Rückverfolgungspfad bewahrt. [^10] [^11]

## Warum eine KI für die Kultur Taiwans entwickeln?

In einem Interview mit _Radio Taiwan International_ erklärte Yeh Su-ling, dass allgemeine KIs oft nur oberflächliche Antworten geben können. Um die Geschichte und Kultur Taiwans zu verstehen, sei lokaler Kontext unerlässlich. Sprache vermittle nicht nur Informationen, sondern trage auch tiefe kulturelle Werte in sich. [^11]

Diese Einschätzung erklärt auch, warum „mehr Daten“ für TAIHU nicht das einzige Ziel sind. Das Alter der Quellen, die jeweilige Regierungsform, die Sprache und der Kompilierungszweck variieren. Derselbe Ortsname kann in verschiedenen Epochen unterschiedlich geschrieben worden sein; derselbe Begriff kann je nach Textkontext seine Bedeutung ändern. Wenn diese Materialien in ein einziges Suchfeld gegeben werden, müssen Geisteswissenschaftler und KI-Ingenieure gemeinsam mit Ambiguitäten umgehen. [^2] [^11]

CNA und _Liberty Times_ beschreiben TAIHU als Forschungsergebnis eines NSTC-Projekts. Die interuniversitäre Zusammenarbeit umfasst die NTU, die Central University und die NTNU, wobei die Mitglieder aus den Bereichen Psychologie, Elektrotechnik/Informatik, Geisteswissenschaften, Geschichte und Digital Humanities stammen. [^8] [^9]

Die offiziell gelisteten Datensätze von TAIHU verlinken Institutionen wie das National Taiwan Museum, das Taiwan Archives (National Central Library), das NTU Digital Humanities Research Center, das Tainan Cultural Heritage Management Office, das Department of Land Administration des Innenministeriums und die NTU-Bibliothek. Da diese Institutionen jeweils unterschiedliche Arten von Archiven, Zeitungen, Ortsnamen oder kulturellen Erinnerungen verwalten, ist es nur so möglich, Fragen über verschiedene Bestände hinweg in einem Dialog zu bearbeiten. [^6]

## Der Wert humanwissenschaftlicher Daten beginnt erst nach der Zitierung

TAIHU erhielt beim Taiwan Innovation Technology Expo 2025 den „Future Technology Award“ und wurde im Oktober desselben Jahres erstmals öffentlich präsentiert. Publikationen des NSTC merkten an, dass bei der Bewertung neben der technologischen Innovation auch das Anwendungspotenzial und der kulturelle Einfluss berücksichtigt wurden. [^2] [^3]

Die am Messestand demonstrierten Fragen gehörten ebenfalls zum alltäglichen kulturellen Gebrauch. Nutzer können nach der Herkunft von Ortsnamen oder dem Leben während der japanischen Kolonialzeit fragen, historische Szenen für Romane suchen oder Materialien mit taiwanischen Motiven für Lieder finden. Wenn die Antworten Originaltexte enthalten, können Schöpfer bei der Inspiration zurückkehren und den Kontext der Materialien prüfen. [^2]

Auch im Bildungskontext ist diese Abfolge entscheidend. Lehrer können Schüler dazu anhalten, zunächst mit TAIHU Veränderungen von Ortsnamen zu suchen, um dann zur Lektüre der vollständigen Originaldokumente überzugehen. Die Schüler üben gleichzeitig das Stellen von Fragen, das Lesen historischer Quellen und das Beurteilen, ob eine generierte Aussage durch Beweise gestützt wird. [^2]

> 📝 **Die wahre Hürde:** Die KI kann historische Quellen in leicht zugängliche Sätze verwandeln, aber sie kann dem Nutzer nicht die Interpretation der Quellen abnehmen. Eine Zitierung ermöglicht es, die Antwort weiter zu hinterfragen; sie darf das Hinterfragen selbst nicht ersetzen.

## Reduzierung des Halluzinationsrisikos, nicht der Forschungsverantwortung

Der Verifizierungsmechanismus von TAIHU ist eine direkte Antwort auf das Problem der Halluzinationen bei generativer KI. Das Team erläutert in NSTC-Publikationen, dass das System Quellenangaben und notwendige Auszüge markiert und die Antworten mithilfe von Benchmarks mit Standardantworten und relevanten Dokumenten vergleicht, um die Angemessenheit der Zitate zu prüfen. [^2]

Dieses Design macht Fehler leichter erkennbar, aber „eine Zitierung“ bedeutet nicht automatisch „eine korrekte Erklärung“. Ein Begriff kann in verschiedenen Epochen auf unterschiedliche Dinge verweisen, und die Wortwahl historischer Texte kann von der heutigen abweichen. Daher muss das Team kontinuierlich semantische Urteile, lexikalische Ambiguitäten und historische Sprachvariationen bearbeiten. [^2]

Ein Beispiel aus einem Bericht des _PTS News_ war die Frage: „Wie entstanden die taiwanischen Nachtmärkte?“. Nachdem das System eine Antwort generiert hat, kann der Nutzer die Funktion „Quellen prüfen“ aktivieren, um zu sehen, ob die gefundenen Dokumente ausreichen, um die Antwort zu stützen. Dieser Prozess trennt das „Finden von Material“ vom „Beurteilen, ob das Material eine Behauptung stützt“. [^13]

In einem Interview mit Professor Tsai Tsung-han (蔡宗翰) vom Institut für Informatik der Central University wurde TAIHU im Kontext eines „lokalen Benchmarks“ diskutiert. Er wies darauf hin, dass Archive aus der Ming- und Qing-Zeit, die _Gazette of the Taiwan Provincial Assembly_ und das _Zeitschrift der Fortkerk_ genutzt werden können, um zu testen, ob ein Modell korrekte Beweise findet, anstatt nur die Flüssigkeit der Antwort zu bewerten. Dies ist ein weiterer Aspekt, wie das Team die Evaluierung humanwissenschaftlicher Kenntnisse als Systemfunktion implementiert hat. [^12]

TAIHU trainiert derzeit kein neues Large Language Model (LLM) von Grund auf. Laut den offiziellen FAQs verstärkt das System durch RAG, Prompt Engineering, Datensuche und Systemdesign die Anwendung bestehender Modelle im Bereich der taiwanischen Geisteswissenschaften. [^7]

Das NSTC stellt zudem klar, dass die Kooperationsdaten nach Erhalt der Lizenzen integriert werden; die Nutzung beschränkt sich auf Abfragen und Zitate und dient nicht dem erneuten Training von Modellen. Diese Anordnung trennt zwei Probleme: wie das Modell Sätze generiert und ob die Archivdaten legal und rückverfolgbar genutzt werden können. [^2]

Die Sprachbarriere ist ein weiteres Problem, das noch nicht vollständig gelöst ist. Die _Taipei Times_ berichtete, dass englischsprachige Fragen zur Suche in chinesischen historischen Quellen sowie die Übersetzung der Antworten ins Englische Herausforderungen hinsichtlich der Genauigkeit von Fachtermini und historischem Kontext darstellen. Dies unterstreicht, dass humanwissenschaftliche Daten nicht allein durch Sprachumwandlung bewältigt werden können. [^4]

Derzeit weitet TAIHU seine Einsatzmöglichkeiten auf Mobiltelefone und öffentliche Kulturdienste aus. CNA, _Liberty Times_ und RTI berichteten, dass neben der Webversion auch ein „TAIHU LINE Assistant“ angeboten wird, um lokale Geschichte abzufragen. Die NTU plant zudem eine Zusammenarbeit mit dem National Taiwan Museum, um generative Wissenstechnologien in den _National Cultural Memory Bank_ zu integrieren. [^8] [^9] [^11]

Das Team teilte der _Taipei Times_ mit, dass das System in Zukunft möglicherweise eine taiwanische Sprachausgabe (Hokkien) erhält; die Mehrsprachigkeit werde je nach Bedarf weiterentwickelt. Sprachübergreifende Abfragen und Übersetzungen erfordern weiterhin die Handhabung historischer Fachbegriffe und kultureller Kontexte. [^4]

Die NTU plant, den Betrieb im Jahr 2028 an das NTU Centennial Museum zu übergeben. Das Team betonte, dass die Datenbanken kontinuierlich erweitert und die Zusammenarbeit mit weiteren Kulturinstitutionen vertieft werden soll. Dieser Zeitplan transformiert TAIHU von einer einmaligen Forschungsdemonstration zu einem System, das eine langfristige Wartung von Lizenzen, Suchqualität und öffentlichem Dienst erfordert. [^8] [^10]

Die Bedeutung von TAIHU liegt somit in einer sehr konkreten Veränderung: Historische Quellen Taiwans können erst gefragt und dann gesehen werden. Die Dialogschnittstelle bringt mehr Menschen näher an die Archive, während die paratextuellen Zitate die Leser zurück zu den Texten führen. Das Ziel der Antwort bleibt die historische Quelle selbst.

## Wie eine Frage zu einer rückverfolgbaren Antwort wird

Der Nutzungsprozess von TAIHU lässt sich in mehrere aufeinanderfolgende Schritte unterteilen. Der Nutzer stellt zunächst eine Frage in Alltagssprache; das System bestimmt die beteiligte Zeit, Person, den Ort oder das Ereignis und sucht relevante Textpassagen aus den verfügbaren Datensätzen heraus. Das Sprachmodell erhält keine leere Frage, sondern durch die Suche aufbereitete Textfragmente. [^1] [^2]

Anschließend strukturiert das Modell die Fragmente zu einer leicht lesbaren Antwort. Die Quellenangaben neben der Antwort lassen den Nutzer wissen, woher jeder Abschnitt stammt. Wenn die Frage mehrere Zeiten oder Orte betrifft, kann die Mindmap die Beziehungen in der Antwort visualisieren; sie bleibt jedoch ein Werkzeug zum Lesen und kann den Kontext der Originaldaten nicht ersetzen. [^1]

Der letzte Schritt ist die Verifizierung. Der Nutzer kann das System anweisen, die Antwort Satz für Satz zu prüfen, um festzustellen, ob eine Behauptung durch die gefundenen Dokumente gestützt wird. Dieser Schritt ist entscheidend, da „das Finden eines relevanten Textes“ nicht dasselbe ist wie „dieser Text reicht aus, um eine vollständige Behauptung zu stützen“. Der Bericht des _PTS News_ hebt die Funktion der Quellenprüfung als ein Kernmerkmal des Systems hervor. [^2] [^13]

Dieser Prozess bietet dem Nutzer drei Punkte zum Innehalten: Ist die Frage klar gestellt? Sind die gefundenen Materialien wirklich relevant? Geht die generierte Antwort über das hinaus, was das Material stützen kann? Für Forscher ist dies weitaus nützlicher, als nur eine flüssig formulierte Zusammenfassung zu erhalten. Für allgemeine Leser bietet es zudem eine Methode zum schrittweisen Erlernen des Lesens historischer Quellen. [^1] [^2]

## Sechzehn Datenbanken stehen für sechzehn verschiedene Materialkontexte

„Sechzehn Datenbanken“ bedeutet nicht sechzehn Webartikel mit identischem Inhalt. Die auf der offiziellen Seite gelisteten Materialien umfassen Zeitungen, Gazette, Verwaltungsarchive, lokale Chroniken, Inschriften-Rubbings, Ortsnamen-Daten und Wörterbücher für Volkskunde. Entstehungszeitpunkt, Kompilierungszweck, Schreibgewohnheiten und Zielgruppen der Datensätze unterscheiden sich erheblich. [^6]

Beispielsweise hinterlassen Verwaltungsarchive Dokumente des Verwaltungsprozesses, Zeitungen spiegeln die öffentliche Erzählung einer bestimmten Ära wider, und lokale Geschichtsschreibung bewahrt möglicherweise Gemeinschaftserinnerungen und lokale Bezeichnungen. Wenn ein Nutzer nach einem Ortsnamen fragt, kann die Antwort gleichzeitig auf offizielle Namen, lokale Spitznamen und verschiedene Schreibweisen unterschiedlicher Epochen treffen. Diese Unterschiede lassen sich nicht durch das bloße Zusammenführen von Texten lösen; man muss das Alter und die Herkunft der Daten berücksichtigen. [^2] [^6]

Das NSTC erklärt, dass die Kooperationsdaten nach Erhalt der Lizenzen integriert werden. Die Aufgabe des Systems ist es, Abfragen und Zitate zu ermöglichen, nicht den gesamten Archivbestand unbegrenzt in das Modell zu übertragen. Diese Anordnung bewahrt die Verantwortung der Institutionen über die Art der Datennutzung. [^2]

Die Auswahl der Datensätze ist somit Teil des Nutzererlebnisses. Nutzer können Datensätze spezifizieren, um die Frage auf einen bestimmten historischen Bereich einzugrenzen, oder das System die Quellen automatisch wählen lassen. Wenn eine Antwort mehrere Datensätze betrifft, sollten Leser besonders auf die Zeit und Identität der verschiedenen Materialien achten und nicht alle Texte als „einen Sprecher“ behandeln. [^1] [^6]

## Die Gewohnheit, von der Antwort zur Quelle zurückzukehren

TAIHU eignet sich für verschiedene Aufgaben in der frühen Forschungsphase. Erstens: das Erstellen einer thematischen Landkarte. Wenn Nutzer mit einem Ortsnamen, einer Person oder einem Ereignis noch nicht vertraut sind, können sie zunächst breitere Fragen stellen, über weiterführende Fragen Schlüsselbegriffe ermitteln und dann in den Datenbanken die vollständigen Texte nachschlagen. [^1] [^2]

Zweitens: der epochenübergreifende Vergleich. Laut _United Daily News_ können Forscher das System für den Vergleich von Dokumenten aus verschiedenen Zeiten nutzen. Diese Arbeit erfordert zunächst die Bestätigung, was ein Begriff in verschiedenen Epochen bedeutete, um dann zu vergleichen, ob sich die Beschreibungen geändert haben. Die generierte Antwort kann helfen, Unterschiede zu strukturieren, darf aber nicht über die Bedeutung der Unterschiede entscheiden. [^10]

Drittens: das Einbringen humanwissenschaftlicher Daten in Lehre und Kreation. Lehrer können Schülern ermöglichen, von einer lokalen Frage auszugehen, eine zweite Frage zu formulieren und am Ende die Antwort mit den Originaldokumenten abzugleichen. Kreative können TAIHU nutzen, um Szenarien, Ortsnamen oder historische Materialien zu finden und dann zu prüfen, ob der zitierte Text tatsächlich den Anforderungen ihres Werkes entspricht. Das NSTC nennt Bildung und Kreation als Anwendungsszenarien für TAIHU. [^2]

Alle diese Nutzungsmethoden teilen ein Prinzip: Betrachten Sie die Antwort als Index, nicht als endgültiges Fazit. Der Wert eines Index liegt darin, den Leser zum Material zu führen; die Verantwortung für das Fazit liegt beim Leser und dessen Interpretation des Materials. Dies ist auch der Grund, warum TAIHU die Zitate direkt neben der Antwort platziert. [^1] [^2]

## Lokale Benchmarks messen Beweise, nicht Eloquenz

In einem Interview mit Professor Tsai Tsung-han (蔡宗翰) vom Institut für Informatik der Central University wurde TAIHU im Kontext eines „lokalen Benchmarks“ diskutiert. Er wies darauf hin, dass Archive aus der Ming- und Qing-Zeit, die _Gazette of the Taiwan Provincial Assembly_ und das _Zeitschrift der Fortkerk_ genutzt werden können, um zu testen, ob ein Modell korrekte Beweise findet, anstatt nur die Flüssigkeit der Antwort zu bewerten. [^12]

Diese Richtung ergänzt den Teil, den allgemeine Sprachmodell-Evaluierungen leicht übersehen. Ein Modell mag gängige taiwanische Ortsnamen kennen, aber Schwierigkeiten mit Varianten in antiken Texten haben; es mag das ungefähre Datum eines Ereignisses kennen, aber Institutionen verschiedener Epochen vermischen. Die Evaluierung humanwissenschaftlicher Kenntnisse erfordert die Verknüpfung von Frage, Standardantwort und relevantem Dokument, um festzustellen, ob ein Fehler bei der Suche, beim Verständnis oder bei der Generierung auftritt. [^2] [^12]

Ein Bericht des _PTS News_ erwähnt, dass Fu Li-cheng (傅立成) erläutert, das System zerlege nach der Generierung die Quellen, um zu bestätigen, ob die gefundenen Dokumente ausreichen, um das Ergebnis zu stützen. Diese zweite Prüfung stellt sicher, dass die Evaluierung nicht nur „richtig oder falsch“ bewertet, sondern auch hinterfragt, welches Material zitiert wurde und ob das Zitat tatsächlich zur Behauptung passt. [^13]

Für TAIHU ist ein Benchmark keine externe Rangliste. Er beeinflusst gleichzeitig die Organisation der Daten, das Design der Fragen und die Verifizierung der Antworten. Wenn die Fragen aus historischen Quellen Taiwans stammen, zwingt die Evaluierung das Team, sich mit realen Problemen wie lokalen Namen, historischer Sprache und epochenübergreifenden Kontexten auseinanderzusetzen. [^2] [^12]

## Sprachlicher Kontext lässt sich nicht allein durch Übersetzung ersetzen

TAIHU verarbeitet mehrsprachiges Material aus verschiedenen Epochen. Quellen können in klassischem Chinesisch, Japanisch oder administrativen Fachsprachen verschiedener Zeiten verfasst sein, während Nutzer Fragen in modernem Chinesisch oder Englisch stellen könnten. Das System muss zuerst die Bedeutung eines Begriffs im Kontext des Materials bestimmen, bevor es die sprachübergreifende Suche und Antwort bearbeitet. Dies unterscheidet sich von einer Wort-für-Wort-Übersetzung moderner Sätze. [^4]

Yeh Su-ling sagte in einem Bericht des _PTS News_, dass Sprache nicht nur Informationen überträgt, sondern auch Werte und Kultur trägt. Dieser Satz lässt sich auf die Arbeit von TAIHU übertragen: Unterschiedliche Schreibweisen desselben Ortsnamens können auf Änderungen im Verwaltungssystem oder in der gesellschaftlichen Nutzung hinweisen; die Übersetzung eines Begriffs kann zudem seine historische Verortung im Original verlieren. [^13]

Die _Taipei Times_ berichtete, dass das Team die Herausforderung sieht, englischsprachige Fragen in chinesischen Quellen zu suchen und Antworten ins Englische zu übersetzen. Das Team hat auch über die Möglichkeit von maßgeschneiderten Sprachausgaben und taiwanischer Sprache (Hokkien) diskutiert. Um diese Funktionen umzusetzen, müssen neben Sprachmodellen auch die Korrespondenzen zwischen Originalbegriffen, Übersetzungen und Quellen gewahrt bleiben. [^4]

Daher geht die Mehrsprachigkeit von TAIHU über die bloße Bereitstellung verschiedener Interface-Sprachen hinaus. Sie soll es den Nutzern ermöglichen zu sehen, in welcher Sprache das Material der Antwort verfasst wurde, und ihnen die Chance geben, zum Original zurückzukehren. Für die Geschichtsforschung ist das Original kein Schmuckwerk der Antwort, sondern integraler Bestandteil der Interpretation. [^1] [^4]

## Wie allgemeine Leser TAIHU nutzen können

Nutzer sollten mit konkreten Fragen beginnen, die einen begrenzten Umfang haben. Fragen Sie beispielsweise zuerst nach dem Namen eines Ortes in einer bestimmten Epoche, fragen Sie dann nach, in welchen Dokumenten er erscheint, und verlangen Sie schließlich die Überprüfung der entsprechenden Sätze. Dies ist einfacher, um den Ursprung und Umfang der Antwort zu erkennen, als das System direkt nach einer Zusammenfassung von Jahrhunderten der Geschichte zu fragen. [^1] [^13]

Nach dem Lesen der Antwort sollten drei Dinge geprüft werden: Erstens, ob die zitierten Daten aus derselben Zeit wie die Frage stammen. Zweitens, ob die Quelle ein Originaldokument, eine aufbereitete Information oder eine durch Websuche ergänzte Information ist. Drittens, ob die Schlussfolgerung in der Antwort einen Schritt weiter geht als der zitierte Text. Diese drei Prüfungen helfen dem Leser, zwischen Daten, Aufbereitung und Schlussfolgerung zu unterscheiden. [^1] [^2]

Wenn in einer Antwort unbekannte Epochen, Personen oder Ortsnamen auftauchen, kann dies zur nächsten Frage werden, um die Originalquelle zu prüfen. Mindmaps und Assistenten-Vorschläge eignen sich, um neue Richtungen zu finden; paratextuelle Zitate dienen dazu, die aktuelle Passage auf ihre Belastbarkeit zu prüfen. Beide haben unterschiedliche Aufgaben. [^1]

Der LINE-Assistent senkt die Einstiegshürde. Laut _PTS News_ bietet TAIHU neben der Webversion auch einen LINE-Assistenten an, damit Nutzer lokale historische Fragen mobil stellen können. Dies bringt das System näher an den Alltag, macht aber die Quellenangaben und Verifizierungsfunktionen noch wichtiger, da man auf kleinen Bildschirmen dazu neigt, nur die Zusammenfassung zu lesen. [^13]

## Vom Forschungsprojekt zum öffentlichen Dienst: Eine Aufgabe der langfristigen Wartung

Damit TAIHU dauerhaft Dienste anbieten kann, muss das Team kontinuierlich Lizenzen, Datenaktualisierungen, Suchqualität und Modellversionen verwalten. Das Hinzufügen einer Datenbank bedeutet nicht nur mehr Dateien, sondern auch die Sicherstellung von Formaten, Indizes, Datumsmarkierungen und Zitierstellen. Wenn sich der Inhalt eines Archivs ändert, müssen auch die Quellenangaben bestehender Antworten überprüft werden. [^2] [^6]

Die NTU plant die Zusammenarbeit mit dem National Taiwan Museum, um generative Wissenstechnologien in den _National Cultural Memory Bank_ zu integrieren. Die von CNA berichtete Richtung ist es, vorhandenes kulturelles Open-Access-Material leichter fragbar und verständlich zu machen. Um die Glaubwürdigkeit zu wahren, muss jede generierte Information mit ihrer Quelle verknüpft bleiben und klar zwischen Originalbeständen und Systemaufbereitung unterschieden werden. [^8] [^10]

Das Team plant, den Betrieb 2028 an das NTU Centennial Museum zu übergeben. Ob das System dann weiterhin funktioniert, hängt davon ab, ob die Datenkooperationen fortbestehen, die Verifizierungsmechanismen gewartet werden und allgemeine Nutzer die Quellen verstehen können. Diese Aufgaben sind weniger sichtbar als eine Modell-Demonstration, entscheiden aber darüber, ob TAIHU von einem Forschungsergebnis zu einem stabilen öffentlichen Zugang wird. [^8] [^11]

Aus dieser Perspektive ist die langfristige Herausforderung von TAIHU nicht die Frage, ob es mehr Fragen beantworten kann, sondern ob jede Antwort den Weg zurück zur historischen Quelle bewahrt. Daten werden zunehmen, Modelle werden aktualisiert und Interfaces werden sich ändern. Solange die Quellen sichtbar bleiben, haben Leser die Chance zu prüfen, wie das System zu dieser Antwort gelangt ist. [^1] [^2]

## Weiterführende Literatur

- [Entwicklung der KI in Taiwan und zukünftige Strategien](/de/technology/artificial-intelligence-development-strategy) — Verständnis der Entwicklungsrichtung der taiwanischen KI durch nationale Politik und Industriestrukturen.

- [National Cultural Memory Bank](/de/technology/national-cultural-memory-bank) — Einer der Kooperationsdatensätze von TAIHU und ein wichtiger Zugang zu digitalen Archiven Taiwans.

- [Generative KI und der Informationskrieg in Taiwan](/de/society/generative-ai-and-taiwan-information-warfare) — Weiterführende Diskussion über die Glaubwürdigkeit von Informationen durch generative KI und gesellschaftliche Risiken.

- [Offizielles TAIHU-System](https://taihu.ntu.edu.tw/) — Zugang zu TAIHU, um Systemvorstellungen und Kooperationsdatensätze einzusehen.

## Referenzen

[^1]: [Offizielles TAIHU: Systemvorstellung](https://taihu.ntu.edu.tw/intro/oursystem) — Erläuterung zur Namensgebung, Dialogschnittstelle, Datensatzwahl, Zitierweise, Faktencheck, Mindmaps und weiterführenden Fragen.

[^2]: [National Science and Technology Council: Taiwan-Geschmack herausholen: TAIHU-System erhält 2025 Future Technology Award](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Einführung in die Projektursprünge, Kooperationsquellen, RAG-Technologie, Evaluierungsmethoden, Nutzerstudien sowie Anwendungen in Bildung und Kreation.

[^3]: [National Taiwan Normal University, Institut für Taiwanische Geschichte: TAIHU erhält 2025 Future Technology Award auf der Taiwan Innovation Technology Expo](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Bekanntmachung des Forschungsinstituts über den Preis, inklusive Projektname, beteiligten Universitäten und Zeitplan.

[^4]: [Taipei Times: NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Bericht des führenden englischsprachigen Mediums über die Veröffentlichung, Kooperationsdatenbanken, Satz-für-Satz-Zitate, sprachübergreifende Herausforderungen und zukünftige Planung.

[^5]: [Offizielles TAIHU: Kennenlernen von TAIHU](https://taihu.ntu.edu.tw/intro/) — Erläuterung zur Verteilung humanwissenschaftlicher Daten in Taiwan und dem Ziel des Projekts, Primärdaten über ein Dialogsystem zu integrieren.

[^6]: [Offizielles TAIHU: Kooperationsdatensätze](https://taihu.ntu.edu.tw/intro/data) — Auflistung der kooperierenden Datensätze, Institutionen, Quellen und Lizenzinformationen.

[^7]: [Offizielles TAIHU: Häufig gestellte Fragen](https://taihu.ntu.edu.tw/intro/faqs) — Erläuterung der Unterschiede zwischen TAIHU und TAIDE, der ausführenden Einheiten, des RAG-Mechanismus und des Designs, das keine eigenen Basismodelle trainiert.

[^8]: [CNA: NTU veröffentlicht „TAIHU“-System; Generative KI erweckt historische Dokumente zum Leben](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Bericht über die Veröffentlichung im Dezember 2026, Projektleitung, RAG, Quellenprüfung, LINE-Assistent, Kooperation mit dem National Cultural Memory Bank und Betriebsplanung für 2028.

[^9]: [Liberty Times: NTU veröffentlicht „TAIHU“-System; Generative KI erweckt historische Dokumente zum Leben](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Übernahme des CNA-Berichts mit ergänzenden Details zu Projektquellen, interuniversitärem Team, Kooperationsdaten, Benchmarks und öffentlicher Nutzung.

[^10]: [United Daily News: Taiwanische Geschichte durch Chat erkunden; NTU-Team entwickelt „TAIHU“-System](https://udn.com/news/story/6928/9929462) — Bericht über die dreijährige Entwicklung, 16 lizenzierte Datenbanken, Anwendungen in Bildung und Forschung, epochenübergreifenden Vergleich und Kooperation mit dem National Cultural Memory Bank.

[^11]: [Radio Taiwan International: Interuniversitäres NTU-Team entwickelt „TAIHU“-System für professionelle Suche in historischen Dokumenten Taiwans](https://www.rti.org.tw/news?uid=3&pid=1056449) — Interview mit der Projektleitung, ergänzt um lokalen Kontext, Datenkooperation, RAG, Quellenprüfung und den LINE-Assistenten.

[^12]: [Future City @天下: Von Nutzern zu Regelsetzern – Taiwan braucht sein eigenes KI-Maß](https://futurecity.cw.com.tw/article/3913) — Interview mit Professor Tsai Tsung-han (Central University) über die Nutzung von TAIHU zur Etablierung lokaler Benchmarks mittels historischer Quellen.

[^13]: [PTS News: NTU baut „TAIHU“-Wissenssystem; Humanwissenschaften durch alltägliche Fragen verstehen](https://news.pts.org.tw/article/839265) — Bericht über 16 lizenzierte Primärdatenbanken, Beispiele zur Nachtmarkt-Frage, RAG, Quellenangaben, Verifizierungsfunktion, Mindmaps und den LINE-Assistenten.
