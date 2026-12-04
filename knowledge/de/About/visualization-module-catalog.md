---
title: 'Visualisierungskatalog: Neunzehn Wege, Taiwans Daten zu sehen'
description: 'Taiwan.mds lebende Beispiele für Artikel-Visualisierungsmodule – rendert jedes der neunzehn tw-* Module einmal mit echten taiwanesischen Wohn-, Bevölkerungs-, Gesundheits- und Parlamentsdaten, als Begleiter zu graph.mds Syntax und Designprinzipien.'
date: 2026-06-06
category: 'About'
tags:
  [
    'Datenvisualisierung',
    'Wohnungsgerechtigkeit',
    'Wohnpolitik',
    'Offene Daten',
  ]
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-03T20:05:24+08:00'
---

# Visualisierungskatalog: Neunzehn Wege, Taiwans Daten zu sehen

> **30-Sekunden-Überblick:** Diese Seite ist Taiwan.mds „lebendes Beispiel“ für das Visualisierungssystem – alle neunzehn In-Artikel-Visualisierungsmodule werden einmal gerendert, allesamt mit echten taiwanesischen Daten (Preis-Einkommens-Verhältnis, Sozialwohnungen, Alterung, Volksabstimmungen, Pflegekraft-Patienten-Verhältnis, Legislativsitze). Sie ist der Partner zu [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md): **graph.md erklärt „wann welches Modul, wie man es gut macht, wie die Syntax aussieht“, diese Seite zeigt „wie es aussieht“.** Jedes Modul wird als reines HTML/SVG gerendert, sodass Menschen, Screenreader, Google und KI-Crawler dieselben Daten lesen – genau deshalb wählen wir statische Visualisierung statt interaktiver Charts.

Wenn man einen artikel über Zahlen schreibt, ist die größte Gefahr, Daten zu Absätzen von Zahlenstapeln zu machen, bei denen Leser beim dritten Prozentwert abschalten. Die Aufgabe der Visualisierung ist es, „einen dichten Zahlen-Prosa-Text“ in „eine auf einen Blick erfassbare Struktur“ umzukehren.

Aber Taiwan.mds Visualisierung hat eine Disziplin, die andere nicht haben: **Wir machen nur Visualisierungen, die LLMs auch verstehen.** Ein mit D3 oder Canvas gezeichnetes interaktives Chart mag beeindruckend sein, aber GPTBot, PerplexityBot, ClaudeBot – diese KI-Crawler führen kein JavaScript aus; für sie ist das Chart eine leere Fläche. Unsere mit semantic HTML und inline SVG gebauten Charts hingegen haben die Daten im Quellcode, sodass KI in allen sechs Sprachen Taiwans Daten aus erster Hand lesen und zitieren kann. **Visualisierung, die LLMs verstehen, ist Souveränitäts-Visualisierung.**

Unten folgen die neunzehn Module, von der einfachsten „einzelnen großen Zahl“ bis zu „Kreis-Kachelkarte“ und „Sitzbogen“, der Reihe nach gezeigt. Syntax und Designprinzipien im Detail stehen in graph.md, hier nur je ein Satz: „Was es ist, wann man es nutzt“.

## Große-Zahl-Modul tw-figure

Die einfachste und zugleich wirkungsvollste Art: eine dramatische Zahl maximal groß darstellen, mit Vorher-Nachher-Vergleich, der eine Wende erzählt. Geeignet als „Sledgehammer-Stat“ gleich am Anfang.

```tw-figure
67.000 → 870.000 / Ping
Taipeh Erfolg-Sozialwohnung 1985 unverkaufter Verkaufspreis, bis 2026 Makler-Durchschnittspreis – dieselbe Adresse, ca. 13-fach
Tatsächliche-Transaktionspreis-Register Maklerplattform (Erfolg-Sozialwohnung)
```

## Datenkarten-Modul tw-stat

Wenn ein Absatz drei, vier nebeneinanderstehende Kernzahlen enthält, statt sie in einen langen Satz zu pressen, als Kartenreihe anordnen – Leser erfassen alles mit einem Blick.

```tw-stat
174.891 Haushalte | Vom Staat direkt gebaute Sozialwohnungen | 1976–1999
390.000+ Haushalte | Sozialwohnungen im weiteren Sinne gesamt | bis Aufhebung 2015
84,4 % | Landesweite Wohneigentumsquote | 2024
Quelle: Exekutiv-Yuan Presseerklärung zur Aufhebung des Sozialwohnungsgesetzes, Innenministerium Immobilien-Informationsplattform
```

Inhaltsmodule mit Daten (Datenkarten, Vergleichskarten, Politikachse) müssen wie Chartmodule ein `Quelle:` tragen. Die Vollprüfung 2026-07 zeigte: Module, die vom automatischen Tor überwacht werden, haben 100 % Quellenangabe; die drei häufigen Module ohne Überwachung wiesen genau 40 % „nackte“ Beispiele auf. Jetzt sind sie auch im viz-health-Tor.

## Vergleichskarte tw-versus

Zwei Systeme, zwei Positionen oder zwei Zustände punktgenau gegenüberstellen. Links Warmton, rechts Kaltton, mittig ein „vs“, damit sich Unterschiede Zeile für Zeile lesen lassen.

```tw-versus
Taiwan Sozialwohnungen | Hongkong Home Ownership Scheme
Staat subventioniert, günstig an Bewohner verkauft | Staat subventioniert, günstig an Bewohner verkauft
Nach 1 Jahr Wohnen zum Marktpreis weiterverkaufbar | Weiterverkauf am freien Markt erst nach „Nachzahlung des Bodenwerts“
Wertzuwachs geht fast vollständig an Privatperson | Wertzuwachs wird nach ursprünglichem Rabattanteil an Staatskasse zurückgeführt
Öffentlicher Bestand geht einmalig verloren | Öffentliche Vergünstigung fließt zurück
Quelle: Legislativ-Yuan Gazette, Hongkong Housing Authority
```

## Balkenleisten tw-bars

Wertevergleich oder Ranking bei wenigen Kategorien; horizontale Balkenlänge skaliert automatisch nach Wert, Maximum füllt die Breite. Datenmodul am Ende eine Zeile `Quelle:` hinzufügen, wird automatisch zur Quellenangabe unten.

```tw-bars
Landesweit 2014 | 8,41-fach
Landesweit 2024 | 10,76-fach
Taipeh 2024 | 16,60-fach | Historischer Höchststand
Quelle: Innenministerium Immobilien-Informationsplattform, NCCU Immobilienforschungszentrum
```

## Waffel-Diagramm tw-waffle

Teil-zu-Gesamt-Anteil, hundert Kacheln für hundert Prozent – intuitiver als Tortendiagramm, man kann die Kacheln wirklich zählen. Geeignet für „wie viel Prozent pro Kategorie“, Summe ≈ 100.

```tw-waffle
Wiens Wohnungsbestand (2023)
Städtische Gemeindewohnungen | 21,9
Gewinnbegrenzte Gemeindewohnungen | 21,4
Eigentumswohnungen | 20,4
Private Mietwohnungen | 36,3
Quelle: Stadt Wien (Stadt Wien) Wohnstatistik
```

## Politikachse tw-timeline

Institutionelle oder politische Schlüsselstationen als Knoten-Zeitachse. Achtung: Dies ist „visuelle Hilfestellung“, etwas anderes als die Regel, im Fließtext keine Chronologie als Zwischenüberschriften zu nutzen („1975 …“ als Titel).

```tw-timeline
1975 | Sozialwohnungsgesetz in Kraft | Staat baut und verkauft, „Käuferqualifikation“ schließt Kreislauf, Subvention bleibt drin
2002 | Die Mauer wird abgerissen | Gesetzesänderung hebt Käuferqualifikation auf, Sozialwohnung nach 1 Jahr an jedermann verkaufbar
2015 | Sozialwohnungsgesetz aufgehoben | Offizieller Grund: Wohneigentumsquote bereits 85 %, Wechsel zu reiner Miete ohne Verkauf
2026 | Taoyuan baut Tor wieder ein | Leistbares Wohnen: Weiterverkaufspreis darf ursprünglichen Kaufpreis nicht übersteigen
Quelle: Legislativ-Yuan Gazette, Exekutiv-Yuan Presseerklärung zur Aufhebung des Sozialwohnungsgesetzes
```

## Zitatkarte tw-quote

Wenn ein Satz die Kernspannung des ganzen Artikels trägt, ihn als Zitatkarte vergrößern. Anführungszeichen nicht selbst setzen, Modul fügt sie hinzu. Zitat muss wörtlich und verifizierbar sein.

```tw-quote
Ein 30-Millionen-Haus wird zum 60- bis 70-Millionen-Haus … den Armen nehmen, den Reichen geben, der Staat zahlt, damit Reiche ihre Häuser sanieren
Lin Chih-chun | Anwalt, 2025 Kritik am „Staat finanziert Erfolg-Sozialwohnung-Umbau“-Vorschlag
```

## Quellenleiste tw-source

Die Datenquellen einer Analyse als dezentes Chip bündeln, neben den Absatz stellen. Glaubwürdigkeit ist Teil der Kuratierung – taiwanesische Digitalmedien vergessen oft Quellenangaben, hier können wir anders sein.

```tw-source
Innenministerium Immobilien-Informationsplattform, Tatsächliche-Transaktionspreis-Register, NCCU Immobilienforschungszentrum, Legislativ-Yuan Gazette, Hongkong Housing Authority
```

## Erklärkasten tw-note

Bei Datenjournalismus liegt die halbe Glaubwürdigkeit in „wie Sie gerechnet haben“. Reporter nutzen in Datenartikeln 【Erklärung】-Blöcke für Berechnungsweg, (Anm.) für Korrekturen; wir machen diese Konvention zum Modul. Erste Zeile: `Erklärung`/`Methode`/`Anm.`/`Korrektur`/`Update` einer davon, jede weitere Zeile ein eigener Absatz.

```tw-note
Erklärung
Auf dieser Seite „Alterungsindex“ = Bevölkerung 65+ ÷ Bevölkerung 0–14 × 100. Wert 100 bedeutet gleich viele Alte wie Kinder, je höher, desto „kopflastiger“ der Ort.
Alterungsquote und Alterungsindex stammen aus Innenministerium Haushaltsamt Statistik Ende 2025, vollständige 22-Kreise-Städte-Analyse siehe 〈Datenblick auf Taiwans 22 Kreise und Städte〉.
```

## Liniendiagramm tw-line

Vier oder mehr Zeitpunkte für Trend, als inline SVG gezeichnet, y-Achsen-Ober-/Untergrenze beschriftet, damit Leser den Bereich sehen. Das Wichtigste: **Es generiert automatisch eine verborgene Datentabelle**, damit Screenreader und KI-Crawler die Rohdaten lesen. Chart für Menschen, Tabelle für Maschinen, gemeinsame Quelle.

```tw-line
Zehnjahres-Anstieg des landesweiten Preis-Einkommens-Verhältnisses (fach)
Jahr | Landesweit
2014 | 8,41
2016 | 9,32
2018 | 8,57
2020 | 9,20
2022 | 9,61
2024 | 10,76
Basis: 2014 Start | 8,41
Quelle: NCCU Immobilienforschungszentrum, Innenministerium Immobilien-Informationsplattform
```

Liniendiagramm unterstützt auch **Baselines**: Zeile `Basis: Label | Wert` hinzufügen, wird als gestrichelte Linie ohne Endpunkte, nur mit Label gezeichnet, visuell klar von gemessener Serie getrennt. Leser verwechseln feste Schwelle nicht mit gemessenen Daten.

## Steigungsdiagramm tw-slope

Wenn nur „zwei Zeitpunkte“ vorliegen, verschwendet Liniendiagramm den mittleren Leerraum. Steigungsdiagramm verbindet die beiden Enden direkt, Neigung zeigt, wer stark steigt, wer wen überholt – auf einen Blick erledigt. Zeilenanfang mit `*` markiert hervorgehobene Reihe, Rest automatisch grau als Kontext.

```tw-slope
Preis-Einkommens-Verhältnis: Wer stieg in zehn Jahren am stärksten (fach)
2014 | 2024
Landesweit | 8,41 | 10,76
*Taipeh | 12,0 | 16,60
Quelle: Innenministerium Immobilien-Informationsplattform, NCCU Immobilienforschungszentrum
```

## Heatmap tw-heatmap

Region × Indikator oder Jahr × Kategorie Matrixvergleich. Jede Spalte selbst normalisiert auf Farbtiefe, größer = wärmer. Es ist von Haus aus eine HTML-Tabelle, also von Natur aus KI-lesbar – deshalb ist Heatmap in unserem System besser als „ein buntes Bild“.

```tw-heatmap
Kreis/Stadt | Preis-Einkommens-Verhältnis (fach) | Hypothekenbelastungsquote (%)
Taipeh | 16,60 | 63,9
Neu-Taipeh | 13,03 | 56,9
Taichung | 11,11 | 48,0
Taoyuan | 9,0 | 40,0
Quelle: Innenministerium Immobilien-Informationsplattform
```

## Punktdiagramm tw-dot

Balkendiagramm vergleicht „Menge“, Punktdiagramm zeigt „Verteilung“: Alle Punkte auf derselben Skala, man sieht, wer gedrängt beieinander liegt, wer Ausreißer ist. Ein Wert pro Zeile = Punktstreifen; zwei Werte = „von hier nach dort“ Intervall; drei Werte (`Punktschätzung | Untergrenze | Obergrenze`) = Umfrage-Stil „Punktschätzung ± Unsicherheitsband“. ±3 % Stichprobenfehler darf nicht unterschlagen werden, das ist die am häufigsten verletzte Ehrlichkeit in Wahljahren. `*` ebenfalls für Hervorhebung.

```tw-dot
Alterungspole: Jüngster bis ältester Kreis/Stadt (Anteil 65+, %)
Hsinchu-Kreis | 15,08 | Landesweit jüngster
Taoyuan | 16,72
Taichung | 17,40
Neu-Taipeh | 19,95
Tainan | 20,48
Kaohsiung | 20,79
*Chiayi-Kreis | 24,11 | Alterungsindex landesweit höchster
*Taipeh | 24,18 | Landesweit höchster
Quelle: Innenministerium Haushaltsamt, Ende 2025
```

## Gestapelte Balken tw-stack

Waffel-Diagramm für „ein Ganzes“ Zusammensetzung; gestapelte Balken für **Vergleich der Zusammensetzung über mehrere Zeilen** – jede Zeile automatisch auf 100 % normiert, bei ausreichender Breite Werte direkt in Farbsegmenten beschriftet.

```tw-stack
Drei Atom-Volksabstimmungen: Ja vs. Nein (Anteil gültiger Stimmen %)
Volksabstimmung | Ja | Nein
2018 Atom für Grün | 59 | 41
2021 Atomkraftwerk 4 neu starten | 47 | 53
2025 Atomkraftwerk 3 Laufzeitverlängerung | 74 | 26
Quelle: Zentrale Wahlkommission drei Volksabstimmungen offizielle Endergebnisse
```

## Pyramide tw-pyramid

Rücken-an-Rücken-Balken, links und rechts je ein Lager, mittig gemeinsame Labels, klassische demografische Form. Hier für sechs Kreise/Städte „kopflastig“: links Kinder, rechts Alte, gegenüberstellen macht Alterung nicht mehr zu abstraktem Prozentsatz.

```tw-pyramid
Kopflastig: Sechs Kreise/Städte Jugend vs. Alter Bevölkerungsanteil (%)
Kreis/Stadt | 0–14 Jahre | 65+ Jahre
Hsinchu-Kreis | 14,80 | 15,08
Taoyuan | 13,13 | 16,72
Taichung | 12,75 | 17,40
Taipeh | 11,97 | 24,18
Keelung | 9,28 | 22,28
Chiayi-Kreis | 8,27 | 24,11
Quelle: Innenministerium Haushaltsamt 2025 Ende; Jugendanteil aus Alterungsquote ÷ Alterungsindex × 100 errechnet
```

## Kreis-Kachelkarte tw-tiles

Taiwans Choroplethenkarten haben zwei alte Probleme: Hualien und Taitung flächenmäßig so groß, dass sie visuelles Gewicht stehlen; KI-gezeichnete Taiwan-Form wird oft „zwischen Olive und Kartoffel“. Kachelkarte ordnet 22 Kreise/Städte als gleich große Kacheln an (Layout fest im System, nach realer Relativposition), jede Kachel gleich schwer, Zahl direkt auf Kachel. Form immer richtig, weil gar keine Form gezeichnet wird.

```tw-tiles
Gesamtes Taiwan 22 Kreise/Städte Alterungsquote (Bevölkerungsanteil 65+, %)
Taipeh-Stadt | 24,18
Neu-Taipeh-Stadt | 19,95
Taoyuan-Stadt | 16,72
Taichung-Stadt | 17,40
Tainan-Stadt | 20,48
Kaohsiung-Stadt | 20,79
Keelung-Stadt | 22,28
Hsinchu-Stadt | 16,16
Chiayi-Stadt | 19,90
Hsinchu-Kreis | 15,08
Miaoli-Kreis | 20,23
Changhua-Kreis | 20,37
Nantou-Kreis | 22,66
Yunlin-Kreis | 21,76
Chiayi-Kreis | 24,11
Pingtung-Kreis | 21,84
Yilan-Kreis | 20,77
Hualien-Kreis | 21,52
Taitung-Kreis | 20,93
Penghu-Kreis | 21,03
Kinmen-Kreis | 19,69
Lienchiang-Kreis | 17,14
Quelle: Innenministerium Haushaltsamt, Ende 2025
```

## Isotypie/Einheitendiagramm tw-iso

„174.891 Haushalte“ ist eine Zahl, die man liest und vergisst; neun mit Fingern zählbare Punkte nicht. Einheitendiagramm tauscht große Zahl gegen „ein Symbol = wie viel“ zählbare Einheit – das ist die Handschrift von Reportern bei Hochseefischerei-Reportagen: gefühllose Riesenwerte in für Bürger fühlbare Einheiten übersetzen. Symbole nur ganzzahlig (keine halben), Exaktwert daneben.

```tw-iso
Wie viele Sozialwohnungen hat der Staat in diesen 24 Jahren gebaut
Einheit: ● = 20.000 Haushalte
Staat direkt gebaut | 174.891 Haushalte | 1976–1999
Sozialwohnungen im weiteren Sinne gesamt | 390.000+ Haushalte | bis Aufhebung 2015
Quelle: Exekutiv-Yuan Presseerklärung zur Aufhebung des Sozialwohnungsgesetzes
```

## Sitzbogen tw-arc

Parlamentssitzverteilung hat eigenes Spezialchart: Halbkreis-Punktmatrix, ein Sitz ein Punkt, Parteien in Listenreihenfolge als zusammenhängende Sektoren. Tortendiagramm vergleicht Winkel (Auge schlecht darin), Sitzbogen lässt direkt Punkte zählen, Mehrheitslinie genau dort, wo sie hingehört. Hier 2024 Legislativwahl: 113 Sitze, drei Parteien keine Mehrheit, die gestrichelte Linie ist der Startpunkt des späteren großen Recall-Ringens. Achtung: Es ist Parlamentschart: 22 Bürgermeister „ein Wahlkreis ein Gewinner“ Wahlen gehören in die oben genannte Kreis-Kachelkarte.

```tw-arc
2024 Legislativsitze: Drei Parteien keine Mehrheit (113 Sitze)
Mehrheit: 57
KMT | 52
DPP | 51
TPP | 8
Unabhängige | 2 | tendenziell pan-blau
Quelle: Zentrale Wahlkommission
```

## Small-Multiples-Gitter tw-multiples

Fünf Linien in einem Chart = Spaghetti; Small Multiples teilt jede Linie in eigenes kleines Feld, **alle Felder teilen dieselbe Skala**, damit Formen vergleichbar sind. Hier drei-Schicht-Pflegekraft-Patienten-Verhältnis: Heatmap (oben) gibt exakte Matrix, Small Multiples gibt „jede Ebene steigt Richtung Mitternacht, Basis steigt am steilsten“ Form. Dieselbe Daten, andere Frage, anderes Chart.

```tw-multiples
Je tiefer die Nacht, je basaler das Spital, desto mehr Betten pro Pflegekraft (Personen)
Spalte: Schicht | Pflegekraft-Patienten-Verhältnis
--- Medizinzentrum
Tagschicht | 6
Kleine Nacht | 9
Große Nacht | 11
--- Regionsspital
Tagschicht | 7
Kleine Nacht | 11
Große Nacht | 13
--- *Basisspital
Tagschicht | 10
Kleine Nacht | 13
Große Nacht | 15
Quelle: Gesundheitsministerium Drei-Schicht-Pflegekraft-Patienten-Verhältnis Standardverordnung, 2024
```

## Externe interaktive Karte tw-map

Die oben neunzehn sind zur Build-Zeit fertige statische Charts; diese eine ist bewusst anders: Sie bindet [Mini Taiwan Pulse](/de/technology/mini-taiwan-pulse-civic-tech) – offene interaktive Karten, die „zum Einbetten“ designed sind – in den Artikel ein. Wie koexistiert das mit unserem „KI-Crawler lesen Daten“-Prinzip? Durch zwei Ebenen. Textebene immer auf der Seite: Titel, Namen und Links jeder Ansicht, Datenquelle – Menschen, Screenreader, KI-Crawler lesen alles. Kartenebene lädt standardmäßig nicht, Leser klickt „Interaktive Karte laden“, erst dann Verbindung zu externer Seite; vor dem Klick sendet diese Seite keine Anfrage an Dritte.

Wann nutzen: Ein Text beschreibt „wo Dinge verteilt sind, wie sie sich bewegen“, und jemand hat diese Daten bereits als selbst erkundbare Karte gebaut. Wann nicht: Will man Kreis/Stadt-Raten vergleichen, bleibt die oben genannte Kreis-Kachelkarte, damit Zahlen auf die Seite kommen.

```tw-map
36 Offshore-Windkraft-Potenzialstandorte von Neu-Taipeh bis Pingtung-Außenmeer, davon 21 vor Changhua-Außenmeer
Westliches Meeresgebiet: Offshore-Windkraft-Potenzialstandorte und Onshore-Windturbinen | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Changhua-Außenmeer Nahansicht | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Quelle: Mini Taiwan Pulse (Migu) Offshore-Windkraft-Potenzialstandorte-Layer (Abruf 2026-12-02, gesamt 36 Standorte); Onshore-Windturbinen-Positionen © OpenStreetMap Mitwirkende
```

## Wie man diese Module nutzt

Jedes Modul wird im Markdown des Artikels als ` ```tw-* ` Block geschrieben, Spalten mit `|` getrennt, beim Bau automatisch zu dem, was Sie oben sehen – Autor schreibt kein HTML oder JavaScript. Vollständige Syntax, wann welches Modul, wie Farbe und Achsen nicht irreführen, sowie Pre-Publish-Visualisierungs-Checkliste, alles in [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

Dieses System orientierte sich an der redaktionellen Philosophie visueller Narrativmedien [The Pudding](https://pudding.cool/) – Frage vor Daten, Schlussfolgerung klar, Annotation ist Hauptfigur – wuchs aber zu Taiwan.mds eigenen Organen: statisch, mehrsprachig, KI-lesbar. Der vollständige Designkontext steht im [Visualisierungssystem-Designbericht](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

Wie diese Module in einem echten Tiefenartikel in die Erzählung verwoben sind, lesen Sie in [Sozialwohnungen und Wohnungsgerechtigkeit](/de/society/public-housing-justice) – die meisten Daten dieser Seite stammen aus jener Recherche.

## Dieses System entwickelt sich selbst weiter

Die Seite, die Sie gerade lesen, ist selbst Ergebnis dreier Evolutionsrunden. Da es eine Zeitachsen-Seite ist, erzählen wir ihre Geschichte mit dem Politikachsen-Modul:

```tw-timeline
2026-06-06 | Zehn Module geboren | Nach Studium von The Pudding und FT Chart-Typologie erste Charge: Große Zahl, Vergleichskarte, Balkenleisten, Liniendiagramm
2026-06-12 | Eine Woche später siebzehn | Ergänzt: Steigung, Punkte, Stapel, Pyramide, Kreis-Kachelkarte, Einheitendiagramm; Pixel-Verifikator viz-shot同日 geboren, weil „Markup existiert“ und „sieht richtig aus“ zwei Dinge sind
2026-07-16 | Neunzehn, und spricht sechs Sprachen | Sitzbogen und Small Multiples hinzugefügt; „Datenquelle“ etc. Systemstrings nun sechssprachig gerendert, englisch/japanisch Kreis-Kachelkarte degeneriert nicht mehr zu Balken
Quelle: Taiwan.md Visualisierungssystem Design- und Evolutionsbericht (2026-06 bis 2026-07, GitHub öffentlich)
```

Der Fokus der dritten Runde war eigentlich nicht neue Charttypen, sondern eine ehrliche Selbstuntersuchung. Vollprüfung zeigte: Vom automatischen Tor überwachte Module – Quellenangabe 100 %; die drei häufigen Module ohne Überwachung – 40 % „nackt“. Regel stand zwei Monate im Redaktionsleitfaden, Verhalten folgte aber komplett der Form des Instruments, also Instrument nachgerüstet auf gleiche Breite wie Regel. Dieselbe Runde fing auch, dass Systemstrings auf englisch, japanisch, koreanisch durchweg als Chinesisch gerendert wurden, sogar ein vereinfachtes Zeichen unbemerkt in Accessibility-Labels. Für ein System, das behauptet „LLM in sechs Sprachen lesen Taiwan-Daten“, sind diese Ecken wichtiger als neue Features.

Jüngere Forschung stützt diesen Kurs auch: Multimodale KI beim Rekonstruieren von Chartwerten aus Bildern unzuverlässig, Textknoten sind das, was Maschinen wirklich stabil lesen. Genau deshalb schreibt Kachelkarte Zahlen direkt auf Kacheln, jedes Chart hat verborgene Datentabelle. Vollständiger Forschungsprozess und Designentscheidungen im [Visualisierungssystem v3.0 Tiefenforschungs- und Implementierungsbericht](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Weiterführende Lektüre**:

- [Sozialwohnungen und Wohnungsgerechtigkeit](/de/society/public-housing-justice) – Die vollständige Geschichte hinter diesen Wohnungsdaten: Wie Sozialwohnungen von günstigen Häusern zu Asset-Aufzügen wurden, Datenquelle der meisten Module dieser Seite
- [Datenblick auf Taiwans 22 Kreise und Städte](/de/geography/data-taiwan-22-cities) – Punktdiagramm, Pyramide, Kreis-Kachelkarte dieser Seite: Alterungsdaten alle aus der 22-Kreise-Städte-Vollanalyse dieses Artikels
- [Taiwans Atomkraft-Diskussion](/de/society/taiwan-nuclear-debate) – Die vollständige Geschichte zu den drei Volksabstimmungen im Stapelbalken: Debatte gewonnen, System verloren
- [Medizingesetz](/de/society/medical-care-act) – Die vollständige Geschichte zu den Drei-Schicht-Pflegekraft-Patienten-Zahlen im Small Multiples: Gesetz schreibt vor, wie viele Betten betreut werden, nicht ob die Hände dafür da sind
- [Groß-Recall](/de/history/great-recall-movement-2024) – Die Fortsetzung der Mehrheitslinie im Sitzbogen: Wie das Drei-Parteien-keine-Mehrheit-Parlament zu 31 Recall-Fällen kam
- [Taiwans Geburtenkrise](/de/society/taiwan-low-birth-rate-crisis) – Wohnung unleistbar und Kinder nicht machbar, die andere Seite der Generationengerechtigkeit

## Bildquellen

Dieser Artikel nutzt 1 CC-lizenziertes Bild, gecacht in `public/article-images/society/`:

- [Taipeh Wohn-Skyline (Xiangshan-Perspektive)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Photo: Heeheemalu, 2026, CC BY-SA 4.0 (Hero)

## Referenzen

[^1]: [Innenministerium Immobilien-Informationsplattform](https://pip.moi.gov.tw/Publicize/Info/E1050) — Offizielle Wohnstatistiken wie Preis-Einkommens-Verhältnis, Hypothekenbelastungsquote, Wohneigentumsquote.

[^2]: [NCCU Immobilienforschungszentrum](https://rer.nccu.edu.tw/article/detail/2210058908437) — Jährliche Wohnleistbarkeitsindikatoren, Quelle der landesweiten Preis-Einkommens-Verhältnis-Reihen in Liniendiagramm und Balkenleisten dieser Seite.

[^3]: [Exekutiv-Yuan Presseerklärung zur Aufhebung des Sozialwohnungsgesetzes](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Kumulierte Sozialwohnungs-Haushalte (ca. 390.000+) etc. offizielle Daten.

[^4]: [Innenministerium Haushaltsamt Bevölkerungsstatistik](https://www.ris.gov.tw/app/portal/346) — Ende 2025 65+-Bevölkerungsanteil und Alterungsindex je Kreis/Stadt, Datenquelle für Punktdiagramm, Pyramide, Kreis-Kachelkarte, Erklärkasten dieser Seite; vollständige Verifikationskette siehe 〈[Datenblick auf Taiwans 22 Kreise und Städte](/de/geography/data-taiwan-22-cities)〉.

[^5]: [Zentrale Wahlkommission 2018 16. Fall Volksabstimmung Ergebnis (PDF)](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — Drei Atom-Volksabstimmungen Ja-Anteil (59 % / 47 % / 74 %) als offizielle Endergebnisse der ZWK, fallweise Verifikationskette siehe 〈[Taiwans Atomkraft-Diskussion](/de/society/taiwan-nuclear-debate)〉.

[^6]: [Zentrale Nachrichtenagentur: 2024 Legislativwahl drei Parteien keine Mehrheit](https://www.cna.com.tw/news/aipl/202401130361.aspx) — Sitzbogen 113 Sitze Verteilung (KMT 52, DPP 51, TPP 8, Unabhängige 2) als ZWK-Endergebnis, Verifikationskette siehe 〈[Groß-Recall](/de/history/great-recall-movement-2024)〉.

[^7]: [Gesundheitsministerium Drei-Schicht-Pflegekraft-Patienten-Verhältnis Standardverordnung (2024)](https://www.mohw.gov.tw/) — Small Multiples drei Ebenen × drei Schichten Standardwerte, Verifikationskette siehe 〈[Medizingesetz](/de/society/medical-care-act)〉.
