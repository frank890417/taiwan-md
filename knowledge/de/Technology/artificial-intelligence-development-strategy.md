---
title: 'Taiwans KI-Entwicklung und zukünftige Strategien: Das Ticket für die Hardware ist gelöst, wo findet die nächste Schlacht statt?'
description: 'Am 8. Oktober 2024 wurde der Nobelpreis für Physik an Hopfield und Hinton verliehen, am nächsten Tag der Chemiepreis an das AlphaFold-Team. Am 29. Mai desselben Jahres aßen Jensen Huang und Morris Chang Austern-Pfannkuchen auf dem Ningxia-Nachtmarkt in Taipeh. Taiwan produziert 90 % der weltweiten KI-Server und 72 % der fortschrittlichen Wafer, blieb jedoch bei den Lösungen für die 42-jährigen Rätsel der neuronalen Netze und die 50-jährigen Probleme der Proteinfaltung außen vor. Von den Taiwan AI Labs des PTT-Gründers Du Yi-chin bis hin zum vom National Science and Technology Council unterstützten traditionellen chinesischen LLM-Modell TAIDE – reicht es für diese Insel aus, nur als Auftragsfertiger zu fungieren?'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Künstliche Intelligenz',
    'KI',
    'Halbleiter',
    'Technologiepolitik',
    'Digitale Transformation',
    'Nobelpreis',
    'AlphaFold',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md'
difficulty: 'advanced'
readingTime: 18
featured: true
lastVerified: 2026-05-19
lastHumanReview: true
image: '/article-images/technology/alphafold-cbln1-structure-2025.webp'
imageCredit: 'BQUB25-UPoch (own work, AlphaFold + PyMOL)'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png'
translatedFrom: 'Technology/台灣人工智慧發展與未來策略.md'
sourceCommitSha: 'b22767fc05'
sourceContentHash: 'sha256:712349c439e19c5e'
sourceBodyHash: 'sha256:c9bd2279625f6cd9'
translatedAt: '2026-12-12T11:55:09.404684+00:00'
---

# Taiwans KI-Entwicklung und zukünftige Strategien: Das Hardware-Ticket ist gelöst, wo findet die nächste Schlacht statt?

> **30-Sekunden-Überblick:** Am 8. Oktober 2024 wurde der Nobelpreis für Physik an den Physiker vergeben, der das Hopfield-Netzwerk entwickelte, sowie an den Kognitionswissenschaftler, der die Backpropagation entwickelte[^N1]. Am nächsten Tag, dem 9. Oktober, ging der Nobelpreis für Chemie an drei Forscher, die mithilfe von KI das fünfzig Jahre alte Rätsel der Proteinfaltung gelöst haben[^N2]. Am 29. Mai desselben Jahres erschien NVIDIA-CEO Jensen Huang auf dem Ningxia-Nachtmarkt in Taipeh, um gemeinsam mit Morris Chang, Byron Lee und Tsai Li-hsing Austern-Omelett zu essen. TSMC hält 72 % des weltweiten Umsatzes am Wafer-Foundry-Markt, während Foxconn, Quanta und Wistron zusammen 90 % der weltweiten KI-Server produzieren. Doch in diesem wissenschaftlichen Zeremoniell, das innerhalb von zwei Tagen die 42-jährige Geschichte der neuronalen Netze legitimierte, stammt kein einziger Name aus Taiwan. Von den Taiwan AI Labs, gegründet vom PTT-Gründer Du Yi-chin, bis hin zum staatlich geförderten Large Language Model in traditionellem Chinesisch namens TAIDE – ein Wetteinsatz für den Übergang vom „KI-Hersteller“ zum „KI-Akteur“ läuft.

---

## 42 Jahre der Bestätigung: Zwei Nobelpreise in Folge im Jahr 2024

Vormittag des 8. Oktobers 2024, Stockholm. Die Königlich Schwedische Akademie der Wissenschaften gab bekannt, dass der diesjährige Nobelpreis für Physik an zwei KI-Wissenschaftler verliehen wurde: den 91-jährigen emeritierten Professor der Princeton University John J. Hopfield und den 76-jährigen Geoffrey Hinton, der vor fünf Monaten bei Google ausgeschieden ist. Das Preisgeld beträgt 11 Millionen Schwedische Kronen, das zwischen den beiden gleichmäßig aufgeteilt wird[^N1].

Die Begründung des Komitees lautete: „für grundlegende Entdeckungen und Erfindungen, die das maschinelle Lernen mit künstlichen neuronalen Netzen ermöglichen“ (for foundational discoveries and inventions that enable machine learning with artificial neural networks) [^N1]. Dies ist das erste Mal in der Geschichte des Nobelpreises für Physik, dass die Auszeichnung direkt dem Bereich der neuronalen Netze gewidmet wird.

Am nächsten Tag, dem 9. Oktober, folgte der Chemiepreis. Die drei Preisträger sind David Baker von der University of Washington sowie Demis Hassabis und John Jumper von DeepMind. Baker erhält die Hälfte des Preisgeldes, während Hassabis und Jumper die andere Hälfte teilen[^N2]. Die Begründung ist zweigeteilt: Der erste Teil gilt Bakers „computergestütztem Proteindesign“, der zweite Teil Hassabis und Jumper für die „Vorhersage von Proteinstrukturen“.

Zwei Tage, zwei Nobelpreise – beide stehen im Zusammenhang mit KI. Dies stellt einen Präzedenzfall in der Geschichte der Nobelpreise dar.

Ein Blick auf den Zeitstrahl verdeutlicht dies: Als Hopfield 1982 seine Arbeit mit dem Titel 《Neural networks and physical systems with emergent collective computational abilities》 in den _Proceedings of the National Academy of Sciences_ (PNAS) veröffentlichte, war er gerade von der Festkörperphysik in die Neurowissenschaften gewechselt[^N3]. Von 1982 bis 2024 sind es volle 42 Jahre. Die Arbeit von Hinton und Rumelhart aus dem Jahr 1986, die den Backpropagation-Algorithmus als nutzbares Werkzeug etablierte[^N4], benötigte von der Veröffentlichung bis zum Preis ebenfalls 38 Jahre. AlphaFold hingegen brauchte von seinem ersten Auftritt bei CASP13 im Jahr 2018 bis zum Nobelpreis 2024 nur sechs Jahre.

Letzten Endes wurden in diesen zwei Tagen nicht ChatGPT oder ähnliche Anwendungen ausgezeichnet, sondern jene wissenschaftlichen Arbeiten von vor dreißig oder vierzig Jahren, die damals kaum jemand verstand. Die Zeitspanne zwischen Grundlagenforschung und industrieller Anwendung war schon immer so.

![Offizielles Porträt von Geoffrey E. Hinton während eines Interviews in der Nobelwoche in Stockholm am 8. Dezember 2024; er trägt einen dunklen Anzug, hat weißes Haar und blickt mit ruhigem Ausdruck in die Kamera](/article-images/technology/hinton-nobel-2024.webp)
_Geoffrey Hinton, Preisträger des Nobelpreises für Physik 2024, Nobelwoche Stockholm. Foto: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>)._

## Billionen-Bankette auf dem Ningxia-Nachtmarkt

Am Abend des 29. Mai 2024, kurz vor Beginn der Computex, tauchte auf dem Ningxia-Nachtmarkt in Taipeh eine ungewöhnliche Gruppe von Gästen auf. NVIDIA-CEO Jensen Huang wurde dabei beobachtet, wie er zusammen mit TSMC-Gründer Morris Chang, Quanta-Chairman Barry Lam und MediaTek-CEO Rick Tsai an einem Stand eng gedrängt Oyster Omelets (Oyster Jian) aß[^1]. Passanten erkannten Huang sofort, woraufhin er augenblicklich von Fans und Journalisten umringt wurde – eine Szene, die dem Anblick eines Popstars glich.

Der kombinierte Marktwert der Unternehmen, die diese Personen repräsentieren, beläuft sich auf mehrere Billionen US-Dollar. Doch die eigentliche Geschichte spielt sich nicht am Esstisch ab, sondern in den dahinterliegenden Lieferketten: Die Firmen dieser Männer bilden das physische Fundament der weltweiten KI-Berechnungen. Während seines Taiwan-Besuchs erklärte Jensen Huang öffentlich: „Taiwan ist eines der wichtigsten Länder der Welt.“[^2] Dies war keine bloße Höflichkeit. Ohne Taiwan gäbe es die Hardware-Basis der KI-Revolution nicht.

Jensen Huang wurde 1963 in Taipeh geboren, verbrachte seine Kindheit in Tainan und emigrierte im Alter von neun Jahren in die USA[^3]. NVIDIA, das er 1993 mitbegründete, ist heute ein Synonym für KI-Chips. Jede fortschrittliche GPU, die NVIDIA entwirft – von den A100- und H100-Modellen zum Training von ChatGPT bis hin zur neuesten Blackwell-Serie –, wird vollständig von TSMC gefertigt[^4].

In den beiden Listen der Nobelpreisträger, die vier Monate später in Stockholm bekannt gegeben wurden, tauchte kein einziger Name auf, der mit diesem Essen in Verbindung stand. Diese Diskrepanz ist kein Zufall, sondern eine strukturelle Tatsache.

## Hardware: Eine Insel trägt die gesamte KI-Revolution

Die Stellung Taiwans in der KI-Hardware-Lieferkette zu beschreiben, indem man sie als „entscheidend“ bezeichnet, wäre eine massive Untertreibung.

Im Bereich der Chipproduktion sicherte sich TSMC im Jahr 2025 einen Anteil von 72 % am weltweiten Umsatz des Wafer-Foundry-Marktes[^5]. Bei den fortschrittlichsten Prozessen unterhalb von 7 Nanometern liegt der Marktanteil von TSMC bei über 90 %. NVIDIA hält etwa 86 % des Anteils am KI-GPU-Markt, und fast all diese GPUs werden von TSMC gefertigt[^6]. Die Rechenleistung, die weltweit zum Trainieren und Ausführen von KI-Modellen genutzt wird, entsteht zum überwiegenden Teil in den Reinräumen Taiwans.

Nachdem die Chips hergestellt wurden, müssen sie zu Servern montiert werden, um in Rechenzentren eingesetzt zu werden. Auch dieser Bereich wird von Taiwan dominiert. Die drei großen ODM-Hersteller Foxconn, Quanta und Wistron produzieren zusammen etwa 90 % der weltweiten KI-Server[^7]. Im Jahr 2025 überschritten die Jahresumsätze dieser drei Unternehmen jeweils NT$1 Billion (ca. 32 Milliarden US-Dollar), wobei der Umsatz mit KI-Servern im zweiten Quartal zum ersten Mal den von Unterhaltungselektronik übertraf[^8].

Die Leistung von KI-Chips hängt nicht nur von der Miniaturisierung der Prozesse ab, sondern auch von der Packaging-Technologie. TSMCs fortschrittliche CoWoS (Chip on Wafer on Substrate)-Packaging-Technologie ist der Schlüssel für die Hochleistungs-GPUs von NVIDIA, um ihre Leistungsziele zu erreichen. Für das Jahr 2026 wird allein der Bedarf von NVIDIA an CoWoS-Wafern auf 595.000 Stück geschätzt, was 60 % der weltweiten Gesamtnachfrage entspricht[^9].

Foxconn arbeitet zudem mit NVIDIA und der taiwanesischen Regierung zusammen, um in Kaohsiung einen KI-Supercomputer in einer Fabrik mit einer Kapazität von 100 Megawatt (MW) zu errichten, der auf der neuesten NVIDIA Blackwell-Architektur basiert[^10]. Taiwan entwickelt sich gerade vom „Ort, an dem KI-Chips hergestellt werden“ zum „Ort, an dem KI betrieben wird“.

![Außenansicht des TSMC Fab 5 im Hsinchu Science Park in den 2010er Jahren, der physische Ort der Halbleiter-Wafer-Foundry-Produktion](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_TSMC Fab 5 in Hsinchu, der physische Ort der KI-Chip-Auftragsfertigung. Foto: Wikimedia Commons via [TSMC Fab 5 file](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg)._

Die Frage ist jedoch: Die Hardware hat sich bereits ein Ticket für das Spiel gesichert – wo wird die nächste Schlacht stattfinden?

> 📝 **Anmerkung des Kurators**
>
> Die gängige Redewendung lautet: „Taiwans ‚Schutzberg der Nation‘ trägt die KI-Revolution“. Diese Formulierung ist narrativ zwar bequem, kehrt aber die Kausalität halb um. Es ist die KI-Revolution, die GPUs benötigt und deshalb TSMC ausgewählt hat; nicht TSMC, das durch die KI-Revolution gewachsen ist. Die wahre Spannung liegt darin: Wenn die GPU zur Commodity wird, wohin verschiebt sich dann der Wert in der nächsten Phase? Die Antworten, die 2024 zwei Nobelpreise lieferten, liegen in den Modellen selbst – jene 12 Seiten, die Hopfield schrieb; jene Nacht im Jahr 2012, als Hinton und sein Student Krizhevsky mit AlexNet die Fehlerrate der ImageNet-Bilderkennung von 26,2 % auf 15,3 % senkten[^N5]; und jener Nachmittag, an dem Hassabis und sein Team mit AlphaFold einen medianen GDT-Wert von 92,4 bei CASP14 erreichten.

## Hopfield 1982: Ein von einem Physiker geschriebenes Gedächtnismodell

Im Jahr 1982 schrieb der Festkörperphysiker John Hopfield von der Princeton University eine nur 12 Seiten lange Arbeit mit dem langen Titel „Neural networks and physical systems with emergent collective computational abilities“, die in den _Proceedings of the National Academy of Sciences_ veröffentlicht wurde [^N3].

Was er tat, war im Wesentlichen, „Gedächtnis“ in die Sprache der Physik zu übersetzen.

In der Physik gibt es ein Konzept namens Spin-Glas (spin glass): Eine Ansammlung magnetischer Atome hat jeweils eine eigene Spin-Richtung und untereinander Wechselwirkungen; das gesamte System findet spontan einen Punkt mit minimaler Energie. Hopfield übertrug dieses Konzept auf Neuronen: Er stellte sich die Neuronen als Spins vor, die Verbindungsstärken als Wechselwirkungen, woraufhin das gesamte Netzwerk spontan in einen stabilen Zustand eines bestimmten „Energieminimums“ (energy minimum) konvergiert [^N3]. Jedes Energieminimum entspricht dabei einem gespeicherten Gedächtnis.

Die Eleganz dieses Modells liegt darin, dass es das Gedächtnis zu etwas macht, das mit physikalischen Begriffen beschrieben werden kann. Wenn unvollständige Hinweise gegeben sind, findet das Netzwerk selbstständig den nächstgelegenen Tiefpunkt der Energie und vervollständigt so die gesamte Erinnerung. Dies ist der mathematische Vorfahre dessen, was die heutige generative KI tut.

Im Jahr 1982 steckte die Elektronikindustrie in Taiwan noch in den Kinderschuhen, und TSMC existierte noch nicht. Morris Chang musste bis 1987 warten, um jenes Unternehmen zu gründen, das 42 Jahre später zum „Schutzschild der Nation“ (護國神山) werden sollte. Die Anzahl der Zitate von Hopfields Arbeit bei Google Scholar hat sich bis zum Jahr 2026 auf über 27.000 kumuliert [^N6].

Interessanter ist jedoch eine Aussage, die Hopfield später machte. Er widmete sein ganzes Leben der Festkörperphysik in Princeton; der Wechsel zur Neurowissenschaft wurde von seinen damaligen Fachkollegen als bloße „Hobbyarbeit“ abgetan. Erst als 2024 die Nobelpreisträger bekannt gegeben wurden – er war damals 91 Jahre alt –, fragte ihn die Königlich Schwedische Akademie der Wissenschaften in einem Telefoninterview nach seinen Gedanken zum Gewinn. Er sagte, er fühle sich unwohl angesichts der Tatsache, dass „niemand die Richtung der KI versteht oder kontrolliert“ [^N7].

Die Person, die das mathematische Fundament der gesamten modernen KI legte, mahnte alle am Tag ihrer Preisverleihung zur Vorsicht.

![Porträt von John J. Hopfield während eines Interviews in der Nobelwoche in Stockholm am 8. Dezember 2024, dunkler Anzug, weißes Haar, ruhiger Gesichtsausdruck](/article-images/technology/hopfield-nobel-2024.webp)
_John J. Hopfield, Nobelpreisträger für Physik 2024, Nobelwoche in Stockholm. Foto: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg)\_

## Hinton: Die Arbeit von 1986 und seine Warnung nach dem Ausscheiden bei Google im Jahr 2023

Geoffrey Hinton, geboren 1947 in Wimbledon, London, ist ein weiterer Mensch, dessen Bedeutung erst mit einer Verzögerung von 38 Jahren von der Geschichte voll anerkannt wurde[^N8].

Im Jahr 1986 veröffentlichte Hinton zusammen mit David Rumelhart und Ronald Williams eine Arbeit über Backpropagation in 《Nature》[^N4]. Dieser Algorithmus bedeutet: Wenn ein neuronales Netz einen Fehler macht, kann das Fehlersignal rückwärts durch jede Schicht geleitet werden, um die Verbindungsgewichte Schicht für Schicht anzupassen. Dies ist genau die Art und Weise, wie alle heutigen Deep-Learning-Modelle ihr Training durchführen.

Obwohl dieser Algorithmus bereits 1986 entwickelt wurde, musste es erst drei Bedingungen erfüllen, bevor er eine Explosion auslöste: ausreichend günstige Rechenleistung, ausreichend große Datenmengen und Menschen, die bereit waren, diesem Weg zu vertrauen. Die ersten beiden Bedingungen waren Anfang der 2010er Jahre erfüllt; die Schlüsselfiguren für die dritte Bedingung waren Hinton selbst sowie seine beiden Studenten Alex Krizhevsky und Ilya Sutskever. Im Jahr 2012 erreichte ihr mit GPUs trainiertes Convolutional Neural Network, AlexNet, bei dem ImageNet-Bilderkennungswettbewerb eine Top-5-Fehlerrate von 15,3 % und übertraf damit den zweiten Platz mit 26,2 % deutlich[^N5]. In diesem Moment begann die gesamte Branche zu glauben, dass Backpropagation tatsächlich funktioniert.

Im März 2013 übernahm Google Hintons kleines Unternehmen DNNresearch für 44 Millionen US-Dollar und holte den damals 65-Jährigen in seine Reihen[^N8]. In den folgenden zehn Jahren galt er als einer der angesehensten KI-Wissenschaftler im Silicon Valley.

Am 1. Mai 2023 veröffentlichte die 《New York Times》 ein Interview: Hinton verlässt Google.

Der Grund für seinen Rücktritt war nicht der Ruhestand. In dem Interview erklärte er, er wolle „frei über die Risiken der KI sprechen können, ohne die Auswirkungen auf Google berücksichtigen zu müssen“[^N9]. Zu den Dingen, vor denen er warnte, gehörten: KI-Systeme könnten bald intelligenter als Menschen werden, sie könnten von böswilligen Akteuren für schädliche Zwecke missbraucht werden, und es sei „schwer abzusehen, wie man dies verhindern könnte“[^N9]. Er sagte sogar, dass er einen Teil seiner lebenslangen Arbeit „bereue“[^N9].

Als ihm 2024 der Nobelpreis für Physik verliehen wurde, wiederholte er seine Warnung in einem Telefoninterview: Man müsse vorsichtig vor der Möglichkeit sein, dass die KI außer Kontrolle gerät[^N10].

Die Person, die den Trainingsalgorithmus für Deep Learning entwickelte, und die Person, die das Gedächtnismodell entwarf, standen im Oktober 2024 gleichzeitig auf dem Podium der Königlich Schwedischen Akademie der Wissenschaften, um alle vor der Tatsache zu warnen, dass dieses Ding gefährlicher sein könnte, als man sich vorstellen kann. Dieser Moment hat eine gewisse Parallele zur Mimik von Oppenheimer in der Wüste von New Mexico im Jahr 1945, als er zusah, wie die Pilzwolke aufstieg.

Zwei Monate später, am 8. Dezember 2024, hielt Hinton seine Nobelpreisrede in der Aula Magna der Universität Stockholm. Der Titel lautete 〈Boltzmann Machines〉 – dies war seine frühe Arbeit, die eng mit Hopfield verbunden war und thermodynamische Wahrscheinlichkeitsverteilungen in neuronale Netze integrierte. Erst beim Zuhören wurde klar, dass die Backpropagation-Arbeit von 1986 keine isolierte Erkenntnis war, sondern Teil eines ganzheitlichen Denkansatzes, der an der Schnittstelle zwischen Physik und Kognitionswissenschaften in den 1980er Jahren entstanden war:

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/iCS1ds0UDP8" title="Boltzmann Machines — Nobel Prize lecture by Geoffrey Hinton, Nobel Prize in Physics 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Offizieller Kanal der Königlich Schwedischen Akademie der Wissenschaften: Geoffrey Hintons Nobelpreisrede für Physik am 8. Dezember 2024 mit dem Titel „Boltzmann Machines“. Von den 1980er Jahren, in denen er zusammen mit Sejnowski Boltzmann-Maschinen entwickelte, über Backpropagation bis hin zu den heutigen LLMs – ganze vier Jahrzehnte. In den letzten fünf Minuten sprach er erneut über seine Sorgen bezüglich der KI-Risiken, diesmal vom Podium des Nobelpreises aus._

## Von PTT zu KI-Laboren: Die zwei unternehmerischen Wege von Yi-Chin Du

Zurück auf der Insel Taiwan. Zur gleichen Zeit, als Hopfield sein Gedächtnismodell entwickelte, gab es in Taiwan gerade erst die ersten Informatikstudiengänge.

Im Jahr 1995 errichtete Yi-Chin Du, ein Student im zweiten Jahr des Informatikstudiums an der National Taiwan University, mit einem 486er-Computer und Open-Source-Software in seinem Wohnheim das [PTT](/de/technology/ptt-bulletin-board-system/), das später zum größten elektronischen Bulletin Board System (BBS) Taiwans wurde. Dreißig Jahre später sind täglich immer noch Hunderttausende Menschen auf PTT online; es ist ein lebendes Fossil der Internetkultur Taiwans.

Yi-Chin Du wechselte später zu Microsoft und war an der Entwicklung des Sprachassistenten Cortana beteiligt. Im April 2017 gab er das hohe Gehalt im Silicon Valley auf, kehrte nach Taiwan zurück und gründete die „Taiwan AI Labs“, die erste gemeinnützige und offene KI-Forschungseinrichtung in Asien[^11].

Seine Motivation war sehr direkt: Taiwan verfüge über Software-Talente von Weltklasse, doch diese Talente würden alle ins Silicon Valley abwandern. Er wollte eine Plattform schaffen, damit Menschen, die zurückkehren oder hierbleiben wollen, einen Ort für die KI-Forschung haben.

Das bekannteste Produkt der Taiwan AI Labs ist „Arting Transcribe“, ein Spracherkennungssystem, das speziell für traditionelles Chinesisch und taiwanische Akzente optimiert wurde. Während der COVID-19-Pandemie entwickelte das Labor zudem Werkzeuge zur Erkennung von Desinformation sowie eine medizinische KI auf Basis von Federated Learning[^12]. Die Gemeinsamkeit dieser Projekte ist: Sie lösen lokale Probleme in Taiwan unter Verwendung lokaler Daten, anstatt lediglich US-amerikanische Modelle zu übersetzen und anzuwenden.

Die Geschichte von Yi-Chin Du, vom PTT bis hin zu den AI Labs, ist in gewisser Weise ein Spiegelbild der Softwareentwicklung in Taiwan: Es mangelt nicht an technischer Kompetenz, sondern an einem Ökosystem, das Talente hält.

> 💡 **Wussten Sie schon?**
>
> In dem Jahr, als Hinton 1986 die Backpropagation veröffentlichte, betrug das BIP Taiwans etwa 77,9 Milliarden US-Dollar, das Pro-Kopf-BIP lag bei etwa 4.007 US-Dollar und der Hsinchu Science Park war gerade erst seit sechs Jahren in Betrieb[^N11]. Diese drei Ereignisse fanden zur gleichen Zeit auf demselben Planeten statt, doch es dauerte noch 26 Jahre, bis sich diese historische Linie beim ImageNet-Datensatz kreuzte. Die Zeitskala der Grundlagenforschung fühlt sich immer länger an als die Erzählweise der Industrie.

## AlphaFold: Die andere Hälfte des Nobelpreises für ein 50 Jahre altes Rätsel der Proteinfaltung

Die Geschichte des Chemie-Nobelpreises 2024 beginnt mit einer Frage aus dem Jahr 1972.

In jenem Jahr stellte der US-amerikanische Biochemiker Christian Anfinsen in seiner Nobelpreisrede eine Hypothese auf: Die dreidimensionale Faltungsstruktur eines Proteins wird vollständig durch seine Aminosäuresequenz bestimmt[^N12]. Wenn diese Hypothese korrekt wäre, müsste man theoretisch allein durch das Betrachten einer Aminosäuresequenz die entsprechende 3D-Struktur berechnen können. Doch dieses „müsste“ blieb über ein halbes Jahrhundert lang unerfüllt. Die Proteinfaltung gilt als eine „Grand Challenge“. Die Fachwelt veranstaltet alle zwei Jahre den CASP-Wettbewerb, bei dem die eingereichten Vorhersagen mit experimentellen Strukturen verglichen werden. Seit dem Beginn im Jahr 1994 wurden 13 Wettbewerbe durchgeführt, ohne dass jemand einen Durchbruch erzielt hätte[^N13].

Erst bei CASP13 im Jahr 2018 trat DeepMind mit der ersten Generation von AlphaFold an und gewann zwar den Wettbewerb, doch die Genauigkeit war noch nicht praktikabel. Der wahre Wendepunkt war der 30. November 2020 bei CASP14: AlphaFold 2 lieferte einen Median-GDT-Wert von 92,4[^N13]. Ein GDT von 92,4 bedeutet, dass bei mehr als der Hälfte der Vorhersagen die Abweichung der Atompositionen vom experimentellen Wert weniger als ein Angström beträgt, was das Niveau der experimentellen Auflösung erreicht. Der CASP-Organisator John Moult erklärte an jenem Tag: „Im Großen und Ganzen ist dieses Problem gelöst“[^N13].

Ein Problem, das 50 Jahre lang ungelöst blieb, wurde innerhalb von sechs Jahren von einem Londoner Forschungsteam geknackt.

Danach ging alles noch schneller. Im Juli 2021 wurde der Quellcode von AlphaFold 2 Open Source; im selben Jahr kooperierte DeepMind mit dem European Bioinformatics Institute (EMBL-EBI), um die von AlphaFold vorhergesagten Proteinstrukturen in einer öffentlichen Datenbank bereitzustellen. Im Juli 2022 deckte diese Datenbank bereits 1 Million Spezies und etwa 200 Millionen Proteinstrukturen ab – was bedeutet, dass die 3D-Modelle fast aller bekannten Proteine auf der Erde kostenlos zur Verfügung gestellt wurden[^N14].

Am 8. Mai 2024 veröffentlichte DeepMind in 《Nature》 AlphaFold 3 und erweiterte die Vorhersagekapazitäten von einzelnen Proteinen auf die Interaktionen zwischen Proteinen und DNA, RNA, Liganden sowie Ionen[^N15]. Von der Arzneimittelentwicklung und Impfstoffdesign bis hin zur Enzymtechnik – alle Bereiche, die wissen müssen, wie Moleküle zusammenfügen, wurden durch dieses Werkzeug in ihren Grundlagen neu definiert.

Der Schöpfer von AlphaFold, Demis Hassabis, ist kein klassischer Biochemiker. Er begann im Alter von vier Jahren mit Schach und erlangte bereits mit 13 Jahren den Titel eines Meisters; im Alter von 17 Jahren entwickelte er gemeinsam mit Peter Molyneux das Simulationsspiel 《Theme Park“, das sich Millionen Mal verkaufte[^N16]. Im Jahr 2010 gründete er zusammen mit Shane Legg und Mustafa Suleyman DeepMind in London, das 2014 für 400 Millionen Britische Pfund von Google übernommen wurde[^N16]. 2016 besiegte DeepMinds AlphaGo Lee Sedol, 2020 folgte AlphaFold 2 und 2024 der Nobelpreis – zwischen diesen drei Ereignissen liegen weniger als zehn Jahre.

Die gemeinsame Linie ist derselbe Einsatz: Neuronale Netze zu nutzen, um Probleme zu lösen, die die Menschheit mit dem menschlichen Gehirn in der Vergangenheit nicht bewältigen konnte. Beim Go sind die Regeln abgeschlossen; bei der Proteinfaltung sind die Regeln offen, aber durch starke physikalische Zwänge begrenzt. Hassabis hat für beide Fälle das richtige Schlachtfeld gewählt.

In Taiwan stellt die Erforschung von Glykomolekülen und Proteinen, die während der Amtszeit von Institutsdirektor Weng Chi-hui am Academia Sinica (2006–2016) aufgebaut wurde, die akademische Investition dar, die dieser Front am nächsten kommt[^N17]. Das Institut für Biomedizin sowie das Institut für Biochemie des Academia Sinica nutzen ebenfalls Teams, die mit den Open-Source-Gewichten von AlphaFold Downstream-Forschung betreiben. Eine institutionelle Kapazität zur Entwicklung von Kernmodellen auf dem Niveau von AlphaFold existiert in Taiwan derzeit jedoch nicht.

> ⚠️ **Kontroverser Standpunkt**
>
> Dass AlphaFold den Chemie-Nobelpreis erhielt, war in der Fachwelt umstritten: Ein Teil der Strukturbiologen vertrat die Ansicht, dass der Preis jenen Wissenschaftlern verliehen werden sollte, die die ersten entscheidenden Experimente mittels Röntgenkristallographie oder Kernspinresonanz (NMR) durchgeführt haben, anstatt ein Rechenwerkzeug in den Olymp der Chemie zu erheben[^N18]. Ein anderer Teil hingegen hielt diese Debatte selbst für veraltet – wenn ein Algorithmus innerhalb von fünf Jahren helfen kann, die 3D-Strukturen fast aller Proteine auf der Erde zu vervollständigen, dann ist das Chemie. Die Debatte zwischen diesen beiden Positionen neigte sich nach Oktober 2024 zunehmend der letzteren zu, doch die dahinterstehende Spannung bleibt bestehen: Wenn die Fähigkeiten der KI expandieren, müssen dann die Grenzen traditioneller Disziplinen neu gezogen werden?

## TAIDE: Warum Taiwan sein eigenes Sprachmodell benötigt

Im April 2023, nachdem ChatGPT die Welt seit einem halben Jahr im Sturm erobert hatte, startete der National Science and Technology Council (NSTC) Taiwans das „TAIDE“-Projekt, dessen vollständiger Name Trustworthy AI Dialogue Engine lautet [^13].

Warum sollte ein Inselstaat mit 23 Millionen Einwohnern sein eigenes Large Language Model (LLM) entwickeln?

Der Grund ist nicht allein die technologische Autonomie. Der Anteil von traditionellem Chinesisch an den weltweiten KI-Trainingsdaten ist extrem gering; der Großteil der chinesischsprachigen Daten stammt von Websites in vereinfachtem Chinesisch. Wenn Menschen in Taiwan ChatGPT oder andere Modelle nutzen, sind die Antworten oft von den Sprachgewohnheiten und voreingenommenen Sichtweisen des chinesischen Festlands geprägt. „视频“ (Shìpín) statt „影片“ (Yǐngpiàn), „质量“ (Zhìliàng) statt „品質“ (Pǐnzhí) – diese scheinbar geringfügigen Unterschiede berühren im Kern die Frage der kulturellen Identität. Das _Ubiquity Magazine_ berichtete über TAIDE unter der Schlagzeile „Verhinderung der chinesischen KI-Kulturinvasion“ [^14].

Im April 2024 veröffentlichte das TAIDE-Team die kommerzielle Version TAIDE-LX-7B sowie die akademische Version TAIDE-LX-13B, die bei Aufgaben wie Schreiben, Übersetzen und Zusammenfassen gute Ergebnisse zeigten [^15]. Nachdem Meta am 19. desselben Monats Llama 3 veröffentlicht hatte, entwickelte das TAIDE-Team in nur vier Tagen das Modell Llama 3-TAIDE-LX-8B-Chat-Alpha1, welches am 29. April öffentlich zugänglich gemacht wurde [^16].

Besonders interessant ist die Vielfalt der Anwendungen. Die National Chung Hsing University nutzt TAIDE für „Shennong TAIDE“, ein System zur Abfrage von landwirtschaftlichem Wissen; die National University of Tainan entwickelte einen taiwanesischen-englischen Dialogroboter für den Taiwanesisch-Unterricht; und die National Yang Ming Chiao Tung University trainierte TAIDE-Modelle in Versionen für Taiwanesisch und Hakka [^17]. Diese Anwendungen bestätigen eines: Sprachmodelle sind gleichzeitig technologische Produkte und kulturelle Träger. Eine KI, die Begriffe wie „天穿日“ (Himmelsdurchbruch) oder „媽祖遶境“ (Mazu-Prozessionen) nicht versteht, kann der taiwanischen Bevölkerung nicht wirklich dienen.

Dennoch bleibt die Größenordnung von TAIDE begrenzt: Die Parameterzahlen der kommerziellen 8B- und der akademischen 13B-Version liegen mehr als zwei Größenordnungen unter dem Niveau von OpenAIs GPT-4 (dessen Parameterzahl auf über eine Billion geschätzt wird). Hinter dieser Kluft steht nicht ein Mangel an Kompetenz, sondern das Problem des GPU-Budgets. Das Training eines LLM auf dem neuesten Stand der Technik erfordert Rechenleistung im Wert von Hunderten Millionen US-Dollar – eine Größenordnung, die mit dem Jahresbudget einer nationalen Forschungseinrichtung vergleichbar ist.

## KI-Cybersicherheit, aus Hackerangriffen geboren

Taiwan ist eines der am häufigsten von Cyberangriffen betroffenen Länder weltweit. Diese unglückliche Realität hat unerwartet eine starke KI-Cybersicherheitsindustrie hervorgebracht.

CyCraft, das Ende 2017 gegründet wurde, ist das erste taiwanesische Cybersicherheitsunternehmen, das KI mit Endpunktüberwachung kombiniert. Seine Technologie wurde siebenmal in Berichten des globalen Marktforschungsinstituts Gartner aufgeführt, und das Unternehmen ist der einzige Anbieter aus Taiwan, der die maßgeblichen MITRE ATT&CK-Tests der USA dreimal bestanden hat[^18]. Im Februar 2026 ging CyCraft an der Innovation Board der taiwanesischen Börse (TWSE) an die Börse und wurde damit zum ersten KI-Cybersicherheitssoftwarehersteller Taiwans mit internationaler Eigenentwicklungsfähigkeit am Kapitalmarkt[^19].

Die Kunden von CyCraft umfassen taiwanische Regierungsbehörden, Verteidigungseinheiten, Banken und Halbleiterunternehmen – genau jene Ziele, die am häufigsten von staatlich gelenkten Hackern ins Visier genommen werden. Das Unternehmen unterhält Tochtergesellschaften in Japan und Singapur und exportiert seine „aus realen Hackerangriffen gewonnenen Praxiserfahrungen“ nun in den gesamten asiatisch-pazifischen Raum.

Dieser Fall verdeutlicht eines: Taiwans KI-Vorteil resultiert nicht nur aus der Halbleiterindustrie, sondern auch aus der praktischen Kampffähigkeit, die durch die besondere geopolitische Lage geschärft wurde.

## Politik: Vom „KI-Jahr Null“ zum Ministerium für Digitale Entwicklung

Die Entwicklung der KI-Politik in Taiwan lässt sich anhand von drei Meilensteinen verstehen (die jährlichen Pläne, Budgets und fünf Kernbereiche sind im Artikel [〈Der Aufstieg des KI-Inselstaates: Der politische Rahmen der Künstlichen Intelligenz in Taiwan〉](/de/technology/ai-development-in-taiwan) zusammengefasst).

Die Jahre 2017 bis 2018 markierten die Anfangsphase. Der damalige Minister für Wissenschaft und Technologie, Chen Liang-chi, proklamierte 2017 als das „KI-Jahr Null“ und schlug eine „Große Strategie für ein kleines KI-Land“ vor[^21]. Er räumte ein, dass der taiwanesische Markt klein sei, betonte jedoch die drei Trumpfkarte: die Halbleiterfertigung, die ICT-Lieferkette und das Fachpersonal aus den MINT-Fächern. Im Jahr 2018 wurde die erste Phase des „Taiwan AI Action Plan“ gestartet, in den über vier Jahre hinweg mehr als NT$40 Milliarden investiert wurden, wobei der Schwerpunkt auf dem Aufbau der KI-Computing-Infrastruktur „Taiwan AI Cloud“ (TWCC) lag[^20].

Im Jahr 2022 erfolgte die Institutionalisierung. Das Ministerium für Digitale Entwicklung (moda) wurde gegründet, um die zuvor über das Ministerium für Wissenschaft und Technologie, das Wirtschaftsministerium und das Verkehrsministerium verteilten digitalen Aufgaben zu bündeln. Die Bedeutung dieses Schrittes liegt darin, dass die KI-Politik von einem „Projekt des Ministeriums für Wissenschaft und Technologie“ zu einer „interministeriellen nationalen Strategie“ aufgewertet wurde. Im selben Jahr veröffentlichte die Regierung die „Leitlinien für die Forschung und Entwicklung im Bereich Künstliche Intelligenz“, die Prinzipien wie Menschzentrierung, Transparenz, Erklärbarkeit sowie Fairness und Diskriminierungsfreiheit betonten.

Seit 2023 findet eine Ausrichtung auf generative KI statt. Der Schock durch ChatGPT führte zu einer schnellen Kurskorrektur in der Politik. Das TAIDE-Projekt wurde gestartet, die Einführung von KI im öffentlichen Sektor beschleunigt, und das „Gesetz über die Grundlagen der Künstlichen Intelligenz“ wurde am 23. Dezember 2025 in dritter Lesung verabschiedet, wobei der National Science and Technology Council (NSTC) als zuständige Behörde fungiert[^22]. Taiwans Strategie ist sehr pragmatisch: Man versucht nicht, mit den USA oder China bei der Anzahl der wissenschaftlichen Publikationen in der Grundlagenforschung zu konkurrieren, sondern koppelt die KI an die bestehenden Vorteile im verarbeitenden Gewerbe. Intelligente Fertigung (Smart Manufacturing), medizinische Bildgebung und die Vorhersage der Halbleiter-Ausbeute sind Bereiche, in denen Taiwan über Daten, Anwendungsszenarien und Wettbewerbsfähigkeit verfügt.

Das Problem ist jedoch: In den beiden Nobelpreis-Gewinnerlisten vom Oktober 2024 findet sich kein einziger Name aus dem Pfad der „intelligenten Fertigung“.

## Angst: Die Software-Lücke des Hardware-Imperiums

Hinter den glänzenden Zahlen verbirgt sich ein strukturelles Problem in der KI-Entwicklung Taiwans: ein schwerwiegendes Ungleichgewicht zwischen Hardware und Software.

Taiwan produziert 90 % der weltweiten KI-Server und den Großteil der KI-Chips, doch in den „weichen“ Bereichen wie der Entwicklung von KI-Modellen, dem Datenökosystem und Plattformsoftware ist die Präsenz minimal. Keines der weltweit zwanzig wichtigsten KI-Modelle – darunter GPT, Claude, Gemini oder LLaMA – stammt aus Taiwan. Betrachtet man die Arbeiten der beiden Nobelpreisträger des Jahres 2024, so liegen die drei Stränge vom Hopfield-Netzwerk über die Backpropagation bis hin zu AlphaFold sehr weit von der taiwanesischen Industrie entfernt.

Die Ursache ist eine neue Version eines alten Problems. Da das Jahresgehalt von Ingenieuren bei TSMC über NT$2 Millionen liegen kann, fällt es Software-Startups schwer, Spitzenkräfte abzuwerben. Google, Microsoft und NVIDIA unterhalten Forschungszentren in Taiwan; deren Gehälter und Zusatzleistungen erzeugen einen starken Sogeffekt. Die erste Wahl eines Absolventen der Computerwissenschaften der National Taiwan University ist oft ein ausländisches Unternehmen oder die IT-Abteilung von TSMC und nicht der Beitritt zu einem lokalen KI-Startup.

Die grundlegendere Herausforderung sind die Daten. Der Wert von KI-Modellen resultiert aus den Trainingsdaten, doch die Menge an qualitativ hochwertigen Daten in traditionellem Chinesisch ist im Vergleich zu Englisch oder vereinfachtem Chinesisch verschwindend gering. Das Textvolumen, das von der 23 Millionen starken Bevölkerung Taiwans produziert wird, kann naturgemäß nicht mit der englischsprachigen Welt oder dem chinesischen Festland mithalten. Das TAIDE-Projekt versucht, dieses Problem zu lösen, doch der Nachteil bei der Datengröße ist struktureller Natur.

Der wahre Einsatz für die KI Taiwans liegt in vertikalen Anwendungen statt in Basismodellen: Anstatt in einem direkten Schlagabtausch mit OpenAI oder Google bei allgemeinen Modellen anzutreten, setzt Taiwan darauf, in den Bereichen KI für Halbleiterfertigung, medizinische Bildgebung, Cybersicherheit und NLP (Natural Language Processing) für traditionelles Chinesisch eine unersetzliche Position zu finden. In diesen Feldern verfügt Taiwan über einzigartige Daten- und Szenariovorteile, die schwer zu kopieren sind.

## Die KI-Wahl einer Insel

Taiwan nimmt im Jahr 2026 eine einzigartige Position ein: In der Hardware-Lieferkette für KI war es noch nie so unverzichtbar wie heute, doch im Software-Ökosystem der KI bleibt es weiterhin am Rande.

Das ist nicht zwangsläufig etwas Schlechtes. Historisch gesehen bestand Taiwans Erfolgsmodell stets darin, „nicht die Marke zu sein, sondern die Marke hinter der Marke“. Das 1987 von Morris Chang entwickelte reine Auftragsfertigungsmodell (Foundry-Modell) machte TSMC zu einem der zehn Unternehmen mit der höchsten Marktkapitalisierung weltweit. Heute wiederholt sich dieselbe Logik in der KI-Serverindustrie: Foxconn entwickelt keine KI-Modelle, aber die KI-Modelle der ganzen Welt laufen auf Servern, die von Foxconn montiert wurden.

Doch die Spielregeln im Zeitalter der KI könnten anders sein. Wenn sich das Wertzentrum von der Hardware hin zu Software und Daten verschiebt, wird der Gewinnspielraum für reine Auftragsfertiger schrumpfen. Die beiden Nobelpreisträger des Jahres 2024 stammen alle aus der Software-Ebene. Hopfield schrieb mathematische Modelle, Hinton entwickelte Trainingsalgorithmen und Hassabis fand biologische Lösungsansätze. All diese Arbeiten laufen auf Hardware, die in Taiwan hergestellt wurde, aber die Preise werden nicht für die Hardware verliehen.

Taiwan muss auf dem Fundament seiner Hardware-Hegemonie die Fähigkeit zu Software und Daten entwickeln: Die Hardware bleibt das Chassis, auf dem neue Wertschichten aufgebaut werden. TAIDE ist ein Versuch, CyCraft ein Versuch und die Taiwan AI Labs sind ein Versuch. Ihr gemeinsamer Nenner ist: Sie streben nicht danach, die „weltweit größte KI“ zu bauen, sondern die „KI, die Taiwan am besten versteht“.

Als Hopfield vor 42 Jahren in Princeton jene 12 Seiten schrieb, ahnte niemand, dass dies die mathematische Grundlage für das heutige Gedächtnismodell der Menschheit werden würde. Als Anfinsen vor 50 Jahren in seiner Nobelpreisrede die Hypothese zur Proteinfaltung aufstellte, konnte niemand voraussehen, dass es bis zu jenem Nachmittag im Jahr 2020 dauern würde, bis eine Gruppe von Menschen in London sie entschlüsselte. Die Zeitskala der Grundlagenforschung ist länger als jeder Computex-Zyklus.

Das Essen auf dem Ningxia-Nachtmarkt repräsentiert die Position, die Taiwan in diesen 42 Jahren erarbeitet hat. Wo die nächste Schlacht geschlagen wird, liegt nicht vor einem Austernome-Stand, sondern darin, ob Taiwan den Mut aufbringt, einem Studenten, der gerade in einem Wohnheim der NTU programmiert, in zwanzig oder dreißig Jahren einen Nobelpreis zu ermöglichen, der dieser Insel gehört.

---

**Weiterführende Literatur**:

- [Aufstieg eines KI-Inselstaates: Der politische Rahmen für Künstliche Intelligenz in Taiwan](/de/technology/ai-development-in-taiwan) — Überblick über den politischen Rahmen: Zweiphasen-Aktionsplan für KI, fünf strategische Bereiche und das KI-Basisgesetz, das Ende 2025 zur dritten Lesung kommt.
- [Die KI-Industrie](/de/technology/artificial-intelligence-industry) — Die Unternehmensseite: Wie Branchen wie Medizin, Fertigung und Finanzen KI in der Praxis einsetzen.
- [Taiwan AI Labs](/de/technology/taiwan-ai-labs) — Der vollständige Weg von Yi-Chin Du von PTT zu den AI Labs sowie das firmeneigene traditionelles chinesisches Sprachmodell FedGPT.
- [TAIDE: 7 Milliarden Parameter gegen 175 Milliarden – Warum Taiwan trotzdem eigene Sprachmodelle entwickeln muss](/technology/TAIDE) — Die Vollversion des TAIDE-Abschnitts dieses Artikels: Wie das Projekt gestartet wurde, die Modellversionen und die Hürden durch Rechenleistung und Daten.
- [Taiwan AI School](/de/technology/taiwan-ai-academy) — Das unvollendete Telefonat und die durch private Spenden in Höhe von NT$180 Millionen unter Chen Sheng-wei gegründete „KI-Militärakademie“: Eine Geschichte der Talentförderung mit über 10.000 Alumni in acht Jahren.
- [KI im taiwanesischen Alltag](/de/technology/taiwan-ai-in-daily-life) — Ein Bericht über den Einzug generativer KI in das tägliche Leben Taiwans, von der Bestellung im Convenience Store bis hin zur Batch-Prüfung durch die Gesundheitsversicherung.
- [Taiwanische Unternehmen: TSMC](/de/economy/tsmc) — Der weltweit führende Auftragsfertiger für Wafer und das Herzstück der KI-Chip-Produktion – von Morris Changs reinem Auftragsfertigungsmodell bis zur Geschichte des Advanced Packaging.
- [Halbleiterindustrie](/de/technology/taiwan-semiconductor-industry) — Das gesamte taiwanesische Halbleiter-Ökosystem, von IC-Design bis hin zu Test und Verpackung (OSAT).
- [Entwicklung der Cybersicherheitsbranche in Taiwan](/de/technology/taiwan-cybersecurity-industry-development) — Wie geopolitischer Druck eine KI-Cybersicherheitsindustrie auf asiatisch-pazifischem Niveau hervorgebracht hat.

---

## Bildquellen

Dieser Artikel verwendet 4 Bilder aus der Public Domain / unter CC-Lizenz, die alle in `public/article-images/technology/` gecacht sind, um Hotlinking auf die Quellserver zu vermeiden:

- [Estructura tridimensional de la proteïna CBLN1 per AlphaFold amb codificació rainbow](https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png) — Hero-Bild, AlphaFold-Vorhersage der Struktur des CBLN1-Proteins mit Regenbogen-Farbcodierung vom N- zum C-Terminus. Foto: BQUB25-UPoch (eigene Arbeit, AlphaFold + PyMOL), 15.11.2025, CC BY 4.0.
- [Geoffrey E. Hinton, 2024 Nobel Prize Laureate in Physics (3x4 cropped)](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>) — Inline-Bild, offizielles Porträt von Hinton während der Nobelpreiswoche 2024. Foto: Arthur Petron, 08.12.2024, CC BY-SA 4.0.
- [John J. Hopfield, 2024 Nobel Prize Laureate in Physics 1 (cropped)](<https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg>) — Inline-Bild, offizielles Porträt von Hopfield während der Nobelpreiswoche 2024. Foto: Arthur Petron, 08.12.2024, CC BY-SA 4.0.
- [TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg) — Inline-Bild, TSMC Hsinchu Fab 5 Werk, der physische Ort der KI-Chip-Fertigung. Foto: Wikimedia Commons (vorhandener Cache).

---

## Referenzen

[^1]: [Tom's Hardware: Halbleiter-Legenden schlendern durch einen taiwanesischen Nachtmarkt](https://www.tomshardware.com/tech-industry/semiconductor-legends-take-a-stroll-in-a-taiwanese-night-market-nvidia-tsmc-mediatek-and-quanta-heads-seen-eating-dinner) — Bericht über die Szenerie auf dem Ningxia-Nachtmarkt am 29. Mai 2024, der zeigt, wie Jensen Huang, Morris Chang, Byron Lee und Li-Cheng Tsai gemeinsam zu Abend essen.

[^2]: [Taiwan News: Nvidia-CEO bezeichnet Taiwan als „eines der wichtigsten Länder der Welt“](https://www.taiwannews.com.tw/news/5880054) — Öffentliche Äußerungen von Jensen Huang während seines Besuchs in Taiwan am 30. Mai 2024.

[^3]: [Wikipedia: Jensen Huang](https://en.wikipedia.org/wiki/Jensen_Huang) — Biografische Daten über Jensen Huang, geboren 1963 in Taipeh, aufgewachsen in Tainan und im Alter von neun Jahren in die USA ausgewandert.

[^4]: [Klover.ai: TSMC AI Fabricating Dominance](https://www.klover.ai/tsmc-ai-fabricating-dominance-chip-manufacturing-leadership-ai-era/) — Alle fortschrittlichen GPUs von NVIDIA (A100-, H100- und Blackwell-Serie) werden von TSMC gefertigt. Siehe

[^5]: [SQ Magazine: KI-Chip-Statistiken 2025](https://sqmagazine.co.uk/ai-chip-statistics/) — Datenquelle für den 72 % Marktanteil von TSMC am Umsatz der Halbleiter-Foundry im Jahr 2025; siehe auch den gleichzeitigen Bericht von Motley Fool.

[^6]: [PatentPC: Die Explosion des KI-Chip-Marktes](https://patentpc.com/blog/the-ai-chip-market-explosion-key-stats-on-nvidia-amd-and-intels-ai-dominance) — Quelle für die Daten zum Marktanteil von NVIDIA KI-GPUs in Höhe von 86 %.

[^7]: [Tech-Now: Taiwan führt den globalen KI-Server-Wandel an und übertrifft 2025 das iPhone](https://tech-now.io/en/blogs/taiwans-ai-server-revolution-how-foxconn-and-odms-redefined-global-tech-leadership-in-2025) — Daten zu den weltweiten KI-Server-Auslieferungen von Foxconn, Quanta und Wistron in Höhe von 90 %.

[^8]: [DigiTimes: Foxconn, Wistron und Quanta werden 2026 Billionen-Umsätze mit KI-Servern halten](https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html) — Bericht über die jährlichen Umsätze der drei ODM-Unternehmen von über einer Billion NT$ und dass KI-Server die Unterhaltungselektronik übertreffen.

[^9]: [36Kr: Wer wird die CoWoS-Produktionskapazitäten im Jahr 2026 aufteilen?](https://eu.36kr.com/en/p/3580962946874242) — Daten zum Bedarf von NVIDIA an CoWoS-Wafern in Höhe von 595.000 Stück, was 60 % des weltweiten Volumens entspricht.

[^10]: [NVIDIA Newsroom: Foxconn baut KI-Fabrik in Partnerschaft mit Taiwan und NVIDIA](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia) — Kooperationsprojekt für eine 100-MW-KI-Fabrik in Kaohsiung; siehe auch den Bericht von CNBC über die elektrische Kapazität von 100 MW.

[^11]: [Offizielle Website der Taiwan AI Labs: Über uns](https://ailabs.tw/zh/關於我們/) — Offizielle Kurzbiografie von Yi-Chin Du, der 1995 das PTT an der NTU gründete und im April 2017 nach Taiwan zurückkehrte, um die Taiwan AI Labs zu gründen.

[^12]: [TechNews: KI-Talente in Taiwan – Bleiben oder Gehen? Interview mit Yi-Chin Du, Gründer der Taiwan AI Labs](https://finance.technews.tw/2025/08/18/taiwan-ai-labs-ethan/) — Vorstellung von Kernprojekten wie dem Yatink-Transkript und medizinischer KI mittels Federated Learning.

[^13]: [Exekutive Yuan: Verbesserung der KI-Infrastruktur in Taiwan – Entwicklung der vertrauenswürdigen KI-Dialogmaschine TAIDE](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e) — Offizielle Erläuterung zum Start des TAIDE-Projekts im April 2023.

[^14]: [天下雜誌 (Ubiquity Magazine): „Verhinderung der chinesischen KI-Kulturinvasion“ – Was kann TAIDE, Taiwans erstes großes Sprachmodell in traditionellem Chinesisch, leisten?](https://www.cw.com.tw/article/5129076) — Themenbericht über TAIDE und die Quelle zur Diskussion über die kulturelle Eigenständigkeit von LLMs in traditionellem Chinesisch.

[^15]: [Pressemitteilung der National Science and Technology Council: Erfolg für TAIDE nach einem Jahr – Öffentliche-private Zusammenarbeit treibt großes Sprachmodell mit taiwanischen Merkmalen voran](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Veröffentlichung der kommerziellen Version von TAIDE-LX-7B und der akademischen 13B-Version im April 2024.

[^16]: [National Science and Technology Council: TAIDE erzielt Erfolg nach einem Jahr – Öffentliche-private Zusammenarbeit zur Förderung eines Large Language Models mit Taiwan-Charakter](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Ergebnispräsentation am 3. Mai 2024; Llama 3-TAIDE-LX-8B-Chat-Alpha1 wurde vier Tage nach der Veröffentlichung von Llama 3 am 29. April veröffentlicht.

[^17]: [National Science and Technology Council: TAIDE erzielt Erfolg nach einem Jahr – Öffentliche-private Zusammenarbeit zur Förderung eines Large Language Models mit Taiwan-Charakter](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Anwendungsbeispiele der Ergebnispräsentation am 3. Mai 2024: das landwirtschaftliche Wissensabrufsystem „Shennong TAIDE“ der National Chung Hsing University, der „Taiwanisch-Englisch“-Chatbot der National University of Tainan zur Unterstützung des taiwanischen Sprachunterrichts für Schüler, sowie das Taike-Sprach-TAIDE Large Language Model der National Yang Ming Chiao Tung University mit einer KI-Sprachschnittstelle.

[^18]: [CIO Taiwan: Rundgang durch die taiwanesische Cybersicherheitsbranche – Aoyee Intelligence](https://www.cio.com.tw/taiwanese-ahn-an-smart-technology/) — Detaillierte Beschreibung darüber, dass Aoyee Intelligence siebenmal in die Gartner-Liste aufgenommen wurde und dreimal die MITRE ATT&CK-Evaluierung bestanden hat.

[^19]: [Aoyee Intelligence offizielle Website: KI-Cybersicherheitskönig debütiert auf dem Innovation Board! Aoyee Cyber geht heute an die Börse](https://www.cycraft.com/news/taiwans-first-ai-cybersecurity-stock-20260205) — Pressemitteilung zur Börsennotierung am Innovation Board am 5. Februar 2026.

[^20]: [National Science and Technology Council: KI-Forschungsstrategie](https://www.nstc.gov.tw/folksonomy/detail/dbf8da09-22be-4ef1-8294-8832fc6e8a26?l=ch) — Politische Rahmenbedingungen wie das Budget von NT$40 Milliarden für die erste Phase des taiwanesischen KI-Aktionsplans und der Aufbau des TWCC.

[^21]: [Halbleiter-Offensive und Technologie-Wettbewerb, Chen Liang-chi: 16 Milliarden zur Förderung der KI Taiwans – View Magazine, 2017](https://www.gvm.com.tw/article/39819) — Technologieminister Chen Liang-chi erklärte 2017 zum Jahr des KI-Beginns und schlug Mitte August die Strategie „Großer Krieg eines kleinen KI-Landes“ vor.

[^22]: [Legislativ-Yuan verabschiedet Basisgesetz für Künstliche Intelligenz in dritter Lesung, National Science and Technology Council als zuständige Behörde – TechNews, 23.12.2025](https://technews.tw/2025/12/23/artificial-intelligence-basic-law/) — Das „Basisgesetz für Künstliche Intelligenz“ wurde am 23. Dezember 2025 vom Legislativ-Yuan in dritter Lesung verabschiedet; die zentrale zuständige Behörde ist der National Science and Technology Council.

[^N1]: [The Nobel Prize in Physics 2024 press release](https://www.nobelprize.org/prizes/physics/2024/press-release/) — Offizielle Bekanntgabe durch die Königlich Schwedische Akademie der Wissenschaften am 8. Oktober 2024. Originaltext: „The Royal Swedish Academy of Sciences has decided to award the Nobel Prize in Physics 2024 to John J. Hopfield and Geoffrey Hinton 'for foundational discoveries and inventions that enable machine learning with artificial neural networks.'“ Das Preisgeld beträgt 11 Millionen schwedische Kronen, aufgeteilt zwischen den beiden Preisträgern.

[^N2]: [The Nobel Prize in Chemistry 2024 press release](https://www.nobelprize.org/prizes/chemistry/2024/press-release/) — Bekanntgabe am 9. Oktober 2024. Das Preisgeld beträgt 11 Millionen schwedische Kronen; David Baker erhielt die Hälfte „for computational protein design“, während Demis Hassabis und John Jumper die andere Hälfte teilten „for protein structure prediction“.

[^N3]: [PNAS, 79(8), 2554-2558](https://www.pnas.org/doi/10.1073/pnas.79.8.2554) — Hopfield, J. J. (1982). "Neural networks and physical systems with emergent collective computational abilities."

[^N4]: [Nature, 323, 533-536](https://www.nature.com/articles/323533a0) — Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). "Learning representations by back-propagating errors."

[^N5]: [NeurIPS 2012 / NIPS Proceedings](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) — Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). "ImageNet Classification with Deep Convolutional Neural Networks."

[^N6]: [PanSci: Nobelpreis für Physik 2024 – Hopfield und Hinton läuteten das Zeitalter des maschinellen Lernens mit künstlichen neuronalen Netzen ein](https://pansci.asia/archives/378242) — Content Curation Partner gemäß MOU am 05.05.2026. Beinhaltet den Hintergrund der Entwicklung des Hopfield-Netzwerks, die Analogie zum Spin-Glass, die kumulative Anzahl der Zitationen sowie die mathematische Verbindung zum heutigen Deep Learning.

[^N7]: [The Guardian: Nobelpreisträger für Physik 2024 John Hopfield warnt vor KI-Gefahren](https://www.theguardian.com/science/2024/oct/08/nobel-prize-physics-2024-john-hopfield-geoffrey-hinton-ai-machine-learning) — Ein Telefoninterview zum Nobelpreis für Physik am 08.10.2024; Hopfield und Hinton äußerten am selben Tag Warnungen vor den Risiken der KI.

[^N8]: [Wikipedia: Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton) — Hinton wurde am 6. Dezember 1947 in Wimbledon, London, geboren und trat nach der Übernahme von DNNresearch durch Google für 44 Millionen US-Dollar im Jahr 2013 bei Google bei.

[^N9]: [BBC News: KI-'Pate' Geoffrey Hinton warnt vor Gefahren bei seinem Ausscheiden bei Google](https://www.bbc.com/news/world-us-canada-65452940) — Am 01.05.2023 äußerte Hinton nach seinem Verlassen von Google gegenüber der BBC seine Besorgnis über die Risiken der KI. Das Original zitiert: „I left so that I could talk about the dangers of AI without considering how this impacts Google“, „a part of me now regrets my life's work“. Details aus einem zeitgleichen Interview der NYT werden in diesem Bericht ebenfalls angeführt.

[^N10]: [Nature: KI-Wissenschaftler Geoffrey Hinton gewinnt Nobelpreis für Physik](https://www.nature.com/articles/d41586-024-03213-8) — Detaillierte Berichterstattung von Nature über die Verleihung des Nobelpreises für Physik 2024 und ein Telefoninterview mit Hinton.

[^N11]: [Wikipedia: Wirtschaftsgeschichte Taiwans](https://en.wikipedia.org/wiki/Economic_history_of_Taiwan) — Daten zum BIP Taiwans im Jahr 1986; der Hsinchu Science Park wurde im Dezember 1980 gegründet.

[^N12]: [Science, 181(4096), 223-230](https://www.science.org/doi/10.1126/science.181.4096.223) — Anfinsen, C. B. (1973). "Principles that govern the folding of protein chains."

[^N13]: [Nature: 'Es wird alles verändern': DeepMinds KI macht gigantische Fortschritte bei der Lösung von Proteinstrukturen](https://www.nature.com/articles/d41586-020-03348-4) — Bericht über die Veröffentlichung der CASP14-Ergebnisse am 30. November 2020; AlphaFold 2 erreichte einen medianen GDT von 92,4, woraufhin CASP-Organisator John Moult kommentierte: „in some sense the problem is solved".

[^N14]: [DeepMind: AlphaFold enthüllt die Struktur des Proteinuiversums](https://www.deepmind.com/blog/alphafold-reveals-the-structure-of-the-protein-universe) — Am 28. Juli 2022 wurde bekannt gegeben, dass die AlphaFold Protein Structure Database 1 Million Spezies und etwa 200 Millionen Proteinstrukturen abdeckt.

[^N15]: [Abramson, J., Adler, J., Dunger, J. et al. (2024). Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature 630, 493-500](https://www.nature.com/articles/s41586-024-07487-w) — Veröffentlichung von AlphaFold 3 am 8. Mai 2024, mit Erweiterungen auf die Vorhersage von Proteinen und DNA / RNA / Liganden / Ionen-Komplexen.

[^N16]: [Wikipedia: Demis Hassabis](https://en.wikipedia.org/wiki/Demis_Hassabis) — Hassabis begann im Alter von 4 Jahren mit Schach, entwickelte 1994 im Alter von 17 Jahren gemeinsam mit Peter Molyneux „Theme Park“, gründete 2010 DeepMind in London, das 2014 von Google für etwa 400 Millionen Britische Pfund übernommen wurde.

[^N17]: [Genomisches Forschungszentrum der Academia Sinica](https://www.genomics.sinica.edu.tw/) — Ein während der Amtszeit von Direktorin Weng Chi-hui (2006–2016) gegründetes Forschungszentrum für die Struktur von Glykomolekülen und Proteinen.

[^N18]: [PanSci: Nobelpreis für Chemie 2024 – David Baker, Demis Hassabis und John Jumper lösen das Rätsel der Proteinfaltung](https://pansci.asia/archives/378388) — Content Curation Partner gemäß MOU am 05.05.2026. Beinhaltet die Kontroverse um den AlphaFold-Nobelpreis für Chemie sowie Diskussionen über die Disziplingrenzen zwischen Strukturbiologie und Computerchemie.

[^N19]: [PanSci: AlphaFold 3 sagt Interaktionen zwischen Proteinen und anderen Molekülen voraus, ein Upgrade für die Arzneimittelentwicklung](https://pansci.asia/archives/377917) — Content Curation Partner gemäß MOU am 05.05.2026. Analyse der Auswirkungen von AlphaFold 3 auf die Arzneimittelentwicklung und das Enzym-Engineering.

[^N20]: [PanSci: „Künstliches Gehirn“ OI fordert KI heraus – Können Hirngewebe in der Petrischale Siliziumchips ersetzen?](https://pansci.asia/archives/366027) — Content Curation Partner gemäß MOU 2026-05-05. Die Forschung des Teams um Thomas Hartung an der Johns Hopkins University zum künstlichen Gehirn stellt eine alternative Rechenrichtung jenseits der KI-Pfade dar.
